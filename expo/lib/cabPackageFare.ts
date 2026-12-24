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

/** Exact `DEFAULT_FARE_COMPONENTS` from wings/src/lib/cabPackageEstimator.ts */
const DEFAULT_RATE_PER_KM: Record<CabPkgVehicle, number> = {
  Sedan: 12,
  SUV: 16,
  "Premium SUV": 22,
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

function getCompAmount(
  components: CabPkgFareComponent[],
  key: string,
  fallback: number,
): number {
  const found = components.find((c) => c.is_enabled && c.component_key === key);
  return found && Number.isFinite(found.amount) && found.amount >= 0 ? found.amount : fallback;
}

/**
 * Mirrors `wings/src/lib/cabPackageEstimator.ts` fare formula:
 * - Vehicle rate: Sedan ₹12/km, SUV (Ertiga) ₹16/km, Premium SUV (Innova) ₹22/km
 * - Min billable km/day: 300 km (or live DB value)
 * - Tolls & parking inclusion factor: ₹1.8/km (or live DB value)
 * - Driver allowance: ₹400/day (or live DB value)
 * - Night halt: ₹300/night (or live DB value)
 */
export function estimateCabPkgFare(
  pkg: Pick<CabPkgItem, "estimatedKm" | "duration_days" | "duration_nights">,
  vehicle: CabPkgVehicle,
  fareComponents: CabPkgFareComponent[],
): CabPkgFareBreakdown {
  const days = Math.max(1, pkg.duration_days || 1);
  const nights = Math.max(0, pkg.duration_nights || 0);

  const keyForVehicle =
    vehicle === "Sedan"
      ? "sedan_per_km"
      : vehicle === "SUV"
        ? "suv_per_km"
        : "premium_suv_per_km";
  const perKm = getCompAmount(fareComponents, keyForVehicle, DEFAULT_RATE_PER_KM[vehicle]);
  const minKmPerDay = getCompAmount(fareComponents, "min_km_per_day", 300);
  const tollPerKm = getCompAmount(fareComponents, "toll_parking_per_km", 1.8);
  const driverPerDay = getCompAmount(fareComponents, "driver_allowance", 400);
  const nightRate = getCompAmount(fareComponents, "night_halt", 300);

  const billableKm = Math.max(pkg.estimatedKm, days * minKmPerDay);
  const baseFare = Math.round(billableKm * perKm);
  const tollParking = Math.round(billableKm * tollPerKm);
  const driverTotal = Math.round(driverPerDay * days);

  const lines: { label: string; amount: number }[] = [
    { label: `Base fare (${billableKm} km × ₹${perKm}/km)`, amount: baseFare },
    { label: `Tolls & parking factor (₹${tollPerKm}/km)`, amount: tollParking },
    { label: `Driver allowance (${days} day${days > 1 ? "s" : ""})`, amount: driverTotal },
  ];

  if (nights > 0) {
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
