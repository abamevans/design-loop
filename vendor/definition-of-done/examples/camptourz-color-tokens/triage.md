# Blocker or fast-follow

Open issues for the CampTourz color and border pass. A blocker stays here until it is fixed. The border table in [definition-of-done.md](definition-of-done.md) passing does not clear a text pair. The stage is a general launch. These two text pairs are critical-path accessibility, so a preview would not move them either.

## Blocker

| Issue | Area | Check, if any | Owner |
|---|---|---|---|
| Dark theme, Explore date range. `.cal-day-start` and `.cal-day-end` are `#ffffff` on `#3fae6f` (`--text-on-media` on `--green`), 12.5px, weight 700. Contrast is 2.80:1. The day number is the label of that control. AA for this text is 4.5:1. The light theme of the same control passes at 5.90:1. | Accessibility | Hand measurement. `accessibility/contrast` does not read stylesheets. | Open |
| Light theme, group site badge. `.site-thumb-group .group-badge` is `#08130c` on moss `#4e6b56` (`--text-on-positive` on light `--green`), 9px uppercase. Contrast is 3.21:1. The label is "Group". The dark theme of the same badge passes at 6.76:1. | Accessibility | Hand measurement. | Open |

## Fast-follow

| Issue | Why it can wait | When you will look again |
|---|---|---|
| 595 spacing and font-size warnings (376 spacing, 219 font-size). 526 are in `css/style.css`, 69 in `css/admin.css`. See [design-review-report.md](design-review-report.md). | Color on component rules is clean, and this release's job is color and borders. The spacing scale is partial in the stylesheet on purpose. A 16px length is reported as `var(--radius-lg)` because `--radius-lg` is the first 16px token. Do not "fix" padding with a radius token. | The next pass whose job is the spacing and type scale. |
| No theme toggle. `prefers-color-scheme` and `[data-theme]` already work. | A camper can complete the job on the system theme. A toggle is a second control, and the job does not depend on it. | When light and dark are both first-class choices in the UI. |
| Confirm the availability grid's parent surface. Emerald on the emerald tint is 4.81:1 dark on `--surface`, and 4.23:1 dark on `--surface-raised`. | The pair clears 4.5:1 on `--surface`, which is the surface this packet measured. The raised number is a check, not a known miss. | When someone tabs the availability grid and notes the parent. |
| Dormant schematic pins use white type on an emerald fill. | The stylesheet draws them only when real pins are absent. They are not the Explore map a camper uses. | If that fallback is ever shown. |
