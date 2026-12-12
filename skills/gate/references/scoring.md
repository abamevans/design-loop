# Scoring

Score each question 0, 1, or 2. Do not use half points. The question text matches the headings in [checklist.md](checklist.md).

The fast lane uses this same sheet. One line of evidence. The scores and the three outcomes stay the same. [checklist.md](checklist.md) says when that lane applies, and when the full gate is required. Both lanes ask the open questions in one batch.

Write the table in the decision file. Do not read it out as a row of numbers.

| Score | Meaning |
|---|---|
| 0 | No, or unknown. You cannot point at evidence, and you cannot fairly infer it. They can accept this as a risk in one line. |
| 1 | Weak. Some evidence, or the only evidence is the person you are talking to. They can accept this in one line. |
| 2 | Yes. For the user question, someone other than them, with a fact about what that person did, said, or paid. The builder as first tester is a 1, not a 2. The smallest test needs one thin path of their product you could try this week. The outcome and the stop rule each need a result you could observe. |

| Question | Score | Evidence |
|---|---|---|
| Should this exist? |  |  |
| Is the user real, or is it just you? |  |  |
| Is it a real, frequent, painful problem? |  |  |
| Does it fit the product and strategy? |  |  |
| What is the smallest test? |  |  |
| What is the minimum viable outcome? |  |  |
| What would make us stop? |  |  |

## Outcome

**No.** Any of the first four questions is a 0, and a thinner version of the same product would not change that answer. Do not build, unless they override this in one line. If they do, record the accepted risk, set the verdict to test small unless they named go, and move on. Do not re-argue.

**Test small.** A question is still open, or the honest first step is smaller than the whole product. The build is a thin version of the thing they want to make: a clickable prototype or one happy path. Offer a study that is not that product as the other choice. Record the study only if they pick it. If they accept and move on, keep the thin version of their product.

**Go.** Every question is a 2, or a 1 is accepted by the person who owns the call. The first build is still the thin version of their product. Go is not permission to skip learning from that version.

A high total does not upgrade a 0 in the file. They can still accept that 0 as a risk and move on.

**Decider.** The name of the person who owns the call. In chat, say their name or "you". This person can accept any open score, or override any recommendation, in one line. Record that under `## Accepted risk`. Do not ask for a second person.
