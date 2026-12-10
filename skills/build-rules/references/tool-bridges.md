# Tool bridges

Design Loop does not replace the tools that make a screen look and move well. This file is where I record what I actually ran. If a row says I did not run the tool, the skill is designed to sit alongside it. That is not a claim that I tested the pair.

The hand-off is the same either way. `/build-rules` puts the question, the person, the one job, the minimum viable outcome, the stop rule, the rules, your rules, and the tokens path at the top of `design-loop/BUILD.md`. The other tool can read that.

## Token bridge

`scripts/tokens-from-notes.mjs` in this skill reads three shapes and writes a `:root` block:

- A DESIGN.md front matter with `colors`, `typography` (`fontSize` and `fontFamily`), `rounded`, and `spacing`
- A markdown table that already names a `--token` and a hex or a length
- A CSS custom property already written as `--token: value`

It skips component recipes, prose, shadows, and `{token}` references. A value written as `8px / 0.5rem` keeps `8px` and leaves a note. Font families become `--font-*`. The checker does not treat those as font-size tokens. Font sizes become `--font-size-*`.

I ran it on 10 Dec 2026 against the raw files on the default branch of [awesome-design-md](https://github.com/VoltAgent/awesome-design-md):

| File | Tokens written | What came out | What did not |
|---|---|---|---|
| `design-md/figma/DESIGN.md` | 60 | 20 colors, 12 font sizes, 12 font families, 9 spaces, 7 radii | Components, prose, shadows |
| `design-md/github/DESIGN.md` | 96 | 31 colors, 25 font sizes, 25 font families, 8 spaces, 7 radii | Components, prose, shadows |
| `design-md/x.ai/DESIGN.md` | 53 | 18 colors, 11 font sizes, 11 font families, 9 spaces, 4 radii | Components, prose, shadows |

Those files are someone else's extracts of public sites. I converted the structure. I did not check the tokens against the live sites. Look at the names before you build on them.

UI UX Pro Max writes a `MASTER.md` with a color table whose third column is already a CSS variable, and a spacing table that sometimes shows two units. I did not run that tool. I parsed a fixture in that documented table shape, `scripts/fixtures/sample-master.md`. The color rows became tokens. The `8px / 0.5rem` cell became `8px`, with a note that the second value was dropped. Treat a real `MASTER.md` the same way: run the script, then read the notes. If the file is only prose, the bridge will not invent tokens. Write `tokens.css` by hand.

## From a page URL

`scripts/tokens-from-url.mjs` reads an HTML file or a page URL, then the stylesheets that page links. It writes `tokens.css` and a short report. It keeps CSS custom properties, colors, font families, font sizes, radii, and spacing. It does not infer components, shadows, or motion. A gradient is noted and skipped. A `var()` that is not defined in the CSS it read is noted.

I tested that script on the local fixture `scripts/fixtures/sample-page/`. I have not run it against a live website from this repo.

## From Figma

Figma reading uses the Figma connector when one is connected. The build step can read a file's variables and styles and write `tokens.css` from what it actually read. I have not run that path from this repo. If no connector is connected, export the variables or paste them, and write `tokens.css` from that paste.

## Tools at each step

| Step | Tool | What I did | How to use it here |
|---|---|---|---|
| Direction | a visual comparison, if you ask for one | Not run | Designed to sit alongside `/directions`. You choose. Record that choice in `DIRECTION.md`. |
| Build | Impeccable, Taste Skill, Emil Kowalski's skills, Design Motion Principles | Not run | Designed to sit alongside `/build-rules`. The hand-off section is the brief. |
| Build | awesome-design-md, Awesome Claude Design, design-md-chrome | Ran the token script on three DESIGN.md files from awesome-design-md. Did not run design-md-chrome or generate a file with Awesome Claude Design. | Point the script at the DESIGN.md you chose. |
| Build | UI UX Pro Max | Not run. Parsed a fixture in the documented `MASTER.md` table shape. | Point the script at `MASTER.md`. Read the notes. |
| Review | Impeccable detect, critique, audit, and Emil's review skills | Not run | See the review skill's `references/adapters.md`. Paste findings. Do not invent a parser. |
