import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
  ScalePressable,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { SampleTag } from "@/components/xplorwing/Primitives";
import {
  BENGALURU_PICKUP_PRESETS,
  MIN_ADVANCE_HOURS,
  OUTSTATION_BUFFER_PACKAGES,
  OUTSTATION_ROUTE_PRESETS,
  estimateCabTripFare,
  getCabTimeSlots,
  getNextCabDates,
  type FleetCategory,
} from "@/lib/cabConfig";
import { openRouteInMaps } from "@/lib/maps";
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
  const params = useLocalSearchParams<{ type?: string; drop?: string; km?: string }>();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();

  const initialType: RideType =
    params.type === "Airport" ||
    params.type === "Outstation" ||
    params.type === "Local Hourly"
      ? params.type
      : "Airport";

  const dateOptions = useMemo(() => getNextCabDates(), []);
  const timeSlots = useMemo(() => getCabTimeSlots(), []);

  const [rideType, setRideType] = useState<RideType>(initialType);
  const paramKm = params.km ? Number(params.km) : 0;
  const [pickup, setPickup] = useState(BENGALURU_PICKUP_PRESETS[1].address);
  const [drop, setDrop] = useState(
    params.drop ?? (initialType === "Airport" ? "Kempegowda International Airport" : OUTSTATION_ROUTE_PRESETS[0].toCity),
  );
  const [selectedVehicle, setSelectedVehicle] = useState<string>(vehicles[0].id);
  const [hourlyPlan, setHourlyPlan] = useState<string>(localHourlyPlans[0].id);
  const [outstationMode, setOutstationMode] = useState<"One-way" | "Round-trip">(
    "One-way",
  );
  const [selectedRouteId, setSelectedRouteId] = useState<string>(
    OUTSTATION_ROUTE_PRESETS[0].id,
  );
  const [bufferId, setBufferId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(dateOptions[0].key);
  const [selectedTime, setSelectedTime] = useState(timeSlots[1].value);
  const [scheduleSheet, setScheduleSheet] = useState(false);

  const selectedRoute =
    OUTSTATION_ROUTE_PRESETS.find((r) => r.id === selectedRouteId) ??
    OUTSTATION_ROUTE_PRESETS[0];

  const vehicleCategory: FleetCategory =
    selectedVehicle === "muv"
      ? "MUV"
      : selectedVehicle === "suv"
        ? "SUV"
        : "Sedan";

  const customKm = paramKm > 0 && drop === params.drop ? paramKm : selectedRoute.distanceKm;

  const fare = useMemo(
    () =>
      estimateCabTripFare({
        rideType,
        vehicle: vehicleCategory,
        hourlyPlan,
        outstationMode,
        distanceKm: customKm,
        bufferKmId: rideType === "Outstation" ? bufferId : null,
        pickupTime: selectedTime,
      }),
    [bufferId, customKm, hourlyPlan, outstationMode, rideType, selectedTime, vehicleCategory],
  );

  const swapLocations = () => {
    setPickup(drop);
    setDrop(pickup);
  };

  const heroSource =
    rideType === "Airport"
      ? photos.dzire
      : rideType === "Outstation"
        ? photos.mysore
        : photos.hondaCity;

  const heroLabel =
    rideType === "Airport"
      ? "On-time airport transfers"
      : rideType === "Outstation"
        ? "Comfortable intercity rides"
        : "Flexible city rentals with chauffeur";

  const dateLabel =
    dateOptions.find((d) => d.key === selectedDate)?.label ?? dateOptions[0].label;
  const timeLabel =
    timeSlots.find((t) => t.value === selectedTime)?.label ?? timeSlots[1].label;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Book a cab"
        subtitle="Estimate from Xplorwing rules"
        rightIcon="map"
        rightLabel="Open route in Maps"
        onRightPress={() => void openRouteInMaps(pickup, drop)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: space.margin,
          paddingTop: space.stack,
          paddingBottom: insets.bottom + 128,
          gap: space.group,
        }}
      >
        {/* Contextual Visual Header */}
        <View
          style={{
            height: 122,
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
                onPress={() => {
                  setRideType(type);
                  if (type === "Airport") {
                    setDrop("Kempegowda International Airport");
                  } else if (type === "Outstation") {
                    setDrop(selectedRoute.toCity);
                  }
                }}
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

        {/* Pickup & Drop Card + Presets */}
        <View style={{ gap: 10 }}>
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
                <View style={{ width: 2, height: 34, backgroundColor: colors.border }} />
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

          {/* Bengaluru Pickup Presets */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {BENGALURU_PICKUP_PRESETS.map((preset) => (
              <Chip
                key={preset.label}
                label={preset.label}
                selected={pickup === preset.address}
                onPress={() => setPickup(preset.address)}
              />
            ))}
          </ScrollView>

          {/* Pickup Date / Time + Maps Row */}
          <View style={{ flexDirection: "row", gap: 8 }}>
            <ScalePressable
              accessibilityRole="button"
              onPress={() => setScheduleSheet(true)}
              style={{ flex: 1 }}
              innerStyle={{
                height: 42,
                borderRadius: radius.pill,
                paddingHorizontal: 14,
                backgroundColor: colors.card,
                borderWidth: 1,
                borderColor: colors.border,
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
            >
              <AppIcon name="calendar" size={15} color={colors.primary} />
              <BrandText variant="caption" numberOfLines={1} style={{ flex: 1, fontFamily: fonts.semibold }}>
                {dateLabel} · {timeLabel}
              </BrandText>
            </ScalePressable>

            <ScalePressable
              accessibilityRole="button"
              accessibilityLabel="Open route in Maps"
              onPress={() => void openRouteInMaps(pickup, drop)}
              innerStyle={{
                height: 42,
                borderRadius: radius.pill,
                paddingHorizontal: 14,
                backgroundColor: colors.softAccent,
                borderWidth: 1,
                borderColor: colors.border,
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
              }}
            >
              <AppIcon name="map" size={15} color={colors.primary} />
              <BrandText variant="caption" style={{ color: colors.primary, fontFamily: fonts.bold }}>
                Maps
              </BrandText>
            </ScalePressable>
          </View>
        </View>

        {/* Ride-Specific Options */}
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
                      style={{ color: selected ? colors.accent : colors.mutedForeground }}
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
          <View style={{ gap: 12 }}>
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

            <View style={{ gap: 8 }}>
              <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
                Popular routes from Bengaluru
              </BrandText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
              >
                {OUTSTATION_ROUTE_PRESETS.map((route) => (
                  <Chip
                    key={route.id}
                    label={`${route.toCity} · ${route.distanceKm} km`}
                    selected={selectedRouteId === route.id}
                    onPress={() => {
                      setSelectedRouteId(route.id);
                      setDrop(route.toCity);
                    }}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={{ gap: 8 }}>
              <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
                Optional extra km buffer
              </BrandText>
              <View style={{ flexDirection: "row", gap: 8 }}>
                {OUTSTATION_BUFFER_PACKAGES.map((pkg) => {
                  const selected = bufferId === pkg.id;
                  return (
                    <Chip
                      key={pkg.id}
                      label={`${pkg.label} · ₹${pkg.prices[vehicleCategory]}`}
                      selected={selected}
                      onPress={() => setBufferId(selected ? null : pkg.id)}
                    />
                  );
                })}
              </View>
            </View>
          </View>
        ) : null}

        {/* Vehicles — side-by-side 3-column selector with exact cutout PNGs */}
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
          <View style={{ flexDirection: "row", gap: 8 }}>
            {vehicles.map((vehicle) => {
              const selected = selectedVehicle === vehicle.id;
              const cat: FleetCategory =
                vehicle.id === "muv" ? "MUV" : vehicle.id === "suv" ? "SUV" : "Sedan";
              const vFare = estimateCabTripFare({
                rideType,
                vehicle: cat,
                hourlyPlan,
                outstationMode,
                distanceKm: customKm,
                bufferKmId: rideType === "Outstation" ? bufferId : null,
                pickupTime: selectedTime,
              });
              return (
                <ScalePressable
                  key={vehicle.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`${vehicle.name}, ${vehicle.people}`}
                  onPress={() => setSelectedVehicle(vehicle.id)}
                  style={{ flex: 1 }}
                  innerStyle={[
                    {
                      borderRadius: radius.card,
                      paddingVertical: 10,
                      paddingHorizontal: 6,
                      alignItems: "center",
                      gap: 4,
                      backgroundColor: selected ? colors.softAccent : colors.card,
                      borderWidth: selected ? 2 : 1,
                      borderColor: selected ? colors.primary : colors.border,
                    },
                    depthStyles.card,
                  ]}
                >
                  <Image
                    source={vehicle.photo}
                    contentFit="contain"
                    cachePolicy="memory-disk"
                    transition={durations.symbol}
                    style={{ width: "100%", height: 54 }}
                  />
                  <BrandText
                    variant="body"
                    numberOfLines={1}
                    style={{
                      fontFamily: fonts.bold,
                      fontSize: 14,
                      color: selected ? colors.primary : colors.foreground,
                    }}
                  >
                    {vehicle.name}
                  </BrandText>
                  <BrandText variant="nav" tone="muted" numberOfLines={1}>
                    {vehicle.seats} seats · {vehicle.luggage}
                  </BrandText>
                  <BrandText
                    variant="caption"
                    numberOfLines={1}
                    style={{
                      fontFamily: fonts.bold,
                      color: colors.primary,
                      fontSize: 12.5,
                    }}
                  >
                    ₹{vFare.total.toLocaleString("en-IN")}
                  </BrandText>
                </ScalePressable>
              );
            })}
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
          <View style={{ flex: 1 }}>
            <BrandText variant="nav" tone="muted" numberOfLines={1}>
              {vehicleCategory} · {fare.summary}
            </BrandText>
            <BrandText variant="price" style={{ color: colors.primary }}>
              ₹{fare.total.toLocaleString("en-IN")}
            </BrandText>
          </View>
          <SampleTag>Estimate</SampleTag>
        </View>
        <Button onPress={() => router.push("/booking-status")} icon="arrow.right">
          Book cab
        </Button>
      </View>

      {/* Pickup Schedule Sheet (15-hr advance rule) */}
      <BottomSheet
        visible={scheduleSheet}
        title="Schedule pickup"
        caption={`Minimum ${MIN_ADVANCE_HOURS} hrs advance booking rule from Xplorwing.`}
        onClose={() => setScheduleSheet(false)}
      >
        <View style={{ gap: 14 }}>
          <View style={{ gap: 8 }}>
            <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
              Date
            </BrandText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {dateOptions.map((d) => (
                <Chip
                  key={d.key}
                  label={d.label}
                  selected={selectedDate === d.key}
                  onPress={() => setSelectedDate(d.key)}
                />
              ))}
            </ScrollView>
          </View>

          <View style={{ gap: 8 }}>
            <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
              Pickup time
            </BrandText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {timeSlots.map((slot) => (
                <Chip
                  key={slot.value}
                  label={slot.label}
                  selected={selectedTime === slot.value}
                  onPress={() => setSelectedTime(slot.value)}
                />
              ))}
            </View>
          </View>

          <Button onPress={() => setScheduleSheet(false)}>Confirm schedule</Button>
        </View>
      </BottomSheet>
    </View>
  );
}
