import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

import {
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { durations, fonts, radius, space, useThemeColors } from "@/lib/theme";
import { flocksList } from "@/mock/xplorwing";

const filters = ["All", "Ride", "Group trip", "Heritage"] as const;

export default function FlocksScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [sheet, setSheet] = useState<string | null>(null);

  const visible = useMemo(() => {
    if (filter === "All") return flocksList;
    return flocksList.filter((f) => f.tag === filter);
  }, [filter]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Flocks & Groups"
        subtitle="Organizer preview · sample trips"
        rightIcon="plus"
        rightLabel="Propose flock"
        onRightPress={() => setSheet("Propose a flock")}
      />

      <View style={{ paddingHorizontal: space.margin, paddingBottom: 12 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {filters.map((item) => (
            <Chip
              key={item}
              label={item}
              selected={filter === item}
              onPress={() => setFilter(item)}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: space.margin,
          paddingTop: 4,
          paddingBottom: insets.bottom + 40,
          gap: 16,
        }}
      >
        {visible.map((flock) => {
          const pct = Math.round((flock.joined / flock.capacity) * 100);
          return (
            <Card key={flock.id} style={{ padding: 0, overflow: "hidden" }}>
              <View style={{ height: 158, backgroundColor: colors.forest }}>
                <Image
                  source={flock.photo}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                  transition={durations.symbol}
                  style={StyleSheet.absoluteFill}
                />
                <LinearGradient
                  colors={["transparent", colors.heroScrim]}
                  locations={[0.25, 1]}
                  style={StyleSheet.absoluteFill}
                />
                <View style={{ padding: 14, flex: 1, justifyContent: "space-between" }}>
                  <View style={{ alignSelf: "flex-start" }}>
                    <View
                      style={{
                        backgroundColor: colors.accent,
                        borderRadius: radius.pill,
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                      }}
                    >
                      <BrandText
                        variant="eyebrow"
                        style={{ color: colors.accentForeground, textTransform: "uppercase" }}
                      >
                        {flock.tag}
                      </BrandText>
                    </View>
                  </View>
                  <View>
                    <BrandText variant="section" tone="inverse">
                      {flock.title}
                    </BrandText>
                    <BrandText variant="caption" tone="inverseMuted">
                      {flock.destination} · {flock.date}
                    </BrandText>
                  </View>
                </View>
              </View>

              <View style={{ padding: 14, gap: 10 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <BrandText variant="caption" tone="muted">
                    {flock.joined} / {flock.capacity} spots filled
                  </BrandText>
                  <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                    {flock.price} · sample
                  </BrandText>
                </View>
                <View
                  style={{
                    height: 6,
                    borderRadius: radius.pill,
                    backgroundColor: colors.secondary,
                    overflow: "hidden",
                  }}
                >
                  <View
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      borderRadius: radius.pill,
                      backgroundColor: colors.brandGreen,
                    }}
                  />
                </View>
                <Button
                  variant="secondary"
                  onPress={() => setSheet(flock.title)}
                >
                  View flock
                </Button>
              </View>
            </Card>
          );
        })}
      </ScrollView>

      <BottomSheet
        visible={sheet !== null}
        title={sheet ?? ""}
        caption="Prototype preview — group trip actions are local only."
        onClose={() => setSheet(null)}
      >
        <View style={{ gap: 12 }}>
          <Card>
            <BrandText variant="body" tone="muted">
              {sheet === "Propose a flock"
                ? "Create community rides, weekend escapes, and curated group departures once connected to live data."
                : "Flock seat reservations and organizer chat will appear here in production."}
            </BrandText>
          </Card>
          <Button onPress={() => setSheet(null)}>Close</Button>
        </View>
      </BottomSheet>
    </View>
  );
}
