import { getHost, isDemoHost } from "@/platform/host";
import type { HostResponse } from "@/platform/host-contract";
import { LISTS, selectFields, type ListDef, type ListKey } from "./lists";

export type Row = Record<string, unknown> & { ID?: number };

export class DataError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

export interface PageResult {
  rows: Row[];
  next?: string;
}

interface ListStore {
  getPage(def: ListDef, opts: { filter?: string; top: number; next?: string }): Promise<PageResult>;
  get(def: ListDef, id: string): Promise<Row>;
  create(def: ListDef, fields: Record<string, unknown>): Promise<Row>;
  update(def: ListDef, id: string, fields: Record<string, unknown>): Promise<Row>;
  remove(def: ListDef, id: string): Promise<void>;
}

// ---------- Werte umwandeln ----------

/** Lesen: Auswahlfelder erscheinen in der App als { Value }, wie in der ursprünglichen Datenanbindung. */
function fromSp(def: ListDef, raw: Record<string, unknown>): Row {
  const row: Row = {};
  for (const k of selectFields(def)) if (k in raw) row[k] = raw[k];
  if (row.ID === undefined && typeof raw.Id === "number") row.ID = raw.Id;
  for (const f of def.fields) {
    if (f.type === "Choice" && typeof row[f.name] === "string") row[f.name] = { Value: row[f.name] };
    if (row[f.name] === null) delete row[f.name];
  }
  return row;
}

/** Schreiben: nur bekannte Felder, Auswahlfelder als Text. */
function toSp(def: ListDef, fields: Record<string, unknown>): Record<string, unknown> {
  const known = new Set(["Title", ...def.fields.map((f) => f.name)]);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(fields)) {
    if (!known.has(k) || v === undefined) continue;
    if (v && typeof v === "object" && "Value" in (v as Record<string, unknown>)) out[k] = (v as { Value: unknown }).Value;
    else out[k] = v;
  }
  return out;
}

// ---------- SharePoint ----------

const esc = (s: string) => s.replaceAll("'", "''");
const NOMETA = { Accept: "application/json;odata=nometadata", "odata-version": "" };
const VERBOSE = { Accept: "application/json;odata=verbose", "Content-Type": "application/json;odata=verbose", "odata-version": "" };

function fail(r: HostResponse, what: string): never {
  const d = r.data as { error?: { message?: { value?: string } | string }; "odata.error"?: { message?: { value?: string } } } | null;
  const msg =
    (typeof d?.error?.message === "object" ? d?.error?.message?.value : d?.error?.message) ??
    d?.["odata.error"]?.message?.value ??
    `${what} fehlgeschlagen (${r.status})`;
  throw new DataError(String(msg), r.status);
}

export function listApiUrl(siteUrl: string, def: ListDef): string {
  return `${siteUrl.replace(/\/$/, "")}/_api/web/lists/getbytitle('${esc(def.title)}')`;
}

const entityTypes = new Map<string, string>();

class SpListStore implements ListStore {
  private get site() {
    return getHost().dataSiteUrl;
  }

  private async entityType(def: ListDef): Promise<string> {
    const hit = entityTypes.get(def.key);
    if (hit) return hit;
    const r = await getHost().sp("GET", `${listApiUrl(this.site, def)}?$select=ListItemEntityTypeFullName`, undefined, NOMETA);
    if (!r.ok) fail(r, "Liste lesen");
    const t = String((r.data as { ListItemEntityTypeFullName?: string })?.ListItemEntityTypeFullName ?? "");
    if (!t) throw new DataError("Listentyp unbekannt", 500);
    entityTypes.set(def.key, t);
    return t;
  }

  async getPage(def: ListDef, opts: { filter?: string; top: number; next?: string }): Promise<PageResult> {
    let url = opts.next;
    if (!url) {
      const q = [`$select=${selectFields(def).join(",")}`, `$top=${Math.min(Math.max(opts.top, 1), 5000)}`];
      if (opts.filter) q.push(`$filter=${encodeURIComponent(opts.filter)}`);
      url = `${listApiUrl(this.site, def)}/items?${q.join("&")}`;
    }
    const r = await getHost().sp("GET", url, undefined, NOMETA);
    if (!r.ok) fail(r, "Lesen");
    const d = r.data as { value?: Record<string, unknown>[]; "odata.nextLink"?: string; "@odata.nextLink"?: string } | null;
    const rows = (d?.value ?? []).map((x) => fromSp(def, x));
    const next = d?.["odata.nextLink"] ?? d?.["@odata.nextLink"];
    return { rows, next: typeof next === "string" && next ? next : undefined };
  }

