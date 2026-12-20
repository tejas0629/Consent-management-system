"use client";

import { useState } from "react";
import { WIDGET_LANGS, WIDGET_POSITIONS, WIDGET_THEMES, widgetSnippet, type WidgetLang, type WidgetPosition } from "@/lib/developer-demo";
import { BannerPreview } from "./BannerPreview";
import { CodePanel } from "./CodePanel";
import { ScreenHeader } from "@/components/cms/ui";
import { Segmented } from "./Segmented";

export function WidgetScreen({ compact = false }: { compact?: boolean }) {
  const [position, setPosition] = useState<WidgetPosition>("Bottom bar");
  const [theme, setTheme] = useState<string>(WIDGET_THEMES[0].name);
  const [lang, setLang] = useState<WidgetLang>("en");
  const hex = WIDGET_THEMES.find((t) => t.name === theme)!.hex;

  return (
    <div>
      {!compact && <ScreenHeader title="JavaScript Widget" caption="One script tag adds the consent banner. The preview is a picture of what it renders." />}
      <div className="grid gap-4 xl:grid-cols-[1.15fr_1fr]">
        <CodePanel code={widgetSnippet(position, hex, lang)} label="Widget install snippet" filename="index.html" />
        <div className="min-w-0 space-y-3">
          <BannerPreview position={position} color={hex} lang={lang} />
          {!compact && (
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              <Segmented label="Position" options={WIDGET_POSITIONS} value={position} onChange={setPosition} />
              <Segmented
                label="Theme colour"
                options={WIDGET_THEMES.map((t) => t.name)}
                value={theme}
                onChange={setTheme}
                render={(name) => (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full" style={{ background: WIDGET_THEMES.find((t) => t.name === name)!.hex }} aria-hidden />
                    {name}
                  </span>
                )}
              />
              <Segmented
                label="Language"
                options={WIDGET_LANGS.map((l) => l.code)}
                value={lang}
                onChange={setLang}
                render={(code) => <span lang={code}>{WIDGET_LANGS.find((l) => l.code === code)!.label}</span>}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
