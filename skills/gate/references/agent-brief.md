# Agent brief: run this gate before you build

You are about to prototype. Do not write product code until this gate has an outcome.

Read [checklist.md](checklist.md) and [scoring.md](scoring.md). Score the seven questions below in the file. Fill them from the brief in front of you. Infer what you can. If a cell has no evidence and you cannot fairly infer it, score it 0 and say "unknown". They can accept that 0 in one line.

## Fast lane

The fast lane is still this gate. It takes a few minutes when the work is small or easy to undo. Small is one path inside the current job. Easy to undo means you could take it out the same day. One line of evidence per question in the file. Same scores. Same three outcomes.

Use the full gate when the work is a new job, or hard to undo, even when the change is small. A migration, data you have to keep, accounts, or a promise you would have to walk back is hard to undo. Unknown still scores 0.

Ask whatever is still open in one batch. They can answer briefly or skip any. Do not ask one question per turn. Do not ask for an exact date or an exact cost.

## Questions

- Should this exist?
- Is the user real, or is it just you? They can be the first tester. That is a 1. Do not ask for someone else.
- Is it a real, frequent, painful problem?
- Does it fit the product and strategy?
- What is the smallest test? A thin version of the thing they want to make, unless they pick a study.
- What is the minimum viable outcome?
- What would make us stop?

## Outcomes

- **No.** Any of the first four questions is a 0, and a thinner version of the same product would not change that answer. Say which question failed, in words. Do not scaffold. They can override this in one line. If they do, record the accepted risk and move on. Do not re-argue.
- **Test small.** Something is still open. Build a thin version of the thing they want to make. Offer a study that is not that product in the same sentence. Do not swap in the study unless they pick it. If they accept and move on, keep the thin version.
- **Go.** Every question is a 2, or a 1 is accepted. The first build is still the thin version of their product.

The person named on `Decider` owns the call. In chat, use their name or "you". When they accept a score or override a recommendation, write `## Accepted risk` and move on.

A launch, later, uses /ship-it. Leave that step closed for a test.

The person's explicit request is the floor. If they asked for this gate, run the gate. Do not skip it because the idea sounds clear, unless they said skip to a later step. If they asked for the full gate, write the full evidence. Still ask in one batch.

## When you finish

Reply in a few sentences: the verdict, what the first build is, and the next step. Write the scores, the outcome, who owns the call, the smallest test, the minimum viable outcome, and the stop rule in the file. Say those three lines once. Do not repeat them on the next turn. If you built something, say what you refused to build.
