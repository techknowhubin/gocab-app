import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  AppIcon,
  BottomSheet,
  BrandText,
  Button,
  Card,
  Chip,
} from "@/components/xplorwing/Components";
import { SubScreenHeader } from "@/components/xplorwing/SubScreenHeader";
import { fonts, radius, space, useThemeColors } from "@/lib/theme";
import { kycDocuments } from "@/mock/xplorwing";

export default function KYCScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SubScreenHeader title="KYC Review" subtitle="Digital verification status" />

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
            backgroundColor: colors.successSoft,
            borderColor: colors.border,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <AppIcon name="checkmark.circle" size={28} color={colors.success} />
            <View style={{ flex: 1, gap: 2 }}>
              <BrandText
                variant="bodyLarge"
                style={{ fontFamily: fonts.bold, color: colors.success }}
              >
                Ready for self-drive & stays
              </BrandText>
              <BrandText variant="caption" tone="muted">
                Aadhaar & driving licence verified (sample status).
              </BrandText>
            </View>
          </View>
        </Card>

        <View style={{ gap: 12 }}>
          <BrandText variant="section">Documents</BrandText>
          {kycDocuments.map((doc) => {
            const verified = doc.status === "Verified";
            return (
              <Card key={doc.id} onPress={() => setSelectedDoc(doc.name)}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                  <View
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: radius.control,
                      backgroundColor: colors.secondary,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AppIcon name={doc.icon} size={20} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <BrandText variant="body" style={{ fontFamily: fonts.bold }}>
                      {doc.name}
                    </BrandText>
                    <BrandText variant="caption" tone="muted">
                      {doc.detail}
                    </BrandText>
                  </View>
                  <Chip
                    label={doc.status}
                    tone={verified ? "success" : "warning"}
                  />
                </View>
              </Card>
            );
          })}
        </View>
      </ScrollView>

      <BottomSheet
        visible={selectedDoc !== null}
        title={selectedDoc ?? ""}
        caption="Sample document preview — no real files are uploaded."
        onClose={() => setSelectedDoc(null)}
      >
        <View style={{ gap: 12 }}>
          <Card>
            <BrandText variant="body" tone="muted">
              Connect DigiLocker or secure R2 uploads here when moving from prototype to production.
            </BrandText>
          </Card>
          <Button onPress={() => setSelectedDoc(null)}>Close</Button>
        </View>
      </BottomSheet>
    </View>
  );
}
