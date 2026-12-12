---
name: design-loop
description: "Walk a project through the design loop from the start. Use when a project starts, when someone types /design-loop, or when they ask to run the loop. With no argument, init if LOOP.md is missing, then ask Ready for the next step and on yes follow that step's own skill, pausing for a yes between steps. Directions always lists 6 to 8 options before a choice. Honor accept-and-move-on and skip-to, and note skipped steps in LOOP.md. Do not restate a recorded decision. Wait until the build is ready before design review. Stop if the gate says no, unless they override it. Prepare the launch packet only when the person explicitly asks, and never fill Signed by. Arguments: init, status, learn, next."
argument-hint: "[blank walks the loop | init | status | learn | next]"
metadata:
  version: "0.2.0"
---

# Design loop

You conduct the loop. With no argument, you walk the project from where `LOOP.md` is through the remaining steps. You ask one line, `Ready for <step>?`, and you run a step only after a yes. You pause for that yes between every step, unless they take the fast path below.

Each step still has its own skill. When you run a step, read that skill and follow it. The step skill writes its own section of `LOOP.md` and its own detail file. From this skill, you write `LOOP.md` for `init` (the empty file), `learn` (the Learned section), and a skip (the `skipped` fields and `Note:` lines only). You never write a signature. `Signed by` stays blank. A person fills it.

Keep replies short. Say a decision once, in the turn you record it. Do not restate the smallest test, the minimum viable outcome, or the stop rule on later turns unless it changed or they asked. Do not read scores out as a row of numbers. Do not say "sitting" or "decider". Use their name, or "you".

The other commands work on their own. If the person invoked `/gate`, `/directions`, `/build-rules`, `/design-review`, or `/ship-it` directly, do that skill only and stop when it stops. The fast path still applies inside that skill.

Read [references/loop-file.md](references/loop-file.md) before you write `LOOP.md`. Copy [templates/LOOP.md](templates/LOOP.md) when you create the file. Keep the headings. A `Note:` line is optional. Add it only for a skip or an accepted risk.

On a guided walk, a missing `LOOP.md` means you run init. You are not waiting for a second yes to create the file. `status` still offers init. Each step skill, used on its own, still offers init.

## Fast path

Check every message for this before you ask another question. It wins over the ready line.

- **Accept and move on.** "I'm the decider, accept and move on", "accept and move on", "I'll take the risk", or the same idea in their words. Treat every open score as accepted. Record an accepted risk in `design-loop/DECISION.md` with their words. If the gate is not written yet, follow the gate skill far enough to record a verdict from what you can infer. Use test small unless they named go or no. The first build is a thin version of the thing they want to make. Then run the next step that is not done. Do not ask the gate questions again. Do not re-argue. If the next step is directions, show the 6 to 8 options in this turn. Do not ask `Ready for directions?` after they already said move on.
- **Skip to a step.** "skip to <step>", or the same idea. Steps are gate, directions, build rules, design review, and learn. Ship counts only when they name ship, the launch packet, or `/ship-it`. For each step you jump over, set its status fields to `skipped` and add `Note: Skipped. They said: <their words>.` Do not invent that step's work. Then run the step they named. A skip to ship is the explicit ask for the launch packet. Still leave `Signed by` blank.

A recorded override stays closed. If `DECISION.md` already has an accepted risk, do not revisit it.

## Arguments

The mode is the first word, in any case.

- No argument: the guided walk below.
- `init`: set up `LOOP.md` and stop.
- `status`: report where the loop is and stop.
- `learn`: record what the person learned and stop.
- `next`: run one next step and stop.

Any other words are the one-line idea. Keep them for the gate, and run the guided walk. If those words include the fast path, follow the fast path.

## Guided walk

