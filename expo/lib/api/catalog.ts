import type { ImageSource } from "expo-image";
import {
  estimateCircuitKm,
  type CabPkgCategory,
  type CabPkgDestination,
  type CabPkgFareComponent,
  type CabPkgItem,
  type CabPkgStop,
} from "@/lib/cabPackageFare";
import { getCabSpotImage } from "@/lib/cabSpotImages";
import { isSupabaseConfigured, readOnlyFrom } from "@/lib/supabase";
import {
  getaways,
  photos,
  staysAndRentals,
  type GetawayPackage,
  type StayRentalItem,
  type StayTag,
} from "@/mock/xplorwing";

/**
 * Read-only catalog API matching the Xplorwing web app tables.
 *
 * Uses `readOnlyFrom()` (`.select()` only — zero writes possible).
 * Falls back cleanly to local mock data when Supabase env vars are absent
 * or while the prototype is running offline.
 */
export type CatalogListing = StayRentalItem & {
  source: "supabase" | "mock";
};

export type CatalogPackage = GetawayPackage & {
  source: "supabase" | "mock";
};

function mapPackageCategory(raw: string): GetawayPackage["category"] {
  const lower = raw.toLowerCase();
  if (lower.includes("heritage") || lower.includes("culture") || lower.includes("spiritual") || lower.includes("theyyam")) {
    return "Heritage Trail";
  }
  if (lower.includes("1 day") || lower.includes("day")) {
    return "Day Drive";
  }
  if (lower.includes("forest") || lower.includes("nature")) {
    return "Forest Stay";
  }
  return "Weekend Escape";
}

function toStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function mapRowToPackage(row: Record<string, unknown>): CatalogPackage {
  const rawPrice = Number(row.adult_price ?? 0);
  const formattedPrice =
    rawPrice > 0 ? `₹${rawPrice.toLocaleString("en-IN")}` : "Price on request";
  const categoryText = String(row.category ?? "Weekend Escape");
  const destination = String(row.destination ?? "Karnataka");
  const departureCity = String(row.departure_city ?? "Bengaluru");
  const distanceKm = row.distance_km ? ` · ${row.distance_km} km` : "";
  const duration = String(row.duration ?? "Flexible");
  const coverImage =
    typeof row.cover_image === "string" && row.cover_image.startsWith("http")
      ? { uri: row.cover_image }
      : photos.ooty;

  const inclusions = toStringList(row.inclusions).map((label) => ({
    label,
    icon: "checkmark.circle",
  }));
  const exclusions = toStringList(row.exclusions);
  const tagline = typeof row.tagline === "string" ? row.tagline.trim() : "";
  const description = typeof row.description === "string" ? row.description.trim() : "";

  return {
    id: String(row.id),
    eyebrow: categoryText.toUpperCase().slice(0, 26),
    category: mapPackageCategory(`${categoryText} ${duration}`),
    title: String(row.name ?? "Xplorwing Package"),
    place: `${departureCity} → ${destination}${distanceKm}`,
    duration,
    amount: formattedPrice,
    holdAmount: "₹499",
    priceNote: "per adult · live catalog",
    photo: coverImage,
    overview: tagline || description || `Curated trip from ${departureCity} to ${destination}.`,
    itinerary: [
      {
        day: duration,
        title: `${departureCity} to ${destination}`,
        time: row.best_time ? `Best time: ${String(row.best_time)}` : "Scheduled departure",
        detail:
          description ||
          tagline ||
          "Full day-wise itinerary available from the Xplorwing web app.",
        icon: "sun.max",
      },
    ],
    included:
      inclusions.length > 0
        ? inclusions.slice(0, 8)
        : [{ label: "Contact Xplorwing concierge for full inclusions", icon: "info.circle" }],
    excluded: exclusions.length > 0 ? exclusions.slice(0, 6) : ["Personal expenses"],
    source: "supabase",
  };
}

export async function fetchReadOnlyPackages(): Promise<CatalogPackage[]> {
  if (!isSupabaseConfigured) {
    return getaways.map((item) => ({ ...item, source: "mock" }));
  }

  try {
    const { data, error } = await readOnlyFrom("tour_packages")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(20);

    if (error || !data || data.length === 0) {
      return getaways.map((item) => ({ ...item, source: "mock" }));
    }

    return data.map((row) => mapRowToPackage(row as Record<string, unknown>));
  } catch {
    return getaways.map((item) => ({ ...item, source: "mock" }));
  }
}

