# Install

I'm Adam. The skills in `skills/` are the source. Three ways in. The full guide for the loop is the README. This page is the install detail.

## skills

Node 22.20 or later.

```bash
npx skills add adamevansdesign/design-loop
npx skills add adamevansdesign/design-loop --skill gate
npx skills add adamevansdesign/design-loop --skill gate --skill design-review --skill ship-it
npx skills add adamevansdesign/design-loop --skill gate -a claude-code -g -y
npx skills add adamevansdesign/design-loop --list
```

One skill at a time if you want. The folder that gets copied is `skills/<name>/`. A skill does not reach outside itself, which is why each one carries its own references. The walk is the exception: `/design-loop` follows the other five skills, so the full install is the one that can walk the loop. A single skill still runs on its own.

If you would rather paste one line to an agent:

`Install design-loop for me by running: npx skills add adamevansdesign/design-loop`

The command names are `/design-loop`, `/gate`, `/directions`, `/build-rules`, `/design-review`, and `/ship-it`. I checked the Claude Code command list on 10 Dec 2026. `/review` is an alias of `/code-review`, and `/ship` opens a pull request. Those two skills use the fallback names so a direct install does not collide. A plugin install is also namespaced as `/design-loop:design-review` and `/design-loop:ship-it`.

`/design-loop` with no argument walks the whole loop. If `LOOP.md` is missing it runs init, then it asks `Ready for gate?` and waits. On yes it follows the gate skill, then it asks before the next step. The gate asks its open questions in one batch. You can answer briefly or skip any. It stops if the verdict is no, unless you override that call. "I'm the decider, accept and move on" records the risk and continues. "skip to <step>" jumps ahead and notes the skipped steps in `LOOP.md`. `/directions` always lists 6 to 8 ways, including a flow you already described, and does not recommend one. You pick or combine. Test small is a thinner first version of the thing you want to make. Between build rules and design review it waits until you say the build is ready. It prepares the launch packet only when you explicitly ask, and it never fills `Signed by`. A missing ship stage is a prototype, and a prototype does not promise production readiness. After that packet it offers `learn`, then a new gate. Replies stay short. A decision is said once, when it is written down.

`init`, `status`, `learn`, and `next` are the arguments. `next` runs one step and stops. The other commands still run on their own. Typing `/design-loop` before this install will not work. Install in the project folder, then start a new agent session there.

## Claude Code plugin

```text
/plugin marketplace add adamevansdesign/design-loop
/plugin install design-loop@design-loop
```

The marketplace entry is `.claude-plugin/marketplace.json`. The plugin name matches the manifest name. `source` is `./`, a path from the repo root. I validated it with `claude plugin validate .` and installed it successfully.

## Cursor and everything else

Current Cursor reads `.agents/skills/` after `npx skills add`, so the first command already covers it.

Older Cursor setups can use `cursor/rules/*.mdc`. Those files are generated from the skills. Do not edit them by hand. `node scripts/build-cursor-rules.mjs` rewrites them, and CI fails if they drift. The gate rule is `alwaysApply: true`. The others are not, so a chat is not loaded with every step at once.

You can also copy `skills/<name>/` into `.claude/skills/` or `.agents/skills/` yourself.

I am not shipping a separate installer. `npx skills add` already covers the agents I care about. I am also not publishing an npm package named `design-loop` in this pass. That name can wait for a later `npx design-loop init`.
