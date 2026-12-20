import { FileArchive, FileClock, FileSpreadsheet, FileText, Info } from "lucide-react";
import { InertButton, ScreenHeader } from "@/components/cms/ui";
import { REPORTS } from "@/lib/compliance-demo";

const ICONS = { audit: FileArchive, register: FileSpreadsheet, withdrawal: FileClock, access: FileText };
const NOTE = "Generated in the live product";

export function ReportsScreen() {
  return (
    <div>
      <ScreenHeader title="Exportable Reports" caption="Ready-made reports for audits, boards and data principal requests." />
      <ul className="grid gap-4 sm:grid-cols-2">
        {REPORTS.map((r) => {
          const Icon = ICONS[r.key];
          return (
            <li key={r.key} className="flex flex-col rounded-2xl border border-brand-border bg-white p-5 shadow-soft">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-3 text-lg">{r.title}</h3>
              <p className="mt-1 text-sm text-brand-body">{r.text}</p>
              <div className="mt-auto flex gap-2 pt-4">
                <InertButton variant="secondary" align="left" note={NOTE} label={`Export ${r.title} as CSV`}>CSV</InertButton>
                <InertButton variant="secondary" align="left" note={NOTE} label={`Export ${r.title} as PDF`}>PDF</InertButton>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex items-center gap-2 text-xs text-brand-body">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden />
        Preview only — exports are generated in the live product.
      </p>
    </div>
  );
}
