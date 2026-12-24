import { useState } from "react";
import { ScrollView, StyleSheet, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

import {
  AppIcon,
  BrandText,
  Button,
  Card,
  Chip,
  ScalePressable,
  VehicleCard,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { SampleTag } from "@/components/xplorwing/Primitives";
import {
  durations,
  fonts,
  radius,
  space,
  useDepthStyles,
  useThemeColors,
} from "@/lib/theme";
import {
  localHourlyPlans,
  photos,
  rideTypes,
  vehicles,
  type RideType,
} from "@/mock/xplorwing";

export default function CabScreen() {
  const params = useLocalSearchParams<{ type?: string }>();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();

  const initialType: RideType =
    params.type === "Airport" ||
    params.type === "Outstation" ||
    params.type === "Local Hourly"
      ? params.type
      : "Airport";

  const [rideType, setRideType] = useState<RideType>(initialType);
  const [pickup, setPickup] = useState("Indiranagar 100 Feet Rd, Bengaluru");
  const [drop, setDrop] = useState("Kempegowda International Airport");
  const [selectedVehicle, setSelectedVehicle] = useState<string>(vehicles[0].id);
  const [hourlyPlan, setHourlyPlan] = useState<string>(localHourlyPlans[0].id);
  const [outstationMode, setOutstationMode] = useState<"One-way" | "Round-trip">(
    "One-way",
  );

  const swapLocations = () => {
    setPickup(drop);
    setDrop(pickup);
  };

  const heroSource =
    rideType === "Airport"
      ? photos.airportCab
      : rideType === "Outstation"
        ? photos.mysore
        : photos.hondaCity;

  const heroLabel =
    rideType === "Airport"
      ? "On-time airport transfers"
      : rideType === "Outstation"
        ? "Comfortable intercity rides"
        : "Flexible city rentals with chauffeur";

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader title="Book a cab" subtitle="Sample fares only" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: space.margin,
          paddingTop: space.stack,
          paddingBottom: insets.bottom + 120,
          gap: space.group,
        }}
      >
        {/* Contextual Visual Header */}
        <View
          style={{
            height: 126,
            borderRadius: radius.card,
            overflow: "hidden",
            backgroundColor: colors.forest,
          }}
        >
          <Image
            source={heroSource}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={durations.symbol}
            style={StyleSheet.absoluteFill}
          />
          <LinearGradient
            colors={["rgba(0,32,24,0.18)", colors.heroScrim]}
            locations={[0.1, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View
            style={{
              flex: 1,
              justifyContent: "flex-end",
              padding: 16,
              gap: 2,
            }}
          >
            <BrandText
              variant="eyebrow"
              tone="inverseMuted"
              style={{ textTransform: "uppercase", letterSpacing: 0.7 }}
            >
              {rideType}
            </BrandText>
            <BrandText variant="section" tone="inverse">
              {heroLabel}
            </BrandText>
          </View>
        </View>

        {/* Segmented Control */}
        <View
          style={{
            flexDirection: "row",
            borderRadius: radius.pill,
            padding: 4,
            backgroundColor: colors.secondary,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          {rideTypes.map((type) => {
            const selected = rideType === type;
            return (
              <ScalePressable
                key={type}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => setRideType(type)}
                style={{ flex: 1 }}
                innerStyle={[
                  {
                    minHeight: 40,
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: radius.pill,
                    paddingHorizontal: 6,
                  },
                  selected
                    ? { backgroundColor: colors.card, ...depthStyles.card }
                    : undefined,
                ]}
              >
                <BrandText
                  variant="caption"
                  numberOfLines={1}
                  style={{
                    fontFamily: selected ? fonts.bold : fonts.medium,
                    color: selected ? colors.foreground : colors.mutedForeground,
                  }}
                >
                  {type}
                </BrandText>
              </ScalePressable>
            );
          })}
        </View>

        {/* Contextual Ride Options */}
        {rideType === "Local Hourly" ? (
          <View style={{ gap: 8 }}>
            <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
              Select package
            </BrandText>
            <View style={{ flexDirection: "row", gap: 8 }}>
              {localHourlyPlans.map((plan) => {
                const selected = hourlyPlan === plan.id;
                return (
                  <ScalePressable
                    key={plan.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setHourlyPlan(plan.id)}
                    style={{ flex: 1 }}
                    innerStyle={{
                      borderRadius: radius.control,
                      paddingVertical: 10,
                      paddingHorizontal: 8,
                      alignItems: "center",
                      gap: 2,
                      backgroundColor: selected ? colors.forest : colors.card,
                      borderWidth: 1,
                      borderColor: selected ? colors.forest : colors.border,
                    }}
                  >
                    <BrandText
                      variant="caption"
                      numberOfLines={1}
                      style={{
                        fontFamily: fonts.bold,
                        color: selected ? colors.imageText : colors.foreground,
                        fontSize: 12,
                      }}
                    >
                      {plan.label}
                    </BrandText>
                    <BrandText
                      variant="nav"
                      style={{
                        color: selected ? colors.accent : colors.mutedForeground,
                      }}
                    >
                      {plan.price}
                    </BrandText>
                  </ScalePressable>
                );
              })}
            </View>
          </View>
        ) : null}

        {rideType === "Outstation" ? (
          <View style={{ flexDirection: "row", gap: 8 }}>
            {(["One-way", "Round-trip"] as const).map((mode) => (
              <Chip
                key={mode}
                label={mode}
                selected={outstationMode === mode}
                onPress={() => setOutstationMode(mode)}
              />
            ))}
          </View>
        ) : null}

        {/* Pickup & Drop Card */}
        <Card>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View style={{ alignItems: "center", width: 16, gap: 4 }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: radius.pill,
                  backgroundColor: colors.primary,
                }}
              />
              <View
                style={{
                  width: 2,
                  height: 36,
                  backgroundColor: colors.border,
                }}
              />
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  backgroundColor: colors.accentForeground,
                }}
              />
            </View>

            <View style={{ flex: 1, gap: 10 }}>
              <View>
                <BrandText variant="nav" tone="muted">
                  PICKUP
                </BrandText>
                <TextInput
                  value={pickup}
                  onChangeText={setPickup}
                  placeholder="Enter pickup location"
                  placeholderTextColor={colors.mutedForeground}
                  style={{
                    color: colors.foreground,
                    fontFamily: fonts.medium,
                    fontSize: 15,
                    paddingVertical: 4,
                  }}
                />
              </View>
              <View style={{ height: 1, backgroundColor: colors.border }} />
              <View>
                <BrandText variant="nav" tone="muted">
                  {rideType === "Local Hourly" ? "DROP (OPTIONAL)" : "DROP"}
                </BrandText>
                <TextInput
                  value={drop}
                  onChangeText={setDrop}
                  placeholder="Where are you heading?"
                  placeholderTextColor={colors.mutedForeground}
                  style={{
                    color: colors.foreground,
                    fontFamily: fonts.medium,
                    fontSize: 15,
                    paddingVertical: 4,
                  }}
                />
              </View>
            </View>

            <ScalePressable
              accessibilityRole="button"
              accessibilityLabel="Swap pickup and drop"
              onPress={swapLocations}
              innerStyle={{
                width: 40,
                height: 40,
                borderRadius: radius.pill,
                backgroundColor: colors.secondary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="arrow.up.arrow.down" size={18} color={colors.foreground} />
            </ScalePressable>
          </View>
        </Card>

        {/* Vehicles — every vehicle selectable for every ride type */}
        <View style={{ gap: 12 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <BrandText variant="section">Choose a vehicle</BrandText>
            <SampleTag>{rideType}</SampleTag>
          </View>
          <BrandText variant="caption" tone="muted">
            Sedan, MUV and SUV are available for every {rideType.toLowerCase()} trip.
          </BrandText>

          <View style={{ gap: 12 }}>
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                name={vehicle.name}
                models={vehicle.models}
                people={vehicle.people}
                luggage={vehicle.luggage}
                photo={vehicle.photo}
                selected={selectedVehicle === vehicle.id}
                onPress={() => setSelectedVehicle(vehicle.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Booking Bar */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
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
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <View>
            <BrandText variant="caption" tone="muted">
              {vehicles.find((v) => v.id === selectedVehicle)?.name} · {rideType}
            </BrandText>
            <BrandText variant="bodyLarge" style={{ fontFamily: fonts.bold }}>
              Fare shown here
            </BrandText>
          </View>
          <SampleTag>No payment</SampleTag>
        </View>
        <Button onPress={() => router.push("/booking-status")} icon="arrow.right">
          Book cab
        </Button>
      </View>
    </View>
  );
}
