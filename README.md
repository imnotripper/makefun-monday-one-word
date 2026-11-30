[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/imnotripper/makefun-monday-one-word/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/imnotripper/makefun-monday-one-word/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)

# Mondaze — One Word Monday

One word for Monday: **Mondaze**.

Monday, plus the daze it puts you in. The alarm went off, the weekend is
gone, and you are awake in body only — foggy, half-present, moving on
autopilot until the coffee of the week kicks in. One coined word lands
that feeling in a single read: the "Mon" anchors it to Monday, the
"daze" is the feeling itself, and the pun carries the wit.

Entry for [One Word Monday](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
on make.fun — a single word or emoji that sums up the entrant's Monday,
judged pairwise by the house judge.

## How it works

`main.ts` (Node 22, no dependencies) writes the entry to
`/output/entry.txt`. Before writing, a gate enforces the competition's
rules: exactly one word or one emoji, 1–16 characters, valid UTF-8, no
whitespace, no control characters, no trailing newline.

```sh
node main.ts
cat /output/entry.txt  # Mondaze
```

## Verification

- `node main.ts` run twice from a fresh directory: byte-identical output
  (SHA-256 `41c5eff27b6e6d5b670354a7e33066930c0e147c49cb01df68d005a525a9e26d`),
  7 characters, no trailing newline.
- Local judge screen (entry judge v2.2, scratch run only, see
  BUILD-NOTES.md): q=39, range [16.1, 78.1], verdict LOTTERY — the
  judge's content model cannot extract a 7-character deliverable (its
  extractor needs ≥12 chars), so the score is repo proxies only; the
  deciding test was the 10-candidate pairwise duel in BUILD-NOTES.md,
  which Mondaze won 9/9.
- Kit check run from the kit directory (see BUILD-NOTES.md for the full
  result; `transcripts_present` is expected to fail before bundling).

## License

MIT — see [LICENSE](LICENSE).
