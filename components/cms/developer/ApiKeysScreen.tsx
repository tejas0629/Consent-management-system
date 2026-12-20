"use client";

import { useState } from "react";
import { Eye, EyeOff, KeyRound, Plus } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { SAMPLE_KEYS } from "@/lib/developer-demo";
import { InertButton, ScreenHeader } from "@/components/cms/ui";

export function ApiKeysScreen() {
  const [shown, setShown] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setShown((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div>
      <ScreenHeader
        title="API Keys"
        caption="Sample values only — none of these keys exist or work anywhere."
        action={
          <InertButton label="Generate new key">
            <Plus className="h-4 w-4" aria-hidden /> Generate new key
          </InertButton>
        }
      />
      <div className="overflow-x-auto rounded-2xl border border-brand-border">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Sample API keys</caption>
          <thead className="bg-brand-tint text-xs text-brand-body">
            <tr>
              {["Name", "Key", "Environment", "Created", "Last used"].map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-4 py-2.5 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border bg-white">
            {SAMPLE_KEYS.map((k, i) => {
              const on = shown.has(i);
              return (
                <tr key={k.name}>
                  <th scope="row" className="whitespace-nowrap px-4 py-3 font-semibold text-brand-ink">
                    <KeyRound className="mr-1.5 inline h-4 w-4 text-brand-primary" aria-hidden />
                    {k.name}
                  </th>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5">
                      <code className="whitespace-nowrap rounded-md bg-brand-tint px-2 py-1 font-mono text-xs text-brand-ink">{on ? k.revealed : k.masked}</code>
                      <button
                        type="button"
                        onClick={() => toggle(i)}
                        aria-pressed={on}
                        className="rounded-md p-1 text-brand-body hover:bg-brand-tint hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
                      >
                        {on ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                        <span className="sr-only">{on ? "Hide" : "Reveal"} sample key for {k.name}</span>
                      </button>
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={k.env === "Live" ? "success" : "warn"} dot>{k.env}</Badge>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-brand-body">{k.created}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-brand-body">{k.lastUsed}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-brand-body">
        Publishable keys (<code className="font-mono">pk_</code>) are safe in a web page. Secret keys never appear in a browser.
      </p>
    </div>
  );
}
