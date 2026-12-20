import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, FileCheck2, LayoutDashboard, ShieldCheck, Code2, UserCheck } from "lucide-react";
import { Badge, BrowserMock, FeatureCard, PhoneMock, SectionShell, StatTile, StepFlow } from "@/components/cms/ui";
import { IMAGES } from "@/lib/mock-data";

export default function ConsentManagementPage() {
  return (
    <main>
      <SectionShell
        eyebrow="DPDP Act 2023 Ready"
        heading="Consent Management System"
        subheading="Collect, track and prove consent — the way the DPDP Act expects."
      >
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <Link href="/consent-management/demo" className="btn-primary">
            Try the live demo <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/consent-management/admin-demo" className="btn-secondary">
            Admin demo
          </Link>
          <Link href="/consent-management/developer-demo" className="btn-secondary">
            Developer demo
          </Link>
        </div>
        <BrowserMock url="bandiztechnoz.com/consent-management" className="mx-auto max-w-4xl">
          <Image {...IMAGES.hero} alt={IMAGES.hero.alt} priority className="h-auto w-full" sizes="(min-width: 1024px) 896px, 100vw" />
        </BrowserMock>
      </SectionShell>

      {/* Phase 0 placeholder: shows the primitives with the design tokens. Replaced by real sections later. */}
      <SectionShell tint eyebrow="Coming next" heading="Showcase sections" subheading="Primitives and tokens are wired up.">
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatTile value="12,480" label="Consents captured" />
          <StatTile value="9,842" label="Active" tone="success" />
          <StatTile value="1,204" label="Withdrawn" tone="danger" />
          <StatTile value="318" label="Expiring soon" tone="warn" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={ShieldCheck} title="DPDP aligned" text="Built around Data Principal rights." index={0} />
          <FeatureCard icon={FileCheck2} title="Consent receipts" text="Every consent gets a verifiable receipt." index={1} />
          <FeatureCard icon={LayoutDashboard} title="Admin dashboard" text="See every consent at a glance." index={2} />
          <FeatureCard icon={Code2} title="Developer API" text="Drop-in SDK and REST endpoints." index={3} />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Badge variant="success" dot>Granted</Badge>
          <Badge variant="danger" dot>Withdrawn</Badge>
          <Badge variant="warn" dot>Expiring</Badge>
          <Badge variant="neutral">Pending</Badge>
          <Badge variant="accent">New</Badge>
        </div>
      </SectionShell>

      <SectionShell eyebrow="How it works" heading="Consent in four steps" subheading="StepFlow and PhoneMock preview.">
        <StepFlow
          steps={[
            { title: "Notice shown", text: "Clear purpose, plain language.", icon: BellRing },
            { title: "Consent given", text: "Per-purpose toggles.", icon: UserCheck },
            { title: "Receipt issued", text: "Signed, timestamped record.", icon: FileCheck2 },
            { title: "Withdraw anytime", text: "As easy as giving it.", icon: ShieldCheck },
          ]}
        />
        <div className="mt-14">
          <PhoneMock>
            <Image {...IMAGES.consentForm} alt={IMAGES.consentForm.alt} className="h-full w-full object-cover" sizes="300px" />
          </PhoneMock>
        </div>
      </SectionShell>
    </main>
  );
}
