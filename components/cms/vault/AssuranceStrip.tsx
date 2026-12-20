import { History, Lock, MapPin, UserCog } from "lucide-react";
import { ASSURANCES } from "@/lib/compliance-demo";

const ICONS = [Lock, MapPin, History, UserCog];

export function AssuranceStrip() {
  return (
    <ul className="grid grid-cols-2 gap-3 rounded-2xl bg-brand-ink p-4 sm:p-5 lg:grid-cols-4" aria-label="How the vault keeps proof safe">
      {ASSURANCES.map((a, i) => {
        const Icon = ICONS[i];
        return (
          <li key={a} className="flex items-center gap-2.5 text-sm font-semibold text-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <Icon className="h-4 w-4 text-[#C4B5FD]" aria-hidden />
            </span>
            {a}
          </li>
        );
      })}
    </ul>
  );
}
