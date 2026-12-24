import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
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
import {
  durations,
  fonts,
  metrics,
  radius,
  space,
  useThemeColors,
} from "@/lib/theme";
import { useReadOnlyListings } from "@/lib/hooks/useCatalog";
import { staysAndRentals } from "@/mock/xplorwing";

export default function ListingDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [booked, setBooked] = useState(false);

  const { listings } = useReadOnlyListings();
  const item =
    listings.find((l) => l.id === params.id) ??
    staysAndRentals.find((l) => l.id === params.id) ??
    staysAndRentals[0];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {/* Hero Image */}
        <View style={{ height: metrics.packageHeroHeight, backgroundColor: colors.forest }}>
          {item.photo ? (
            <Image
              source={item.photo}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={durations.symbol}
              style={StyleSheet.absoluteFill}
            />
          ) : null}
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
              onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
              innerStyle={{
                width: 44,
                height: 44,
                borderRadius: radius.pill,
                backgroundColor: colors.dockSurface,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="chevron.left" size={22} color={colors.forest} />
            </ScalePressable>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
                backgroundColor: colors.forest,
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: radius.pill,
              }}
            >
              <AppIcon name="star.fill" size={13} color={colors.accent} />
              <BrandText variant="eyebrow" tone="inverse">
                {item.rating}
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
            <View style={{ alignSelf: "flex-start", marginBottom: 4 }}>
              <View
                style={{
                  backgroundColor: colors.accent,
                  borderRadius: radius.pill,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                }}
              >
                <BrandText
                  variant="eyebrow"
                  style={{ color: colors.accentForeground, textTransform: "uppercase" }}
                >
                  {item.type}
                </BrandText>
              </View>
            </View>
            <BrandText variant="title" tone="inverse">
              {item.title}
            </BrandText>
            <BrandText variant="caption" tone="inverseMuted">
              {item.location}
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
          {/* Quick Highlights */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {item.highlights.map((h) => (
              <Chip key={h} label={h} tone="default" />
            ))}
          </View>

          <BrandText variant="body" tone="muted">
            {item.description}
          </BrandText>

          {/* Amenities / Features */}
          <Card>
            <BrandText variant="section" style={{ marginBottom: 14 }}>
              {item.type === "Homestay" ? "Amenities" : "Included features"}
            </BrandText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14 }}>
              {item.amenities.map((a) => (
                <View
                  key={a.label}
                  style={{
                    width: "46%",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: radius.pill,
                      backgroundColor: colors.secondary,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AppIcon name={a.icon} size={17} color={colors.primary} />
                  </View>
                  <BrandText variant="caption" style={{ flex: 1, fontFamily: fonts.medium }}>
                    {a.label}
                  </BrandText>
                </View>
              ))}
            </View>
          </Card>

          {/* Rules */}
          <Card>
            <BrandText variant="section" style={{ marginBottom: 10 }}>
              {item.type === "Homestay" ? "Check-in & policies" : "Pickup & rental rules"}
            </BrandText>
            <View style={{ gap: 8 }}>
              {item.rules.map((rule) => (
                <View
                  key={rule}
                  style={{ flexDirection: "row", alignItems: "flex-start", gap: 8 }}
                >
                  <AppIcon name="checkmark.circle" size={16} color={colors.success} />
                  <BrandText variant="caption" tone="muted" style={{ flex: 1 }}>
                    {rule}
                  </BrandText>
                </View>
              ))}
            </View>
          </Card>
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
          <BrandText variant="price">{item.price}</BrandText>
          <BrandText variant="nav" tone="muted">
            {item.priceUnit}
          </BrandText>
        </View>
        <View style={{ width: 176 }}>
          <Button onPress={() => setBooked(true)} icon="checkmark">
            Request booking
          </Button>
        </View>
      </View>

      <BottomSheet
        visible={booked}
        title="Sample request saved"
        caption="No payment or live reservation was made."
        onClose={() => setBooked(false)}
      >
        <View style={{ gap: 12 }}>
          <Card>
            <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
              {item.title}
            </BrandText>
            <BrandText variant="caption" tone="muted" style={{ marginTop: 4 }}>
              {item.location} · {item.price} {item.priceUnit}
            </BrandText>
          </Card>
          <Button
            onPress={() => {
              setBooked(false);
              router.push("/bookings");
            }}
          >
            View my bookings
          </Button>
        </View>
      </BottomSheet>
    </View>
  );
}
