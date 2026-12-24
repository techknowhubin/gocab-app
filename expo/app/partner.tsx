import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
  StatTile,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, space, useThemeColors } from "@/lib/theme";
import { partnerBookings, partnerEarnings } from "@/mock/xplorwing";

export default function PartnerDashboardScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [shared, setShared] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader title="Partner dashboard" subtitle="Sample earnings" />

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
          <View className="flex-row items-center gap-inset">
            <View
              className="h-24 w-24 items-center justify-center rounded-card"
              style={{
                backgroundColor: colors.muted,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <AppIcon name="qrcode" size={54} color={colors.foreground} />
            </View>
            <View className="flex-1 gap-stack">
              <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
                PARTNER QR PLACEHOLDER
              </BrandText>
              <BrandText variant="bodyLarge" style={{ fontFamily: fonts.bold }}>
                Share your booking link
              </BrandText>
              <Button
                icon="square.and.arrow.up"
                onPress={() => setShared(true)}
              >
                Share link
              </Button>
            </View>
          </View>
        </Card>

        <View className="gap-item">
          <BrandText variant="section">Earnings</BrandText>
          <View className="flex-row gap-stack">
            {partnerEarnings.map((tile, i) => (
              <StatTile
                key={tile.id}
                label={tile.label}
                value={tile.value}
                note={tile.note}
                highlight={i === 2}
              />
            ))}
          </View>
        </View>

        <View className="gap-item">
          <BrandText variant="section">Bookings</BrandText>
          <View className="gap-stack">
            {partnerBookings.map((row) => (
              <Card key={row.id}>
                <View className="flex-row items-center justify-between gap-item">
                  <View className="gap-inline">
                    <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                      {row.id} · {row.service}
                    </BrandText>
                    <BrandText variant="caption" tone="muted">
                      {row.date}
                    </BrandText>
                  </View>
                  <View className="items-end gap-inline">
                    <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                      {row.value}
                    </BrandText>
                    <Chip
                      label={row.status}
                      tone={
                        row.status === "Paid"
                          ? "success"
                          : row.status === "Approved"
                            ? "default"
                            : "warning"
                      }
                    />
                  </View>
                </View>
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomSheet
        visible={shared}
        title="Partner link copied"
        caption="Sample link ready to share."
        onClose={() => setShared(false)}
      >
        <View className="gap-item">
          <Card>
            <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>
              xplorwing.in/p/sample-partner
            </BrandText>
          </Card>
          <Button onPress={() => setShared(false)}>Done</Button>
        </View>
      </BottomSheet>
    </View>
  );
}
