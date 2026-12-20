import { Send } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { DELIVERIES, SAMPLE_WEBHOOK_URL, WEBHOOK_EVENTS, WEBHOOK_PAYLOAD } from "@/lib/developer-demo";
import { CodePanel } from "./CodePanel";
import { InertButton, ScreenHeader } from "@/components/cms/ui";

export function WebhooksScreen() {
  return (
    <div>
      <ScreenHeader
        title="Webhooks"
        caption="Get notified the moment a consent changes. Sample endpoint and deliveries shown."
        action={
          <InertButton label="Send test event">
            <Send className="h-4 w-4" aria-hidden /> Send test event
          </InertButton>
        }
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <div className="rounded-2xl border border-brand-border p-4">
            <label htmlFor="wh-url" className="text-xs font-semibold text-brand-ink">Endpoint URL</label>
            <input
              id="wh-url"
              readOnly
              aria-describedby="wh-url-note"
              value={SAMPLE_WEBHOOK_URL}
              className="mt-1 w-full rounded-xl border border-brand-border bg-brand-tint px-3 py-2 font-mono text-xs text-brand-ink"
            />
            <p id="wh-url-note" className="mt-1 text-xs text-brand-body">Sample endpoint — read-only in this preview.</p>
            <fieldset className="mt-4">
              <legend className="text-xs font-semibold text-brand-ink">Events</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {WEBHOOK_EVENTS.map((e) => (
                  <label key={e.name} className="flex items-center gap-2 text-sm text-brand-ink">
                    <input type="checkbox" checked={e.on} readOnly disabled aria-label={`${e.name} event (preview, not editable)`} className="h-4 w-4 accent-brand-primary" />
                    <code className="font-mono text-xs">{e.name}</code>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-brand-border">
            <table className="w-full min-w-[420px] text-left text-sm">
              <caption className="px-4 pt-3 text-left text-xs font-semibold text-brand-ink">Recent deliveries (sample)</caption>
              <thead className="text-xs text-brand-body">
                <tr>
                  {["Event", "Response", "Time", "When"].map((h) => (
                    <th key={h} scope="col" className="whitespace-nowrap px-4 py-2 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {DELIVERIES.map((d, i) => (
                  <tr key={i}>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-brand-ink">{d.event}</td>
                    <td className="whitespace-nowrap px-4 py-2.5"><Badge variant={d.ok ? "success" : "danger"} dot>{d.status}</Badge></td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-brand-body">{d.ms} ms</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-brand-body">{d.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <CodePanel code={WEBHOOK_PAYLOAD} label="Sample webhook payload" filename="consent.withdrawn · payload.json" />
      </div>
    </div>
  );
}
