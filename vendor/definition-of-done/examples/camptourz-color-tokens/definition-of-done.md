# Definition of done

CampTourz color tokens and border contrast. Each line is the bar for this release. The run behind the check names is [design-review-report.md](design-review-report.md).

Automated checks are from [design-review-checks](https://github.com/abamevans/design-review-checks). One blocker there fails the pass. Warnings from that run are in [triage.md](triage.md). The contrast check does not read a stylesheet, so the border table below is a person's measurement.

Stage: general launch, named in [scope-and-timeline.md](scope-and-timeline.md). Preview roughness is not in play. Every area below is the bar for this packet.

## Design fit and finish

Component rules in `css/style.css` and `css/admin.css` take color from the semantic tokens. Raw hex on a custom property is the token. Raw hex on a component rule is a miss.

Campfire, `--action-primary` (`#e07a3f`), is the primary action. `.btn-primary` uses it, including the booking handoff. Emerald, `--green`, is status: an available day (`--green` on `--green-tint`) and the 360 icon. `.btn-secondary` does not use emerald. It is `--surface-raised`, `--ink`, and a 1px `--line-strong` border.

Emerald also marks a selected filter, a focus ring, and the ends of a date range. Those are selected state. The date-range ends are the contrast blocker in triage. The rule is that a new emerald has to be status or selection, and campfire stays the action.

Photo and map chrome keep `backdrop-filter: blur` (the 360 badge, the favorite control on a photo, map pills). `.btn-secondary` has no blur. It is reused off the photography, including on empty states, where a glass edge reads as dirt.

Checks: `design-system/hardcoded-color` is a blocker for this release. Findings: 0.

`design-system/hardcoded-spacing` and `design-system/hardcoded-font-size` are warnings here. This release did not promise the spacing scale. 595 warnings, listed as fast-follow. One of them tells a 16px gap to use `var(--radius-lg)`, because the loader stores the first 16px length it sees and `--radius-lg` is defined before `--space-4`. Read that warning. Do not apply it.

## Product cohesion

The public site is HTML and CSS, so `design-system/unknown-component` has nothing to flag. No new component was added for this pass. Admin shares the same tokens rather than a second palette.

How the screen was built should already follow [designer-agent-rules](https://github.com/abamevans/designer-agent-rules): tokens, states, and an accessibility bar written down before the file is called done.

## Accessibility

The keyboard path is still owed. Focus styles are in the file: `.btn-primary:focus-visible`, `.btn-secondary:focus-visible`, `.cg-card:focus-visible`, `.avail-mcell:focus-visible`. Nobody tabbed the live flow for this packet.

Borders that are the only edge of a control, measured from the published tokens with the WCAG relative-luminance formula. The floor is 3:1. The low pair is dark `--line` (`#717468`) on `--surface-raised` (`#1f2325`), at 3.32:1.

| Pair | Dark | Light |
|---|---:|---:|
| `--line` on `--surface` | 3.74 | 3.71 |
| `--line` on `--surface-raised` | 3.32 | 3.55 |
| `--line` on `--bg` | 4.09 | 3.45 |
| `--line-strong` on `--surface` | 5.22 | 5.08 |
| `--line-strong` on `--surface-raised` | 4.64 | 4.86 |
| `--line-strong` on `--bg` | 5.70 | 4.72 |

`.btn-secondary` is the `--line-strong` on `--surface-raised` row: 4.64:1 dark, 4.86:1 light.

Text that was measured with the same formula:

- Ink on the page background: 17.00:1 dark, 15.65:1 light.
- Muted on the page background: 7.50:1 dark, 4.61:1 light.
- Campfire `#e07a3f` on charcoal `#1d1d1f`: 5.63:1. Hover 6.47:1. Pressed 7.24:1.
- An available day, emerald on the emerald tint, on `--surface`: 4.81:1 dark, 4.85:1 light.

Two text pairs miss WCAG 2.2 AA. They are blockers in [triage.md](triage.md).

- Explore date range, dark theme. `.cal-day-start` and `.cal-day-end` are `#ffffff` on `#3fae6f`, 12.5px, weight 700. 2.80:1. The light theme of the same control is white on moss, 5.90:1, and passes.
- Group site badge, light theme. `.site-thumb-group .group-badge` is `#08130c` on moss `#4e6b56`, 9px. 3.21:1. The dark theme of that badge is 6.76:1 and passes.

`accessibility/contrast` did not report these. It reads an inline style on an HTML element. Both files in the scan are stylesheets.

If the availability grid is painted on `--surface-raised` rather than `--surface`, the dark emerald-on-tint pair drops to 4.23:1. This packet measured it on `--surface`. Confirm the parent when you tab that grid.

## Copy and content

Copy checks do not run on CSS. This packet did not scan the HTML. The home page headline and the campfire button say what the screen does: see the campsite, then explore the map. Buttons that were read: "Explore the map", "Click to explore 360°", "Tap to explore 360°".

An earlier read-only pass, recorded in [design-review-checks](https://github.com/abamevans/design-review-checks), found the copy on the home, explore, and campground pages clean against the sample guidelines. That pass is not this run.

## States

- Empty: a campground with no 360 yet, an empty favorites list, and an availability day with no data (a hatch, not a fake "available").
- Loading: the hero can paint as the dark field before the panorama. Seen at 1440px on 29 Nov 2026. The headline and the campfire button stayed readable on it.
- Error: a captured 360 that fails to load has its own state, separate from "not filmed yet."
- Success: an available day in emerald, and a 360 badge on the photo.

The 360 error state was read from the stylesheet. It was not forced in the browser.

## Performance

The theme is custom properties in `css/style.css`. A light and dark switch does not fetch a second sheet. `css/admin.css` is the admin sheet only. No load-time number was taken. The first screen at 390px showed the hero and the campfire button.

## Analytics and instrumentation

The question this release answers: after the color change, can a camper still read availability and still open a 360?

No new event. The proof is the path in [scope-and-timeline.md](scope-and-timeline.md), done once by hand. An event name and a dashboard are not copied into this public packet.

The visible fix in that file is not written. What we heard, what we changed, and when we shipped it stay open while the signature is blank.
