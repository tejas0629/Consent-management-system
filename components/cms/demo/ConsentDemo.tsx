"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DemoFooter, Eyebrow } from "@/components/cms/ui";
import { getLanguage, setLanguage } from "@/lib/cms-store";
import { DEFAULT_LANG, translate, type Lang } from "@/lib/consent-i18n";
import { HOSPITAL } from "@/lib/consent-demo";
import { ConsentWizard } from "./ConsentWizard";
import { LangProvider } from "./i18n";
import { LanguageSwitch } from "./LanguageSwitch";

/**
 * The whole demo page body. Owns the language: switching only re-renders text, so the wizard's
 * state (step, form, choices) is untouched. lang="en|hi" on the container lets screen readers
 * switch voice.
 */
export function ConsentDemo() {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [announce, setAnnounce] = useState<{ text: string; lang: Lang } | null>(null);

  useEffect(() => {
    void getLanguage().then((saved) => saved && setLang(saved));
  }, []);

  const change = (next: Lang) => {
    if (next === lang) return;
    setLang(next);
    void setLanguage(next);
    setAnnounce({ text: translate(next, "lang.changed"), lang: next });
  };

  const t = (id: Parameters<typeof translate>[1], vars?: Parameters<typeof translate>[2]) => translate(lang, id, vars);

  return (
    <LangProvider lang={lang}>
      <div lang={lang} className="mx-auto max-w-3xl">
        <div className="no-print mb-6 flex flex-col items-start gap-3">
          <Link href="/consent-management" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary-2">
            <ArrowLeft className="h-4 w-4" aria-hidden /> {t("page.back")}
          </Link>
          <Eyebrow>{t("page.eyebrow")}</Eyebrow>
          <h1 className="text-3xl leading-tight sm:text-4xl">{t("page.title", { hospital: HOSPITAL.name })}</h1>
        </div>

        <ConsentWizard languageSwitch={<LanguageSwitch value={lang} onChange={change} />} />

        <p role="status" aria-live="polite" lang={announce?.lang} className="sr-only">
          {announce?.text}
        </p>

        <DemoFooter lead={t("page.footer.demoOnly")} extra={t("page.footer.staysHere")} />
      </div>
    </LangProvider>
  );
}
