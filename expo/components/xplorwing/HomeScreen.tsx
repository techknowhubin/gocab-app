import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, TextInput, View } from "react-native";
import { router } from "expo-router";
import { colorScheme } from "nativewind";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

import { useEntrance } from "@/lib/motion";
import {
  durations,
  fonts,
  metrics,
  radius,
  space,
  useAppColorScheme,
  useDepthStyles,
  useThemeColors,
} from "@/lib/theme";
import { CAB_PKG_CATEGORY_LABEL, estimateCabPkgFare } from "@/lib/cabPackageFare";
import { useReadOnlyCabPackages, useReadOnlyPackages } from "@/lib/hooks/useCatalog";
import {
  CAB_ROUTE_STATES,
  STATE_CAB_ROUTES,
  estimateOneWaySedanFare,
  type CabRouteStateKey,
} from "@/lib/stateCabRoutes";
import { categories, getaways, photos, popularDestinations, profileData, quickRides } from "@/mock/xplorwing";

import { MainScreenFrame } from "./BottomDock";
import { SplitCoverCard } from "./SplitCoverCard";
import {
  AppIcon,
  BentoGrid,
  BottomSheet,
  BrandText,
  CategoryCircle,
  FilterChip,
  PhotoCard,
  ScalePressable,
  SectionHeader,
  Skeleton,
} from "./Components";
import { IconButton } from "./Primitives";

type FilterName = "Service" | "Dates" | "People" | "Notifications" | "City";

