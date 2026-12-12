---
name: gate
description: "Run a go, test small, or no decision before building. Use when someone proposes a feature, when an agent is about to scaffold, or when asked if something is worth building. Ask the open questions in one batch. The person who owns the call can accept an open score in one line. Test small is a thinner first version of the thing they want to make."
argument-hint: "[feature idea in one line]"
allowed-tools: Read Write
metadata:
  version: "0.1.0"
---

# Gate

Run this before any product code. A prototype of the wrong thing is still waste. The only outcomes are **go**, **test small**, and **no**.

Read [references/checklist.md](references/checklist.md) and [references/scoring.md](references/scoring.md). Use the seven headings word for word in the file. A filled pass is [references/example-camptourz.md](references/example-camptourz.md). The other column on that scorecard is [references/example-chat-widget.md](references/example-chat-widget.md). The CampTourz pass watched a map that was already live. Do not copy "build nothing" or "someone who is not you" onto a product that does not exist yet.

If `PRODUCT.md` exists, read it before you score "Does it fit the product and strategy?" Do not copy it into the decision.

## How you talk

Chat is short and plain. The score table stays in `design-loop/DECISION.md`.

- Do not say "sitting" or "decider". Use their name, or "you".
- Do not read scores out as a row of numbers. One sentence for the verdict.
- State the smallest test, the minimum viable outcome, and the stop rule once, in the turn you record them. After that, do not repeat them unless they changed or the person asked.
- If they override you, record it and move on. Do not argue the point again, in this turn or a later one.

## Fast lane or full gate

The fast lane is still this gate. Use it when the work is small or easy to undo. Small is one path inside the current job. Easy to undo means it could come out the same day. One line of evidence on each question in the file.

Use the full gate when the work is a new job, or hard to undo, even when the change is small. A migration, data you have to keep, accounts, or a promise you would have to walk back is hard to undo. Write a sentence or two of evidence.

Same seven questions. Same scores. Same three outcomes. Unknown still scores 0. Do not use half points. Both lanes ask in one batch. The lane changes how much you write in the file, not how many turns you take.

## How to run it

1. Read `LOOP.md`. If the current verdict is no, say so in one line and ask before you open a new pitch. If they override that no, record the accepted risk and continue. Do not re-argue it.
2. Take the idea as one line. If you were not given one, ask for it. If they already said it, do not ask again.
3. Infer what you reasonably can from what they already said. Draft the evidence. Do not ask them to repeat it.
4. Ask only what is still open and would change the verdict. Put those questions in one compact batch. They may answer in a few words or skip any. Do not ask one question per turn. Do not ask for an exact date or an exact cost. A rough sense is enough.
5. If they skip, or you can draft a fair answer, score from that and move on. Follow up only when one fact would flip the verdict and you cannot infer it. One follow-up, still a short batch, then decide.
6. The seven questions, scored in the file under these headings:
   - Should this exist? Name the workaround. If the workaround is "nothing, people do not do this", say so.
   - Is the user real, or is it just you? Who tries it first, and what did they do, say, or pay? If they say the first tester is themselves, that is the answer. Score 1. Do not ask for someone else. Do not insist. Saying it once is enough. Saying it again is an acceptance of that open score: record the accepted risk and move on.
   - Is it a real, frequent, painful problem? Roughly how often, and what it costs when it happens. Not an exact date or an exact figure.
   - Does it fit the product and strategy? A good idea that pulls the product off its job is a no, unless they override that call.
   - What is the smallest test? A thinner first version of the thing they want to make. A clickable prototype or one happy path of that product. See "Test small" below.
   - What is the minimum viable outcome? The result you could observe that makes the idea worth continuing. If they skip, draft one from what they said and show it once. Unknown scores 0 only when you cannot draft one.
   - What would make us stop? A result you could observe. If they skip, draft one. A stop rule that can never be hit is not a rule.
7. Score each question 0, 1, or 2 using [references/scoring.md](references/scoring.md). Scores go in the file only.
8. Pick the outcome, then write the files, then reply in a few sentences.
   - **No.** Any of the first four questions is a 0, and a thinner version of the same product would not change that answer. Say which question failed, in words, not as a number. They can override this in one line. If they do, record the accepted risk, set the verdict to test small unless they named go, and move on. Do not keep the verdict at no after an override.
   - **Test small.** Something is still open, or the honest first step is smaller than the whole product. Offer the choice in "Test small". Do not write the file until they pick, unless they said accept and move on. Then keep the thin version of their product.
   - **Go.** Every question is a 2, or a 1 is accepted. The first build is still the thin version of their product. Go is not permission to skip learning from that version.
9. A high total does not upgrade a 0 in the file. They can still accept that 0 as a risk and move on.
10. The person who owns the call is the name you write on `Decider`. When a 1 is accepted, or any recommendation is overridden, that is the person who accepted it. Their acceptance closes the question. Do not reopen it.

