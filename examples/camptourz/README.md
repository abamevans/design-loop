# One real run: CampTourz

[CampTourz](https://camptourz.com) is a free map where campers look at real campsites in 360 before they book. Booking happens on Recreation.gov. I ran the loop on two pitches and, later, on a color pass. These are not one continuous build. The 360 pitch stayed on the live map. The color pass is a launch packet on the public site, and it is not signed.

A new project starts with `/design-loop`. That walk asks before each step, stops when the verdict is no unless you override it, and waits between the brief and the review until you say the build is ready. It prepares a launch packet only when you explicitly ask, and it leaves `Signed by` blank. You can accept an open call in one line, or skip to a step. This folder is the record of an older run. The 360 pitch is test small. The map was already live, so that test was one camper using it, and the learned line says not to add a screen for that pass. Direction is still `not started`. On a walk, the next question would be `Ready for directions?`, and the answer here is no. A product that does not exist yet is different: test small is a thin version of that product, unless you pick a study.

## Decide

Same seven questions. The files are [the chat widget](../../skills/gate/references/example-chat-widget.md) and [the 360 preview](../../skills/gate/references/example-camptourz.md). The scorecard is [assets/decision-gate-example.png](../../assets/decision-gate-example.png). On a new product, test small is a thinner first version of the thing you want to make. The result that would make the idea worth continuing is written in the decision file.

| Pitch | Scores | Verdict |
|---|---|---|
| AI Trip Concierge Chat Widget | 0 0 0 0 0 0 0 | no |
| CampTourz 360-view campsite preview | 1 0 1 1 2 2 2 | test small |

The 360 verdict is test small because the user question was still open. I own that call. On this pass the file did not treat my name as the answer, and the test stayed on the live map. [LOOP.md](LOOP.md) in this folder stops there. On a new run, if you say you are the first tester, the loop records that and moves on.

## Review and ship

The color and border pass is a different job. The packet is [skills/ship-it/references/example-camptourz-color-tokens/](../../skills/ship-it/references/example-camptourz-color-tokens/README.md).

- The machine check on the configured color blockers passed. 0 color blockers, 595 warnings. The warnings are spacing and type, listed as fast-follow.
- Two text pairs on emerald are still under WCAG 2.2 AA. Dark-theme date ends are white on emerald at 2.80:1. The light-theme group badge is 3.21:1 at 9px. Both stay blockers.
- The signature lines are blank.

A green check is not the same as done.
