---
name: ship-it
description: Prepare the launch packet and the human sign-off. Scope, blockers versus fast-follows, a last checklist, and a signature line only a person can fill. The stage is prototype or release. A missing argument means prototype, which does not promise production readiness. Use when you are about to call something shipped. The agent must not run this on its own.
argument-hint: "[prototype | release]"
disable-model-invocation: true
allowed-tools: Read Write
metadata:
  version: "0.1.0"
---

# Ship it

The command is `/ship-it`, not `/ship`. `/ship` is a Claude Code command, and it does a different job. This command prepares a launch packet. It does not commit, push, or open a pull request.

`disable-model-invocation` is set because you must not decide on your own that something shipped. Run this only when a person asks.

A filled packet, with the signature still blank, is [references/example-camptourz-color-tokens/](references/example-camptourz-color-tokens/README.md). Copy its shape. The blank forms are:

- [references/scope-and-timeline.md](references/scope-and-timeline.md)
- [references/definition-of-done.md](references/definition-of-done.md)
- [references/triage.md](references/triage.md)
- [references/launch-checklist.md](references/launch-checklist.md)
- [references/sign-off.md](references/sign-off.md)

## Before you draft

1. Read `LOOP.md` and every detail file it points at, including `design-loop/REVIEW.md`.
2. If the review section is missing, say so and ask whether to continue.
3. If the verdict is no, stop. A no does not ship.
4. The argument is `prototype` or `release`. If it is missing, write prototype. Do not ask. A prototype tests the job. Say in plain words what a person can try, and that it does not promise production readiness. A prototype may be rough only where the scope file names it. It is never rough on a blocker finding, on critical-path accessibility, or on copy that states the wrong outcome. A prototype names what people are looking at, and the date of the first visible fix. Ask for that date if you do not have it. A release is the product for the people it is for. Every area in the definition of done is the bar.
5. Copy the smallest test, the minimum viable outcome, and the stop rule from `LOOP.md` into the scope file. Use their words. If a line is blank, say so. Do not invent it.

## Triage

Every finding in `design-loop/REVIEW.md` lands in `design-loop/ship/triage.md`.

- A design-review-checks blocker is a blocker. One blocker fails the pass. Do not move it to fast-follow to clear the list.
- A pasted finding from another reviewer stays in the list for the signer to place. Do not invent a severity map for a tool you did not run.
- Polish, a second visual treatment, and an extra chart are fast-follow unless the job depends on them.
- On a prototype, roughness named in the scope can sit as a fast-follow. A blocker cannot. A prototype still does not promise production readiness.

Copy the review counts into the launch checklist. Copy the decider's name from the gate into the sign-off as the person who owned the decision. That is not the signature.

## What you write

Write these five files under `design-loop/ship/`, filled from the earlier steps:

- `scope-and-timeline.md`
- `definition-of-done.md`
- `triage.md`
- `launch-checklist.md`
- `sign-off.md`

On `sign-off.md`, you may draft the release name, the stage, the job sentence, and the checks. Leave these lines empty:

- Name
- Role
- I tried the job on this date
- I am willing to ship this

`Signed by` in `LOOP.md` stays empty. Do not type a name there. Do not type "ready" while any blocker is open. Status is `blocked` until a person has signed and the blocker list is empty. You still do not write the signature yourself. You stop at `blocked` and an empty `Signed by`.

## LOOP.md

Update only `## 5. Ship`:

- Stage: prototype or release. A missing argument is prototype.
- Status: `blocked` while a blocker is open or the signature is empty
- Blockers: the count, and the short name of each
- Signed by: leave it blank
- Detail: `design-loop/ship/sign-off.md`

Set `Updated:` to today and `/ship-it`.

Tell the person the packet is ready for them to try the job and sign. Do not call it shipped.

<!-- design-loop:contract:start -->
## Shared loop contract

Every command in this loop follows the same five rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. Do not silently proceed.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section.
4. Ignore a section you do not recognize. The file stays open to later additions.
5. Never write a signature. Only a person fills "Signed by".
<!-- design-loop:contract:end -->
