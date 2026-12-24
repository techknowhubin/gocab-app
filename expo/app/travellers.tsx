import { useState } from "react";
import { ScrollView, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
  EmptyState,
  ScalePressable,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, radius, space, useThemeColors } from "@/lib/theme";
import { initialSavedTravellers } from "@/mock/xplorwing";

type Traveller = {
  id: string;
  name: string;
  relation: string;
  age: string;
  phone: string;
};

export default function TravellersScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [travellers, setTravellers] = useState<Traveller[]>([...initialSavedTravellers]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Friend");
  const [age, setAge] = useState("");

  const addTraveller = () => {
    if (!name.trim()) return;
    setTravellers((prev) => [
      ...prev,
      {
        id: `tr-${Date.now()}`,
        name: name.trim(),
        relation,
        age: age.trim() || "—",
        phone: "Sample guest",
      },
    ]);
    setName("");
    setAge("");
    setSheetOpen(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader
        title="Saved Travellers"
        subtitle="Faster checkout for group trips"
        rightIcon="plus"
        rightLabel="Add traveller"
        onRightPress={() => setSheetOpen(true)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: space.margin,
          paddingTop: space.stack,
          paddingBottom: insets.bottom + 110,
          gap: 12,
        }}
      >
        {travellers.length === 0 ? (
          <EmptyState
            icon="person.2"
            title="No saved travellers"
            message="Add family or friends to pre-fill booking details faster."
            actionLabel="Add traveller"
            onAction={() => setSheetOpen(true)}
          />
        ) : (
          travellers.map((tr) => (
            <Card key={tr.id}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: radius.pill,
                    backgroundColor: colors.secondary,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BrandText
                    variant="body"
                    style={{ color: colors.primary, fontFamily: fonts.bold }}
                  >
                    {tr.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </BrandText>
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                      {tr.name}
                    </BrandText>
                    <Chip label={tr.relation} />
                  </View>
                  <BrandText variant="caption" tone="muted">
                    Age {tr.age} · {tr.phone}
                  </BrandText>
                </View>
                {tr.relation !== "Primary" ? (
                  <ScalePressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${tr.name}`}
                    onPress={() =>
                      setTravellers((prev) => prev.filter((item) => item.id !== tr.id))
                    }
                  >
                    <AppIcon name="trash" size={18} color={colors.mutedForeground} />
                  </ScalePressable>
                ) : null}
              </View>
            </Card>
          ))
        )}
      </ScrollView>

      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          paddingHorizontal: space.margin,
          paddingTop: 12,
          paddingBottom: Math.max(insets.bottom, space.inset),
          backgroundColor: colors.dockSurface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
        }}
      >
        <Button icon="plus" onPress={() => setSheetOpen(true)}>
          Add traveller
        </Button>
      </View>

      <BottomSheet
        visible={sheetOpen}
        title="Add traveller"
        caption="Saved locally for this prototype."
        onClose={() => setSheetOpen(false)}
      >
        <View style={{ gap: 12 }}>
          <View style={{ gap: 6 }}>
            <BrandText variant="caption" tone="muted">
              Full name
            </BrandText>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Ananya Rao"
              placeholderTextColor={colors.mutedForeground}
              style={{
                backgroundColor: colors.card,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: radius.control,
                paddingHorizontal: 14,
                paddingVertical: 12,
                color: colors.foreground,
                fontFamily: fonts.body,
                fontSize: 15,
              }}
            />
          </View>
          <View style={{ gap: 6 }}>
            <BrandText variant="caption" tone="muted">
              Age (optional)
            </BrandText>
            <TextInput
              value={age}
              onChangeText={setAge}
              placeholder="e.g. 28"
              keyboardType="number-pad"
              placeholderTextColor={colors.mutedForeground}
              style={{
                backgroundColor: colors.card,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: radius.control,
                paddingHorizontal: 14,
                paddingVertical: 12,
                color: colors.foreground,
                fontFamily: fonts.body,
                fontSize: 15,
              }}
            />
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {["Friend", "Family", "Colleague"].map((r) => (
              <Chip key={r} label={r} selected={relation === r} onPress={() => setRelation(r)} />
            ))}
          </View>
          <Button onPress={addTraveller} disabled={!name.trim()}>
            Save traveller
          </Button>
        </View>
      </BottomSheet>
    </View>
  );
}
