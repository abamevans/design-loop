---
name: directions
description: Lay out 6 to 8 materially different ways to do a job, then ask the person to choose one, before any code. Use after the gate says go or test small and the direction is still open. Do not recommend a direction.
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
2. If the verdict is no, stop and say so. Ask before you continue.
3. If the verdict is missing, say so and ask whether to run `/gate` first.
4. Restate the smallest test, the minimum viable outcome, and the stop rule in your first lines. Refuse a direction that cannot answer that test, cannot show that outcome, or that ignores the stop rule.
5. If the person says the direction is already settled, do not invent six alternatives. Ask them for the chosen direction in one line, and for their reason if they have one. Write only what they said. Point them at `/build-rules`.

## What you produce

Give 6 to 8 materially different directions, unless the direction is already settled. For each one:

1. Name it in a few words.
2. Say what the person does, in two sentences at most.
3. Say what this direction refuses to do.
4. Name the risk: what would make this the wrong choice.

Do not mock screens. Do not write code. Do not blend the set into one compromise. Do not recommend a direction. Do not close with a pick, a favorite, or a ranking.

Then stop and ask the person to choose. They can answer with a number, a name, or a direction of their own that was not on the list. If they describe their own, that is the choice. Do not argue them back onto the list.

A visual comparison tool is designed to sit alongside this step when the person wants a side-by-side. I have not run one from this repo. If one is installed and the person asks, you may hand off for that comparison, then come back and record their choice here. The record is still this file. The hand-off is not a recommendation.

## What you write

Wait until the person has chosen. Then write `design-loop/DIRECTION.md` with the question, who it is for, what you already believe, the directions, and the person's choice. If they gave a reason, write it in their words under `Reason`. If they did not, leave that line blank. Do not invent a reason.

Update only the `## 2. Direction` section of `LOOP.md`:

- Chosen: the person's choice, in one line
- Reason: their words, or blank
- Detail: `design-loop/DIRECTION.md`

Set `Updated:` to today and `/directions`.

The next command is `/build-rules`.

<!-- design-loop:contract:start -->
## Shared loop contract

Every command in this loop follows the same five rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. Do not silently proceed.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section.
4. Ignore a section you do not recognize. The file stays open to later additions.
5. Never write a signature. Only a person fills "Signed by".
<!-- design-loop:contract:end -->
