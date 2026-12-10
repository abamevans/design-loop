# Launch checklist

Check the box only after you did the thing. A blank box is not a yes. One list covers a prototype and a release. On a release, delete the Prototype section.

## Scope

- [ ] The job is one sentence, and the in-list matches what is actually built.
- [ ] Out of scope is written down, including the fast-follows.
- [ ] The stage is prototype or release, and it matches [scope-and-timeline.md](scope-and-timeline.md).
- [ ] The smallest test, the minimum viable outcome, and the stop rule are copied from `LOOP.md`.

## Prototype

Delete this section on a release.

- [ ] The packet says what a person can try, and that a prototype does not promise production readiness.
- [ ] The roughness is named in [scope-and-timeline.md](scope-and-timeline.md). None of it is a blocker finding, critical-path accessibility, or copy that states the wrong outcome.
- [ ] The screen states the promise, in the words named under Promise.
- [ ] A date is written for the first visible fix.

## Checks

- [ ] `npm run design-review` was run on this release's UI.
- [ ] There are no blocker findings. Warnings are listed in triage, or fixed.
- [ ] Token, component, accessibility, and copy rows in [definition-of-done.md](definition-of-done.md) match that report.

## By hand

- [ ] Tabbed through the job on a keyboard. Focus is visible.
- [ ] Empty, loading, error, and success were forced, not assumed.
- [ ] Phone width and a desktop width. No horizontal scroll on the job.
- [ ] The stylesheet was checked for contrast where the automated contrast check does not look (it only reads inline styles).

## Learning

The last box stays open until the fix ships. It does not block the signature.

- [ ] The first-week question has an event, and you saw it fire once.
- [ ] You know where you will read that event.
- [ ] The visible fix is written in [scope-and-timeline.md](scope-and-timeline.md): what we heard, what we changed, when we shipped it.

## Decision

- [ ] Blockers are empty.
- [ ] Someone signed [sign-off.md](sign-off.md).
