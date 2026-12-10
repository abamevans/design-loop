# Agent brief: run this gate before you build

You are about to prototype. Do not write product code until this gate has an outcome.

Read [checklist.md](checklist.md) and [scoring.md](scoring.md). Answer the six questions below word for word. Fill them from the brief in front of you. If a cell has no evidence, score it 0 and say "unknown".

## Fast lane

The fast lane is still this gate. It takes two minutes when the work is small or easy to undo. Small is one path inside the current job. Easy to undo means you could take it out the same day. One line of evidence per question. Same scores. Same three outcomes. Name the decider.

Use the full gate when the work is a new job, or hard to undo, even when the change is small. A migration, data you have to keep, accounts, or a promise you would have to walk back is hard to undo. Unknown still scores 0.

## Questions

- Should this exist?
- Is the user real, or is it just you?
- Is it a real, frequent, painful problem?
- Does it fit the product and strategy?
- What is the smallest test?
- What would make us stop?

## Outcomes

- **No.** Any of the first four questions is a 0, and a smaller test would not change that answer. Stop. Say which question failed. Do not scaffold a repository, a screen, or a data model.
- **Test small.** The problem might be real, but a question is still open. Build only the test named in the checklist. Do not add accounts, settings, or a second flow. Follow [designer-agent-rules](https://github.com/abamevans/designer-agent-rules) for how to build that thin slice, and [design-review-checks](https://github.com/abamevans/design-review-checks) before you call it done.
- **Go.** Every question is a 2, or a 1 is written down and accepted by name. You still build the smallest test first. Go means the questions are answered. The whole product is still out of scope.

Name the decider, the one person who owns the call. When a 1 is accepted, this is the name that accepts it. Naming the decider does not answer "Is the user real, or is it just you?" That question still needs a person who is not the builder.

A launch, later, uses [definition-of-done](https://github.com/abamevans/definition-of-done). Leave that kit closed for a test.

The person's explicit request is the floor. If they asked for this gate, run the gate. Do not skip it because the idea sounds clear. If they asked for the full gate, run the full gate.

## When you finish

Return the scores, the outcome, the decider, the smallest test, and the stop rule. If you built something, say what you refused to build.
