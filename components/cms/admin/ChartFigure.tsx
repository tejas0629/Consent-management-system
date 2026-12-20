import { cn } from "@/lib/cn";

/**
 * Wraps a chart with a caption (its accessible name), a text summary for screen readers and
 * sighted users alike, and whatever legend/table the caller passes as children.
 */
export function ChartFigure({
  id,
  title,
  summary,
  chart,
  children,
  className,
}: {
  id: string;
  title: string;
  /** Plain-language reading of the chart; also used as the chart image's label. */
  summary: string;
  chart: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <figure aria-labelledby={`${id}-title`} className={cn("min-w-0 rounded-2xl border border-brand-border bg-white p-4 sm:p-5", className)}>
      <figcaption>
        <h3 id={`${id}-title`} className="text-base">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-brand-body">{summary}</p>
      </figcaption>
      <div role="img" aria-label={`${title}. ${summary}`} className="mt-3">
        {chart}
      </div>
      {children}
    </figure>
  );
}
