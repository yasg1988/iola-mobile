import { useMemo, useState } from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  type StyleProp,
  Text,
  TextInput,
  type ViewStyle,
  View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { GlassCard } from "./src/components/GlassCard";
import { TabBar, type TabKey } from "./src/components/TabBar";
import { aiProfiles, services, starterMessages, type ServiceCard } from "./src/data/content";
import { colors, radius } from "./src/theme/theme";

type Message = {
  role: "assistant" | "user";
  text: string;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("chat");
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [draft, setDraft] = useState("");

  const title = useMemo(() => {
    if (activeTab === "chat") return "Iola";
    if (activeTab === "services") return "Сервисы";
    if (activeTab === "models") return "Модели";
    return "Профиль";
  }, [activeTab]);

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      { role: "user", text },
      {
        role: "assistant",
        text: "Принял. В первой мобильной версии это демонстрационный ответ оболочки. Следующий шаг - подключение реального backend IOLA и выбранного AI-профиля."
      }
    ]);
    setDraft("");
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <ImageBackground source={require("./assets/splash.png")} resizeMode="cover" style={styles.bg}>
        <LinearGradient
          colors={["rgba(7,17,31,0.88)", "rgba(7,17,31,0.68)", "rgba(7,17,31,0.94)"]}
          style={StyleSheet.absoluteFill}
        />
        <SafeAreaView style={styles.safe}>
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <Image source={require("./assets/icon.png")} style={styles.logo} />
              <View>
                <Text style={styles.kicker}>городской AI-агент</Text>
                <Text style={styles.title}>{title}</Text>
              </View>
            </View>
            <Pressable style={styles.pill}>
              <View style={styles.onlineDot} />
              <Text style={styles.pillText}>Yakunin-Router</Text>
            </Pressable>
          </View>

          <View style={styles.body}>
            {activeTab === "chat" && <ChatScreen messages={messages} draft={draft} onDraft={setDraft} onSend={sendMessage} />}
            {activeTab === "services" && <ServicesScreen />}
            {activeTab === "models" && <ModelsScreen />}
            {activeTab === "profile" && <ProfileScreen />}
          </View>

          <TabBar active={activeTab} onChange={setActiveTab} />
        </SafeAreaView>
      </ImageBackground>
    </SafeAreaProvider>
  );
}

function ChatScreen({
  messages,
  draft,
  onDraft,
  onSend
}: {
  messages: Message[];
  draft: string;
  onDraft: (value: string) => void;
  onSend: () => void;
}) {
  return (
    <View style={styles.screen}>
      <GlassCard style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View style={styles.heroCopy}>
            <Text style={styles.heroTitle}>Жительский помощник</Text>
            <Text style={styles.heroText}>Городские данные, сервисы, письма, диск, календарь и AI-провайдеры в одном приложении.</Text>
          </View>
          <View style={styles.heroIcon}>
            <Ionicons name="sparkles" size={24} color={colors.ink} />
          </View>
        </View>
      </GlassCard>

      <GlassCard style={styles.chatCard}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.messages}>
          {messages.map((message, index) => (
            <View key={`${message.role}-${index}`} style={[styles.bubble, message.role === "user" ? styles.userBubble : styles.assistantBubble]}>
              <Text style={[styles.bubbleText, message.role === "user" && styles.userBubbleText]}>{message.text}</Text>
            </View>
          ))}
        </ScrollView>
      </GlassCard>

      <View style={styles.inputRow}>
        <TextInput
          value={draft}
          onChangeText={onDraft}
          placeholder="Спросите про город, школу, письмо, маршрут..."
          placeholderTextColor={colors.faint}
          style={styles.input}
          multiline
        />
        <Pressable style={styles.sendButton} onPress={onSend}>
          <Ionicons name="arrow-up" size={22} color={colors.ink} />
        </Pressable>
      </View>
    </View>
  );
}

function ServicesScreen() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.cardsGrid}>
      {services.map((service) => (
        <ServiceItem key={service.id} service={service} />
      ))}
    </ScrollView>
  );
}

