"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Mail, MessageSquareText, RotateCcw, ShieldCheck, Undo2, X } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { DEMO_PURPOSES, HOSPITAL } from "@/lib/consent-demo";
import type { ConsentRecord } from "@/lib/cms-store";
import { PurposeChips } from "./PurposeChips";
import { StepHeading } from "./StepHeading";

export const MANAGE_URL = "bandiztechnoz.com/consent-management/demo#manage";

export const fmtStamp = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true, timeZoneName: "short",
  });

const shortStamp = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: true });

function smsText(r: ConsentRecord) {
  const granted = DEMO_PURPOSES.filter((p) => r.purposes[p.key].granted).map((p) => p.label.split(" ")[0]);
  const head = `${HOSPITAL.name}: consent ${r.id}`;
  return r.status === "denied"
    ? `${head} — you declined all purposes on ${shortStamp(r.createdAt)}. Change anytime: ${MANAGE_URL}`
    : `${head} recorded ${shortStamp(r.createdAt)}. Granted: ${granted.join(", ")}. Withdraw anytime: ${MANAGE_URL}`;
}

function emailText(r: ConsentRecord) {
  const granted = DEMO_PURPOSES.filter((p) => r.purposes[p.key].granted);
  const declined = DEMO_PURPOSES.filter((p) => !r.purposes[p.key].granted);
  return {
    subject: `Your consent receipt ${r.id} — ${HOSPITAL.name}`,
    body: [
      `Dear ${r.patient.name},`,
      "",
      r.status === "denied"
        ? `We have recorded that you declined consent on ${fmtStamp(r.createdAt)}.`
        : `Thank you. We have recorded your consent on ${fmtStamp(r.createdAt)}.`,
      "",
      `Consent ID: ${r.id}`,
      `Notice version: ${r.noticeVersion}`,
      `You agreed to: ${granted.length ? granted.map((p) => p.label).join(", ") : "none"}`,
      `You did not agree to: ${declined.length ? declined.map((p) => p.label).join(", ") : "none"}`,
      "",
      `Change or withdraw your consent anytime: ${MANAGE_URL}`,
      `Questions: ${HOSPITAL.dpoName}, Data Protection Officer — ${HOSPITAL.dpoEmail}`,
      "",
      HOSPITAL.fiduciary,
    ],
  };
}

