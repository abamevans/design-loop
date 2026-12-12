# The LOOP.md file

`LOOP.md` sits at the project root. It is the short status. The long write-up for each step is a file under `design-loop/`. Commit both.

Each command writes one section and does not edit the others. A section you do not recognize stays as it is. That is how the file can grow later without breaking the commands you have now.

`/design-loop` with no argument is the conductor. If this file is missing, it runs init, then it reads the file and finds the next step. It asks `Ready for gate?`, `Ready for directions?`, `Ready for build rules?`, or `Ready for design review?`, and on a yes it follows that step's skill. It pauses for a yes between steps. It stops when the verdict is no, unless the person overrides that no. After build rules it waits until the person says the build is ready for review. It follows `/ship-it` only when the person explicitly asks for the launch packet, or skips to ship, and it never fills `Signed by`. After that packet, it offers `learn`, then a new gate.

Replies stay short. A decision is stated once, when it is recorded. Later turns do not repeat the smallest test, the minimum viable outcome, or the stop rule unless it changed or the person asked. Scores stay in this file and in `design-loop/DECISION.md`. Chat summarizes the verdict in a sentence.

"I'm the decider, accept and move on" accepts any open score. The loop writes that as an accepted risk in `design-loop/DECISION.md` and moves on. It does not re-argue. "skip to <step>" jumps to that step. Each skipped step keeps the same fields, with the status set to `skipped` and a `Note:` line in their words. A `Note:` line is optional. Older files without it are still valid.

`/directions` always lists 6 to 8 options before a choice. The person's own idea can be one of them, labeled. They pick or combine. Test small is a thinner first version of the thing they want to make. A study that is not that product is recorded only if they pick it.

`init`, `status`, `learn`, and `next` are the arguments. `next` runs one step and stops. The other commands still run on their own. Each step still writes only its own section.

`/design-review` and `/ship-it` use those names because `/review` and `/ship` are Claude Code commands. I checked the Claude Code command list on 10 Dec 2026.

## How a command updates its section

Find the heading that starts with the step number and name, for example `## 1. Decide`. Replace from that heading through the line before the next `## `. If the heading is missing, append the section. Update the `Updated:` line with the date and the command you ran.

## One filled example

This is the CampTourz 360 campsite preview, the pass in `skills/gate/references/example-camptourz.md`. The verdict was test small. The map was already live, so that test was one camper using it, and that run did not add a screen. Direction, build, review, and ship were not started. A later color pass has its own packet in the ship-it skill. It is not this loop. A new product is different: test small is a thin version of that product unless the person picks a study.

```markdown
# LOOP.md

Project: CampTourz 360 campsite preview
Updated: 2026-11-29 by /gate

## 1. Decide      (written by /gate)

Verdict: test small
Decider: Adam Evans
Scores: 1 0 1 1 2 2 2
Smallest test: One camper, one sitting, on the live map. Three counts. No new screen.
Minimum viable outcome: The camper opens the 360 before choosing, and can say an unfilmed listing is not a preview.
Stop rule: Five sittings with no 360 opened, or the coverage split does not change the choice, or the sitting needs an out-of-scope feature.
Detail: design-loop/DECISION.md

## 2. Direction   (written by /directions)

Chosen: not started
Reason:
Detail: design-loop/DIRECTION.md

## 3. Build       (written by /build-rules)

Question this build answers: not started
Design system:
Tokens:
Built with:
Context files found:
Detail: design-loop/BUILD.md

## 4. Review      (written by /design-review)

Last run:
design-review-checks:
Other reviewers:
Detail: design-loop/REVIEW.md

## 5. Ship        (written by /ship-it)

Stage:
Status:
Blockers:
Signed by:
Detail: design-loop/ship/sign-off.md

## Learned        (written by /design-loop learn)

- The test is the sitting. Build nothing for it.
```

A skipped step uses the same fields. `skipped` counts as done for the walk. The note is their words.

```markdown
## 2. Direction   (written by /directions)

Chosen: skipped
Reason:
Detail: design-loop/DIRECTION.md
Note: Skipped. They said: skip to build rules.
```

An accepted risk can add one line under Decide. The detail stays in `design-loop/DECISION.md` under `## Accepted risk`.

```markdown
Note: Accepted risk. Adam Evans is the first tester. He said so, and the loop moved on.
```

If `PRODUCT.md` or `DESIGN.md` already exists, link them from the Build section. Do not copy them into `LOOP.md`.

`Scores` is seven numbers, in question order, written in the file and not read out in chat. The sixth is the minimum viable outcome. The seventh is the stop rule. `Chosen` is the person's direction, and `Reason` is their words when they gave any. `skipped` in a status field means they skipped that step. `Design system` is the tokens file, `DESIGN.md`, component library path, Figma file, or site URL they pointed at. `Stage` is `prototype` or `release`. `/ship-it` writes `prototype` when no stage was given. A prototype does not promise production readiness.
