import {
  AdminTeaserSection,
  DeveloperPanelSection,
  DpdpPrinciplesSection,
  FourPillarsSection,
  HeroSection,
  HowItWorksSection,
  WhoItsForSection,
  WithWithoutSection,
} from "@/components/cms/sections";

// Sections are server components; icons are rendered on the server and only finished
// markup crosses into the client <Reveal> wrapper, so no component functions are serialized.
export default function ConsentManagementPage() {
  return (
    <main>
      <HeroSection />
      <DpdpPrinciplesSection />
      <WithWithoutSection />
      <FourPillarsSection />
      <HowItWorksSection />
      <AdminTeaserSection />
      <DeveloperPanelSection />
      <WhoItsForSection />
    </main>
  );
}
