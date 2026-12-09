// Installation, Einstellungen und Einrichtungs-Assistent.
// Prüft, ob die Listen auf der Daten-Website vorhanden sind, liest die Einstellungen
// und richtet Listen, Berechtigungen und Gruppen einmalig ein.
import { create } from "zustand";
import { getHost, isDemoHost } from "@/platform/host";
import type { HostResponse } from "@/platform/host-contract";
import { LISTS, LIST_ORDER, OPTIONAL_LISTS, type FieldDef, type ListDef, type ListKey } from "@/data-access/lists";
import { listApiUrl } from "@/data-access/store";
import { AdminsService, EinstellungenService } from "@/data-access/services";
import { findGroupByName, isMemberOf } from "@/data-access/graph-services";

export const APP_VERSION = "1.2.0";
export const TENANT_DATA_SITE_KEY = "CopilotClues.DataSiteUrl";

export type PlayerAccess = "group" | "all" | "manual";

export interface Settings {
  leaderboardEnabled: boolean;
  adminGroupName: string;
  adminGroupId: string;
  playerGroupName: string;
  playerGroupId: string;
  playerAccess: PlayerAccess;
  installedAt: string;
  installedBy: string;
  version: string;
}

export const DEFAULT_SETTINGS: Settings = {
  leaderboardEnabled: true,
  adminGroupName: "CopilotClues_Admins",
  adminGroupId: "",
  playerGroupName: "CopilotClues_Players",
  playerGroupId: "",
  playerAccess: "group",
  installedAt: "",
  installedBy: "",
  version: "",
};

const KEYS: Record<keyof Settings, string> = {
  leaderboardEnabled: "RanglisteAktiv",
  adminGroupName: "AdminGruppe",
  adminGroupId: "AdminGruppeId",
  playerGroupName: "SpielerGruppe",
  playerGroupId: "SpielerGruppeId",
  playerAccess: "Spielberechtigung",
  installedAt: "EingerichtetAm",
  installedBy: "EingerichtetVon",
  version: "Version",
};

export type InstallState = "checking" | "ready" | "missing" | "partial" | "no-access" | "site-missing" | "error";

interface InstallStore {
  state: InstallState;
  missing: ListKey[];
  /** Ein Update der Einrichtung ist nötig (neue Listen oder ältere Version). Die App läuft trotzdem. */
  updateAvailable: boolean;
  settings: Settings;
  settingRows: Record<string, number>;
  /** Besitzerrechte auf der Daten-Website (darf einrichten, ist immer Admin) */
  canManage: boolean;
  isGroupAdmin: boolean;
  check: () => Promise<void>;
  saveSettings: (patch: Partial<Settings>) => Promise<boolean>;
}

// ---------- Hilfen ----------

const esc = (s: string) => s.replaceAll("'", "''");
const NOMETA = { Accept: "application/json;odata=nometadata", "odata-version": "" };
const VERBOSE = { Accept: "application/json;odata=verbose", "Content-Type": "application/json;odata=verbose", "odata-version": "" };

class SetupError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

function errText(r: HostResponse): string {
  const d = r.data as { error?: { message?: { value?: string } | string }; "odata.error"?: { message?: { value?: string } } } | null;
  const m = typeof d?.error?.message === "object" ? d?.error?.message?.value : d?.error?.message;
  return String(m ?? d?.["odata.error"]?.message?.value ?? `HTTP ${r.status}`);
}

async function sp(method: "GET" | "POST" | "MERGE" | "DELETE", url: string, body?: unknown, verbose = false): Promise<HostResponse> {
  const r = await getHost().sp(method, url, body, verbose || method !== "GET" ? VERBOSE : NOMETA);
  if (!r.ok) throw new SetupError(errText(r), r.status);
  return r;
}

const site = () => getHost().dataSiteUrl.replace(/\/$/, "");

