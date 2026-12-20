import { Check, Minus } from "lucide-react";
import { DEMO_PURPOSES } from "@/lib/consent-demo";
import type { ConsentRecord } from "@/lib/cms-store";

/** Granted purposes as green chips, the rest as grey — with icons and group labels, not colour alone. */
export function PurposeChips({ purposes }: { purposes: ConsentRecord["purposes"] }) {
  const granted = DEMO_PURPOSES.filter((p) => purposes[p.key].granted);
  const notGranted = DEMO_PURPOSES.filter((p) => !purposes[p.key].granted);
  return (
    <div className="space-y-3">
      <ChipGroup title={`Granted (${granted.length})`} items={granted.map((p) => p.label)} on />
      <ChipGroup
        title={`Not granted (${notGranted.length})`}
        items={notGranted.map((p) => (purposes[p.key].withdrawnAt ? `${p.label} — withdrawn` : p.label))}
        on={false}
      />
    </div>
  );
}

function ChipGroup({ title, items, on }: { title: string; items: string[]; on: boolean }) {
  if (!items.length) return null;
  const Icon = on ? Check : Minus;
  return (
    <div>
      <div className="mb-1.5 text-xs font-semibold text-brand-body">{title}</div>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((label) => (
          <li
            key={label}
            className={
              on
                ? "inline-flex items-center gap-1 rounded-full bg-brand-success/10 px-2.5 py-1 text-xs font-semibold text-[#166534] ring-1 ring-inset ring-brand-success/25"
                : "inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200"
            }
          >
            <Icon className="h-3 w-3" strokeWidth={3} aria-hidden />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
