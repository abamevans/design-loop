# Agent brief: run this gate before you build

You are about to prototype. Do not write product code until this gate has an outcome.

Read [checklist.md](checklist.md) and [scoring.md](scoring.md). Fill them from the brief in front of you. If a cell has no evidence, score it 0 and say "unknown".

## Outcomes

- **No.** Stop. Say which question failed. Do not scaffold a repository, a screen, or a data model.
- **Test small.** Build only the test named in the checklist. Do not add accounts, settings, or a second flow. Follow [designer-agent-rules](https://github.com/abamevans/designer-agent-rules) for how to build that thin slice, and [design-review-checks](https://github.com/abamevans/design-review-checks) before you call it done.
- **Go.** Still build the smallest test first. Go means the questions are answered, not that the whole product is in scope.

The person's explicit request is the floor. If they asked for this gate, run the gate. Do not skip it because the idea sounds clear.

## When you finish

Return the scores, the outcome, the smallest test, and the stop rule. If you built something, say what you refused to build.
