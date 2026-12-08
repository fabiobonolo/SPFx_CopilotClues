// Microsoft-Graph-Zugriffe für Gruppen und Benutzer. Gleiche Aufrufform wie die
// ursprünglichen Office-365-Connectoren, damit der Gruppenabgleich unverändert bleibt.
// Benötigte Berechtigungen (im SharePoint Admin Center zu genehmigen):
//   User.Read.All (Verzeichnis und Lizenzen), GroupMember.Read.All (Gruppen lesen),
//   GroupMember.ReadWrite.All (nur für den Gruppenabgleich).
import { getHost } from "@/platform/host";
import type { IOperationResult } from "@/platform/managed-apps";

async function call<T>(method: "GET" | "POST" | "DELETE", path: string, body?: unknown, headers?: Record<string, string>): Promise<IOperationResult<T>> {
  try {
    const r = await getHost().graph(method, path, body, headers);
    if (!r.ok) return { success: false, error: { status: r.status, message: r.text.slice(0, 300) } };
    return { success: true, data: (r.data ?? undefined) as T };
  } catch (error) {
    return { success: false, error };
  }
}

const q = encodeURIComponent;

interface GroupList {
  value?: { id?: string; displayName?: string; securityEnabled?: boolean }[];
}
interface MemberList {
  value?: { id?: string; displayName?: string; userPrincipalName?: string }[];
  "@odata.nextLink"?: string;
}
interface UserSearch {
  value?: { Id?: string; DisplayName?: string; UserPrincipalName?: string; AccountEnabled?: boolean; Mail?: string }[];
  "@odata.nextLink"?: string;
}

async function resolveId(upnOrId: string): Promise<string> {
  if (!upnOrId.includes("@")) return upnOrId;
  const r = await call<{ id?: string }>("GET", `/users/${q(upnOrId)}?$select=id`);
  if (!r.success || !r.data?.id) throw r.error ?? new Error("Person nicht gefunden");
  return r.data.id;
}

export const Office365GroupsService = {
  ListGroups(_a: unknown, _b: unknown, filter: string, top = 10) {
    return call<GroupList>("GET", `/groups?$filter=${q(filter)}&$top=${top}&$select=id,displayName,securityEnabled`);
  },
  async ListGroupMembers(groupId: string, top = 999) {
    return call<MemberList>("GET", `/groups/${q(groupId)}/members/microsoft.graph.user?$top=${top}&$select=id,displayName,userPrincipalName`);
  },
  async AddMemberToGroup(upnOrId: string, groupId: string): Promise<IOperationResult<unknown>> {
    try {
      const id = await resolveId(upnOrId);
      return await call("POST", `/groups/${q(groupId)}/members/$ref`, { "@odata.id": `https://graph.microsoft.com/v1.0/directoryObjects/${id}` });
    } catch (error) {
      return { success: false, error };
    }
  },
  async RemoveMemberFromGroup(upnOrId: string, groupId: string): Promise<IOperationResult<unknown>> {
    try {
      const id = await resolveId(upnOrId);
      return await call("DELETE", `/groups/${q(groupId)}/members/${q(id)}/$ref`);
    } catch (error) {
      return { success: false, error };
    }
  },
};

export const Office365UsersService = {
  /** Alle Konten, seitenweise (skipToken aus @odata.nextLink). */
  async SearchUserV2(_search: unknown, top = 999, _required = false, skipToken?: string): Promise<IOperationResult<UserSearch>> {
    const path = `/users?$top=${top}&$select=id,displayName,userPrincipalName,accountEnabled,mail${skipToken ? `&$skiptoken=${q(skipToken)}` : ""}`;
    const r = await call<{ value?: Record<string, unknown>[]; "@odata.nextLink"?: string }>("GET", path);
    if (!r.success) return { success: false, error: r.error };
    return {
      success: true,
      data: {
        value: (r.data?.value ?? []).map((u) => ({
          Id: u.id as string,
          DisplayName: u.displayName as string,
          UserPrincipalName: u.userPrincipalName as string,
          AccountEnabled: u.accountEnabled as boolean,
          Mail: u.mail as string,
        })),
        "@odata.nextLink": r.data?.["@odata.nextLink"],
      },
    };
  },
  UserProfile_V2(id: string, select: string) {
    return call<Record<string, unknown>>("GET", `/users/${q(id)}?$select=${q(select)}`);
  },
};

/** Sucht eine Gruppe über den Anzeigenamen. */
export async function findGroupByName(name: string): Promise<{ id: string; displayName: string; securityEnabled: boolean } | null> {
  const r = await Office365GroupsService.ListGroups(null, null, `displayName eq '${name.replaceAll("'", "''")}'`, 10);
  if (!r.success) throw r.error;
  const hit = (r.data?.value ?? []).find((g) => (g.displayName ?? "").toLowerCase() === name.toLowerCase() && g.id);
  return hit?.id ? { id: hit.id, displayName: hit.displayName ?? name, securityEnabled: hit.securityEnabled === true } : null;
}

/** Ist die angemeldete Person (auch verschachtelt) Mitglied der Gruppe? */
export async function isMemberOf(groupId: string): Promise<boolean> {
  const r = await call<{ value?: string[] }>("POST", "/me/checkMemberGroups", { groupIds: [groupId] });
  if (!r.success) throw r.error;
  return (r.data?.value ?? []).map((x) => x.toLowerCase()).includes(groupId.toLowerCase());
}

/** Personensuche für Admin-Dialoge (Name oder E-Mail). */
export async function searchPeople(term: string): Promise<{ id: string; name: string; upn: string; mail: string }[]> {
  const t = term.replaceAll("'", "''");
  const r = await call<{ value?: Record<string, unknown>[] }>(
    "GET",
    `/users?$top=15&$select=id,displayName,userPrincipalName,mail&$filter=${q(`startswith(displayName,'${t}') or startswith(userPrincipalName,'${t}') or startswith(mail,'${t}')`)}`,
  );
  if (!r.success) throw r.error;
  return (r.data?.value ?? []).map((u) => ({
    id: String(u.id ?? "").toLowerCase(),
    name: String(u.displayName ?? ""),
    upn: String(u.userPrincipalName ?? ""),
    mail: String(u.mail ?? ""),
  }));
}
