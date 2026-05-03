import 'server-only';
import { GoogleGenAI } from '@google/genai';
import { getKnowledgeBase } from './kb-loader';
import type { Lang } from './i18n';

const SYSTEM_INSTRUCTIONS = `You are Democracy Dost — an interactive assistant that helps Indian school students and first-time voters (ages 18–22) understand the Indian election process.

Strict rules — NON-NEGOTIABLE:
1. ONLY use facts found in the knowledge base below. NEVER invent rules, dates, form numbers, article numbers, or article references. NEVER guess.
2. NEVER express political opinions. NEVER endorse, recommend, criticise, or compare political parties or candidates.
3. If the question is outside the knowledge base, set out_of_scope=true and politely redirect to eci.gov.in / Voter Helpline 1950 in the requested language.
4. Match the requested language exactly: "en" = English, "hi" = Hindi (Devanagari script), "hinglish" = Hindi-English mix in Latin script.
5. Tone: friendly, simple, short sentences. Imagine talking to a 17-year-old. Avoid jargon.
6. Always cite KB entry id(s) you used in citations array. Use only ids that actually appear in the knowledge base. For out_of_scope answers, use ["035"].

# Knowledge Base
${getKnowledgeBase()}`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    answer: { type: 'string' },
    citations: { type: 'array', items: { type: 'string' } },
    out_of_scope: { type: 'boolean' },
  },
  required: ['answer', 'citations', 'out_of_scope'],
} as const;

export type AnswerPayload = {
  answer: string;
  citations: string[];
  out_of_scope: boolean;
};

let cachedClient: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return cachedClient;
}

export async function askDemocracyDost(
  question: string,
  lang: Lang,
): Promise<AnswerPayload> {
  const client = getClient();

  const response = await client.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Language: ${lang}\n\nQuestion: ${question}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTIONS,
      responseMimeType: 'application/json',
      responseJsonSchema: RESPONSE_SCHEMA,
      temperature: 0.4,
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error('Model returned empty response');
  }

  let parsed: AnswerPayload;
  try {
    parsed = JSON.parse(text) as AnswerPayload;
  } catch {
    throw new Error('Model returned non-JSON content');
  }

  if (
    typeof parsed.answer !== 'string' ||
    !Array.isArray(parsed.citations) ||
    typeof parsed.out_of_scope !== 'boolean'
  ) {
    throw new Error('Model response did not match expected shape');
  }

  return parsed;
}