export function ReceiptStep({
  record,
  onManage,
  onRestart,
}: {
  record: ConsentRecord;
  onManage: (id: string) => void;
  onRestart: () => void;
}) {
  const [preview, setPreview] = useState<"email" | "sms" | null>(null);
  const previewRef = useRef<HTMLHeadingElement>(null);
  const denied = record.status === "denied";

  useEffect(() => {
    if (preview) previewRef.current?.focus();
  }, [preview]);

  const rows: [string, React.ReactNode][] = [
    ["Consent ID", <span key="id" className="font-mono font-semibold">{record.id}</span>],
    ["Timestamp", fmtStamp(record.createdAt)],
    ["Patient", record.patient.name],
    ...(record.patient.guardian ? ([["Given by", `${record.patient.guardian} (parent / guardian)`]] as [string, string][]) : []),
    ["Data Fiduciary", record.fiduciary],
    ["Notice version", record.noticeVersion],
  ];
  const retention = DEMO_PURPOSES.filter((p) => record.purposes[p.key].granted);
  const email = emailText(record);

  return (
    <div>
      <div className="no-print">
        <StepHeading sub={denied ? "Your refusal is on record. You can change your mind anytime." : "Your consent is recorded. Keep this receipt."}>
          {denied ? "Refusal recorded" : "Consent recorded"}
        </StepHeading>
      </div>

      <article aria-labelledby="receipt-title" className="print-receipt overflow-hidden rounded-2xl border border-brand-border bg-white shadow-soft">
        <header className="flex flex-wrap items-center justify-between gap-3 bg-brand-gradient px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" aria-hidden />
            <h3 id="receipt-title" className="text-lg text-white">{denied ? "Consent refusal receipt" : "Consent receipt"}</h3>
          </div>
          <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#B0257F]">Flagship feature</span>
        </header>

        <div className="space-y-5 p-5">
          <div className="flex items-center gap-2">
            <span className="text-sm text-brand-body">Status</span>
            <Badge variant={denied ? "danger" : "success"} dot>{denied ? "Denied" : "Granted"}</Badge>
          </div>

          <dl className="divide-y divide-brand-border rounded-xl border border-brand-border text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 px-4 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-brand-body">{k}</dt>
                <dd className="text-brand-ink sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>

          <section aria-label="Purposes">
            <PurposeChips purposes={record.purposes} />
          </section>

          {retention.length > 0 && (
            <section>
              <h4 className="text-xs font-semibold text-brand-body">Retention</h4>
              <ul className="mt-1.5 grid gap-1 text-sm sm:grid-cols-2">
                {retention.map((p) => (
                  <li key={p.key} className="flex justify-between gap-3 rounded-lg bg-brand-tint px-3 py-1.5">
                    <span className="text-brand-ink">{p.label}</span>
                    <span className="whitespace-nowrap text-brand-body">{p.keep}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-ink">
            <Undo2 className="h-4 w-4 text-brand-primary" aria-hidden />
            {denied ? "Change your mind:" : "Withdraw anytime:"}
            <a
              href="#manage"
              onClick={(e) => {
                e.preventDefault();
                onManage(record.id);
              }}
              className="font-semibold text-brand-primary underline underline-offset-2 hover:text-brand-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              {/* break only after slashes, never mid-word */}
              {MANAGE_URL.split("/").map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <>
                      /<wbr />
                    </>
                  )}
                </span>
              ))}
            </a>
          </p>

          <div className="rounded-xl bg-brand-tint p-3">
            <div className="text-xs font-semibold text-brand-body">Signature · SHA-256, illustrative</div>
            <p className="mt-1 break-all font-mono text-[11px] leading-relaxed text-brand-ink">{record.signature}</p>
          </div>
        </div>
      </article>

      <div className="no-print mt-5 grid gap-2 sm:grid-cols-3">
        <button type="button" className="btn-primary" onClick={() => window.print()}>
          <Download className="h-4 w-4" aria-hidden /> Download receipt
        </button>
        <button type="button" className="btn-secondary" aria-expanded={preview === "email"} onClick={() => setPreview(preview === "email" ? null : "email")}>
          <Mail className="h-4 w-4" aria-hidden /> Email receipt
        </button>
        <button type="button" className="btn-secondary" aria-expanded={preview === "sms"} onClick={() => setPreview(preview === "sms" ? null : "sms")}>
          <MessageSquareText className="h-4 w-4" aria-hidden /> SMS receipt
        </button>
      </div>
      <p className="no-print mt-2 text-xs text-brand-body">Download opens your browser’s print dialog — choose “Save as PDF”.</p>

      {preview && (
        <section aria-labelledby="preview-title" className="no-print mt-4 rounded-2xl border-2 border-dashed border-brand-warn/50 bg-brand-warn/5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="preview-title" ref={previewRef} tabIndex={-1} className="text-base focus:outline-none">
              {preview === "email" ? "Email preview" : "SMS preview"}
            </h3>
            <div className="flex items-center gap-2">
              <Badge variant="warn">Demo — nothing is actually sent.</Badge>
              <button type="button" onClick={() => setPreview(null)} className="rounded-lg p-1 text-brand-body hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary">
                <X className="h-4 w-4" aria-hidden />
                <span className="sr-only">Close preview</span>
              </button>
            </div>
          </div>

          {preview === "email" ? (
            <div className="mt-3 overflow-hidden rounded-xl border border-brand-border bg-white text-sm">
              <dl className="border-b border-brand-border px-4 py-2 text-xs text-brand-body">
                <div className="flex gap-2"><dt className="w-14 shrink-0">To</dt><dd className="break-all text-brand-ink">{record.patient.email}</dd></div>
                <div className="flex gap-2"><dt className="w-14 shrink-0">Subject</dt><dd className="font-semibold text-brand-ink">{email.subject}</dd></div>
              </dl>
              <div className="whitespace-pre-wrap break-words px-4 py-3 text-brand-ink">{email.body.join("\n")}</div>
            </div>
          ) : (
            <div className="mt-3 max-w-sm">
              <div className="text-xs text-brand-body">To +91 {record.patient.mobile}</div>
              <p className={cn("mt-1 whitespace-pre-wrap break-words rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm text-brand-ink shadow-soft")}>
                {smsText(record)}
              </p>
              <div className="mt-1 text-[11px] text-brand-body">{smsText(record).length} characters</div>
            </div>
          )}
        </section>
      )}

      <div className="no-print mt-6 flex flex-col gap-3 border-t border-brand-border pt-5 sm:flex-row sm:justify-between">
        <button type="button" className="btn-secondary" onClick={() => onManage(record.id)}>
          <Undo2 className="h-4 w-4" aria-hidden /> {denied ? "Change my choice" : "Manage or withdraw"}
        </button>
        <button type="button" className="btn-secondary" onClick={onRestart}>
          <RotateCcw className="h-4 w-4" aria-hidden /> Start a new registration
        </button>
      </div>
    </div>
  );
}
