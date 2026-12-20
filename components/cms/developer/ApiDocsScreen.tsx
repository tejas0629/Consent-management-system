"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { CODE_LANGS, ENDPOINTS, requestSnippet, type CodeLang } from "@/lib/developer-demo";
import { CodePanel } from "./CodePanel";
import { ScreenHeader } from "@/components/cms/ui";

const METHOD_STYLE = {
  GET: "bg-[#DBEAFE] text-[#1E40AF]",
  POST: "bg-brand-success/15 text-[#166534]",
};

export function ApiDocsScreen() {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  const [lang, setLang] = useState<CodeLang>("cURL");

  const onTabKey = (e: KeyboardEvent) => {
    const i = CODE_LANGS.indexOf(lang);
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = CODE_LANGS[(i + d + CODE_LANGS.length) % CODE_LANGS.length];
    setLang(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <div>
      <ScreenHeader title="API Documentation" caption="Four endpoints cover the consent lifecycle. Expand one to see request and response." />

      <div className="mb-3 flex items-center gap-3">
        <span className="text-xs font-semibold text-brand-ink" id={`${uid}-lang`}>Language</span>
        <div role="tablist" aria-labelledby={`${uid}-lang`} className="inline-flex gap-1 rounded-xl bg-brand-tint p-1" onKeyDown={onTabKey}>
          {CODE_LANGS.map((l) => (
            <button
              key={l}
              id={`${uid}-tab-${l}`}
              role="tab"
              type="button"
              aria-selected={l === lang}
              tabIndex={l === lang ? 0 : -1}
              onClick={() => setLang(l)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary",
                l === lang ? "bg-white text-brand-primary shadow-soft" : "text-brand-body hover:text-brand-ink",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <ul className="space-y-2">
        {ENDPOINTS.map((ep, i) => {
          const isOpen = open === i;
          return (
            <li key={ep.path + ep.method} className="rounded-2xl border border-brand-border bg-white">
              <h3 className="text-sm">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-ep-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
                >
                  <span className={cn("w-12 shrink-0 rounded-md py-0.5 text-center font-mono text-[11px] font-bold", METHOD_STYLE[ep.method])}>{ep.method}</span>
                  <span className="min-w-0 flex-1">
                    <code className="block break-all font-mono text-[13px] font-semibold text-brand-ink">{ep.path}</code>
                    <span className="block text-xs font-normal text-brand-body">{ep.summary}</span>
                  </span>
                  <ChevronDown className={cn("h-4 w-4 shrink-0 text-brand-body transition", isOpen && "rotate-180")} aria-hidden />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`${uid}-ep-${i}`}
                  role="tabpanel"
                  aria-labelledby={`${uid}-tab-${lang}`}
                  className="grid gap-3 border-t border-brand-border p-3 lg:grid-cols-2"
                >
                  <CodePanel code={requestSnippet(ep, lang)} label={`${ep.method} ${ep.path} request, ${lang}`} filename={`Request · ${lang}`} maxHeight={340} />
                  <CodePanel code={ep.response} label={`${ep.method} ${ep.path} response`} filename={`Response · ${ep.status}`} maxHeight={340} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