/** SharePoint-Berechtigungsbits (PermissionKind, 1-basiert). */
function hasPerm(perm: { High?: string | number; Low?: string | number } | null, kind: number): boolean {
  if (!perm) return false;
  const bit = kind - 1;
  const low = Number(perm.Low ?? 0) >>> 0;
  const high = Number(perm.High ?? 0) >>> 0;
  return bit < 32 ? ((low >>> bit) & 1) === 1 : ((high >>> (bit - 32)) & 1) === 1;
}
const MANAGE_LISTS = 12;
const MANAGE_PERMISSIONS = 26;

function parseSettings(rows: { ID?: number; Title: string; Wert?: string }[]): { settings: Settings; ids: Record<string, number> } {
  const settings: Settings = { ...DEFAULT_SETTINGS };
  const ids: Record<string, number> = {};
  const byKey = new Map(rows.map((r) => [r.Title, r]));
  for (const [prop, key] of Object.entries(KEYS) as [keyof Settings, string][]) {
    const row = byKey.get(key);
    if (!row) continue;
    if (typeof row.ID === "number") ids[key] = row.ID;
    const v = (row.Wert ?? "").trim();
    if (prop === "leaderboardEnabled") settings.leaderboardEnabled = v !== "false";
    else if (prop === "playerAccess") settings.playerAccess = v === "all" || v === "manual" ? v : "group";
    else (settings as unknown as Record<string, string>)[prop] = v || (DEFAULT_SETTINGS as unknown as Record<string, string>)[prop];
  }
  return { settings, ids };
}

async function readSettingRows() {
  const out: { ID?: number; Title: string; Wert?: string }[] = [];
  let token: string | undefined;
  for (let i = 0; i < 10; i++) {
    const r = await EinstellungenService.getAll({ maxPageSize: 200, skipToken: token });
    if (!r.success) throw r.error;
    out.push(...(r.data ?? []));
    if (!r.skipToken) break;
    token = r.skipToken;
  }
  return out;
}

// ---------- Store ----------

export const useInstallStore = create<InstallStore>((set, get) => ({
  state: "checking",
  missing: [],
  updateAvailable: false,
  settings: DEFAULT_SETTINGS,
  settingRows: {},
  canManage: false,
  isGroupAdmin: false,

  check: async () => {
    set({ state: "checking" });
    try {
      let missing: ListKey[] = [];
      let canManage = false;
      if (isDemoHost()) {
        canManage = true;
      } else {
        let titles: Set<string>;
        try {
          const r = await sp("GET", `${site()}/_api/web/lists?$select=Title&$filter=${encodeURIComponent("startswith(Title,'CopilotClues-')")}&$top=100`);
          titles = new Set(((r.data as { value?: { Title: string }[] })?.value ?? []).map((l) => l.Title));
        } catch (e) {
          const s = e instanceof SetupError ? e.status : 0;
          set({ state: s === 404 ? "site-missing" : s === 401 || s === 403 ? "no-access" : "error" });
          return;
        }
        missing = LIST_ORDER.filter((k) => !titles.has(LISTS[k].title));
        try {
          const p = await sp("GET", `${site()}/_api/web/effectiveBasePermissions`);
          const perm = p.data as { High?: string; Low?: string };
          canManage = hasPerm(perm, MANAGE_LISTS) && hasPerm(perm, MANAGE_PERMISSIONS);
        } catch {
          canManage = false;
        }
      }
      let settings = DEFAULT_SETTINGS;
      let ids: Record<string, number> = {};
      if (!missing.includes("einstellungen")) {
        try {
          ({ settings, ids } = parseSettings(await readSettingRows()));
        } catch {
          /* Einstellungen nicht lesbar: Standardwerte */
        }
      }
      let isGroupAdmin = false;
      if (settings.adminGroupId && !isDemoHost()) {
        try {
          isGroupAdmin = await isMemberOf(settings.adminGroupId);
        } catch {
          isGroupAdmin = false;
        }
      }
      const neverInstalled = !settings.version && !settings.installedAt;
      const required = missing.filter((k) => !OPTIONAL_LISTS.includes(k));
      const state: InstallState =
        missing.length === LIST_ORDER.length || (missing.length === 0 && neverInstalled)
          ? "missing"
          : required.length > 0 || !settings.version
            ? "partial"
            : "ready";
      const updateAvailable = state === "ready" && (missing.length > 0 || settings.version !== APP_VERSION);
      set({ state, missing, updateAvailable, settings, settingRows: ids, canManage, isGroupAdmin });
    } catch {
      set({ state: "error" });
    }
  },

  saveSettings: async (patch) => {
    const ids = { ...get().settingRows };
    try {
      for (const [prop, value] of Object.entries(patch) as [keyof Settings, unknown][]) {
        const key = KEYS[prop];
        const wert = String(value);
        if (ids[key] !== undefined) {
          const r = await EinstellungenService.update(String(ids[key]), { Wert: wert });
          if (!r.success) throw r.error;
        } else {
          const r = await EinstellungenService.create({ Title: key, Wert: wert });
          if (!r.success) throw r.error;
          if (r.data?.ID !== undefined) ids[key] = r.data.ID;
        }
      }
      set((s) => ({ settings: { ...s.settings, ...patch }, settingRows: ids }));
      return true;
    } catch {
      return false;
    }
  },
}));

