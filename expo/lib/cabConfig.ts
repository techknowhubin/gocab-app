// Pure read-only fleet, pickup preset, route, buffer, and timing rules mirrored
// from D:\AntiGravity-Workspace\wings\src\lib\ (cabFleetConfig.ts, cabTiming.ts,
// cabPackageStorage.ts, defaultOutstationRoutes.json).

export interface PickupPreset {
  label: string;
  address: string;
  lat: number;
  lng: number;
}

export const BENGALURU_PICKUP_PRESETS: readonly PickupPreset[] = [
  { label: "HSR Layout", address: "HSR Layout, Bengaluru, Karnataka", lat: 12.9121, lng: 77.6446 },
  { label: "Indiranagar", address: "Indiranagar, Bengaluru, Karnataka", lat: 12.9784, lng: 77.6408 },
  { label: "Koramangala", address: "Koramangala, Bengaluru, Karnataka", lat: 12.9352, lng: 77.6245 },
  { label: "Whitefield", address: "Whitefield, Bengaluru, Karnataka", lat: 12.9698, lng: 77.75 },
  { label: "Electronic City", address: "Electronic City, Bengaluru, Karnataka", lat: 12.8452, lng: 77.6602 },
  { label: "Hebbal / Airport Rd", address: "Hebbal, Bengaluru, Karnataka", lat: 13.0354, lng: 77.5988 },
  { label: "Bengaluru Center", address: "MG Road, Bengaluru, Karnataka", lat: 12.9716, lng: 77.5946 },
];

export interface OutstationRoutePreset {
  id: string;
  toCity: string;
  placeType: string;
  distanceKm: number;
  dropLat: number;
  dropLng: number;
}

export const OUTSTATION_ROUTE_PRESETS: readonly OutstationRoutePreset[] = [
  { id: "mys", toCity: "Mysuru", placeType: "City / Heritage", distanceKm: 145, dropLat: 12.2958, dropLng: 76.6394 },
  { id: "cgr", toCity: "Coorg / Madikeri", placeType: "Hills / Leisure", distanceKm: 270, dropLat: 12.4244, dropLng: 75.7382 },
  { id: "ckm", toCity: "Chikmagalur", placeType: "Hills / Leisure", distanceKm: 245, dropLat: 13.3161, dropLng: 75.772 },
  { id: "ooty", toCity: "Ooty", placeType: "Hill Station", distanceKm: 270, dropLat: 11.4102, dropLng: 76.695 },
  { id: "wyn", toCity: "Wayanad", placeType: "Nature / Forest", distanceKm: 280, dropLat: 11.6854, dropLng: 76.132 },
  { id: "hmp", toCity: "Hampi", placeType: "Heritage", distanceKm: 350, dropLat: 15.335, dropLng: 76.46 },
  { id: "gka", toCity: "Gokarna", placeType: "Beach", distanceKm: 490, dropLat: 14.5479, dropLng: 74.3188 },
  { id: "tir", toCity: "Tirupati", placeType: "Spiritual", distanceKm: 250, dropLat: 13.6288, dropLng: 79.4192 },
];

export type FleetCategory = "Sedan" | "MUV" | "SUV";

export const FLEET_RATE_PER_KM: Record<FleetCategory, number> = {
  Sedan: 12,
  MUV: 15,
  SUV: 18,
};

export const AIRPORT_BASE_FARE: Record<FleetCategory, number> = {
  Sedan: 999,
  MUV: 1399,
  SUV: 1799,
};

export const LOCAL_HOURLY_BASE: Record<string, Record<FleetCategory, number>> = {
  "4h": { Sedan: 1399, MUV: 1799, SUV: 2299 },
  "8h": { Sedan: 2199, MUV: 2899, SUV: 3499 },
  "12h": { Sedan: 2999, MUV: 3799, SUV: 4499 },
};

export interface BufferKmPackage {
  id: string;
  km: number;
  label: string;
  prices: Record<FleetCategory, number>;
}

export const OUTSTATION_BUFFER_PACKAGES: readonly BufferKmPackage[] = [
  { id: "buf-25", km: 25, label: "+25 km", prices: { Sedan: 250, MUV: 325, SUV: 400 } },
  { id: "buf-50", km: 50, label: "+50 km", prices: { Sedan: 450, MUV: 600, SUV: 750 } },
  { id: "buf-75", km: 75, label: "+75 km", prices: { Sedan: 600, MUV: 800, SUV: 1000 } },
];

export const MIN_ADVANCE_HOURS = 15;

export interface CabTimeSlot {
  value: string;
  label: string;
}

/**
 * Generates tomorrow's 30-minute time slots honoring the web app's
 * 15-hour minimum advance rule (zero external date library needed).
 */
export function getNextCabDates(): { key: string; label: string }[] {
  const days: { key: string; label: string }[] = [];
  const now = new Date();
  const earliest = new Date(now.getTime() + MIN_ADVANCE_HOURS * 60 * 60 * 1000);
  const startDay = new Date(earliest.getFullYear(), earliest.getMonth(), earliest.getDate());
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  for (let i = 0; i < 6; i++) {
    const d = new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const label = i === 0 ? `Earliest · ${d.getDate()} ${months[d.getMonth()]}` : `${weekday[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
    days.push({ key: `${yyyy}-${mm}-${dd}`, label });
  }
  return days;
}

export function getCabTimeSlots(): CabTimeSlot[] {
  return [
    { value: "05:00", label: "05:00 AM" },
    { value: "06:00", label: "06:00 AM" },
    { value: "07:30", label: "07:30 AM" },
    { value: "09:00", label: "09:00 AM" },
    { value: "10:30", label: "10:30 AM" },
    { value: "12:00", label: "12:00 PM" },
    { value: "14:00", label: "02:00 PM" },
    { value: "16:30", label: "04:30 PM" },
    { value: "19:00", label: "07:00 PM" },
    { value: "21:30", label: "09:30 PM" },
  ];
}

export function estimateCabTripFare(params: {
  rideType: "Local Hourly" | "Airport" | "Outstation";
  vehicle: FleetCategory;
  hourlyPlan: string;
  outstationMode: "One-way" | "Round-trip";
  distanceKm: number;
  bufferKmId: string | null;
}): { total: number; summary: string } {
  const { rideType, vehicle, hourlyPlan, outstationMode, distanceKm, bufferKmId } = params;

  if (rideType === "Airport") {
    return {
      total: AIRPORT_BASE_FARE[vehicle],
      summary: "Fixed airport transfer estimate",
    };
  }

  if (rideType === "Local Hourly") {
    const planRates = LOCAL_HOURLY_BASE[hourlyPlan] ?? LOCAL_HOURLY_BASE["4h"];
    return {
      total: planRates[vehicle],
      summary: "Includes fuel & chauffeur",
    };
  }

  const multiplier = outstationMode === "Round-trip" ? 2 : 1;
  const billableKm = Math.max(distanceKm * multiplier, outstationMode === "Round-trip" ? 250 : 120);
  const base = billableKm * FLEET_RATE_PER_KM[vehicle];
  const driverAllowance = outstationMode === "Round-trip" ? 400 : 300;
  const bufferPkg = OUTSTATION_BUFFER_PACKAGES.find((b) => b.id === bufferKmId);
  const bufferPrice = bufferPkg ? bufferPkg.prices[vehicle] : 0;

  return {
    total: Math.round(base + driverAllowance + bufferPrice),
    summary: `~${billableKm} km × ₹${FLEET_RATE_PER_KM[vehicle]}/km + driver${bufferPrice > 0 ? ` + ${bufferPkg?.label}` : ""}`,
  };
}
