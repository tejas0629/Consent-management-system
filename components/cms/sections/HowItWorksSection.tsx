import { SectionShell, StepFlow } from "@/components/cms/ui";

const STEPS = [
  { title: "Build the form", text: "Pick the data and the purpose behind each field." },
  { title: "Embed it", text: "One script tag, or call the API." },
  { title: "User decides", text: "Accept, reject or pick purpose by purpose." },
  { title: "Proof is stored", text: "Record saved, receipt sent, withdrawal link live." },
];

export function HowItWorksSection() {
  return (
    <SectionShell
      id="how-it-works"
      tint
      eyebrow="How it works"
      heading="Live in four steps"
      subheading="From blank form to stored proof, without rebuilding your app."
    >
      <StepFlow steps={STEPS} />
    </SectionShell>
  );
}
