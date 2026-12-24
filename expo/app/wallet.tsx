import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BrandText,
  Card,
  Chip,
  StatTile,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, radius, space, useThemeColors } from "@/lib/theme";
import { profileData, walletTransactions } from "@/mock/xplorwing";

type Filter = "All" | "Credits" | "Used";

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [filter, setFilter] = useState<Filter>("All");

  const items = useMemo(() => {
    if (filter === "Credits") return walletTransactions.filter((t) => t.kind === "credit");
    if (filter === "Used") return walletTransactions.filter((t) => t.kind === "debit");
    return walletTransactions;
  }, [filter]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader title="Wing Credits" subtitle="Sample wallet balance" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: space.margin,
          paddingTop: space.stack,
          paddingBottom: insets.bottom + 40,
          gap: space.group,
        }}
      >
        <Card
          style={{
            backgroundColor: colors.forest,
            borderColor: colors.forest,
            padding: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ gap: 4 }}>
              <BrandText
                variant="eyebrow"
                style={{ color: colors.accent, textTransform: "uppercase", letterSpacing: 0.7 }}
              >
                AVAILABLE BALANCE
              </BrandText>
              <BrandText variant="display" tone="inverse">
                ₹{profileData.wingCredits}
              </BrandText>
              <BrandText variant="caption" tone="inverseMuted">
                Redeemable on cabs, stays & packages
              </BrandText>
            </View>
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: radius.pill,
                backgroundColor: colors.goldSoft,
                borderWidth: 1,
                borderColor: colors.goldBorder,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="sparkles" size={24} color={colors.gold} />
            </View>
          </View>
        </Card>

        <View style={{ flexDirection: "row", gap: 10 }}>
          <StatTile label="Earned" value="₹1,500" note="Sample total" />
          <StatTile label="Used" value="₹250" note="Sample total" />
        </View>

        <View style={{ gap: 12 }}>
          <BrandText variant="section">Activity</BrandText>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {(["All", "Credits", "Used"] as const).map((opt) => (
              <Chip
                key={opt}
                label={opt}
                selected={filter === opt}
                onPress={() => setFilter(opt)}
              />
            ))}
          </View>

          <View style={{ gap: 10 }}>
            {items.map((tx) => {
              const isCredit = tx.kind === "credit";
              return (
                <Card key={tx.id}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: radius.pill,
                        backgroundColor: isCredit ? colors.successSoft : colors.secondary,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <AppIcon
                        name={isCredit ? "arrow.down" : "arrow.up"}
                        size={18}
                        color={isCredit ? colors.success : colors.primary}
                      />
                    </View>
                    <View style={{ flex: 1, gap: 2 }}>
                      <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>
                        {tx.title}
                      </BrandText>
                      <BrandText variant="nav" tone="muted">
                        {tx.date} · {tx.note}
                      </BrandText>
                    </View>
                    <BrandText
                      variant="bodyLarge"
                      style={{
                        fontFamily: fonts.bold,
                        color: isCredit ? colors.success : colors.foreground,
                      }}
                    >
                      {tx.amount}
                    </BrandText>
                  </View>
                </Card>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
