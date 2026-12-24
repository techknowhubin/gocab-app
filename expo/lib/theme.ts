import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

// Xplorwing's idea: a quiet Bangalore departure board, where the next trip is clear and the road out feels inviting.
// All visual tokens live here; global.css mirrors the color channels for NativeWind.
export const radius = { control: 14, card: 24, hero: 30, pill: 999 } as const;
export function innerRadius(outer: number, inset: number): number {
  return Math.max(0, outer - inset);
}

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

export const fonts = {
  display: "Syne_800ExtraBold",
  body: "DMSans_400Regular",
  medium: "DMSans_500Medium",
  semibold: "DMSans_600SemiBold",
  bold: "DMSans_700Bold",
} as const;

export const typeScale = {
  eyebrow: { size: 12, line: 16 },
  nav: { size: 11, line: 14 },
  caption: { size: 13, line: 18 },
  body: { size: 16, line: 23 },
  bodyLarge: { size: 18, line: 25 },
  section: { size: 21, line: 27 },
  title: { size: 27, line: 34 },
  display: { size: 34, line: 42 },
  price: { size: 23, line: 29 },
} as const;

export const metrics = {
  logoWidth: 166,
  logoHeight: 48,
  headerHeight: 56,
  dockHeight: 72,
  dockItemWidth: 60,
  dockButton: 56,
  helpButton: 48,
  heroCardHeight: 220,
  smallPhotoHeight: 104,
  listingPhotoHeight: 190,
  vehiclePhotoHeight: 78,
  packageHeroHeight: 280,
  iconSmall: 18,
  iconMedium: 22,
  iconLarge: 26,
  buttonHeight: 54,
} as const;

export const durations = {
  press: 240,
  card: 400,
  screen: 550,
  sheet: 420,
  symbol: 180,
  text: 220,
  shimmer: 950,
  entrance: 250,
  entranceStagger: 40,
  entranceFade: 120,
} as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#F7F8F5",
    foreground: "#17251B",
    card: "#FFFFFF",
    cardForeground: "#17251B",
    primary: "#0D2318",
    primaryForeground: "#FFFFFF",
    accent: "#E5F76D",
    accentForeground: "#0D2318",
    secondary: "#EDF0EA",
    secondaryForeground: "#17251B",
    muted: "#EEF1EC",
    mutedForeground: "#58685E",
    destructive: "#B4232F",
    destructiveForeground: "#FFFFFF",
    border: "#DEE4DD",
    input: "#FFFFFF",
    forest: "#0D2318",
    heroScrim: "rgba(13,35,24,0.88)",
    sheetScrim: "rgba(7,18,12,0.44)",
    imageText: "#FFFFFF",
    imageSubtext: "#E7EEE8",
    dockSurface: "rgba(255,255,255,0.96)",
    dockBorder: "rgba(13,35,24,0.08)",
    softAccent: "#F0F7C2",
  },
  dark: {
    background: "#101A14",
    foreground: "#F1F6F1",
    card: "#1B2820",
    cardForeground: "#F1F6F1",
    primary: "#E5F76D",
    primaryForeground: "#0D2318",
    accent: "#E5F76D",
    accentForeground: "#0D2318",
    secondary: "#25332A",
    secondaryForeground: "#E7EEE8",
    muted: "#243129",
    mutedForeground: "#B8C6BA",
    destructive: "#FF8A83",
    destructiveForeground: "#351315",
    border: "#344239",
    input: "#25332A",
    forest: "#0D2318",
    heroScrim: "rgba(13,35,24,0.9)",
    sheetScrim: "rgba(0,0,0,0.62)",
    imageText: "#FFFFFF",
    imageSubtext: "#E7EEE8",
    dockSurface: "rgba(27,40,32,0.97)",
    dockBorder: "rgba(241,246,241,0.12)",
    softAccent: "#34411D",
  },
} as const;

export const depth = {
  light: {
    card: { shadowColor: "#0D2318", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.08, shadowRadius: 18, elevation: 3 },
    floating: { shadowColor: "#0D2318", shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.12, shadowRadius: 22, elevation: 6 },
  },
  dark: {
    card: { shadowColor: "#FFFFFF", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0, elevation: 0 },
    floating: { shadowColor: "#FFFFFF", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0, elevation: 0 },
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

export function useDepthStyles() {
  return depth[useAppColorScheme()];
}

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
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
