import { Braces, Globe, Hospital, Smartphone, UsersRound } from "lucide-react";
import { Reveal, SectionShell } from "@/components/cms/ui";

// Integration surfaces only: no third-party product names or logos.
const SURFACES = [
  { icon: Globe, title: "Website", text: "One script tag adds the consent banner." },
  { icon: Smartphone, title: "Mobile app", text: "Your app screens call the same consent API." },
  { icon: Hospital, title: "Hospital HIS / EMR", text: "Check consent before a record is shared." },
  { icon: UsersRound, title: "CRM", text: "Sync consent so campaigns respect every choice." },
  { icon: Braces, title: "Custom API", text: "REST endpoints and webhooks for everything else." },
];

export function IntegrationSection() {
  return (
    <SectionShell id="integrations" eyebrow="Integrations" heading="Fits the systems you already run" subheading="One consent record, shared by every place you collect data.">
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {SURFACES.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="min-w-0">
            <Reveal y={16} delay={i * 0.06} className="flex h-full flex-col rounded-2xl border border-brand-border bg-white p-5 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg">{title}</h3>
              <p className="mt-1 text-sm text-brand-body">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
