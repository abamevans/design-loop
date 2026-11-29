# Designer Agent Rules

A practical kit of rules, prompts, and evaluation sheets for product designers who build with AI coding agents.

This is how I brief an agent when I want to go from a question to a working prototype, and I want the result to look designed, not generated. It is not a design system. It is a way to put your taste in writing so a model can be held to it.

I use these with Cursor and Claude Code. They will work with any agent that can read a project file.

## Who it's for

Product designers who prototype in code, or want to start. Design engineers and PMs who brief agents on interface work. Anyone who has watched a model produce a polished-looking screen that falls apart the moment you click, tab, or shrink the window.

If you only need help in a visual design tool, this is not that.

## Philosophy

**Prototype in code.** If you are testing an interaction, a flow, or a new kind of interface, a picture of the interface is not the prototype. Build something you can use. Keep it small enough to finish in a sitting.

**Taste is a set of rules.** "Make it feel premium" is not a brief. Spacing, hierarchy, states, copy, and accessibility are. Write the bar down. An agent can only hit a target you can describe. An explicit request is the floor: if someone asks for a table, they get a table, and taste only fills in around that.

**Evaluate what you get.** Don't accept the first pass because it looks busy and modern. Score it. Write down what failed. Send the misses back. The loop is: generate, evaluate, tighten the rules, generate again.

**Build to learn.** Start with the question you need answered. Ship the thinnest working version that can answer it. Then decide whether to refine, throw away, or turn it into a product. A stack of untested prototypes is not progress. Speed is cheap now. The constraint is vision and taste.

**Use generative UI smartly.** Generative UI should meet people in the moment, inside the task they're doing. We used to hand-code every screen. Now the possibilities are infinite, so we design with rules: infinite output under written supervision. Our time goes to solving problems, not fixing AI bugs and sloppy patterns.

## What's in the kit

| Path | What it is |
|---|---|
| `AGENTS.md` / `CLAUDE.md` | Project-level brief to drop in the root of a prototype |
| `rules/` | Standing Cursor-style `.mdc` rules: building to learn, quality bar, tokens, accessibility, copy, anti-patterns, generative UI |
| `prompts/` | Starting points for a single session: kickoff, critique, PRD to prototype, a short usability script |
| `evals/` | A simple rubric and a filled-in scoring sheet for judging generated UI |
| `examples/signup-form/` | A tiny before/after you can open in a browser |

## Quick start

### Cursor

Keep this kit together. Put it in the project as `design-rules/` so `rules/`, `prompts/`, `evals/`, `AGENTS.md`, and `CLAUDE.md` stay next to each other. Paths in the brief assume that layout.

Also copy `design-rules/rules/*.mdc` into `.cursor/rules/` so Cursor loads them. Those copies refer to each other by file name (`design-tokens.mdc`, `prototype-to-learn.mdc`). They still point at `evals/rubric.md` from the kit root, so do not copy the `.mdc` files alone and drop `evals/`.

1. Open a new agent chat and paste `prompts/kickoff-prototype.md`. Fill in the blanks at the top.
2. When you have a screen, run `prompts/critique-a-screen.md`, or score it with `evals/rubric.md`.

### Claude Code

1. Copy `CLAUDE.md` to the root of your project (or merge it with one you already have), and keep the rest of the kit in `design-rules/`.
2. Point the session at `design-rules/rules/`, or paste the relevant rule at the start.
3. Use the same prompts and evals as above.

### Any other agent

Treat `AGENTS.md` as the project brief. The files in `rules/` are the standing quality bar. The files in `prompts/` start a single session.

## How I use this on a real prototype

1. Write the question I want to answer in one sentence, plus who it's for and what "done" means.
2. Point the agent at `prompts/kickoff-prototype.md` and the rules. Ask for one happy path that actually runs.
3. Use the thing. Click it. Tab through it. Resize it.
4. Score it against the rubric. Anything below a 3, or a prototype that doesn't run, goes back with specific misses, not "make it nicer."
5. Stop when I have learned what I came to learn. Don't let the agent keep decorating.

The evals are also useful when you are designing a product that *generates* UI. Before you can teach a model what good output looks like, you need a written bar and a way to score it. The rubric in `evals/` is a starting point for that conversation, using a made-up interface, not a production design system.

## A note on taste

Rules don't replace judgment. They make judgment repeatable enough to share with an agent, a collaborator, or a future session. If a rule in this kit fights the problem in front of you, change the rule and write down why.

## License

MIT © 2026 Adam Evans. See [LICENSE](LICENSE).

Personal site: [adamevans.us](https://adamevans.us)
