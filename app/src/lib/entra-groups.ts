// Abgleich der Entra-Sicherheitsgruppen CopilotClues_Players und CopilotClues_Admins.
// Gruppen werden im Entra Admin Center angelegt; die App sucht sie über den Namen,
// berechnet die Soll-Mitglieder und gleicht die Mitgliedschaften auf Wunsch eines Admins ab.
import { Office365GroupsService } from "@/data-access/graph-services";
import { Office365UsersService } from "@/data-access/graph-services";
import { escapeODataStringLiteral, logConnectorFailure } from "@/lib/connector-safety";
import type { AdminEntry } from "@/lib/progress";

import { adminGroupName, playerGroupName } from "@/lib/installation";
export { adminGroupName, playerGroupName };

/** Service-Pläne, die eine Microsoft-365-Copilot-Lizenz ausmachen (SKU-unabhängig). */
const COPILOT_PLAN_IDS = new Set([
  "a62f8878-de10-42f3-b68f-6149a25ceb97", // M365_COPILOT_APPS
  "3f30311c-6b1e-48a4-ab79-725b469da960", // M365_COPILOT_BUSINESS_CHAT
  "b95945de-b3bd-46db-8437-f2beb6ea2347", // M365_COPILOT_TEAMS
]);

const MAX_PAGES = 50;
const PROFILE_CONCURRENCY = 6;

export type GroupKind = "players" | "admins";

export interface EntraGroup {
  id: string;
  displayName: string;
  securityEnabled: boolean;
}

export interface Person {
  id: string;
  upn: string;
  name: string;
}

export interface SyncPlan {
  kind: GroupKind;
  group: EntraGroup;
  target: Person[];
  members: Person[];
  toAdd: Person[];
  toRemove: Person[];
  /** Personen, die als Kandidaten geprüft, aber nicht aufgenommen wurden (Grund). */
  excluded: { person: Person; reason: "no-license" | "disabled" | "guest" | "not-found" }[];
  /** true, wenn die Gruppe mehr Mitglieder hat, als in einem Abruf gelesen werden konnten. */
  membersTruncated: boolean;
}

export class GroupSyncError extends Error {
  constructor(
    public code: "group-missing" | "not-security" | "read-failed" | "license-unreadable",
    public groupName: string,
  ) {
    super(code);
  }
}

const lower = (s: string | undefined | null) => (s ?? "").trim().toLowerCase();
const isGuestUpn = (upn: string) => upn.toUpperCase().includes("#EXT#");

export async function findGroup(name: string): Promise<EntraGroup | null> {
  const r = await Office365GroupsService.ListGroups(false, false, `displayName eq '${escapeODataStringLiteral(name)}'`, 10);
  if (!r.success) {
    logConnectorFailure("Office365GroupsService.ListGroups", "action", r.error);
    throw new GroupSyncError("read-failed", name);
  }
  const hit = (r.data?.value ?? []).find((g) => lower(g.displayName) === lower(name) && g.id);
  if (!hit?.id) return null;
  return { id: hit.id, displayName: hit.displayName ?? name, securityEnabled: hit.securityEnabled === true };
}

async function listMembers(group: EntraGroup): Promise<{ members: Person[]; truncated: boolean }> {
  const r = await Office365GroupsService.ListGroupMembers(group.id, 999);
  if (!r.success) {
    logConnectorFailure("Office365GroupsService.ListGroupMembers", "action", r.error);
    throw new GroupSyncError("read-failed", group.displayName);
  }
  const members = (r.data?.value ?? [])
    .filter((m) => m.id)
    .map((m) => ({ id: lower(m.id), upn: m.userPrincipalName ?? "", name: m.displayName ?? m.userPrincipalName ?? "" }));
  return { members, truncated: typeof r.data?.["@odata.nextLink"] === "string" };
}

function skipTokenOf(nextLink: unknown): string | undefined {
  if (typeof nextLink !== "string" || !nextLink) return undefined;
  const m = /[?&]\$?skip[Tt]oken=([^&]+)/.exec(nextLink);
  return m ? decodeURIComponent(m[1]) : undefined;
}

