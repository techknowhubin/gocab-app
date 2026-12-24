import { memo, useEffect, type ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useReduceMotion } from "@/lib/motion";
import {
  durations,
  fonts,
  metrics,
  radius,
  space,
  useDepthStyles,
  useThemeColors,
} from "@/lib/theme";
import type { StayRentalItem } from "@/mock/xplorwing";

import {
  AppIcon,
  AppSheet,
  BrandText,
  FilterChip as BaseFilterChip,
  HeroPhotoCard,
  ScalePressable,
  SectionHeading,
  SkeletonBlock,
} from "./Primitives";

export {
  AppIcon,
  BrandText,
  ScalePressable,
  AppSheet as BottomSheet,
  BaseFilterChip as FilterChip,
  SectionHeading as SectionHeader,
  SkeletonBlock as Skeleton,
};

type ButtonVariant = "accent" | "forest" | "secondary" | "danger";

export function Button({
  children,
  onPress,
  icon,
  variant = "accent",
  className,
  disabled,
}: {
  children: string;
  onPress: () => void;
  icon?: string;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
}) {
  const colors = useThemeColors();
  const map: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
    accent: { bg: colors.accent, fg: colors.accentForeground, border: colors.accent },
    forest: { bg: colors.forest, fg: colors.imageText, border: colors.forest },
    secondary: { bg: colors.secondary, fg: colors.foreground, border: colors.border },
    danger: { bg: colors.errorSoft, fg: colors.error, border: colors.errorSoft },
  };
  const { bg, fg, border } = map[variant];
  const isForestWithIcon = variant === "forest" && Boolean(icon);

  return (
    <ScalePressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      className={className}
      innerStyle={{
        minHeight: 52,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: isForestWithIcon ? "space-between" : "center",
        gap: 8,
        borderRadius: radius.pill,
        paddingLeft: isForestWithIcon ? 6 : 20,
        paddingRight: 20,
        backgroundColor: bg,
        borderWidth: variant === "secondary" ? 1 : 0,
        borderColor: border,
        opacity: disabled ? 0.55 : 1,
      }}
    >
      {isForestWithIcon && icon ? (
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
          <AppIcon name={icon} color={colors.accentForeground} size={18} />
        </View>
      ) : icon ? (
        <AppIcon name={icon} color={fg} size={18} />
      ) : null}
      <BrandText
        variant="body"
        numberOfLines={1}
        style={{
          color: fg,
          fontFamily: fonts.bold,
          fontSize: 15,
          lineHeight: 20,
          textAlign: "center",
          flex: isForestWithIcon ? 1 : undefined,
        }}
      >
        {children}
      </BrandText>
      {isForestWithIcon ? (
        <AppIcon name="chevron.right" color={colors.imageSubtext} size={16} />
      ) : null}
    </ScalePressable>
  );
}

export function Card({
  children,
  style,
  className,
  onPress,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  className?: string;
  onPress?: () => void;
}) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const baseStyle: StyleProp<ViewStyle> = [
    {
      backgroundColor: colors.card,
      borderRadius: radius.card,
      padding: space.inset,
      borderWidth: 1,
      borderColor: colors.border,
    },
    depthStyles.card,
    style,
  ];

  if (onPress) {
    return (
      <ScalePressable
        accessibilityRole="button"
        onPress={onPress}
        className={className}
        innerStyle={baseStyle}
      >
        {children}
      </ScalePressable>
    );
  }

  return (
    <View className={className} style={baseStyle}>
      {children}
    </View>
  );
}

export const PhotoCard = memo(function PhotoCard({
  source,
  uri,
  eyebrow,
  title,
  subtitle,
  price,
  onPress,
  height = metrics.heroCardHeight,
  compact = false,
}: {
  source?: ImageSource;
  uri?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  price?: string;
  onPress: () => void;
  height?: number;
  compact?: boolean;
}) {
  return (
    <HeroPhotoCard
      source={source}
      uri={uri}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      price={price}
      onPress={onPress}
      height={height}
      compact={compact}
    />
  );
});

