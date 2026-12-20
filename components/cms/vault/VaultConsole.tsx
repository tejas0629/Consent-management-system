"use client";

import { FileDown, FileStack, Fingerprint, Lock, ScrollText, UserMinus } from "lucide-react";
import { TabbedConsole, type ConsoleTab } from "@/components/cms/ui";
import { AccessLogsScreen } from "./AccessLogsScreen";
import { ConsentProofScreen } from "./ConsentProofScreen";
import { ReportsScreen } from "./ReportsScreen";
import { VersionsScreen } from "./VersionsScreen";
import { WithdrawalsScreen } from "./WithdrawalsScreen";

const TABS: ConsoleTab[] = [
  { id: "proof", label: "Consent Proof", icon: Fingerprint, render: () => <ConsentProofScreen /> },
  { id: "versions", label: "Notice Versions", icon: FileStack, render: () => <VersionsScreen /> },
  { id: "withdrawals", label: "Withdrawals", icon: UserMinus, render: () => <WithdrawalsScreen /> },
  { id: "access", label: "Access Logs", icon: ScrollText, render: () => <AccessLogsScreen /> },
  { id: "reports", label: "Reports", icon: FileDown, render: () => <ReportsScreen /> },
];

/** Picture of the Compliance Proof Vault. Tab switching is the only interactivity. */
export function VaultConsole() {
  return (
    <TabbedConsole
      url="bandiztechnoz.com/consent-management/compliance-demo"
      banner="Product preview — illustrative screens, not a live vault."
      brandIcon={Lock}
      brandSub="Compliance Vault"
      label="Vault views"
      idPrefix="vault"
      tabs={TABS}
    />
  );
}
