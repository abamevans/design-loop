# Evaluating generated UI

Use this when you want a written quality bar, not just a gut check.

It is useful in two situations:

1. You asked an agent to generate a prototype, and you need to decide what to send back.
2. You are designing a product that generates interfaces, and you need a first pass at "what does good look like?" before you talk about models, tooling, or automation.

The rubric is generic on purpose. It is not a company's design system. If you use it on a real product, swap in that product's tokens, voice, and accessibility standard, and keep the scoring habit.

`../prompts/write-your-rubric.md` is how I turn my own critique notes into a personal rubric. I edit the draft before I use it. `rubric.md` stays the shared bar.

## How to use it

1. Make sure the prototype runs. If it doesn't, stop. That is a fail.
2. Open `rubric.md` and score each dimension from 1 to 5 with one piece of evidence.
3. Mark blockers (keyboard, contrast, missing labels, dead primary action).
4. Write three fixes, in order of leverage. Send those back to the agent. Don't ask it to "make it nicer."
5. Re-score after the revision. If you want a worked example, see `scoring-sheet.example.md`, which scores the Harbor Notes screens. In this repo they are `examples/signup-form/`.
