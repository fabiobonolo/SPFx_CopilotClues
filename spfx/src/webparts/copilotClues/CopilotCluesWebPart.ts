import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneSlider,
  PropertyPaneLabel
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { SPHttpClient, type SPHttpClientResponse, type AadTokenProvider } from '@microsoft/sp-http';

import * as strings from 'CopilotCluesWebPartStrings';
import { APP_SCRIPT, APP_STYLE } from './appAssets';
import {
  HOST_CONTRACT_VERSION,
  HOST_PROPERTY,
  type CopilotCluesHost,
  type GraphMethod,
  type HostResponse,
  type SpMethod
} from './HostContract';

export interface ICopilotCluesWebPartProps {
  /** Optional: Website mit den Copilot-Clues-Listen. Leer = Tenant-Standard oder aktuelle Website. */
  dataSiteUrl: string;
  /** Mindesthöhe in Pixeln (auf SharePoint-Seiten) */
  minHeight: number;
}

const TENANT_DATA_SITE_KEY: string = 'CopilotClues.DataSiteUrl';
const GRAPH: string = 'https://graph.microsoft.com';

type FramedElement = HTMLIFrameElement & { [HOST_PROPERTY]?: CopilotCluesHost };

/**
 * Copilot Clues: Who am AI?
 *
 * Der Webpart ist bewusst schlank: Er lädt die Spiel-App (eine JavaScript- und eine CSS-Datei
 * aus dem App-Katalog) in ein eigenes iFrame im selben Ursprung. So bleiben Design und Verhalten
 * der App unverändert und SharePoint-Seiten werden nicht durch App-Stile beeinflusst.
 * Die App erhält über eine Host-Brücke Zugriff auf SharePoint-REST (SPHttpClient)
 * und Microsoft Graph (Token der SharePoint-Framework-Anwendung, im Admin Center genehmigt).
 */
export default class CopilotCluesWebPart extends BaseClientSideWebPart<ICopilotCluesWebPartProps> {
  private _frame: FramedElement | undefined;
  private _dataSiteUrl: string = '';
  private _dataSiteSource: CopilotCluesHost['dataSiteSource'] = 'current';
  private _tokenProvider: AadTokenProvider | undefined;
  private _fitHandler: () => void = (): void => this._fit();

  protected async onInit(): Promise<void> {
    await super.onInit();
    await this._resolveDataSite();
  }

  public render(): void {
    if (this._frame) {
      this._fit();
      return;
    }
    const frame: FramedElement = document.createElement('iframe') as FramedElement;
    frame.title = 'Copilot Clues: Who am AI?';
    frame.setAttribute('allow', 'clipboard-write; fullscreen');
    frame.style.border = '0';
    frame.style.width = '100%';
    frame.style.display = 'block';
    frame.style.background = 'transparent';
    frame[HOST_PROPERTY] = this._createHost();

    let populated: boolean = false;
    const populate = (): void => {
      if (populated || !frame.contentDocument) {
        return;
      }
      populated = true;
      this._populate(frame);
    };
    frame.addEventListener('load', populate);

    this.domElement.innerHTML = '';
    this.domElement.style.position = 'relative';
    this.domElement.appendChild(frame);
    this._frame = frame;
    // Chromium lädt about:blank synchron, Firefox asynchron – beide Fälle abdecken.
    if (frame.contentDocument && frame.contentDocument.readyState === 'complete') {
      populate();
    }
    window.addEventListener('resize', this._fitHandler);
    this._fit();
  }

