import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "tamagui";

export type TransitOperator = "ARTESP" | "SPTRANS" | "SBC" | "METRO";

const OPERATOR_THEME_KEYS: Record<
  TransitOperator,
  {
    label: string;
    bg: "artespBg" | "sptransBg" | "sbcBg" | "metroBg";
    text: "artespText" | "sptransText" | "sbcText" | "metroText";
  }
> = {
  ARTESP: { label: "ARTESP", bg: "artespBg", text: "artespText" },
  SPTRANS: { label: "SPTRANS", bg: "sptransBg", text: "sptransText" },
  SBC: { label: "SBC", bg: "sbcBg", text: "sbcText" },
  METRO: { label: "METRÔ", bg: "metroBg", text: "metroText" },
};

export interface QuickTripCardProps {
  operator: TransitOperator;
  title: string;
  subtitle: string;
  onPress?: () => void;
  width?: number;
}

export function QuickTripCard({
  operator,
  title,
  subtitle,
  onPress,
  width = 160,
}: QuickTripCardProps) {
  const theme = useTheme();
  const badge = OPERATOR_THEME_KEYS[operator];

  return (
    <View
      style={[
        styles.card,
        {
          minHeight: 76,
          width,
          backgroundColor: theme.color3.val,
          borderColor: theme.borderColor.val,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: theme[badge.bg].val }]}>
          <Text
            style={[styles.badgeText, { color: theme[badge.text].val }]}
            numberOfLines={1}
          >
            {badge.label}
          </Text>
        </View>

        <Pressable
          hitSlop={8}
          onPress={onPress}
          style={({ pressed }) => ({
            opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.92 : 1 }],
          })}
        >
          <View
            style={[styles.playButton, { backgroundColor: theme.accent.val }]}
          >
            <Feather
              name="play"
              size={13}
              color="#FFFFFF"
              style={styles.playIcon}
            />
          </View>
        </Pressable>
      </View>

      <View style={styles.textGroup}>
        <Text
          style={[styles.title, { color: theme.color.val }]}
          numberOfLines={1}
        >
          {title}
        </Text>
        <Text
          style={[styles.subtitle, { color: theme.color11.val }]}
          numberOfLines={1}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexShrink: 0,
    flexGrow: 0,
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    gap: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.6,
  },
  playButton: {
    width: 28,
    height: 28,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  playIcon: {
    marginLeft: 1.5,
  },
  textGroup: {
    gap: 2,
    width: "100%",
  },
  title: {
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
});
