import { useEffect, type ReactNode } from "react";
import { Modal, Pressable, StyleSheet, View, type PressableProps, type StyleProp, type TextProps, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { SymbolView } from "expo-symbols";
import type { SFSymbol } from "expo-symbols";
import * as Haptics from "expo-haptics";
import Animated, { SlideInDown, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSpring, withTiming } from "react-native-reanimated";

import { symbolProps } from "@/lib/symbols";
import { durations, fonts, innerRadius, metrics, radius, space, typeScale, useDepthStyles, useThemeColors } from "@/lib/theme";
import { useReduceMotion } from "@/lib/motion";

type TextVariant = keyof typeof typeScale;
type TextTone = "main" | "muted" | "primary" | "inverse" | "inverseMuted" | "danger";

const textFamilies: Record<TextVariant, keyof typeof fonts> = {
  eyebrow: "bold",
  nav: "medium",
  caption: "medium",
  body: "body",
  bodyLarge: "body",
  section: "display",
  title: "display",
  display: "display",
  price: "display",
};

export function BrandText({
  variant = "body",
  tone = "main",
  className,
  style,
  ...props
}: TextProps & { variant?: TextVariant; tone?: TextTone; className?: string }) {
  const colors = useThemeColors();
  const scale = typeScale[variant];
  const color = {
    main: colors.foreground,
    muted: colors.mutedForeground,
    primary: colors.primary,
    inverse: colors.imageText,
    inverseMuted: colors.imageSubtext,
    danger: colors.destructive,
  }[tone];
  return (
    <Animated.Text
      {...props}
      allowFontScaling
      className={className}
      style={[{ color, fontFamily: fonts[textFamilies[variant]], fontSize: scale.size, lineHeight: scale.line }, style]}
    />
  );
}

export function AppIcon({ name, size = metrics.iconMedium, color }: { name: string; size?: number; color?: string }) {
  const colors = useThemeColors();
  return <SymbolView {...symbolProps(name as SFSymbol)} size={size} tintColor={color ?? colors.foreground} />;
}

type ScalePressableProps = PressableProps & {
  children: ReactNode;
  innerClassName?: string;
  innerStyle?: StyleProp<ViewStyle>;
  haptic?: boolean;
};

export function ScalePressable({
  children,
  className,
  innerClassName,
  innerStyle,
  haptic = true,
  onPressIn,
  onPressOut,
  disabled,
  ...props
}: ScalePressableProps) {
  const scale = useSharedValue(1);
  const reduceMotion = useReduceMotion();
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const pressIn: NonNullable<PressableProps["onPressIn"]> = (event) => {
    onPressIn?.(event);
    if (disabled) return;
    if (!reduceMotion) scale.value = withSpring(0.97, { duration: durations.press, dampingRatio: 1 });
    if (haptic) void Haptics.selectionAsync().catch(() => undefined);
  };
  const pressOut: NonNullable<PressableProps["onPressOut"]> = (event) => {
    onPressOut?.(event);
    if (!reduceMotion) scale.value = withSpring(1, { duration: durations.press, dampingRatio: 1 });
  };
  return (
    <Pressable {...props} disabled={disabled} className={className} onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View className={innerClassName} style={[animatedStyle, innerStyle]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}

export function BrandButton({
  children,
  onPress,
  icon,
  secondary = false,
  className,
  disabled,
}: {
  children: string;
  onPress: () => void;
  icon?: string;
  secondary?: boolean;
  className?: string;
  disabled?: boolean;
}) {
  const colors = useThemeColors();
  const fill = secondary ? colors.secondary : colors.accent;
  const text = secondary ? colors.foreground : colors.accentForeground;
  return (
    <ScalePressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      className={`min-h-[54px] rounded-control ${secondary ? "active:bg-secondary" : "active:bg-accent"} ${className ?? ""}`}
      innerClassName="min-h-[54px] flex-row items-center justify-center gap-stack rounded-control px-inset"
      innerStyle={{ backgroundColor: fill, opacity: disabled ? 0.55 : 1 }}
    >
      {icon ? <AppIcon name={icon} color={text} size={metrics.iconMedium} /> : null}
      <BrandText variant="body" style={{ color: text, fontFamily: fonts.semibold }}>{children}</BrandText>
    </ScalePressable>
  );
}

export function IconButton({
  name,
  label,
  onPress,
  badge = false,
}: {
  name: string;
  label: string;
  onPress: () => void;
  className?: string;
  badge?: boolean;
}) {
  const colors = useThemeColors();
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={{ width: 36, height: 36, flexShrink: 0 }}
      innerStyle={{
        width: 36,
        height: 36,
        borderRadius: radius.pill,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <AppIcon name={name} size={17} color={colors.foreground} />
      {badge ? (
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 7,
            right: 8,
            width: 7,
            height: 7,
            borderRadius: radius.pill,
            backgroundColor: colors.primary,
            borderWidth: 1.5,
            borderColor: colors.card,
          }}
        />
      ) : null}
    </ScalePressable>
  );
}

export function FilterChip({ label, value, onPress, selected = false }: { label: string; value: string; onPress: () => void; selected?: boolean }) {
  const colors = useThemeColors();
  const displayText = selected ? value : label;
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}`}
      onPress={onPress}
      innerStyle={{
        height: 36,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        borderRadius: radius.pill,
        paddingHorizontal: 10,
        backgroundColor: selected ? colors.softAccent : colors.secondary,
        borderWidth: 1,
        borderColor: selected ? colors.primary : colors.border,
      }}
    >
      <BrandText
        variant="caption"
        numberOfLines={1}
        style={{
          fontFamily: selected ? fonts.bold : fonts.semibold,
          fontSize: 12.5,
          lineHeight: 16,
          color: selected ? colors.primary : colors.foreground,
        }}
      >
        {displayText}
      </BrandText>
      <AppIcon name="chevron.down" size={13} color={selected ? colors.primary : colors.mutedForeground} />
    </ScalePressable>
  );
}

export function SectionHeading({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  const colors = useThemeColors();
  return (
    <View className="mb-inset flex-row items-center justify-between gap-stack">
      <BrandText variant="section" className="flex-1">{title}</BrandText>
      {action && onPress ? (
        <ScalePressable accessibilityRole="button" onPress={onPress} className="min-h-[44px] min-w-[44px] items-center justify-end active:opacity-70" innerClassName="min-h-[44px] flex-row items-center gap-inline">
          <BrandText variant="caption" tone="primary" style={{ fontFamily: fonts.semibold }}>{action}</BrandText>
          <AppIcon name="chevron.right" size={metrics.iconSmall} color={colors.primary} />
        </ScalePressable>
      ) : null}
    </View>
  );
}

export function SampleTag({ children }: { children: string }) {
  const colors = useThemeColors();
  return (
    <View className="rounded-full px-stack py-inline" style={{ backgroundColor: colors.softAccent }}>
      <BrandText variant="eyebrow" tone="primary">{children}</BrandText>
    </View>
  );
}

export function Photo({ source, uri, className, style, contentFit = "cover", accessibilityLabel }: { source?: ImageSource; uri?: string; className?: string; style?: StyleProp<ViewStyle>; contentFit?: "cover" | "contain"; accessibilityLabel: string }) {
  return <Image source={source ?? { uri: uri ?? "" }} contentFit={contentFit} cachePolicy="memory-disk" transition={durations.symbol} accessibilityLabel={accessibilityLabel} className={className} style={style as never} />;
}

export function HeroPhotoCard({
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
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const cardRadius = compact ? radius.card : radius.hero;
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${subtitle}`}
      onPress={onPress}
      innerStyle={[
        {
          height,
          borderRadius: cardRadius,
          overflow: "hidden",
          backgroundColor: colors.forest,
        },
        depthStyles.card,
      ]}
    >
      <Photo
        source={source}
        uri={uri}
        accessibilityLabel={title}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={["transparent", colors.heroScrim]}
        locations={[compact ? 0.12 : 0.18, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View
        pointerEvents="none"
        style={{
          flex: 1,
          justifyContent: "flex-end",
          padding: compact ? 12 : space.inset,
          gap: 3,
        }}
      >
        <BrandText
          variant="eyebrow"
          tone="inverseMuted"
          numberOfLines={1}
          style={{
            textTransform: "uppercase",
            letterSpacing: 0.6,
            fontSize: compact ? 10 : 11,
            lineHeight: compact ? 12 : 14,
          }}
        >
          {eyebrow}
        </BrandText>
        <BrandText
          variant={compact ? "bodyLarge" : "section"}
          tone="inverse"
          numberOfLines={2}
          style={{
            letterSpacing: -0.3,
            fontFamily: fonts.bold,
            fontSize: compact ? 15 : 19,
            lineHeight: compact ? 19 : 24,
          }}
        >
          {title}
        </BrandText>
        {compact ? (
          <View style={{ gap: 1, marginTop: 1 }}>
            <BrandText variant="nav" tone="inverseMuted" numberOfLines={1}>
              {subtitle}
            </BrandText>
            {price ? (
              <BrandText variant="caption" tone="inverse" numberOfLines={1} style={{ fontFamily: fonts.bold }}>
                {price}
              </BrandText>
            ) : null}
          </View>
        ) : (
          <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: 8 }}>
            <BrandText variant="caption" tone="inverseMuted" style={{ flex: 1 }} numberOfLines={1}>
              {subtitle}
            </BrandText>
            {price ? (
              <BrandText variant="caption" tone="inverse" numberOfLines={1} style={{ fontFamily: fonts.bold }}>
                {price}
              </BrandText>
            ) : null}
          </View>
        )}
      </View>
    </ScalePressable>
  );
}

