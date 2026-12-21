"use client";

import { ArrowRight, Building2, Mail, ShieldAlert, Undo2, UserRoundCheck } from "lucide-react";
import { HOSPITAL, NOTICE_ROWS, NOTICE_VERSION } from "@/lib/consent-demo";
import { useT } from "./i18n";
import { StepHeading } from "./StepHeading";

export function NoticeStep({ onNext, onManage }: { onNext: () => void; onManage: () => void }) {
  const t = useT();
  return (
    <div>
      <StepHeading sub={t("notice.sub")}>{t("notice.title")}</StepHeading>

      <div className="mb-5 flex items-center gap-3 rounded-2xl bg-brand-tint p-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
          <Building2 className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <div className="text-lg font-bold text-brand-ink">{HOSPITAL.name}</div>
          <div className="text-xs text-brand-body">{t("notice.fictional", { version: NOTICE_VERSION })}</div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brand-border">
        <table className="w-full text-left text-sm sm:min-w-[420px]">
          <caption className="sr-only">{t("notice.caption")}</caption>
          <thead className="bg-brand-tint text-xs text-brand-body">
            <tr>
              <th scope="col" className="px-3 py-2.5 font-semibold sm:px-4">{t("notice.col.what")}</th>
              <th scope="col" className="px-3 py-2.5 font-semibold sm:px-4">{t("notice.col.why")}</th>
              <th scope="col" className="px-3 py-2.5 font-semibold sm:px-4">{t("notice.col.keep")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border bg-white">
            {NOTICE_ROWS.map((r) => (
              <tr key={r.key}>
                <th scope="row" className="px-3 py-3 font-semibold text-brand-ink sm:px-4">{t(r.whatId)}</th>
                <td className="px-3 py-3 text-brand-body sm:px-4">{t(r.whyId)}</td>
                <td className="px-3 py-3 text-brand-ink sm:px-4">{t(r.keepId)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
        {/* Each group is a plain <div> of <dt>/<dd> only; icons sit inside the <dt> so the list stays valid. */}
        <div className="relative min-w-0 rounded-xl border border-brand-border p-3 pl-10">
          <dt className="text-xs text-brand-body">
            <Building2 className="absolute left-3 top-3.5 h-4 w-4 text-brand-primary" aria-hidden />
            {t("label.fiduciary")}
          </dt>
          <dd className="font-semibold text-brand-ink">{HOSPITAL.fiduciary}</dd>
        </div>
        <div className="relative min-w-0 rounded-xl border border-brand-border p-3 pl-10">
          <dt className="text-xs text-brand-body">
            <UserRoundCheck className="absolute left-3 top-3.5 h-4 w-4 text-brand-primary" aria-hidden />
            {t("label.dpo")}
          </dt>
          <dd className="font-semibold text-brand-ink">{HOSPITAL.dpoName}</dd>
          <dd className="flex items-center gap-1 break-all text-xs text-brand-body">
            <Mail className="h-3 w-3 shrink-0" aria-hidden /> {HOSPITAL.dpoEmail}
          </dd>
        </div>
      </dl>

      <p className="mt-3 flex items-start gap-2 rounded-xl bg-brand-success/10 p-3 text-sm text-brand-ink">
        <Undo2 className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden />
        <span>
          {t("notice.withdraw")}{" "}
          <button type="button" onClick={onManage} className="font-semibold text-brand-primary underline underline-offset-2 hover:text-brand-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary">
            {t("wizard.manageLink")}
          </button>
        </span>
      </p>

      <details id="grievance" className="mt-3 rounded-xl border border-brand-border p-3 text-sm">
        <summary className="flex cursor-pointer items-center gap-2 font-semibold text-brand-primary">
          <ShieldAlert className="h-4 w-4" aria-hidden /> {t("notice.grievance.title")}
        </summary>
        <p className="mt-2 break-words text-brand-body">
          {t("notice.grievance.body", { email: HOSPITAL.grievanceEmail, days: HOSPITAL.grievanceDays })}
        </p>
        <p className="mt-1 text-brand-body">{t("notice.grievance.board")}</p>
      </details>

      <div className="mt-6 flex justify-end">
        <button type="button" onClick={onNext} className="btn-primary w-full sm:w-auto">
          {t("notice.continue")} <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
