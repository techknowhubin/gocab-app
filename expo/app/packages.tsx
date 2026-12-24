import { useCallback, useMemo, useState } from "react";
import { FlatList, RefreshControl, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  BrandText,
  Chip,
  EmptyState,
  PhotoCard,
  Skeleton,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { space, useThemeColors } from "@/lib/theme";
import { useReadOnlyPackages } from "@/lib/hooks/useCatalog";
import {
  packageCategories,
  type GetawayPackage,
  type PackageCategory,
} from "@/mock/xplorwing";

export default function PackagesScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [category, setCategory] = useState<PackageCategory>("All");
  const { packages, isLoading, isRefetching, refetch, isLive } = useReadOnlyPackages();

  const items = useMemo(() => {
    if (category === "All") return packages;
    return packages.filter((item) => item.category === category);
  }, [category, packages]);

  const onRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const renderItem = useCallback(
    ({ item }: { item: GetawayPackage }) => (
      <PhotoCard
        source={item.photo}
        eyebrow={`${item.eyebrow} · ${item.duration}`}
        title={item.title}
        subtitle={item.place}
        price={`${item.amount} · sample`}
        height={224}
        onPress={() => router.push({ pathname: "/package", params: { id: item.id } })}
      />
    ),
    [],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Packages & Experiences"
        subtitle={isLive ? "Live catalog · read-only" : "Curated trips from Bengaluru"}
      />

      <View style={{ paddingHorizontal: space.margin, paddingBottom: 12 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {packageCategories.map((item) => (
            <Chip
              key={item}
              label={item}
              selected={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </ScrollView>
      </View>

      {isLoading || isRefetching ? (
        <View style={{ paddingHorizontal: space.margin, gap: 14 }}>
          <Skeleton height={224} />
          <Skeleton height={224} />
        </View>
      ) : (
        <FlatList
          data={items}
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
              {items.length} {isLive ? "live" : "sample"} {items.length === 1 ? "package" : "packages"}
            </BrandText>
          }
          ListEmptyComponent={
            <EmptyState
              icon="briefcase"
              title="No packages in this category"
              message="Try another filter to view all sample getaways."
              actionLabel="Show all"
              onAction={() => setCategory("All")}
            />
          }
        />
      )}
    </View>
  );
}
