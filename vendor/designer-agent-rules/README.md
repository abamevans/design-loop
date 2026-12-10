# Designer Agent Rules

A practical kit of rules, prompts, and evaluation sheets for product designers who build with AI coding agents.

In a fast-paced world, AI makes generating screens almost free. Speed turns into generic layouts, bloated dashboards, competing buttons, vague copy, and missing states unless taste is written down as rules.

Four kits stop that slop:

- [should-we-build-this](https://github.com/abamevans/should-we-build-this): stop idea slop before prototyping
- `designer-agent-rules` (this repo): stop interface slop while the agent builds
- [design-review-checks](https://github.com/abamevans/design-review-checks): catch system, accessibility, and copy slop on every pull request
- [definition-of-done](https://github.com/abamevans/definition-of-done): stop shipping slop with a signed launch bar

They run as a loop, not a straight line: I set direction before the should-we-build-this gate, and what I learn after shipping feeds back in.

## A ride confirmation, before and after

Same job, twice: confirm an Economy ride with Halden, a made-up ride service. Nothing here is from a real product. Before is a typical unguided pass. After is that job rebuilt with the rules in this repo. Open `examples/ride-booking/` in a browser to use both screens.

![Before and after a Halden ride confirmation. Before is unguided AI output: a gradient banner, four KPI cards, and three primary buttons. After uses designer-agent-rules: the route, a 4 minute ETA, an $18.40 fare, one request button, and the high-demand and driver-cancel states.](assets/ride-booking-before-after.png)

| Unguided failure | Rule that fixes it |
|---|---|
| Purple-to-blue gradient banner and a glowing "AI-Powered Smart Match" badge | [anti-patterns](rules/anti-patterns.mdc) bans purple gradients, glass, and neon glow. [design-tokens](rules/design-tokens.mdc) keeps the screen on one neutral set. |
| Four KPI cards ("98.4% On-Time Score", "Carbon Offset +12%", "Surge Index: Optimal", "4.97 Rating") push the fare and the pickup down the page | [anti-patterns](rules/anti-patterns.mdc) says not to decorate the task with a fake dashboard. [ui-quality-bar](rules/ui-quality-bar.mdc) says the eye lands on the job. |
| Three primary buttons at once: "Confirm Now", "Upgrade to Luxe", and "Share Trip" | [ui-quality-bar](rules/ui-quality-bar.mdc): one clear primary action per view. |
| "Click here to seamlessly initiate your curated mobility experience." | [copywriting](rules/copywriting.mdc): no "click here", no filler, and the button names the outcome. |
| Low-contrast trip details, and icon buttons with no accessible name | [accessibility](rules/accessibility.mdc): WCAG AA contrast, and an accessible name on every icon button. |
| No street address, no fare, no surge confirmation, and no recovery if the driver cancels | [ui-quality-bar](rules/ui-quality-bar.mdc) requires the states the path can actually hit, with copy that says what to do next. |

This is how I brief an agent when I want to go from a question to a working prototype, and I want the result to look designed, not generated. It is not a design system. It is a way to put your taste in writing so a model can be held to it. I use these with Cursor and Claude Code. They will work with any agent that can read a project file.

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
| `prompts/` | Starting points for a single session: explore directions, kickoff, critique, PRD to prototype, a short usability script, write your own rubric |
| `evals/` | A simple rubric and a filled-in scoring sheet for judging generated UI |
| `examples/ride-booking/` | A ride confirmation before and after: unguided output next to the same screen built with these rules |
| `examples/signup-form/` | A tiny before/after you can open in a browser |

## Quick start

### Cursor

Keep this kit together. Put it in the project as `design-rules/` so `rules/`, `prompts/`, `evals/`, `AGENTS.md`, and `CLAUDE.md` stay next to each other. Paths in the brief assume that layout.

Also copy `design-rules/rules/*.mdc` into `.cursor/rules/` so Cursor loads them. Those copies refer to each other by file name (`design-tokens.mdc`, `prototype-to-learn.mdc`). They still point at `evals/rubric.md` from the kit root, so do not copy the `.mdc` files alone and drop `evals/`.

1. If the direction is still open, paste `prompts/explore-directions.md` and pick one. Then open a new agent chat and paste `prompts/kickoff-prototype.md`. Fill in the blanks at the top.
2. When you have a screen, run `prompts/critique-a-screen.md`, or score it with `evals/rubric.md`.

### Claude Code

1. Copy `CLAUDE.md` to the root of your project (or merge it with one you already have), and keep the rest of the kit in `design-rules/`.
2. Point the session at `design-rules/rules/`, or paste the relevant rule at the start.
3. Use the same prompts and evals as above.

### Any other agent

Treat `AGENTS.md` as the project brief. The files in `rules/` are the standing quality bar. The files in `prompts/` start a single session.

## How I use this on a real prototype

1. Write the question I want to answer in one sentence, plus who it's for and what "done" means.
2. If I have not picked a direction, I run `prompts/explore-directions.md` and I choose before anyone writes code.
3. Point the agent at `prompts/kickoff-prototype.md` and the rules. Ask for one happy path that actually runs.
4. Use the thing. Click it. Tab through it. Resize it.
5. Score it against the rubric. Anything below a 3, or a prototype that doesn't run, goes back with specific misses, not "make it nicer."
6. Stop when I have learned what I came to learn. Don't let the agent keep decorating.

The evals are also useful when you are designing a product that *generates* UI. Before you can teach a model what good output looks like, you need a written bar and a way to score it. The rubric in `evals/` is a starting point for that conversation, using a made-up interface, not a production design system.

## A note on taste

Rules don't replace judgment. They make judgment repeatable enough to share with an agent, a collaborator, or a future session. If a rule in this kit fights the problem in front of you, change the rule and write down why.

## License

MIT © 2026 Adam Evans. See [LICENSE](LICENSE).

Personal site: [adamevans.us](https://adamevans.us)
