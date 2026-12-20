import { ArrowDown, UserMinus } from "lucide-react";
import { Badge, ScreenHeader } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { WITHDRAWALS, type Withdrawal } from "@/lib/compliance-demo";
import { PURPOSE_BY_KEY } from "@/lib/consent-demo";

function Chip({ label, removed = false }: { label: string; removed?: boolean }) {
  return (
    <li
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        removed ? "border border-dashed border-[#B91C1C]/50 bg-white text-[#B91C1C]" : "bg-brand-tint text-brand-ink",
      )}
    >
      {removed && <span aria-hidden className="font-bold">−</span>}
      {removed && <span className="sr-only">Withdrawn: </span>}
      <span className={cn(removed && "line-through")}>{label}</span>
    </li>
  );
}

function Entry({ w }: { w: Withdrawal }) {
  const all = w.after.length === 0;
  const removed = w.before.filter((k) => !w.after.includes(k));
  return (
    <li className="relative rounded-2xl border border-brand-border bg-white p-4">
      <span aria-hidden className="absolute -left-[33px] top-5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-warn ring-4 ring-white" />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-semibold text-brand-ink">{w.name}</span>
        <span className="text-sm text-brand-body">{w.contact}</span>
        <Badge variant={all ? "danger" : "warn"}>{all ? "Withdrew everything" : `Withdrew ${removed.length} purpose${removed.length > 1 ? "s" : ""}`}</Badge>
      </div>
      <div className="mt-1 text-xs text-brand-body">
        {w.when} · {w.channel} · <span className="font-mono">{w.consentId}</span>
      </div>

      <div className="mt-3 grid gap-2 text-xs">
        <div>
          <div className="mb-1 font-semibold text-brand-body">Before</div>
          <ul className="flex flex-wrap gap-1.5" aria-label="Purposes before">
            {w.before.map((k) => <Chip key={k} label={PURPOSE_BY_KEY[k].label} />)}
          </ul>
        </div>
        <ArrowDown className="h-3.5 w-3.5 text-brand-body" aria-hidden />
        <div>
          <div className="mb-1 font-semibold text-brand-body">After</div>
          <ul className="flex flex-wrap gap-1.5" aria-label="Purposes after">
            {w.before.map((k) => <Chip key={k} label={PURPOSE_BY_KEY[k].label} removed={!w.after.includes(k)} />)}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function WithdrawalsScreen() {
  return (
    <div>
      <ScreenHeader title="Consent Withdrawal History" caption="Each withdrawal with who, when and exactly which purposes changed." />
      <div className="mb-3 flex items-center gap-2 text-sm text-brand-body">
        <UserMinus className="h-4 w-4 text-brand-primary" aria-hidden />
        {WITHDRAWALS.length} withdrawals in the last 7 days (sample)
      </div>
      <ol className="space-y-3 border-l-2 border-brand-border pl-6" aria-label="Withdrawals, newest first">
        {WITHDRAWALS.map((w) => <Entry key={w.consentId} w={w} />)}
      </ol>
    </div>
  );
}