const filterOptions: Record<"Service" | "Dates" | "People" | "City", string[]> = {
  Service: ["Any service", "Cab", "Package", "Stay", "Rental"],
  Dates: ["This weekend", "Next weekend", "Pick dates"],
  People: ["1 person", "2 people", "3 people", "4+ people"],
  City: ["Bengaluru", "Mysuru", "Coorg", "Chikkaballapur"],
};

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const dark = useAppColorScheme() === "dark";
  const entrance = useEntrance("xplorwing-explore");

  const [destination, setDestination] = useState("");
  const [city, setCity] = useState("Bengaluru");
  const [selectedCategory, setSelectedCategory] = useState("Cabs");
  const [service, setService] = useState("Service");
  const [dates, setDates] = useState("Dates");
  const [people, setPeople] = useState("People");
  const [openFilter, setOpenFilter] = useState<FilterName | null>(null);
  const [selectedState, setSelectedState] = useState<CabRouteStateKey>("karnataka");
  const [refreshing, setRefreshing] = useState(false);
  const { packages: livePackages } = useReadOnlyPackages();
  const { cabPackages, fareComponents } = useReadOnlyCabPackages();
  const displayPackages = livePackages.length > 0 ? livePackages : getaways;

  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const compactSearchStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [92, 152], [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: interpolate(scrollY.value, [92, 152], [-14, 0], Extrapolation.CLAMP) },
    ],
  }));

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  }, []);

  const submitSearch = () => {
    router.push({
      pathname: "/stays",
      params: destination.trim() ? { q: destination.trim() } : {},
    });
  };

  const pickedValue =
    openFilter === "Service"
      ? service
      : openFilter === "Dates"
        ? dates
        : openFilter === "People"
          ? people
          : openFilter === "City"
            ? city
            : "";

  const chooseFilter = (value: string) => {
    if (openFilter === "Service") setService(value === "Any service" ? "Service" : value);
    if (openFilter === "Dates") setDates(value === "Pick dates" ? "Pick dates" : value);
    if (openFilter === "People") setPeople(value);
    if (openFilter === "City") setCity(value);
    setOpenFilter(null);
  };

  return (
    <MainScreenFrame active="explore">
      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={{
          paddingTop: insets.top + space.stack,
          paddingHorizontal: space.margin,
          paddingBottom: insets.bottom + metrics.dockHeight + space.hero,
        }}
      >
        {/* Top Header — matches web app Header.tsx identity */}
        <Animated.View
          entering={entrance(0)}
          style={{
            minHeight: metrics.headerHeight,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: space.inset,
            zIndex: 20,
          }}
        >
          <Image
            source={dark ? photos.logoDark : photos.logoLight}
            contentFit="contain"
            cachePolicy="memory-disk"
            accessibilityLabel="Xplorwing"
            style={{ width: 114, height: 30 }}
          />

          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            {/* Minimal Wallet Balance Pill */}
            <ScalePressable
              accessibilityRole="button"
              accessibilityLabel={`Wing Credits ₹${profileData.wingCredits}`}
              onPress={() => router.push("/wallet")}
              innerStyle={{
                height: 36,
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
                backgroundColor: colors.card,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: radius.pill,
                paddingHorizontal: 10,
              }}
            >
              <View
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: radius.pill,
                  backgroundColor: colors.gold,
                }}
              />
              <BrandText
                variant="caption"
                style={{
                  color: colors.foreground,
                  fontFamily: fonts.bold,
                  fontSize: 12,
                  lineHeight: 15,
                }}
              >
                ₹{profileData.wingCredits}
              </BrandText>
            </ScalePressable>

            <IconButton
              key="theme-toggle"
              name={dark ? "sun.max" : "moon"}
              label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onPress={() => {
                colorScheme.set(dark ? "light" : "dark");
              }}
            />

            <IconButton
              key="notifications-bell"
              name="bell"
              label="Notifications"
              badge
              onPress={() => {
                setOpenFilter("Notifications");
              }}
            />
          </View>
        </Animated.View>

        {/* City Selector + Hero Headline */}
        <Animated.View entering={entrance(1)} style={{ marginBottom: space.group }}>
          <ScalePressable
            accessibilityRole="button"
            accessibilityLabel={`Selected city ${city}`}
            onPress={() => setOpenFilter("City")}
            style={{ alignSelf: "flex-start", marginBottom: 8 }}
            innerStyle={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              backgroundColor: colors.secondary,
              borderRadius: radius.pill,
              paddingHorizontal: 10,
              paddingVertical: 5,
            }}
          >
            <AppIcon name="mappin" size={14} color={colors.primary} />
            <BrandText
              variant="eyebrow"
              style={{
                color: colors.primary,
                fontFamily: fonts.semibold,
                letterSpacing: 0.2,
              }}
            >
              {city}
            </BrandText>
            <AppIcon name="chevron.down" size={12} color={colors.mutedForeground} />
          </ScalePressable>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 6,
              marginBottom: 6,
            }}
          >
            <BrandText
              variant="title"
              style={{
                fontFamily: fonts.display,
                letterSpacing: -0.6,
              }}
            >
              Where to
            </BrandText>
            <View
              style={{
                backgroundColor: colors.accent,
                borderRadius: 10,
                paddingHorizontal: 8,
                paddingVertical: 1,
              }}
            >
              <BrandText
                variant="title"
                style={{
                  fontFamily: fonts.display,
                  letterSpacing: -0.6,
                  color: colors.accentForeground,
                }}
              >
                next?
              </BrandText>
            </View>
          </View>
          <BrandText
            variant="caption"
            tone="muted"
            style={{ marginBottom: space.inset }}
          >
            Cabs, curated getaways, stays & rentals — all in one place.
          </BrandText>

          {/* Search Card */}
          <View
            style={[
              {
                backgroundColor: colors.card,
                borderRadius: radius.card,
                padding: 12,
                borderWidth: 1,
                borderColor: colors.border,
              },
              depthStyles.card,
            ]}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: colors.muted,
                borderRadius: radius.pill,
                paddingLeft: 14,
                paddingRight: 5,
                height: 48,
                gap: 8,
                marginBottom: 10,
              }}
            >
              <AppIcon name="magnifyingglass" color={colors.mutedForeground} size={18} />
              <TextInput
                accessibilityLabel="Where do you want to go?"
                placeholder="Where do you want to go?"
                placeholderTextColor={colors.mutedForeground}
                value={destination}
                onChangeText={setDestination}
                onSubmitEditing={submitSearch}
                returnKeyType="search"
                style={{
                  flex: 1,
                  color: colors.foreground,
                  fontFamily: fonts.medium,
                  fontSize: 14,
                  paddingVertical: 8,
                }}
              />
              <ScalePressable
                accessibilityRole="button"
                accessibilityLabel="Search"
                onPress={submitSearch}
                innerStyle={{
                  width: 38,
                  height: 38,
                  borderRadius: radius.pill,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: colors.accent,
                }}
              >
                <AppIcon name="arrow.right" color={colors.accentForeground} size={17} />
              </ScalePressable>
            </View>

            <View style={{ flexDirection: "row", gap: 8 }}>
              <View style={{ flex: 1 }}>
                <FilterChip
                  label="Service"
                  value={service === "Service" ? "All" : service}
                  onPress={() => setOpenFilter("Service")}
                  selected={service !== "Service"}
                />
              </View>
              <View style={{ flex: 1 }}>
                <FilterChip
                  label="Dates"
                  value={dates === "Dates" ? "Any" : dates === "This weekend" ? "Wknd" : "Next"}
                  onPress={() => setOpenFilter("Dates")}
                  selected={dates !== "Dates"}
                />
              </View>
              <View style={{ flex: 1 }}>
                <FilterChip
                  label="People"
                  value={people === "People" ? "2+" : people.replace(" people", "").replace(" person", "")}
                  onPress={() => setOpenFilter("People")}
                  selected={people !== "People"}
                />
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Circular Category Row */}
        <Animated.View entering={entrance(2)} style={{ marginBottom: space.group }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 14, paddingRight: space.margin }}
          >
            {categories.map((category) => (
              <CategoryCircle
                key={category.label}
                label={category.label}
                icon={category.icon}
                photo={category.photo}
                selected={selectedCategory === category.label}
                onPress={() => {
                  setSelectedCategory(category.label);
                  if (category.target === "cab") router.push("/cab");
                  else if (category.target === "stays") router.push("/stays?filter=Homestay");
                  else if (category.target === "rentals") router.push("/stays?filter=Self-drive");
                  else router.push("/package");
                }}
              />
            ))}
          </ScrollView>
        </Animated.View>

        {refreshing ? (
          <View style={{ gap: 12 }}>
            <Skeleton height={metrics.heroCardHeight} />
            <View style={{ flexDirection: "row", gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Skeleton height={116} />
              </View>
              <View style={{ flex: 1 }}>
                <Skeleton height={116} />
              </View>
            </View>
          </View>
        ) : (
          <>
            {/* Balanced Bento Grid */}
            <Animated.View entering={entrance(3)} style={{ marginBottom: space.group }}>
              <SectionHeader
                title="Curated from Bengaluru"
                action="See all"
                onPress={() => router.push("/stays")}
              />
              <BentoGrid
                left={
                  <PhotoCard
                    source={getaways[0].photo}
                    eyebrow="WEEKEND ESCAPE"
                    title="Weekend escapes"
                    subtitle="Mysuru & Ooty · 270 km"
                    price="from ₹4,999"
                    onPress={() => router.push("/package")}
                    height={252}
                  />
                }
                rightTop={
                  <ScalePressable
                    accessibilityRole="button"
                    accessibilityLabel="Build your own trip"
                    onPress={() => router.push("/package")}
                    style={{ flex: 1 }}
                    innerStyle={{
                      flex: 1,
                      justifyContent: "space-between",
                      borderRadius: radius.card,
                      padding: 14,
                      backgroundColor: colors.accent,
                    }}
                  >
                    <BrandText
                      variant="eyebrow"
                      style={{
                        color: colors.accentForeground,
                        textTransform: "uppercase",
                        letterSpacing: 0.6,
                      }}
                    >
                      CUSTOM
                    </BrandText>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: 6,
                      }}
                    >
                      <BrandText
                        variant="body"
                        style={{
                          flex: 1,
                          color: colors.accentForeground,
                          fontFamily: fonts.bold,
                          fontSize: 15,
                          lineHeight: 19,
                        }}
                      >
                        Build your{"\n"}own trip
                      </BrandText>
                      <AppIcon name="arrow.right" color={colors.accentForeground} size={18} />
                    </View>
                  </ScalePressable>
                }
                rightBottom={
                  <MiniPhotoCard
                    source={photos.dzire}
                    eyebrow="AIRPORT"
                    title="Airport cabs"
                    detail="from ₹1,099 · Sedan"
                    onPress={() => router.push("/cab?type=Airport")}
                  />
                }
              />
            </Animated.View>

            {/* Quick Rides Row */}
            <Animated.View entering={entrance(4)} style={{ marginBottom: space.group }}>
              <SectionHeader
                title="Quick rides"
                action="See all"
                onPress={() => router.push("/cab")}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12, paddingRight: space.margin }}
              >
                {quickRides.map((ride) => (
                  <ScalePressable
                    key={ride.id}
                    accessibilityRole="button"
                    onPress={() =>
                      router.push({ pathname: "/cab", params: { type: ride.rideType } })
                    }
                    innerStyle={[
                      {
                        width: 158,
                        minHeight: 120,
                        justifyContent: "space-between",
                        borderRadius: radius.card,
                        padding: 14,
                        backgroundColor: colors.card,
                        borderWidth: 1,
                        borderColor: colors.border,
                      },
                      depthStyles.card,
                    ]}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <View
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: radius.pill,
                          backgroundColor: colors.secondary,
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <AppIcon name={ride.icon} color={colors.primary} size={19} />
                      </View>
                      <AppIcon name="arrow.right" size={16} color={colors.mutedForeground} />
                    </View>
                    <View style={{ gap: 2 }}>
                      <BrandText
                        variant="body"
                        style={{ fontFamily: fonts.bold, fontSize: 15 }}
                        numberOfLines={1}
                      >
                        {ride.label}
                      </BrandText>
                      <BrandText variant="caption" tone="muted" numberOfLines={1}>
                        from {ride.price}
                      </BrandText>
                    </View>
                  </ScalePressable>
                ))}
              </ScrollView>
            </Animated.View>

            {/* State-wise Outstation Cab Fares (matches web app CabFareSection) */}
            <Animated.View entering={entrance(4)} style={{ marginBottom: space.group }}>
              <SectionHeader
                title="Outstation cab fares"
                action="Book"
                onPress={() => router.push({ pathname: "/cab", params: { type: "Outstation" } })}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8, marginBottom: 12, paddingRight: space.margin }}
              >
                {CAB_ROUTE_STATES.map((st) => {
                  const active = selectedState === st.key;
                  return (
                    <ScalePressable
                      key={st.key}
                      accessibilityRole="tab"
                      accessibilityState={{ selected: active }}
                      onPress={() => setSelectedState(st.key)}
                      innerStyle={{
                        height: 36,
                        paddingHorizontal: 14,
                        borderRadius: radius.pill,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: active ? colors.forest : colors.secondary,
                        borderWidth: 1,
                        borderColor: active ? colors.forest : colors.border,
                      }}
                    >
                      <BrandText
                        variant="caption"
                        numberOfLines={1}
                        style={{
                          fontFamily: active ? fonts.bold : fonts.medium,
                          color: active ? colors.imageText : colors.foreground,
                          fontSize: 12.5,
                        }}
                      >
                        {st.label}
                      </BrandText>
                    </ScalePressable>
                  );
                })}
              </ScrollView>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12, paddingRight: space.margin }}
              >
                {(STATE_CAB_ROUTES[selectedState] ?? []).map((route) => {
                  const fare = estimateOneWaySedanFare(route.distanceKm);
                  return (
                    <ScalePressable
                      key={route.id}
                      accessibilityRole="button"
                      onPress={() =>
                        router.push({
                          pathname: "/cab",
                          params: {
                            type: "Outstation",
                            drop: route.toCity,
                            km: String(route.distanceKm),
                          },
                        })
                      }
                      innerStyle={[
                        {
                          width: 176,
                          borderRadius: radius.card,
                          padding: 14,
                          gap: 8,
                          backgroundColor: colors.card,
                          borderWidth: 1,
                          borderColor: colors.border,
                        },
                        depthStyles.card,
                      ]}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <BrandText
                          variant="eyebrow"
                          tone="primary"
                          style={{ letterSpacing: 0.5 }}
                        >
                          {route.fromCode} → {route.toCode}
                        </BrandText>
                        <AppIcon name="arrow.right" size={14} color={colors.mutedForeground} />
                      </View>
                      <View style={{ gap: 2 }}>
                        <BrandText
                          variant="body"
                          numberOfLines={1}
                          style={{ fontFamily: fonts.bold, fontSize: 15 }}
                        >
                          {route.toCity}
                        </BrandText>
                        <BrandText variant="nav" tone="muted" numberOfLines={1}>
                          {route.distanceKm} km · {route.placeType}
                        </BrandText>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "baseline",
                          justifyContent: "space-between",
                          paddingTop: 6,
                          borderTopWidth: 1,
                          borderTopColor: colors.border,
                        }}
                      >
                        <BrandText variant="nav" tone="muted">
                          Sedan from
                        </BrandText>
                        <BrandText
                          variant="body"
                          style={{ fontFamily: fonts.bold, color: colors.primary }}
                        >
                          ₹{fare.toLocaleString("en-IN")}
                        </BrandText>
                      </View>
                    </ScalePressable>
                  );
                })}
              </ScrollView>
            </Animated.View>

            {/* Popular Packages Carousel */}
            <Animated.View entering={entrance(5)} style={{ marginBottom: space.group }}>
              <SectionHeader
                title="Popular packages"
                action="See all"
                onPress={() => router.push("/packages")}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12, paddingRight: space.margin }}
              >
                {displayPackages.slice(0, 6).map((trip) => (
                  <View key={trip.id} style={{ width: 264 }}>
                    <PhotoCard
                      source={trip.photo}
                      eyebrow={trip.eyebrow}
                      title={trip.title}
                      subtitle={trip.duration}
                      price={trip.amount}
                      onPress={() => router.push({ pathname: "/package", params: { id: trip.id } })}
                      height={188}
                    />
                  </View>
                ))}
              </ScrollView>
            </Animated.View>

            {/* Curated Cab Packages Carousel (live read-only Supabase) */}
            {cabPackages.length > 0 ? (
              <Animated.View entering={entrance(6)} style={{ marginBottom: space.group }}>
                <SectionHeader
                  title="Curated cab packages"
                  action="See all"
                  onPress={() => router.push("/cab-packages")}
                />
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ gap: 12, paddingRight: space.margin }}
                >
                  {cabPackages.slice(0, 6).map((pkg) => {
                    const fare = estimateCabPkgFare(pkg, "Sedan", fareComponents);
                    return (
                      <View key={pkg.id} style={{ width: 268 }}>
                        <SplitCoverCard
                          stops={pkg.stops}
                          fallbackSource={pkg.imageSource}
                          eyebrow={`${CAB_PKG_CATEGORY_LABEL[pkg.category]} · ${pkg.stops.length} stops`}
                          title={pkg.name}
                          subtitle={`${pkg.duration_label} · ~${pkg.estimatedKm} km`}
                          price={`from ₹${fare.total.toLocaleString("en-IN")}`}
                          height={196}
                          maxStrips={4}
                          onPress={() =>
                            router.push({ pathname: "/cab-package", params: { id: pkg.id } })
                          }
                        />
                      </View>
                    );
                  })}
                </ScrollView>
              </Animated.View>
            ) : null}

            {/* Popular Destinations Row (real web app destination photos) */}
            <Animated.View entering={entrance(7)} style={{ marginBottom: space.group }}>
              <SectionHeader
                title="Popular destinations"
                action="See all"
                onPress={() => router.push("/destinations")}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12, paddingRight: space.margin }}
              >
                {popularDestinations.map((dest) => (
                  <View key={dest.id} style={{ width: 150 }}>
                    <PhotoCard
                      source={dest.photo}
                      eyebrow={dest.tag}
                      title={dest.name}
                      subtitle={`from ${dest.price}`}
                      onPress={() => router.push({ pathname: "/stays", params: { q: dest.name } })}
                      height={180}
                      compact
                    />
                  </View>
                ))}
              </ScrollView>
            </Animated.View>

            {/* Subtle Offers Banner matching web app */}
            <Animated.View entering={entrance(7)}>
              <ScalePressable
                accessibilityRole="button"
                onPress={() => router.push("/offers")}
                innerStyle={{
                  backgroundColor: colors.forest,
                  borderRadius: radius.card,
                  padding: 18,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <View style={{ flex: 1, gap: 4 }}>
                  <BrandText
                    variant="eyebrow"
                    style={{ color: colors.accent, textTransform: "uppercase", letterSpacing: 0.7 }}
                  >
                    MEMBER OFFERS
                  </BrandText>
                  <BrandText
                    variant="bodyLarge"
                    tone="inverse"
                    style={{ fontFamily: fonts.bold }}
                  >
                    Save up to ₹500 on weekend escapes
                  </BrandText>
                  <BrandText variant="caption" tone="inverseMuted">
                    Use sample code WEEKEND500
                  </BrandText>
                </View>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: radius.pill,
                    backgroundColor: colors.accent,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AppIcon name="arrow.right" size={18} color={colors.accentForeground} />
                </View>
              </ScalePressable>
            </Animated.View>
          </>
        )}
      </Animated.ScrollView>

      {/* Collapsing Slim Search Bar on Scroll */}
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: "absolute",
            left: space.margin,
            right: space.margin,
            top: 0,
            zIndex: 10,
            paddingTop: insets.top + space.stack,
          },
          compactSearchStyle,
        ]}
      >
        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Search trips"
          onPress={submitSearch}
          innerStyle={[
            {
              minHeight: 48,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              borderRadius: radius.pill,
              paddingLeft: 16,
              paddingRight: 6,
              backgroundColor: colors.dockSurface,
              borderWidth: 1,
              borderColor: colors.border,
            },
            depthStyles.floating,
          ]}
        >
          <AppIcon name="magnifyingglass" color={colors.primary} size={18} />
          <BrandText variant="caption" style={{ flex: 1 }} tone="muted" numberOfLines={1}>
            {destination || `Search in ${city}...`}
          </BrandText>
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: radius.pill,
              backgroundColor: colors.accent,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AppIcon name="arrow.right" color={colors.accentForeground} size={16} />
          </View>
        </ScalePressable>
      </Animated.View>

      <BottomSheet
        visible={openFilter === "Notifications"}
        title="Trip updates"
        caption="Sample notification feed for this prototype."
        onClose={() => setOpenFilter(null)}
      >
        <View
          style={{
            backgroundColor: colors.card,
            borderRadius: radius.card,
            padding: space.inset,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
            You’re all caught up
          </BrandText>
          <BrandText variant="caption" tone="muted" style={{ marginTop: 4 }}>
            Live booking updates and driver alerts will appear here.
          </BrandText>
        </View>
      </BottomSheet>

      {openFilter && openFilter !== "Notifications" ? (
        <BottomSheet
          visible
          title={openFilter === "City" ? "Choose city" : `Select ${openFilter.toLowerCase()}`}
          caption="Sample filter option"
          onClose={() => setOpenFilter(null)}
        >
          <View style={{ gap: 8 }}>
            {filterOptions[openFilter].map((option) => {
              const selected = pickedValue === option;
              return (
                <ScalePressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => chooseFilter(option)}
                  innerStyle={{
                    minHeight: 50,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderRadius: radius.control,
                    paddingHorizontal: space.inset,
                    backgroundColor: colors.card,
                    borderWidth: 1,
                    borderColor: selected ? colors.primary : colors.border,
                  }}
                >
                  <BrandText
                    variant="body"
                    style={{ fontFamily: selected ? fonts.bold : fonts.body }}
                  >
                    {option}
                  </BrandText>
                  {selected ? <AppIcon name="checkmark" color={colors.primary} size={18} /> : null}
                </ScalePressable>
              );
            })}
          </View>
        </BottomSheet>
      ) : null}
    </MainScreenFrame>
  );
}

function MiniPhotoCard({
  source,
  eyebrow,
  title,
  detail,
  onPress,
}: {
  source: ImageSource;
  eyebrow: string;
  title: string;
  detail: string;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${detail}`}
      onPress={onPress}
      style={{ flex: 1 }}
      innerStyle={{
        flex: 1,
        justifyContent: "flex-end",
        overflow: "hidden",
        borderRadius: radius.card,
        padding: 12,
      }}
    >
      <Image
        source={source}
        contentFit="cover"
        cachePolicy="memory-disk"
        transition={durations.symbol}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <LinearGradient
        colors={["rgba(0,32,24,0.10)", colors.heroScrim]}
        locations={[0.08, 1]}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <BrandText
        variant="nav"
        tone="inverseMuted"
        style={{ textTransform: "uppercase", letterSpacing: 0.6 }}
      >
        {eyebrow}
      </BrandText>
      <BrandText
        variant="body"
        tone="inverse"
        style={{ fontFamily: fonts.bold, fontSize: 14, lineHeight: 18 }}
      >
        {title}
      </BrandText>
      <BrandText variant="nav" tone="inverseMuted">
        {detail}
      </BrandText>
    </ScalePressable>
  );
}
