// PRIVACY NOTICE PAGE (text lives in app/i18n/privacy.ts)

"use client";

import { LegalPage } from "../components/LegalPage";
import { privacyTranslations } from "../i18n/privacy";

export default function PrivacyPage() {
  return <LegalPage documents={privacyTranslations} />;
}
