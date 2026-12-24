import { View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { fonts, metrics, space, useThemeColors } from "@/lib/theme";

import { AppIcon, BrandText, ScalePressable } from "./Primitives";

export function SubScreenHeader({
  title,
  subtitle,
  rightIcon,
  rightLabel,
  onRightPress,
}: {
  title: string;
  subtitle?: string;
  rightIcon?: string;
  rightLabel?: string;
  onRightPress?: () => void;
}) {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();

  return (
    <View
      className="flex-row items-center justify-between gap-item px-margin pb-item"
      style={{
        paddingTop: insets.top + space.stack,
        backgroundColor: colors.background,
      }}
    >
      <ScalePressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
        className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
        innerClassName="min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
        innerStyle={{
          backgroundColor: colors.card,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        <AppIcon name="chevron.left" size={metrics.iconMedium} color={colors.foreground} />
      </ScalePressable>

      <View className="flex-1 items-center px-stack">
        <BrandText
          variant="bodyLarge"
          numberOfLines={1}
          style={{ fontFamily: fonts.display }}
        >
          {title}
        </BrandText>
        {subtitle ? (
          <BrandText variant="nav" tone="muted" numberOfLines={1}>
            {subtitle}
          </BrandText>
        ) : null}
      </View>

      {rightIcon && onRightPress ? (
        <ScalePressable
          accessibilityRole="button"
          accessibilityLabel={rightLabel ?? "Action"}
          onPress={onRightPress}
          className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
          innerClassName="min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
          innerStyle={{
            backgroundColor: colors.card,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <AppIcon name={rightIcon} size={metrics.iconMedium} color={colors.foreground} />
        </ScalePressable>
      ) : (
        <View style={{ width: 44, height: 44 }} />
      )}
    </View>
  );
}
