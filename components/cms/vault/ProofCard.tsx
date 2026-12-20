import { Fingerprint, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { PROOF } from "@/lib/compliance-demo";

const ROWS: [string, string][] = [
  ["Timestamp", PROOF.timestamp],
  ["IP address", PROOF.ip],
  ["Device", PROOF.device],
  ["Browser", PROOF.browser],
  ["Notice version", PROOF.noticeVersion],
  ["Data Fiduciary", PROOF.fiduciary],
];

/** Static picture of one consent proof. No hooks, so it renders on the server too. */
export function ProofCard({ className }: { className?: string }) {
  return (
    <figure className={cn("min-w-0 rounded-2xl border border-brand-border bg-white p-5 shadow-soft sm:p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wide text-brand-body">Consent proof</div>
          <div className="mt-0.5 font-mono text-base font-bold text-brand-ink">{PROOF.consentId}</div>
        </div>
        <Badge variant="success">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Tamper-evident
        </Badge>
      </div>

      <div className="mt-4 rounded-xl bg-brand-ink p-3">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#C4B5FD]">
          <Fingerprint className="h-3.5 w-3.5" aria-hidden /> SHA-256 · sample
        </div>
        <code className="mt-1 block break-all font-mono text-[11px] leading-relaxed text-[#86EFAC]">{PROOF.hash}</code>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {ROWS.map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-xs text-brand-body">{k}</dt>
            <dd className="font-medium text-brand-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="sr-only">Sample consent proof for {PROOF.consentId}</figcaption>
    </figure>
  );
}
