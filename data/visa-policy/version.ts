/**
 * Human-reviewed policy dataset version.
 *
 * The three policy surfaces intentionally keep separate effective dates:
 * The August 2026 expansion changed the transit-country list, the Guangdong expansion changed
 * the port list, and the unilateral list has its own compilation date.
 */
export const VISA_POLICY_VERSION = {
  id: "2026-12-29-v1",
  verifiedAt: "2026-12-29",
  transitCountriesEffectiveFrom: "2026-08-20",
  transitPortsEffectiveFrom: "2025-11-05",
  unilateralListAsOf: "2026-12-03",
} as const;
