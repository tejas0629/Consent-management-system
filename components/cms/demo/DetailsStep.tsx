"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { FIELD_ORDER, REASONS, isMinor, validatePatient, type FormErrors, type PatientForm } from "@/lib/consent-demo";
import { StepHeading } from "./StepHeading";

type FieldProps = {
  id: string;
  error?: string;
  label: string;
  hint?: string;
  optional?: boolean;
  children: (a: { id: string; describedBy: string | undefined; invalid: boolean }) => React.ReactNode;
};

/** Label, hint, control and inline error, wired together with aria-describedby. Module-level so
 * inputs keep their identity (and focus) between keystrokes. */
function Field({ id, error, label, hint, optional, children }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-brand-ink">
        {label}
        {optional ? <span className="font-normal text-brand-body"> (optional)</span> : <span aria-hidden className="text-[#B91C1C]"> *</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="mt-0.5 text-xs text-brand-body">{hint}</p>}
      <div className="mt-1">{children({ id, describedBy, invalid: !!error })}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1 flex items-start gap-1 text-xs font-medium text-[#B91C1C]">
          <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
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
  const uid = useId();
  const [errors, setErrors] = useState<FormErrors>({});
  const [tried, setTried] = useState(false);
  const fid = (n: keyof PatientForm) => `${uid}-${n}`;

  const set = (name: keyof PatientForm, value: string) => {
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

  const input = (name: keyof PatientForm, type: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) =>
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
      <StepHeading sub="Fields marked * are required.">Your details</StepHeading>

      <p className="sr-only" aria-live="polite">
        {tried && count ? `${count} field${count > 1 ? "s" : ""} need${count > 1 ? "" : "s"} attention.` : ""}
      </p>
      {tried && count > 0 && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-brand-danger/10 px-3 py-2 text-sm font-medium text-[#B91C1C]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden /> Please fix {count} field{count > 1 ? "s" : ""} below.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id={fid("fullName")} error={errors.fullName} label="Full name">{input("fullName", "text", { autoComplete: "name", "aria-required": true })}</Field>
        </div>
        <Field id={fid("mobile")} error={errors.mobile} label="Mobile number" hint="10 digits. We send your receipt here.">
          {input("mobile", "tel", { autoComplete: "tel-national", inputMode: "tel", "aria-required": true })}
        </Field>
        <Field id={fid("email")} error={errors.email} label="Email">{input("email", "email", { autoComplete: "email", "aria-required": true })}</Field>
        <Field id={fid("age")} error={errors.age} label="Age">{input("age", "text", { inputMode: "numeric", autoComplete: "off", "aria-required": true, maxLength: 3 })}</Field>
        <Field id={fid("city")} error={errors.city} label="City">{input("city", "text", { autoComplete: "address-level2", "aria-required": true })}</Field>
        {isMinor(form.age) && (
          <div className="sm:col-span-2">
            <Field id={fid("guardian")} error={errors.guardian} label="Parent or guardian’s name" hint="Patients under 18 need consent from a parent or guardian.">
              {input("guardian", "text", { autoComplete: "off", "aria-required": true })}
            </Field>
          </div>
        )}
        <div className="sm:col-span-2">
          <Field id={fid("address")} error={errors.address} label="Address">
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
                className={inputCls(invalid)}
              />
            )}
          </Field>
        </div>
        <Field id={fid("reason")} error={errors.reason} label="Reason for visit">
          {({ id, describedBy, invalid }) => (
            <select
              id={id}
              name="reason"
              value={form.reason}
              onChange={(e) => set("reason", e.target.value)}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              aria-required
              className={inputCls(invalid)}
            >
              <option value="">Choose…</option>
              {REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          )}
        </Field>
        <Field id={fid("insurer")} error={errors.insurer} label="Insurance provider" optional>
          {input("insurer", "text", { autoComplete: "off" })}
        </Field>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button type="button" onClick={onBack} className="btn-secondary">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back
        </button>
        <button type="submit" className="btn-primary">
          Continue <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </form>
  );
}
