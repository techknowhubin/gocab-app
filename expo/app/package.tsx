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
  ScalePressable,
} from "@/components/xplorwing/Components";
import { SampleTag } from "@/components/xplorwing/Primitives";
import {
  durations,
  fonts,
  metrics,
  radius,
  space,
  useThemeColors,
} from "@/lib/theme";
import { useReadOnlyPackages } from "@/lib/hooks/useCatalog";
import { getaways } from "@/mock/xplorwing";

export default function PackageDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [holdSheetOpen, setHoldSheetOpen] = useState(false);

  const { packages } = useReadOnlyPackages();
  const pkg =
    packages.find((g) => g.id === params.id) ??
    getaways.find((g) => g.id === params.id) ??
    packages[0] ??
    getaways[0];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 120,
        }}
      >
        <View style={{ height: metrics.packageHeroHeight, backgroundColor: colors.forest }}>
          <Image
            source={pkg.photo}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={durations.symbol}
            style={StyleSheet.absoluteFill}
          />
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
            <SampleTag>Sample itinerary</SampleTag>
          </View>

          <View
            style={{
              marginTop: "auto",
              gap: 4,
              paddingHorizontal: space.margin,
              paddingBottom: 40,
            }}
          >
            <BrandText
              variant="eyebrow"
              tone="inverseMuted"
              style={{ textTransform: "uppercase", letterSpacing: 1 }}
            >
              {pkg.eyebrow}
            </BrandText>
            <BrandText variant="title" tone="inverse">
              {pkg.title}
            </BrandText>
            <BrandText variant="caption" tone="inverseMuted">
              {pkg.duration} · {pkg.place}
            </BrandText>
          </View>
        </View>

        <View
          style={{
            marginTop: -24,
            borderTopLeftRadius: radius.hero,
            borderTopRightRadius: radius.hero,
            backgroundColor: colors.background,
            gap: space.group,
            paddingHorizontal: space.margin,
            paddingTop: 24,
          }}
        >
          <BrandText variant="body" tone="muted">
            {pkg.overview}
          </BrandText>

          <View style={{ gap: 12 }}>
            <BrandText variant="section">Day-wise itinerary</BrandText>
            {pkg.itinerary.map((day) => (
              <Card key={day.day}>
                <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
                  <View
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: radius.pill,
                      backgroundColor: colors.softAccent,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AppIcon name={day.icon} size={20} color={colors.forest} />
                  </View>
                  <View style={{ flex: 1, gap: 4 }}>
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
                        style={{ textTransform: "uppercase" }}
                      >
                        {day.day}
                      </BrandText>
                      <BrandText variant="nav" tone="muted">
                        {day.time}
                      </BrandText>
                    </View>
                    <BrandText variant="bodyLarge" style={{ fontFamily: fonts.bold }}>
                      {day.title}
                    </BrandText>
                    <BrandText variant="body" tone="muted">
                      {day.detail}
                    </BrandText>
                  </View>
                </View>
              </Card>
            ))}
          </View>

          <Card>
            <BrandText variant="section" style={{ marginBottom: 12 }}>
              What’s included
            </BrandText>
            <View style={{ gap: 12 }}>
              {pkg.included.map((item) => (
                <View
                  key={item.label}
                  style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
                >
                  <View
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: radius.pill,
                      backgroundColor: colors.successSoft,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AppIcon name={item.icon} size={16} color={colors.success} />
                  </View>
                  <BrandText variant="body" style={{ flex: 1 }}>
                    {item.label}
                  </BrandText>
                </View>
              ))}
            </View>
            <View
              style={{
                height: 1,
                backgroundColor: colors.border,
                marginVertical: 14,
              }}
            />
            <BrandText variant="eyebrow" tone="muted" style={{ marginBottom: 6 }}>
              NOT INCLUDED
            </BrandText>
            <View style={{ gap: 4 }}>
              {pkg.excluded.map((line) => (
                <BrandText key={line} variant="caption" tone="muted">
                  · {line}
                </BrandText>
              ))}
            </View>
          </Card>

          <Card>
            <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
              SAMPLE PACKAGE PRICE
            </BrandText>
            <View
              style={{
                marginTop: 4,
                flexDirection: "row",
                alignItems: "baseline",
                justifyContent: "space-between",
              }}
            >
              <BrandText variant="display">{pkg.amount}</BrandText>
              <BrandText variant="caption" tone="muted">
                {pkg.priceNote}
              </BrandText>
            </View>
            <BrandText variant="caption" tone="muted" style={{ marginTop: 4 }}>
              Hold this departure with a refundable sample amount of {pkg.holdAmount}.
            </BrandText>
          </Card>
        </View>
      </ScrollView>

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
            Hold deposit · sample
          </BrandText>
          <BrandText variant="price">{pkg.holdAmount}</BrandText>
        </View>
        <View style={{ width: 170 }}>
          <Button onPress={() => setHoldSheetOpen(true)} icon="lock">
            Pay to hold
          </Button>
        </View>
      </View>

      <BottomSheet
        visible={holdSheetOpen}
        title="Hold request saved"
        caption="This is a prototype — no payment has been charged."
        onClose={() => setHoldSheetOpen(false)}
      >
        <View style={{ gap: 12 }}>
          <Card>
            <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
              {pkg.title}
            </BrandText>
            <BrandText variant="caption" tone="muted" style={{ marginTop: 4 }}>
              Sample hold amount: {pkg.holdAmount} · {pkg.duration}
            </BrandText>
          </Card>
          <Button
            onPress={() => {
              setHoldSheetOpen(false);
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
