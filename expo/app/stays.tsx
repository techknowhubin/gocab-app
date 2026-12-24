import { useCallback, useMemo, useState } from "react";
import { FlatList, RefreshControl, ScrollView, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Chip,
  EmptyState,
  ListingCard,
  ScalePressable,
  Skeleton,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, metrics, radius, space, useThemeColors } from "@/lib/theme";
import { useReadOnlyListings } from "@/lib/hooks/useCatalog";
import {
  stayFilters,
  type StayFilter,
  type StayRentalItem,
} from "@/mock/xplorwing";

type SortMode = "featured" | "price_asc" | "price_desc" | "rating";

const sortOptions: { key: SortMode; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price_asc", label: "Price: Low to High" },
  { key: "price_desc", label: "Price: High to Low" },
  { key: "rating", label: "Top Rated" },
];

export default function StaysScreen() {
  const params = useLocalSearchParams<{ q?: string; filter?: string }>();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();

  const initialFilter: StayFilter =
    params.filter === "Homestay" ||
    params.filter === "Self-drive" ||
    params.filter === "Bike"
      ? params.filter
      : "All";

  const [filter, setFilter] = useState<StayFilter>(initialFilter);
  const [query, setQuery] = useState(params.q ?? "");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const { listings, isLoading, isRefetching, refetch, isLive } = useReadOnlyListings();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = listings.filter((item) => {
      const matchesFilter = filter === "All" || item.type === filter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });

    if (sortMode === "price_asc") {
      return [...list].sort((a, b) => a.numericPrice - b.numericPrice);
    }
    if (sortMode === "price_desc") {
      return [...list].sort((a, b) => b.numericPrice - a.numericPrice);
    }
    if (sortMode === "rating") {
      return [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    return list;
  }, [filter, listings, query, sortMode]);

  const onRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const renderItem = useCallback(
    ({ item }: { item: StayRentalItem }) => (
      <ListingCard
        item={item}
        onPress={() => router.push({ pathname: "/listing", params: { id: item.id } })}
      />
    ),
    [],
  );

  const activeSortLabel =
    sortOptions.find((o) => o.key === sortMode)?.label ?? "Featured";

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Stays & Rentals"
        subtitle={isLive ? "Live catalog · read-only" : "Homestays, cars & bikes · sample"}
        rightIcon="slider.horizontal.3"
        rightLabel="Sort and filter"
        onRightPress={() => setFilterSheetOpen(true)}
      />

      <View style={{ gap: 12, paddingHorizontal: space.margin, paddingBottom: 12 }}>
        <View
          style={{
            minHeight: 48,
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
            placeholder="Search stays, locations, cars or bikes"
            placeholderTextColor={colors.mutedForeground}
            style={{
              flex: 1,
              color: colors.foreground,
              fontFamily: fonts.body,
              fontSize: 15,
              paddingVertical: 10,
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

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {stayFilters.map((option) => (
            <Chip
              key={option}
              label={option}
              selected={filter === option}
              onPress={() => setFilter(option)}
            />
          ))}
        </ScrollView>
      </View>

      {isLoading || isRefetching ? (
        <View style={{ gap: 12, paddingHorizontal: space.margin, paddingTop: 4 }}>
          <Skeleton height={metrics.listingPhotoHeight + 70} />
          <Skeleton height={metrics.listingPhotoHeight + 70} />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: space.margin,
            paddingTop: 4,
            paddingBottom: insets.bottom + 40,
            gap: 16,
          }}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
          ListHeaderComponent={
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <BrandText variant="caption" tone="muted">
                {filtered.length} sample {filtered.length === 1 ? "listing" : "listings"}
              </BrandText>
              <ScalePressable
                accessibilityRole="button"
                onPress={() => setFilterSheetOpen(true)}
                innerStyle={{ flexDirection: "row", alignItems: "center", gap: 4 }}
              >
                <BrandText variant="caption" tone="primary" style={{ fontFamily: fonts.semibold }}>
                  {activeSortLabel}
                </BrandText>
                <AppIcon name="chevron.down" size={14} color={colors.primary} />
              </ScalePressable>
            </View>
          }
          ListEmptyComponent={
            <EmptyState
              icon="magnifyingglass"
              title="No matches found"
              message="Try clearing your search or switching to another category."
              actionLabel="Show all"
              onAction={() => {
                setFilter("All");
                setQuery("");
                setSortMode("featured");
              }}
            />
          }
        />
      )}

      <BottomSheet
        visible={filterSheetOpen}
        title="Sort & filter"
        caption="Organize sample stays and rentals."
        onClose={() => setFilterSheetOpen(false)}
      >
        <View style={{ gap: 16 }}>
          <View style={{ gap: 8 }}>
            <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
              Category
            </BrandText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {stayFilters.map((option) => (
                <Chip
                  key={option}
                  label={option}
                  selected={filter === option}
                  onPress={() => setFilter(option)}
                />
              ))}
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
              Sort by
            </BrandText>
            {sortOptions.map((opt) => {
              const selected = sortMode === opt.key;
              return (
                <ScalePressable
                  key={opt.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setSortMode(opt.key)}
                  innerStyle={{
                    minHeight: 48,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderRadius: radius.control,
                    paddingHorizontal: 14,
                    backgroundColor: colors.card,
                    borderWidth: 1,
                    borderColor: selected ? colors.primary : colors.border,
                  }}
                >
                  <BrandText
                    variant="body"
                    style={{ fontFamily: selected ? fonts.bold : fonts.body }}
                  >
                    {opt.label}
                  </BrandText>
                  {selected ? (
                    <AppIcon name="checkmark" size={18} color={colors.primary} />
                  ) : null}
                </ScalePressable>
              );
            })}
          </View>

          <Button onPress={() => setFilterSheetOpen(false)}>Apply</Button>
        </View>
      </BottomSheet>
    </View>
  );
}
