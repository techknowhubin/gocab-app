import { useState } from "react";
import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MainScreenFrame } from "@/components/xplorwing/BottomDock";
import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
  ScalePressable,
} from "@/components/xplorwing/Components";
import {
  fonts,
  metrics,
  radius,
  space,
  useDepthStyles,
  useThemeColors,
} from "@/lib/theme";
import { profileData, roles, type AppRole } from "@/mock/xplorwing";

type MenuRow = {
  icon: string;
  title: string;
  detail: string;
  badge?: string;
  badgeTone?: "success" | "warning" | "default";
  onPress: () => void;
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();
  const [role, setRole] = useState<AppRole>("Traveler");
  const [sheet, setSheet] = useState<string | null>(null);

  const travelMenu: MenuRow[] = [
    {
      icon: "person",
      title: "My Profile",
      detail: "Personal details & DOB",
      onPress: () => setSheet("My Profile"),
    },
    {
      icon: "person.2",
      title: "Saved Travellers",
      detail: `${profileData.savedTravellersCount} co-travellers saved`,
      onPress: () => router.push("/travellers"),
    },
    {
      icon: "calendar",
      title: "Booking History",
      detail: "Active & past trips",
      onPress: () => router.push("/bookings"),
    },
    {
      icon: "tag",
      title: "My Coupons",
      detail: `${profileData.couponsCount} sample offers available`,
      onPress: () => router.push("/offers"),
    },
  ];

  const rewardsMenu: MenuRow[] = [
    {
      icon: "wallet",
      title: "Wing Credits",
      detail: `₹${profileData.wingCredits} available (sample)`,
      onPress: () => router.push("/wallet"),
    },
    {
      icon: "gift",
      title: "Refer & Earn",
      detail: `Code: ${profileData.referralCode}`,
      onPress: () => router.push("/referral"),
    },
    {
      icon: "checkmark.circle",
      title: "KYC Review",
      detail: "Aadhaar & driving licence",
      badge: profileData.kycStatus,
      badgeTone: "success",
      onPress: () => router.push("/kyc"),
    },
  ];

  const settingsMenu: MenuRow[] = [
    {
      icon: "lock",
      title: "Security & Password",
      detail: "Account protection & sign-in",
      onPress: () => setSheet("Security & Password"),
    },
    {
      icon: "bell",
      title: "Notifications",
      detail: "Trip updates & offer alerts",
      onPress: () => setSheet("Notifications"),
    },
    {
      icon: "questionmark.circle",
      title: "Help & Support",
      detail: "24/7 WhatsApp concierge (sample)",
      onPress: () => setSheet("Help & Support"),
    },
  ];

  return (
    <MainScreenFrame active="profile">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + space.inset,
          paddingHorizontal: space.margin,
          paddingBottom: insets.bottom + metrics.dockHeight + space.hero,
          gap: space.group,
        }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ gap: 2 }}>
            <BrandText
              variant="eyebrow"
              tone="muted"
              style={{ textTransform: "uppercase", letterSpacing: 0.6 }}
            >
              ACCOUNT
            </BrandText>
            <BrandText variant="title" style={{ letterSpacing: -0.5 }}>
              Profile
            </BrandText>
          </View>
          <Chip label={`${role} view`} icon="person" tone="default" />
        </View>

        {/* Identity Hero Card + Completion Meter (mirrors web app UserProfile.tsx) */}
        <Card>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: radius.pill,
                backgroundColor: colors.forest,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: colors.accent,
              }}
            >
              <BrandText
                variant="section"
                style={{ color: colors.accent, fontFamily: fonts.display }}
              >
                {profileData.initials}
              </BrandText>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <BrandText variant="bodyLarge" style={{ fontFamily: fonts.bold }}>
                  {profileData.name}
                </BrandText>
                <AppIcon name="checkmark.circle" size={16} color={colors.success} />
              </View>
              <BrandText variant="caption" tone="muted">
                {profileData.email}
              </BrandText>
              <BrandText variant="nav" tone="muted">
                {profileData.city}
              </BrandText>
            </View>
            <ScalePressable
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
              onPress={() => setSheet("My Profile")}
              innerStyle={{
                width: 38,
                height: 38,
                borderRadius: radius.pill,
                backgroundColor: colors.secondary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="pencil" size={17} color={colors.primary} />
            </ScalePressable>
          </View>

          <View
            style={{
              height: 1,
              backgroundColor: colors.border,
              marginVertical: 14,
            }}
          />

          <View style={{ gap: 6 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <BrandText variant="caption" tone="muted">
                Profile completion
              </BrandText>
              <BrandText
                variant="caption"
                style={{ color: colors.primary, fontFamily: fonts.bold }}
              >
                {profileData.completionPercent}%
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
                  width: `${profileData.completionPercent}%`,
                  height: "100%",
                  borderRadius: radius.pill,
                  backgroundColor: colors.brandGreen,
                }}
              />
            </View>
          </View>
        </Card>

        {/* Wing Credits Balance Card — matches web app gold coin identity */}
        <Card
          style={{
            backgroundColor: colors.forest,
            borderColor: colors.forest,
            padding: 18,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <View style={{ flex: 1, gap: 3 }}>
              <BrandText
                variant="eyebrow"
                style={{
                  color: colors.accent,
                  textTransform: "uppercase",
                  letterSpacing: 0.7,
                }}
              >
                WING CREDITS · SAMPLE
              </BrandText>
              <BrandText variant="display" tone="inverse">
                ₹{profileData.wingCredits}
              </BrandText>
              <BrandText variant="caption" tone="inverseMuted">
                Usable on rides, stays & packages
              </BrandText>
            </View>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: radius.pill,
                backgroundColor: colors.goldSoft,
                borderWidth: 1,
                borderColor: colors.goldBorder,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AppIcon name="sparkles" size={22} color={colors.gold} />
            </View>
          </View>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
            <View style={{ flex: 1 }}>
              <Button
                variant="accent"
                icon="wallet"
                onPress={() => router.push("/wallet")}
              >
                View wallet
              </Button>
            </View>
            <View style={{ flex: 1 }}>
              <ScalePressable
                accessibilityRole="button"
                onPress={() => router.push("/referral")}
                innerStyle={{
                  minHeight: 54,
                  borderRadius: radius.control,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  backgroundColor: "rgba(255,255,255,0.12)",
                }}
              >
                <AppIcon name="gift" size={18} color={colors.imageText} />
                <BrandText
                  variant="body"
                  style={{ color: colors.imageText, fontFamily: fonts.semibold }}
                >
                  Refer & earn
                </BrandText>
              </ScalePressable>
            </View>
          </View>
        </Card>

        {/* Role Preview Switcher */}
        <View style={{ gap: 12 }}>
          <BrandText variant="section">Switch role preview</BrandText>
          <View
            style={{
              flexDirection: "row",
              backgroundColor: colors.secondary,
              borderRadius: radius.pill,
              padding: 4,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            {roles.map((item) => {
              const selected = role === item;
              return (
                <ScalePressable
                  key={item}
                  accessibilityRole="tab"
                  accessibilityState={{ selected }}
                  onPress={() => setRole(item)}
                  style={{ flex: 1 }}
                  innerStyle={[
                    {
                      minHeight: 38,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: radius.pill,
                      paddingHorizontal: 4,
                    },
                    selected
                      ? { backgroundColor: colors.card, ...depthStyles.card }
                      : undefined,
                  ]}
                >
                  <BrandText
                    variant="caption"
                    numberOfLines={1}
                    style={{
                      fontSize: 12,
                      fontFamily: selected ? fonts.bold : fonts.medium,
                      color: selected ? colors.foreground : colors.mutedForeground,
                    }}
                  >
                    {item}
                  </BrandText>
                </ScalePressable>
              );
            })}
          </View>

          <View style={{ flexDirection: "row", gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Button
                variant={role === "Host" ? "accent" : "secondary"}
                icon="house"
                onPress={() => router.push("/host")}
              >
                Host view
              </Button>
            </View>
            <View style={{ flex: 1 }}>
              <Button
                variant={role === "Partner" ? "accent" : "secondary"}
                icon="chart.bar"
                onPress={() => router.push("/partner")}
              >
                Partner view
              </Button>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Button
                variant={role === "Organizer" ? "accent" : "secondary"}
                icon="person.3"
                onPress={() => router.push("/flocks")}
              >
                Flocks
              </Button>
            </View>
            <View style={{ flex: 1 }}>
              <Button
                variant="secondary"
                icon="car"
                onPress={() => router.push("/driver")}
              >
                Driver view
              </Button>
            </View>
          </View>
        </View>

        {/* Grouped Menu Sections matching web app UserProfile.tsx */}
        <MenuGroup title="Travel & Bookings" rows={travelMenu} />
        <MenuGroup title="Rewards & Trust" rows={rewardsMenu} />
        <MenuGroup title="Preferences & Support" rows={settingsMenu} />

        {/* Danger Zone */}
        <ScalePressable
          accessibilityRole="button"
          onPress={() => setSheet("Delete Account")}
          innerStyle={{
            minHeight: 54,
            borderRadius: radius.card,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            backgroundColor: colors.errorSoft,
          }}
        >
          <AppIcon name="trash" size={18} color={colors.error} />
          <BrandText
            variant="body"
            style={{ color: colors.error, fontFamily: fonts.bold }}
          >
            Delete Account
          </BrandText>
        </ScalePressable>
      </ScrollView>

      <BottomSheet
        visible={sheet !== null}
        title={sheet ?? ""}
        caption="Prototype preview — no backend changes are made."
        onClose={() => setSheet(null)}
      >
        <View style={{ gap: 12 }}>
          <Card>
            <BrandText variant="body" tone="muted">
              {sheet === "Refer & Earn"
                ? `Share ${profileData.referralCode} with friends to earn sample Wing Credits on their first trip.`
                : sheet === "KYC Review"
                  ? "Your mock profile shows a Verified status for self-drive car and bike rentals."
                  : sheet === "Wing Credits"
                    ? `Current sample balance: ₹${profileData.wingCredits}. Use credits on cabs, packages, and stays.`
                    : sheet === "Saved Travellers"
                      ? `You have ${profileData.savedTravellersCount} saved co-travellers ready for faster checkout.`
                      : sheet === "Delete Account"
                        ? "Account deletion is disabled in this design prototype."
                        : sheet === "Security & Password"
                          ? "Manage password and sign-in preferences once connected to live authentication."
                          : sheet === "Notifications"
                            ? "Booking confirmations, driver ETAs, and offer alerts appear here."
                            : "Reach our sample Bengaluru concierge anytime from the floating Help button."}
            </BrandText>
          </Card>
          <Button onPress={() => setSheet(null)}>Close</Button>
        </View>
      </BottomSheet>
    </MainScreenFrame>
  );
}

function MenuGroup({ title, rows }: { title: string; rows: MenuRow[] }) {
  const colors = useThemeColors();
  const depthStyles = useDepthStyles();

  return (
    <View style={{ gap: 8 }}>
      <BrandText
        variant="eyebrow"
        tone="muted"
        style={{
          textTransform: "uppercase",
          letterSpacing: 0.7,
          paddingHorizontal: 4,
        }}
      >
        {title}
      </BrandText>
      <View
        style={[
          {
            backgroundColor: colors.card,
            borderRadius: radius.card,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: "hidden",
          },
          depthStyles.card,
        ]}
      >
        {rows.map((row, index) => (
          <View key={row.title}>
            <ScalePressable
              accessibilityRole="button"
              onPress={row.onPress}
              innerStyle={{
                minHeight: 62,
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                paddingHorizontal: 14,
                paddingVertical: 10,
              }}
            >
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: radius.control,
                  backgroundColor: colors.secondary,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AppIcon name={row.icon} size={19} color={colors.primary} />
              </View>
              <View style={{ flex: 1, gap: 1 }}>
                <BrandText variant="body" style={{ fontFamily: fonts.semibold }}>
                  {row.title}
                </BrandText>
                <BrandText variant="caption" tone="muted" numberOfLines={1}>
                  {row.detail}
                </BrandText>
              </View>
              {row.badge ? (
                <Chip label={row.badge} tone={row.badgeTone ?? "default"} />
              ) : null}
              <AppIcon name="chevron.right" size={16} color={colors.mutedForeground} />
            </ScalePressable>
            {index < rows.length - 1 ? (
              <View
                style={{
                  height: 1,
                  backgroundColor: colors.border,
                  marginLeft: 64,
                }}
              />
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}
