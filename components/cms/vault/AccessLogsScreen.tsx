import { ScreenHeader } from "@/components/cms/ui";
import { ACCESS_LOGS } from "@/lib/compliance-demo";

export function AccessLogsScreen() {
  return (
    <div>
      <ScreenHeader title="Data Access Logs" caption="Every time someone opens a record: who, whose data, when, where from and why." />
      {/* Focusable region so keyboard users can scroll the table sideways on small screens */}
      <div tabIndex={0} role="region" aria-label="Data access log table" className="overflow-x-auto rounded-2xl border border-brand-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary">
        <table className="w-full min-w-[820px] text-left text-sm">
          <caption className="sr-only">Sample data access log, newest first</caption>
          <thead className="bg-brand-tint text-xs text-brand-body">
            <tr>
              {["Accessed by", "Data principal", "When", "From where", "Purpose of access"].map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-4 py-2.5 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border bg-white">
            {ACCESS_LOGS.map((r, i) => (
              <tr key={i}>
                <td className="px-4 py-3">
                  <div className="whitespace-nowrap font-semibold text-brand-ink">{r.who}</div>
                  <div className="whitespace-nowrap text-xs text-brand-body">{r.role}</div>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-brand-ink">{r.principal}</td>
                <td className="whitespace-nowrap px-4 py-3 text-brand-body">{r.when}</td>
                <td className="whitespace-nowrap px-4 py-3 text-brand-body">{r.from}</td>
                <td className="px-4 py-3 text-brand-ink">{r.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
