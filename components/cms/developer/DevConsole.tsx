"use client";

import { BookOpen, Code2, KeyRound, Terminal, Webhook, Wrench } from "lucide-react";
import { TabbedConsole, type ConsoleTab } from "@/components/cms/ui";
import { ApiDocsScreen } from "./ApiDocsScreen";
import { ApiKeysScreen } from "./ApiKeysScreen";
import { TestLogsScreen } from "./TestLogsScreen";
import { WebhooksScreen } from "./WebhooksScreen";
import { WidgetScreen } from "./WidgetScreen";

const TABS: ConsoleTab[] = [
  { id: "keys", label: "API Keys", icon: KeyRound, render: () => <ApiKeysScreen /> },
  { id: "widget", label: "JavaScript Widget", icon: Code2, render: () => <WidgetScreen /> },
  { id: "webhooks", label: "Webhooks", icon: Webhook, render: () => <WebhooksScreen /> },
  { id: "docs", label: "API Docs", icon: BookOpen, render: () => <ApiDocsScreen /> },
  { id: "logs", label: "Test Logs", icon: Terminal, render: () => <TestLogsScreen /> },
];

/** Picture of the developer console. Only tabs, copy and the preview toggles are interactive. */
export function DevConsole() {
  return (
    <TabbedConsole
      url="bandiztechnoz.com/consent-management/developer-demo"
      banner="Product preview — illustrative screens, not a live console."
      brandIcon={Wrench}
      brandSub="Developers"
      label="Developer views"
      idPrefix="dev"
      tabs={TABS}
    />
  );
}
