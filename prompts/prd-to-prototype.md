# Prompt: Turn a PRD into a clickable prototype

Paste a short product brief or PRD under the placeholder. This prompt is for a *learning* prototype, not a complete build of everything in the document.

---

Here is a product brief. Turn it into a working, clickable prototype I can use to test the core idea.

Follow `AGENTS.md` and the rules in `rules/`.

## Brief

[Paste the PRD or a 1 to 2 page brief here.]

## How to read the brief

- Pull out the problem, the person, and the single most important job.
- Ignore roadmap items, launch plans, and secondary surfaces unless they are required for that job.
- If the brief is ambiguous, write down your assumption and pick the smaller interpretation.

## What to build

- A running prototype of the primary flow only
- Real copy, taken or tightened from the brief. No lorem ipsum.
- Empty, loading, error, and success states for that flow
- The token set in `rules/design-tokens.mdc`, unless the brief already specifies a visual language
- A short README: the question we are testing, how to run it, and a list of what you left out

## What not to build

Do not implement the full product. Do not add account systems, admin tools, or marketing pages unless the brief's core job depends on them.

## When you're finished

Summarize: the job you implemented, the assumptions you made, the flows you skipped, and a suggested test prompt for a first user session.
