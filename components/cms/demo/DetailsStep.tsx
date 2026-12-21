"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { FIELD_ORDER, REASONS, isMinor, reasonMsg, validatePatient, type FormErrors, type PatientForm } from "@/lib/consent-demo";
import type { MsgId } from "@/lib/consent-i18n";
import { useT } from "./i18n";
import { StepHeading } from "./StepHeading";

type FieldProps = {
  id: string;
  error?: MsgId;
  label: string;
  hint?: string;
  optional?: boolean;
  children: (a: { id: string; describedBy: string | undefined; invalid: boolean }) => React.ReactNode;
};

/** Label, hint, control and inline error, wired together with aria-describedby. Module-level so
 * inputs keep their identity (and focus) between keystrokes. */
function Field({ id, error, label, hint, optional, children }: FieldProps) {
  const t = useT();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-brand-ink">
        {label}
        {optional ? <span className="font-normal text-brand-body"> {t("details.optional")}</span> : <span aria-hidden className="text-[#B91C1C]"> *</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="mt-0.5 text-xs text-brand-body">{hint}</p>}
      <div className="mt-1">{children({ id, describedBy, invalid: !!error })}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1 flex items-start gap-1 text-xs font-medium text-[#B91C1C]">
          <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden /> {t(error)}
        </p>
      )}
    </div>
  );
}

export function DetailsStep({
  form,
  onChange,
  onBack,
  onNext,
}: {
  form: PatientForm;
  onChange: (f: PatientForm) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const t = useT();
  const uid = useId();
  const [errors, setErrors] = useState<FormErrors>({});
  const [tried, setTried] = useState(false);
  const fid = (n: keyof PatientForm) => `${uid}-${n}`;

  const set = <K extends keyof PatientForm>(name: K, value: PatientForm[K]) => {
    const next = { ...form, [name]: value };
    onChange(next);
    if (tried) setErrors(validatePatient(next)); // live re-check once they've tried to submit
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validatePatient(form);
    setErrors(found);
    setTried(true);
    const first = FIELD_ORDER.find((n) => found[n]);
    if (first) {
      document.getElementById(fid(first))?.focus();
      return;
    }
    onNext();
  };

  const count = Object.keys(errors).length;

  const inputCls = (invalid: boolean) =>
    cn(
      "w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-brand-ink placeholder:text-brand-body/60 focus:outline-none focus:ring-2",
      invalid ? "border-[#B91C1C] focus:ring-brand-danger/20" : "border-brand-border focus:border-brand-primary focus:ring-brand-primary/20",
    );

  const input = (name: Exclude<keyof PatientForm, "reason">, type: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) =>
    function Render({ id, describedBy, invalid }: { id: string; describedBy?: string; invalid: boolean }) {
      return (
        <input
          id={id}
          name={name}
          type={type}
          value={form[name]}
          onChange={(e) => set(name, e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={inputCls(invalid)}
          {...extra}
        />
      );
    };

  return (
    <form noValidate onSubmit={submit}>
      <StepHeading sub={t("details.sub")}>{t("details.title")}</StepHeading>

      <p className="sr-only" aria-live="polite">
        {tried && count ? t.plural(count, "details.attention.one", "details.attention.other") : ""}
      </p>
      {tried && count > 0 && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-brand-danger/10 px-3 py-2 text-sm font-medium text-[#B91C1C]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden /> {t.plural(count, "details.fix.one", "details.fix.other")}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id={fid("fullName")} error={errors.fullName} label={t("field.fullName")}>{input("fullName", "text", { autoComplete: "name", "aria-required": true, placeholder: t("field.fullName.placeholder") })}</Field>
        </div>
        <Field id={fid("mobile")} error={errors.mobile} label={t("field.mobile")} hint={t("field.mobile.hint")}>
          {input("mobile", "tel", { autoComplete: "tel-national", inputMode: "tel", "aria-required": true, placeholder: t("field.mobile.placeholder") })}
        </Field>
        <Field id={fid("email")} error={errors.email} label={t("field.email")}>{input("email", "email", { autoComplete: "email", "aria-required": true, placeholder: t("field.email.placeholder") })}</Field>
        <Field id={fid("age")} error={errors.age} label={t("field.age")}>{input("age", "text", { inputMode: "numeric", autoComplete: "off", "aria-required": true, maxLength: 3, placeholder: t("field.age.placeholder") })}</Field>
        <Field id={fid("city")} error={errors.city} label={t("field.city")}>{input("city", "text", { autoComplete: "address-level2", "aria-required": true })}</Field>
        {isMinor(form.age) && (
          <div className="sm:col-span-2">
            <Field id={fid("guardian")} error={errors.guardian} label={t("field.guardian")} hint={t("field.guardian.hint")}>
              {input("guardian", "text", { autoComplete: "off", "aria-required": true })}
            </Field>
          </div>
        )}
        <div className="sm:col-span-2">
          <Field id={fid("address")} error={errors.address} label={t("field.address")}>
            {({ id, describedBy, invalid }) => (
              <textarea
                id={id}
                name="address"
                rows={2}
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                aria-invalid={invalid || undefined}
                aria-describedby={describedBy}
                aria-required
                autoComplete="street-address"
                placeholder={t("field.address.placeholder")}
                className={inputCls(invalid)}
              />
            )}
          </Field>
        </div>
        <Field id={fid("reason")} error={errors.reason} label={t("field.reason")}>
          {({ id, describedBy, invalid }) => (
            <select
              id={id}
              name="reason"
              value={form.reason}
              onChange={(e) => set("reason", e.target.value as PatientForm["reason"])}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              aria-required
              className={inputCls(invalid)}
            >
              <option value="">{t("field.reason.choose")}</option>
              {REASONS.map((r) => (
                <option key={r} value={r}>
                  {t(reasonMsg(r))}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field id={fid("insurer")} error={errors.insurer} label={t("field.insurer")} optional>
          {input("insurer", "text", { autoComplete: "off" })}
        </Field>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button type="button" onClick={onBack} className="btn-secondary">
          <ArrowLeft className="h-4 w-4" aria-hidden /> {t("label.back")}
        </button>
        <button type="submit" className="btn-primary">
          {t("label.continue")} <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </form>
  );
}
