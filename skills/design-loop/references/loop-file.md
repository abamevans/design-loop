# The LOOP.md file

`LOOP.md` sits at the project root. It is the short status. The long write-up for each step is a file under `design-loop/`. Commit both.

Each command writes one section and does not edit the others. A section you do not recognize stays as it is. That is how the file can grow later without breaking the commands you have now.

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
Scores: 1 0 1 1 2 2
Smallest test: One camper, one sitting, on the live map. Three counts. No new screen.
Stop rule: Five sittings with no 360 opened, or the coverage split does not change the choice, or the sitting needs an out-of-scope feature.
Detail: design-loop/DECISION.md

## 2. Direction   (written by /directions)

Chosen: not started
Detail: design-loop/DIRECTION.md

## 3. Build       (written by /build-rules)

Question this build answers: not started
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
