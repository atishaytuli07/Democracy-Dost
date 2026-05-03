# Goal Description

An interactive, responsive PWA that helps **school students and first-time voters** understand the Indian election process — registration, the political hierarchy, the timeline, and what actually happens on polling day. Tone: playful + educational. Stack: **Next.js + Vanilla CSS**.

The guiding principle: **be useful, not encyclopedic.** A 17-year-old should leave knowing exactly what to do next, not just having read more facts.

## Audience & Requirements

- **Target Audience**: School students (civics learners) and first-time voters (18–22).
- **Platform**: Responsive website + installable PWA (offline-capable).
- **Tone**: Playful + educational. Short sentences, friendly language.
- **Tech**: Next.js (App Router) + Vanilla CSS (no Tailwind, no glassmorphism).
- **Palette**: Saffron, White, Green, Ashoka Indigo.
- **Languages**: English, Hindi, **Hinglish** ("Voting kaise karein?") — via JSON dictionaries, not runtime translation.

## Core Principle: Grounded Answers, Not Hallucinations

Civic facts must be correct. The assistant **never invents** rules, dates, form numbers, or article numbers.

- A small **curated knowledge base** (~30–40 Q&A entries) sourced from the Election Commission of India and RP Act lives in `/content/kb/*.md`.
- Every entry has: question, answer (EN/HI/Hinglish), source URL, last-verified date.
- **The LLM (Claude Haiku 4.5)** receives the entire KB in a **cached system prompt** (cheap and fast — no vector DB, no embeddings needed at this scale). Its only job is to **paraphrase, translate tone, and cite** from the KB.
- If a question isn't covered, the assistant says so and links to `eci.gov.in`. No guessing.

This single decision is what makes the app trustworthy.

## Core Features (5, intentionally small)

### 1. Democracy Dost (Grounded Chat Assistant)
- Chat UI with Claude Haiku 4.5 backend.
- Three-language toggle (EN / HI / Hinglish), persisted in localStorage.
- Every answer renders an inline **"Source: ECI"** chip linking to the KB entry.
- Suggested-question chips on first load so users aren't staring at an empty box.

### 2. Voter Readiness Quiz (the killer feature)
A 5-question diagnostic that produces a **personalized checklist**:
- Are you 18 by Jan 1 of the qualifying year?
- Do you have an EPIC (Voter ID)?
- Have you moved recently?
- Do you know your polling booth?
- Do you know your constituency's MP/MLA?

Output: a printable "What you need to do" card, e.g., *"You need to file Form 6 — here's the 3-step walkthrough."* This is the single highest-impact interaction in the app.

### 3. Path to Parliament (Hierarchy Module)
Visual, scrollable explainer of MC → MLA → MP, and Lok Sabha vs Rajya Sabha. Tap any role to see term length, how they're elected, and what they actually do. Static content — no LLM.

### 4. Election Day Journey (extended EVM simulator)
A guided 5-step walkthrough — not a standalone widget:
**Arrive at booth → ID verification → Indelible ink → EVM (with NOTA) → VVPAT confirmation → Done.**
Each step is a small interactive screen. This is what students will demo to parents.

### 5. Form Picker + Timeline
- **Form Picker**: small decision tree — "New voter / Moved house / Wrong details / Need to delete entry" → tells you Form 6 / 8A / 8 / 7, with the official link.
- **Timeline**: visual strip from Notification → Nomination → Campaign → Poll → Counting, **anchored to today's date** (today is 2026-05-01) so users see how far away their next election is.

> Deliberately cut to control scope: constituency-aware lookups, classroom mock-election rooms, voice/TTS, myth-buster deck. These are great v2 additions.

## Architecture (kept simple)

```
/app              Next.js App Router pages
/components       UI components (Chat, Quiz, EVM, etc.)
/content/kb       30–40 markdown KB entries (the source of truth)
/content/i18n     en.json, hi.json, hinglish.json
/lib/llm.ts       Claude Haiku 4.5 client; KB injected as cached system prompt
/public/manifest.json + service worker
```

**LLM call shape** (one route, `/api/chat`):
1. Load KB once at server start, format as system prompt.
2. Use Anthropic prompt caching on that system prompt → near-zero cost on cache hits.
3. Send user message + selected language → return answer + KB entry ID for citation.

No vector DB, no RAG framework, no agent loop. Just Claude + a cached context.

## Phases

### Phase 0 — Content (do this first, ~1 day)
- Write 30–40 KB entries (EN + HI + Hinglish) with ECI citations.
- Write quiz questions and the form decision tree data.
- *Without content, everything else is theater.*

### Phase 1 — Foundation
- `create-next-app`, vanilla CSS tokens (saffron / white / green / indigo), layout shell, language context, i18n JSON.

### Phase 2 — Assistant + Quiz
- Claude Haiku 4.5 chat route with cached KB system prompt.
- Chat UI with citation chips and language toggle.
- Voter Readiness Quiz with personalized output card.

### Phase 3 — Modules
- Path to Parliament, Election Day Journey, Form Picker, Timeline.

### Phase 4 — PWA & Polish
- `manifest.json`, service worker (cache KB and shell for offline).
- Accessibility: WCAG AA contrast, large-font toggle, semantic HTML, keyboard nav.
- Lighthouse PWA pass.

## Verification

- **Correctness**: every assistant answer cites a KB entry; out-of-scope questions degrade gracefully to an ECI link.
- **Languages**: EN / HI / Hinglish toggle works across all modules; Hinglish strings are human-authored, not machine-translated.
- **Responsive + PWA**: installable on mobile + desktop; passes Lighthouse PWA.
- **Accessibility**: keyboard-navigable, screen-reader labels, AA contrast.
- **Demo script**: 90-second walkthrough — *land → take quiz → get checklist → ask Democracy Dost a question → walk through Election Day Journey.* Plan the build backwards from this.

---

**Next Step**: Begin Phase 0 by drafting the KB entries and quiz content, then scaffold the Next.js app in Phase 1.
