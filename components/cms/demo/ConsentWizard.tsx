"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Lock, RotateCcw, Settings2 } from "lucide-react";
import { DEMO_PURPOSES, EMPTY_FORM, HOSPITAL, isMinor, type PatientForm } from "@/lib/consent-demo";
import { countConsents, createConsent, resetDemoData, type ConsentRecord } from "@/lib/cms-store";
import { ConsentStep, type OptionalChoices } from "./ConsentStep";
import { DetailsStep } from "./DetailsStep";
import { ManageStep } from "./ManageStep";
import { NoticeStep } from "./NoticeStep";
import { ProgressSteps, type StepId } from "./ProgressSteps";
import { ReceiptStep } from "./ReceiptStep";

export function ConsentWizard() {
  const [step, setStep] = useState<StepId>("notice");
  const [done, setDone] = useState<Set<StepId>>(new Set());
  const [form, setForm] = useState<PatientForm>(EMPTY_FORM);
  const [choices, setChoices] = useState<OptionalChoices>({});
  const [record, setRecord] = useState<ConsentRecord | null>(null);
  const [manageId, setManageId] = useState<string | undefined>();
  const [manageKey, setManageKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const refreshCount = useCallback(() => void countConsents().then(setSaved), []);

  const go = useCallback(
    (next: StepId, opts: { manageId?: string } = {}) => {
      if (step !== next) setDone((d) => new Set(d).add(step));
      setStep(next);
      if (next === "manage") {
        setManageId(opts.manageId);
        setManageKey((k) => k + 1); // fresh lookup state each time
      } else if (window.location.hash === "#manage") {
        history.replaceState(null, "", window.location.pathname); // don't bounce back here on reload
      }
      setError(null);
    },
    [step],
  );

  // Deep link: /consent-management/demo#manage (the hash carries no personal data).
  useEffect(() => {
    refreshCount();
    const sync = () => {
      if (window.location.hash !== "#manage") return;
      setStep("manage");
      setManageId(undefined);
      setManageKey((k) => k + 1);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [refreshCount]);

  // Move focus to the new step's heading (not on first load).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    panelRef.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus();
    panelRef.current?.scrollIntoView({ block: "start", behavior: "auto" });
  }, [step]);

  const submit = async (decision: "granted" | "denied") => {
    setBusy(true);
    setError(null);
    try {
      const granted = decision === "granted" ? DEMO_PURPOSES.filter((p) => p.required || choices[p.key]).map((p) => p.key) : [];
      const rec = await createConsent({
        decision,
        granted,
        patient: {
          name: form.fullName.trim(),
          mobile: form.mobile,
          email: form.email.trim(),
          ...(isMinor(form.age) ? { guardian: form.guardian.trim() } : {}),
        },
      });
      setRecord(rec);
      refreshCount();
      go("receipt");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn’t save your consent.");
    } finally {
      setBusy(false);
    }
  };

  const restart = () => {
    setForm(EMPTY_FORM);
    setChoices({});
    setRecord(null);
    go("notice");
    setDone(new Set()); // after go(), so the fresh run starts with nothing ticked
  };

  const reset = async () => {
    await resetDemoData();
    restart();
    refreshCount();
    setNotice("Demo data cleared from this browser.");
    setTimeout(() => setNotice(""), 4000);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <a
          href="#manage"
          onClick={(e) => {
            e.preventDefault();
            go("manage");
          }}
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-primary hover:text-brand-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          <Settings2 className="h-4 w-4" aria-hidden /> Manage my consent
        </a>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-brand-body hover:bg-white hover:text-brand-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
        >
          <RotateCcw className="h-4 w-4" aria-hidden /> Reset demo data
        </button>
      </div>

      <div className="rounded-3xl border border-brand-border bg-white p-4 shadow-lift sm:p-8">
        <div className="no-print">
          <ProgressSteps current={step} done={done} />
        </div>
        <div ref={panelRef} className="scroll-mt-6">
          {error && (
            <p role="alert" className="no-print mb-4 rounded-xl bg-brand-danger/10 px-3 py-2 text-sm font-medium text-[#B91C1C]">
              {error}
            </p>
          )}
          {step === "notice" && <NoticeStep onNext={() => go("details")} onManage={() => go("manage")} />}
          {step === "details" && <DetailsStep form={form} onChange={setForm} onBack={() => go("notice")} onNext={() => go("consent")} />}
          {step === "consent" && (
            <ConsentStep
              choices={choices}
              onChoicesChange={setChoices}
              guardian={isMinor(form.age) ? form.guardian.trim() : undefined}
              busy={busy}
              onBack={() => go("details")}
              onAccept={() => submit("granted")}
              onRejectAll={() => submit("denied")}
            />
          )}
          {step === "receipt" && record && <ReceiptStep record={record} onManage={(id) => go("manage", { manageId: id })} onRestart={restart} />}
          {step === "receipt" && !record && <NoticeStep onNext={() => go("details")} onManage={() => go("manage")} />}
          {step === "manage" && <ManageStep key={manageKey} initialQuery={manageId} onChanged={refreshCount} onRestart={restart} />}
        </div>
      </div>

      <p role="status" aria-live="polite" className="no-print mt-3 min-h-5 text-center text-sm font-medium text-[#166534]">
        {notice}
      </p>

      <footer className="no-print mt-2 flex flex-col items-center gap-1 text-center text-xs text-brand-body">
        <p className="flex items-center gap-1.5 font-medium text-brand-ink">
          <Lock className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
          Demo only — data stays in your browser and is never sent anywhere.
        </p>
        <p>
          {HOSPITAL.name} is fictional.
          {saved !== null && ` ${saved} consent record${saved === 1 ? "" : "s"} saved in this browser.`}
        </p>
      </footer>
    </div>
  );
}