/** Alle Konten des Verzeichnisses (seitenweise, bis zum Ende). */
async function listDirectory(): Promise<{ id: string; upn: string; name: string; enabled: boolean }[]> {
  const out: { id: string; upn: string; name: string; enabled: boolean }[] = [];
  const seen = new Set<string>();
  let token: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const r = await Office365UsersService.SearchUserV2(undefined, 999, false, token);
    if (!r.success) {
      logConnectorFailure("Office365UsersService.SearchUserV2", "action", r.error);
      throw new GroupSyncError("read-failed", playerGroupName());
    }
    for (const u of r.data?.value ?? []) {
      const id = lower(u.Id);
      if (!id || seen.has(id)) continue;
      seen.add(id);
      out.push({ id, upn: u.UserPrincipalName ?? "", name: u.DisplayName ?? u.UserPrincipalName ?? "", enabled: u.AccountEnabled !== false });
    }
    const next = skipTokenOf(r.data?.["@odata.nextLink"]);
    if (!next || next === token) break;
    token = next;
  }
  return out;
}

interface Profile {
  id: string;
  upn: string;
  name: string;
  enabled: boolean;
  member: boolean;
  /** null = Lizenzinformation wurde nicht geliefert */
  copilot: boolean | null;
}

async function readProfile(id: string): Promise<Profile | null> {
  const r = await Office365UsersService.UserProfile_V2(id, "id,displayName,userPrincipalName,userType,accountEnabled,assignedPlans");
  if (!r.success || !r.data) {
    logConnectorFailure("Office365UsersService.UserProfile_V2", "action", r.error);
    return null;
  }
  const raw = r.data as unknown as Record<string, unknown>;
  const plans = raw.assignedPlans;
  let copilot: boolean | null = null;
  if (Array.isArray(plans)) {
    copilot = plans.some((p) => {
      if (!p || typeof p !== "object") return false;
      const plan = p as Record<string, unknown>;
      return COPILOT_PLAN_IDS.has(lower(String(plan.servicePlanId ?? ""))) && String(plan.capabilityStatus ?? "") === "Enabled";
    });
  }
  const upn = typeof raw.userPrincipalName === "string" ? raw.userPrincipalName : "";
  const userType = typeof raw.userType === "string" ? raw.userType : null;
  return {
    id: lower(typeof raw.id === "string" ? raw.id : id),
    upn,
    name: typeof raw.displayName === "string" ? raw.displayName : upn,
    enabled: raw.accountEnabled !== false,
    member: userType ? userType === "Member" : !isGuestUpn(upn),
    copilot,
  };
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>, onDone?: () => void): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]);
      onDone?.();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

export type Progress = (step: "group" | "directory" | "licenses" | "members", done?: number, total?: number) => void;

async function requireGroup(name: string): Promise<EntraGroup> {
  const group = await findGroup(name);
  if (!group) throw new GroupSyncError("group-missing", name);
  if (!group.securityEnabled) throw new GroupSyncError("not-security", name);
  return group;
}

function diff(kind: GroupKind, group: EntraGroup, target: Person[], members: Person[], truncated: boolean, excluded: SyncPlan["excluded"]): SyncPlan {
  const want = new Set(target.map((p) => p.id));
  const have = new Set(members.map((p) => p.id));
  return {
    kind,
    group,
    target,
    members,
    toAdd: target.filter((p) => !have.has(p.id)),
    // Ohne Soll-Liste nie alle entfernen – das wäre fast sicher ein Lesefehler.
    toRemove: target.length === 0 || truncated ? [] : members.filter((p) => !want.has(p.id)),
    excluded,
    membersTruncated: truncated,
  };
}

