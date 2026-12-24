import { useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useToastClearance } from "@/lib/toast-clearance";
import { fonts, metrics, radius, space, useAppColorScheme, useDepthStyles, useThemeColors } from "@/lib/theme";

import { AppIcon, AppSheet, BrandText, ScalePressable } from "./Primitives";

export type MainTab = "explore" | "bookings" | "offers" | "profile";

const tabs: { key: MainTab; label: string; icon: string; route: "/" | "/bookings" | "/offers" | "/profile" }[] = [
  { key: "explore", label: "Home", icon: "house.fill", route: "/" },
  { key: "bookings", label: "Bookings", icon: "calendar", route: "/bookings" },
  { key: "offers", label: "Offers", icon: "tag.fill", route: "/offers" },
  { key: "profile", label: "Profile", icon: "person.circle", route: "/profile" },
];

function BottomDock({ active }: { active: MainTab }) {
  const [sheet, setSheet] = useState<"create" | "help" | null>(null);
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const dark = useAppColorScheme() === "dark";
  useToastClearance(metrics.dockHeight + space.group + insets.bottom);
  const shellStyle = {
    position: "absolute" as const,
    left: space.margin,
    right: space.margin,
    bottom: Math.max(insets.bottom, space.stack) + space.stack,
    height: metrics.dockHeight,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.dockBorder,
    backgroundColor: colors.dockSurface,
    ...depthStyles.floating,
  };
  const sheetItems = sheet === "create"
    ? [
        { title: "Cab", detail: "Local, airport or outstation", icon: "car", route: "/cab" as const },
        { title: "Package", detail: "A ready-made getaway", icon: "briefcase", route: "/package" as const },
        { title: "Stay", detail: "Homestays near Bengaluru", icon: "house", route: "/stays" as const },
        { title: "Rental", detail: "Self-drive cars and bikes", icon: "car", route: "/stays" as const },
      ]
    : [];

  return (
    <>
      <View className="absolute left-margin right-margin z-20 flex-row items-center justify-between rounded-full px-stack" style={shellStyle} accessibilityRole="tablist">
        {tabs.slice(0, 2).map((tab) => <DockTab key={tab.key} label={tab.label} icon={tab.icon} route={tab.route} selected={active === tab.key} onPress={() => router.replace(tab.route)} />)}
        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Create a booking"
          onPress={() => setSheet("create")}
          className="min-h-[56px] min-w-[56px] items-center justify-center rounded-full bg-accent active:bg-accent"
          innerClassName="min-h-[56px] min-w-[56px] items-center justify-center rounded-full"
          innerStyle={{ backgroundColor: colors.accent, ...depthStyles.floating }}
        >
          <AppIcon name="plus" size={metrics.iconLarge} color={colors.accentForeground} />
        </ScalePressable>
        {tabs.slice(2).map((tab) => <DockTab key={tab.key} label={tab.label} icon={tab.icon} route={tab.route} selected={active === tab.key} onPress={() => router.replace(tab.route)} />)}
      </View>

      <ScalePressable
        accessibilityRole="button"
        accessibilityLabel="WhatsApp help (sample)"
        onPress={() => setSheet("help")}
        className="absolute right-margin z-20 min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-card active:bg-secondary"
        style={{ bottom: Math.max(insets.bottom, space.stack) + metrics.dockHeight + space.group }}
        innerClassName="min-h-[48px] min-w-[48px] flex-row items-center justify-center gap-stack rounded-full px-inset"
        innerStyle={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, ...depthStyles.card }}
      >
        <AppIcon name="bubble" color={dark ? colors.primary : colors.forest} size={metrics.iconMedium} />
        <BrandText variant="caption" style={{ fontFamily: fonts.semibold }}>WhatsApp</BrandText>
      </ScalePressable>

      <AppSheet
        visible={sheet === "create"}
        title="What are we planning?"
        caption="Choose a way to get out and explore."
        onClose={() => setSheet(null)}
      >
        <View className="gap-stack">
          {sheetItems.map((item) => (
            <DockSheetItem key={item.title} {...item} onPress={() => { setSheet(null); router.push(item.route); }} />
          ))}
        </View>
      </AppSheet>

      <AppSheet
        visible={sheet === "help"}
        title="A little help goes a long way"
        caption="WhatsApp support is shown here as a sample. No messages are sent from this prototype."
        onClose={() => setSheet(null)}
      >
        <View className="rounded-card bg-card p-inset">
          <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>Your trip team</BrandText>
          <BrandText variant="caption" tone="muted" className="mt-stack">Connect a WhatsApp business number when you’re ready to offer live support.</BrandText>
        </View>
      </AppSheet>
    </>
  );
}

function DockTab({
  label,
  icon,
  route: _route,
  selected,
  onPress,
}: {
  label: string;
  icon: string;
  route: "/" | "/bookings" | "/offers" | "/profile";
  selected: boolean;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const tint = selected ? colors.primary : colors.mutedForeground;
  return (
    <ScalePressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      className="min-h-[56px] min-w-[52px] flex-1 items-center justify-center rounded-full active:bg-secondary"
      innerClassName="min-h-[56px] min-w-[52px] flex-1 items-center justify-center gap-inline rounded-full"
    >
      <AppIcon name={icon} size={metrics.iconMedium} color={tint} />
      <BrandText variant="nav" tone={selected ? "primary" : "muted"}>{label}</BrandText>
    </ScalePressable>
  );
}

function DockSheetItem({ icon, title, detail, onPress }: { icon: string; title: string; detail: string; onPress: () => void }) {
  const colors = useThemeColors();
  return (
    <ScalePressable accessibilityRole="button" onPress={onPress} className="min-h-[64px] rounded-card active:bg-secondary" innerClassName="min-h-[64px] flex-row items-center gap-inset rounded-card px-inset" innerStyle={{ backgroundColor: colors.card }}>
      <View className="h-11 w-11 items-center justify-center rounded-full bg-muted">
        <AppIcon name={icon} size={metrics.iconMedium} color={colors.primary} />
      </View>
      <View className="flex-1 gap-inline">
        <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>{title}</BrandText>
        <BrandText variant="caption" tone="muted">{detail}</BrandText>
      </View>
      <AppIcon name="chevron.right" size={metrics.iconSmall} color={colors.mutedForeground} />
    </ScalePressable>
  );
}

export function MainScreenFrame({ active, children }: { active: MainTab; children: ReactNode }) {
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