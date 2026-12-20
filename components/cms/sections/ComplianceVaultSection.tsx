import Link from "next/link";
import { ArrowRight, FileDown, FileStack, Fingerprint, ScrollText } from "lucide-react";
import { ProofCard } from "@/components/cms/vault/ProofCard";
import { Reveal, SectionShell } from "@/components/cms/ui";

const POINTS = [
  { icon: Fingerprint, text: "Consent proof with a tamper-evident hash" },
  { icon: FileStack, text: "Every notice version, with a side-by-side diff" },
  { icon: ScrollText, text: "Withdrawal history and data access logs" },
  { icon: FileDown, text: "Audit-ready reports in CSV and PDF" },
];

export function ComplianceVaultSection() {
  return (
    <SectionShell id="compliance" eyebrow="Compliance Proof Vault" heading="Proof you can produce on demand" subheading="Who agreed, to which notice, when — and every change since.">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal y={16} className="min-w-0">
          <ProofCard className="shadow-lift" />
        </Reveal>
        <div className="flex flex-col items-start gap-6">
          <ul className="space-y-4">
            {POINTS.map(({ icon: Icon, text }, i) => (
              <li key={text}>
                <Reveal y={16} delay={0.08 * (i + 1)} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-medium text-brand-ink">{text}</span>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal y={16} delay={0.4}>
            <Link href="/consent-management/compliance-demo" className="btn-primary">
              Open the vault preview <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
