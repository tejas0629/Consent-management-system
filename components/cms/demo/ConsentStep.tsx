"use client";

import { useId, useState } from "react";
import { AlertCircle, ArrowLeft, Check, Loader2, X } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { DEMO_PURPOSES, type PurposeKey } from "@/lib/consent-demo";
import { purposeMsg } from "@/lib/consent-i18n";
import { useT } from "./i18n";
import { StepHeading } from "./StepHeading";
import { Switch } from "./Switch";

export type OptionalChoices = Partial<Record<PurposeKey, boolean>>;

export function ConsentStep({
  choices,
  onChoicesChange,
  guardian,
  busy,
  onBack,
  onAccept,
  onRejectAll,
}: {
  choices: OptionalChoices;
  onChoicesChange: (c: OptionalChoices) => void;
  guardian?: string;
  busy: boolean;
  onBack: () => void;
  onAccept: () => void;
  onRejectAll: () => void;
}) {
  const t = useT();
  const uid = useId();
  const [agreed, setAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState(false);
  const grantedCount = DEMO_PURPOSES.filter((p) => p.required || choices[p.key]).length;

  const accept = () => {
    if (!agreed) {
      setAgreeError(true);
      document.getElementById(`${uid}-agree`)?.focus();
      return;
    }
    onAccept();
  };

  return (
    <div>
      <StepHeading sub={t("consent.sub")}>{t("consent.title")}</StepHeading>

      {guardian && (
        <p className="mb-4 rounded-xl bg-brand-warn/10 px-3 py-2 text-sm text-brand-ink">
          {t("consent.guardian")} <span className="font-semibold">{guardian}</span>
        </p>
      )}

      <ul className="divide-y divide-brand-border rounded-2xl border border-brand-border">
        {DEMO_PURPOSES.map((p) => {
          const on = p.required || !!choices[p.key];
          return (
            <li key={p.key} className="flex items-start gap-4 p-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span id={`${uid}-${p.key}-label`} className="font-semibold text-brand-ink">{t(purposeMsg(p.key, "label"))}</span>
                  {p.required ? <Badge variant="accent">{t("label.required")}</Badge> : <Badge variant="neutral">{t("label.optional")}</Badge>}
                </div>
                <p id={`${uid}-${p.key}-desc`} className="mt-0.5 text-sm text-brand-body">
                  {t(purposeMsg(p.key, "explain"))}
                  {p.required && <span className="sr-only"> {t("consent.requiredNote")}</span>}
                </p>
              </div>
              <Switch
                checked={on}
                locked={p.required}
                labelledBy={`${uid}-${p.key}-label`}
                describedBy={`${uid}-${p.key}-desc`}
                onChange={(v) => onChoicesChange({ ...choices, [p.key]: v })}
              />
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-right text-xs text-brand-body" aria-live="polite">
        {t("consent.count", { n: grantedCount, total: DEMO_PURPOSES.length })}
      </p>

      <div className="mt-4">
        <label className="flex items-start gap-3 rounded-xl border border-brand-border p-3 text-sm text-brand-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-primary">
          <input
            id={`${uid}-agree`}
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setAgreeError(false);
            }}
            aria-invalid={agreeError || undefined}
            aria-describedby={agreeError ? `${uid}-agree-error` : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-brand-primary"
          />
          <span>{t("consent.agree")}</span>
        </label>
        {agreeError && (
          <p id={`${uid}-agree-error`} className="mt-1 flex items-start gap-1 text-xs font-medium text-[#B91C1C]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden /> {t("consent.agreeError")}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={onBack} className="btn-secondary" disabled={busy}>
          <ArrowLeft className="h-4 w-4" aria-hidden /> {t("label.back")}
        </button>
        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onRejectAll}
            disabled={busy}
            className="btn-secondary border-brand-danger/30 text-[#B91C1C] hover:border-brand-danger hover:text-[#B91C1C]"
          >
            <X className="h-4 w-4" aria-hidden /> {t("consent.reject")}
          </button>
          <button type="button" onClick={accept} disabled={busy} className="btn-primary">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Check className="h-4 w-4" aria-hidden />}
            {t("consent.accept")}
          </button>
        </div>
      </div>
      <p className="mt-3 text-xs text-brand-body sm:text-right">{t("consent.rejectNote")}</p>
    </div>
  );
}
