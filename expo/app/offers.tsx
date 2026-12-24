import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MainScreenFrame } from "@/components/xplorwing/BottomDock";
import {
  AppIcon,
  BrandText,
  Button,
  Card,
  Chip,
  Skeleton,
} from "@/components/xplorwing/Components";
import { fonts, metrics, space, useThemeColors } from "@/lib/theme";
import { offers } from "@/mock/xplorwing";

export default function OffersScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  }, []);

  return (
    <MainScreenFrame active="offers">
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={{
          paddingTop: insets.top + space.inset,
          paddingHorizontal: space.margin,
          paddingBottom: insets.bottom + metrics.dockHeight + space.hero,
          gap: space.group,
        }}
      >
        <View className="gap-inline">
          <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
            CURATED PRIVILEGES
          </BrandText>
          <BrandText variant="title">Offers</BrandText>
          <BrandText variant="caption" tone="muted">
            Sample codes for layout preview only.
          </BrandText>
        </View>

        {refreshing ? (
          <View className="gap-item">
            <Skeleton height={160} />
            <Skeleton height={160} />
          </View>
        ) : (
          <View className="gap-item">
            {offers.map((offer, index) => {
              const isApplied = appliedCode === offer.code;
              const isHero = index === 0;
              return (
                <Card
                  key={offer.id}
                  style={
                    isHero
                      ? { backgroundColor: colors.forest, borderColor: colors.forest }
                      : undefined
                  }
                >
                  <View className="flex-row items-start justify-between gap-item">
                    <View className="flex-1 gap-inline">
                      <BrandText
                        variant="eyebrow"
                        style={{
                          color: isHero ? colors.accent : colors.mutedForeground,
                          textTransform: "uppercase",
                        }}
                      >
                        {offer.eyebrow}
                      </BrandText>
                      <BrandText
                        variant="section"
                        style={{
                          color: isHero ? colors.imageText : colors.foreground,
                        }}
                      >
                        {offer.title}
                      </BrandText>
                      <BrandText
                        variant="body"
                        style={{
                          color: isHero ? colors.imageSubtext : colors.mutedForeground,
                        }}
                      >
                        {offer.detail}
                      </BrandText>
                    </View>
                    <View
                      className="h-11 w-11 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: isHero ? colors.accent : colors.muted,
                      }}
                    >
                      <AppIcon
                        name={offer.icon}
                        size={20}
                        color={isHero ? colors.accentForeground : colors.primary}
                      />
                    </View>
                  </View>

                  <View className="mt-inset flex-row items-center justify-between gap-item">
                    {isHero ? (
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 6,
                          backgroundColor: "rgba(255,255,255,0.14)",
                          borderRadius: 999,
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                        }}
                      >
                        <AppIcon name={isApplied ? "checkmark" : "tag"} size={14} color={colors.accent} />
                        <BrandText
                          variant="eyebrow"
                          style={{ color: colors.imageText, fontFamily: fonts.bold, letterSpacing: 0.6 }}
                        >
                          {offer.code}
                        </BrandText>
                      </View>
                    ) : (
                      <Chip
                        label={offer.code}
                        tone={isApplied ? "success" : "default"}
                        icon={isApplied ? "checkmark" : "tag"}
                      />
                    )}
                    <View style={{ width: 132 }}>
                      <Button
                        variant={isHero ? "accent" : "secondary"}
                        onPress={() => setAppliedCode(offer.code)}
                      >
                        {isApplied ? "Copied" : "Copy code"}
                      </Button>
                    </View>
                  </View>
                </Card>
              );
            })}

            <Button variant="forest" onPress={() => router.push("/cab")}>
              Use on a cab booking
            </Button>
          </View>
        )}
      </ScrollView>
    </MainScreenFrame>
  );
}
