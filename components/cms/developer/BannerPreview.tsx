import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { BANNER_COPY, type WidgetLang, type WidgetPosition } from "@/lib/developer-demo";

/** Static HTML/CSS picture of the banner the widget would render. Not a live widget. */
export function BannerPreview({ position, color, lang }: { position: WidgetPosition; color: string; lang: WidgetLang }) {
  const c = BANNER_COPY[lang];
  const card = (
    <div lang={lang} className="rounded-xl bg-white p-3 text-left shadow-lift ring-1 ring-black/5">
      <div className="flex items-center gap-1.5 text-[13px] font-bold text-brand-ink">
        <ShieldCheck className="h-4 w-4 shrink-0" style={{ color }} aria-hidden />
        {c.title}
      </div>
      <p className="mt-1 text-[11px] leading-snug text-brand-body">{c.body}</p>
      <div className={cn("mt-2.5 flex flex-wrap gap-1.5", position === "Bottom bar" && "sm:flex-nowrap")}>
        <span className="rounded-md px-2.5 py-1 text-[11px] font-semibold text-white" style={{ background: color }}>{c.accept}</span>
        <span className="rounded-md border px-2.5 py-1 text-[11px] font-semibold" style={{ borderColor: color, color }}>{c.reject}</span>
        <span className="px-1 py-1 text-[11px] font-semibold underline underline-offset-2" style={{ color }}>{c.choose}</span>
      </div>
    </div>
  );

  return (
    <div className="relative h-72 overflow-hidden rounded-2xl border border-brand-border bg-gradient-to-b from-slate-50 to-slate-100" aria-hidden>
      {/* fake host page */}
      <div className="space-y-2 p-4">
        <div className="h-3 w-28 rounded bg-slate-300" />
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-5/6 rounded bg-slate-200" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 rounded-lg bg-slate-200" />
          ))}
        </div>
      </div>
      {position === "Bottom bar" && <div className="absolute inset-x-2 bottom-2">{card}</div>}
      {position === "Corner card" && <div className="absolute bottom-2 right-2 w-[70%] max-w-[240px]">{card}</div>}
      {position === "Centre modal" && (
        <div className="absolute inset-0 flex items-center justify-center bg-brand-ink/30 p-4">
          <div className="w-full max-w-[260px]">{card}</div>
        </div>
      )}
    </div>
  );
}
