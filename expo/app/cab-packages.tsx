import { useCallback, useMemo, useState } from "react";
import { FlatList, RefreshControl, ScrollView, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BrandText,
  Chip,
  EmptyState,
  ScalePressable,
  Skeleton,
} from "@/components/xplorwing/Components";
import { SplitCoverCard } from "@/components/xplorwing/SplitCoverCard";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import {
  CAB_PKG_CATEGORY_LABEL,
  estimateCabPkgFare,
  type CabPkgCategory,
  type CabPkgItem,
} from "@/lib/cabPackageFare";
import { useReadOnlyCabPackages } from "@/lib/hooks/useCatalog";
import { fonts, radius, space, useThemeColors } from "@/lib/theme";
import { photos } from "@/mock/xplorwing";

type FilterOption = "all" | CabPkgCategory;

const filterChips: { key: FilterOption; label: string }[] = [
  { key: "all", label: "All" },
  { key: "nearby_100km", label: "Nearby ≤100 km" },
  { key: "popular_outstation", label: "Outstation" },
  { key: "multi_destination", label: "Multi-Destination" },
];

const quickPills = ["Nandi Hills", "Mysuru", "Coorg", "Ooty", "Wayanad", "Lepakshi"];

export default function CabPackagesScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const { cabPackages, fareComponents, isLoading, isRefetching, refetch, isLive } =
    useReadOnlyCabPackages();

  const [category, setCategory] = useState<FilterOption>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cabPackages.filter((pkg) => {
      const matchesCat = category === "all" || pkg.category === category;
      const matchesQuery =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q) ||
        pkg.stops.some((s) => s.destination?.name.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [cabPackages, category, query]);

  const onRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const renderItem = useCallback(
    ({ item }: { item: CabPkgItem }) => {
      const fare = estimateCabPkgFare(item, "Sedan", fareComponents);
      return (
        <SplitCoverCard
          stops={item.stops}
          fallbackSource={item.imageSource}
          eyebrow={`${CAB_PKG_CATEGORY_LABEL[item.category]} · ${item.stops.length} stops`}
          title={item.name}
          subtitle={`${item.duration_label} · ~${item.estimatedKm} km`}
          price={`from ₹${fare.total.toLocaleString("en-IN")}`}
          height={216}
          maxStrips={5}
          onPress={() =>
            router.push({ pathname: "/cab-package", params: { id: item.id } })
          }
        />
      );
    },
    [fareComponents],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Curated Cab Packages"
        subtitle={isLive ? "Live catalog · read-only" : "Bengaluru sightseeing circuits"}
      />

      <View style={{ gap: 10, paddingHorizontal: space.margin, paddingBottom: 12 }}>
        {/* Search Input */}
        <View
          style={{
            height: 46,
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            borderRadius: radius.pill,
            paddingHorizontal: 14,
            backgroundColor: colors.card,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <AppIcon name="magnifyingglass" size={18} color={colors.mutedForeground} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search Nandi Hills, Coorg, Mysuru..."
            placeholderTextColor={colors.mutedForeground}
            style={{
              flex: 1,
              color: colors.foreground,
              fontFamily: fonts.body,
              fontSize: 14,
              paddingVertical: 8,
            }}
          />
          {query ? (
            <ScalePressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setQuery("")}
            >
              <AppIcon name="xmark.circle" size={18} color={colors.mutedForeground} />
            </ScalePressable>
          ) : null}
        </View>

        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {filterChips.map((chip) => (
            <Chip
              key={chip.key}
              label={chip.label}
              selected={category === chip.key}
              onPress={() => setCategory(chip.key)}
            />
          ))}
        </ScrollView>

        {/* Quick Destination Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {quickPills.map((pill) => {
            const active = query.toLowerCase() === pill.toLowerCase();
            return (
              <ScalePressable
                key={pill}
                accessibilityRole="button"
                onPress={() => setQuery(active ? "" : pill)}
                innerStyle={{
                  borderRadius: radius.pill,
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                  backgroundColor: active ? colors.softAccent : colors.muted,
                  borderWidth: 1,
                  borderColor: active ? colors.primary : colors.border,
                }}
              >
                <BrandText
                  variant="nav"
                  style={{
                    color: active ? colors.primary : colors.mutedForeground,
                    fontFamily: active ? fonts.bold : fonts.medium,
                  }}
                >
                  {pill}
                </BrandText>
              </ScalePressable>
            );
          })}
        </ScrollView>
      </View>

      {isLoading || isRefetching ? (
        <View style={{ paddingHorizontal: space.margin, gap: 14 }}>
          <Skeleton height={216} />
          <Skeleton height={216} />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
          contentContainerStyle={{
            paddingHorizontal: space.margin,
            paddingTop: 4,
            paddingBottom: insets.bottom + 40,
            gap: 16,
          }}
          ListHeaderComponent={
            <BrandText variant="caption" tone="muted">
              {filtered.length} {isLive ? "live" : "sample"} cab{" "}
              {filtered.length === 1 ? "circuit" : "circuits"} · Sedan estimate
            </BrandText>
          }
          ListEmptyComponent={
            <EmptyState
              icon="car"
              title="No cab packages found"
              message="Try clearing the filter or searching another destination around Bengaluru."
              actionLabel="Reset filters"
              onAction={() => {
                setCategory("all");
                setQuery("");
              }}
            />
          }
        />
      )}
    </View>
  );
}
