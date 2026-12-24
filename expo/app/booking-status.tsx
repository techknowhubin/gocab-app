import { useState } from "react";
import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
  StatusTimeline,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, space, useThemeColors } from "@/lib/theme";
import { activeDriver, bookingTimelineSteps } from "@/mock/xplorwing";

export default function BookingStatusScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [stepIndex, setStepIndex] = useState(1);
  const [sheet, setSheet] = useState<"share" | "cancel" | null>(null);
  const [cancelled, setCancelled] = useState(false);

  const advanceStep = () => {
    setStepIndex((prev) => (prev < bookingTimelineSteps.length - 1 ? prev + 1 : 0));
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Booking status"
        subtitle={`ID · ${activeDriver.bookingId}`}
        rightIcon="square.and.arrow.up"
        rightLabel="Share trip"
        onRightPress={() => setSheet("share")}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: space.margin,
          paddingTop: space.stack,
          paddingBottom: insets.bottom + 40,
          gap: space.group,
        }}
      >
        <Card>
          <View className="flex-row items-center justify-between gap-item">
            <View className="flex-1 gap-inline">
              <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
                PICKUP OTP
              </BrandText>
              <BrandText variant="display" style={{ letterSpacing: 4 }}>
                {activeDriver.otp}
              </BrandText>
              <BrandText variant="caption" tone="muted">
                Share with driver only at pickup
              </BrandText>
            </View>
            <Chip
              label={cancelled ? "Cancelled" : activeDriver.eta}
              tone={cancelled ? "error" : "success"}
              icon={cancelled ? "xmark.circle" : "clock"}
            />
          </View>
        </Card>

        <Card>
          <View className="flex-row items-center gap-item">
            <View
              className="h-14 w-14 items-center justify-center rounded-full"
              style={{ backgroundColor: colors.forest }}
            >
              <BrandText
                variant="bodyLarge"
                style={{ color: colors.accent, fontFamily: fonts.display }}
              >
                AR
              </BrandText>
            </View>
            <View className="flex-1 gap-inline">
              <View className="flex-row items-center gap-stack">
                <BrandText variant="bodyLarge" style={{ fontFamily: fonts.bold }}>
                  {activeDriver.name}
                </BrandText>
                <View className="flex-row items-center gap-inline">
                  <AppIcon name="star.fill" size={14} color={colors.warning} />
                  <BrandText variant="caption" style={{ fontFamily: fonts.semibold }}>
                    {activeDriver.rating}
                  </BrandText>
                </View>
              </View>
              <BrandText variant="caption" tone="muted">
                {activeDriver.vehicle}
              </BrandText>
              <BrandText variant="caption" style={{ fontFamily: fonts.semibold }}>
                {activeDriver.plate} · {activeDriver.trips}
              </BrandText>
            </View>
          </View>
          <View
            className="my-item"
            style={{ height: 1, backgroundColor: colors.border }}
          />
          <View className="gap-inline">
            <BrandText variant="nav" tone="muted">
              {activeDriver.pickup}
            </BrandText>
            <BrandText variant="caption" style={{ fontFamily: fonts.semibold }}>
              → {activeDriver.drop}
            </BrandText>
          </View>
        </Card>

        <Card>
          <View className="mb-item flex-row items-center justify-between">
            <BrandText variant="section">Live trip progress</BrandText>
            <Chip
              label={
                stepIndex === bookingTimelineSteps.length - 1
                  ? "Restart"
                  : "Next step"
              }
              onPress={advanceStep}
              icon="arrow.right"
            />
          </View>
          <StatusTimeline steps={bookingTimelineSteps} activeIndex={stepIndex} />
        </Card>

        <View className="flex-row gap-item">
          <View className="flex-1">
            <Button
              variant="secondary"
              icon="square.and.arrow.up"
              onPress={() => setSheet("share")}
            >
              Share trip
            </Button>
          </View>
          <View className="flex-1">
            <Button
              variant="danger"
              icon="xmark.circle"
              onPress={() => setSheet("cancel")}
              disabled={cancelled}
            >
              {cancelled ? "Cancelled" : "Cancel"}
            </Button>
          </View>
        </View>
      </ScrollView>

      <BottomSheet
        visible={sheet === "share"}
        title="Share live trip"
        caption="Sample link generated locally for this prototype."
        onClose={() => setSheet(null)}
      >
        <View className="gap-item">
          <Card>
            <BrandText variant="caption" tone="muted">
              TRACKING LINK (SAMPLE)
            </BrandText>
            <BrandText
              variant="body"
              style={{ fontFamily: fonts.semibold, marginTop: 4 }}
            >
              xplorwing.in/trip/{activeDriver.bookingId}
            </BrandText>
          </Card>
          <Button onPress={() => setSheet(null)}>Done</Button>
        </View>
      </BottomSheet>

      <BottomSheet
        visible={sheet === "cancel"}
        title="Cancel this trip?"
        caption="This only updates the local mock screen."
        onClose={() => setSheet(null)}
      >
        <View className="gap-item">
          <Button
            variant="danger"
            onPress={() => {
              setCancelled(true);
              setSheet(null);
            }}
          >
            Yes, cancel trip
          </Button>
          <Button variant="secondary" onPress={() => setSheet(null)}>
            Keep booking
          </Button>
          <Button
            variant="forest"
            onPress={() => {
              setSheet(null);
              router.replace("/");
            }}
          >
            Back to Home
          </Button>
        </View>
      </BottomSheet>
    </View>
  );
}
