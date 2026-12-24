// EXACT read-only fare rules, fleet rates, pickup presets, routes, buffers & timing
// mirrored directly from D:\AntiGravity-Workspace\wings\src\lib\olaMaps.ts,
// cabFleetConfig.ts, cabTiming.ts, and cabPackageStorage.ts.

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

/** Exact `DEFAULT_CAB_FARE_SETTINGS` from wings/src/lib/olaMaps.ts */
export const EXACT_CAB_RATES = {
  platformFeePercent: 5,
  driverBataPerDay: 500,
  minOutstationOneWayKm: 150,
  minOutstationRoundTripKm: 250,
  minKmPerDay: 250,
  airportIncludedKm: 35,
  airportPickupParkingCharge: 350,
  timeCharges: {
    earlyMorning: 150, // 06:00 – 07:59
    evening: 150, // 18:00 – 20:59
    lateNight: 300, // 21:00 – 05:59
  },
  outstation: {
    Sedan: { roundTripPerKm: 13, oneWayPerKm: 16, baseMinFare: 2200, extraHrRate: 150 },
    MUV: { roundTripPerKm: 16, oneWayPerKm: 19, baseMinFare: 2800, extraHrRate: 200 },
    SUV: { roundTripPerKm: 19, oneWayPerKm: 23, baseMinFare: 3400, extraHrRate: 250 },
  },
  local: {
    Sedan: { "4h": 1100, "8h": 2100, "12h": 3000, extraKm: 15, extraHr: 150, p2pBase: 499, p2pPerKm: 18 },
    MUV: { "4h": 1500, "8h": 2700, "12h": 3800, extraKm: 19, extraHr: 200, p2pBase: 699, p2pPerKm: 22 },
    SUV: { "4h": 1900, "8h": 3400, "12h": 4600, extraKm: 22, extraHr: 250, p2pBase: 899, p2pPerKm: 26 },
  },
  airport: {
    Sedan: { baseFare: 1099, extraKmRate: 14 },
    MUV: { baseFare: 1699, extraKmRate: 18 },
    SUV: { baseFare: 2299, extraKmRate: 24 },
  },
} as const;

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

export function getTimeWindowCharge(timeHHMM?: string): { amount: number; label: string | null } {
  if (!timeHHMM) return { amount: 0, label: null };
  const hour = Number(timeHHMM.split(":")[0]);
  if (!Number.isFinite(hour)) return { amount: 0, label: null };
  if (hour >= 6 && hour < 8) {
    return { amount: EXACT_CAB_RATES.timeCharges.earlyMorning, label: "Early morning (6–8 AM)" };
  }
  if (hour >= 18 && hour < 21) {
    return { amount: EXACT_CAB_RATES.timeCharges.evening, label: "Evening driver charge (6–9 PM)" };
  }
  if (hour >= 21 || hour < 6) {
    return { amount: EXACT_CAB_RATES.timeCharges.lateNight, label: "Late night charge (9 PM–6 AM)" };
  }
  return { amount: 0, label: null };
}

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
    const label =
      i === 0
        ? `Earliest · ${d.getDate()} ${months[d.getMonth()]}`
        : `${weekday[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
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
  pickupTime?: string;
}): {
  baseFare: number;
  driverAllowance: number;
  timeCharge: number;
  platformFee: number;
  bufferPrice: number;
  total: number;
  summary: string;
} {
  const { rideType, vehicle, hourlyPlan, outstationMode, distanceKm, bufferKmId, pickupTime } = params;
  const timeInfo = getTimeWindowCharge(pickupTime);
  const feePct = EXACT_CAB_RATES.platformFeePercent / 100;

  if (rideType === "Airport") {
    const baseFare = EXACT_CAB_RATES.airport[vehicle].baseFare;
    const subtotal = baseFare + timeInfo.amount;
    const platformFee = Math.round(subtotal * feePct);
    return {
      baseFare,
      driverAllowance: 0,
      timeCharge: timeInfo.amount,
      platformFee,
      bufferPrice: 0,
      total: subtotal + platformFee,
      summary: `Up to ${EXACT_CAB_RATES.airportIncludedKm} km + ${EXACT_CAB_RATES.platformFeePercent}% fee`,
    };
  }

  if (rideType === "Local Hourly") {
    const localRule = EXACT_CAB_RATES.local[vehicle];
    const baseFare =
      hourlyPlan === "8h"
        ? localRule["8h"]
        : hourlyPlan === "12h"
          ? localRule["12h"]
          : localRule["4h"];
    const subtotal = baseFare + timeInfo.amount;
    const platformFee = Math.round(subtotal * feePct);
    return {
      baseFare,
      driverAllowance: 0,
      timeCharge: timeInfo.amount,
      platformFee,
      bufferPrice: 0,
      total: subtotal + platformFee,
      summary: `Extra ₹${localRule.extraKm}/km · ₹${localRule.extraHr}/hr`,
    };
  }

  const rule = EXACT_CAB_RATES.outstation[vehicle];
  const isRound = outstationMode === "Round-trip";
  const rate = isRound ? rule.roundTripPerKm : rule.oneWayPerKm;
  const rawKm = isRound ? distanceKm * 2 : distanceKm;
  const billableKm = Math.max(
    rawKm,
    isRound ? EXACT_CAB_RATES.minOutstationRoundTripKm : EXACT_CAB_RATES.minOutstationOneWayKm,
  );
  const baseFare = Math.max(Math.round(billableKm * rate), rule.baseMinFare);
  const driverAllowance = EXACT_CAB_RATES.driverBataPerDay;
  const bufferPkg = OUTSTATION_BUFFER_PACKAGES.find((b) => b.id === bufferKmId);
  const bufferPrice = bufferPkg ? bufferPkg.prices[vehicle] : 0;
  const subtotal = baseFare + driverAllowance + bufferPrice + timeInfo.amount;
  const platformFee = Math.round(subtotal * feePct);

  return {
    baseFare,
    driverAllowance,
    timeCharge: timeInfo.amount,
    platformFee,
    bufferPrice,
    total: subtotal + platformFee,
    summary: `${billableKm} km × ₹${rate}/km + ₹${driverAllowance} driver + ${EXACT_CAB_RATES.platformFeePercent}% fee`,
  };
}