export const adminGroupName = () => useInstallStore.getState().settings.adminGroupName || DEFAULT_SETTINGS.adminGroupName;
export const playerGroupName = () => useInstallStore.getState().settings.playerGroupName || DEFAULT_SETTINGS.playerGroupName;

// ---------- Einrichtung ----------

export type StepStatus = "run" | "ok" | "warn" | "error";
export type SetupLog = (id: string, label: string, status: StepStatus, detail?: string) => void;

export interface SetupOptions {
  adminGroupName: string;
  playerGroupName: string;
  playerAccess: PlayerAccess;
  leaderboardEnabled: boolean;
}

function fieldXml(f: FieldDef): string {
  const idx = f.indexed ? ' Indexed="TRUE"' : "";
  const base = `DisplayName="${f.name}" Name="${f.name}" StaticName="${f.name}"${idx}`;
  switch (f.type) {
    case "Note":
      return `<Field Type="Note" ${base} NumLines="6" RichText="FALSE" UnlimitedLengthInDocumentLibrary="TRUE" />`;
    case "Number":
      return `<Field Type="Number" ${base} />`;
    case "Boolean":
      return `<Field Type="Boolean" ${base}><Default>0</Default></Field>`;
    case "Choice":
      return `<Field Type="Choice" ${base} Format="Dropdown"><CHOICES>${(f.choices ?? []).map((c) => `<CHOICE>${c}</CHOICE>`).join("")}</CHOICES></Field>`;
    default:
      return `<Field Type="Text" ${base} MaxLength="255" />`;
  }
}

async function ensureList(def: ListDef): Promise<"created" | "exists"> {
  const url = listApiUrl(site(), def);
  let created = false;
  try {
    await sp("GET", `${url}?$select=Id`);
  } catch (e) {
    if (!(e instanceof SetupError) || e.status !== 404) throw e;
    await sp("POST", `${site()}/_api/web/lists`, {
      __metadata: { type: "SP.List" },
      BaseTemplate: 100,
      Title: def.title,
      Description: def.description,
      AllowContentTypes: false,
      ContentTypesEnabled: false,
    });
    created = true;
  }
  const f = await sp("GET", `${url}/fields?$select=InternalName&$filter=${encodeURIComponent("Hidden eq false")}`);
  const have = new Set(((f.data as { value?: { InternalName: string }[] })?.value ?? []).map((x) => x.InternalName));
  for (const field of def.fields) {
    if (have.has(field.name)) continue;
    await sp("POST", `${url}/fields/CreateFieldAsXml`, {
      parameters: { __metadata: { type: "SP.XmlSchemaFieldCreationInformation" }, SchemaXml: fieldXml(field), Options: 8 | 16 },
    });
  }
  return created ? "created" : "exists";
}

async function setItemSecurity(def: ListDef): Promise<void> {
  const read = def.security === "own" ? 2 : 1;
  await sp("MERGE", listApiUrl(site(), def), { __metadata: { type: "SP.List" }, ReadSecurity: read, WriteSecurity: 2 }, true);
}

