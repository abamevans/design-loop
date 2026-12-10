# Launch checklist

CampTourz color tokens and border contrast. A box is checked only for something that was done on 29 Nov 2026. Detail is in [definition-of-done.md](definition-of-done.md) and [design-review-report.md](design-review-report.md).

## Scope

- [x] The job is one sentence, and the in-list matches what is on the public site.
- [x] Out of scope is written down, including the fast-follows.
- [x] The stage is general launch, and it matches [scope-and-timeline.md](scope-and-timeline.md).

## Preview

This packet is a general launch, so the preview boxes are not on this list.

## Checks

- [x] The design-review rules were run on `css/style.css` and `css/admin.css`. The report says how the public CSS was scanned.
- [x] No blocker findings from that run. 595 warnings are in [triage.md](triage.md).
- [x] Token, component, accessibility, and copy rows in [definition-of-done.md](definition-of-done.md) match that report. Stylesheet contrast is the hand table, because the contrast check does not read CSS.

## By hand

- [ ] Tabbed through the job on a keyboard. Focus styles exist. The live path was not tabbed.
- [ ] Empty, loading, error, and success were forced. The loading hero was seen at 1440px. The empty and error copy was read from the stylesheet, not forced.
- [x] Phone width and a desktop width. Home at 390 by 844, and home at 1440 by 900. The first screen fit the window. `scrollWidth` was not measured with a script.
- [x] The stylesheet was checked for contrast. Border pairs are at or above 3:1. Two text pairs are blockers.

## Learning

The visible fix stays open. The two contrast blockers are what hold the signature.

- [ ] The first-week question has an event, and it was seen to fire. This release does not add an event. The path was not watched in an analytics tool.
- [ ] You know where you will read that event. There is no new event. The proof is the path in [scope-and-timeline.md](scope-and-timeline.md).
- [ ] The visible fix is written in [scope-and-timeline.md](scope-and-timeline.md): what we heard, what we changed, when we shipped it. The signature is blank, so there is no shipped fix to record.

## Decision

- [ ] Blockers are empty. Two text-contrast blockers are open.
- [ ] Someone signed [sign-off.md](sign-off.md).
