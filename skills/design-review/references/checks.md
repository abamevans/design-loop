# What design-review-checks covers

The checker reads a config, a tokens file, and a content guideline file, then scans the paths you point it at. Each rule is a blocker or a warning. The report lists the file, the line, the severity, the rule, and what to change. Exit code 1 means a blocker (or a warning, if `failOn` is `warn`). Exit code 0 means no blocker. Warnings print either way.

I look for the same kinds of mistakes a source-level accessibility check looks for. I do not claim this replaces a person using the screen.

## Design system

Color, spacing, and type come from the tokens file. A raw value fails.

- Hex, `rgb()`, and `hsl()` written out instead of `var(--token)`.
- Padding, margin, gap, and inset values that are not spacing tokens.
- `font-size` and `fontSize` values that are not font-size tokens.
- An uppercase JSX tag that is not on the allow list. Lowercase HTML is allowed.
- Border radius is its own scale. A radius token is not a spacing token when the number happens to match.

The checker also reads a `<style>` block and a `style` attribute in `.html`. It ignores a block inside a comment or a `<script>`.

The tokens it checks are the ones `/build-rules` recorded. A component library path, a Figma component set, and the components on a website are not in that file. `/design-review` lists those as unchecked. I have not run a Figma read from this repo. Figma reading, when it happens, uses the Figma connector in the session that builds the tokens.

## Bracket utilities

`bg-[#fff]`, `p-[13px]`, `text-[11px]`, and `rounded-[8px]` are raw values. `p-[var(--space-3)]` is a token. Named utilities such as `p-4` are left alone unless `designSystem.theme` lists them. I do not use Tailwind, and this skill does not ask you to add it. The bracket check exists so a raw value still fails when it is written in that syntax.

## Accessibility

- A control with no label.
- An image with no alt. `alt=""` is fine when the image is decorative.
- A `div` or `span` with `onClick`. Use a button.
- Text contrast below the configured ratio. The sample uses 4.5.

Contrast reads color from the element's inline style, a `<style>` block in the same file, or a local stylesheet this file links. It skips a pair instead of guessing. It does not fetch a remote sheet. It does not apply `@media`, `@supports`, `@container`, `@layer`, or `:hover`. It does not read CSS modules or CSS-in-JS. A gradient, an image, a translucent color, or a variable it cannot resolve drops that element. Stylesheet contrast on a plain `.css` file is still a person's measurement. The CampTourz color packet is the example of that gap.

## Copy

From the guideline list, case-insensitive, on word boundaries: lorem ipsum, placeholder copy, banned phrases, and terminology on the avoid list.

## What it does not judge

Whether the screen looks good. Whether the feature should exist. Whether a person can finish the job when the machine is green. Those stay with the gate, the build rules, and the person who signs.
