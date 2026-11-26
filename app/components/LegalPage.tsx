// LAYOUT FOR THE PRIVACY NOTICE AND THE TERMS
//
// Renders a LegalDocument (see app/i18n/legal.ts) in the current language.

"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import type { LangCode } from "../i18n/languages";
import {
  legalTranslations,
  type LegalBlock,
  type LegalDocument,
} from "../i18n/legal";
import { useLanguage } from "../i18n/LanguageProvider";
import { LanguageSwitcher } from "../i18n/LanguageSwitcher";
import { LegalFooter } from "./LegalFooter";

const linkClass =
  "text-orange-600 hover:text-orange-700 underline underline-offset-2 break-words";

// Turns "[label](href)" and email addresses into links.
const TOKEN =
  /\[([^\]]+)\]\(([^)\s]+)\)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function richText(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;

  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));

    if (m[1] && m[2]) {
      const href = m[2];
      const external = /^https?:\/\//.test(href);
      out.push(
        external ? (
          <a
            key={start}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {m[1]}
          </a>
        ) : (
          <Link key={start} href={href} className={linkClass}>
            {m[1]}
          </Link>
        )
      );
    } else if (m[3]) {
      out.push(
        <a key={start} href={`mailto:${m[3]}`} className={linkClass}>
          {m[3]}
        </a>
      );
    }

    last = start + m[0].length;
  }

  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ block }: { block: LegalBlock }) {
  if (Array.isArray(block)) {
    return (
      <ul className="list-disc pl-5 flex flex-col gap-1.5 marker:text-orange-400">
        {block.map((item, i) => (
          <li key={i}>{richText(item)}</li>
        ))}
      </ul>
    );
  }
  return <p>{richText(block)}</p>;
}

export function LegalPage({
  documents,
}: {
  documents: Record<LangCode, LegalDocument>;
}) {
  const { lang } = useLanguage();
  const doc = documents[lang];
  const t = legalTranslations[lang];

  return (
    <main className="min-h-screen bg-[#f8f8f6] relative overflow-hidden flex items-start justify-center px-4 py-8">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,146,60,0.18),transparent_40%)]" />
      <div className="absolute -top-24 -left-20 w-72 h-72 bg-red-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-500/10 blur-3xl rounded-full" />

      <div className="relative z-10 w-full max-w-2xl">
        <article
          lang={lang}
          className="backdrop-blur-xl bg-white/80 border border-orange-200 rounded-3xl p-6 sm:p-8 shadow-2xl"
        >
          <LanguageSwitcher />

          <header className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight text-balance">
              {doc.title}
            </h1>
            <p className="mt-1 text-xs text-zinc-400">{doc.updated}</p>
            {doc.intro && (
              <p className="mt-4 text-sm text-zinc-600 leading-relaxed">
                {richText(doc.intro)}
              </p>
            )}
          </header>

          <div className="flex flex-col gap-6 text-sm text-zinc-600 leading-relaxed">
            {doc.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-2">
                <h2 className="text-base font-bold text-zinc-900">
                  {section.heading}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-100">
            <Link
              href="/"
              className="block w-full text-center rounded-2xl bg-orange-400 text-black font-bold py-3.5 px-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(251,146,60,0.45)]"
            >
              {t.back}
            </Link>
            <LegalFooter />
          </div>
        </article>
      </div>
    </main>
  );
}
