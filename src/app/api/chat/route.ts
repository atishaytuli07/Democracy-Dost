import { NextResponse } from 'next/server';
import { ApiError } from '@google/genai';
import { askDemocracyDost } from '@/lib/llm';
import type { Lang } from '@/lib/i18n';

export const runtime = 'nodejs';

const VALID_LANGS: Lang[] = ['en', 'hi', 'hinglish'];

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ error: 'Request body must be a JSON object' }, { status: 400 });
  }

  const { message, lang } = body as { message?: unknown; lang?: unknown };

  if (typeof message !== 'string' || message.trim().length === 0) {
    return NextResponse.json({ error: 'message is required' }, { status: 400 });
  }
  if (message.length > 500) {
    return NextResponse.json({ error: 'message must be 500 characters or fewer' }, { status: 400 });
  }
  if (typeof lang !== 'string' || !VALID_LANGS.includes(lang as Lang)) {
    return NextResponse.json({ error: 'lang must be one of en, hi, hinglish' }, { status: 400 });
  }

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY is not set on the server. Add it to .env.local and restart the dev server.' },
      { status: 500 },
    );
  }

  try {
    const result = await askDemocracyDost(message.trim(), lang as Lang);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof ApiError) {
      const status = err.status ?? 500;
      if (status === 401 || status === 403) {
        return NextResponse.json(
          { error: 'Invalid GEMINI_API_KEY or permission denied' },
          { status: 500 },
        );
      }
      if (status === 429) {
        return NextResponse.json(
          { error: 'Rate limit reached on the free tier. Try again in a minute.' },
          { status: 429 },
        );
      }
      return NextResponse.json(
        { error: `Gemini API error: ${err.message}` },
        { status: 502 },
      );
    }
    const detail = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: detail }, { status: 500 });
  }
}