function ServiceItem({ service }: { service: ServiceCard }) {
  const statusLabel = service.status === "ready" ? "готово" : service.status === "connect" ? "подключить" : "скоро";
  const statusColor = service.status === "ready" ? colors.green : service.status === "connect" ? colors.gold : colors.faint;
  return (
    <GlassCard style={styles.serviceCard}>
      <View style={styles.cardHeader}>
        <View style={styles.serviceIcon}>
          <Ionicons name={service.icon} size={24} color={colors.gold} />
        </View>
        <View style={[styles.statusBadge, { borderColor: statusColor }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{statusLabel}</Text>
        </View>
      </View>
      <Text style={styles.cardTitle}>{service.title}</Text>
      <Text style={styles.cardText}>{service.subtitle}</Text>
    </GlassCard>
  );
}

function ModelsScreen() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.cardsGrid}>
      <GlassCard style={styles.noticeCard}>
        <Text style={styles.noticeTitle}>Локальная модель выключена</Text>
        <Text style={styles.noticeText}>APK не ставит модель на смартфон по умолчанию. Это экономит память и батарею; локальный runtime добавим отдельным модулем после тестов.</Text>
      </GlassCard>
      {aiProfiles.map((profile) => (
        <GlassCard key={profile.id} style={[styles.modelCard, profile.active ? styles.activeModel : null] as StyleProp<ViewStyle>}>
          <View style={styles.modelRow}>
            <View style={styles.modelIcon}>
              <Ionicons name={profile.active ? "radio-button-on" : "radio-button-off"} size={22} color={profile.active ? colors.gold : colors.faint} />
            </View>
            <View style={styles.modelText}>
              <Text style={styles.cardTitle}>{profile.title}</Text>
              <Text style={styles.cardText}>{profile.subtitle}</Text>
            </View>
            <View style={styles.modelBadge}>
              <Text style={styles.modelBadgeText}>{profile.badge}</Text>
            </View>
          </View>
        </GlassCard>
      ))}
    </ScrollView>
  );
}

function ProfileScreen() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.cardsGrid}>
      <GlassCard style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>I</Text>
        </View>
        <Text style={styles.profileTitle}>Iola Mobile</Text>
        <Text style={styles.profileText}>Профиль устройства будет хранить токены в защищенном хранилище Android. В первой версии ключи не сохраняются в коде приложения.</Text>
      </GlassCard>

      {[
        ["API", "https://apiiola.yasg.ru/api/v1"],
        ["Оплата", "Yakunin-Router через pay.apiiola.yasg.ru"],
        ["Данные", "Школы, сады и городские слои"],
        ["Безопасность", "Локальная модель не ставится автоматически"]
      ].map(([label, value]) => (
        <GlassCard key={label} style={styles.infoLine}>
          <Text style={styles.infoLabel}>{label}</Text>
          <Text style={styles.infoValue}>{value}</Text>
        </GlassCard>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: colors.ink
  },
  safe: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 12
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 6,
    paddingBottom: 16
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 14
  },
  kicker: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase"
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 0,
    maxWidth: 210
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "rgba(7,17,31,0.72)",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 999,
    maxWidth: 150
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green
  },
  pillText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "800"
  },
  body: {
    flex: 1
  },
  screen: {
    flex: 1,
    gap: 12
  },
  heroCard: {
    minHeight: 126
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16
  },
  heroCopy: {
    flex: 1
  },
  heroTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: "900",
    marginBottom: 8,
    lineHeight: 27
  },
  heroText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 280
  },
  heroIcon: {
    width: 50,
    height: 50,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.gold
  },
  chatCard: {
    flex: 1
  },
  messages: {
    gap: 10,
    paddingBottom: 4
  },
  bubble: {
    maxWidth: "88%",
    borderRadius: radius.md,
    padding: 13
  },
  assistantBubble: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.13)",
    borderWidth: 1,
    borderColor: colors.line
  },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: colors.gold
  },
  bubbleText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20
  },
  userBubbleText: {
    color: colors.ink,
    fontWeight: "700"
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "rgba(7,17,31,0.86)",
    padding: 10
  },
  input: {
    flex: 1,
    minHeight: 42,
    maxHeight: 88,
    color: colors.text,
    fontSize: 15,
    paddingHorizontal: 12,
    paddingVertical: 9
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.gold
  },
  cardsGrid: {
    gap: 12,
    paddingBottom: 18
  },
  serviceCard: {
    minHeight: 150
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.12)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.34)"
  },
  statusBadge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  statusText: {
    fontSize: 11,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  cardTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 8
  },
  cardText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20
  },
  noticeCard: {
    borderColor: "rgba(244,197,66,0.45)"
  },
  noticeTitle: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 8
  },
  noticeText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21
  },
  modelCard: {
    minHeight: 92
  },
  activeModel: {
    borderColor: "rgba(244,197,66,0.55)"
  },
  modelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  modelIcon: {
    width: 34,
    alignItems: "center"
  },
  modelText: {
    flex: 1
  },
  modelBadge: {
    borderRadius: 999,
    backgroundColor: "rgba(244,197,66,0.16)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.42)",
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  modelBadgeText: {
    color: colors.gold,
    fontWeight: "900",
    fontSize: 11
  },
  profileCard: {
    alignItems: "center"
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.teal,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.line
  },
  avatarText: {
    color: colors.text,
    fontSize: 46,
    fontWeight: "300"
  },
  profileTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 8
  },
  profileText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center"
  },
  infoLine: {
    minHeight: 82
  },
  infoLabel: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    marginBottom: 6
  },
  infoValue: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "700"
  }
});