function mapRowToListing(
  row: Record<string, unknown>,
  type: StayTag,
  priceField: "price_per_night" | "price_per_day",
  icon: string,
): CatalogListing {
  const rawPrice = Number(row[priceField] ?? 0);
  const formatted = rawPrice > 0 ? `₹${rawPrice.toLocaleString("en-IN")}` : "₹—";
  const location = String(row.location ?? "Bengaluru");
  const title = String(row.title ?? row.name ?? "Xplorwing Listing");
  const imageUrl =
    typeof row.image_url === "string"
      ? row.image_url
      : Array.isArray(row.images) && typeof row.images[0] === "string"
        ? row.images[0]
        : null;

  return {
    id: String(row.id ?? title),
    title,
    location,
    detail: `${location} · ${type}`,
    type,
    price: formatted,
    numericPrice: Number.isFinite(rawPrice) ? rawPrice : 0,
    priceUnit: priceField === "price_per_night" ? "per night" : "per day",
    rating: String(row.rating ?? "4.8"),
    photo: imageUrl ? { uri: imageUrl } : null,
    icon,
    description: String(row.description ?? "Verified listing on Xplorwing."),
    highlights: [type, location],
    amenities: [],
    rules: ["Read-only preview from live catalog"],
    source: "supabase",
  };
}

export async function fetchReadOnlyListings(): Promise<CatalogListing[]> {
  if (!isSupabaseConfigured) {
    return staysAndRentals.map((item) => ({ ...item, source: "mock" }));
  }

  try {
    const [staysRes, carsRes, bikesRes] = await Promise.all([
      readOnlyFrom("stays")
        .select("*")
        .eq("availability_status", true)
        .eq("marketplace_visible", true)
        .limit(20),
      readOnlyFrom("cars")
        .select("*")
        .eq("availability_status", true)
        .eq("marketplace_visible", true)
        .limit(20),
      readOnlyFrom("bikes")
        .select("*")
        .eq("availability_status", true)
        .eq("marketplace_visible", true)
        .limit(20),
    ]);

    const mapped: CatalogListing[] = [
      ...(staysRes.data ?? []).map((row) =>
        mapRowToListing(row as Record<string, unknown>, "Homestay", "price_per_night", "house"),
      ),
      ...(carsRes.data ?? []).map((row) =>
        mapRowToListing(row as Record<string, unknown>, "Self-drive", "price_per_day", "car"),
      ),
      ...(bikesRes.data ?? []).map((row) =>
        mapRowToListing(row as Record<string, unknown>, "Bike", "price_per_day", "bicycle"),
      ),
    ];

    if (mapped.length === 0) {
      return staysAndRentals.map((item) => ({ ...item, source: "mock" }));
    }
    return mapped;
  } catch {
    return staysAndRentals.map((item) => ({ ...item, source: "mock" }));
  }
}

export async function fetchReadOnlyBlogs() {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await readOnlyFrom("blog_posts")
    .select("id, title, excerpt, featured_image, published_at, slug, tags")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(6);

  if (error) return [];
  return data ?? [];
}

export interface CabPackageCatalogResult {
  packages: CabPkgItem[];
  fareComponents: CabPkgFareComponent[];
  fromSupabase: boolean;
}

function normalizeRemoteImage(url: unknown): string | null {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/src/") || trimmed.startsWith("/assets/") || trimmed.startsWith("/cab-spots/")) {
    return null;
  }
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return null;
}

/**
 * Resolves web-only relative paths (`/src/assets/destinations/...`, `/cab-spots/...`)
 * stored in Supabase to bundled local high-res images so every Cab Package renders crisply
 * on iOS, Android, and Web without broken URLs.
 */
function resolveCabPackagePhoto(rawUrl: unknown, textHint: string): ImageSource {
  const remote = normalizeRemoteImage(rawUrl);
  if (remote) return { uri: remote };

  const hint = `${String(rawUrl ?? "")} ${textHint}`.toLowerCase();
  if (hint.includes("hampi") || hint.includes("lepakshi") || hint.includes("badami") || hint.includes("aihole")) {
    return photos.hampi;
  }
  if (hint.includes("coorg") || hint.includes("abbey") || hint.includes("kodagu") || hint.includes("chikmagalur")) {
    return photos.coorg;
  }
  if (hint.includes("wayanad") || hint.includes("hogenakkal") || hint.includes("chunchi") || hint.includes("banasura")) {
    return photos.wayanad;
  }
  if (hint.includes("ooty") || hint.includes("nilgiri") || hint.includes("yercaud")) {
    return photos.ooty;
  }
  if (hint.includes("mysuru") || hint.includes("mysore") || hint.includes("brindavan")) {
    return photos.mysore;
  }
  if (hint.includes("munnar")) {
    return photos.munnar;
  }
  if (hint.includes("kodaikanal")) {
    return photos.kodaikanal;
  }
  if (hint.includes("gokarna") || hint.includes("beach")) {
    return photos.gokarna;
  }
  if (hint.includes("goa")) {
    return photos.goa;
  }
  if (hint.includes("jaipur")) {
    return photos.jaipur;
  }
  if (hint.includes("adiyogi") || hint.includes("isha") || hint.includes("skandagiri") || hint.includes("nandi")) {
    return photos.heroAdiyogi;
  }
  if (hint.includes("savandurga") || hint.includes("shivagange") || hint.includes("bangalore") || hint.includes("bengaluru")) {
    return photos.bangalore;
  }
  return photos.heroMain;
}

