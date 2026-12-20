import { Clock, Link2, PenLine } from "lucide-react";
import { ScreenHeader } from "@/components/cms/ui";
import { PROOF_POINTS } from "@/lib/compliance-demo";
import { ProofCard } from "./ProofCard";

const ICONS = [Clock, PenLine, Link2];

export function ConsentProofScreen() {
  return (
    <div>
      <ScreenHeader title="Consent Proof" caption="One record per consent: who agreed, to what notice, when and from where." />
      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr] xl:items-start">
        <ProofCard />
        <ul className="space-y-4">
          {PROOF_POINTS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li key={p.title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-brand-ink">{p.title}</span>
                  <span className="block text-sm text-brand-body">{p.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