1. If `LOOP.md` is missing, do init steps 1 through 4. If you still need the project name, ask for it and wait. Once the file exists, ask `Ready for gate?` and wait, unless the fast path already told you to run. An explicit `init` stops after setup.
2. Read `LOOP.md` and take the first match under "Where the loop is".
3. If the verdict is no, and they have not overridden it, say the loop is stopped and end. If they override it, record the accepted risk and continue.
4. If the match is the launch packet, follow "Ship". Run it only when this message explicitly asks, or they skipped to ship. Otherwise tell them and end this turn.
5. If the match is design review, follow "The build" for a later visit.
6. If the match is learn, or a new gate, follow "After ship".
7. Otherwise ask one line, then wait, unless the fast path already applies:
   - gate: `Ready for gate?`
   - directions: `Ready for directions?`
   - build rules: `Ready for build rules?`
8. A yes is a clear agreement to run that step. If they describe a flow in that yes, the directions skill still shows 6 to 8 options, with their flow labeled as theirs. Anything that is not a yes, a fast path, or an answer the step asked for stops the walk.
9. On yes, follow that step's skill. Do not start the following step in the same turn, unless they said accept and move on or skip to that step.
10. If the step was the gate and the verdict is no, and they did not override it, say the loop is stopped and end.
11. If the step was build rules, follow "The build" and end this turn.
12. If the step was directions, ask `Ready for build rules?` and wait. Do not recap the decision.
13. If the step was the gate, including a new gate, and the verdict is go or test small, ask the ready line for the next match and wait. The ready line is the whole handoff. Do not repeat the decision you just wrote.

## Where the loop is

Use the first match. Blank, missing, and `not started` are the same: the step has not been written. `skipped` means they skipped it. Treat `skipped` as done for this list, and keep the `Note:`.

1. No `LOOP.md`: init.
2. Verdict blank: gate.
3. Verdict is no: the loop is stopped, unless an accepted risk overrides it.
4. Verdict is go, test small, or skipped, and Chosen is blank or `not started`: directions.
5. Chosen is a real pick or `skipped`, and the build question is blank or `not started`: build rules.
6. The build question is filled or `skipped`, and Last run is blank: design review, after they say the build is ready. See "The build". A skipped build still waits for them to say there is something to review, unless they skipped to review.
7. Last run is filled or `skipped`, and Stage is blank: the launch packet. See "Ship".
8. Stage is filled or `skipped`, and Learned has no real bullet: learn.
9. Learned has a real bullet: a new gate.

`status` uses this list. Name the last section that has a real value, then the one next step, in two sentences. If a step was skipped, say so in a clause. If the verdict is no, say the loop is stopped there. Do not read the score row. Do not rewrite any section.

## The build

Building sits between build rules and design review. The agent builds, or the person builds with their tools. You wait until they say the build is ready for review.

On yes to build rules, follow the build-rules skill. That skill writes the brief. It builds one happy path, or it hands the brief to the tools the person named. Then stop. Tell them the brief is in place, and that you will start design review when they say the build is ready. Do not recap the gate.

A yes to build rules applies to that step. It is not a yes to review.

On a later visit, when the build question is filled and Last run is blank:

- If they say the build is ready for review, follow the design-review skill. When it finishes, tell them `/ship-it` is next, as "Ship" describes, and end this turn.
- If they typed `/design-loop` or `/design-loop next` and have not said that, ask `Ready for design review?` A yes means the build is ready. Then follow the design-review skill, tell them `/ship-it` is next, and end this turn.

## Ship

Prepare the launch packet only when the person explicitly says to. Explicit means they ask you to run `/ship-it`, they ask you to prepare the launch packet, or they skip to ship. A yes to some other step is not that ask.

After design review, tell them `/ship-it` is next, and that you will prepare the packet when they explicitly ask. Do not ask `Ready for ship?`. The ship-it skill runs only when a person asks. Keep that rule. This conductor follows it.

When they ask, follow the ship-it skill. Leave `Signed by` blank. Leave the signature lines in the packet blank. Do not type a name, a role, or a date on those lines. A person fills them. Do not call the work shipped. When the packet is written, follow "After ship". Do not recap the gate in that reply.

## After ship