export function BentoGrid({
  left,
  rightTop,
  rightBottom,
}: {
  left: ReactNode;
  rightTop: ReactNode;
  rightBottom: ReactNode;
}) {
  return (
    <View style={{ flexDirection: "row", gap: space.item }}>
      <View style={{ flex: 1.25 }}>{left}</View>
      <View style={{ flex: 1, gap: space.item }}>
        <View style={{ flex: 1 }}>{rightTop}</View>
        <View style={{ flex: 1 }}>{rightBottom}</View>
      </View>
    </View>
  );
}

export const Chip = memo(function Chip({
  label,
  selected = false,
  onPress,
  icon,
  tone = "default",
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: string;
  tone?: "default" | "success" | "warning" | "error";
}) {
  const colors = useThemeColors();
  const bg = selected
    ? colors.forest
    : tone === "success"
      ? colors.successSoft
      : tone === "warning"
        ? colors.warningSoft
        : tone === "error"
          ? colors.errorSoft
          : colors.secondary;
  const fg = selected
    ? colors.imageText
    : tone === "success"
      ? colors.success
      : tone === "warning"
        ? colors.warning
        : tone === "error"
          ? colors.error
          : colors.foreground;

  if (!onPress) {
    return (
      <View
        className="flex-row items-center gap-inline rounded-full px-item py-inline"
        style={{ backgroundColor: bg }}
      >
        {icon ? <AppIcon name={icon} size={14} color={fg} /> : null}
        <BrandText variant="eyebrow" style={{ color: fg, fontFamily: fonts.semibold }}>
          {label}
        </BrandText>
      </View>
    );
  }

  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      className="min-h-[40px] rounded-full"
      innerClassName="min-h-[40px] flex-row items-center gap-inline rounded-full px-inset"
      innerStyle={{
        backgroundColor: bg,
        borderWidth: 1,
        borderColor: selected ? colors.forest : colors.border,
      }}
    >
      {icon ? <AppIcon name={icon} size={16} color={fg} /> : null}
      <BrandText variant="caption" style={{ color: fg, fontFamily: fonts.semibold }}>
        {label}
      </BrandText>
    </ScalePressable>
  );
});

export const CategoryCircle = memo(function CategoryCircle({
  label,
  icon,
  photo,
  selected,
  onPress,
}: {
  label: string;
  icon: string;
  photo?: ImageSource | null;
  selected: boolean;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      className="min-w-[68px] items-center gap-stack"
      innerClassName="items-center gap-stack"
    >
      <View
        className="items-center justify-center overflow-hidden rounded-full"
        style={[
          {
            width: 62,
            height: 62,
            padding: 3,
            borderWidth: 2,
            borderColor: selected ? colors.primary : colors.border,
            backgroundColor: colors.card,
          },
          depthStyles.card,
        ]}
      >
        {photo ? (
          <Image
            source={photo}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={durations.symbol}
            style={{ width: "100%", height: "100%", borderRadius: radius.pill }}
          />
        ) : (
          <View
            className="h-full w-full items-center justify-center rounded-full"
            style={{ backgroundColor: selected ? colors.accent : colors.muted }}
          >
            <AppIcon
              name={icon}
              size={metrics.iconMedium}
              color={selected ? colors.accentForeground : colors.primary}
            />
          </View>
        )}
      </View>
      <BrandText
        variant="caption"
        tone={selected ? "primary" : "muted"}
        style={{ fontFamily: selected ? fonts.semibold : fonts.medium }}
      >
        {label}
      </BrandText>
    </ScalePressable>
  );
});

