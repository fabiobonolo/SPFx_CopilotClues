// Datensätze der SharePoint-Listen, wie die App sie liest und schreibt (siehe lists.ts).

interface Base {
  ID?: number;
  Title: string;
  Created?: string;
  Modified?: string;
  AuthorId?: number;
}

export interface ChoiceValue {
  Value: string;
}

export interface SpielerdatenRead extends Base {
  SpielerId?: string;
  SpielerName?: string;
  Geloest?: boolean;
  Punkte?: number;
  WarumKorrekt?: string;
  PromptChecks?: number;
  Skill?: string;
  Kategorie?: string;
  Modus?: string;
  Zielgruppe?: string;
  Zeitpunkt?: number;
}
export type SpielerdatenWrite = SpielerdatenRead;

export interface RundenRead extends Base {
  SpielerId?: string;
  SpielerName?: string;
  Rolle?: string;
  Modus?: string;
  Familie?: string;
  Punkte?: number;
  Richtig?: number;
  Anzahl?: number;
  Zeitpunkt?: number;
}
export type RundenWrite = RundenRead;

export interface FragenpruefungRead extends Base {
  Status?: string;
  Pruefgrund?: string;
  LearnErgebnis?: string;
  LearnNotiz?: string;
  LearnGeprueftAm?: string;
  Produkt?: string;
  KorrekteAntwort?: string;
  QuelleUrl?: string;
  Kernaussage?: string;
  GeaendertAm?: number;
  GeaendertVon?: string;
  Zielgruppe?: string;
  Modus?: string;
  Familie?: string;
}
export type FragenpruefungWrite = FragenpruefungRead;

export interface FragenkatalogRead extends Base {
  Status?: string;
  FrageJson?: string;
  Ersetzt?: string;
  Herkunft?: string;
  Notiz?: string;
  Produkt?: string;
  Zielgruppe?: string;
  Modus?: string;
  QuelleUrl?: string;
  GueltigBis?: string;
}
export type FragenkatalogWrite = FragenkatalogRead;

export interface AdminsRead extends Base {
  BenutzerId?: string;
  HinzugefuegtVon?: string;
}
export type AdminsWrite = AdminsRead;

export interface SpielerregistryRead extends Base {
  SpielerId?: string;
  Email?: string;
  Typ?: ChoiceValue;
  Aktiv?: boolean;
  Quelle?: ChoiceValue;
  HinzugefuegtVon?: string;
}
export type SpielerregistryWrite = SpielerregistryRead;

export interface RanglisteRead extends Base {
  SpielerId?: string;
  Daten?: string;
  Aktualisiert?: number;
}
export type RanglisteWrite = RanglisteRead;

export interface EinstellungenRead extends Base {
  Wert?: string;
}
export type EinstellungenWrite = EinstellungenRead;

export interface IGetAllOptions {
  maxPageSize?: number;
  filter?: string;
  skipToken?: string;
}
