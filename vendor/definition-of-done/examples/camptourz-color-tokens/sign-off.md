# Sign-off

Done means a named person tried the job and will stand behind the checklist. This packet records the pass. It does not sign it. Two contrast blockers are open in [triage.md](triage.md).

## Release

- Name: CampTourz color tokens and border contrast
- Date: checked 29 Nov 2026, against the public site
- Stage: general launch
- Job, in one sentence: a camper can still read availability and open a 360 after the color and border pass, in dark and light, at a phone width and a desktop width.

## What I tried

Read `css/style.css` and `css/admin.css` on camptourz.com. Ran the color, spacing, and font-size rules from [design-review-checks](https://github.com/abamevans/design-review-checks) on those two files. Measured the border pairs and the text pairs in [definition-of-done.md](definition-of-done.md).

Opened the home page at 390 by 844. The header, the hero photo, the campfire "Explore the map" button, and the featured section fit the width. Opened it again at 1440 by 900. The search field, the headline, the campfire button, and the 360 control sat in one row of the hero, with featured campgrounds below.

The failure state I actually saw: at 1440 the panorama had not painted, so the hero was the dark field. The headline and the campfire button stayed readable on it. I did not force the separate "this 360 is not loading" state, and I did not tab the flow.

## Checks

- design-review result: pass on the configured blockers. 0 color blockers, 595 warnings. Exit would be 0 with `failOn: blocker`. The warnings are not a pass by themselves. They are listed.
- Warnings accepted, if any: spacing and font-size, as fast-follow. The reason is in [triage.md](triage.md).

## Open fast-follows

- Spacing and type literals (595 warnings), including the `--radius-lg` suggestion for a 16px length.
- A theme toggle.
- Confirm which surface the availability grid sits on.
- Schematic pins, if that fallback is ever shown.

## After it ships

Not yet. The visible fix is the table in [scope-and-timeline.md](scope-and-timeline.md): what we heard, what we changed, when we shipped it. It stays empty while this signature is blank.

## Sign

The lines below are for a person. They stay blank while the two text-contrast blockers are open.

- Name:
- Role:
- I tried the job on this date:
- I am willing to ship this:
