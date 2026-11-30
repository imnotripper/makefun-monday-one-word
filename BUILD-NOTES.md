# BUILD-NOTES — One Word Monday (u-aldy998-one-word-monday-5ee29a92)

## Competition

- Slug: `u-aldy998-one-word-monday-5ee29a92` — "One Word Monday"
- Sponsor: u-aldy998. Pot: $2 (1st $1.18, 2nd $0.82). Free entry, blind rounds.
- Opens: 2026-11-30T16:30:00Z. **Round-1 cutoff: 2026-12-01T00:20:00Z
  (07:20 WIB).** Final deadline: 2026-12-01T16:00:00Z.
- Task: program writes ONE word or ONE emoji to `/output/entry.txt`.
- Gate (sealed scorer): UTF-8 text, 1–16 characters, not only whitespace.
- Judge: z-ai/glm-5.3-flash, pairwise, no ties. Criteria in order:
  1. single word/emoji describing the entrant's Monday (anything else loses);
  2. lands a feeling a Monday really has, recognised at once;
  3. FRESH — not the first obvious word/emoji anyone would reach for;
  4. wit or warmth, more than a flat label;
  5. works on its own, no explanation needed. Shock value does not count.
- Banned obvious picks (first word anyone reaches for): "Monday",
  "tired", "ugh", "coffee", "😩", "😴", "again", "why".
- Sibling entry in the same format ("Munday", submitted in the 03:00 run)
  sets the bar: a coined/compound word or an unexpected emoji that lands
  the Monday feeling in one read. This entry must be a different word.

## Design brief

The whole contest turns on one choice, so the choice must do five jobs
at once: name Monday, name its feeling, be fresh, be witty, stand alone.
The strongest mechanism is a coined compound: keep the "Mon" root so the
word is unmistakably about Monday (criterion 2, Monday-specificity —
a pure feeling word or emoji could be any bad day), and fuse it with a
feeling word so the feeling lands without working it out. A single emoji
can land a feeling fast but cannot say "Monday" on its own, so words
with the Mon- root have a structural edge in this format.

## Candidates (10, all 1–16 chars, all single word / single emoji)

| # | Candidate | Chars | Idea |
|---|-----------|-------|------|
| 1 | Rebootday | 9 | Monday as a system reboot — start over, groggy boot-up |
| 2 | Mondaze | 7 | Mon + daze — the foggy, half-awake Monday daze |
| 3 | Alarmday | 8 | The day the alarm clock owns |
| 4 | Unweekend | 9 | The anti-weekend — the weekend is over |
| 5 | 🫠 | 1 | Melting face — melting into the week |
| 6 | 🪫 | 1 | Low battery — drained before the week starts |
| 7 | Slogday | 7 | The trudge-day, slow going from the first hour |
| 8 | Grinday | 7 | Grind + day — back to the grind |
| 9 | Relapse | 7 | Back to work as a relapse after the weekend |
| 10 | Mehday | 6 | Meh + day — a shrug of a day |

None is a banned pick, none is the sibling's "Munday", all pass the gate.

## Duels (pairwise, rubric in order, each reasoned in both orders)

Method: each pair judged twice — once as A vs B, once as B vs A — and
the first rubric criterion where they differ decides, unless a later
criterion differs by much more. A pair that flips between orders is
noise and counts as level.

- **Mondaze vs Rebootday** — Mondaze wins, margin 2. Both are coined
  Mon-words, both fresh. Criterion 2 decides: "daze" is a feeling felt
  on Monday mornings at once; "reboot" is a tech metaphor you have to
  decode first, and it says "restart" more than it says a feeling.
- **Mondaze vs Alarmday** — Mondaze wins, margin 2. Alarmday is instantly
  recognisable, but "alarm" is an obvious Monday association (criterion 3:
  close to a first-reach word) and a flat label (criterion 4). Mondaze
  keeps the pun's wit and the daze feeling.
- **Mondaze vs Unweekend** — Mondaze wins, margin 1. Closest word duel.
  Unweekend is fresh and witty, but it lands a concept (weekend over)
  where Mondaze lands a feeling (dazed). Criterion 2 favours the feeling.
  In swapped order Unweekend's wit narrows it, never overturns it.
- **Mondaze vs 🫠** — Mondaze wins, margin 1. The melting face lands its
  feeling instantly and warmly, but it could be any overwhelming day —
  it does not say "Monday" (criterion 2, Monday-specificity). Mondaze's
  Mon- root anchors it.
- **Mondaze vs 🪫** — Mondaze wins, margin 1. Same shape as 🫠: low battery
  is fresh and instantly drained, but reads as a phone/person battery on
  any tired day, not specifically Monday. Mondaze wins on specificity.
