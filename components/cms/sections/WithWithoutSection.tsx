import Image from "next/image";
import { Check, X } from "lucide-react";
import { Reveal, SectionShell } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { IMAGES } from "@/lib/mock-data";

const WITHOUT = [
  "Consent scattered across forms, PDFs and WhatsApp",
  "No record of who agreed to what, and when",
  "Withdrawal handled manually — or not at all",
  "Audit requests turn into a scramble",
];

const WITH = [
  "One portal for every consent you collect",
  "Timestamped, versioned, tamper-evident proof",
  "Self-service withdrawal for Data Principals",
  "Exports ready for an audit",
];

function CompareCard({ good, title, rows }: { good: boolean; title: string; rows: string[] }) {
  const Mark = good ? Check : X;
  return (
    <div
      className={cn(
        "h-full rounded-2xl border p-6 shadow-soft sm:p-8",
        good ? "border-brand-success/25 bg-gradient-to-br from-brand-success/[0.06] to-brand-primary/[0.06]" : "border-brand-border bg-brand-danger/[0.04]",
      )}
    >
      <div className="mb-5 flex items-center gap-3">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl text-white",
            good ? "bg-brand-success" : "bg-brand-danger",
          )}
          aria-hidden
        >
          <Mark className="h-5 w-5" strokeWidth={3} />
        </span>
        <h3 className="text-xl">{title}</h3>
      </div>
      <ul className="space-y-3">
        {rows.map((row) => (
          <li key={row} className="flex items-start gap-3 text-sm text-brand-ink sm:text-base">
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                good ? "bg-brand-success text-white" : "bg-brand-danger text-white",
              )}
            >
              <Mark className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
              <span className="sr-only">{good ? "Yes:" : "Problem:"}</span>
            </span>
            {row}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WithWithoutSection() {
  return (
    <SectionShell
      id="compare"
      tint
      eyebrow="Before & after"
      heading="Consent, without and with a system"
      subheading="Same law, two very different audit days."
    >
      <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_2fr]">
        <Reveal y={16}>
          <Image
            {...IMAGES.dpdpLaw}
            alt={IMAGES.dpdpLaw.alt}
            className="mx-auto h-auto w-full max-w-md rounded-2xl border border-brand-border shadow-soft"
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 448px, 100vw"
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <Reveal y={16} delay={0.08} className="h-full">
            <CompareCard good={false} title="Without a consent system" rows={WITHOUT} />
          </Reveal>
          <Reveal y={16} delay={0.16} className="h-full">
            <CompareCard good title="With Bandiz CMS" rows={WITH} />
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
