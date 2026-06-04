const DEFAULT_BASE_URL = "https://apiiola.yasg.ru/api/v1";

export type HealthResult = {
  ok: boolean;
  baseUrl: string;
  message: string;
};

export async function checkPublicApi(baseUrl = DEFAULT_BASE_URL): Promise<HealthResult> {
  const healthUrl = baseUrl.replace(/\/api\/v1\/?$/, "/health");
  try {
    const response = await fetch(healthUrl);
    if (!response.ok) {
      return { ok: false, baseUrl, message: `HTTP ${response.status}` };
    }
    return { ok: true, baseUrl, message: "Публичный API доступен" };
  } catch (error) {
    return {
      ok: false,
      baseUrl,
      message: error instanceof Error ? error.message : "network error"
    };
  }
}