  /** Baut das iFrame-Dokument per DOM-API auf (kein Inline-Skript, CSP-konform). */
  private _populate(frame: HTMLIFrameElement): void {
    const doc: Document = frame.contentDocument as Document;
    const base: string = this._assetBaseUrl();
    const lang: string = this.context.pageContext.cultureInfo.currentUICultureName || 'de-DE';
    doc.documentElement.lang = lang.split('-')[0];

    const meta: HTMLMetaElement = doc.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1';
    doc.head.appendChild(meta);

    const title: HTMLTitleElement = doc.createElement('title');
    title.textContent = 'Copilot Clues: Who am AI?';
    doc.head.appendChild(title);

    const css: HTMLLinkElement = doc.createElement('link');
    css.rel = 'stylesheet';
    css.href = base + APP_STYLE;
    doc.head.appendChild(css);

    const root: HTMLDivElement = doc.createElement('div');
    root.id = 'root';
    doc.body.appendChild(root);

    const script: HTMLScriptElement = doc.createElement('script');
    script.src = base + APP_SCRIPT;
    script.addEventListener('error', () => {
      root.textContent = strings.LoadError;
    });
    doc.body.appendChild(script);
  }

  /** Basis-URL der Dateien dieses Pakets (App-Katalog bzw. Microsoft-365-CDN). */
  private _assetBaseUrl(): string {
    const urls: string[] = this.context.manifest.loaderConfig.internalModuleBaseUrls;
    const base: string = urls && urls.length > 0 ? urls[0] : '';
    return base.endsWith('/') ? base : base + '/';
  }

  /** Höhe: im Vollbild (Teams, App-Seite) den verfügbaren Platz füllen, sonst Mindesthöhe. */
  private _fit(): void {
    if (!this._frame) {
      return;
    }
    const top: number = this.domElement.getBoundingClientRect().top + window.scrollY;
    const available: number = window.innerHeight - Math.max(0, top) - 4;
    const min: number = this.properties.minHeight || 760;
    const inTeams: boolean = !!this.context.sdks.microsoftTeams;
    const height: number = inTeams ? Math.max(available, 480) : Math.max(min, available);
    this._frame.style.height = `${height}px`;
  }

  private async _resolveDataSite(): Promise<void> {
    const current: string = this.context.pageContext.web.absoluteUrl.replace(/\/$/, '');
    const prop: string = (this.properties.dataSiteUrl || '').trim().replace(/\/$/, '');
    if (prop) {
      this._dataSiteUrl = prop;
      this._dataSiteSource = 'property';
      return;
    }
    try {
      const r: SPHttpClientResponse = await this.context.spHttpClient.get(
        `${current}/_api/web/GetStorageEntity('${TENANT_DATA_SITE_KEY}')`,
        SPHttpClient.configurations.v1,
        { headers: { Accept: 'application/json;odata=nometadata', 'odata-version': '' } }
      );
      if (r.ok) {
        const d: { Value?: string } = await r.json();
        const v: string = (d && d.Value ? d.Value : '').trim().replace(/\/$/, '');
        if (v) {
          this._dataSiteUrl = v;
          this._dataSiteSource = 'tenant';
          return;
        }
      }
    } catch {
      // keine Tenant-Einstellung: aktuelle Website verwenden
    }
    this._dataSiteUrl = current;
    this._dataSiteSource = 'current';
  }

  private _createHost(): CopilotCluesHost {
    const ctx: CopilotCluesWebPart["context"] = this.context;
    const user: CopilotCluesWebPart["context"]["pageContext"]["user"] = ctx.pageContext.user;
    const aad: CopilotCluesWebPart["context"]["pageContext"]["aadInfo"] = ctx.pageContext.aadInfo;
    return {
      version: HOST_CONTRACT_VERSION,
      user: {
        aadObjectId: aad && aad.userId ? aad.userId.toString() : '',
        displayName: user.displayName,
        email: user.email,
        loginName: user.loginName,
        tenantId: aad && aad.tenantId ? aad.tenantId.toString() : ''
      },
      currentSiteUrl: ctx.pageContext.web.absoluteUrl.replace(/\/$/, ''),
      dataSiteUrl: this._dataSiteUrl,
      dataSiteSource: this._dataSiteSource,
      hostKind: ctx.sdks.microsoftTeams ? 'teams' : 'sharepoint',
      locale: ctx.pageContext.cultureInfo.currentUICultureName,
      sp: (method: SpMethod, url: string, body?: unknown, headers?: Record<string, string>): Promise<HostResponse> =>
        this._sp(method, url, body, headers),
      graph: (method: GraphMethod, path: string, body?: unknown, headers?: Record<string, string>): Promise<HostResponse> =>
        this._graph(method, path, body, headers)
    };
  }

