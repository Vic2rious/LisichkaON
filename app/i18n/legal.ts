// LEGAL TEXT HELPERS + FOOTER LABELS
//
// Shared by the privacy notice (/privacy), the terms (/terms) and the
// footer links shown on every page.
//
// Document text supports two kinds of links:
//   - [label](href)              → explicit link (internal or external)
//   - info@lisichka-muenchen.de  → email addresses are linked automatically

import type { LangCode } from "./languages";

// The club's own legal pages (official website)
export const CLUB_IMPRESSUM_URL = "https://lisichka-muenchen.de/impressum/";
export const CLUB_PRIVACY_URL =
  "https://lisichka-muenchen.de/datenschutzerklarung/";
export const CLUB_EMAIL = "info@lisichka-muenchen.de";

// A section block is either a paragraph or a bullet list
export type LegalBlock = string | string[];

export type LegalDocument = {
  title: string;
  updated: string;
  intro?: string;
  sections: { heading: string; blocks: LegalBlock[] }[];
};

export type LegalStrings = {
  privacy: string;
  terms: string;
  impressum: string;
  back: string;
};

export const legalTranslations: Record<LangCode, LegalStrings> = {
  en: {
    privacy: "Privacy notice",
    terms: "Terms of use",
    impressum: "Impressum",
    back: "Go back",
  },
  bg: {
    privacy: "Поверителност",
    terms: "Условия за ползване",
    impressum: "Импресум",
    back: "Назад",
  },
  de: {
    privacy: "Datenschutzhinweise",
    terms: "Nutzungsbedingungen",
    impressum: "Impressum",
    back: "Zurück",
  },
};
