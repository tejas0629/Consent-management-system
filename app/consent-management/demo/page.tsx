import type { Metadata } from "next";
import { ConsentDemo } from "@/components/cms/demo/ConsentDemo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Live consent demo | Consent Management System | Bandiz Technoz",
  description: "Register as a patient at a fictional hospital, choose consent purpose by purpose in English or Hindi, get a receipt and withdraw — all in your browser.",
  path: "/consent-management/demo",
  og: "demo",
});

export default function DemoPage() {
  return (
    <main id="main" tabIndex={-1} className="min-h-screen bg-brand-tint px-3 pb-12 pt-8 focus:outline-none sm:px-6 sm:pt-12">
      <ConsentDemo />
    </main>
  );
}
