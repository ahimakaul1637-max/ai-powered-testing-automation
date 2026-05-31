import OpenAI from "openai";

export function getOpenAiClient() {
  if (!process.env.OPENAI_API_KEY) return null;
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export function extractJson<T>(content: string, fallback: T): T {
  try {
    const match = content.match(/\{[\s\S]*\}/);
    return JSON.parse(match?.[0] ?? content) as T;
  } catch {
    return fallback;
  }
}
