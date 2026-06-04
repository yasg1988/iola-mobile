import type { ComponentProps } from "react";
import type { Ionicons } from "@expo/vector-icons";

export type IconName = ComponentProps<typeof Ionicons>["name"];

export type ServiceCard = {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  status: "ready" | "soon" | "connect";
};

export type AiProfile = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  active?: boolean;
};

export const services: ServiceCard[] = [
  {
    id: "city",
    title: "Городские данные",
    subtitle: "Школы, сады, адреса, телефоны, открытые слои",
    icon: "business-outline",
    status: "ready"
  },
  {
    id: "geo",
    title: "Гео и маршруты",
    subtitle: "Адреса, карта, ссылки Яндекс Go без заказа из приложения",
    icon: "navigate-outline",
    status: "connect"
  },
  {
    id: "mail",
    title: "Почта и календарь",
    subtitle: "Письма, события, напоминания через Yandex Connector",
    icon: "mail-outline",
    status: "connect"
  },
  {
    id: "disk",
    title: "Яндекс Диск",
    subtitle: "Файлы, ссылки, отправка документов и фото",
    icon: "cloud-outline",
    status: "connect"
  },
  {
    id: "intercom",
    title: "Мой домофон",
    subtitle: "Уфанет готов, Дом.ру и Ростелеком в очереди",
    icon: "keypad-outline",
    status: "soon"
  },
  {
    id: "payments",
    title: "Платежи",
    subtitle: "ЖКХ, садик, штрафы и городские платежи после API",
    icon: "card-outline",
    status: "soon"
  }
];

export const aiProfiles: AiProfile[] = [
  {
    id: "yakunin",
    title: "Yakunin-Router",
    subtitle: "OpenRouter-модели с оплатой российскими картами",
    badge: "РФ карты",
    active: true
  },
  {
    id: "yandex",
    title: "YandexGPT",
    subtitle: "Российский провайдер, подключение через Yandex Cloud",
    badge: "RU"
  },
  {
    id: "gigachat",
    title: "GigaChat",
    subtitle: "Российский AI-провайдер через authorization key",
    badge: "RU"
  },
  {
    id: "openrouter",
    title: "OpenRouter",
    subtitle: "Много моделей, нужна зарубежная оплата",
    badge: "API"
  },
  {
    id: "local",
    title: "Локальная модель",
    subtitle: "Не устанавливается по умолчанию. Добавим отдельным модулем",
    badge: "позже"
  }
];

export const starterMessages = [
  {
    role: "assistant" as const,
    text: "Я мобильная оболочка Iola. Локальная модель на смартфон не ставится по умолчанию: работаю через подключенные AI-профили и городские сервисы."
  },
  {
    role: "user" as const,
    text: "Кто директор школы № 7?"
  },
  {
    role: "assistant" as const,
    text: "Проверю слой schools и верну ответ с источником. В первой версии это UI-заготовка, подключение реального API следующим шагом."
  }
];
