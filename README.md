# should-we-build-this

In a fast-paced world, AI makes building a prototype almost free. Teams flood products with idea slop: features nobody asked for, built just because an agent could scaffold them in an hour. This repo is the first guardrail in the four-repo system. It stops that slop before a single line of code is written.

![Decision gate scorecard. The AI Trip Concierge Chat Widget scores 0 on all six questions and is blocked as idea slop, verdict No. The CampTourz 360-view campsite preview scores 1, 0, 1, 1, 2, 2 and is passed to test small.](assets/decision-gate-example.png)

Same six questions, two pitches. The chat widget has no verified user, no fit with the product, and no stop rule, so the verdict is no. The [CampTourz](https://camptourz.com) 360-view campsite preview names the workaround, the pain before booking, a sitting on the live map, and a stop rule, so the verdict is test small. The filled-in pass is [example.md](example.md).

## The four kits

Decide, then build, then review, then ship. Each kit stops one kind of slop. I run these kits as a loop: I set direction before this gate, and what I learn after shipping feeds back into the next pass.

| Slop | Kit | What it stops |
|---|---|---|
| Idea slop | should-we-build-this (this repo) | A prototype before the gate says go, test small, or no |
| Interface slop | [designer-agent-rules](https://github.com/abamevans/designer-agent-rules) | A thin slice built without the rules for how to build it, once the gate says yes |
| Review slop | [design-review-checks](https://github.com/abamevans/design-review-checks) | Design system, accessibility, and copy left unchecked |
| Shipping slop | [definition-of-done](https://github.com/abamevans/definition-of-done) | A launch with no written bar and no signature |

Test small stops at the test. Definition of done starts when you decide to ship.

## The questions

These six lines are the gate. The checklist, the score sheet, the worked example, and the Cursor rule use them word for word.

1. Should this exist?
2. Is the user real, or is it just you?
3. Is it a real, frequent, painful problem?
4. Does it fit the product and strategy?
5. What is the smallest test?
6. What would make us stop?

## Fast lane

I keep a two-minute fast lane for work that is small or easy to undo. It is still this gate: the same six questions, one line each, and the same three verdicts: go, test small, and no. Unknown still scores 0. I name the decider, the one person who owns the call. Naming the decider does not answer "Is the user real, or is it just you?" That question still needs a person who is not the builder.

Small is one path inside the current job. Easy to undo means I could take it out the same day. A new job takes the full checklist. So does work that is hard to undo, even when the change is small: a migration, data I have to keep, accounts, or a promise I would have to walk back. The split is in [checklist.md](checklist.md).

## How to use it

1. Use the two-minute fast lane in [checklist.md](checklist.md) when the work is small or easy to undo. Use the full checklist when it is a new job or hard to undo. Write the evidence you have.
2. Score it with [scoring.md](scoring.md). The only outcomes are **go**, **test small**, and **no**. Name the decider, the one person who owns the call.
3. Read [example.md](example.md) for a filled-in pass on [CampTourz](https://camptourz.com), a public map where campers look at real 360-degree campsite views before they book.
4. If an agent is about to scaffold a project, point it at [AGENTS.md](AGENTS.md). In this repo, Cursor loads [.cursor/rules/should-we-build-this.mdc](.cursor/rules/should-we-build-this.mdc) on its own (`alwaysApply: true`). [rules/should-we-build-this.mdc](rules/should-we-build-this.mdc) is the same rule, for copying into another project. Put that copy in `.cursor/rules/` so Cursor applies it there too.

## What this is not

A business-case template. A roadmap. Permission to build a full product because one question scored well.

## License

MIT. Copyright (c) 2026 Adam Evans.
