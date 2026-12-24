import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";

import {
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
  StatTile,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { durations, fonts, radius, space, useThemeColors } from "@/lib/theme";
import { hostListings, hostMetrics } from "@/mock/xplorwing";

export default function HostDashboardScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [addSheet, setAddSheet] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Host dashboard"
        subtitle="Sample host preview"
        rightIcon="plus"
        rightLabel="Add listing"
        onRightPress={() => setAddSheet(true)}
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
        <View style={{ flexDirection: "row", gap: 10 }}>
          {hostMetrics.map((m, idx) => (
            <StatTile
              key={m.id}
              label={m.label}
              value={m.value}
              note={m.note}
              highlight={idx === 2}
            />
          ))}
        </View>

        <View style={{ gap: 12 }}>
          <BrandText variant="section">Your listings</BrandText>
          {hostListings.map((item) => (
            <Card key={item.id}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <View
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: radius.control,
                    overflow: "hidden",
                    backgroundColor: colors.muted,
                  }}
                >
                  <Image
                    source={item.photo}
                    contentFit="cover"
                    cachePolicy="memory-disk"
                    transition={durations.symbol}
                    style={{ width: "100%", height: "100%" }}
                  />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <BrandText variant="nav" tone="muted">
                    {item.type}
                  </BrandText>
                  <BrandText variant="body" style={{ fontFamily: fonts.bold }} numberOfLines={1}>
                    {item.title}
                  </BrandText>
                  <BrandText variant="caption" tone="muted">
                    {item.price} · sample
                  </BrandText>
                </View>
                <Chip
                  label={item.status}
                  tone={item.status === "Live" ? "success" : "warning"}
                />
              </View>
            </Card>
          ))}
        </View>

        <Button icon="plus" onPress={() => setAddSheet(true)}>
          Add new listing
        </Button>
      </ScrollView>

      <BottomSheet
        visible={addSheet}
        title="Add a listing"
        caption="Prototype preview — listing creation is simulated."
        onClose={() => setAddSheet(false)}
      >
        <View style={{ gap: 12 }}>
          <Card>
            <BrandText variant="body" tone="muted">
              Choose from Homestay, Hotel, Resort, Self-drive Car, Bike, or Experience once connected to the backend.
            </BrandText>
          </Card>
          <Button onPress={() => setAddSheet(false)}>Got it</Button>
        </View>
      </BottomSheet>
    </View>
  );
}
