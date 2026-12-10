# Prompt: Kick off a prototype

Copy this into a new agent session. Replace the bracketed lines. Attach or point to the rules in this kit if they are not already in the project.

---

You are helping me prototype in code. Follow `AGENTS.md` and the rules in `rules/` (or `.cursor/rules/` if that is where they were copied). Start with `prototype-to-learn.mdc`, `ui-quality-bar.mdc`, and `design-tokens.mdc`. My explicit request is the floor. Do not add what I did not ask for.

## The question I want to answer

[One sentence. Example: "Can someone create a shared packing list and add an item in under a minute without an account?"]

## Who it's for

[Short description of the person and the situation they are in.]

## The job to be done

[The one job this version should support.]

## What "done" means for this pass

- A running local prototype I can use today
- One happy path, plus empty, loading, and error states for that path
- Real copy, keyboard-accessible, usable at a narrow phone width and on desktop
- A short README that restates the question and how to run it

## What to leave out

[Anything that is out of scope. If you are unsure, leave out accounts, settings, and extra pages.]

## Constraints

- Use the token set in `design-tokens.mdc` unless I provide another.
- Do not invent features I did not ask for.
- If you have to choose between a prettier layout and a working path, make the path work.

## When you're finished

Tell me: how to run it, what this version can teach me, what you skipped, and the first thing I should try as a user.
