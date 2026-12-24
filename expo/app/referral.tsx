import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BrandText,
  Button,
  Card,
  StatTile,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, radius, space, useThemeColors } from "@/lib/theme";
import { profileData, referralSteps } from "@/mock/xplorwing";

export default function ReferralScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [copied, setCopied] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader title="Refer & Earn" subtitle="Invite friends to Xplorwing" />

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
            backgroundColor: colors.accent,
            borderColor: colors.accent,
            padding: 20,
          }}
        >
          <BrandText
            variant="eyebrow"
            style={{ color: colors.accentForeground, textTransform: "uppercase", letterSpacing: 0.7 }}
          >
            SHARE & EARN · SAMPLE
          </BrandText>
          <BrandText
            variant="title"
            style={{ color: colors.accentForeground, marginTop: 4 }}
          >
            Give ₹500, get ₹500 in Wing Credits
          </BrandText>
          <BrandText
            variant="body"
            style={{ color: colors.accentForeground, marginTop: 6, opacity: 0.85 }}
          >
            Rewards are sample preview values — no real credits are issued in this prototype.
          </BrandText>
        </Card>

        <Card>
          <BrandText variant="eyebrow" tone="muted" style={{ textTransform: "uppercase" }}>
            Your invite code
          </BrandText>
          <View
            style={{
              marginTop: 8,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: colors.muted,
              borderRadius: radius.control,
              paddingHorizontal: 14,
              paddingVertical: 12,
              marginBottom: 12,
            }}
          >
            <BrandText
              variant="section"
              style={{ fontFamily: fonts.display, letterSpacing: 1 }}
            >
              {profileData.referralCode}
            </BrandText>
            <AppIcon
              name={copied ? "checkmark.circle" : "doc.on.doc"}
              size={20}
              color={copied ? colors.success : colors.primary}
            />
          </View>
          <Button
            icon={copied ? "checkmark" : "square.and.arrow.up"}
            onPress={() => setCopied(true)}
          >
            {copied ? "Invite code copied" : "Copy & share code"}
          </Button>
        </Card>

        <View style={{ flexDirection: "row", gap: 10 }}>
          <StatTile label="Invited" value="4" note="Sample" />
          <StatTile label="Earned" value="₹1,000" note="Sample" highlight />
        </View>

        <View style={{ gap: 12 }}>
          <BrandText variant="section">How it works</BrandText>
          {referralSteps.map((item) => (
            <Card key={item.step}>
              <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
                <View
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: radius.pill,
                    backgroundColor: colors.forest,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BrandText
                    variant="caption"
                    style={{ color: colors.accent, fontFamily: fonts.display }}
                  >
                    {item.step}
                  </BrandText>
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                    {item.title}
                  </BrandText>
                  <BrandText variant="caption" tone="muted">
                    {item.detail}
                  </BrandText>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
