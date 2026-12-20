"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Info, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { BrowserMock } from "./BrowserMock";

export type ConsoleTab = { id: string; label: string; icon: LucideIcon; render: () => React.ReactNode };

/**
 * Product-preview shell: browser frame, banner, left sidebar of tabs (a horizontal scroll bar on
 * mobile) and one panel. Arrow keys, Home and End move between tabs.
 */
export function TabbedConsole({
  url,
  banner,
  brandIcon: BrandIcon,
  brandSub,
  label,
  idPrefix,
  tabs,
}: {
  url: string;
  banner: string;
  brandIcon: LucideIcon;
  brandSub: string;
  /** Accessible name of the tab list, e.g. "Developer views". */
  label: string;
  idPrefix: string;
  tabs: ConsoleTab[];
}) {
  const [tab, setTab] = useState(tabs[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = tabs.findIndex((t) => t.id === tab);
    const next: Record<string, number> = {
      ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    const id = tabs[(next[e.key] + tabs.length) % tabs.length].id;
    setTab(id);
    refs.current[id]?.focus();
  };

  const active = tabs.find((t) => t.id === tab)!;

  return (
    <BrowserMock url={url} className="shadow-lift">
      <div role="note" className="flex items-center justify-center gap-2 border-b border-brand-border bg-brand-primary/10 px-3 py-1.5 text-center text-xs font-medium text-brand-primary">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden />
        {banner}
      </div>
      <div className="flex flex-col md:min-h-[640px] md:flex-row">
        <aside className="border-b border-brand-border bg-brand-tint/70 md:w-56 md:shrink-0 md:border-b-0 md:border-r">
          <div className="hidden items-center gap-2 px-4 pb-2 pt-4 md:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-white">
              <BrandIcon className="h-4 w-4" aria-hidden />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-brand-ink">Bandiz CMS</div>
              <div className="text-[11px] text-brand-body">{brandSub}</div>
            </div>
          </div>
          <nav aria-label={`${label} navigation`} className="overflow-x-auto p-2 md:p-3">
            <div role="tablist" aria-label={label} className="flex gap-1 md:flex-col">
              {tabs.map((t) => {
                const Icon = t.icon;
                const on = t.id === tab;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      refs.current[t.id] = el;
                    }}
                    role="tab"
                    id={`${idPrefix}-tab-${t.id}`}
                    aria-selected={on}
                    aria-controls={on ? `${idPrefix}-panel-${t.id}` : undefined}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(t.id)}
                    onKeyDown={onKey}
                    className={cn(
                      "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                      on ? "bg-white text-brand-primary shadow-soft" : "text-brand-body hover:bg-white/70 hover:text-brand-ink",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>
        <div role="tabpanel" id={`${idPrefix}-panel-${tab}`} aria-labelledby={`${idPrefix}-tab-${tab}`} className="min-w-0 flex-1 bg-white p-4 sm:p-6">
          {active.render()}
        </div>
      </div>
    </BrowserMock>
  );
}
