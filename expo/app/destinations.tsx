import { useMemo, useState } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  BrandText,
  Chip,
  PhotoCard,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { space, useThemeColors } from "@/lib/theme";
import { popularDestinations } from "@/mock/xplorwing";

const filters = ["All", "Karnataka", "Kerala", "Tamil Nadu", "Heritage"] as const;

export default function DestinationsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const { width } = useWindowDimensions();
  const cardWidth = Math.floor((width - space.margin * 2 - 12) / 2);
  const [selected, setSelected] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(() => {
    if (selected === "All") return popularDestinations;
    if (selected === "Heritage") {
      return popularDestinations.filter((d) =>
        d.tag.toLowerCase().includes("heritage") || d.tag.toLowerCase().includes("royal"),
      );
    }
    return popularDestinations.filter((d) => d.state === selected);
  }, [selected]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Destinations"
        subtitle="Explore India from Bengaluru"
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
              selected={selected === item}
              onPress={() => setSelected(item)}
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
          gap: 14,
        }}
      >
        <BrandText variant="caption" tone="muted">
          {visible.length} destinations · sample starting prices
        </BrandText>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          {visible.map((dest) => (
            <View key={dest.id} style={{ width: cardWidth }}>
              <PhotoCard
                source={dest.photo}
                eyebrow={dest.state}
                title={dest.name}
                subtitle={`${dest.distance} · ${dest.bestTime}`}
                price={`from ${dest.price}`}
                height={208}
                compact
                onPress={() =>
                  router.push({ pathname: "/stays", params: { q: dest.name } })
                }
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