export const ListingCard = memo(function ListingCard({
  item,
  onPress,
}: {
  item: StayRentalItem;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.type}, ${item.price}`}
      onPress={onPress}
      innerStyle={[
        {
          backgroundColor: colors.card,
          borderRadius: radius.card,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: colors.border,
        },
        depthStyles.card,
      ]}
    >
      <View
        className="w-full overflow-hidden"
        style={{ height: metrics.listingPhotoHeight, backgroundColor: colors.muted }}
      >
        {item.photo ? (
          <Image
            source={item.photo}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={durations.symbol}
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <AppIcon name={item.icon} size={42} color={colors.mutedForeground} />
          </View>
        )}
        <LinearGradient
          colors={["rgba(13,35,24,0.35)", "transparent"]}
          locations={[0, 0.55]}
          style={StyleSheet.absoluteFill}
        />
        <View className="flex-row items-center justify-between p-item">
          <View
            className="rounded-full px-item py-inline"
            style={{ backgroundColor: colors.dockSurface }}
          >
            <BrandText
              variant="eyebrow"
              style={{ color: colors.forest, fontFamily: fonts.bold }}
            >
              {item.type}
            </BrandText>
          </View>
          <View
            className="flex-row items-center gap-inline rounded-full px-stack py-inline"
            style={{ backgroundColor: colors.forest }}
          >
            <AppIcon name="star.fill" size={12} color={colors.accent} />
            <BrandText variant="eyebrow" tone="inverse">
              {item.rating}
            </BrandText>
          </View>
        </View>
      </View>
      <View className="gap-stack p-inset">
        <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
          <View style={{ flex: 1, gap: 2 }}>
            <BrandText variant="body" numberOfLines={1} style={{ fontFamily: fonts.bold }}>
              {item.title}
            </BrandText>
            <BrandText variant="caption" tone="muted" numberOfLines={1}>
              {item.detail}
            </BrandText>
          </View>
          <View style={{ alignItems: "flex-end", flexShrink: 0 }}>
            <BrandText variant="bodyLarge" style={{ fontFamily: fonts.bold }}>
              {item.price}
            </BrandText>
            <BrandText variant="nav" tone="muted">
              {item.priceUnit}
            </BrandText>
          </View>
        </View>
      </View>
    </ScalePressable>
  );
});

export const VehicleCard = memo(function VehicleCard({
  name,
  models,
  people,
  luggage,
  photo,
  selected,
  onPress,
}: {
  name: string;
  models: string;
  people: string;
  luggage: string;
  photo: ImageSource;
  selected: boolean;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${name}, ${people}`}
      onPress={onPress}
      innerStyle={[
        {
          backgroundColor: colors.card,
          borderRadius: radius.card,
          padding: space.inset,
          borderWidth: selected ? 2 : 1,
          borderColor: selected ? colors.primary : colors.border,
          flexDirection: "row",
          alignItems: "center",
          gap: space.item,
        },
        depthStyles.card,
      ]}
    >
      <View
        className="overflow-hidden rounded-control"
        style={{
          width: 96,
          height: metrics.vehiclePhotoHeight,
          backgroundColor: colors.muted,
        }}
      >
        <Image
          source={photo}
          contentFit="cover"
          cachePolicy="memory-disk"
          transition={durations.symbol}
          style={{ width: "100%", height: "100%" }}
        />
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <BrandText variant="bodyLarge" style={{ fontFamily: fonts.bold }}>
            {name}
          </BrandText>
          {selected ? (
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: radius.pill,
                backgroundColor: colors.accent,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="checkmark" size={14} color={colors.accentForeground} />
            </View>
          ) : null}
        </View>
        <BrandText variant="caption" tone="muted" numberOfLines={1}>
          {models}
        </BrandText>
        <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: 2 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <AppIcon name="person.2" size={14} color={colors.mutedForeground} />
            <BrandText variant="caption" tone="muted">
              {people}
            </BrandText>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <AppIcon name="bag" size={14} color={colors.mutedForeground} />
            <BrandText variant="caption" tone="muted">
              {luggage}
            </BrandText>
          </View>
        </View>
        <View style={{ alignSelf: "flex-start", marginTop: 4 }}>
          <View
            style={{
              borderRadius: radius.pill,
              paddingHorizontal: 10,
              paddingVertical: 3,
              backgroundColor: colors.muted,
            }}
          >
            <BrandText variant="nav" tone="muted" style={{ fontFamily: fonts.semibold }}>
              Fare shown here
            </BrandText>
          </View>
        </View>
      </View>
    </ScalePressable>
  );
});

export type TimelineStep = {
  key: string;
  title: string;
  subtitle: string;
};

