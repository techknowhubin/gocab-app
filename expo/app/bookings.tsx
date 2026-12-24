import { useCallback, useMemo, useState } from "react";
import { RefreshControl, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MainScreenFrame } from "@/components/xplorwing/BottomDock";
import {
  AppIcon,
  BrandText,
  Card,
  Chip,
  EmptyState,
  Skeleton,
} from "@/components/xplorwing/Components";
import { fonts, metrics, space, useThemeColors } from "@/lib/theme";
import { bookings } from "@/mock/xplorwing";

type BookingFilter = "All" | "Active" | "Completed";

export default function BookingsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [filter, setFilter] = useState<BookingFilter>("All");
  const [refreshing, setRefreshing] = useState(false);

  const visible = useMemo(() => {
    if (filter === "All") return bookings;
    if (filter === "Active") return bookings.filter((b) => b.state === "active");
    return bookings.filter((b) => b.state === "completed");
  }, [filter]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  }, []);

  return (
    <MainScreenFrame active="bookings">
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
            YOUR TRIPS
          </BrandText>
          <BrandText variant="title">Bookings</BrandText>
        </View>

        <View className="flex-row gap-stack">
          {(["All", "Active", "Completed"] as const).map((option) => (
            <Chip
              key={option}
              label={option}
              selected={filter === option}
              onPress={() => setFilter(option)}
            />
          ))}
        </View>

        {refreshing ? (
          <View className="gap-item">
            <Skeleton height={106} />
            <Skeleton height={106} />
          </View>
        ) : visible.length === 0 ? (
          <EmptyState
            icon="calendar"
            title="No trips here yet"
            message="Your active and past journeys will show up in this list."
            actionLabel="Book a cab"
            onAction={() => router.push("/cab")}
          />
        ) : (
          <View className="gap-item">
            {visible.map((booking) => (
              <Card
                key={booking.id}
                onPress={() => router.push("/booking-status")}
              >
                <View className="flex-row items-start gap-item">
                  <View
                    className="h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: colors.muted }}
                  >
                    <AppIcon name={booking.icon} size={22} color={colors.primary} />
                  </View>
                  <View className="flex-1 gap-inline">
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                      <BrandText variant="nav" tone="muted" numberOfLines={1} style={{ flex: 1 }}>
                        {booking.id} · {booking.date}
                      </BrandText>
                      <Chip
                        label={booking.status}
                        tone={booking.state === "active" ? "warning" : "success"}
                      />
                    </View>
                    <BrandText variant="bodyLarge" numberOfLines={1} style={{ fontFamily: fonts.bold }}>
                      {booking.title}
                    </BrandText>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                      <BrandText variant="caption" tone="muted" numberOfLines={1} style={{ flex: 1 }}>
                        {booking.detail}
                      </BrandText>
                      <BrandText variant="body" style={{ fontFamily: fonts.bold, flexShrink: 0 }}>
                        {booking.price}
                      </BrandText>
                    </View>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
    </MainScreenFrame>
  );
}