async function groupId(which: "AssociatedOwnerGroup" | "AssociatedMemberGroup"): Promise<number> {
  const r = await sp("GET", `${site()}/_api/web/${which}?$select=Id`);
  const id = (r.data as { Id?: number })?.Id;
  if (typeof id !== "number") throw new SetupError(`${which} fehlt`, 404);
  return id;
}

async function roleDefId(kind: number): Promise<number> {
  const r = await sp("GET", `${site()}/_api/web/roledefinitions/getbytype(${kind})?$select=Id`);
  return Number((r.data as { Id?: number })?.Id);
}

/** Liste nur für Besitzer beschreibbar: Vererbung lösen, alle anderen auf Lesen setzen. */
async function makeReadOnly(def: ListDef, ownersId: number, readerId: number): Promise<void> {
  const url = listApiUrl(site(), def);
  const l = await sp("GET", `${url}?$select=HasUniqueRoleAssignments`);
  if (!(l.data as { HasUniqueRoleAssignments?: boolean })?.HasUniqueRoleAssignments) {
    await sp("POST", `${url}/breakroleinheritance(copyRoleAssignments=true,clearSubscopes=true)`);
  }
  const ra = await sp("GET", `${url}/roleassignments?$expand=RoleDefinitionBindings&$select=PrincipalId,RoleDefinitionBindings/Id,RoleDefinitionBindings/RoleTypeKind`);
  const list = (ra.data as { value?: { PrincipalId: number; RoleDefinitionBindings: { Id: number; RoleTypeKind: number }[] }[] })?.value ?? [];
  for (const a of list) {
    if (a.PrincipalId === ownersId) continue;
    const strong = a.RoleDefinitionBindings.filter((b) => b.RoleTypeKind !== 2 && b.RoleTypeKind !== 1);
    if (strong.length === 0) continue;
    for (const b of strong) await sp("POST", `${url}/roleassignments/removeroleassignment(principalid=${a.PrincipalId},roledefid=${b.Id})`);
    if (!a.RoleDefinitionBindings.some((b) => b.RoleTypeKind === 2)) {
      await sp("POST", `${url}/roleassignments/addroleassignment(principalid=${a.PrincipalId},roledefid=${readerId})`);
    }
  }
}

async function addToSiteGroup(spGroupId: number, loginName: string): Promise<void> {
  await sp("POST", `${site()}/_api/web/sitegroups(${spGroupId})/users`, { __metadata: { type: "SP.User" }, LoginName: loginName });
}

const entraGroupLogin = (id: string) => `c:0t.c|tenant|${id}`;
const everyoneLogin = (tenantId: string) => `c:0-.f|rolemanager|spo-grid-all-users/${tenantId}`;
export const userLogin = (upn: string) => `i:0#.f|membership|${upn}`;

function msg(e: unknown): string {
  if (e instanceof SetupError) return e.status === 403 ? "Keine Berechtigung" : e.message;
  if (e && typeof e === "object" && "status" in e) return `HTTP ${(e as { status: number }).status}`;
  return e instanceof Error ? e.message : String(e);
}

