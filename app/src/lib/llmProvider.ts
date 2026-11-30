export type LlmProviderName = "deepseek" | "gemini" | "openai" | "nvidia";

export interface ResolvedLlmProvider {
  provider: LlmProviderName;
  model: string;
  baseUrl: string;
}

type Env = Record<string, string | undefined>;

/** Hosted generation defaults to Deepseek. Gemini, OpenAI, and NVIDIA are explicit overrides. */
export function resolveLlmProvider(env: Env): ResolvedLlmProvider {
  const raw = (env.LLM_PROVIDER || "deepseek").toLowerCase();
  const provider: LlmProviderName =
    raw === "gemini" || raw === "openai" || raw === "nvidia" || raw === "deepseek" ? raw : "deepseek";

  if (provider === "openai") {
    return { provider, model: env.OPENAI_MODEL || "gpt-4o-mini", baseUrl: "https://api.openai.com/v1" };
  }
  if (provider === "nvidia") {
    return {
      provider,
      model: env.NVIDIA_MODEL || "moonshotai/kimi-k3",
      baseUrl: "https://integrate.api.nvidia.com/v1",
    };
  }
  if (provider === "gemini") {
    return { provider, model: "gemini-chain", baseUrl: "" };
  }
  return {
    provider: "deepseek",
    model: env.DEEPSEEK_MODEL || "deepseek-chat",
    baseUrl: (env.DEEPSEEK_BASE_URL || "https://api.deepseek.com").replace(/\/$/, ""),
  };
}
