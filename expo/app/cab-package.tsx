import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SplitCoverHero } from "@/components/xplorwing/SplitCoverCard";
import { LinearGradient } from "expo-linear-gradient";

import {
  AppIcon,
  BrandText,
  Button,
  Card,
  Chip,
  EmptyState,
  ScalePressable,
  Skeleton,
} from "@/components/xplorwing/Components";
import {
  CAB_PKG_CATEGORY_LABEL,
  estimateCabPkgFare,
  type CabPkgVehicle,
} from "@/lib/cabPackageFare";
import { useReadOnlyCabPackages } from "@/lib/hooks/useCatalog";
import { openRouteInMaps } from "@/lib/maps";
import { durations, fonts, metrics, radius, space, useThemeColors } from "@/lib/theme";
import { photos } from "@/mock/xplorwing";

const VEHICLES: CabPkgVehicle[] = ["Sedan", "SUV", "Premium SUV"];

export default function CabPackageDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const { cabPackages, fareComponents, isLoading } = useReadOnlyCabPackages();
  const [vehicle, setVehicle] = useState<CabPkgVehicle>("Sedan");

  const pkg = cabPackages.find((p) => p.id === params.id) ?? cabPackages[0];

  const fare = useMemo(() => {
    if (!pkg) return null;
    return estimateCabPkgFare(pkg, vehicle, fareComponents);
  }, [fareComponents, pkg, vehicle]);

  if (isLoading && !pkg) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, padding: space.margin, gap: 16 }}>
        <Skeleton height={metrics.packageHeroHeight} />
        <Skeleton height={120} />
      </View>
    );
  }

  if (!pkg || !fare) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          justifyContent: "center",
          padding: space.margin,
        }}
      >
        <EmptyState
          icon="car"
          title="Cab package unavailable"
          message="Connect to Supabase read-only mode to load curated sightseeing circuits."
          actionLabel="Back to Home"
          onAction={() => router.replace("/")}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {/* Hero */}
        <View style={{ height: metrics.packageHeroHeight, backgroundColor: colors.forest }}>
          <SplitCoverHero stops={pkg.stops} fallbackSource={pkg.imageSource} />
          <LinearGradient
            colors={["rgba(0,32,24,0.38)", "transparent", colors.heroScrim]}
            locations={[0, 0.35, 1]}
            style={StyleSheet.absoluteFill}
          />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: space.margin,
              paddingTop: insets.top + space.stack,
            }}
          >
            <ScalePressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={() => (router.canGoBack() ? router.back() : router.replace("/cab-packages"))}
              innerStyle={{
                width: 42,
                height: 42,
                borderRadius: radius.pill,
                backgroundColor: colors.dockSurface,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="chevron.left" size={20} color={colors.forest} />
            </ScalePressable>

            <View
              style={{
                backgroundColor: colors.accent,
                borderRadius: radius.pill,
                paddingHorizontal: 10,
                paddingVertical: 5,
              }}
            >
              <BrandText
                variant="eyebrow"
                style={{ color: colors.accentForeground, textTransform: "uppercase" }}
              >
                {CAB_PKG_CATEGORY_LABEL[pkg.category]}
              </BrandText>
            </View>
          </View>

          <View
            style={{
              marginTop: "auto",
              gap: 4,
              paddingHorizontal: space.margin,
              paddingBottom: 40,
            }}
          >
            <BrandText variant="title" tone="inverse">
              {pkg.name}
            </BrandText>
            <BrandText variant="caption" tone="inverseMuted">
              {pkg.duration_label} · ~{pkg.estimatedKm} km round-trip from {pkg.starting_location}
            </BrandText>
          </View>
        </View>

        <View
          style={{
            marginTop: -24,
            borderTopLeftRadius: radius.hero,
            borderTopRightRadius: radius.hero,
            backgroundColor: colors.background,
            paddingHorizontal: space.margin,
            paddingTop: 24,
            gap: space.group,
          }}
        >
          <BrandText variant="body" tone="muted">
            {pkg.description}
          </BrandText>

          {/* Vehicle Selector */}
          <View style={{ gap: 10 }}>
            <BrandText variant="section">Select vehicle</BrandText>
            <View style={{ flexDirection: "row", gap: 8 }}>
              {VEHICLES.map((v) => (
                <Chip
                  key={v}
                  label={v}
                  selected={vehicle === v}
                  onPress={() => setVehicle(v)}
                />
              ))}
            </View>
          </View>

          {/* Estimated Fare Breakdown */}
          <Card>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <BrandText variant="section">Fare estimate</BrandText>
              <Chip label={vehicle} />
            </View>
            <View style={{ gap: 8 }}>
              {fare.lines.map((line) => (
                <View
                  key={line.label}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <BrandText variant="caption" tone="muted" style={{ flex: 1 }}>
                    {line.label}
                  </BrandText>
                  <BrandText variant="caption" style={{ fontFamily: fonts.bold }}>
                    ₹{line.amount.toLocaleString("en-IN")}
                  </BrandText>
                </View>
              ))}
              <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 4 }} />
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                  Estimated total
                </BrandText>
                <BrandText variant="price" style={{ color: colors.primary }}>
                  ₹{fare.total.toLocaleString("en-IN")}
                </BrandText>
              </View>
              <BrandText variant="nav" tone="muted">
                Tolls, parking & interstate permit (if any) as actuals · read-only estimate
              </BrandText>
            </View>
          </Card>

          {/* Sightseeing Stops Timeline */}
          {pkg.stops.length > 0 ? (
            <Card>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <BrandText variant="section">
                  Sightseeing circuit ({pkg.stops.length} stops)
                </BrandText>
                <Chip
                  label="Route map"
                  icon="map"
                  onPress={() =>
                    void openRouteInMaps(
                      pkg.starting_location,
                      pkg.stops[pkg.stops.length - 1]?.destination?.name ?? pkg.name,
                    )
                  }
                />
              </View>
              <View style={{ gap: 14 }}>
                {pkg.stops.map((stop, idx) => (
                  <View
                    key={stop.id}
                    style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}
                  >
                    <View
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: radius.pill,
                        backgroundColor: colors.forest,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <BrandText
                        variant="nav"
                        style={{ color: colors.accent, fontFamily: fonts.bold }}
                      >
                        {idx + 1}
                      </BrandText>
                    </View>
                    <View style={{ flex: 1, gap: 2 }}>
                      <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                        {stop.destination?.name ?? `Stop ${idx + 1}`}
                      </BrandText>
                      <BrandText variant="caption" tone="muted">
                        {stop.destination ? `${stop.destination.city}, ${stop.destination.state} · ` : ""}
                        Suggested halt: {stop.suggested_halt_hours} hr
                        {stop.suggested_halt_hours === 1 ? "" : "s"}
                        {stop.is_optional ? " · Optional" : ""}
                      </BrandText>
                    </View>
                  </View>
                ))}
              </View>
            </Card>
          ) : null}
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          paddingHorizontal: space.margin,
          paddingTop: 12,
          paddingBottom: Math.max(insets.bottom, space.inset),
          backgroundColor: colors.dockSurface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          borderTopLeftRadius: radius.card,
          borderTopRightRadius: radius.card,
        }}
      >
        <View style={{ flex: 1 }}>
          <BrandText variant="nav" tone="muted">
            {vehicle} estimate
          </BrandText>
          <BrandText variant="price">₹{fare.total.toLocaleString("en-IN")}</BrandText>
        </View>
        <View style={{ width: 176 }}>
          <Button
            icon="arrow.right"
            onPress={() => router.push({ pathname: "/cab", params: { type: "Outstation" } })}
          >
            Book circuit
          </Button>
        </View>
      </View>
    </View>
  );
}