export function AppSheet({
  visible,
  title,
  caption,
  onClose,
  children,
}: {
  visible: boolean;
  title: string;
  caption?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const depthStyles = useDepthStyles();
  const reduceMotion = useReduceMotion();
  const entrance = reduceMotion ? undefined : SlideInDown.duration(durations.sheet).dampingRatio(1);
  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: colors.sheetScrim }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close sheet" onPress={onClose} style={StyleSheet.absoluteFill} />
        <Animated.View
          entering={entrance}
          style={[
            {
              maxHeight: "86%",
              backgroundColor: colors.background,
              borderTopWidth: 1,
              borderTopColor: colors.border,
              borderTopLeftRadius: radius.hero,
              borderTopRightRadius: radius.hero,
              paddingHorizontal: space.margin,
              paddingTop: 12,
              paddingBottom: Math.max(insets.bottom, space.margin),
            },
            depthStyles.floating,
          ]}
        >
          <View
            style={{
              width: 44,
              height: 4,
              borderRadius: radius.pill,
              backgroundColor: colors.border,
              alignSelf: "center",
              marginBottom: 16,
            }}
          />
          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <View style={{ flex: 1, gap: 4 }}>
              <BrandText variant="title">{title}</BrandText>
              {caption ? <BrandText variant="caption" tone="muted">{caption}</BrandText> : null}
            </View>
            <IconButton name="xmark" label="Close" onPress={onClose} />
          </View>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

export function OptionRow({ icon, title, detail, onPress }: { icon: string; title: string; detail?: string; onPress: () => void }) {
  const colors = useThemeColors();
  return (
    <ScalePressable accessibilityRole="button" onPress={onPress} className="min-h-[64px] rounded-card active:bg-secondary" innerClassName="min-h-[64px] flex-row items-center gap-inset rounded-card px-inset" innerStyle={{ backgroundColor: colors.card }}>
      <View className="h-11 w-11 items-center justify-center rounded-full bg-muted">
        <AppIcon name={icon} color={colors.primary} size={metrics.iconMedium} />
      </View>
      <View className="flex-1 gap-inline">
        <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>{title}</BrandText>
        {detail ? <BrandText variant="caption" tone="muted">{detail}</BrandText> : null}
      </View>
      <AppIcon name="chevron.right" size={metrics.iconSmall} color={colors.mutedForeground} />
    </ScalePressable>
  );
}

export function SkeletonBlock({ width = "100%", height = metrics.vehiclePhotoHeight }: { width?: number | `${number}%`; height?: number }) {
  const reduceMotion = useReduceMotion();
  const opacity = useSharedValue(0.4);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  useEffect(() => {
    if (!reduceMotion) opacity.value = withRepeat(withTiming(0.72, { duration: durations.shimmer }), -1, true);
    return () => cancelAnimation(opacity);
  }, [opacity, reduceMotion]);
  return <Animated.View className="rounded-card bg-muted" style={[style, { width, height }]} />;
}

export function ScreenTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View className="mb-group gap-stack">
      <BrandText variant="title">{title}</BrandText>
      {subtitle ? <BrandText variant="body" tone="muted">{subtitle}</BrandText> : null}
    </View>
  );
}