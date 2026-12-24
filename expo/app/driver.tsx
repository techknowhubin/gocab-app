import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";

import {
  AppIcon,
  BrandText,
  Button,
  Card,
  Chip,
  ScalePressable,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, space, useThemeColors } from "@/lib/theme";
import { driverTripAlert } from "@/mock/xplorwing";

const RING_SIZE = 74;
const STROKE = 6;
const RADIUS = (RING_SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function DriverPreviewScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [online, setOnline] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    driverTripAlert.countdownSeconds,
  );
  const [alertState, setAlertState] = useState<"pending" | "accepted" | "rejected">(
    "pending",
  );

  useEffect(() => {
    if (!online || alertState !== "pending") return;
    if (secondsLeft <= 0) {
      setAlertState("rejected");
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [online, alertState, secondsLeft]);

  const progress = secondsLeft / driverTripAlert.countdownSeconds;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  const resetAlert = () => {
    setSecondsLeft(driverTripAlert.countdownSeconds);
    setAlertState("pending");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader title="Driver preview" subtitle="Sample dispatch UI" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: space.margin,
          paddingTop: space.stack,
          paddingBottom: insets.bottom + 40,
          gap: space.group,
        }}
      >
        <ScalePressable
          accessibilityRole="switch"
          accessibilityState={{ checked: online }}
          onPress={() => {
            const next = !online;
            setOnline(next);
            if (next) resetAlert();
          }}
          innerStyle={{
            backgroundColor: online ? colors.accent : colors.card,
            borderRadius: 28,
            padding: space.group,
            borderWidth: 1,
            borderColor: online ? colors.accent : colors.border,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View className="gap-inline">
            <BrandText
              variant="eyebrow"
              style={{
                color: online ? colors.accentForeground : colors.mutedForeground,
                textTransform: "uppercase",
              }}
            >
              {online ? "YOU ARE ONLINE" : "YOU ARE OFFLINE"}
            </BrandText>
            <BrandText
              variant="title"
              style={{
                color: online ? colors.accentForeground : colors.foreground,
              }}
            >
              {online ? "Go Offline" : "Go Online"}
            </BrandText>
          </View>
          <View
            className="h-14 w-14 items-center justify-center rounded-full"
            style={{
              backgroundColor: online ? colors.forest : colors.muted,
            }}
          >
            <AppIcon
              name="power"
              size={26}
              color={online ? colors.accent : colors.mutedForeground}
            />
          </View>
        </ScalePressable>

        {online ? (
          <Card>
            <View className="flex-row items-center justify-between gap-item">
              <View className="flex-1 gap-inline">
                <Chip
                  label={driverTripAlert.service}
                  tone={
                    alertState === "accepted"
                      ? "success"
                      : alertState === "rejected"
                        ? "error"
                        : "warning"
                  }
                />
                <BrandText variant="display" className="mt-inline">
                  {driverTripAlert.fare}
                </BrandText>
                <BrandText variant="caption" tone="muted">
                  Sample fare · {driverTripAlert.pickupDistance}
                </BrandText>
              </View>

              <View
                className="items-center justify-center"
                style={{ width: RING_SIZE, height: RING_SIZE }}
              >
                <Svg width={RING_SIZE} height={RING_SIZE}>
                  <Circle
                    cx={RING_SIZE / 2}
                    cy={RING_SIZE / 2}
                    r={RADIUS}
                    stroke={colors.muted}
                    strokeWidth={STROKE}
                    fill="none"
                  />
                  <Circle
                    cx={RING_SIZE / 2}
                    cy={RING_SIZE / 2}
                    r={RADIUS}
                    stroke={alertState === "pending" ? colors.primary : colors.border}
                    strokeWidth={STROKE}
                    strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
                    fill="none"
                  />
                </Svg>
                <View
                  style={{
                    position: "absolute",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BrandText variant="bodyLarge" style={{ fontFamily: fonts.display }}>
                    {secondsLeft}s
                  </BrandText>
                </View>
              </View>
            </View>

            <View
              className="my-inset"
              style={{ height: 1, backgroundColor: colors.border }}
            />

            <View className="gap-stack">
              <View>
                <BrandText variant="nav" tone="muted">
                  PICKUP
                </BrandText>
                <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>
                  {driverTripAlert.pickupArea}
                </BrandText>
              </View>
              <View>
                <BrandText variant="nav" tone="muted">
                  DROP
                </BrandText>
                <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>
                  {driverTripAlert.dropArea}
                </BrandText>
              </View>
            </View>

            {alertState === "pending" ? (
              <View className="mt-inset flex-row gap-item">
                <View className="flex-1">
                  <Button
                    variant="danger"
                    icon="xmark"
                    onPress={() => setAlertState("rejected")}
                  >
                    Reject
                  </Button>
                </View>
                <View className="flex-1">
                  <Button
                    variant="accent"
                    icon="checkmark"
                    onPress={() => setAlertState("accepted")}
                  >
                    Accept
                  </Button>
                </View>
              </View>
            ) : (
              <View className="mt-inset gap-item">
                <BrandText
                  variant="body"
                  style={{
                    fontFamily: fonts.semibold,
                    color:
                      alertState === "accepted" ? colors.success : colors.error,
                  }}
                >
                  {alertState === "accepted"
                    ? "Sample trip accepted"
                    : "Alert dismissed"}
                </BrandText>
                <Button variant="secondary" onPress={resetAlert}>
                  Replay 15s alert
                </Button>
              </View>
            )}
          </Card>
        ) : (
          <Card>
            <BrandText variant="body" tone="muted">
              Toggle “Go Online” above to preview the 15-second trip alert card.
            </BrandText>
          </Card>
        )}
      </ScrollView>
    </View>
  );
}