const TimelineRow = memo(function TimelineRow({
  step,
  index,
  activeIndex,
  isLast,
}: {
  step: TimelineStep;
  index: number;
  activeIndex: number;
  isLast: boolean;
}) {
  const colors = useThemeColors();
  const reduceMotion = useReduceMotion();
  const completed = index <= activeIndex;
  const isCurrent = index === activeIndex;
  const scale = useSharedValue(completed ? 1 : 0.86);
  const opacity = useSharedValue(completed ? 1 : 0.45);

  useEffect(() => {
    if (reduceMotion) {
      scale.value = 1;
      opacity.value = completed ? 1 : 0.45;
      return;
    }
    scale.value = withSpring(isCurrent ? 1.12 : 1, {
      duration: durations.card,
      dampingRatio: 0.78,
    });
    opacity.value = withTiming(completed ? 1 : 0.45, {
      duration: durations.card,
    });
  }, [completed, isCurrent, opacity, reduceMotion, scale]);

  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View className="flex-row gap-inset">
      <View className="items-center" style={{ width: 28 }}>
        <Animated.View
          className="h-7 w-7 items-center justify-center rounded-full"
          style={[
            dotStyle,
            {
              backgroundColor: isCurrent
                ? colors.accent
                : completed
                  ? colors.forest
                  : colors.muted,
              borderWidth: completed ? 0 : 1,
              borderColor: colors.border,
            },
          ]}
        >
          {completed ? (
            <AppIcon
              name={isCurrent ? "location.north" : "checkmark"}
              size={14}
              color={isCurrent ? colors.accentForeground : colors.imageText}
            />
          ) : (
            <View
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: colors.mutedForeground }}
            />
          )}
        </Animated.View>
        {!isLast ? (
          <View
            className="my-inline w-0.5 flex-1 rounded-full"
            style={{
              minHeight: 28,
              backgroundColor: index < activeIndex ? colors.forest : colors.border,
            }}
          />
        ) : null}
      </View>
      <View className="flex-1 pb-inset">
        <BrandText
          variant="body"
          style={{
            fontFamily: completed ? fonts.semibold : fonts.body,
            color: completed ? colors.foreground : colors.mutedForeground,
          }}
        >
          {step.title}
        </BrandText>
        <BrandText variant="caption" tone="muted">
          {step.subtitle}
        </BrandText>
      </View>
    </View>
  );
});

export function StatusTimeline({
  steps,
  activeIndex,
}: {
  steps: readonly TimelineStep[];
  activeIndex: number;
}) {
  return (
    <View>
      {steps.map((step, index) => (
        <TimelineRow
          key={step.key}
          step={step}
          index={index}
          activeIndex={activeIndex}
          isLast={index === steps.length - 1}
        />
      ))}
    </View>
  );
}

export const StatTile = memo(function StatTile({
  label,
  value,
  note,
  highlight = false,
}: {
  label: string;
  value: string;
  note?: string;
  highlight?: boolean;
}) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  return (
    <View
      className="flex-1 gap-inline rounded-card p-inset"
      style={[
        {
          backgroundColor: highlight ? colors.accent : colors.card,
          borderWidth: 1,
          borderColor: highlight ? colors.accent : colors.border,
        },
        highlight ? undefined : depthStyles.card,
      ]}
    >
      <BrandText
        variant="eyebrow"
        style={{
          color: highlight ? colors.accentForeground : colors.mutedForeground,
          textTransform: "uppercase",
        }}
      >
        {label}
      </BrandText>
      <BrandText
        variant="price"
        style={{
          color: highlight ? colors.accentForeground : colors.foreground,
          fontFamily: fonts.display,
        }}
      >
        {value}
      </BrandText>
      {note ? (
        <BrandText
          variant="nav"
          style={{
            color: highlight ? colors.accentForeground : colors.mutedForeground,
          }}
        >
          {note}
        </BrandText>
      ) : null}
    </View>
  );
});

export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}: {
  icon: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const colors = useThemeColors();
  return (
    <View
      className="items-center gap-item rounded-card p-group"
      style={{
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View
        className="h-14 w-14 items-center justify-center rounded-full"
        style={{ backgroundColor: colors.muted }}
      >
        <AppIcon name={icon} size={metrics.iconLarge} color={colors.primary} />
      </View>
      <View className="items-center gap-inline">
        <BrandText variant="section" style={{ textAlign: "center" }}>
          {title}
        </BrandText>
        <BrandText
          variant="body"
          tone="muted"
          style={{ textAlign: "center", maxWidth: 280 }}
        >
          {message}
        </BrandText>
      </View>
      {actionLabel && onAction ? (
        <Button onPress={onAction} variant="secondary">
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}
