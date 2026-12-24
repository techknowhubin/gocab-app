import { useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useToastClearance } from "@/lib/toast-clearance";
import {
  fonts,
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
const QR_BTN_SIZE = 66;

function BottomDock({ active }: { active: MainTab }) {
  const [sheet, setSheet] = useState<"help" | null>(null);
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const dark = useAppColorScheme() === "dark";
  const bottomOffset = Math.max(insets.bottom, 12);

  useToastClearance(DOCK_HEIGHT + bottomOffset + space.group + 12);

  return (
    <>
      {/* Floating Help Pill */}
      <View
        pointerEvents="box-none"
        style={{
          position: "absolute",
          right: space.margin,
          bottom: bottomOffset + DOCK_HEIGHT + 22,
          zIndex: 25,
        }}
      >
        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="WhatsApp help (sample)"
          onPress={() => setSheet("help")}
          innerStyle={[
            {
              height: 40,
              borderRadius: radius.pill,
              paddingHorizontal: 13,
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
          <AppIcon name="bubble" color={colors.imageText} size={15} />
          <BrandText
            variant="caption"
            numberOfLines={1}
            style={{
              color: colors.imageText,
              fontFamily: fonts.bold,
              fontSize: 12.5,
              lineHeight: 15,
            }}
          >
            Help
          </BrandText>
        </ScalePressable>
      </View>

      {/* Fixed Pill Bottom Dock */}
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
        {/* Background Dock Bar */}
        <View
          accessibilityRole="tablist"
          style={[
            {
              width: "100%",
              height: DOCK_HEIGHT,
              borderRadius: radius.pill,
              backgroundColor: colors.forest,
              borderWidth: dark ? 1 : 0,
              borderColor: dark ? colors.dockBorder : "transparent",
              flexDirection: "row",
              alignItems: "center",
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

          {/* Fixed Center Spacer matching the overlaying QR button */}
          <View style={{ width: QR_BTN_SIZE + 6 }} />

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

        {/* Oversized Overlaying Center QR Scanner Button */}
        <View
          pointerEvents="box-none"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: DOCK_HEIGHT - QR_BTN_SIZE / 2 - 6,
            alignItems: "center",
            justifyContent: "center",
            zIndex: 30,
          }}
        >
          <ScalePressable
            accessibilityRole="button"
            accessibilityLabel="Scan QR code for check-in or partner referral"
            onPress={() => router.push("/scan")}
            innerStyle={[
              {
                width: QR_BTN_SIZE,
                height: QR_BTN_SIZE,
                borderRadius: radius.pill,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.accent,
                borderWidth: 4,
                borderColor: colors.background,
              },
              depthStyles.floating,
            ]}
          >
            <AppIcon name="qrcode" size={30} color={colors.accentForeground} />
          </ScalePressable>
        </View>
      </View>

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
  const iconColor = selected ? colors.accent : "rgba(255,255,255,0.68)";
  const textColor = selected ? colors.accent : "rgba(255,255,255,0.68)";

  return (
    <ScalePressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{ flex: 1, height: DOCK_HEIGHT, justifyContent: "center" }}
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
          width: 40,
          height: 28,
          borderRadius: radius.pill,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "transparent",
        }}
      >
        <AppIcon name={icon} size={20} color={iconColor} />
      </View>
      <BrandText
        variant="nav"
        numberOfLines={1}
        style={{
          color: textColor,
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
