import { ArrowUpRight, Check } from "lucide-react";
import { Badge, Reveal, SectionShell } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { CONTACT_URL } from "@/lib/mock-data";

// No prices and no numeric limits: plans are scoped with each customer.
const PLANS = [
  {
    name: "Starter",
    line: "For one website getting consent right.",
    features: ["Consent banner for your website", "Purpose-wise notice and choices", "Consent receipts", "Self-service withdrawal", "Consent records with CSV export"],
  },
  {
    name: "Growth",
    line: "For teams collecting consent across web and app.",
    popular: true,
    features: ["Everything in Starter", "Website and mobile app", "REST API and webhooks", "Notice version history", "Withdrawal and access reports"],
  },
  {
    name: "Enterprise",
    line: "For hospitals and large Data Fiduciaries.",
    features: ["HIS / EMR and CRM integration", "Compliance Proof Vault and audit packs", "Role-based access", "Custom retention rules", "Guided onboarding"],
  },
];

export function PricingTeaserSection() {
  return (
    <SectionShell tint id="plans" eyebrow="Plans" heading="A plan for every stage" subheading="Pricing depends on your setup — tell us what you need.">
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <li key={p.name} className="min-w-0">
            <Reveal
              y={16}
              delay={i * 0.08}
              className={cn(
                "relative flex h-full flex-col rounded-2xl bg-white p-6 shadow-soft sm:p-7",
                p.popular ? "border-2 border-brand-primary shadow-lift" : "border border-brand-border",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-2xl">{p.name}</h3>
                {p.popular && <Badge variant="accent">Most popular</Badge>}
              </div>
              <p className="mt-1 text-sm text-brand-body">{p.line}</p>
              <ul className="mt-5 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-brand-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-success text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <a href={CONTACT_URL} className={cn("w-full", p.popular ? "btn-primary" : "btn-secondary")}>
                  Talk to us <ArrowUpRight className="h-4 w-4" aria-hidden />
                  <span className="sr-only"> about the {p.name} plan</span>
                </a>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