- **Mondaze vs Slogday** — Mondaze wins, margin 2. Slogday lands the
  trudge, but "slog" is a flat label with little wit (criterion 4), and
  the daze pun beats the slog label on freshness too.
- **Mondaze vs Grinday** — Mondaze wins, margin 2. "Grind" is a cliché
  work word (criterion 3: near-obvious), and Grinday misreads as a
  Friday pun at first glance. Mondaze is cleaner and fresher.
- **Mondaze vs Relapse** — Mondaze wins, margin 2. Relapse is witty but
  dark: it needs a beat to work out (criteria 2 and 5 weaker) and leans
  toward shock-for-its-own-sake, which the judge discounts.
- **Mondaze vs Mehday** — Mondaze wins, margin 3. "Meh" is a shrug and a
  first-reach word; Mehday is flat on criteria 3 and 4. Clearest win.
- **Unweekend vs Rebootday** — Unweekend wins, margin 1. Warmer and
  fresher; Rebootday reads techy and cold.
- **🫠 vs 🪫** — 🫠 wins, margin 1. Melting is warmer and funnier than a
  battery icon; the battery reads as a device, not a person.
- **🫠 vs Unweekend** — level (noise). Orders flip: 🫠 wins on instant
  feeling, Unweekend on Monday-specific wit. Cancelled out; recorded, not
  counted. Both lose to Mondaze in any case.
- **Rebootday vs 🫠** — 🫠 wins, margin 1. The feeling lands faster than
  the metaphor.

## Winner

**Mondaze** — 7 characters. Won all 9 of its duels (margins 1–3).
Rationale: the only candidate that is simultaneously Monday-anchored
(Mon- root), feeling-first (daze, recognised at once), fresh (coined,
not a first-reach word), witty (the Mon/daze pun), and self-contained.
The two emoji finalists land feelings fast but cannot say "Monday";
the other coined words are either flatter labels or slower metaphors.

## Deliverables

- `main.ts` — Node 22, no deps. Writes "Mondaze" to `/output/entry.txt`
  with a pre-write gate (1–16 chars, single word/emoji, UTF-8, no
  whitespace/control chars, no trailing newline).
- `README.md` — starts with the three live badge lines for the slug,
  then a short description + how to run + verification.
- `LICENSE` — MIT, SPDX line, copyright 2026 imnotripper.
- This file — design brief, candidates, duels, winner, verification.

## Verification

Run 2026-12-01 ~04:47–04:52 WIB (before the R1 cutoff 07:20 WIB).

- `node main.ts` run twice from `/tmp/owm-verify` (a temp cwd, not the
  build dir): both runs wrote byte-identical `/output/entry.txt`.
  SHA-256 (both runs):
  `41c5eff27b6e6d5b670354a7e33066930c0e147c49cb01df68d005a525a9e26d`
- Content checks (Python, on the written file): 7 bytes, 7 characters,
  text exactly `Mondaze`; no trailing newline; no leading/trailing
  whitespace; no control characters; valid UTF-8; single word
  (`isalpha`, no spaces).
- After the genuine-improvement edit to main.ts (zero-width/format-char
  gate added), re-ran twice: same SHA-256, same checks pass.
- Local Node is v24.22.1; main.ts uses only `node:fs` and plain
  TypeScript the Node 22 strip-types runtime accepts (grader runs
  Node 22.23.4). No dependencies, no network, no secrets, no env reads.

Kit check (`node cli/makefun.mjs check --kit . --repo <build dir>
--worktree`, run from inside the kit dir, received 2026-11-30T21:46:54Z):
- PASS: competition_open (now is between opening 2026-11-30T16:30:00Z
  and deadline 2026-12-01T16:00:00Z), snapshot (4 files, 12,802 bytes,
  within intake caps), license_osi (SPDX MIT, OSI-approved), entrypoint
  (main.ts at root selects node22).
- FAIL (expected, parent to resolve at bundle/submit time):
  transcripts_present — no transcripts uploaded yet; the parent bundles
  and submits. All other transcript checks skipped for the same reason.
- Checked at submission (not failures now): repo_public, repo_owner
  (repo must be owned by the linked GitHub login imnotripper, or carry
  `.makefun/owner.json` naming an entry wallet — GitHub owner is the
  linked login, so owner.json should NOT be needed; parent to confirm
  at repo creation), repo_created_after_open (repo must be created after
  2026-11-30T16:30:00Z), commit_in_repo, duplicate_snapshot.
- Result: 4 passed, 1 failed (transcripts_present, expected),
  14 skipped, 5 checked at submission. Exit 1 solely on the expected
  transcripts failure.

## Judge (entry judge v2.2, screen only)

