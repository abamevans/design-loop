# should-we-build-this

Building is cheap now. Deciding what deserves to exist is the hard part. This is a gate to run before a prototype, so a team does not spend a sitting on idea slop.

Inspired by Meaghan Choi's UXCon Vienna 2026 talk, [Design Will Never Be the Same](https://www.youtube.com/watch?v=na1OyJ3E7Kc).

Use it with [designer-agent-rules](https://github.com/abamevans/designer-agent-rules), which is how to build once the gate says yes, and [design-review-checks](https://github.com/abamevans/design-review-checks), which is how to score what you built.

## How to use it

1. Fill in [checklist.md](checklist.md) with evidence, not hope.
2. Score it with [scoring.md](scoring.md). The only outcomes are **go**, **test small**, and **no**.
3. Read [example.md](example.md) if you want to see a filled-in pass.
4. If an agent is about to scaffold a project, point it at [AGENTS.md](AGENTS.md) or `rules/should-we-build-this.mdc` first. It does not write product code until the gate has an outcome.

## What this is not

A business-case template. A roadmap. Permission to build a full product because one question scored well.

## License

MIT. Copyright (c) 2026 Adam Evans.
