import { Linking, Platform } from "react-native";

/**
 * Lightweight, Expo-Go-safe map deep-link helper.
 * Opens native Google Maps / Apple Maps directly for route preview and navigation
 * without bloating the bundle or requiring native build keys.
 */
export async function openRouteInMaps(origin: string, destination: string): Promise<void> {
  const o = encodeURIComponent(origin.trim() || "Bengaluru, Karnataka");
  const d = encodeURIComponent(destination.trim() || "Kempegowda International Airport");
  const url =
    Platform.OS === "ios"
      ? `https://maps.apple.com/?saddr=${o}&daddr=${d}&dirflg=d`
      : `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}&travelmode=driving`;

  try {
    await Linking.openURL(url);
  } catch {
    // non-fatal on simulators without maps installed
  }
}

export async function openLocationInMaps(lat: number, lng: number, label: string): Promise<void> {
  const q = encodeURIComponent(label);
  const url =
    Platform.OS === "ios"
      ? `https://maps.apple.com/?ll=${lat},${lng}&q=${q}`
      : `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  try {
    await Linking.openURL(url);
  } catch {
    // non-fatal
  }
}
