# Design-review report

CampTourz color tokens and border contrast. Public files only: `css/style.css` and `css/admin.css` on [camptourz.com](https://camptourz.com), as fetched on 29 Nov 2026.

This is the launch gate from [design-review-checks](https://github.com/abamevans/design-review-checks), pointed at those two sheets. The printer below matches that tool: file, then severity, line, rule, and the change to make. `npm run design-review` was not executed inside the CampTourz repo for this write-up. The same declaration, color, spacing, and font-size rules were run here on the public CSS. Treat the counts as that run. Re-run the tool on the product tree before you sign [sign-off.md](sign-off.md).

## Config for this release

Color is the blocker. Spacing and font size are warnings, because this release did not take the scale migration. `failOn: blocker` means one color blocker fails the pass, and the warnings still print.

Point `designSystem.tokens` at a custom-property file, not at `css/style.css`. The runner ignores the tokens path. Pointing it at `style.css` would drop the component rules out of the scan. The hex in `:root` is already skipped, because a custom property is not a component declaration.

```yaml
failOn: blocker

scan:
  roots:
    - css/style.css
    - css/admin.css
  extensions:
    - .css
    - .html

designSystem:
  tokens: css/tokens.css
  rules:
    - id: hardcoded-color
      severity: blocker
    - id: hardcoded-spacing
      severity: warn
    - id: hardcoded-font-size
      severity: warn

accessibility:
  rules:
    - id: missing-label
      severity: blocker
    - id: missing-alt
      severity: blocker
    - id: clickable-div
      severity: blocker
    - id: contrast
      severity: warn
      minRatio: 4.5

copy:
  guidelines: examples/guidelines.yml
  rules:
    - id: lorem-ipsum
      severity: blocker
    - id: placeholder-text
      severity: warn
    - id: banned-phrase
      severity: blocker
    - id: terminology
      severity: warn
```

Label, alt, clickable element, contrast, and copy did not fire. Those checks skip `.css`. The border work is the hand table in [definition-of-done.md](definition-of-done.md). That gap is the reason this packet exists: a green machine run is not the whole bar.

## What changed since the earlier read-only pass

[design-review-checks](https://github.com/abamevans/design-review-checks) records an earlier read-only pass on camptourz.com: color, spacing, and type failed together inside `style.css` (645 blockers), copy on the home, explore, and campground pages was clean, and stylesheet contrast did not run. That 645 is a different severity setup (those three rules as blockers) on an earlier tree. It is not the number below.

This run, with this release's severities: color findings 0. The component rules use `var(--token)`. The hex sits on the custom properties.

## Output

The excerpt keeps the first findings in each file, in the printer's order. The full run is 595 warnings. None are color.

```
design-review
Scanned 2 files.

css/admin.css
  warn       19  design-system/hardcoded-spacing
           16px is hard-coded. Use var(--radius-lg).
  warn       20  design-system/hardcoded-font-size
           20px is hard-coded. It is not a font-size token in css/tokens.css.
  warn       21  design-system/hardcoded-font-size
           13px is hard-coded. It is not a font-size token in css/tokens.css.

css/style.css
  warn      225  design-system/hardcoded-spacing
           14px is hard-coded. It is not a spacing token in css/tokens.css.
  warn      225  design-system/hardcoded-spacing
           16px is hard-coded. Use var(--radius-lg).
  warn      225  design-system/hardcoded-spacing
           18px is hard-coded. It is not a spacing token in css/tokens.css.
  warn      269  design-system/hardcoded-font-size
           13.5px is hard-coded. It is not a font-size token in css/tokens.css.

0 blockers, 595 warnings.
Pass.
```

Line 19 of `css/admin.css` is `gap: 16px` on `.admin-header`. Line 225 of `css/style.css` is the top bar: `gap: 14px`, `padding-left: 18px`, `padding-right: 16px`. Line 269 is `font-size: 13.5px` on an autocomplete name. The 16px message names `--radius-lg` because that token is the first 16px length in the file, ahead of `--space-4`. It is a warning to read, not a patch to apply.

| File | Spacing warnings | Font-size warnings |
|---|---:|---:|
| `css/style.css` | 337 | 189 |
| `css/admin.css` | 39 | 30 |
| Total | 376 | 219 |

`Pass.` here means no blocker under `failOn: blocker`. It does not mean the warnings were ignored, and it does not mean the border contrast was measured. Both of those are in [triage.md](triage.md) and [definition-of-done.md](definition-of-done.md).

## How this plugs into the gate

1. [should-we-build-this](https://github.com/abamevans/should-we-build-this) already answered whether the product should exist. This release does not reopen that. It is a visual pass on a public site.
2. [designer-agent-rules](https://github.com/abamevans/designer-agent-rules) is the brief for the work: tokens, states, contrast, and copy, written so an agent can be held to them.
3. This report is step 3. `design-system/hardcoded-color` is the machine row for the token move.
4. [definition-of-done.md](definition-of-done.md) is step 4. The rows the machine skipped are filled by hand: stylesheet borders, the two text pairs, the keyboard path, the states, the two widths, and the decision to add no event.

One blocker fails the pass. The machine found none. The hand pass found two. The signature stays blank.

This is one pass, on a general launch. The kits loop: what you learn after a signed ship feeds the next decision. This packet is not signed, so nothing here has fed that decision. A preview would not move these two text pairs either.
