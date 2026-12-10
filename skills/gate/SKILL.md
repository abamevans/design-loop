---
name: gate
description: Run a two-minute go, test small, or no decision before building a feature or prototype. Use when someone proposes a new feature, when an agent is about to scaffold a project, or when asked whether something is worth building. Names the decider, the smallest test, the minimum viable outcome, and the stop rule.
argument-hint: "[feature idea in one line]"
allowed-tools: Read Write
metadata:
  version: "0.1.0"
---

# Gate

Run this before any product code. A prototype of the wrong thing is still waste. The only outcomes are **go**, **test small**, and **no**.

Read [references/checklist.md](references/checklist.md) and [references/scoring.md](references/scoring.md). Use the six headings word for word. A filled pass is [references/example-camptourz.md](references/example-camptourz.md). The other column on that scorecard is [references/example-chat-widget.md](references/example-chat-widget.md).

If `PRODUCT.md` exists, read it before you score "Does it fit the product and strategy?" Do not copy it into the decision.

## Fast lane or full gate

The fast lane is still this gate. It takes two minutes when the work is small or easy to undo. Small is one path inside the current job. Easy to undo means it could come out the same day. One line of evidence on each question. Same scores. Same three outcomes.

Use the full gate when the work is a new job, or hard to undo, even when the change is small. A migration, data you have to keep, accounts, or a promise you would have to walk back is hard to undo.

Unknown still scores 0. Do not use half points.

## How to run it

1. Read `LOOP.md`. If the current verdict is no, say so and ask before you open a new pitch.
2. Take the idea as one line. If you were not given one, ask for it.
3. Ask the first four questions one at a time. Ask the smallest test and the minimum viable outcome in the same turn. Then ask the stop rule. For each, write the evidence you were given. If there is no evidence, write "unknown" and score 0.
4. The seven questions:
   - Should this exist? Name the workaround. If the workaround is "nothing, people do not do this", say so.
   - Is the user real, or is it just you? Name a person who is not the builder. What did they do, say, or pay?
   - Is it a real, frequent, painful problem? A date, how often, and what it cost.
   - Does it fit the product and strategy? A good idea that pulls the product off its job is a no.
   - What is the smallest test? One path, one audience, one sitting. A sitting on something that already exists counts. Test small is smaller than an MVP. It is the smallest test that answers the open question, not a small product.
   - What is the minimum viable outcome? The observable result that proves the idea is worth continuing. It is the success counterpart of the stop rule. It is a result you could see, not a product. Unknown scores 0.
   - What would make us stop? A result you could observe. A stop rule that can never be hit is not a rule.
5. Score each question 0, 1, or 2 using [references/scoring.md](references/scoring.md).
6. Pick the outcome.
   - **No.** Any of the first four questions is a 0, and a smaller test would not change that answer. Do not scaffold.
   - **Test small.** The problem might be real, but a question is still open. The only build is the test named in the checklist. If that test is a sitting, the sitting is the whole build.
   - **Go.** Every question is a 2, or a 1 is written down and accepted by name. You still build the smallest test first. Go is not permission to skip the test.
7. A high total does not upgrade a 0. One empty cell is a no until it is filled.
8. Name the decider, the one person who owns the call. When a 1 is accepted, this is the name that accepts it. Naming the decider does not answer "Is the user real, or is it just you?" That question still needs a person who is not the builder.

## What you write

Write `design-loop/DECISION.md` with the seven headings, the evidence, the score table, the outcome, the deciding question, the decider, the smallest test, the minimum viable outcome, and the stop rule. On a no, list what you refused to build.

Update only the `## 1. Decide` section of `LOOP.md`:

- Verdict
- Decider
- Scores, seven numbers in question order
- Smallest test
- Minimum viable outcome
- Stop rule
- Detail: `design-loop/DECISION.md`

Set `Updated:` to today and `/gate`.

If the verdict is no, stop. Do not offer to scaffold. Tell the person the loop stops here.

If the verdict is test small or go, the next command is `/directions` when the direction is still open, or `/build-rules` when it is already settled.

<!-- design-loop:contract:start -->
## Shared loop contract

Every command in this loop follows the same five rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. Do not silently proceed.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section.
4. Ignore a section you do not recognize. The file stays open to later additions.
5. Never write a signature. Only a person fills "Signed by".
<!-- design-loop:contract:end -->