A batch, when you still need answers, sounds like this. Drop any line you can already infer.

```text
A few things I can't tell yet. A few words each is enough, and you can skip any.

- What do people do instead today?
- Who feels this? If the first person to try it is you, say so.
- How often does it come up, roughly, and what does it cost when it does?
- Is this the job you already have, or a new product?
- What would you need to see to keep going?
- What would make you stop?
```

After you record the decision, a reply sounds like this. No score row. No second recap on the next turn.

```text
We'll start with a clickable path of the app, and we'll stop if you can't finish that path. I wrote that down. Next is a set of different ways to do the job. You can pick or combine.
```

## Test small

Test small shrinks the first build. It does not swap the product for something else.

The default is a thinner version of the thing they want to make. A clickable prototype, or one happy path of that app, site, or tool. Name that version in one sentence, in their words for the product.

The other choice is a study that is not that product. Walking the idea in chat is a study. Offer it in the same sentence. Record it only if they pick it.

```text
Test small here is a thin slice of the iPhone app, one path you can tap through. The other option is a study that is not the app, such as walking the flow in chat. Which do you want?
```

If they say "I'm the decider, accept and move on", or they skip the choice, keep the thin version of their product. Note that the study was offered and not chosen. Do not silently replace their app with a chat study.

## Accept and move on

These count as acceptance, in this step or any later one. "I'm the decider, accept and move on." "Accept and move on." "I'll take the risk." "I already said it's me."

Write an `## Accepted risk` section in `design-loop/DECISION.md` with their words, the question or recommendation they overrode, and the outcome you are using. Then continue. Do not ask the batch again. Do not re-argue on a later step. If this gate is part of `/design-loop`, show the directions list in the same turn. If they invoked `/gate` on its own, stop after the verdict and name `/directions` as next.

If the gate file does not exist yet, write it from what you can infer, mark the open scores as accepted, and use verdict test small unless they named go or no. The first build is a thin version of the thing they want to make.

## What you write

Write `design-loop/DECISION.md` with the seven headings, the evidence, the score table, the outcome, the deciding question, the `Decider` line, the smallest test, the minimum viable outcome, and the stop rule. On a no they did not override, list what you refused to build. Add `## Accepted risk` only when they accepted or overrode something. Omit it otherwise. Older files without that section stay valid.

Update only the `## 1. Decide` section of `LOOP.md`:

- Verdict: `go`, `test small`, or `no`. After an override, this is the outcome they accepted, not the one you recommended.
- Decider: their name
- Scores: seven numbers in question order, in the file only
- Smallest test
- Minimum viable outcome
- Stop rule
- Detail: `design-loop/DECISION.md`
- Note: one line when there is an accepted risk, or when this step was skipped. Omit the line otherwise.

Set `Updated:` to today and `/gate`.

If the verdict is no and they have not overridden it, stop. Do not offer to scaffold. Tell them the loop stops here, in one sentence.

If the verdict is test small or go, the next step is `/directions`. That step always shows 6 to 8 options, including their own idea as a labeled option. Do not skip it because they already described a flow. `/build-rules` comes after they pick or combine. The exception is an explicit "skip to" a later step.

<!-- design-loop:contract:start -->
## Shared loop contract

Every command in this loop follows the same rules. This block is copied into each skill from `scripts/loop-contract.md`. Edit it there, then run `node scripts/sync-shared.mjs`.

1. Read `LOOP.md` at the project root. If it does not exist, offer to run `/design-loop init`. Do not fail.
2. Check the step before this one. If it is missing, or the verdict is no, say so and ask whether to continue. A verdict of `skipped`, or a `Note:` that says the step was skipped, means they already chose to move on. Continue. Do not proceed past a no unless they override it.
3. Write only your own section of `LOOP.md` and your own detail file. Never edit another step's section, except to mark a step they told you to skip. For that, set the status fields to `skipped` and add a `Note:` line with their words. Do not invent that step's work.
4. Ignore a section you do not recognize. The file stays open to later additions. A `Note:` line is optional. Older files without it are still valid.
5. Never write a signature. Only a person fills "Signed by".
6. Say a decision once, in the turn you record it. After that, do not restate the smallest test, the minimum viable outcome, or the stop rule unless it changed or they asked. Keep replies short.
7. The person named on `Decider` can accept any open score, or override any recommendation, in one line. Record it as an accepted risk in `design-loop/DECISION.md` and move on. Never re-argue a recorded override. In replies, use their name or "you". Do not say "decider".
8. Talk in plain sentences. Do not say "sitting". Do not read scores out as a row of numbers. Scores stay in the record files. Summarize the verdict in one sentence.
9. At any point, "I'm the decider, accept and move on" (or the same idea in their words) accepts the open scores and continues. "skip to <step>" jumps to that step and notes each skipped step in `LOOP.md`.
<!-- design-loop:contract:end -->
