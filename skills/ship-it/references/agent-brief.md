# Agent brief: do not call it done early

Before you say a pass is finished, fill [definition-of-done.md](definition-of-done.md) and [launch-checklist.md](launch-checklist.md) for the scope in [scope-and-timeline.md](scope-and-timeline.md). Name the stage there: prototype or release. If nobody named a stage, write prototype. A prototype tests the job and does not promise production readiness. It may be rough only in the ways that file names. It is never rough on a blocker finding, on critical-path accessibility, or on copy that states the wrong outcome. A prototype states what people are looking at, and the date of the first visible fix. Copy the smallest test, the minimum viable outcome, and the stop rule from `LOOP.md` in their words.

Run design-review-checks (`npx design-review-checks`) on the UI you touched. If a blocker finding remains, the work is not done. Put it in [triage.md](triage.md). Do not move a blocker to fast-follow to clear the list.

[example-camptourz-color-tokens](example-camptourz-color-tokens/) is a filled packet, with the design-review report attached. Copy its shape. The open contrast blocker there stays a blocker.

You still owe the rows the checks do not cover: empty, loading, error, and success states, a keyboard pass, stylesheet contrast, performance of the path you care about, and the one analytics event this release is for. After it ships, write the visible fix: what we heard, what we changed, and when we shipped it.

The person's explicit request is the floor. If they asked for a launch review, do the review. Do not add scope while you do it.

When you finish, fill [sign-off.md](sign-off.md) with what you actually tried, including the stage. Leave the human signature line for a person. Leave the visible fix table empty until a fix has shipped. It does not block the signature.
