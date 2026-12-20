"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { BookOpen, Code2, Info, KeyRound, Terminal, Webhook, Wrench, type LucideIcon } from "lucide-react";
import { BrowserMock } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { ApiDocsScreen } from "./ApiDocsScreen";
import { ApiKeysScreen } from "./ApiKeysScreen";
import { TestLogsScreen } from "./TestLogsScreen";
import { WebhooksScreen } from "./WebhooksScreen";
import { WidgetScreen } from "./WidgetScreen";

type TabId = "keys" | "widget" | "webhooks" | "docs" | "logs";

const TABS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "keys", label: "API Keys", icon: KeyRound },
  { id: "widget", label: "JavaScript Widget", icon: Code2 },
  { id: "webhooks", label: "Webhooks", icon: Webhook },
  { id: "docs", label: "API Docs", icon: BookOpen },
  { id: "logs", label: "Test Logs", icon: Terminal },
];

/** Picture of the developer console. Only tabs, copy and the preview toggles are interactive. */
export function DevConsole() {
  const [tab, setTab] = useState<TabId>("keys");
  const refs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.findIndex((t) => t.id === tab);
    const next: Record<string, number> = {
      ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    const id = TABS[(next[e.key] + TABS.length) % TABS.length].id;
    setTab(id);
    refs.current[id]?.focus();
  };

  return (
    <BrowserMock url="bandiztechnoz.com/consent-management/developer-demo" className="shadow-lift">
      <div role="note" className="flex items-center justify-center gap-2 border-b border-brand-border bg-brand-primary/10 px-3 py-1.5 text-center text-xs font-medium text-brand-primary">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden />
        Product preview — illustrative screens, not a live console.
      </div>
      <div className="flex flex-col md:min-h-[640px] md:flex-row">
        <aside className="border-b border-brand-border bg-brand-tint/70 md:w-56 md:shrink-0 md:border-b-0 md:border-r">
          <div className="hidden items-center gap-2 px-4 pb-2 pt-4 md:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-white">
              <Wrench className="h-4 w-4" aria-hidden />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-brand-ink">Bandiz CMS</div>
              <div className="text-[11px] text-brand-body">Developers</div>
            </div>
          </div>
          <nav aria-label="Developer sections" className="overflow-x-auto p-2 md:p-3">
            <div role="tablist" aria-label="Developer views" aria-orientation="vertical" className="flex gap-1 md:flex-col">
              {TABS.map((t) => {
                const Icon = t.icon;
                const on = t.id === tab;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      refs.current[t.id] = el;
                    }}
                    role="tab"
                    id={`dev-tab-${t.id}`}
                    aria-selected={on}
                    aria-controls={on ? `dev-panel-${t.id}` : undefined}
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
        <div role="tabpanel" id={`dev-panel-${tab}`} aria-labelledby={`dev-tab-${tab}`} className="min-w-0 flex-1 bg-white p-4 sm:p-6">
          {tab === "keys" ? <ApiKeysScreen /> : tab === "widget" ? <WidgetScreen /> : tab === "webhooks" ? <WebhooksScreen /> : tab === "docs" ? <ApiDocsScreen /> : <TestLogsScreen />}
        </div>
      </div>
    </BrowserMock>
  );
}
