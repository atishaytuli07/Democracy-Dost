---
purpose: "Catalogue of all KB entries. Loaded by lib/llm.ts as part of the cached system prompt."
total_entries: 35
last_updated: "2026-05-03"
---

# Knowledge Base Index

Every entry follows the same shape: frontmatter (`id`, `title`, `source_url`, `last_verified`) + `# English` / `# Hindi` / `# Hinglish` sections. The assistant must paraphrase from these and cite the entry `id` — never invent rules, dates, form numbers, or article numbers.

## Eligibility & Registration (7)
- `001` — Voting Age and Registration
- `002` — Citizenship Requirement to Vote
- `003` — Form 6 — Registering as a New Voter
- `004` — Qualifying Date Explained
- `005` — NRI (Overseas) Voter Registration
- `006` — Service Voters (Armed Forces & Government Postings)
- `007` — Documents Needed for Voter Registration

## EPIC / Voter ID (5)
- `008` — What is EPIC (Voter ID Card)?
- `009` — Downloading e-EPIC (Digital Voter ID)
- `010` — Lost or Damaged EPIC — Getting a Replacement
- `011` — EPIC vs Aadhaar — Are They the Same?
- `012` — Correcting Name, Photo, or Details on EPIC

## Updating Voter Details (5)
- `013` — Changing Address Within the Same Constituency
- `014` — Shifting Between Constituencies (Different City or State)
- `015` — Correcting Name or Date of Birth on Electoral Roll
- `016` — Deleting an Entry from the Electoral Roll (Form 7)
- `017` — Voter Registration for Transgender Citizens

## Polling Day (6)
- `018` — Finding Your Polling Booth
- `019` — What to Bring on Polling Day
- `020` — Voting Without EPIC — Alternative IDs Accepted
- `021` — Polling Hours and Queue Rules
- `022` — Indelible Ink — Why the Mark on Your Finger
- `023` — Voter Slip / Information Slip — What It Is

## EVM & VVPAT (4)
- `024` — How an EVM (Electronic Voting Machine) Works
- `025` — NOTA — None of the Above
- `026` — VVPAT — The Paper Slip That Confirms Your Vote
- `027` — What Happens if an EVM Doesn't Work

## Hierarchy & Roles (4)
- `028` — MP vs MLA vs Municipal Councillor
- `029` — Lok Sabha vs Rajya Sabha
- `030` — Term Lengths of Elected Representatives
- `031` — What Does an MP or MLA Actually Do?

## Election Process (3)
- `032` — Election Timeline — From Notification to Counting
- `033` — Model Code of Conduct (MCC)
- `034` — Who Can Stand as a Candidate?

## Fallback (1)
- `035` — Out-of-Scope Question — Fallback Template

---

## Companion data files
- [`content/quiz.json`](../quiz.json) — 5-question voter readiness quiz + checklist rules
- [`content/forms.json`](../forms.json) — Form 6 / 6A / 7 / 8 / 2-2A-3 decision tree
- [`content/i18n/en.json`](../i18n/en.json), [`hi.json`](../i18n/hi.json), [`hinglish.json`](../i18n/hinglish.json) — UI strings

## Verification notes
- All `source_url` values point at canonical ECI domains (`eci.gov.in`, `voters.eci.gov.in`, `electoralsearch.eci.gov.in`, `ecisveep.nic.in`). Deep-link paths must be verified against the live site before launch and updated with `last_verified` bumped.
- Hindi and Hinglish strings are model-drafted and **must be reviewed by a native speaker** before launch. The plan specifies "human-authored, not machine-translated" — treat the current text as a working draft.
- Re-verify all entries with `last_verified` older than 12 months, or any time ECI announces a procedural change (form consolidations, new portals, qualifying-date system changes).