/** Führt die Einrichtung aus. Jeder Schritt ist wiederholbar (idempotent). */
export async function runSetup(opts: SetupOptions, log: SetupLog): Promise<boolean> {
  const host = getHost();
  let ok = true;

  if (isDemoHost()) {
    log("demo", "Demo-Modus: Daten werden nur in diesem Browser gespeichert", "ok");
  } else {
    // 1. Listen und Spalten
    for (const key of LIST_ORDER) {
      const def = LISTS[key];
      const id = `list-${key}`;
      log(id, `Liste «${def.title}»`, "run");
      try {
        const r = await ensureList(def);
        log(id, `Liste «${def.title}»`, "ok", r === "created" ? "angelegt" : "vorhanden, Spalten geprüft");
      } catch (e) {
        ok = false;
        log(id, `Liste «${def.title}»`, "error", msg(e));
      }
    }
    if (!ok) return false;

    // 2. Elementberechtigungen
    for (const key of LIST_ORDER) {
      const def = LISTS[key];
      if (def.security === "read-only") continue;
      const id = `sec-${key}`;
      const label = def.security === "own" ? `«${def.title}»: nur eigene Einträge sehen und bearbeiten` : `«${def.title}»: nur eigene Einträge bearbeiten`;
      log(id, label, "run");
      try {
        await setItemSecurity(def);
        log(id, label, "ok");
      } catch (e) {
        log(id, label, "warn", `${msg(e)} – bitte in den Listeneinstellungen unter «Erweiterte Einstellungen» manuell setzen`);
      }
    }

    // 3. Admin-Listen schützen
    let ownersId = 0;
    try {
      ownersId = await groupId("AssociatedOwnerGroup");
      const readerId = await roleDefId(2);
      for (const key of LIST_ORDER) {
        const def = LISTS[key];
        if (def.security !== "read-only") continue;
        const id = `ro-${key}`;
        const label = `«${def.title}»: Spielende nur lesen`;
        log(id, label, "run");
        try {
          await makeReadOnly(def, ownersId, readerId);
          log(id, label, "ok");
        } catch (e) {
          log(id, label, "warn", msg(e));
        }
      }
    } catch (e) {
      log("ro", "Admin-Listen schützen", "warn", msg(e));
    }

    // 4. Gruppen
    let adminGroupIdValue = "";
    log("grp-admin", `Admin-Gruppe «${opts.adminGroupName}» als Website-Besitzer`, "run");
    try {
      const g = await findGroupByName(opts.adminGroupName);
      if (!g) log("grp-admin", `Admin-Gruppe «${opts.adminGroupName}»`, "warn", "nicht gefunden – Admins nur über die Admin-Liste");
      else {
        adminGroupIdValue = g.id;
        if (ownersId) await addToSiteGroup(ownersId, entraGroupLogin(g.id));
        log("grp-admin", `Admin-Gruppe «${opts.adminGroupName}» als Website-Besitzer`, "ok");
      }
    } catch (e) {
      log("grp-admin", `Admin-Gruppe «${opts.adminGroupName}»`, "warn", `${msg(e)} – sind die Graph-Berechtigungen genehmigt?`);
    }

    let playerGroupIdValue = "";
    if (opts.playerAccess === "group") {
      log("grp-player", `Spieler-Gruppe «${opts.playerGroupName}» als Website-Mitglieder`, "run");
      try {
        const g = await findGroupByName(opts.playerGroupName);
        if (!g) log("grp-player", `Spieler-Gruppe «${opts.playerGroupName}»`, "warn", "nicht gefunden – bitte Gruppe anlegen und Einrichtung wiederholen");
        else {
          playerGroupIdValue = g.id;
          await addToSiteGroup(await groupId("AssociatedMemberGroup"), entraGroupLogin(g.id));
          log("grp-player", `Spieler-Gruppe «${opts.playerGroupName}» als Website-Mitglieder`, "ok");
        }
      } catch (e) {
        log("grp-player", `Spieler-Gruppe «${opts.playerGroupName}»`, "warn", msg(e));
      }
    } else if (opts.playerAccess === "all") {
      log("grp-player", "Alle internen Personen als Website-Mitglieder", "run");
      try {
        await addToSiteGroup(await groupId("AssociatedMemberGroup"), everyoneLogin(host.user.tenantId));
        log("grp-player", "Alle internen Personen als Website-Mitglieder", "ok");
      } catch (e) {
        log("grp-player", "Alle internen Personen als Website-Mitglieder", "warn", msg(e));
      }
    } else {
      log("grp-player", "Spielberechtigung: wird manuell verwaltet", "ok");
    }

    await useInstallStore.getState().check();
    const saved = await useInstallStore.getState().saveSettings({
      adminGroupName: opts.adminGroupName,
      adminGroupId: adminGroupIdValue,
      playerGroupName: opts.playerGroupName,
      playerGroupId: playerGroupIdValue,
      playerAccess: opts.playerAccess,
      leaderboardEnabled: opts.leaderboardEnabled,
    });
    log("settings", "Einstellungen gespeichert", saved ? "ok" : "error");
    if (!saved) return false;
  }

  // 5. Erste Admin-Person
  log("first-admin", `${host.user.displayName} als Admin eintragen`, "run");
  try {
    const me = host.user.aadObjectId.toLowerCase();
    const r = await AdminsService.getAll({ filter: `BenutzerId eq '${esc(me)}'`, maxPageSize: 5 });
    if (r.success && (r.data ?? []).length > 0) log("first-admin", `${host.user.displayName} ist Admin`, "ok", "bereits eingetragen");
    else {
      const c = await AdminsService.create({ Title: host.user.displayName, BenutzerId: me, HinzugefuegtVon: "Einrichtung" });
      log("first-admin", `${host.user.displayName} als Admin eintragen`, c.success ? "ok" : "warn");
    }
  } catch (e) {
    log("first-admin", "Erste Admin-Person", "warn", msg(e));
  }

  const done = await useInstallStore.getState().saveSettings({
    ...(isDemoHost() ? { leaderboardEnabled: opts.leaderboardEnabled, adminGroupName: opts.adminGroupName, playerGroupName: opts.playerGroupName, playerAccess: opts.playerAccess } : {}),
    installedAt: new Date().toISOString(),
    installedBy: host.user.displayName,
    version: APP_VERSION,
  });
  log("done", "Einrichtung abgeschlossen", done ? "ok" : "error");
  await useInstallStore.getState().check();
  return done;
}

