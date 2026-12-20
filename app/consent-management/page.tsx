import type { Metadata } from "next";
import {
  AdminTeaserSection,
  ComplianceVaultSection,
  DeveloperPanelSection,
  DpdpPrinciplesSection,
  FaqSection,
  FinalCtaSection,
  FourPillarsSection,
  HeroSection,
  HowItWorksSection,
  IntegrationSection,
  PricingTeaserSection,
  WhoItsForSection,
  WithWithoutSection,
} from "@/components/cms/sections";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Consent Management System for the DPDP Act | Bandiz Technoz",
  description: "Consent management for India's DPDP Act 2023: plain-language notices, choice by purpose, easy withdrawal, consent receipts and audit-ready records.",
  path: "/consent-management",
  og: "overview",
});

// Sections are server components; icons are rendered on the server and only finished
// markup crosses into the client <Reveal> wrapper, so no component functions are serialized.
export default function ConsentManagementPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <HeroSection />
      <DpdpPrinciplesSection />
      <WithWithoutSection />
      <FourPillarsSection />
      <HowItWorksSection />
      <AdminTeaserSection />
      <DeveloperPanelSection />
      <ComplianceVaultSection />
      <WhoItsForSection />
      <IntegrationSection />
      <PricingTeaserSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
