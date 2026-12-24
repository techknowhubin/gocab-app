import type { ImageSource } from "expo-image";

export type CabPkgVehicle = "Sedan" | "SUV" | "Premium SUV";
export type CabPkgCategory = "nearby_100km" | "popular_outstation" | "multi_destination";

export interface CabPkgDestination {
  id: string;
  name: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  image_url?: string | null;
  imageSource?: ImageSource | null;
}

export interface CabPkgStop {
  id: string;
  stop_sequence: number;
  suggested_halt_hours: number;
  is_optional: boolean;
  destination?: CabPkgDestination;
}

export interface CabPkgFareComponent {
  component_key: string;
  component_name: string;
  charge_type: "per_km" | "fixed" | "per_day" | "per_night" | "percentage";
  amount: number;
  vehicle_category: string;
  is_enabled: boolean;
}

export interface CabPkgItem {
  id: string;
  name: string;
  slug: string;
  starting_location: string;
  starting_lat: number;
  starting_lng: number;
  category: CabPkgCategory;
  description: string;
  duration_days: number;
  duration_nights: number;
  duration_label: string;
  image_url: string | null;
  imageSource: ImageSource;
  is_featured: boolean;
  stops: CabPkgStop[];
  estimatedKm: number;
  source: "supabase" | "mock";
}

export interface CabPkgFareBreakdown {
  vehicle: CabPkgVehicle;
  billableKm: number;
  lines: { label: string; amount: number }[];
  total: number;
}

const DEFAULT_RATE_PER_KM: Record<CabPkgVehicle, number> = {
  Sedan: 12,
  SUV: 16,
  "Premium SUV": 20,
};

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Estimates round-trip road distance across ordered stops (straight-line × 1.28 road factor).
 */
export function estimateCircuitKm(
  startLat: number,
  startLng: number,
  stops: CabPkgStop[],
): number {
  const coords = stops
    .map((s) => s.destination)
    .filter((d): d is CabPkgDestination => Boolean(d && Number.isFinite(d.latitude) && Number.isFinite(d.longitude)));

  if (coords.length === 0) return 120;

  let prevLat = startLat || 12.9716;
  let prevLng = startLng || 77.5946;
  let total = 0;

  for (const d of coords) {
    total += haversineKm(prevLat, prevLng, d.latitude, d.longitude);
    prevLat = d.latitude;
    prevLng = d.longitude;
  }
  total += haversineKm(prevLat, prevLng, startLat || 12.9716, startLng || 77.5946);
  return Math.max(40, Math.round(total * 1.28));
}

export function estimateCabPkgFare(
  pkg: Pick<CabPkgItem, "estimatedKm" | "duration_days" | "duration_nights">,
  vehicle: CabPkgVehicle,
  fareComponents: CabPkgFareComponent[],
): CabPkgFareBreakdown {
  const days = Math.max(1, pkg.duration_days || 1);
  const nights = Math.max(0, pkg.duration_nights || 0);
  const enabled = fareComponents.filter((c) => c.is_enabled);

  // Pick per-km rate matching the selected vehicle if configured in DB
  const rateComp = enabled.find(
    (c) =>
      c.charge_type === "per_km" &&
      (c.vehicle_category === vehicle ||
        c.component_name.toLowerCase().includes(vehicle.toLowerCase())),
  );
  const perKm = rateComp && rateComp.amount > 0 ? rateComp.amount : DEFAULT_RATE_PER_KM[vehicle];

  const minKmPerDay = vehicle === "Sedan" ? 250 : 300;
  const billableKm = days > 1 ? Math.max(pkg.estimatedKm, days * minKmPerDay) : Math.max(pkg.estimatedKm, 80);
  const baseFare = Math.round(billableKm * perKm);

  const lines: { label: string; amount: number }[] = [
    { label: `Base fare (${billableKm} km × ₹${perKm}/km)`, amount: baseFare },
  ];

  // Driver allowance (standard per day or from DB)
  const driverComp = enabled.find((c) => c.component_key.includes("driver") && c.charge_type === "per_day");
  const driverPerDay = driverComp && driverComp.amount > 0 ? driverComp.amount : 400;
  const driverTotal = Math.round(driverPerDay * days);
  lines.push({ label: `Driver allowance (${days} day${days > 1 ? "s" : ""})`, amount: driverTotal });

  // Night halt if applicable
  if (nights > 0) {
    const nightComp = enabled.find((c) => c.charge_type === "per_night");
    const nightRate = nightComp && nightComp.amount > 0 ? nightComp.amount : 300;
    lines.push({
      label: `Night halt (${nights} night${nights > 1 ? "s" : ""})`,
      amount: Math.round(nightRate * nights),
    });
  }

  const total = lines.reduce((sum, l) => sum + l.amount, 0);
  return { vehicle, billableKm, lines, total };
}

export const CAB_PKG_CATEGORY_LABEL: Record<CabPkgCategory, string> = {
  nearby_100km: "Nearby ≤100 km",
  popular_outstation: "Popular Outstation",
  multi_destination: "Multi-Destination",
};
