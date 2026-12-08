import { HOST_CONTRACT_VERSION, type CopilotCluesHost, type HostResponse } from "./host-contract";

// Demo-Host für die lokale Entwicklung (npm run dev): keine Anmeldung, keine SharePoint-
// oder Graph-Aufrufe. Spielstände landen im localStorage dieses Browsers.

const notAvailable = async (): Promise<HostResponse> => ({
  status: 501,
  ok: false,
  data: null,
  text: "Im Demo-Modus nicht verfügbar",
});

export function createDemoHost(): CopilotCluesHost {
  return {
    version: HOST_CONTRACT_VERSION,
    user: {
      aadObjectId: "00000000-0000-4000-8000-000000000001",
      displayName: "Demo Spieler",
      email: "demo@example.com",
      loginName: "demo@example.com",
      tenantId: "00000000-0000-4000-8000-000000000000",
    },
    currentSiteUrl: "demo:local",
    dataSiteUrl: "demo:local",
    dataSiteSource: "current",
    hostKind: "sharepoint",
    locale: navigator.language || "de-DE",
    sp: notAvailable,
    graph: notAvailable,
  };
}
