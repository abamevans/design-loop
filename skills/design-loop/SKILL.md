---
name: design-loop
description: Set up or check the design loop in a project. Use at the start of a project, when asking where you are in the loop, or after shipping to record what you learned. Creates and reads LOOP.md.
argument-hint: "[init | status | learn]"
metadata:
  version: "0.1.0"
---

# Design loop

You set up the loop, report where it is, or record what was learned after a launch. You do not decide the verdict, pick a direction, review the UI, or sign the launch. Those are the other commands.

Read [references/loop-file.md](references/loop-file.md) before you write `LOOP.md`. Copy [templates/LOOP.md](templates/LOOP.md) when you create the file. Keep the headings. Fill only the lines this command owns, plus the `Project:` and `Updated:` lines on init.

The commands are `/design-loop`, `/gate`, `/directions`, `/build-rules`, `/design-review`, and `/ship-it`.

## init

Use this when the project has no `LOOP.md`, or when someone asks to start the loop.

1. Ask for the project name if you do not already have it. One line.
2. If `PRODUCT.md` or `DESIGN.md` exists, do not copy them. You will link them later from the Build section.
3. Write `LOOP.md` from the template. Set `Project:` and `Updated:` to today and `/design-loop init`. Leave every step blank.
4. Create an empty `design-loop/` directory if it is missing.
5. Tell the person the next command is `/gate` and the one-line idea it needs.

## status

Use this when someone asks where the work is.

1. Read `LOOP.md`. If it is missing, offer `/design-loop init`. Do not invent a status.
2. Name the last section that has a real value, then the one command that should run next.
3. If the verdict is no, say the loop is stopped there.
4. Do not rewrite any section.

## learn

Use this after something shipped, or after a test small was watched.

1. Read `LOOP.md` and the detail files.
2. Ask what happened, in the person's words. Do not invent a lesson.
3. Append bullets under `## Learned`. Do not edit the other sections.
4. You may offer to open a new `/gate` with a new one-line pitch. That is the loop back. Do not run the gate unless they say yes.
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
