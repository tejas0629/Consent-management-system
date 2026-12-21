"use client";

import { createContext, useContext, useMemo } from "react";
import { DEFAULT_LANG, plural, translate, type Lang, type MsgId, type Vars } from "@/lib/consent-i18n";
import type { ErrorCode } from "@/lib/consent-i18n";
import { StoreError } from "@/lib/cms-store";

type T = ((id: MsgId, vars?: Vars) => string) & {
  lang: Lang;
  plural: (n: number, one: MsgId, other: MsgId, vars?: Vars) => string;
  /** A thrown error as display text: store error codes are translated, anything else is generic. */
  error: (e: unknown, fallback?: MsgId) => string;
};

function makeT(lang: Lang): T {
  const t = ((id: MsgId, vars?: Vars) => translate(lang, id, vars)) as T;
  t.lang = lang;
  t.plural = (n, one, other, vars) => plural(lang, n, one, other, vars);
  t.error = (e, fallback = "error.generic") =>
    translate(lang, e instanceof StoreError ? (`error.${e.code}` as `error.${ErrorCode}`) : fallback);
  return t;
}

const Ctx = createContext<T>(makeT(DEFAULT_LANG));

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = useMemo(() => makeT(lang), [lang]);
  return <Ctx.Provider value={t}>{children}</Ctx.Provider>;
}

/** `t(id, vars)` in the current language, plus `t.lang`, `t.plural` and `t.error`. */
export const useT = () => useContext(Ctx);
