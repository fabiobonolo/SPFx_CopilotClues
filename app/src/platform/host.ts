import { HOST_CONTRACT_VERSION, HOST_PROPERTY, type CopilotCluesHost } from "./host-contract";
import { createDemoHost } from "./demo-host";

let cached: CopilotCluesHost | null = null;

/** Host-Brücke des SharePoint-Webparts. Ausserhalb von SharePoint (lokale Entwicklung) läuft ein Demo-Host im Browser. */
export function getHost(): CopilotCluesHost {
  if (cached) return cached;
  let found: CopilotCluesHost | null = null;
  try {
    const frame = window.frameElement as (Element & { [HOST_PROPERTY]?: CopilotCluesHost }) | null;
    if (frame && frame[HOST_PROPERTY]) found = frame[HOST_PROPERTY] ?? null;
  } catch {
    found = null;
  }
  if (found && found.version !== HOST_CONTRACT_VERSION) {
    console.warn("Copilot Clues: unerwartete Host-Version", found.version);
  }
  cached = found ?? createDemoHost();
  return cached;
}

export function isDemoHost(): boolean {
  return getHost().currentSiteUrl.startsWith("demo:");
}
