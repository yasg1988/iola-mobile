import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { colors, radius } from "../theme/theme";
import type { IconName } from "../data/content";

export type TabKey = "chat" | "services" | "models" | "profile";

const tabs: Array<{ key: TabKey; label: string; icon: IconName }> = [
  { key: "chat", label: "Чат", icon: "chatbubble-ellipses-outline" },
  { key: "services", label: "Сервисы", icon: "grid-outline" },
  { key: "models", label: "Модели", icon: "sparkles-outline" },
  { key: "profile", label: "Профиль", icon: "person-circle-outline" }
];

export function TabBar({ active, onChange }: { active: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <View style={styles.wrap}>
      <BlurView intensity={28} tint="dark" style={StyleSheet.absoluteFill} />
      {tabs.map((tab) => {
        const selected = tab.key === active;
        return (
          <Pressable key={tab.key} style={[styles.item, selected && styles.active]} onPress={() => onChange(tab.key)}>
            <Ionicons name={tab.icon} size={21} color={selected ? colors.ink : colors.text} />
            <Text style={[styles.label, selected && styles.activeLabel]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    gap: 8,
    overflow: "hidden",
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "rgba(7,17,31,0.74)",
    padding: 8
  },
  item: {
    flex: 1,
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.lg,
    gap: 3
  },
  active: {
    backgroundColor: colors.gold
  },
  label: {
    color: colors.text,
    fontSize: 11,
    fontWeight: "700"
  },
  activeLabel: {
    color: colors.ink
  }
});
