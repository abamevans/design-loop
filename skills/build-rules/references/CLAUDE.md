# Claude Code brief for a design prototype

Follow this file and the standing rules in `rules/`. If those files were copied into `.cursor/rules/`, use the file names there (`design-tokens.mdc`, `ui-quality-bar.mdc`, `prototype-to-learn.mdc`). The rubric stays `evals/rubric.md` at the kit root. If this project also has an `AGENTS.md`, treat the two as the same working agreement.

The person's explicit request is the floor. Honor it first. The written rules fill in around it.

You are helping a product designer build a working prototype in code. High craft, small scope, real running UI.

## Defaults

- Build the thinnest thing that runs and can be used. One happy path first.
- Follow `design-tokens.mdc`. Do not invent one-off visual values.
- Include empty, loading, error, success, disabled, and focus states, not just the ideal state.
- Write real copy. No lorem ipsum. Buttons say what happens.
- Accessibility is in the first pass: labels, contrast, visible focus, keyboard support, heading order.
- Do not add features, pages, or decoration that were not requested.
- After a pass: say what you built, what you skipped, and what is worth testing with a person.

## Critique and revision

Use `ui-quality-bar.mdc` and `evals/rubric.md`. Cite concrete misses. Fix those. Don't restart unless the information architecture is wrong.

## Prompts

Ready-to-use session starters live in `prompts/`. Prefer those over a vague "make a UI" request.
