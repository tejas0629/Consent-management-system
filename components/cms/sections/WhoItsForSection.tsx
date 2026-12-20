import { Building2, GraduationCap, HeartPulse, Landmark, ShoppingBag } from "lucide-react";
import { Reveal, SectionShell } from "@/components/cms/ui";

const AUDIENCES = [
  { icon: HeartPulse, title: "Hospitals & Clinics", text: "Patient records, reports, tele-consults" },
  { icon: Landmark, title: "Fintech", text: "KYC, credit checks, account aggregators" },
  { icon: GraduationCap, title: "EdTech", text: "Student data, incl. parental consent" },
  { icon: ShoppingBag, title: "E-commerce", text: "Marketing, cookies, order data" },
  { icon: Building2, title: "SaaS", text: "Customer data you process for clients" },
];

export function WhoItsForSection() {
  return (
    <SectionShell
      id="who"
      tint
      eyebrow="Who it's for"
      heading="Built for Indian businesses that handle personal data"
    >
      <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {AUDIENCES.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] xl:w-auto xl:flex-1">
            <Reveal
              y={16}
              delay={i * 0.06}
              className="flex h-full items-center gap-3 rounded-2xl border border-brand-border bg-white p-3 pr-5 shadow-soft"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-brand-ink">{title}</span>
                <span className="block text-xs text-brand-body">{text}</span>
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
