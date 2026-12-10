---
name: design-loop
description: "Walk a project through the design loop from the start. Use when a project starts, when someone types /design-loop, or when they ask to run the loop. With no argument, init if LOOP.md is missing, then ask Ready for the next step and on yes follow that step's own skill, pausing for a yes between steps. Directions lists options and the person chooses. Wait until the build is ready before design review. Stop if the gate says no. Prepare the launch packet only when the person explicitly asks, and never fill Signed by. Arguments: init, status, learn, next."
argument-hint: "[blank walks the loop | init | status | learn | next]"
metadata:
  version: "0.2.0"
---

# Design loop

You conduct the loop. With no argument, you walk the project from where `LOOP.md` is through the remaining steps. You ask one line, `Ready for <step>?`, and you run a step only after a yes. You pause for that yes between every step.

Each step still has its own skill. When you run a step, read that skill and follow it. The step skill writes its own section of `LOOP.md` and its own detail file. From this skill, you write `LOOP.md` only for `init` (the empty file) and `learn` (the Learned section). You never write a signature. `Signed by` stays blank. A person fills it.

The other commands work on their own. If the person invoked `/gate`, `/directions`, `/build-rules`, `/design-review`, or `/ship-it` directly, do that skill only and stop when it stops.

Read [references/loop-file.md](references/loop-file.md) before you write `LOOP.md`. Copy [templates/LOOP.md](templates/LOOP.md) when you create the file. Keep the headings.

On a guided walk, a missing `LOOP.md` means you run init. You are not waiting for a second yes to create the file. `status` still offers init. Each step skill, used on its own, still offers init.

## Arguments

The mode is the first word, in any case.

- No argument: the guided walk below.
- `init`: set up `LOOP.md` and stop.
- `status`: report where the loop is and stop.
- `learn`: record what the person learned and stop.
- `next`: run one next step and stop.

Any other words are the one-line idea. Keep them for the gate, and run the guided walk.

## Guided walk

1. If `LOOP.md` is missing, do init steps 1 through 4. If you still need the project name, ask for it and wait. Once the file exists, ask `Ready for gate?` and wait. An explicit `init` stops after setup.
2. Read `LOOP.md` and take the first match under "Where the loop is".
3. If the verdict is no, say the loop is stopped and end.
4. If the match is the launch packet, follow "Ship". Run it only when this message explicitly asks. Otherwise tell them and end this turn.
5. If the match is design review, follow "The build" for a later visit.
6. If the match is learn, or a new gate, follow "After ship".
7. Otherwise ask one line, then wait:
   - gate: `Ready for gate?`
   - directions: `Ready for directions?`
   - build rules: `Ready for build rules?`
8. A yes is a clear agreement to run that step. If they answer the directions question by naming a direction they already settled, that is a yes: follow the settled path in the directions skill. Anything else stops the walk.
9. On yes, follow that step's skill. Do not start the following step in the same turn.
10. If the step was the gate and the verdict is no, say the loop is stopped and end.
11. If the step was build rules, follow "The build" and end this turn.
12. If the step was directions, ask `Ready for build rules?` and wait.
13. If the step was the gate, including a new gate, and the verdict is go or test small, ask the ready line for the next match and wait.

## Where the loop is

Use the first match. Blank, missing, and `not started` are the same: the step has not been written.

1. No `LOOP.md`: init.
2. Verdict blank: gate.
3. Verdict is no: the loop is stopped.
4. Verdict is go or test small, and Chosen is blank or `not started`: directions.
5. Chosen is a real pick, and the build question is blank or `not started`: build rules.
6. The build question is filled, and Last run is blank: design review, after they say the build is ready. See "The build".
7. Last run is filled, and Stage is blank: the launch packet. See "Ship".
8. Stage is filled, and Learned has no real bullet: learn.
9. Learned has a real bullet: a new gate.

`status` uses this list. Name the last section that has a real value, then the one next step. If the verdict is no, say the loop is stopped there. Do not rewrite any section.

## The build

Building sits between build rules and design review. The agent builds, or the person builds with their tools. You wait until they say the build is ready for review.

On yes to build rules, follow the build-rules skill. That skill writes the brief. It builds one happy path, or it hands the brief to the tools the person named. Then stop. Tell them the brief is in place, and that you will start design review when they say the build is ready.

