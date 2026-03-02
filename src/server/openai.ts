import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

export const hasOpenAiKey = Boolean(apiKey);

export const openai = apiKey ? new OpenAI({ apiKey }) : null;
