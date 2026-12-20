import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrowserMock, SectionShell } from "@/components/cms/ui";
import { IMAGES } from "@/lib/mock-data";

export default function DeveloperDemoPage() {
  return (
    <main>
      <SectionShell eyebrow="Developer Demo" heading="Developer integration demo" subheading="APIs, SDK snippets and webhooks.">
        <BrowserMock url="bandiztechnoz.com/consent-management/developer-demo" className="mx-auto max-w-3xl">
          <Image {...IMAGES.developerPanel} alt={IMAGES.developerPanel.alt} className="h-auto w-full" sizes="(min-width: 768px) 768px, 100vw" />
        </BrowserMock>
        <div className="mt-10 text-center">
          <Link href="/consent-management" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to overview
          </Link>
        </div>
      </SectionShell>
    </main>
  );
}
