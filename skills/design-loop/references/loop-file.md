# The LOOP.md file

`LOOP.md` sits at the project root. It is the short status. The long write-up for each step is a file under `design-loop/`. Commit both.

Each command writes one section and does not edit the others. A section you do not recognize stays as it is. That is how the file can grow later without breaking the commands you have now.

`/design-loop` with no argument is the conductor. If this file is missing, it runs init, then it reads the file and finds the next step. It asks `Ready for gate?`, `Ready for directions?`, `Ready for build rules?`, or `Ready for design review?`, and on a yes it follows that step's skill. It pauses for a yes between steps. It stops when the verdict is no. After build rules it waits until the person says the build is ready for review. It follows `/ship-it` only when the person explicitly asks for the launch packet, and it never fills `Signed by`. After that packet, it offers `learn`, then a new gate.

`init`, `status`, `learn`, and `next` are the arguments. `next` runs one step and stops. The other commands still run on their own. Each step still writes only its own section.

`/design-review` and `/ship-it` use those names because `/review` and `/ship` are Claude Code commands. I checked the Claude Code command list on 10 Dec 2026.

## How a command updates its section

Find the heading that starts with the step number and name, for example `## 1. Decide`. Replace from that heading through the line before the next `## `. If the heading is missing, append the section. Update the `Updated:` line with the date and the command you ran.

## One filled example

This is the CampTourz 360 campsite preview, the pass in `skills/gate/references/example-camptourz.md`. The verdict was test small, and the test was a sitting, so nothing was built. Direction, build, review, and ship were not started. A later color pass has its own packet in the ship-it skill. It is not this loop.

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

If `PRODUCT.md` or `DESIGN.md` already exists, link them from the Build section. Do not copy them into `LOOP.md`.

`Scores` is seven numbers, in question order. The sixth is the minimum viable outcome. The seventh is the stop rule. `Chosen` is the person's direction, and `Reason` is their words when they gave any. `Design system` is the tokens file, `DESIGN.md`, component library path, Figma file, or site URL they pointed at. `Stage` is `prototype` or `release`. `/ship-it` writes `prototype` when no stage was given. A prototype does not promise production readiness.
