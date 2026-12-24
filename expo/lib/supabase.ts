import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * True only when both public Supabase environment variables are present.
 * When false, `lib/api/*` automatically falls back to local mock data.
 */
export const isSupabaseConfigured =
  supabaseUrl.length > 0 &&
  supabaseAnonKey.length > 0 &&
  !supabaseUrl.includes("your-project-id") &&
  !supabaseAnonKey.includes("your-public-anon-key");

export class ReadOnlySupabaseError extends Error {
  constructor(operation: string, table: string) {
    super(
      `Read-only Supabase client blocked "${operation}" on "${table}". Write operations are disabled in this prototype.`,
    );
    this.name = "ReadOnlySupabaseError";
  }
}

let rawClient: SupabaseClient | null = null;

function getRawClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!rawClient) {
    rawClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }
  return rawClient;
}

/**
 * Strictly READ-ONLY table accessor for Xplorwing mobile.
 *
 * Only `.select()` is exposed. Calling `insert`, `update`, `upsert`, or `delete`
 * throws a `ReadOnlySupabaseError` at runtime and is disallowed by TypeScript.
 */
export function readOnlyFrom(table: string) {
  const client = getRawClient();
  if (!client) {
    throw new Error(
      "Supabase is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in expo/.env.",
    );
  }

  return {
    select: <Columns extends string = "*">(
      columns?: Columns,
      options?: { count?: "exact" | "planned" | "estimated"; head?: boolean },
    ) => client.from(table).select(columns ?? "*", options),

    insert: () => {
      throw new ReadOnlySupabaseError("insert", table);
    },
    update: () => {
      throw new ReadOnlySupabaseError("update", table);
    },
    upsert: () => {
      throw new ReadOnlySupabaseError("upsert", table);
    },
    delete: () => {
      throw new ReadOnlySupabaseError("delete", table);
    },
  };
}

/**
 * Read-only health check helper (optional).
 */
export function getSupabaseMode(): "live-readonly" | "mock" {
  return isSupabaseConfigured ? "live-readonly" : "mock";
}