A yes to build rules applies to that step. It is not a yes to review.

On a later visit, when the build question is filled and Last run is blank:

- If they say the build is ready for review, follow the design-review skill. When it finishes, tell them `/ship-it` is next, as "Ship" describes, and end this turn.
- If they typed `/design-loop` or `/design-loop next` and have not said that, ask `Ready for design review?` A yes means the build is ready. Then follow the design-review skill, tell them `/ship-it` is next, and end this turn.

## Ship

Prepare the launch packet only when the person explicitly says to. Explicit means they ask you to run `/ship-it`, or they ask you to prepare the launch packet. A yes to some other step is not that ask.

After design review, tell them `/ship-it` is next, and that you will prepare the packet when they explicitly ask. Do not ask `Ready for ship?`. The ship-it skill runs only when a person asks. Keep that rule. This conductor follows it.

When they ask, follow the ship-it skill. Leave `Signed by` blank. Leave the signature lines in the packet blank. Do not type a name, a role, or a date on those lines. A person fills them. Do not call the work shipped. When the packet is written, follow "After ship".

## After ship

Use this when the launch packet is already written.

If Learned has no real bullet, ask `Ready for learn?` and wait.

- On yes, do the learn steps. Step 4 of learn offers a new gate. Wait for a yes before you run it. In the guided walk, a new gate that comes back go or test small returns you to the ready question for the following step. A no stops the loop.
- On no, still offer the new gate in one line: `Ready for a new gate?` On yes, follow the gate skill with a new one-line pitch, and tell them the new verdict is written into `## 1. Decide`. On no, stop.

If Learned already has a real bullet, ask `Ready for a new gate?` and use the same yes and no.

## next

Look up the next step and run only that step.

- Init, when `LOOP.md` is missing: do init, then stop. Tell them `/design-loop` asks `Ready for gate?` next.
- Verdict is no: say the loop is stopped.
- Gate, directions, or build rules: ask the ready line. On yes, follow that skill, then stop. Name the step that comes after. Do not ask its ready line.
- The build question is filled and Last run is blank: ask `Ready for design review?` unless they already said the build is ready. On yes, follow the design-review skill, then stop. Tell them the launch packet waits until they explicitly ask.
- The launch packet is next: do not run ship-it. Tell them you will prepare it when they explicitly ask.
- Learn is next: ask `Ready for learn?` On yes, record the lesson and stop. Learn may offer a new gate. Do not run that gate inside `next`.
- A new gate is next: ask `Ready for a new gate?` On yes, follow the gate skill, then stop.

## Following a step

Open the skill and do what it says. If the file is missing, say that skill is not installed and stop. The install is `npx skills add adamevansdesign/design-loop`, then a new session in that folder.

- gate: [../../skills/gate/SKILL.md](../../skills/gate/SKILL.md)
- directions: [../../skills/directions/SKILL.md](../../skills/directions/SKILL.md). That skill lists 6 to 8 directions and does not recommend one. The person chooses. Record only their choice, and their reason in their words if they give one.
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
6. When the guided walk called init, return to the walk. The walk asks `Ready for gate?`

## status

Use this when someone asks where the work is.

1. Read `LOOP.md`. If it is missing, offer `/design-loop init`. Do not invent a status.
2. Name the last section that has a real value, then the one next step from "Where the loop is".
3. If the verdict is no, say the loop is stopped there.
4. Do not rewrite any section.

## learn

Use this after something shipped, or after a test small was watched.

1. Read `LOOP.md` and the detail files.
2. Ask what happened, in the person's words. Do not invent a lesson.
3. Append bullets under `## Learned`. Do not edit the other sections.
4. Offer to open a new `/gate` with a new one-line pitch. That is the loop back. Do not run the gate unless they say yes.
5. Do not write a signature, and do not change `Signed by`.

<!-- design-loop:contract:start -->
## Shared loop contract

Every command in this loop follows the same five rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. Do not silently proceed.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section.
4. Ignore a section you do not recognize. The file stays open to later additions.
5. Never write a signature. Only a person fills "Signed by".
<!-- design-loop:contract:end -->
