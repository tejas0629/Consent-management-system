import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrowserMock, SectionShell } from "@/components/cms/ui";
import { IMAGES } from "@/lib/mock-data";

export default function DemoPage() {
  return (
    <main>
      <SectionShell eyebrow="Live Demo" heading="Patient consent demo" subheading="Try the consent flow as a Data Principal.">
        <BrowserMock url="bandiztechnoz.com/consent-management/demo" className="mx-auto max-w-3xl">
          <Image {...IMAGES.consentForm} alt={IMAGES.consentForm.alt} className="h-auto w-full" sizes="(min-width: 768px) 768px, 100vw" />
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
