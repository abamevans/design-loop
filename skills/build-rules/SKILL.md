---
name: build-rules
description: Brief the agent with written build rules, any rules the designer adds, and their design system before it builds. Use after a direction is chosen, or when starting a prototype in code. The design system can be a tokens file, DESIGN.md, a component library path, a Figma file, or a website URL.
argument-hint: "[optional tools you build with]"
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
3. If the direction section is missing, ask for the chosen direction in one line. Do not invent 6 to 8 directions here. That is `/directions`. Do not recommend one. If Chosen is `skipped`, use the direction they already named. If they named none, ask for one line. Do not send them back to the list they skipped.
4. Ask both of these in one turn, and accept a skip on either. `Any rules of your own to add?` If they say no, none, or skip, write `none` under `Your rules`. If they add rules, write those words.
5. In that same turn, ask where the design system is. They can point at a tokens file, a `DESIGN.md`, a component library path, a Figma file link, or a website URL. A skip is allowed. Record the source in one line. Do not open the turn by restating the smallest test, the minimum viable outcome, or the stop rule.
6. Read `PRODUCT.md` and `DESIGN.md` if they exist. Link them. Do not paste them wholesale.
7. Resolve tokens from that answer.
   - A tokens file: use that path.
   - A `DESIGN.md` or a `MASTER.md`: run [scripts/tokens-from-notes.mjs](scripts/tokens-from-notes.mjs) and write `tokens.css`. Read [references/tool-bridges.md](references/tool-bridges.md) for what that script converts and what it leaves behind.
   - A website URL: run [scripts/tokens-from-url.mjs](scripts/tokens-from-url.mjs) on that URL and write `tokens.css` plus the report. The script reads the page HTML and linked stylesheets. It keeps custom properties, colors, font families, font sizes, radii, and spacing. It does not infer components. I tested it on the local fixture in `scripts/fixtures/sample-page/`. I have not run it against a live site from this repo.
   - A Figma file link: Figma reading uses the Figma connector when one is connected. Read that file's variables and styles and write `tokens.css` from what you actually read. I have not run that path from this repo. If no connector is connected, ask the designer to export the variables or paste them, then write `tokens.css` from that paste. Do not invent variables.
   - A component library path: record the path. The token check does not read components. Say that in the brief.
   - Nothing named, and no tokens file in the project: start from the set in [references/rules/design-tokens.mdc](references/rules/design-tokens.mdc).

## What you write

Write `design-loop/BUILD.md`. The top of the file quotes the chosen direction, the minimum viable outcome, and the stop rule, word for word enough that a later session cannot miss them. That quote is for the file. Do not also read it back in chat. Then:

- The question this build answers
- Who it is for
- The one job
- The smallest test
- The minimum viable outcome
- The stop rule
- Design system: the source they named, or "none named"
- The tokens path
- The rules in force: one primary action, the states the path can actually hit, tokens instead of one-off values, accessibility in the first pass, plain copy
- `## Your rules`, with their words or `none`
- What is out of scope
- Context files found
- What the token pass could not infer, when a script or a Figma read left a gap (components, shadows, motion, a stylesheet that failed)

If the person named a build tool, add a `## Hand-off` section. Name the tool as free text. Give it the question, the person, the one job, the minimum viable outcome, the stop rule, the rules in force, their rules, and the tokens path. Do not claim the tool ran unless you ran it in this session. The tools people often name are listed in [references/tool-bridges.md](references/tool-bridges.md). They are designed to sit alongside this step.

If no tool was named, build one happy path yourself. Use [references/prompts/kickoff-prototype.md](references/prompts/kickoff-prototype.md) and the rules. One path that runs. Empty, loading, and error for that path. Then stop. Do not keep decorating.

## The managed block

In `AGENTS.md` and `CLAUDE.md` at the project root, keep exactly one block between these markers. If the file is missing, create it with the block. If the markers are already there, replace the inside and do not add a second copy.

```
<!-- design-loop:start -->
Read LOOP.md before you change the interface. The verdict, the chosen direction, the minimum viable outcome, and the stop rule are there. Do not repeat them in chat unless they changed. Your rules and the design system source are in design-loop/BUILD.md. Detail is in design-loop/. Do not call the work shipped, and do not fill a signature.
<!-- design-loop:end -->
```

A rerun updates that block. It does not append another.

## LOOP.md

Update only `## 3. Build`:

- Question this build answers
- Design system: the source, in one line
- Tokens: the tokens path
- Built with: the tools named, or "the build-rules kickoff" if you built the path yourself
- Context files found
- Detail: `design-loop/BUILD.md`

Set `Updated:` to today and `/build-rules`.

The next command, after there is something to look at, is `/design-review`.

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
