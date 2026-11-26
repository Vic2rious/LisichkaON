// LEGAL LINKS SHOWN AT THE BOTTOM OF EVERY PAGE
//
// Privacy notice and terms are pages of this app. The Impressum is the
// club's official one on lisichka-muenchen.de.

"use client";

import Link from "next/link";

import { CLUB_IMPRESSUM_URL, legalTranslations } from "../i18n/legal";
import { useLanguage } from "../i18n/LanguageProvider";

const linkClass =
  "hover:text-orange-500 underline-offset-2 hover:underline transition-colors";

export function LegalFooter() {
  const { lang } = useLanguage();
  const t = legalTranslations[lang];

  return (
    <nav
      aria-label="Legal"
      className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-zinc-400"
    >
      <Link href="/privacy" className={linkClass}>
        {t.privacy}
      </Link>
      <Link href="/terms" className={linkClass}>
        {t.terms}
      </Link>
      <a
        href={CLUB_IMPRESSUM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {t.impressum}
      </a>
    </nav>
  );
}
