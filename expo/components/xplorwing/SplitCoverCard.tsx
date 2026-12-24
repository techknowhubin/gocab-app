import { memo } from "react";
import { StyleSheet, View } from "react-native";
import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

import {
  durations,
  fonts,
  radius,
  space,
  useDepthStyles,
  useThemeColors,
} from "@/lib/theme";
import type { CabPkgStop } from "@/lib/cabPackageFare";

import { BrandText, ScalePressable } from "./Primitives";

/**
 * Multi-photo vertical split cover matching the Xplorwing web app's
 * `CabPackageSplitCover.tsx`: equal-width destination strips separated by
 * crisp chartreuse lime (#E5F76D) vertical divider lines.
 */
export const SplitCoverCard = memo(function SplitCoverCard({
  stops,
  fallbackSource,
  eyebrow,
  title,
  subtitle,
  price,
  height = 204,
  maxStrips = 4,
  onPress,
}: {
  stops: CabPkgStop[];
  fallbackSource: ImageSource;
  eyebrow: string;
  title: string;
  subtitle: string;
  price?: string;
  height?: number;
  maxStrips?: number;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();

  const images: { key: string; source: ImageSource; name: string }[] = stops
    .slice(0, maxStrips)
    .map((s, idx) => ({
      key: s.id || `stop-${idx}`,
      source: s.destination?.imageSource ?? fallbackSource,
      name: s.destination?.name ?? "",
    }));

  const strips =
    images.length > 0
      ? images
      : [{ key: "fallback", source: fallbackSource, name: title }];

  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${subtitle}`}
      onPress={onPress}
      innerStyle={[
        {
          height,
          borderRadius: radius.hero,
          overflow: "hidden",
          backgroundColor: colors.forest,
        },
        depthStyles.card,
      ]}
    >
      {/* Equal-width vertical photo strips with lime divider lines */}
      <View style={[StyleSheet.absoluteFill, { flexDirection: "row" }]}>
        {strips.map((strip, idx) => (
          <View
            key={strip.key}
            style={{
              flex: 1,
              height: "100%",
              overflow: "hidden",
              borderLeftWidth: idx > 0 ? 1.5 : 0,
              borderLeftColor: "rgba(229,247,109,0.82)",
            }}
          >
            <Image
              source={strip.source}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={durations.symbol}
              style={StyleSheet.absoluteFill}
            />
          </View>
        ))}
      </View>

      {/* Top + bottom readability gradient */}
      <LinearGradient
        colors={["rgba(0,22,16,0.28)", "rgba(0,22,16,0.08)", colors.heroScrim]}
        locations={[0, 0.42, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Card Copy Overlay */}
      <View
        pointerEvents="none"
        style={{
          flex: 1,
          justifyContent: "flex-end",
          padding: space.inset,
          gap: 3,
        }}
      >
        <BrandText
          variant="eyebrow"
          tone="inverseMuted"
          numberOfLines={1}
          style={{ textTransform: "uppercase", letterSpacing: 0.7 }}
        >
          {eyebrow}
        </BrandText>
        <BrandText
          variant="section"
          tone="inverse"
          numberOfLines={2}
          style={{ letterSpacing: -0.3 }}
        >
          {title}
        </BrandText>
        <View
          style={{
            flexDirection: "row",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 8,
            marginTop: 1,
          }}
        >
          <BrandText variant="caption" tone="inverseMuted" style={{ flex: 1 }} numberOfLines={1}>
            {subtitle}
          </BrandText>
          {price ? (
            <BrandText
              variant="caption"
              tone="inverse"
              numberOfLines={1}
              style={{ fontFamily: fonts.bold }}
            >
              {price}
            </BrandText>
          ) : null}
        </View>
      </View>
    </ScalePressable>
  );
});

/**
 * Hero-only split cover strip strip for the Cab Package detail screen.
 */
export const SplitCoverHero = memo(function SplitCoverHero({
  stops,
  fallbackSource,
}: {
  stops: CabPkgStop[];
  fallbackSource: ImageSource;
}) {
  const images = stops.map((s, idx) => ({
    key: s.id || `hero-${idx}`,
    source: s.destination?.imageSource ?? fallbackSource,
  }));

  const strips = images.length > 0 ? images : [{ key: "fallback", source: fallbackSource }];

  return (
    <View style={[StyleSheet.absoluteFill, { flexDirection: "row" }]}>
      {strips.map((strip, idx) => (
        <View
          key={strip.key}
          style={{
            flex: 1,
            height: "100%",
            overflow: "hidden",
            borderLeftWidth: idx > 0 ? 1.5 : 0,
            borderLeftColor: "rgba(229,247,109,0.85)",
          }}
        >
          <Image
            source={strip.source}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={durations.symbol}
            style={StyleSheet.absoluteFill}
          />
        </View>
      ))}
    </View>
  );
});