  async get(def: ListDef, id: string): Promise<Row> {
    const r = await getHost().sp("GET", `${listApiUrl(this.site, def)}/items(${Number(id)})?$select=${selectFields(def).join(",")}`, undefined, NOMETA);
    if (!r.ok) fail(r, "Lesen");
    return fromSp(def, (r.data ?? {}) as Record<string, unknown>);
  }

  async create(def: ListDef, fields: Record<string, unknown>): Promise<Row> {
    const type = await this.entityType(def);
    const r = await getHost().sp("POST", `${listApiUrl(this.site, def)}/items`, { __metadata: { type }, ...toSp(def, fields) }, VERBOSE);
    if (!r.ok) fail(r, "Speichern");
    const d = (r.data as { d?: Record<string, unknown> } | null)?.d ?? {};
    return fromSp(def, d);
  }

  async update(def: ListDef, id: string, fields: Record<string, unknown>): Promise<Row> {
    const type = await this.entityType(def);
    const r = await getHost().sp("MERGE", `${listApiUrl(this.site, def)}/items(${Number(id)})`, { __metadata: { type }, ...toSp(def, fields) }, {
      ...VERBOSE,
      "IF-MATCH": "*",
    });
    if (!r.ok) fail(r, "Aktualisieren");
    return this.get(def, id);
  }

  async remove(def: ListDef, id: string): Promise<void> {
    const r = await getHost().sp("DELETE", `${listApiUrl(this.site, def)}/items(${Number(id)})`, undefined, { ...VERBOSE, "IF-MATCH": "*" });
    if (!r.ok && r.status !== 404) fail(r, "Löschen");
  }
}

// ---------- Demo (lokale Entwicklung ohne SharePoint) ----------

const DEMO_KEY = "copilot-clues.demo-data";

class LocalListStore implements ListStore {
  private load(): Record<string, Row[]> {
    try {
      return JSON.parse(localStorage.getItem(DEMO_KEY) ?? "{}") as Record<string, Row[]>;
    } catch {
      return {};
    }
  }
  private save(db: Record<string, Row[]>) {
    localStorage.setItem(DEMO_KEY, JSON.stringify(db));
  }
  private match(row: Row, filter?: string): boolean {
    if (!filter) return true;
    const m = /^(\w+) eq '((?:[^']|'')*)'$/.exec(filter.trim());
    if (!m) return true;
    return String(row[m[1]] ?? "") === m[2].replaceAll("''", "'");
  }
  async getPage(def: ListDef, opts: { filter?: string; top: number; next?: string }): Promise<PageResult> {
    const all = (this.load()[def.key] ?? []).filter((r) => this.match(r, opts.filter));
    const start = opts.next ? Number(opts.next) : 0;
    const rows = all.slice(start, start + opts.top).map((r) => fromSp(def, r));
    const end = start + opts.top;
    return { rows, next: end < all.length ? String(end) : undefined };
  }
  async get(def: ListDef, id: string): Promise<Row> {
    const hit = (this.load()[def.key] ?? []).find((r) => r.ID === Number(id));
    if (!hit) throw new DataError("Nicht gefunden", 404);
    return fromSp(def, hit);
  }
  async create(def: ListDef, fields: Record<string, unknown>): Promise<Row> {
    const db = this.load();
    const rows = db[def.key] ?? [];
    const id = rows.reduce((m, r) => Math.max(m, Number(r.ID ?? 0)), 0) + 1;
    const row: Row = { ...toSp(def, fields), ID: id, Created: new Date().toISOString(), Modified: new Date().toISOString(), AuthorId: 1 };
    db[def.key] = [...rows, row];
    this.save(db);
    return fromSp(def, row);
  }
  async update(def: ListDef, id: string, fields: Record<string, unknown>): Promise<Row> {
    const db = this.load();
    db[def.key] = (db[def.key] ?? []).map((r) => (r.ID === Number(id) ? { ...r, ...toSp(def, fields), Modified: new Date().toISOString() } : r));
    this.save(db);
    return this.get(def, id);
  }
  async remove(def: ListDef, id: string): Promise<void> {
    const db = this.load();
    db[def.key] = (db[def.key] ?? []).filter((r) => r.ID !== Number(id));
    this.save(db);
  }
}

let store: ListStore | null = null;
export function listStore(): ListStore {
  if (!store) store = isDemoHost() ? new LocalListStore() : new SpListStore();
  return store;
}

export function listDef(key: ListKey): ListDef {
  return LISTS[key];
}
