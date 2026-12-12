---
name: design-review
description: Check what was built against the design system tokens, accessibility rules, and copy guidelines, whichever tool or person made it. Use after building or on a pull request. Runs design-review-checks, records findings, and lists what it could not check, including components.
argument-hint: "[paths, or leave blank for the current diff]"
allowed-tools: Read Write Bash(npx design-review-checks *) Bash(git diff *)
metadata:
  version: "0.1.0"
---

# Design review

The command is `/design-review`, not `/review`. `/review` is a Claude Code command.

Check the result against the tokens, the accessibility rules, and the copy guidelines, no matter which tool or person made it. What the checker covers, and what it skips, is [references/checks.md](references/checks.md). How to record other reviewers is [references/adapters.md](references/adapters.md).

## Before you scan

Do not restate the gate. Report what the check found, in a few sentences.

1. Read `LOOP.md` and `design-loop/BUILD.md`.
2. If the build section is missing, say so and ask whether to continue. The tokens path and the scope live there.
3. If the verdict is no, stop and ask.
4. Use the tokens path and the design system source from `BUILD.md` and from `## 3. Build` in `LOOP.md`. If `design-review.config.yml` is missing, copy [templates/design-review.config.yml](templates/design-review.config.yml) and set `scan.roots` and `designSystem.tokens` to this project. Point `designSystem.tokens` at the tokens file the build step wrote or named. Do not scan `node_modules` or the tokens file.

## Run the checker

On the paths you were given, or on the files in the current diff if you were given none.

```bash
npx design-review-checks --format json
```

In this repo, before the package is published, run `npm run design-review` from `packages/design-review-checks`. Pass `--config` when the config is not in the working directory.

The sample card in that package fails with 10 blockers and 4 warnings on purpose. A product run is not that sample. Record the counts you actually got.

Each finding you write down has the file, the line, the severity, the rule, and the fix.

If Impeccable is installed, follow [references/adapters.md](references/adapters.md). Paste its output. Do not invent findings, and do not claim a JSON shape I have not seen.

## What you write

Write `design-loop/REVIEW.md`:

- When you ran it, and which paths
- The design-review-checks counts
- The findings, one block each: file, line, severity, rule, fix
- `## Other reviewers`, including "none" when there are none
- What the checker did not cover, in one short list. Always include stylesheet contrast, whether it looks good, and whether the job is the right job. Also name the design system pieces the token check could not see. A component library path, a Figma component set, and the components on a website are in that list when the build step recorded them. Say so even when the source was only a tokens file and there were no components to check.

Update only `## 4. Review` in `LOOP.md`:

- Last run: the date
- design-review-checks: the blocker count and the warning count
- Other reviewers: a short count, or "none"
- Detail: `design-loop/REVIEW.md`

Set `Updated:` to today and `/design-review`.

Do not mark the work ready to ship. The next command is `/ship-it`, and only a person invokes that.

<!-- design-loop:contract:start -->
## Shared loop contract

Every command in this loop follows the same rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. A verdict of `skipped`, or a `Note:` that says the step was skipped, means they already chose to move on. Continue. Do not proceed past a no unless they override it.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section, except to mark a step they told you to skip. For that, set the status fields to `skipped` and add a `Note:` line with their words. Do not invent that step's work.
4. Ignore a section you do not recognize. The file stays open to later additions. A `Note:` line is optional. Older files without it are still valid.
5. Never write a signature. Only a person fills "Signed by".
6. Say a decision once, in the turn you record it. After that, do not restate the smallest test, the minimum viable outcome, or the stop rule unless it changed or they asked. Keep replies short.
7. The person named on `Decider` can accept any open score, or override any recommendation, in one line. Record it as an accepted risk in `design-loop/DECISION.md` and move on. Never re-argue a recorded override. In replies, use their name or "you". Do not say "decider".
8. Talk in plain sentences. Do not say "sitting". Do not read scores out as a row of numbers. Scores stay in the record files. Summarize the verdict in one sentence.
9. At any point, "I'm the decider, accept and move on" (or the same idea in their words) accepts the open scores and continues. "skip to <step>" jumps to that step and notes each skipped step in `LOOP.md`.
<!-- design-loop:contract:end -->