Use this when the launch packet is already written.

If Learned has no real bullet, ask `Ready for learn?` and wait.

- On yes, do the learn steps. Step 4 of learn offers a new gate. Wait for a yes before you run it. In the guided walk, a new gate that comes back go or test small returns you to the ready question for the following step. A no stops the loop unless they override it.
- On no, still offer the new gate in one line: `Ready for a new gate?` On yes, follow the gate skill with a new one-line pitch, and tell them the new verdict is written into `## 1. Decide`. On no, stop.

If Learned already has a real bullet, ask `Ready for a new gate?` and use the same yes and no.

## next

Look up the next step and run only that step. The fast path still wins. If they said skip to a step, that skip is the step you run, and you note the ones in between.

- Init, when `LOOP.md` is missing: do init, then stop. Tell them `/design-loop` asks `Ready for gate?` next.
- Verdict is no, and they have not overridden it: say the loop is stopped.
- Gate, directions, or build rules: ask the ready line. On yes, follow that skill, then stop. Name the step that comes after, in a few words. Do not ask its ready line. Do not recap the decision.
- The build question is filled and Last run is blank: ask `Ready for design review?` unless they already said the build is ready. On yes, follow the design-review skill, then stop. Tell them the launch packet waits until they explicitly ask.
- The launch packet is next: do not run ship-it. Tell them you will prepare it when they explicitly ask.
- Learn is next: ask `Ready for learn?` On yes, record the lesson and stop. Learn may offer a new gate. Do not run that gate inside `next`.
- A new gate is next: ask `Ready for a new gate?` On yes, follow the gate skill, then stop.

## Following a step

Open the skill and do what it says. If the file is missing, say that skill is not installed and stop. The install is `npx skills add adamevansdesign/design-loop`, then a new session in that folder.

- gate: [../../skills/gate/SKILL.md](../../skills/gate/SKILL.md)
- directions: [../../skills/directions/SKILL.md](../../skills/directions/SKILL.md). That skill always lists 6 to 8 directions and does not recommend one. Their own idea can be one labeled option. They pick or combine. Record only their choice, and their reason in their words if they give one.
- build-rules: [../../skills/build-rules/SKILL.md](../../skills/build-rules/SKILL.md)
- design-review: [../../skills/design-review/SKILL.md](../../skills/design-review/SKILL.md)
- ship-it, and only after an explicit ask: [../../skills/ship-it/SKILL.md](../../skills/ship-it/SKILL.md)

## init

Use this when the project has no `LOOP.md`, or when someone asks to start the loop.

1. Ask for the project name if you do not already have it. One line.
2. If `PRODUCT.md` or `DESIGN.md` exists, do not copy them. You will link them later from the Build section.
3. Write `LOOP.md` from the template. Set `Project:` and `Updated:` to today and `/design-loop init`. Leave every step blank.
4. Create an empty `design-loop/` directory if it is missing.
5. On an explicit `init` or `next`, tell them the next step is gate, and that `/design-loop` asks `Ready for gate?` before it runs. Stop.
6. When the guided walk called init, return to the walk. The walk asks `Ready for gate?`, unless the fast path already applies.

## status

Use this when someone asks where the work is.

1. Read `LOOP.md`. If it is missing, offer `/design-loop init`. Do not invent a status.
2. Name the last section that has a real value, then the one next step from "Where the loop is". Two sentences. Mention a skip in a clause if there is one.
3. If the verdict is no, and they have not overridden it, say the loop is stopped there.
4. Do not rewrite any section. Do not read the score row.

## learn

Use this after something shipped, or after a test small was tried.

1. Read `LOOP.md` and the detail files.
2. Ask what happened, in the person's words. Do not invent a lesson. Do not recap the decision first.
3. Append bullets under `## Learned`. Do not edit the other sections.
4. Offer to open a new `/gate` with a new one-line pitch. That is the loop back. Do not run the gate unless they say yes.
5. Do not write a signature, and do not change `Signed by`.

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
