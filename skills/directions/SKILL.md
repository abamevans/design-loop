---
name: directions
description: "Lay out 6 to 8 materially different ways to do a job, then ask the person to choose or combine, before any code. Always show the list, even when they already described one flow. Their idea can be one option, labeled. Use after the gate says go or test small. Do not recommend a direction. Do not skip the list unless they say skip to a later step."
argument-hint: "[the question this prototype must answer]"
allowed-tools: Read Write
metadata:
  version: "0.1.0"
---

# Directions

Use this before any code, while the direction is still open. The full prompt is [references/explore-directions.md](references/explore-directions.md). Follow it.

A direction is a different way to do the job: different information, a different sequence, a different control, or a different moment in the task. The same screen in three type scales is one direction. If two ideas become the same flow once the styling is gone, merge them and say so.

## Before you list anything

1. Read `LOOP.md` and `design-loop/DECISION.md`.
2. If the verdict is no, and they have not overridden it, stop and say so in one line. Ask before you continue. If an accepted risk already overrides that no, continue and do not re-argue it.
3. If the verdict is missing, say so in one line and ask whether to run `/gate` first. If they said skip to directions, continue.
4. Do not restate the smallest test, the minimum viable outcome, or the stop rule. They are already recorded. Mention one only if a direction would break it, and then in one clause.
5. Always present 6 to 8 genuinely different options before you record a choice. If they already described one flow, that flow is one option, labeled as theirs, for example `Yours: the remodel stays on the phone, room by room`. It is not the choice yet. Do not skip the list because the flow sounded settled.
6. The only way to skip this list is an explicit "skip to" a later step. Mark this step skipped in `LOOP.md` and do not invent the list.

## What you produce

Give 6 to 8 materially different directions. For each one:

1. Name it in a few words.
2. Say what the person does, in two sentences at most.
3. Say what this direction refuses to do.
4. Name the risk: what would make this the wrong choice.

If the gate kept a thin version of their product, every option is a way to do that product. Do not put a chat study on the list unless they picked the study, or left that choice open.

Do not mock screens. Do not write code. Do not blend the set into one compromise before they choose. Do not recommend a direction. Do not close with a pick, a favorite, or a ranking.

Then stop and ask them to choose. They can answer with a number, a name, a combination, or a direction of their own that was not on the list. If they describe their own after seeing the list, that is the choice. If they combine two, that combination is the choice. Do not argue them back onto a single list item.

A visual comparison tool is designed to sit alongside this step when the person wants a side-by-side. I have not run one from this repo. If one is installed and the person asks, you may hand off for that comparison, then come back and record their choice here. The record is still this file. The hand-off is not a recommendation.

## What you write

Wait until the person has chosen. Then write `design-loop/DIRECTION.md` with the question, who it is for, what you already believe, the directions (theirs labeled), and the person's choice. If they combined, write the combination. If they gave a reason, write it in their words under `Reason`. If they did not, leave that line blank. Do not invent a reason. If they skipped this step, do not invent the list and do not write a fake `DIRECTION.md`. Mark `LOOP.md` only.

Update only the `## 2. Direction` section of `LOOP.md`:

- Chosen: the person's choice, in one line. `skipped` if they skipped this step.
- Reason: their words, or blank
- Detail: `design-loop/DIRECTION.md`
- Note: one line when this step was skipped, with their words. Omit it otherwise.

Set `Updated:` to today and `/directions`.

The next command is `/build-rules`. Do not recap the gate before you ask.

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
