// Ersatz für die Datenschnittstelle der ursprünglichen Managed-App-Plattform:
// gleiche Ergebnisform, damit die Spiel-Logik unverändert bleibt.
import { getHost } from "./host";

export interface IOperationResult<T> {
  success: boolean;
  data?: T;
  error?: unknown;
  /** Fortsetzung für seitenweises Lesen (undurchsichtig) */
  skipToken?: string;
}

export interface CurrentUser {
  objectId: string;
  fullName: string;
  email: string;
  tenantId: string;
}

export async function getUser(): Promise<CurrentUser> {
  const u = getHost().user;
  if (!u.aadObjectId) throw new Error("Keine Entra-Identität verfügbar.");
  return { objectId: u.aadObjectId.toLowerCase(), fullName: u.displayName, email: u.email, tenantId: u.tenantId };
}
