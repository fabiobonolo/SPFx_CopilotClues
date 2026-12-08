// Vertrag zwischen dem SharePoint-Framework-Webpart (Host) und der Spiel-App.
// Der Webpart erzeugt ein iFrame im selben Ursprung (SharePoint) und hängt dieses
// Objekt an das iFrame-Element. Die App liest es über window.frameElement.
// Wichtig: Die Datei existiert identisch in spfx/src/webparts/copilotClues/HostContract.ts.

export const HOST_PROPERTY = "__copilotCluesHost";
export const HOST_CONTRACT_VERSION = 1;

export type SpMethod = "GET" | "POST" | "MERGE" | "DELETE";
export type GraphMethod = "GET" | "POST" | "PATCH" | "DELETE";

export interface HostResponse {
  status: number;
  ok: boolean;
  /** Geparstes JSON, sonst null */
  data: unknown;
  text: string;
}

export interface HostUser {
  /** Entra-Objekt-ID der angemeldeten Person */
  aadObjectId: string;
  displayName: string;
  email: string;
  loginName: string;
  tenantId: string;
}

export interface CopilotCluesHost {
  version: number;
  user: HostUser;
  /** Website, auf der der Webpart läuft (in Teams: Team-Website bzw. Stammwebsite) */
  currentSiteUrl: string;
  /** Website mit den Copilot-Clues-Listen */
  dataSiteUrl: string;
  /** Woher die Daten-Website stammt */
  dataSiteSource: "property" | "tenant" | "current";
  hostKind: "sharepoint" | "teams";
  /** z. B. "de-DE" */
  locale: string;
  /** SharePoint-REST über SPHttpClient (Anmeldung und Request Digest übernimmt der Host) */
  sp: (method: SpMethod, url: string, body?: unknown, headers?: Record<string, string>) => Promise<HostResponse>;
  /** Microsoft Graph v1.0 mit dem Token der SharePoint-Framework-Anwendung (path ohne Host, z. B. "/me") */
  graph: (method: GraphMethod, path: string, body?: unknown, headers?: Record<string, string>) => Promise<HostResponse>;
}
