import { useQuery } from "@tanstack/react-query";

import {
  fetchReadOnlyCabPackages,
  fetchReadOnlyListings,
  fetchReadOnlyPackages,
  type CabPackageCatalogResult,
  type CatalogListing,
  type CatalogPackage,
} from "@/lib/api/catalog";
import { getSupabaseMode } from "@/lib/supabase";

export function useReadOnlyListings() {
  const mode = getSupabaseMode();

  const query = useQuery<CatalogListing[]>({
    queryKey: ["catalog", "listings", mode],
    queryFn: fetchReadOnlyListings,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const isLive =
    mode === "live-readonly" &&
    (query.data?.some((item) => item.source === "supabase") ?? false);

  return {
    ...query,
    listings: query.data ?? [],
    mode,
    isLive,
  };
}

export function useReadOnlyPackages() {
  const mode = getSupabaseMode();

  const query = useQuery<CatalogPackage[]>({
    queryKey: ["catalog", "packages", mode],
    queryFn: fetchReadOnlyPackages,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const isLive =
    mode === "live-readonly" &&
    (query.data?.some((item) => item.source === "supabase") ?? false);

  return {
    ...query,
    packages: query.data ?? [],
    mode,
    isLive,
  };
}

export function useReadOnlyCabPackages() {
  const mode = getSupabaseMode();

  const query = useQuery<CabPackageCatalogResult>({
    queryKey: ["catalog", "cab-packages", mode],
    queryFn: fetchReadOnlyCabPackages,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  return {
    ...query,
    cabPackages: query.data?.packages ?? [],
    fareComponents: query.data?.fareComponents ?? [],
    isLive: mode === "live-readonly" && (query.data?.fromSupabase ?? false),
  };
}
