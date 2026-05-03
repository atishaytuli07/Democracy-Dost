import 'server-only';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const KB_DIR = path.join(process.cwd(), 'content', 'kb');

let cached: string | null = null;

export function getKnowledgeBase(): string {
  if (cached) return cached;
  const files = readdirSync(KB_DIR)
    .filter((f) => f.endsWith('.md') && f !== 'INDEX.md')
    .sort();
  const sections = files.map((f) => readFileSync(path.join(KB_DIR, f), 'utf8'));
  cached = sections.join('\n\n---\n\n');
  return cached;
}
