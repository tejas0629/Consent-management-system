"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { BarChart3, FileText, History, Info, LayoutDashboard, Settings, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { BrowserMock } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { downloadFile, receiptText, recordsToCsv, type AuditEntry, type ConsentRecord, type RecordFilter } from "@/lib/admin-data";
import { AuditLogView } from "./AuditLogView";
import { DashboardView } from "./DashboardView";
import { FormBuilderView } from "./FormBuilderView";
import { RecordDialog } from "./RecordDialog";
import { RecordsView } from "./RecordsView";
import { ReportsView } from "./ReportsView";
import { useToast } from "./Toast";
import { useDemoData } from "./useDemoData";

type TabId = "dashboard" | "builder" | "records" | "reports" | "audit";

const TABS: { id: TabId; label: string; icon: LucideIcon; heading: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, heading: "Dashboard" },
  { id: "builder", label: "Form Builder", icon: FileText, heading: "Form Builder" },
  { id: "records", label: "Consent Records", icon: Users, heading: "Consent Records" },
  { id: "reports", label: "Reports", icon: BarChart3, heading: "Reports" },
  { id: "audit", label: "Audit Log", icon: History, heading: "Audit Log" },
];

const today = () => new Date().toISOString().slice(0, 10);

export function AdminApp() {
  const data = useDemoData();
  const [tab, setTab] = useState<TabId>("dashboard");
  const [filter, setFilter] = useState<RecordFilter>({ query: "", status: "all" });
  const [viewing, setViewing] = useState<ConsentRecord | null>(null);
  const [extraAudit, setExtraAudit] = useState<AuditEntry[]>([]);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({} as Record<TabId, HTMLButtonElement | null>);
  const toast = useToast();

  const select = (id: TabId, focus = false) => {
    setTab(id);
    if (focus) tabRefs.current[id]?.focus();
  };

  // Arrow keys move between tabs in either layout (vertical sidebar or horizontal bar).
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.findIndex((t) => t.id === tab);
    const next: Record<string, number> = {
      ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    const j = (next[e.key] + TABS.length) % TABS.length;
    select(TABS[j].id, true);
  };

  const downloadReceipt = (r: ConsentRecord) => {
    downloadFile(`consent-receipt-${r.id}.txt`, receiptText(r), "text/plain;charset=utf-8");
    toast.show(`Receipt ${r.id} downloaded (sample).`);
  };

  const exportCsv = (rows: ConsentRecord[]) => {
    // BOM so Excel opens the UTF-8 file correctly.
    downloadFile(`consent-records-${today()}.csv`, "\uFEFF" + recordsToCsv(rows), "text/csv;charset=utf-8");
    setExtraAudit((a) => [
      { id: `X-${Date.now()}`, kind: "export", action: `Report exported (CSV, ${rows.length} records)`, actor: "You · Demo admin", at: new Date() },
      ...a,
    ]);
    toast.show(`Exported ${rows.length} records to CSV.`);
  };

  const active = TABS.find((t) => t.id === tab)!;

  return (
    <BrowserMock url="bandiztechnoz.com/consent-management/admin-demo" className="shadow-lift">
      <div role="note" className="flex items-center justify-center gap-2 border-b border-brand-border bg-brand-primary/10 px-3 py-1.5 text-center text-xs font-medium text-brand-primary">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden />
        Demo environment — sample data, nothing is stored.
      </div>

      <div className="flex flex-col md:min-h-[680px] md:flex-row">
        {/* Sidebar → horizontal tab bar on mobile */}
        <aside className="border-b border-brand-border bg-brand-tint/70 md:w-56 md:shrink-0 md:border-b-0 md:border-r">
          <div className="hidden items-center gap-2 px-4 pb-2 pt-4 md:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-white">
              <ShieldCheck className="h-4 w-4" aria-hidden />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-brand-ink">Bandiz CMS</div>
              <div className="text-[11px] text-brand-body">Demo Hospital</div>
            </div>
          </div>
          <nav aria-label="Admin sections" className="flex gap-1 overflow-x-auto p-2 md:flex-col md:overflow-visible md:p-3">
            <div role="tablist" aria-label="Admin views" className="flex gap-1 md:flex-col">
              {TABS.map((t) => {
                const Icon = t.icon;
                const selected = t.id === tab;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[t.id] = el;
                    }}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={selected}
                    aria-controls={selected ? `panel-${t.id}` : undefined}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(t.id)}
                    onKeyDown={onTabKey}
                    className={cn(
                      "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                      selected ? "bg-white text-brand-primary shadow-soft" : "text-brand-body hover:bg-white/70 hover:text-brand-ink",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div className="group relative shrink-0 md:mt-auto">
              <button
                type="button"
                aria-disabled="true"
                aria-label="Settings (disabled in this demo)"
                aria-describedby="settings-tip"
                onClick={(e) => e.preventDefault()}
                className="flex w-full cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-brand-body/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                <Settings className="h-4 w-4" aria-hidden />
                Settings
                <span className="rounded-md bg-brand-ink/10 px-1.5 py-0.5 text-[10px] font-semibold text-brand-body md:hidden">Demo</span>
              </button>
              <span
                id="settings-tip"
                role="tooltip"
                className="pointer-events-none absolute z-20 hidden whitespace-nowrap rounded-lg bg-brand-ink px-2 py-1 text-[11px] font-medium text-white opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100 md:left-full md:top-1/2 md:ml-2 md:block md:-translate-y-1/2"
              >
                Demo — settings are disabled
              </span>
            </div>
          </nav>
        </aside>

        <div
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          tabIndex={0}
          className="min-w-0 flex-1 bg-white p-4 focus-visible:outline-none sm:p-6"
        >
          <h2 className="mb-4 text-xl sm:text-2xl">{active.heading}</h2>
          {!data ? (
            <div className="space-y-3" aria-busy="true" aria-label="Loading sample data">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-24 animate-pulse rounded-2xl bg-brand-tint" />
                ))}
              </div>
              <div className="h-64 animate-pulse rounded-2xl bg-brand-tint" />
            </div>
          ) : tab === "dashboard" ? (
            <DashboardView records={data.records} now={data.now} />
          ) : tab === "builder" ? (
            <FormBuilderView />
          ) : tab === "records" ? (
            <RecordsView records={data.records} filter={filter} onFilterChange={setFilter} onView={setViewing} onDownload={downloadReceipt} />
          ) : tab === "reports" ? (
            <ReportsView records={data.records} filter={filter} onExportCsv={exportCsv} onExportPdf={() => toast.show("Demo only — PDF export isn’t available in this demo.")} />
          ) : (
            <AuditLogView entries={[...extraAudit, ...data.audit]} />
          )}
        </div>
      </div>

      <RecordDialog record={viewing} onClose={() => setViewing(null)} onDownload={downloadReceipt} />
      {toast.node}
    </BrowserMock>
  );
}
