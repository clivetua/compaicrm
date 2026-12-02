import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import type { LanguageModel } from "ai";

export const OPENCODE_BASE_URL = "https://opencode.ai/inference/go/openai/v1";

export const OPENCODE_MODEL_IDS = ["deepseek-v4.1-flash"] as const;

export const OPENCODE_MODEL_CONTEXT_WINDOW_TOKENS = 1_000_000;

export function isOpenCodeModel(id: string): boolean {
	return (OPENCODE_MODEL_IDS as readonly string[]).includes(id);
}

export function opencodeModel(
	id: string,
	sessionId: string,
): LanguageModel | null {
	const apiKey = process.env.OPENCODE_API_KEY?.trim();
	if (!apiKey) return null;
	const provider = createOpenAICompatible({
		name: "opencode",
		baseURL: OPENCODE_BASE_URL,
		apiKey,
		includeUsage: true,
		headers: {
			"User-Agent": "comp-crm-agent/1.0",
			"x-opencode-session": sessionId,
		},
	});
	return provider(id);
}
