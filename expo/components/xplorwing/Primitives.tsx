import { useEffect, type ReactNode } from "react";
import { Modal, Pressable, StyleSheet, View, type PressableProps, type StyleProp, type TextProps, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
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

export function IconButton({ name, label, onPress, className }: { name: string; label: string; onPress: () => void; className?: string }) {
  const colors = useThemeColors();
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className={`min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:bg-secondary ${className ?? ""}`}
      innerClassName="min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
      innerStyle={{ backgroundColor: colors.secondary }}
    >
      <AppIcon name={name} size={metrics.iconMedium} color={colors.foreground} />
    </ScalePressable>
  );
}

export function FilterChip({ label, value, onPress, selected = false }: { label: string; value: string; onPress: () => void; selected?: boolean }) {
  const colors = useThemeColors();
  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}`}
      onPress={onPress}
      className="min-h-[44px] rounded-full active:bg-secondary"
      innerClassName="min-h-[44px] flex-row items-center gap-stack rounded-full px-inset"
      innerStyle={{ backgroundColor: selected ? colors.softAccent : colors.secondary }}
    >
      <BrandText variant="caption" tone="muted">{label}</BrandText>
      <BrandText variant="caption" style={{ fontFamily: fonts.semibold }}>{value}</BrandText>
      <AppIcon name="chevron.down" size={metrics.iconSmall} color={colors.mutedForeground} />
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

export function Photo({ uri, className, contentFit = "cover", accessibilityLabel }: { uri: string; className?: string; contentFit?: "cover" | "contain"; accessibilityLabel: string }) {
  return <Image source={{ uri }} contentFit={contentFit} transition={durations.symbol} accessibilityLabel={accessibilityLabel} className={className} />;
}

export function HeroPhotoCard({
  uri,
  eyebrow,
  title,
  subtitle,
  price,
  onPress,
  height = metrics.heroCardHeight,
}: {
  uri: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  price?: string;
  onPress: () => void;
  height?: number;
}) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  return (
    <ScalePressable accessibilityRole="button" accessibilityLabel={`${title}, ${subtitle}`} onPress={onPress} className="overflow-hidden rounded-hero" innerClassName="overflow-hidden rounded-hero" innerStyle={[{ height }, depthStyles.card]}>
      <Photo uri={uri} accessibilityLabel={title} className="absolute inset-0 h-full w-full" />
      <View className="absolute inset-0 justify-end p-inset" pointerEvents="none">
        <LinearGradient colors={["transparent", colors.heroScrim]} locations={[0.18, 1]} style={StyleSheet.absoluteFill} />
        <BrandText variant="eyebrow" tone="inverseMuted" className="mb-stack uppercase tracking-widest">{eyebrow}</BrandText>
        <BrandText variant="section" tone="inverse" className="mb-stack">{title}</BrandText>
        <View className="flex-row items-end justify-between gap-stack">
          <BrandText variant="caption" tone="inverseMuted" className="flex-1">{subtitle}</BrandText>
          {price ? <BrandText variant="body" tone="inverse" style={{ fontFamily: fonts.semibold }}>{price}</BrandText> : null}
        </View>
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
      <View className="flex-1 justify-end" style={{ backgroundColor: colors.sheetScrim }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close sheet" onPress={onClose} style={StyleSheet.absoluteFill} />
        <Animated.View entering={entrance} className="rounded-hero border-t border-border bg-background px-margin pt-group" style={[{ borderTopLeftRadius: radius.hero, borderTopRightRadius: radius.hero, paddingBottom: Math.max(insets.bottom, space.inset) }, depthStyles.floating]}>
          <View className="mb-stack h-1 w-12 self-center rounded-full bg-muted" />
          <View className="mb-group flex-row items-start justify-between gap-inset">
            <View className="flex-1 gap-stack">
              <BrandText variant="title">{title}</BrandText>
              {caption ? <BrandText variant="body" tone="muted">{caption}</BrandText> : null}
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