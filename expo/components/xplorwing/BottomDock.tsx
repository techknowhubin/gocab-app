import { useEffect, useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useReduceMotion } from "@/lib/motion";
import { useToastClearance } from "@/lib/toast-clearance";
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

import { AppIcon, AppSheet, BrandText, ScalePressable } from "./Primitives";

export type MainTab = "explore" | "bookings" | "offers" | "profile";

const tabs: {
  key: MainTab;
  label: string;
  icon: string;
  route: "/" | "/bookings" | "/offers" | "/profile";
}[] = [
  { key: "explore", label: "Home", icon: "house.fill", route: "/" },
  { key: "bookings", label: "Bookings", icon: "calendar", route: "/bookings" },
  { key: "offers", label: "Offers", icon: "tag.fill", route: "/offers" },
  { key: "profile", label: "Profile", icon: "person.circle", route: "/profile" },
];

const DOCK_HEIGHT = 70;
const CENTER_BTN_SIZE = 56;

function BottomDock({ active }: { active: MainTab }) {
  const [sheet, setSheet] = useState<"create" | "help" | null>(null);
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const dark = useAppColorScheme() === "dark";
  const bottomOffset = Math.max(insets.bottom, 12);

  useToastClearance(DOCK_HEIGHT + bottomOffset + space.group);

  const sheetItems =
    sheet === "create"
      ? [
          { title: "Cab", detail: "Local, airport or outstation", icon: "car", route: "/cab" as const },
          { title: "Cab Package", detail: "Sightseeing circuits from Bengaluru", icon: "map", route: "/cab-packages" as const },
          { title: "Tour Package", detail: "Multi-day curated getaways", icon: "briefcase", route: "/packages" as const },
          { title: "Stay", detail: "Homestays near Bengaluru", icon: "house", route: "/stays?filter=Homestay" as const },
          { title: "Rental", detail: "Self-drive cars and bikes", icon: "bicycle", route: "/stays?filter=Self-drive" as const },
        ]
      : [];

  return (
    <>
      {/* Floating Help Button — clean compact circle above the dock */}
      <View
        pointerEvents="box-none"
        style={{
          position: "absolute",
          right: space.margin,
          bottom: bottomOffset + DOCK_HEIGHT + 16,
          zIndex: 25,
        }}
      >
        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="WhatsApp help (sample)"
          onPress={() => setSheet("help")}
          innerStyle={[
            {
              height: 44,
              borderRadius: radius.pill,
              paddingHorizontal: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              backgroundColor: colors.whatsapp,
              borderWidth: 2,
              borderColor: colors.background,
            },
            depthStyles.floating,
          ]}
        >
          <AppIcon name="bubble" color={colors.imageText} size={16} />
          <BrandText
            variant="caption"
            numberOfLines={1}
            style={{
              color: colors.imageText,
              fontFamily: fonts.bold,
              fontSize: 13,
              lineHeight: 16,
            }}
          >
            Help
          </BrandText>
        </ScalePressable>
      </View>

      {/* Floating Pill Bottom Navigation Dock */}
      <View
        pointerEvents="box-none"
        style={{
          position: "absolute",
          left: space.margin - 4,
          right: space.margin - 4,
          bottom: bottomOffset,
          zIndex: 20,
        }}
      >
        <View
          accessibilityRole="tablist"
          style={[
            {
              height: DOCK_HEIGHT,
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: colors.dockBorder,
              backgroundColor: colors.dockSurface,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 8,
            },
            depthStyles.floating,
          ]}
        >
          {tabs.slice(0, 2).map((tab) => (
            <DockTab
              key={tab.key}
              label={tab.label}
              icon={tab.icon}
              selected={active === tab.key}
              onPress={() => router.replace(tab.route)}
            />
          ))}

          {/* Raised Center Create Button */}
          <View
            style={{
              width: CENTER_BTN_SIZE + 8,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ScalePressable
              accessibilityRole="button"
              accessibilityLabel="Create a booking"
              onPress={() => setSheet("create")}
              style={{ marginTop: -22 }}
              innerStyle={[
                {
                  width: CENTER_BTN_SIZE,
                  height: CENTER_BTN_SIZE,
                  borderRadius: radius.pill,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: colors.accent,
                  borderWidth: 3.5,
                  borderColor: colors.background,
                },
                depthStyles.floating,
              ]}
            >
              <AppIcon name="plus" size={26} color={colors.accentForeground} />
            </ScalePressable>
          </View>

          {tabs.slice(2).map((tab) => (
            <DockTab
              key={tab.key}
              label={tab.label}
              icon={tab.icon}
              selected={active === tab.key}
              onPress={() => router.replace(tab.route)}
            />
          ))}
        </View>
      </View>

      <AppSheet
        visible={sheet === "create"}
        title="What are we planning?"
        caption="Choose a way to get out and explore."
        onClose={() => setSheet(null)}
      >
        <View style={{ gap: 10 }}>
          {sheetItems.map((item) => (
            <DockSheetItem
              key={item.title}
              icon={item.icon}
              title={item.title}
              detail={item.detail}
              onPress={() => {
                setSheet(null);
                router.push(item.route as never);
              }}
            />
          ))}
        </View>
      </AppSheet>

      <AppSheet
        visible={sheet === "help"}
        title="WhatsApp Trip Desk"
        caption="Sample concierge preview. No messages are sent from this prototype."
        onClose={() => setSheet(null)}
      >
        <View
          style={{
            borderRadius: radius.card,
            padding: space.inset,
            backgroundColor: colors.card,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: radius.pill,
                backgroundColor: colors.whatsapp,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="bubble" size={18} color={colors.imageText} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                Xplorwing Concierge · Bengaluru
              </BrandText>
              <BrandText variant="caption" tone="muted">
                {dark ? "24/7 trip support (sample)" : "Usually replies in 2 mins (sample)"}
              </BrandText>
            </View>
          </View>
        </View>
      </AppSheet>
    </>
  );
}

function DockTab({
  label,
  icon,
  selected,
  onPress,
}: {
  label: string;
  icon: string;
  selected: boolean;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const reduceMotion = useReduceMotion();
  const tint = selected ? colors.primary : colors.mutedForeground;
  const indicatorScale = useSharedValue(selected ? 1 : 0.72);
  const indicatorOpacity = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) {
      indicatorScale.value = 1;
      indicatorOpacity.value = selected ? 1 : 0;
      return;
    }
    indicatorScale.value = withSpring(selected ? 1 : 0.72, {
      duration: durations.card,
      dampingRatio: 0.82,
    });
    indicatorOpacity.value = withTiming(selected ? 1 : 0, {
      duration: durations.symbol,
    });
  }, [indicatorOpacity, indicatorScale, reduceMotion, selected]);

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: indicatorOpacity.value,
    transform: [{ scale: indicatorScale.value }],
  }));

  return (
    <ScalePressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{ flex: 1, height: "100%", justifyContent: "center" }}
      innerStyle={{
        width: "100%",
        height: 54,
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      <View
        style={{
          width: 44,
          height: 28,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: "absolute",
              width: 44,
              height: 28,
              borderRadius: radius.pill,
              backgroundColor: colors.softAccent,
            },
            indicatorStyle,
          ]}
        />
        <AppIcon name={icon} size={20} color={tint} />
      </View>
      <BrandText
        variant="nav"
        tone={selected ? "primary" : "muted"}
        numberOfLines={1}
        style={{
          fontSize: 10.5,
          lineHeight: 13,
          fontFamily: selected ? fonts.bold : fonts.medium,
          textAlign: "center",
        }}
      >
        {label}
      </BrandText>
    </ScalePressable>
  );
}

function DockSheetItem({
  icon,
  title,
  detail,
  onPress,
}: {
  icon: string;
  title: string;
  detail: string;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  return (
    <ScalePressable
      accessibilityRole="button"
      onPress={onPress}
      innerStyle={{
        minHeight: 64,
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        borderRadius: radius.card,
        paddingHorizontal: 14,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: radius.pill,
          backgroundColor: colors.secondary,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AppIcon name={icon} size={20} color={colors.primary} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
          {title}
        </BrandText>
        <BrandText variant="caption" tone="muted">
          {detail}
        </BrandText>
      </View>
      <AppIcon name="chevron.right" size={16} color={colors.mutedForeground} />
    </ScalePressable>
  );
}

export function MainScreenFrame({
  active,
  children,
}: {
  active: MainTab;
  children: ReactNode;
}) {
  const colors = useThemeColors();
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {children}
      <BottomDock active={active} />
    </KeyboardAvoidingView>
  );
}
