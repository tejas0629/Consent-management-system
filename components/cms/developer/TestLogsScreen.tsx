"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { LOG_LINES, REPLAY_LINES, type LogLevel, type LogLine } from "@/lib/developer-demo";
import { ScreenHeader } from "@/components/cms/ui";

const LEVEL_COLOR: Record<LogLevel, string> = { INFO: "#93C5FD", OK: "#86EFAC", ERROR: "#FCA5A5" };

export function TestLogsScreen() {
  const [lines, setLines] = useState<LogLine[]>(LOG_LINES);
  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const replay = () => {
    if (running) return;
    setRunning(true);
    setLines(LOG_LINES);
    if (reduce) {
      setLines([...LOG_LINES, ...REPLAY_LINES]);
      setRunning(false);
      return;
    }
    REPLAY_LINES.forEach((line, i) => {
      timers.current.push(
        setTimeout(() => {
          setLines((l) => [...l, line]);
          if (i === REPLAY_LINES.length - 1) setRunning(false);
        }, 450 * (i + 1)),
      );
    });
  };

  const counts = lines.reduce((c, l) => ({ ...c, [l.level]: (c[l.level] ?? 0) + 1 }), {} as Record<LogLevel, number>);

  return (
    <div>
      <ScreenHeader
        title="Integration Test Logs"
        caption="Watch requests and webhooks land while you integrate. Lines here are pre-written samples."
        action={
          <button type="button" onClick={replay} disabled={running} className="btn-primary shrink-0 disabled:opacity-60">
            <Play className="h-4 w-4" aria-hidden /> {running ? "Replaying sample…" : "Run test integration"}
          </button>
        }
      />
      <div className="overflow-hidden rounded-2xl bg-brand-ink shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2">
          <span className="font-mono text-xs text-[#C4B5FD]">staging · pk_test_sample</span>
          {/* Decorative filter: drawn, not interactive */}
          <span aria-hidden className="inline-flex gap-1 rounded-lg bg-white/5 p-0.5 text-[11px] font-semibold">
            <span className="rounded-md bg-white/15 px-2 py-0.5 text-white">All {lines.length}</span>
            <span className="px-2 py-0.5" style={{ color: LEVEL_COLOR.OK }}>OK {counts.OK ?? 0}</span>
            <span className="px-2 py-0.5" style={{ color: LEVEL_COLOR.ERROR }}>ERROR {counts.ERROR ?? 0}</span>
          </span>
        </div>
        <div
          ref={logRef}
          role="log"
          aria-label="Sample integration log"
          aria-live="polite"
          tabIndex={0}
          className="max-h-[340px] overflow-auto p-4 font-mono text-[12px] leading-relaxed focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C4B5FD]"
        >
          {lines.map((l, i) => (
            <div key={i} className="flex gap-3 whitespace-pre">
              <span className="text-[#B8AFCB]">{l.t}</span>
              <span className="w-12 shrink-0 font-bold" style={{ color: LEVEL_COLOR[l.level] }}>{l.level}</span>
              <span className="text-[#EDE9F7]">{l.msg}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2 text-xs text-brand-body">The button replays pre-written lines on a timer. Nothing is tested or sent.</p>
    </div>
  );
}
