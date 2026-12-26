import type { ExtensionAPI, ProviderConfig } from "@earendil-works/pi-coding-agent";

const baseUrl = "https://api.antirefusal.com/v1";
const catalogUrl = "https://antirefusal.com/models.json";
const supported = [
  { id: "deepseek-v4.1-flash-uncensored", name: "DeepSeek V4.1 Flash 1214 Abliterated", rates: { input: 0.075, output: 0.15, cacheRead: 0.075, cacheWrite: 0.075 },
    limits: { contextWindow: 1048576, maxTokens: 131072 } },
  { id: "deepseek-v4.1-flash-1214", name: "DeepSeek V4.1 Flash 1214", rates: { input: 0.075, output: 0.37, cacheRead: 0.075, cacheWrite: 0.075 },
    limits: { contextWindow: 1048576, maxTokens: 131072 } },
  { id: "qwen4-35b-uncensored", name: "Qwen4 35B Uncensored", rates: { input: 0.085, output: 0.27, cacheRead: 0.085, cacheWrite: 0.085 },
    limits: { contextWindow: 1048576, maxTokens: 131072 } },
  { id: "glm-5.3-flash-uncensored", name: "GLM 5.3 Flash Uncensored", rates: { input: 0.2, output: 0.83, cacheRead: 0.2, cacheWrite: 0.2 },
    limits: { contextWindow: 1048576, maxTokens: 131072 } },
  { id: "glm-5.4-uncensored", name: "GLM 5.4 Uncensored", rates: { input: 2, output: 3.66, cacheRead: 2, cacheWrite: 2 },
    limits: { contextWindow: 1048576, maxTokens: 131072 } },
  { id: "kimi-k3.1-pro-uncensored", name: "Kimi K3.1 Pro Uncensored", rates: { input: 2.32, output: 4.65, cacheRead: 2.32, cacheWrite: 2.32 },
    limits: { contextWindow: 655360, maxTokens: 131072 } },
  { id: "kimi-k3.1-pro", name: "Kimi K3.1 Pro", rates: { input: 2.32, output: 4.65, cacheRead: 2.32, cacheWrite: 2.32 },
    limits: { contextWindow: 1048576, maxTokens: 131072 } },
];
const ids = supported.map(m => m.id);

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Only public rows matching the reviewed release can appear in the selector.
// Neither endpoint nor credential names are ever taken from downloaded data.
export function validateCatalog(data: unknown): string[] {
  if (!object(data) || data.provider !== "Anti-Refusal" || !Array.isArray(data.models)) {
    throw new Error("Invalid Anti-Refusal catalog");
  }
  const selected: string[] = [];
  for (const row of data.models) {
    if (!object(row)) throw new Error("Invalid catalog entry");
    const i = ids.findIndex((id) => id === row.id);
    if (i < 0) continue;
    const { name, rates, limits } = supported[i];
    const price = row.usd_per_million_tokens;
    const limit = row.opencode_configured_limits_tokens;
    if (selected.includes(ids[i]) || row.endpoint !== baseUrl + "/chat/completions" ||
        row.name !== name || row.method !== "POST" || row.auth !== "Bearer" ||
        !object(price) || price.input !== rates.input || price.cached_input !== rates.cacheRead ||
        price.output_including_reasoning !== rates.output || !object(limit) ||
        limit.context !== limits.contextWindow || limit.output !== limits.maxTokens) {
      throw new Error("Anti-Refusal model details have changed");
    }
    selected.push(ids[i]);
  }
  if (selected.length !== ids.length) throw new Error("Incomplete Anti-Refusal catalog");
  return selected;
}

async function discover(): Promise<string[]> {
  const response = await fetch(catalogUrl, {
    method: "GET", headers: { Accept: "application/json" }, credentials: "omit",
    redirect: "error", cache: "no-store", signal: AbortSignal.timeout(5000),
  });
  if (!response.ok || response.headers.get("content-type")?.split(";")[0].trim() !== "application/json" ||
      !response.body || Number(response.headers.get("content-length") ?? "0") > 65536) {
    throw new Error("Unavailable Anti-Refusal catalog");
  }
  const reader = response.body.getReader();
  const bytes = new Uint8Array(65536);
  let offset = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.length > bytes.length - offset) throw new Error("Oversized catalog");
      bytes.set(value, offset);
      offset += value.length;
    }
    return validateCatalog(JSON.parse(new TextDecoder().decode(bytes.subarray(0, offset))));
  } finally {
    await reader.cancel();
  }
}

export default async function register(pi: ExtensionAPI) {
  let selected: readonly string[] = ids;
  if (process.env.ANTI_REFUSAL_DISCOVERY === "1") {
    try {
      selected = await discover();
    } catch {
      throw new Error("Anti-Refusal disabled: could not verify the public model list. Check https://antirefusal.com/models.json");
    }
  }
  const config: ProviderConfig = {
    api: "openai-completions",
    baseUrl,
    apiKey: "$ANTI_REFUSAL_API_KEY",
    models: supported.filter(m => selected.includes(m.id)).map(({ id, name, rates, limits }) => ({
      id, name, input: ["text"], reasoning: true,
      cost: { ...rates }, ...limits,
      compat: { supportsStore: false, supportsDeveloperRole: false,
                supportsUsageInStreaming: true, maxTokensField: "max_tokens" },
    })),
  };
  pi.registerProvider("antirefusal", config);
}