export async function fetchReadOnlyCabPackages(): Promise<CabPackageCatalogResult> {
  if (!isSupabaseConfigured) {
    return { packages: [], fareComponents: [], fromSupabase: false };
  }

  try {
    const [destRes, pkgRes, stopRes, compRes] = await Promise.all([
      readOnlyFrom("cab_destinations").select("*").eq("is_active", true),
      readOnlyFrom("cab_itinerary_packages")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),
      readOnlyFrom("cab_package_stops")
        .select("*")
        .order("stop_sequence", { ascending: true }),
      readOnlyFrom("cab_package_fare_components")
        .select("*")
        .order("sort_order", { ascending: true }),
    ]);

    if (pkgRes.error || !Array.isArray(pkgRes.data) || pkgRes.data.length === 0) {
      return { packages: [], fareComponents: [], fromSupabase: false };
    }

    const destMap = new Map<string, CabPkgDestination>();
    for (const d of (destRes.data ?? []) as Record<string, unknown>[]) {
      const rawImg = typeof d.image_url === "string" ? d.image_url : null;
      destMap.set(String(d.id), {
        id: String(d.id),
        name: String(d.name ?? "Stop"),
        city: String(d.city ?? "Bengaluru"),
        state: String(d.state ?? "Karnataka"),
        latitude: Number(d.latitude ?? 12.9716),
        longitude: Number(d.longitude ?? 77.5946),
        image_url: rawImg,
        imageSource: getCabSpotImage(rawImg),
      });
    }

    const stopsByPkg = new Map<string, CabPkgStop[]>();
    for (const s of (stopRes.data ?? []) as Record<string, unknown>[]) {
      const pkgId = String(s.package_id ?? "");
      if (!pkgId) continue;
      const list = stopsByPkg.get(pkgId) ?? [];
      list.push({
        id: String(s.id),
        stop_sequence: Number(s.stop_sequence ?? list.length + 1),
        suggested_halt_hours: Number(s.suggested_halt_hours ?? 1),
        is_optional: Boolean(s.is_optional),
        destination: destMap.get(String(s.destination_id ?? "")),
      });
      stopsByPkg.set(pkgId, list);
    }

    const fareComponents: CabPkgFareComponent[] = (
      (compRes.data ?? []) as Record<string, unknown>[]
    ).map((c) => ({
      component_key: String(c.component_key ?? ""),
      component_name: String(c.component_name ?? ""),
      charge_type: (String(c.charge_type ?? "fixed") as CabPkgFareComponent["charge_type"]),
      amount: Number(c.amount ?? 0),
      vehicle_category: String(c.vehicle_category ?? "all"),
      is_enabled: Boolean(c.is_enabled),
    }));

    const packages: CabPkgItem[] = (pkgRes.data as Record<string, unknown>[]).map((p) => {
      const id = String(p.id);
      const stops = (stopsByPkg.get(id) ?? []).sort(
        (a, b) => a.stop_sequence - b.stop_sequence,
      );
      const startLat = Number(p.starting_lat ?? 12.9716);
      const startLng = Number(p.starting_lng ?? 77.5946);
      const rawCat = String(p.category ?? "nearby_100km");
      const category: CabPkgCategory =
        rawCat === "popular_outstation" || rawCat === "multi_destination"
          ? rawCat
          : "nearby_100km";

      const name = String(p.name ?? "Cab Package");
      const rawRemote =
        normalizeRemoteImage(p.image_url) ??
        stops.find((s) => s.destination?.image_url)?.destination?.image_url ??
        null;
      const stopHint = stops.map((s) => `${s.destination?.name ?? ""} ${s.destination?.city ?? ""}`).join(" ");

      return {
        id,
        name,
        slug: String(p.slug ?? id),
        starting_location: String(p.starting_location ?? "Bengaluru"),
        starting_lat: startLat,
        starting_lng: startLng,
        category,
        description: String(p.description ?? "Curated sightseeing circuit from Bengaluru."),
        duration_days: Number(p.duration_days ?? 1),
        duration_nights: Number(p.duration_nights ?? 0),
        duration_label: String(p.duration_label ?? "1 Day"),
        image_url: rawRemote,
        imageSource: resolveCabPackagePhoto(p.image_url, `${name} ${stopHint}`),
        is_featured: Boolean(p.is_featured),
        stops,
        estimatedKm: estimateCircuitKm(startLat, startLng, stops),
        source: "supabase",
      };
    });

    return { packages, fareComponents, fromSupabase: true };
  } catch {
    return { packages: [], fareComponents: [], fromSupabase: false };
  }
}
