export type QRActionKind =
  | "checkin"
  | "partner_referral"
  | "booking"
  | "package"
  | "cab_package"
  | "unknown";

export interface ParsedQRAction {
  kind: QRActionKind;
  raw: string;
  badge: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  code?: string;
  route?: string;
}

/**
 * Parses any scanned Xplorwing QR code and determines the matching app flow:
 * - Venue check-in (water centers, restaurants, stays, partner counters)
 * - Referral partner attribution
 * - Booking / trip lookup
 * - Tour package or cab package deep link
 */
export function parseXplorwingQR(rawValue: string): ParsedQRAction {
  const raw = rawValue.trim();
  const lower = raw.toLowerCase();

  // 1. Check-in QR (water centers, restaurants, partner counters, KYC)
  if (lower.includes("checkin") || lower.includes("check-in") || lower.includes("/kyc")) {
    const id = raw.split("/").filter(Boolean).pop() ?? "VENUE";
    return {
      kind: "checkin",
      raw,
      badge: "CHECK-IN",
      title: "Traveler Check-In Detected",
      subtitle: `Location code: ${id.toUpperCase()} · Ready to record check-in (read-only preview).`,
      actionLabel: "Confirm check-in",
      code: id.toUpperCase(),
      route: "/kyc",
    };
  }

  // 2. Partner / Referral QR
  if (
    lower.includes("partner") ||
    lower.includes("/p/") ||
    lower.includes("ref=") ||
    lower.startsWith("xplor-")
  ) {
    const refMatch = raw.match(/[?&]ref=([^&]+)/i);
    const code = refMatch?.[1] ?? raw.split("/").filter(Boolean).pop() ?? "PARTNER";
    return {
      kind: "partner_referral",
      raw,
      badge: "REFERRAL PARTNER",
      title: "Partner Referral Detected",
      subtitle: `Code ${code.toUpperCase()} applied for Wing Credits & partner attribution (preview).`,
      actionLabel: "View partner offers",
      code: code.toUpperCase(),
      route: "/offers",
    };
  }

  // 3. Cab Package QR
  if (lower.includes("cab-package")) {
    return {
      kind: "cab_package",
      raw,
      badge: "CAB PACKAGE",
      title: "Sightseeing Cab Circuit",
      subtitle: "Open this curated circuit with live fare estimates.",
      actionLabel: "Open cab package",
      route: "/cab-packages",
    };
  }

  // 4. Tour Package QR
  if (lower.includes("package")) {
    return {
      kind: "package",
      raw,
      badge: "TOUR PACKAGE",
      title: "Curated Getaway Package",
      subtitle: "View itinerary, inclusions, and sample pricing.",
      actionLabel: "Open package",
      route: "/packages",
    };
  }

  // 5. Booking ID QR (e.g. XW-2048)
  const bookingMatch = raw.match(/XW-\d+/i);
  if (bookingMatch || lower.includes("/trip/")) {
    const bookingId = bookingMatch?.[0]?.toUpperCase() ?? "XW-2048";
    return {
      kind: "booking",
      raw,
      badge: "TRIP STATUS",
      title: `Booking ${bookingId}`,
      subtitle: "Open live trip status timeline and driver details.",
      actionLabel: "View booking",
      code: bookingId,
      route: "/booking-status",
    };
  }

  return {
    kind: "unknown",
    raw,
    badge: "SCANNED QR",
    title: "QR Code Read",
    subtitle: raw.length > 80 ? `${raw.slice(0, 80)}…` : raw,
    actionLabel: "Done",
  };
}

export const DEMO_QR_SAMPLES = [
  {
    label: "Check-in",
    value: "xplorwing://checkin/nandi-water-hub-04",
  },
  {
    label: "Partner QR",
    value: "https://xplorwing.com/p/BLR-PARTNER-12?ref=XPLOR-HUB",
  },
  {
    label: "Trip QR",
    value: "https://xplorwing.com/trip/XW-2048",
  },
] as const;
