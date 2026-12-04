import type { ZodSchema } from 'zod';

export type ProviderName = 'gemini' | 'groq' | 'ollama' | 'openrouter' | 'openai';

export interface TokenUsage {
  tokensIn: number;
  tokensOut: number;
}

export interface AiProvider {
  readonly name: ProviderName;
  readonly mayTrainOnData: boolean; // from config, per tier
  generateStructured<T>(req: {
    system: string;
    user: string;
    schema: ZodSchema<T>;
    maxTokens?: number;
  }): Promise<{ data: T; usage: TokenUsage; model: string }>;
}

// Groq, OpenRouter, Ollama and OpenAI share the OpenAI chat format, so one
// OpenAiCompatibleProvider class covers them (only the baseURL changes).
// Gemini has its own class.
