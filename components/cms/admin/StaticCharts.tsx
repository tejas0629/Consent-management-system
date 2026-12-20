// Static chart drawings for the admin mock: plain SVG + HTML, no chart library.
// They are pictures of the numbers. ChartFigure supplies the accessible name and summary,
// and each view keeps a legend and a data table next to them.

/* ---------------- Donut ---------------- */

export function DonutDrawing({
  segments,
  total,
  centerLabel = "records",
}: {
  segments: { key: string; value: number; color: string }[];
  total: number;
  centerLabel?: string;
}) {
  const r = 40;
  const C = 2 * Math.PI * r;
  const gap = total > 0 && segments.filter((s) => s.value > 0).length > 1 ? 1.6 : 0; // white separator
  let offset = 0;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[200px]">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#F5F1FE" strokeWidth="16" />
        {segments.map((s) => {
          const len = total ? (s.value / total) * C : 0;
          const el =
            len > 0 ? (
              <circle
                key={s.key}
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="16"
                strokeDasharray={`${Math.max(len - gap, 0)} ${C - Math.max(len - gap, 0)}`}
                strokeDashoffset={-offset}
              />
            ) : null;
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-brand-ink">{total}</span>
        <span className="text-[11px] text-brand-body">{centerLabel}</span>
      </div>
    </div>
  );
}

/* ---------------- Line sketch ---------------- */

type Series = { key: string; values: number[]; color: string; dashed?: boolean; hollow?: boolean };

/**
 * Lines are drawn in a stretched SVG (non-scaling strokes keep them crisp); dots and labels are
 * HTML so they stay round and readable at any width.
 */
export function LineDrawing({ labels, series, height = 176 }: { labels: string[]; series: Series[]; height?: number }) {
  const max = Math.max(...series.flatMap((s) => s.values));
  const step = max <= 4 ? 1 : 2;
  const top = Math.max(4, Math.ceil(max / step) * step);
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step).reverse();
  const pad = 5; // % horizontal inset so end dots aren't clipped
  const x = (i: number) => pad + (i * (100 - 2 * pad)) / (labels.length - 1);
  const y = (v: number) => 100 - (v / top) * 100;

  return (
    <div className="flex gap-2" aria-hidden>
      {/* y-axis labels */}
      <div className="relative w-4 shrink-0 text-right text-[11px] text-brand-body" style={{ height }}>
        {ticks.map((t) => (
          <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${y(t)}%` }}>
            {t}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="relative" style={{ height }}>
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0 border-t border-brand-border" style={{ top: `${y(t)}%` }} />
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            {series.map((s) => (
              <polyline
                key={s.key}
                points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
                fill="none"
                stroke={s.color}
                strokeWidth={s.dashed ? 2 : 3}
                strokeDasharray={s.dashed ? "6 4" : undefined}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {series.map((s) =>
            s.values.map((v, i) => (
              <span
                key={`${s.key}-${i}`}
                className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  left: `${x(i)}%`,
                  top: `${y(v)}%`,
                  background: s.hollow ? "#fff" : s.color,
                  boxShadow: s.hollow ? `inset 0 0 0 2px ${s.color}` : undefined,
                }}
              />
            )),
          )}
        </div>
        {/* x-axis labels */}
        <div className="relative mt-1.5 h-4 text-[11px] text-brand-body">
          {labels.map((l, i) => (
            <span key={l + i} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${x(i)}%` }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Stacked horizontal bars ---------------- */

export function StackedBarsDrawing({
  rows,
  keys,
}: {
  rows: { label: string; values: Record<string, number> }[];
  keys: { key: string; color: string }[];
}) {
  const totals = rows.map((r) => keys.reduce((s, k) => s + (r.values[k.key] ?? 0), 0));
  const step = 5;
  const max = Math.max(step, Math.ceil(Math.max(...totals) / step) * step);
  const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step);

  return (
    <div aria-hidden>
      <div className="space-y-2.5">
        {rows.map((r, i) => (
          <div key={r.label} className="flex items-center gap-2">
            <span className="w-[72px] shrink-0 text-right text-[11px] leading-tight text-brand-ink">{r.label}</span>
            <div className="relative h-6 flex-1">
              {ticks.map((t) => (
                <span key={t} className="absolute inset-y-0 border-l border-brand-border" style={{ left: `${(t / max) * 100}%` }} />
              ))}
              <div className="relative flex h-full overflow-hidden rounded-r-md" style={{ width: `${(totals[i] / max) * 100}%` }}>
                {keys.map((k) => {
                  const v = r.values[k.key] ?? 0;
                  return v > 0 ? (
                    <span
                      key={k.key}
                      className="h-full border-r border-white last:border-r-0"
                      style={{ width: `${(v / totals[i]) * 100}%`, background: k.color }}
                    />
                  ) : null;
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-2">
        <span className="w-[72px] shrink-0" />
        <div className="relative h-4 flex-1 text-[11px] text-brand-body">
          {ticks.map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / max) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
