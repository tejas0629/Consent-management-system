"use client";

import { useId, useState } from "react";
import { Check, Lock, MousePointerClick, Plus, Settings2 } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import {
  FIELD_PALETTE,
  FORM_FIELDS,
  PURPOSES,
  PURPOSE_IDS,
  RETENTION_OPTIONS,
  type FieldDef,
  type FieldId,
  type PurposeId,
} from "@/lib/mock-data";

type FieldConfig = Pick<FieldDef, "purpose" | "retention" | "required" | "notice">;

const initialConfig = Object.fromEntries(
  (Object.keys(FORM_FIELDS) as FieldId[]).map((id) => {
    const { purpose, retention, required, notice } = FORM_FIELDS[id];
    return [id, { purpose, retention, required, notice }];
  }),
) as Record<FieldId, FieldConfig>;

const ORDER = FIELD_PALETTE.map((f) => f.id);
const NOTICE_MAX = 120;

export function FormBuilderView() {
  const [fields, setFields] = useState<FieldId[]>(["name", "phone", "health"]);
  const [config, setConfig] = useState(initialConfig);
  const [active, setActive] = useState<FieldId | null>("health");
  const uid = useId();

  const toggleField = (id: FieldId) => {
    if (fields.includes(id)) {
      setFields(fields.filter((f) => f !== id));
      if (active === id) setActive(null);
    } else {
      setFields(ORDER.filter((f) => f === id || fields.includes(f)));
      setActive(id);
    }
  };

  const update = (patch: Partial<FieldConfig>) => {
    if (!active) return;
    setConfig((c) => ({ ...c, [active]: { ...c[active], ...patch } }));
  };

  // Purposes the form asks for: required if any field needing it is required.
  const purposes = PURPOSE_IDS.filter((p) => fields.some((f) => config[f].purpose === p)).map((p) => ({
    id: p,
    required: fields.some((f) => config[f].purpose === p && config[f].required),
  }));

  const activeCfg = active ? config[active] : null;

  return (
    <div className="grid gap-4 lg:grid-cols-[180px_1fr_260px]">
      {/* Palette */}
      <section aria-labelledby={`${uid}-palette`} className="rounded-2xl border border-brand-border bg-white p-4">
        <h3 id={`${uid}-palette`} className="text-sm">Fields</h3>
        <p className="mt-0.5 text-xs text-brand-body">Click to add or remove.</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
          {FIELD_PALETTE.map((f) => {
            const on = fields.includes(f.id);
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleField(f.id)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                  on
                    ? "border-brand-primary bg-brand-primary text-white"
                    : "border-brand-border bg-white text-brand-ink hover:border-brand-primary-2",
                )}
              >
                {f.label}
                {on ? <Check className="h-4 w-4 shrink-0" aria-hidden /> : <Plus className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Live preview */}
      <section aria-labelledby={`${uid}-preview`} className="min-w-0 rounded-2xl border border-brand-border bg-brand-tint/60 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 id={`${uid}-preview`} className="text-sm">Live preview</h3>
          <Badge variant="neutral">{fields.length} fields · {purposes.length} purposes</Badge>
        </div>
        <div className="mt-3 rounded-2xl border border-brand-border bg-white p-4 shadow-soft sm:p-5">
          <div className="text-lg font-bold text-brand-ink">Patient registration</div>
          <p className="text-xs text-brand-body">We only ask for what we need. Each field says why.</p>

          {fields.length === 0 ? (
            <div className="mt-4 flex flex-col items-center gap-2 rounded-xl border border-dashed border-brand-border p-6 text-center text-sm text-brand-body">
              <MousePointerClick className="h-5 w-5 text-brand-primary" aria-hidden />
              Add fields from the palette.
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {fields.map((id) => {
                const def = FORM_FIELDS[id];
                const cfg = config[id];
                const inputId = `${uid}-f-${id}`;
                const isActive = active === id;
                const inputClass = "mt-1 w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-sm text-brand-ink placeholder:text-brand-body/60 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20";
                return (
                  <li key={id} className={cn("rounded-xl p-2 transition", isActive && "bg-brand-primary/5 ring-2 ring-brand-primary")}>
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor={inputId} className="text-sm font-semibold text-brand-ink">
                        {def.label}
                        {cfg.required ? <span className="text-[#B91C1C]"> *<span className="sr-only">required</span></span> : <span className="font-normal text-brand-body"> (optional)</span>}
                      </label>
                      <button
                        type="button"
                        onClick={() => setActive(id)}
                        aria-pressed={isActive}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
                      >
                        <Settings2 className="h-3.5 w-3.5" aria-hidden /> Purpose
                        <span className="sr-only"> settings for {def.label}</span>
                      </button>
                    </div>
                    {def.type === "textarea" ? (
                      <textarea id={inputId} rows={2} placeholder={def.placeholder} className={inputClass} />
                    ) : (
                      <input id={inputId} type={def.type} placeholder={def.placeholder} className={inputClass} autoComplete="off" />
                    )}
                    <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-brand-body">
                      <Badge variant="accent">{PURPOSES[cfg.purpose].short}</Badge>
                      <span>{cfg.notice || "No notice text yet."}</span>
                      <span className="text-brand-body/80">· kept {cfg.retention.toLowerCase()}</span>
                    </p>
                  </li>
                );
              })}
            </ul>
          )}

          {purposes.length > 0 && (
            <fieldset className="mt-5 border-t border-brand-border pt-4">
              <legend className="sr-only">Purposes you are agreeing to</legend>
              <div className="mb-2 text-sm font-semibold text-brand-ink">I agree to my data being used for:</div>
              <div className="space-y-2">
                {purposes.map((p) => (
                  <label key={p.id} className="flex items-center gap-2 text-sm text-brand-ink">
                    <input
                      type="checkbox"
                      defaultChecked={p.required}
                      disabled={p.required}
                      aria-label={`${PURPOSES[p.id].label} (form preview${p.required ? ", required" : ""})`}
                      className="h-4 w-4 rounded border-brand-border accent-brand-primary"
                    />
                    {PURPOSES[p.id].label}
                    {p.required && (
                      <span className="inline-flex items-center gap-1 text-xs text-brand-body">
                        <Lock className="h-3 w-3" aria-hidden /> needed for this service
                      </span>
                    )}
                  </label>
                ))}
              </div>
              <button
                type="button"
                aria-disabled="true"
                aria-label="I consent (preview only, submitting is disabled)"
                className="btn-primary mt-4 w-full cursor-not-allowed"
                onClick={(e) => e.preventDefault()}
              >
                I consent
              </button>
              <p className="mt-2 text-center text-[11px] text-brand-body">Preview only — submitting is disabled.</p>
            </fieldset>
          )}
        </div>
      </section>

      {/* Purpose settings */}
      <section aria-labelledby={`${uid}-settings`} className="rounded-2xl border border-brand-border bg-white p-4">
        <h3 id={`${uid}-settings`} className="text-sm">
          Purpose settings{active && <span className="font-normal text-brand-body"> · {FORM_FIELDS[active].label}</span>}
        </h3>
        {!activeCfg ? (
          <p className="mt-3 rounded-xl bg-brand-tint p-3 text-xs text-brand-body">Pick “Purpose” on a field in the preview to edit it.</p>
        ) : (
          <div className="mt-3 space-y-4 text-sm">
            <div>
              <label htmlFor={`${uid}-purpose`} className="block text-xs font-semibold text-brand-ink">Purpose</label>
              <select
                id={`${uid}-purpose`}
                value={activeCfg.purpose}
                onChange={(e) => update({ purpose: e.target.value as PurposeId })}
                className="mt-1 w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              >
                {PURPOSE_IDS.map((p) => (
                  <option key={p} value={p}>{PURPOSES[p].label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-retention`} className="block text-xs font-semibold text-brand-ink">Retention period</label>
              <select
                id={`${uid}-retention`}
                value={activeCfg.retention}
                onChange={(e) => update({ retention: e.target.value })}
                className="mt-1 w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              >
                {RETENTION_OPTIONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span id={`${uid}-req`} className="text-xs font-semibold text-brand-ink">Required</span>
              <button
                type="button"
                role="switch"
                aria-checked={activeCfg.required}
                aria-labelledby={`${uid}-req`}
                onClick={() => update({ required: !activeCfg.required })}
                className={cn(
                  "relative h-7 w-12 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                  activeCfg.required ? "bg-brand-success" : "bg-brand-body/30",
                )}
              >
                <span className={cn("absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all", activeCfg.required ? "left-6" : "left-1")} />
              </button>
            </div>
            <div>
              <label htmlFor={`${uid}-notice`} className="block text-xs font-semibold text-brand-ink">Notice text</label>
              <textarea
                id={`${uid}-notice`}
                rows={3}
                maxLength={NOTICE_MAX}
                value={activeCfg.notice}
                onChange={(e) => update({ notice: e.target.value })}
                aria-describedby={`${uid}-notice-count`}
                className="mt-1 w-full rounded-lg border border-brand-border bg-white px-3 py-2 text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
              <p id={`${uid}-notice-count`} className="mt-1 text-right text-[11px] text-brand-body">
                {activeCfg.notice.length}/{NOTICE_MAX} · plain language
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
