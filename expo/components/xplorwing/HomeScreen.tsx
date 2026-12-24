import { useState } from "react";
import { ScrollView, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { interpolate, Extrapolation, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from "react-native-reanimated";

import { useEntrance } from "@/lib/motion";
import { fonts, metrics, space, useAppColorScheme, useDepthStyles, useThemeColors } from "@/lib/theme";
import { categories, getaways, photos, quickRides } from "@/mock/xplorwing";

import { AppIcon, AppSheet, BrandText, FilterChip, HeroPhotoCard, IconButton, Photo, SampleTag, ScalePressable, SectionHeading } from "./Primitives";
import { MainScreenFrame } from "./BottomDock";

type FilterName = "Service" | "Dates" | "People" | "Notifications";

const filterOptions: Record<Exclude<FilterName, "Notifications">, string[]> = {
  Service: ["Any service", "Cab", "Package", "Stay", "Rental"],
  Dates: ["This weekend", "Next weekend", "Pick dates"],
  People: ["1 person", "2 people", "3 people", "4+ people"],
};

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const dark = useAppColorScheme() === "dark";
  const entrance = useEntrance("xplorwing-explore");
  const [destination, setDestination] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Cabs");
  const [service, setService] = useState("Any service");
  const [dates, setDates] = useState("Dates");
  const [people, setPeople] = useState("2 people");
  const [openFilter, setOpenFilter] = useState<FilterName | null>(null);
  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({ onScroll: (event) => { scrollY.value = event.contentOffset.y; } });
  const compactSearchStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [72, 132], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateY: interpolate(scrollY.value, [72, 132], [-10, 0], Extrapolation.CLAMP) }],
  }));

  const submitSearch = () => router.push({ pathname: "/stays", params: destination.trim() ? { q: destination.trim() } : {} });
  const pickedValues = openFilter === "Service"
    ? service
    : openFilter === "Dates"
      ? dates
      : openFilter === "People"
        ? people
        : "";

  const chooseFilter = (value: string) => {
    if (openFilter === "Service") setService(value === "Any service" ? "Service" : value);
    if (openFilter === "Dates") setDates(value === "Pick dates" ? "Pick dates" : value);
    if (openFilter === "People") setPeople(value);
    setOpenFilter(null);
  };

  return (
    <MainScreenFrame active="explore">
      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + space.stack, paddingHorizontal: space.margin, paddingBottom: insets.bottom + metrics.dockHeight + space.hero }}
      >
        <Animated.View entering={entrance(0)} className="mb-group flex-row items-center justify-between gap-inset" style={{ minHeight: metrics.headerHeight }}>
          <Photo uri={dark ? photos.logoDark : photos.logoLight} contentFit="contain" accessibilityLabel="Xplorwing" className="h-12 w-44" />
          <IconButton name="bell" label="Notifications" onPress={() => setOpenFilter("Notifications")} />
        </Animated.View>

        <Animated.View entering={entrance(1)} className="mb-group">
          <View className="mb-inset flex-row items-end justify-between gap-stack">
            <View className="flex-1 gap-stack">
              <BrandText variant="eyebrow" tone="muted" className="uppercase tracking-widest">BENGALURU, YOURS TO EXPLORE</BrandText>
              <BrandText variant="title">Where to next?</BrandText>
            </View>
            <SampleTag>Sample fares</SampleTag>
          </View>
          <View className="rounded-hero bg-card p-inset" style={depthStyles.card}>
            <View className="mb-inset min-h-[56px] flex-row items-center gap-stack rounded-control bg-muted px-inset">
              <AppIcon name="mappin" color={colors.mutedForeground} />
              <TextInput
                accessibilityLabel="Where to next?"
                placeholder="Choose a place or service"
                placeholderTextColor={colors.mutedForeground}
                value={destination}
                onChangeText={setDestination}
                onSubmitEditing={submitSearch}
                returnKeyType="search"
                className="min-h-[52px] flex-1 text-foreground"
                style={{ color: colors.foreground, fontFamily: fonts.body, fontSize: 16 }}
              />
              <ScalePressable
                accessibilityRole="button"
                accessibilityLabel="Search stays and rentals"
                onPress={submitSearch}
                className="min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-accent active:bg-accent"
                innerClassName="min-h-[48px] min-w-[48px] items-center justify-center rounded-full"
                innerStyle={{ backgroundColor: colors.accent }}
              >
                <AppIcon name="magnifyingglass" color={colors.accentForeground} size={metrics.iconMedium} />
              </ScalePressable>
            </View>
            <View className="flex-row flex-wrap gap-stack">
              <FilterChip label="Service" value={service} onPress={() => setOpenFilter("Service")} selected={service !== "Any service"} />
              <FilterChip label="Dates" value={dates} onPress={() => setOpenFilter("Dates")} selected={dates !== "Dates"} />
              <FilterChip label="People" value={people} onPress={() => setOpenFilter("People")} selected={people !== "2 people"} />
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={entrance(2)} className="mb-pause">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.inset, paddingRight: space.margin }}>
            {categories.map((category) => {
              const selected = selectedCategory === category.label;
              return (
                <ScalePressable
                  key={category.label}
                  accessibilityRole="button"
                  accessibilityLabel={category.label}
                  onPress={() => {
                    setSelectedCategory(category.label);
                    router.push(category.target === "cab" ? "/cab" : category.target === "stays" ? "/stays" : "/package");
                  }}
                  className="min-h-[88px] min-w-[60px] items-center justify-center gap-stack active:opacity-80"
                  innerClassName="items-center gap-stack"
                >
                  <View className="h-14 w-14 items-center justify-center rounded-full bg-card" style={{ borderWidth: selected ? 2 : 1, borderColor: selected ? colors.primary : colors.border, ...depthStyles.card }}>
                    <AppIcon name={category.icon} color={selected ? colors.primary : colors.mutedForeground} size={metrics.iconLarge} />
                  </View>
                  <BrandText variant="caption" tone={selected ? "primary" : "muted"}>{category.label}</BrandText>
                </ScalePressable>
              );
            })}
          </ScrollView>
        </Animated.View>

        <Animated.View entering={entrance(3)} className="mb-pause">
          <View className="mb-inset flex-row items-center justify-between">
            <BrandText variant="section" className="flex-1">A Bengaluru morning is calling</BrandText>
            <ScalePressable accessibilityRole="button" onPress={() => router.push("/stays")} className="min-h-[44px] min-w-[44px] items-center justify-end active:opacity-70" innerClassName="min-h-[44px] flex-row items-center gap-inline">
              <BrandText variant="caption" tone="primary" style={{ fontFamily: fonts.semibold }}>See all</BrandText>
              <AppIcon name="chevron.right" size={metrics.iconSmall} color={colors.primary} />
            </ScalePressable>
          </View>
          <View className="flex-row gap-item">
            <View className="flex-1">
              <HeroPhotoCard
                uri={getaways[0].photo}
                eyebrow="WEEKEND ESCAPE"
                title="Weekend escapes"
                subtitle="Nandi Hills · 60 km"
                price="From ₹2,499 · sample"
                onPress={() => router.push("/package")}
                height={metrics.heroCardHeight}
              />
            </View>
            <View className="gap-item" style={{ width: "39%" }}>
              <ScalePressable accessibilityRole="button" onPress={() => router.push("/package")} className="min-h-[104px] overflow-hidden rounded-card active:bg-accent" innerClassName="min-h-[104px] flex-1 justify-between rounded-card p-inset" innerStyle={{ backgroundColor: colors.accent }}>
                <BrandText variant="eyebrow" tone="primary" className="uppercase tracking-widest">MAKE IT YOURS</BrandText>
                <View className="flex-row items-end justify-between gap-stack">
                  <BrandText variant="body" tone="primary" className="flex-1" style={{ fontFamily: fonts.semibold }}>Build your own trip</BrandText>
                  <AppIcon name="arrow.up.right" color={colors.accentForeground} size={metrics.iconSmall} />
                </View>
              </ScalePressable>
              <MiniPhotoCard uri={photos.dzire} title="Airport cabs" detail="From ₹999 · sample" onPress={() => router.push("/cab")} />
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={entrance(4)} className="mb-pause">
          <SectionHeading title="Quick rides" action="See all" onPress={() => router.push("/cab")} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.item, paddingRight: space.margin }}>
            {quickRides.map((ride) => (
              <ScalePressable key={ride.id} accessibilityRole="button" onPress={() => router.push("/cab")} className="min-h-[112px] rounded-card active:bg-secondary" innerClassName="min-h-[112px] justify-between rounded-card p-inset" innerStyle={{ width: 156, backgroundColor: colors.card, ...depthStyles.card }}>
                <View className="flex-row items-center justify-between">
                  <View className="h-10 w-10 items-center justify-center rounded-full bg-muted"><AppIcon name={ride.icon} color={colors.primary} /></View>
                  <AppIcon name="arrow.up.right" size={metrics.iconSmall} color={colors.mutedForeground} />
                </View>
                <View className="gap-inline">
                  <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>{ride.label}</BrandText>
                  <BrandText variant="caption" tone="muted">{ride.price} · sample</BrandText>
                </View>
              </ScalePressable>
            ))}
          </ScrollView>
        </Animated.View>

        <Animated.View entering={entrance(5)}>
          <SectionHeading title="Popular packages" action="See all" onPress={() => router.push("/package")} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.item, paddingRight: space.margin }}>
            {getaways.map((trip) => (
              <View key={trip.id} style={{ width: 250 }}>
                <HeroPhotoCard uri={trip.photo} eyebrow="XPLORWING GETAWAY" title={trip.title} subtitle={trip.place} price={`${trip.amount} · sample`} onPress={() => router.push("/package")} height={metrics.smallPhotoHeight * 1.65} />
              </View>
            ))}
            <ScalePressable accessibilityRole="button" onPress={() => router.push("/stays")} className="min-h-[168px] w-40 rounded-card bg-muted active:bg-secondary" innerClassName="flex-1 items-center justify-center gap-stack rounded-card p-inset">
              <AppIcon name="arrow.right" color={colors.primary} />
              <BrandText variant="caption" tone="primary">More close to home</BrandText>
            </ScalePressable>
          </ScrollView>
        </Animated.View>
      </Animated.ScrollView>

      <Animated.View pointerEvents="box-none" className="absolute left-margin right-margin top-0 z-10" style={[{ paddingTop: insets.top + space.stack }, compactSearchStyle]}>
        <ScalePressable accessibilityRole="button" accessibilityLabel="Search trips" onPress={submitSearch} className="min-h-[52px] rounded-full border border-border active:bg-secondary" innerClassName="min-h-[52px] flex-row items-center gap-stack rounded-full px-inset" innerStyle={{ backgroundColor: colors.dockSurface, ...depthStyles.floating }}>
          <AppIcon name="magnifyingglass" color={colors.primary} size={metrics.iconMedium} />
          <BrandText variant="caption" className="flex-1" tone="muted">{destination || "Search places, rides and stays"}</BrandText>
          <AppIcon name="chevron.right" color={colors.mutedForeground} size={metrics.iconSmall} />
        </ScalePressable>
      </Animated.View>

      <AppSheet
        visible={openFilter === "Notifications"}
        title="Trip updates"
        caption="Your next trip is ready when you are. There are no new sample updates."
        onClose={() => setOpenFilter(null)}
      >
        <View className="rounded-card bg-card p-inset">
          <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>Nothing new just yet</BrandText>
          <BrandText variant="caption" tone="muted" className="mt-stack">When a booking changes, its update will show up here.</BrandText>
        </View>
      </AppSheet>
      {openFilter && openFilter !== "Notifications" ? (
        <AppSheet
          visible
          title={`Choose ${openFilter.toLowerCase()}`}
          caption={openFilter === "Dates" ? "Sample travel timing" : undefined}
          onClose={() => setOpenFilter(null)}
        >
          <View className="gap-stack">
            {filterOptions[openFilter].map((option) => (
              <ScalePressable key={option} accessibilityRole="button" accessibilityState={{ selected: pickedValues === option }} onPress={() => chooseFilter(option)} className="min-h-[52px] rounded-control active:bg-secondary" innerClassName="min-h-[52px] flex-row items-center justify-between rounded-control px-inset" innerStyle={{ backgroundColor: colors.card }}>
                <BrandText variant="body" style={{ fontFamily: pickedValues === option ? fonts.semibold : fonts.body }}>{option}</BrandText>
                {pickedValues === option ? <AppIcon name="checkmark" color={colors.primary} /> : null}
              </ScalePressable>
            ))}
          </View>
        </AppSheet>
      ) : null}
    </MainScreenFrame>
  );
}

function MiniPhotoCard({ uri, title, detail, onPress }: { uri: string; title: string; detail: string; onPress: () => void }) {
  const colors = useThemeColors();
  return (
    <ScalePressable accessibilityRole="button" accessibilityLabel={`${title}, ${detail}`} onPress={onPress} className="min-h-[104px] overflow-hidden rounded-card active:opacity-90" innerClassName="min-h-[104px] flex-1 justify-end overflow-hidden rounded-card p-inset">
      <Photo uri={uri} accessibilityLabel={title} className="absolute inset-0 h-full w-full" />
      <View className="absolute inset-0" style={{ backgroundColor: colors.heroScrim, opacity: 0.82 }} />
      <BrandText variant="eyebrow" tone="inverseMuted" className="mb-inline uppercase tracking-widest">AIRPORT</BrandText>
      <BrandText variant="body" tone="inverse" style={{ fontFamily: fonts.semibold }}>{title}</BrandText>
      <BrandText variant="caption" tone="inverseMuted">{detail}</BrandText>
    </ScalePressable>
  );
}