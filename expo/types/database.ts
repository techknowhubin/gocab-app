// Standalone read-only domain types aligned with the Xplorwing web app tables.
// Kept decoupled from web-only `@/integrations/supabase/types`.

export type ListingType = "stay" | "hotel" | "resort" | "car" | "bike" | "experience";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "driver_assigned"
  | "arriving"
  | "started"
  | "completed"
  | "cancelled";

export type AppRoleName = "traveler" | "host" | "partner" | "organizer" | "admin";

export interface BaseListingRow {
  id: string;
  title?: string | null;
  name?: string | null;
  location?: string | null;
  description?: string | null;
  rating?: number | null;
  image_url?: string | null;
  images?: string[] | null;
  availability_status?: boolean | null;
  marketplace_visible?: boolean | null;
  featured?: boolean | null;
  created_at?: string | null;
}

export interface StayRow extends BaseListingRow {
  price_per_night?: number | null;
}

export interface VehicleRow extends BaseListingRow {
  price_per_day?: number | null;
}

export interface BlogPostRow {
  id: string;
  title: string;
  excerpt?: string | null;
  featured_image?: string | null;
  published_at?: string | null;
  slug: string;
  tags?: string[] | null;
}
