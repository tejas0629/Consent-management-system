import { SectionShell } from "@/components/cms/ui";
import { FaqAccordion } from "./FaqAccordion";

// Modest by design: say what the product does; never promise a regulator's view or a certification.
const FAQS = [
  {
    q: "Is this DPDP compliant?",
    a: "It is built around the Act's consent rules: notice, choice by purpose, withdrawal and proof. Compliance also depends on your own processes, which no software can cover alone.",
  },
  {
    q: "How long does integration take?",
    a: "The website banner is one script tag. Apps, HIS / EMR and CRM links depend on your systems, so we agree a plan after a short scoping call.",
  },
  {
    q: "Where is the data stored?",
    a: "Consent records are hosted in India and encrypted at rest. Only the roles you approve can see them, and every view is logged.",
  },
  {
    q: "Can we white-label it?",
    a: "The banner, notice and receipt carry your name and brand colours. Talk to us if you need deeper white-labelling.",
  },
  {
    q: "Do we need fresh consent from existing users?",
    a: "For data collected before the Act, you must send people a notice; they can keep or withdraw consent. The system sends it and records each reply — check specifics with your lawyer.",
  },
  {
    q: "What exactly is a consent receipt?",
    a: "A record the person gets right after deciding: what they agreed to, which notice version, when, and how to withdraw. You can get one in the live demo.",
  },
];

export function FaqSection() {
  return (
    <SectionShell id="faq" eyebrow="FAQ" heading="Questions we hear most">
      <div className="mx-auto max-w-3xl">
        <FaqAccordion items={FAQS} />
      </div>
    </SectionShell>
  );
}
