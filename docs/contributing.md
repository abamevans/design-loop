# Contributing

This kit stays small on purpose. A new rule should earn its place by helping a designer ship a better prototype, not by adding coverage for its own sake.

## What is useful

- A tighter version of an existing rule, with a clearer test for "good"
- A prompt you have actually used, with the blanks a designer still has to fill in
- A small, generic before/after that shows a specific miss (spacing, states, copy, keyboard support)
- An improvement to the rubric or scoring sheet that makes it faster to use

## What is not useful

- Confidential work from a job, a client, or a private product. Scrub it or leave it out.
- A dump of raw model output with no critique
- A full design system or component library. This repo is a brief, not a library.
- Rules that only say "make it beautiful" or "use best practices"

## How to propose a change

1. Open an issue or a pull request with the problem you hit, not just the new text.
2. If you are adding a rule, include: when it should apply, what the agent should do, and how a human can tell it worked.
3. Keep the voice plain and specific. Short sentences. No jargon for its own sake.
4. Match the existing file shape. Standing rules live in `skills/build-rules/references/rules/` as `.mdc` with YAML frontmatter. Prompts live in `skills/build-rules/references/prompts/`.

## Voice

Write like you are briefing a sharp colleague. Confident, practical, no filler. Prefer examples over adjectives.

## License

By contributing, you agree that your contribution is licensed under the MIT License in this repository.
