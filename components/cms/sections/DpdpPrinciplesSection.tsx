import { Eye, FileSearch, Handshake, Target, Undo2 } from "lucide-react";
import { FeatureCard, SectionShell } from "@/components/cms/ui";

const PRINCIPLES = [
  { icon: Handshake, title: "Free & Informed Consent", text: "No pre-ticked boxes, no bundled consent." },
  { icon: Target, title: "Specific Purpose", text: "One purpose per consent, never a blanket yes." },
  { icon: Eye, title: "Clear Notice", text: "Plain language — English or any 8th Schedule language." },
  { icon: Undo2, title: "Easy Withdrawal", text: "As easy to withdraw as it was to give." },
  { icon: FileSearch, title: "Proof on Demand", text: "Show the DPB who agreed, to what, and when." },
];

export function DpdpPrinciplesSection() {
  return (
    <SectionShell
      id="dpdp"
      tint
      eyebrow="Why it's mandatory"
      heading="What the DPDP Act asks of you"
      subheading="Five rules every Data Fiduciary must follow for consent."
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {PRINCIPLES.map((p, i) => (
          <FeatureCard
            key={p.title}
            icon={p.icon}
            title={p.title}
            text={p.text}
            index={i}
            // odd card out spans the row on 2-col mobile
            className={i === PRINCIPLES.length - 1 ? "col-span-2 md:col-span-1" : undefined}
          />
        ))}
      </div>
    </SectionShell>
  );
}