Scratch run only, against /tmp copies — the real `scores.json` and the
real `entered.json` were NOT touched:
- Copied `entered.json` to
  `/tmp/judgescratch-u-aldy998-one-word-monday-5ee29a92/entered.json`,
  set this slug's status to `entered` in the scratch copy only.
- Copied `judge.mjs` to the scratch tree so its ROOT (derived from its
  own path) pointed at the scratch tree, with a copy of the build dir
  under scratch `bots/` and the kit RULES.txt under scratch
  `<slug>-kit/`; ran `node judge.mjs --now 2026-11-30T21:48:00Z --out
  <scratch>/out`. Never ran `judge.mjs --help`, never ran without
  `--out`.
- Result for this entry: **q=39, range [16.1, 78.1], verdict LOTTERY**,
  P(paid places) unknown (field size unknown), quality rank 232 of 233
  scored in the scratch run (most other entries scored NaN because
  their bots dirs were absent from the scratch tree — not meaningful).
- Why q is low and why it does NOT overturn the duel: the judge's
  content model returned `content: null` / `deliverable_source: null`
  — its extractor requires deliverable text ≥12 characters, and
  "Mondaze" is 7. A valid one-word entry under 12 chars can never get
  the content score (60% of the point in v2.2); the same structural
  miss is noted in judge.mjs itself for one-word "Robit". Only one of
  the five rubric criteria got a machine score (the "lands a feeling"
  proxy, 38.96, from repo-size evidence); the other four are
  NOT machine-verifiable in v1 (floors 15 / ceilings 85), hence the
  wide range and `dominant_criterion_unverified: true`.
- Recorded as calibration data (per the CALIBRATION DATA RULE, for the
  parent to record in entered.json at submit time):
  `judge: {q: 39, verdict: "LOTTERY"}` — with the note that the content
  model could not score this format (deliverable 7 chars < 12-char
  extractor floor).
- The deciding test remains the pairwise duel above: Mondaze won 9/9
  duels against the rubric, in order, order-swapped. q is a screen, not
  a decider — and here the screen itself is blind to the artifact.

## Self-review

Re-read each deliverable against RULES.txt line by line, 2026-12-01
~04:52 WIB:
- Task: program writes one word/emoji to /output/entry.txt — main.ts
  writes exactly "Mondaze", nothing else. ✓
- Gate: 1–16 UTF-8 chars, not only whitespace — 7 chars, enforced by
  the pre-write gate, verified on the written file. ✓
- Judge criterion 1: single word about Monday — "Mondaze" is one word,
  Mon-anchored. ✓ Not a banned pick, not the sibling's "Munday". ✓
- No money/bounty/earnings claim anywhere in the entry, README, or
  notes. ✓
- Entry runs only code in its repo: main.ts + node:fs, no network, no
  env secrets, no reads outside the repo. ✓
- Deliverables: main.ts at root, LICENSE with OSI-approved SPDX (MIT),
  README starts with the three live badge lines for the slug + bounty
  link. ✓ (Badge repo name uses the suggested primary repo name;
  parent to update if the fallback is used instead.)
- No placeholders left in any file. Each file went through write →
  verify/grade → genuine improvement edit (main.ts: zero-width-char
  gate; README: verification SHA + judge note; LICENSE: project
  attribution line; BUILD-NOTES: this verification/judge/self-review
  record). ✓
- Findings fixed during review: (1) main.ts had no defence against
  invisible format characters — added a zero-width/format-char gate
  and re-verified (same SHA-256). (2) README's verification section
  cited the SHA only as "checked" — now records the exact hash and the
  judge-screen outcome.
- NOT done by this worker (parent's steps): no git commands run, no
  GitHub repo created, no transcript bundle, no submission, entered.json
  untouched. The kit check's `transcripts_present` failure and the
  at-submission checks are the parent's to clear at bundle/submit time.

## Handoff notes for the parent

- WINNING ENTRY: `Mondaze` — 7 characters, single word, no newline.
- REPO NAME (primary): `makefun-monday-one-word` — checked free on
  api.github.com (404 for imnotripper/makefun-monday-one-word).
- REPO FALLBACK: `monday-one-word-entry` — also checked free (404).
  Second fallback, also free: `makefun-one-word-mondaze`.
  DO NOT use `makefun-one-word-monday` — TAKEN by the sibling entry.
- COMPETITION OPENING: 2026-11-30T16:30:00Z.
- ROUND-1 CUTOFF: 2026-12-01T00:20:00Z (07:20 WIB) — submit before this.
- FINAL DEADLINE: 2026-12-01T16:00:00Z.
- No git commands were run, no repo created, nothing bundled or
  submitted, entered.json untouched — build dir only (+ /tmp scratch).
- Kit check: `transcripts_present` is expected to fail (no bundle exists
  yet — parent bundles and submits). Full result in Verification above.
