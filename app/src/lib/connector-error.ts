// Verständliche Fehlermeldungen für Daten- und Graph-Zugriffe.

function statusOf(error: unknown): number | undefined {
  if (error && typeof error === "object" && "status" in error) {
    const s = (error as { status?: unknown }).status;
    return typeof s === "number" ? s : undefined;
  }
  return undefined;
}

/** true, wenn der Zugriff durch fehlende Berechtigung oder eine Richtlinie blockiert wurde. */
export function isConnectorPolicyBlock(error: unknown): boolean {
  const s = statusOf(error);
  return s === 401 || s === 403;
}

export function connectorErrorMessage(error: unknown, connector: string): string {
  const s = statusOf(error);
  if (s === 401 || s === 403) return `Kein Zugriff auf ${connector}. Bitte Berechtigungen prüfen (siehe Installationsanleitung).`;
  if (s === 404) return `${connector}: nicht gefunden. Ist Copilot Clues auf der Daten-Website eingerichtet?`;
  if (s === 429 || (s !== undefined && s >= 500)) return `${connector} ist gerade nicht erreichbar. Bitte später erneut versuchen.`;
  return `${connector} konnte nicht geladen werden.`;
}
