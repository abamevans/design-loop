---
name: build-rules
description: Brief the agent with written build rules (one primary action, states, tokens, accessibility, plain copy) before it builds, and hand off to whichever design tools you use. Use after a direction is chosen, or when starting a prototype in code.
argument-hint: "[tools you build with, for example impeccable or taste-skill]"
allowed-tools: Read Write Edit
metadata:
  version: "0.1.0"
---

# Build rules

Use this after a direction is chosen, or when the direction is already one line and it is time to build. The standing rules, the prompts, and the rubric live next to this file.

- Rules: [references/rules/](references/rules/ui-quality-bar.mdc)
- Prompts: [references/prompts/kickoff-prototype.md](references/prompts/kickoff-prototype.md)
- Rubric: [references/evals/rubric.md](references/evals/rubric.md)
- How other tools fit: [references/tool-bridges.md](references/tool-bridges.md)
- Project brief you may copy from: [references/AGENTS.md](references/AGENTS.md)

I do not use Tailwind. Do not recommend it. If a bracket utility shows up, it is a raw value for the checker, not a pattern to follow.

## Before you write the brief

1. Read `LOOP.md`, `design-loop/DECISION.md`, and `design-loop/DIRECTION.md`.
2. If the verdict is no, stop and ask.
3. If the direction section is missing, ask for the chosen direction in one line. Do not invent 6 to 8 directions here. That is `/directions`.
4. Read `PRODUCT.md` and `DESIGN.md` if they exist. Link them. Do not paste them wholesale.
5. Find the tokens file. If the project has none, and a `DESIGN.md` or a `MASTER.md` is present, run the token bridge in [scripts/tokens-from-notes.mjs](scripts/tokens-from-notes.mjs) and write `tokens.css`. Read [references/tool-bridges.md](references/tool-bridges.md) for what that script converts and what it leaves behind. If there is no source file either, start from the set in [references/rules/design-tokens.mdc](references/rules/design-tokens.mdc).

## What you write

Write `design-loop/BUILD.md`. The top of the file quotes the chosen direction and the stop rule, word for word enough that a later session cannot miss them. Then:

- The question this build answers
- Who it is for
- The one job
- The smallest test
- The stop rule
- The tokens path
- The rules in force: one primary action, the states the path can actually hit, tokens instead of one-off values, accessibility in the first pass, plain copy
- What is out of scope
- Context files found

If the person named a build tool, add a `## Hand-off` section. Name the tool as free text. Give it the question, the person, the one job, the stop rule, the rules in force, and the tokens path. Do not claim the tool ran unless you ran it in this session. The tools people often name are listed in [references/tool-bridges.md](references/tool-bridges.md). They are designed to sit alongside this step.

If no tool was named, build one happy path yourself. Use [references/prompts/kickoff-prototype.md](references/prompts/kickoff-prototype.md) and the rules. One path that runs. Empty, loading, and error for that path. Then stop. Do not keep decorating.

## The managed block

In `AGENTS.md` and `CLAUDE.md` at the project root, keep exactly one block between these markers. If the file is missing, create it with the block. If the markers are already there, replace the inside and do not add a second copy.

```
<!-- design-loop:start -->
Read LOOP.md before you change the interface. The verdict, the chosen direction, and the stop rule are there. Detail is in design-loop/. Do not call the work shipped, and do not fill a signature.
<!-- design-loop:end -->
```

A rerun updates that block. It does not append another.

## LOOP.md

Update only `## 3. Build`:

- Question this build answers
- Tokens
- Built with: the tools named, or "the build-rules kickoff" if you built the path yourself
- Context files found
- Detail: `design-loop/BUILD.md`

Set `Updated:` to today and `/build-rules`.

The next command, after there is something to look at, is `/design-review`.

<!-- design-loop:contract:start -->
## Shared loop contract

Every command in this loop follows the same five rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. Do not silently proceed.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section.
4. Ignore a section you do not recognize. The file stays open to later additions.
5. Never write a signature. Only a person fills "Signed by".
<!-- design-loop:contract:end -->