  private async _sp(method: SpMethod, url: string, body?: unknown, headers?: Record<string, string>): Promise<HostResponse> {
    if (!this._isSameTenant(url)) {
      return { status: 400, ok: false, data: undefined, text: 'URL outside SharePoint' };
    }
    const h: Record<string, string> = { Accept: 'application/json;odata=nometadata', 'odata-version': '', ...(headers || {}) };
    let res: SPHttpClientResponse;
    if (method === 'GET') {
      res = await this.context.spHttpClient.get(url, SPHttpClient.configurations.v1, { headers: h });
    } else {
      if (method === 'MERGE' || method === 'DELETE') {
        h['X-HTTP-Method'] = method;
        if (!h['IF-MATCH']) {
          h['IF-MATCH'] = '*';
        }
      }
      res = await this.context.spHttpClient.post(url, SPHttpClient.configurations.v1, {
        headers: h,
        body: body === undefined ? undefined : JSON.stringify(body)
      });
    }
    return this._read(res.status, res.ok, await res.text());
  }

  private async _graph(method: GraphMethod, path: string, body?: unknown, headers?: Record<string, string>): Promise<HostResponse> {
    if (!path.startsWith('/')) {
      return { status: 400, ok: false, data: undefined, text: 'Invalid Graph path' };
    }
    if (!this._tokenProvider) {
      this._tokenProvider = await this.context.aadTokenProviderFactory.getTokenProvider();
    }
    const token: string = await this._tokenProvider.getToken(GRAPH);
    const h: Record<string, string> = { Authorization: `Bearer ${token}`, Accept: 'application/json', ...(headers || {}) };
    if (body !== undefined) {
      h['Content-Type'] = 'application/json';
    }
    const res: Response = await fetch(`${GRAPH}/v1.0${path}`, {
      method,
      headers: h,
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    return this._read(res.status, res.ok, await res.text());
  }

  private _read(status: number, ok: boolean, text: string): HostResponse {
    let data: unknown = undefined;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = undefined;
      }
    }
    return { status, ok, data, text };
  }

  /** Nur Aufrufe an SharePoint-Websites dieses Tenants weiterreichen. */
  private _isSameTenant(url: string): boolean {
    try {
      const target: URL = new URL(url);
      const here: URL = new URL(this.context.pageContext.web.absoluteUrl);
      return target.protocol === 'https:' && target.hostname === here.hostname;
    } catch {
      return false;
    }
  }

  protected onDispose(): void {
    window.removeEventListener('resize', this._fitHandler);
    this._frame = undefined;
    super.onDispose();
  }

  protected get disableReactivePropertyChanges(): boolean {
    return true;
  }

  protected onAfterPropertyPaneChangesApplied(): void {
    // Neue Daten-Website: App neu laden
    this._resolveDataSite()
      .then(() => {
        window.removeEventListener('resize', this._fitHandler);
        this._frame = undefined;
        this.render();
      })
      .catch(() => {
        /* Fehler beim Neuladen ignorieren */
      });
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.DataGroupName,
              groupFields: [
                PropertyPaneTextField('dataSiteUrl', {
                  label: strings.DataSiteUrlLabel,
                  description: strings.DataSiteUrlDescription,
                  placeholder: 'https://contoso.sharepoint.com/sites/copilot-clues'
                }),
                PropertyPaneLabel('dataSiteInfo', { text: `${strings.CurrentDataSite} ${this._dataSiteUrl}` })
              ]
            },
            {
              groupName: strings.LayoutGroupName,
              groupFields: [
                PropertyPaneSlider('minHeight', { label: strings.MinHeightLabel, min: 480, max: 2000, step: 20 })
              ]
            }
          ]
        }
      ]
    };
  }
}
