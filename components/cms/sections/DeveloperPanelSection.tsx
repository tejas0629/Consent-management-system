import Link from "next/link";
import { ArrowRight, Code2, Server, Terminal } from "lucide-react";
import { WidgetScreen } from "@/components/cms/developer/WidgetScreen";
import { BrowserMock, Reveal, SectionShell } from "@/components/cms/ui";

const POINTS = [
  { icon: Code2, text: "Drop in one script tag" },
  { icon: Server, text: "Or call the REST API" },
  { icon: Terminal, text: "Watch it land in the test logs" },
];

export function DeveloperPanelSection() {
  return (
    <SectionShell tint id="developers" eyebrow="Developer panel" heading="Live on your site in an afternoon" subheading="Keys, widget, webhooks and docs — all in one console.">
      <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal y={16} className="min-w-0">
          <BrowserMock url="bandiztechnoz.com/consent-management/developer-demo">
            {/* Cropped, non-interactive picture of the widget screen */}
            <div className="relative h-[520px] overflow-hidden bg-white p-4 sm:h-[400px] sm:p-6" role="img" aria-label="Preview of the JavaScript widget screen: install snippet beside a consent banner">
              <div inert>
                <WidgetScreen compact />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" aria-hidden />
            </div>
          </BrowserMock>
        </Reveal>
        <div className="flex flex-col items-start gap-6">
          <ul className="space-y-4">
            {POINTS.map(({ icon: Icon, text }, i) => (
              <li key={text}>
                <Reveal y={16} delay={0.08 * (i + 1)} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-medium text-brand-ink">{text}</span>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal y={16} delay={0.32}>
            <Link href="/consent-management/developer-demo" className="btn-primary">
              Tour the developer panel <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
