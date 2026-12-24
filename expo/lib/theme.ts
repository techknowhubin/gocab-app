import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

// Xplorwing design system — aligned with the web app (Plus Jakarta Sans, crisp white / deep forest green, chartreuse accent).
// All visual tokens live here; global.css mirrors the RGB channels for NativeWind.
export const radius = { control: 14, card: 24, hero: 28, pill: 999 } as const;
export function innerRadius(outer: number, inset: number): number {
  return Math.max(0, outer - inset);
}

// Spacing steps in pt; mirrored in tailwind.config.ts.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 28, pause: 44, hero: 96 } as const;

export const fonts = {
  display: "PlusJakartaSans_800ExtraBold",
  bold: "PlusJakartaSans_700Bold",
  semibold: "PlusJakartaSans_600SemiBold",
  medium: "PlusJakartaSans_500Medium",
  body: "PlusJakartaSans_400Regular",
} as const;

export const typeScale = {
  eyebrow: { size: 11, line: 14 },
  nav: { size: 11, line: 14 },
  caption: { size: 13, line: 18 },
  body: { size: 15, line: 22 },
  bodyLarge: { size: 17, line: 23 },
  section: { size: 19, line: 25 },
  title: { size: 26, line: 32 },
  display: { size: 30, line: 36 },
  price: { size: 21, line: 26 },
} as const;

export const metrics = {
  logoWidth: 146,
  logoHeight: 40,
  headerHeight: 52,
  dockHeight: 68,
  dockItemWidth: 60,
  dockButton: 56,
  helpButton: 46,
  heroCardHeight: 248,
  smallPhotoHeight: 118,
  listingPhotoHeight: 190,
  vehiclePhotoHeight: 78,
  packageHeroHeight: 280,
  iconSmall: 18,
  iconMedium: 22,
  iconLarge: 24,
  buttonHeight: 52,
} as const;

export const durations = {
  press: 200,
  card: 360,
  screen: 500,
  sheet: 380,
  symbol: 180,
  text: 200,
  shimmer: 950,
  entrance: 240,
  entranceStagger: 40,
  entranceFade: 120,
} as const;

export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — matches D:\AntiGravity-Workspace\wings\src\index.css
export const palette = {
  light: {
    background: "#FFFFFF",
    foreground: "#003320",
    card: "#FFFFFF",
    cardForeground: "#003320",
    primary: "#005445",
    primaryForeground: "#FFFFFF",
    accent: "#E5F76D",
    accentForeground: "#003320",
    secondary: "#EFF4F1",
    secondaryForeground: "#003320",
    muted: "#F4F7F5",
    mutedForeground: "#4D665B",
    destructive: "#DC2626",
    destructiveForeground: "#FFFFFF",
    border: "#D8E4DF",
    input: "#FFFFFF",
    forest: "#0D2318",
    brandGreen: "#005445",
    heroScrim: "rgba(0,32,24,0.88)",
    sheetScrim: "rgba(0,22,16,0.45)",
    imageText: "#FFFFFF",
    imageSubtext: "#E6EFEA",
    dockSurface: "rgba(255,255,255,0.97)",
    dockBorder: "rgba(0,51,32,0.09)",
    softAccent: "#F1F9C3",
    success: "#15803D",
    successSoft: "#E6F6EC",
    warning: "#B45309",
    warningSoft: "#FEF3C7",
    error: "#DC2626",
    errorSoft: "#FEECEC",
    gold: "#B45309",
    goldSoft: "#FEF3C7",
    goldBorder: "rgba(217,119,6,0.32)",
    whatsapp: "#1E8E4E",
  },
  dark: {
    background: "#041A15",
    foreground: "#F8FAF9",
    card: "#0A2922",
    cardForeground: "#F8FAF9",
    primary: "#E5F76D",
    primaryForeground: "#003320",
    accent: "#E5F76D",
    accentForeground: "#003320",
    secondary: "#10372F",
    secondaryForeground: "#EDF5F1",
    muted: "#0F322A",
    mutedForeground: "#9AC2B6",
    destructive: "#F87171",
    destructiveForeground: "#351315",
    border: "#18463B",
    input: "#0F322A",
    forest: "#0D2318",
    brandGreen: "#005445",
    heroScrim: "rgba(4,26,21,0.92)",
    sheetScrim: "rgba(0,0,0,0.65)",
    imageText: "#FFFFFF",
    imageSubtext: "#E6EFEA",
    dockSurface: "rgba(10,41,34,0.97)",
    dockBorder: "rgba(229,247,109,0.12)",
    softAccent: "#2A3918",
    success: "#4ADE80",
    successSoft: "#0E3524",
    warning: "#FCD34D",
    warningSoft: "#36270B",
    error: "#FCA5A5",
    errorSoft: "#3D181A",
    gold: "#FCD34D",
    goldSoft: "#2E2308",
    goldBorder: "rgba(252,211,77,0.30)",
    whatsapp: "#2EB86A",
  },
} as const;

export const depth = {
  light: {
    card: {
      shadowColor: "#003320",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
      elevation: 2,
    },
    floating: {
      shadowColor: "#003320",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.12,
      shadowRadius: 22,
      elevation: 6,
    },
  },
  dark: {
    card: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
      elevation: 2,
    },
    floating: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.5,
      shadowRadius: 18,
      elevation: 6,
    },
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

export function useDepthStyles() {
  return depth[useAppColorScheme()];
}

export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
