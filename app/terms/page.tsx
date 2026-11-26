// TERMS OF USE PAGE (text lives in app/i18n/terms.ts)

"use client";

import { LegalPage } from "../components/LegalPage";
import { termsTranslations } from "../i18n/terms";

export default function TermsPage() {
  return <LegalPage documents={termsTranslations} />;
}
