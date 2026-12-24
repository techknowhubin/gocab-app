import { useEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from "expo-camera";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
  ScalePressable,
} from "@/components/xplorwing/Components";
import { useReduceMotion } from "@/lib/motion";
import { recordLocalCheckIn, savePartnerReferralCode } from "@/lib/qrPersistence";
import {
  DEMO_QR_SAMPLES,
  parseXplorwingQR,
  type ParsedQRAction,
} from "@/lib/qrRouter";
import { fonts, radius, space, useThemeColors } from "@/lib/theme";

const FRAME_SIZE = 248;

export default function ScanQRScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const reduceMotion = useReduceMotion();
  const [permission, requestPermission] = useCameraPermissions();
  const [torch, setTorch] = useState(false);
  const [scannedAction, setScannedAction] = useState<ParsedQRAction | null>(null);

  const lineY = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    lineY.value = withRepeat(
      withTiming(FRAME_SIZE - 24, { duration: 1800 }),
      -1,
      true,
    );
    return () => cancelAnimation(lineY);
  }, [lineY, reduceMotion]);

  const scanLineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: lineY.value }],
  }));

  const handleScanData = (raw: string) => {
    if (scannedAction) return;
    setScannedAction(parseXplorwingQR(raw));
  };

  const onBarcodeScanned = (result: BarcodeScanningResult) => {
    if (!result.data) return;
    handleScanData(result.data);
  };

  const triggerAction = async () => {
    if (scannedAction?.kind === "partner_referral" && scannedAction.code) {
      await savePartnerReferralCode(scannedAction.code);
    }
    if (scannedAction?.kind === "checkin" && scannedAction.code) {
      await recordLocalCheckIn(scannedAction.code, scannedAction.raw);
    }
    const route = scannedAction?.route;
    setScannedAction(null);
    if (route) {
      router.replace(route as never);
    }
  };

  const canShowCamera =
    permission?.granted === true && Platform.OS !== "web";

  return (
    <View style={{ flex: 1, backgroundColor: colors.forest }}>
      {/* Live Camera Preview on Native when permission granted */}
      {canShowCamera ? (
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          enableTorch={torch}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={scannedAction ? undefined : onBarcodeScanned}
        />
      ) : null}

      {/* Soft dark vignette overlay */}
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: canShowCamera ? "rgba(0,22,16,0.38)" : colors.forest },
        ]}
      />

      {/* Top Bar */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: space.margin,
          paddingTop: insets.top + space.stack,
        }}
      >
        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Close scanner"
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
          innerStyle={{
            width: 42,
            height: 42,
            borderRadius: radius.pill,
            backgroundColor: "rgba(255,255,255,0.16)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AppIcon name="xmark" size={20} color={colors.imageText} />
        </ScalePressable>

        <BrandText variant="bodyLarge" tone="inverse" style={{ fontFamily: fonts.bold }}>
          Scan & Check In
        </BrandText>

        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel="Toggle flashlight"
          onPress={() => setTorch((t) => !t)}
          innerStyle={{
            width: 42,
            height: 42,
            borderRadius: radius.pill,
            backgroundColor: torch ? colors.accent : "rgba(255,255,255,0.16)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AppIcon
            name="bolt"
            size={20}
            color={torch ? colors.accentForeground : colors.imageText}
          />
        </ScalePressable>
      </View>

      {/* Center Viewfinder */}
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: space.margin,
          gap: 20,
        }}
      >
        <View
          style={{
            width: FRAME_SIZE,
            height: FRAME_SIZE,
            borderRadius: 28,
            borderWidth: 2,
            borderColor: "rgba(229,247,109,0.55)",
            backgroundColor: canShowCamera ? "transparent" : "rgba(255,255,255,0.04)",
            overflow: "hidden",
            padding: 10,
          }}
        >
          {/* Animated Scan Line */}
          <Animated.View
            style={[
              {
                height: 3,
                borderRadius: radius.pill,
                backgroundColor: colors.accent,
                opacity: 0.9,
              },
              scanLineStyle,
            ]}
          />

          {!canShowCamera ? (
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                paddingHorizontal: 16,
              }}
            >
              <AppIcon name="qrcode" size={56} color={colors.accent} />
              <BrandText
                variant="caption"
                tone="inverseMuted"
                style={{ textAlign: "center" }}
              >
                {Platform.OS === "web"
                  ? "Use a phone with Expo Go for live camera scanning, or test a demo QR below."
                  : permission?.granted === false
                    ? "Camera permission is needed to scan QR codes."
                    : "Tap below to enable camera scanning."}
              </BrandText>
              {Platform.OS !== "web" && !permission?.granted ? (
                <Button variant="accent" onPress={() => void requestPermission()}>
                  Allow camera
                </Button>
              ) : null}
            </View>
          ) : null}
        </View>

        <View style={{ alignItems: "center", gap: 4 }}>
          <BrandText variant="body" tone="inverse" style={{ fontFamily: fonts.bold }}>
            Point at any Xplorwing QR code
          </BrandText>
          <BrandText
            variant="caption"
            tone="inverseMuted"
            style={{ textAlign: "center", maxWidth: 290 }}
          >
            Check in at water centers, restaurants, stays, or scan a partner referral QR.
          </BrandText>
        </View>
      </View>

      {/* Bottom Demo Quick Triggers (for web / desktop testing) */}
      <View
        style={{
          paddingHorizontal: space.margin,
          paddingBottom: Math.max(insets.bottom, 20),
          gap: 10,
        }}
      >
        <BrandText
          variant="eyebrow"
          tone="inverseMuted"
          style={{ textAlign: "center", textTransform: "uppercase", letterSpacing: 0.8 }}
        >
          Try a sample QR scan
        </BrandText>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          {DEMO_QR_SAMPLES.map((sample) => (
            <ScalePressable
              key={sample.label}
              accessibilityRole="button"
              onPress={() => handleScanData(sample.value)}
              innerStyle={{
                height: 38,
                paddingHorizontal: 14,
                borderRadius: radius.pill,
                backgroundColor: "rgba(255,255,255,0.14)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.22)",
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
            >
              <AppIcon name="qrcode" size={14} color={colors.accent} />
              <BrandText
                variant="caption"
                style={{ color: colors.imageText, fontFamily: fonts.semibold }}
              >
                {sample.label}
              </BrandText>
            </ScalePressable>
          ))}
        </View>
      </View>

      {/* Parsed QR Action Sheet */}
      <BottomSheet
        visible={scannedAction !== null}
        title={scannedAction?.title ?? ""}
        caption={scannedAction?.subtitle}
        onClose={() => setScannedAction(null)}
      >
        {scannedAction ? (
          <View style={{ gap: 12 }}>
            <Card>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <Chip
                  label={scannedAction.badge}
                  tone={
                    scannedAction.kind === "checkin"
                      ? "success"
                      : scannedAction.kind === "partner_referral"
                        ? "warning"
                        : "default"
                  }
                />
                {scannedAction.code ? (
                  <BrandText variant="caption" style={{ fontFamily: fonts.bold }}>
                    {scannedAction.code}
                  </BrandText>
                ) : null}
              </View>
              <BrandText variant="nav" tone="muted" numberOfLines={2} style={{ marginTop: 8 }}>
                {scannedAction.raw}
              </BrandText>
            </Card>
            <Button onPress={triggerAction} icon="arrow.right">
              {scannedAction.actionLabel}
            </Button>
            <Button variant="secondary" onPress={() => setScannedAction(null)}>
              Scan again
            </Button>
          </View>
        ) : null}
      </BottomSheet>
    </View>
  );
}
