import type { BadgeVariant } from "@/components/cms/ui";
import type { ConsentStatus } from "@/lib/mock-data";

/**
 * Chart fills for consent status. Same hue families as the brand status tokens, but spaced in
 * lightness so they separate without colour vision: denied dark · granted mid · withdrawn light.
 */
export const STATUS_FILL: Record<ConsentStatus, string> = {
  denied: "#7F1D1D",
  granted: "#15803D",
  withdrawn: "#F59E0B",
};

export const STATUS_BADGE: Record<ConsentStatus, BadgeVariant> = {
  granted: "success",
  denied: "danger",
  withdrawn: "warn",
};

export const STATUS_ORDER: ConsentStatus[] = ["granted", "denied", "withdrawn"];