/** Website-Besitzer-Gruppe der Daten-Website um eine Person ergänzen oder sie entfernen (für Admins aus der Admin-Liste). */
export async function setSiteOwner(userId: string, add: boolean): Promise<boolean> {
  if (isDemoHost()) return true;
  try {
    const u = await getHost().graph("GET", `/users/${encodeURIComponent(userId)}?$select=userPrincipalName`);
    const upn = (u.data as { userPrincipalName?: string } | null)?.userPrincipalName;
    if (!u.ok || !upn) return false;
    const owners = await groupId("AssociatedOwnerGroup");
    if (add) await addToSiteGroup(owners, userLogin(upn));
    else await sp("POST", `${site()}/_api/web/sitegroups(${owners})/users/removeByLoginName(@v)?@v='${encodeURIComponent(esc(userLogin(upn)))}'`);
    return true;
  } catch {
    return false;
  }
}

/** Daten-Website als Standard für den ganzen Tenant festlegen (Tenant-Eigenschaft im App-Katalog). */
export async function setTenantDataSite(url: string): Promise<{ ok: boolean; reason?: string }> {
  try {
    const t = await sp("GET", `${getHost().currentSiteUrl.replace(/\/$/, "")}/_api/SP_TenantSettings_Current`);
    const catalog = (t.data as { CorporateCatalogUrl?: string })?.CorporateCatalogUrl;
    if (!catalog) return { ok: false, reason: "Kein App-Katalog gefunden." };
    await sp("POST", `${catalog.replace(/\/$/, "")}/_api/web/SetStorageEntity`, {
      key: TENANT_DATA_SITE_KEY,
      value: url,
      description: "Copilot Clues: Website mit den Spieldaten",
      comments: "",
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: msg(e) };
  }
}

/** Alle Ranglisten-Einträge löschen (nur Admins mit Besitzerrechten). */
export async function clearLeaderboard(): Promise<number> {
  const { RanglisteService } = await import("@/data-access/services");
  let n = 0;
  for (let i = 0; i < 50; i++) {
    const r = await RanglisteService.getAll({ maxPageSize: 500 });
    if (!r.success) throw r.error;
    const rows = r.data ?? [];
    if (rows.length === 0) break;
    for (const row of rows) if (typeof row.ID === "number") {
      await RanglisteService.delete(String(row.ID));
      n++;
    }
  }
  return n;
}
