# should-we-build-this

Building is cheap now. Deciding what deserves to exist is the hard part. This is a gate to run before a prototype, so a team does not spend a sitting on idea slop.

Inspired by Meaghan Choi's UXCon Vienna 2026 talk, [Design Will Never Be the Same](https://www.youtube.com/watch?v=na1OyJ3E7Kc).

## The four kits

Decide, then build, then review, then ship.

| Step | Kit | What it is for |
|---|---|---|
| Decide | should-we-build-this (this repo) | Go, test small, or no, before any prototype |
| Build | [designer-agent-rules](https://github.com/abamevans/designer-agent-rules) | How to build the thin slice once the gate says yes |
| Review | [design-review-checks](https://github.com/abamevans/design-review-checks) | Design system, accessibility, and copy, checked like tests |
| Ship | [definition-of-done](https://github.com/abamevans/definition-of-done) | The launch bar, written down, and signed |

Test small stops at the test. Definition of done starts when you decide to ship.

## The questions

These six lines are the gate. The checklist, the score sheet, the worked example, and the Cursor rule use them word for word.

1. Should this exist?
2. Is the user real, or is it just you?
3. Is it a real, frequent, painful problem?
4. Does it fit the product and strategy?
5. What is the smallest test?
6. What would make us stop?

## How to use it

1. Fill in [checklist.md](checklist.md) with evidence, not hope.
2. Score it with [scoring.md](scoring.md). The only outcomes are **go**, **test small**, and **no**.
3. Read [example.md](example.md) for a filled-in pass on [CampTourz](https://camptourz.com), a public map where campers look at real 360-degree campsite views before they book.
4. If an agent is about to scaffold a project, point it at [AGENTS.md](AGENTS.md). In this repo, Cursor loads [.cursor/rules/should-we-build-this.mdc](.cursor/rules/should-we-build-this.mdc) on its own (`alwaysApply: true`). [rules/should-we-build-this.mdc](rules/should-we-build-this.mdc) is the same rule, for copying into another project. Put that copy in `.cursor/rules/` so Cursor applies it there too.

## What this is not

A business-case template. A roadmap. Permission to build a full product because one question scored well.

## License

MIT. Copyright (c) 2026 Adam Evans.
