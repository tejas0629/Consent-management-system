"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";
import { ENDPOINT_NOTE } from "@/lib/developer-demo";
import { highlight } from "./highlight";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

/**
 * Dark code panel. The <pre> is a named, focusable region so keyboard users can reach it and
 * scroll it with the arrow keys; long lines scroll inside the panel instead of widening the page.
 */
export function CodePanel({
  code,
  label,
  filename,
  className,
  maxHeight,
  copyable = true,
  note = ENDPOINT_NOTE,
}: {
  code: string;
  /** Accessible name, e.g. "Widget install snippet". */
  label: string;
  filename?: string;
  className?: string;
  maxHeight?: number;
  copyable?: boolean;
  /** Small line under the panel; pass null to hide. */
  note?: string | null;
}) {
  const uid = useId();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const onCopy = async () => {
    const ok = await copyText(code);
    setState(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  return (
    <div className={cn("min-w-0", className)}>
      <div className="overflow-hidden rounded-2xl bg-brand-ink shadow-soft">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2">
          <span id={`${uid}-name`} className="truncate font-mono text-xs text-[#C4B5FD]">
            {filename ?? label}
          </span>
          {copyable && (
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-white/90 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C4B5FD]"
            >
              {state === "copied" ? <Check className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
              {state === "copied" ? "Copied" : "Copy"}
              <span className="sr-only"> {label}</span>
            </button>
          )}
        </div>
        <pre
          tabIndex={0}
          role="region"
          aria-label={label}
          className="overflow-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#EDE9F7] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C4B5FD]"
          style={maxHeight ? { maxHeight } : undefined}
        >
          <code>{highlight(code)}</code>
        </pre>
        {/* Announces copy result to screen readers */}
        <span role="status" aria-live="polite" className="sr-only">
          {state === "copied" ? `${label} copied to clipboard` : state === "failed" ? "Copy failed — select the code and copy it manually" : ""}
        </span>
      </div>
      {note && <p className="mt-1.5 text-xs text-brand-body">{note}</p>}
    </div>
  );
}
