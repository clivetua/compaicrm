import { db } from "@crm/db";
import { DEFAULT_AGENT_MODEL, readAgentModel } from "@crm/db/settings";
import type { LanguageModel } from "ai";
import {
	isOpenCodeModel,
	OPENCODE_MODEL_CONTEXT_WINDOW_TOKENS,
	opencodeModel,
} from "./opencode";

export interface ModelSelection {
	model: string;
	modelContextWindowTokens: number;
}

export interface StepModelSelection {
	model: string | LanguageModel;
	modelContextWindowTokens: number;
}

export async function selectedModel(): Promise<ModelSelection> {
	try {
		const setting = await readAgentModel(db);

		return {
			model: setting.id,
			modelContextWindowTokens: setting.contextWindowTokens,
		};
	} catch (error) {
		console.error(
			`[agent] could not read the configured model, falling back: ${
				error instanceof Error ? error.message : String(error)
			}`,
		);
		return {
			model: DEFAULT_AGENT_MODEL.id,
			modelContextWindowTokens: DEFAULT_AGENT_MODEL.contextWindowTokens,
		};
	}
}

export async function stepModel(
	selection: ModelSelection,
	sessionId: string,
): Promise<StepModelSelection> {
	if (isOpenCodeModel(selection.model)) {
		const model = opencodeModel(selection.model, sessionId);
		if (model) {
			return {
				model,
				modelContextWindowTokens: OPENCODE_MODEL_CONTEXT_WINDOW_TOKENS,
			};
		}
	}
	return selection;
}