/** Spielende: interne, aktivierte Konten mit aktiver Microsoft-365-Copilot-Lizenz. */
export async function planPlayerSync(onProgress?: Progress): Promise<SyncPlan> {
  onProgress?.("group");
  const group = await requireGroup(playerGroupName());
  onProgress?.("directory");
  const directory = await listDirectory();
  const candidates = directory.filter((u) => u.enabled && !isGuestUpn(u.upn));
  let done = 0;
  onProgress?.("licenses", 0, candidates.length);
  const profiles = await mapLimit(candidates, PROFILE_CONCURRENCY, (u) => readProfile(u.id), () => onProgress?.("licenses", ++done, candidates.length));
  const readable = profiles.filter((p): p is Profile => p !== null);
  if (readable.length > 0 && readable.every((p) => p.copilot === null)) throw new GroupSyncError("license-unreadable", playerGroupName());

  const target: Person[] = [];
  const excluded: SyncPlan["excluded"] = [];
  candidates.forEach((u, i) => {
    const p = profiles[i];
    const person = { id: u.id, upn: p?.upn || u.upn, name: p?.name || u.name };
    if (!p) excluded.push({ person, reason: "not-found" });
    else if (!p.enabled) excluded.push({ person, reason: "disabled" });
    else if (!p.member) excluded.push({ person, reason: "guest" });
    else if (p.copilot !== true) excluded.push({ person, reason: "no-license" });
    else target.push(person);
  });
  onProgress?.("members");
  const { members, truncated } = await listMembers(group);
  return diff("players", group, target, members, truncated, excluded);
}

/** Admins: alle Einträge der Admin-Liste plus Katalog-Owner (aktivierte Konten). */
export async function planAdminSync(admins: AdminEntry[], ownerId: string, onProgress?: Progress): Promise<SyncPlan> {
  onProgress?.("group");
  const group = await requireGroup(adminGroupName());
  const ids = [...new Set([ownerId, ...admins.map((a) => a.userId)].map(lower).filter(Boolean))];
  let done = 0;
  onProgress?.("licenses", 0, ids.length);
  const profiles = await mapLimit(ids, PROFILE_CONCURRENCY, readProfile, () => onProgress?.("licenses", ++done, ids.length));
  const target: Person[] = [];
  const excluded: SyncPlan["excluded"] = [];
  ids.forEach((id, i) => {
    const p = profiles[i];
    const listed = admins.find((a) => lower(a.userId) === id);
    const person = { id, upn: p?.upn ?? "", name: p?.name || listed?.name || id };
    if (!p || !p.upn) excluded.push({ person, reason: "not-found" });
    else if (!p.enabled) excluded.push({ person, reason: "disabled" });
    else target.push(person);
  });
  onProgress?.("members");
  const { members, truncated } = await listMembers(group);
  return diff("admins", group, target, members, truncated, excluded);
}

export interface ApplyResult {
  added: Person[];
  removed: Person[];
  failed: { person: Person; op: "add" | "remove" }[];
}

export async function applyPlan(plan: SyncPlan, onProgress?: (done: number, total: number) => void): Promise<ApplyResult> {
  const result: ApplyResult = { added: [], removed: [], failed: [] };
  const total = plan.toAdd.length + plan.toRemove.length;
  let done = 0;
  for (const p of plan.toAdd) {
    const r = await Office365GroupsService.AddMemberToGroup(p.upn || p.id, plan.group.id);
    if (r.success) result.added.push(p);
    else {
      logConnectorFailure("Office365GroupsService.AddMemberToGroup", "action", r.error);
      result.failed.push({ person: p, op: "add" });
    }
    onProgress?.(++done, total);
  }
  for (const p of plan.toRemove) {
    const r = await Office365GroupsService.RemoveMemberFromGroup(p.upn || p.id, plan.group.id);
    if (r.success) result.removed.push(p);
    else {
      logConnectorFailure("Office365GroupsService.RemoveMemberFromGroup", "action", r.error);
      result.failed.push({ person: p, op: "remove" });
    }
    onProgress?.(++done, total);
  }
  return result;
}

/** Gelesene Mitgliederzahl nach dem Abgleich (Kontrolle). */
export async function countMembers(group: EntraGroup): Promise<number> {
  const { members } = await listMembers(group);
  return members.length;
}
