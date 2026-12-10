# Install

I'm Adam. The skills in `skills/` are the source. Three ways in. The full guide for the loop is the README, once that pull request lands. This page is the install detail.

## skills

Node 22.20 or later.

```bash
npx skills add abamevans/design-loop
npx skills add abamevans/design-loop --skill gate
npx skills add abamevans/design-loop --skill gate --skill design-review --skill ship-it
npx skills add abamevans/design-loop --skill gate -a claude-code -g -y
npx skills add abamevans/design-loop --list
```

One skill at a time if you want. The folder that gets copied is `skills/<name>/`. A skill does not reach outside itself, which is why each one carries its own references.

If you would rather paste one line to an agent:

`Install design-loop for me by running: npx skills add abamevans/design-loop`

The command names are `/design-loop`, `/gate`, `/directions`, `/build-rules`, `/design-review`, and `/ship-it`. I checked the Claude Code command list on 10 Dec 2026. `/review` is an alias of `/code-review`, and `/ship` opens a pull request. Those two skills use the fallback names so a direct install does not collide. A plugin install is also namespaced as `/design-loop:design-review` and `/design-loop:ship-it`.

## Claude Code plugin

```text
/plugin marketplace add abamevans/design-loop
/plugin install design-loop@design-loop
```

The marketplace entry is `.claude-plugin/marketplace.json`. The plugin name matches the manifest name. `source` is `./`, a path from the repo root. I have not run `claude plugin validate` on this machine. The `claude` CLI is not installed here. That check is still yours before you publish the marketplace entry.

## Cursor and everything else

Current Cursor reads `.agents/skills/` after `npx skills add`, so the first command already covers it.

Older Cursor setups can use `cursor/rules/*.mdc`. Those files are generated from the skills. Do not edit them by hand. `node scripts/build-cursor-rules.mjs` rewrites them, and CI fails if they drift. The gate rule is `alwaysApply: true`. The others are not, so a chat is not loaded with every step at once.

You can also copy `skills/<name>/` into `.claude/skills/` or `.agents/skills/` yourself.

I am not shipping a separate installer. `npx skills add` already covers the agents I care about. I am also not publishing an npm package named `design-loop` in this pass. That name can wait for a later `npx design-loop init`.
