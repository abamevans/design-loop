# Design Loop

**The decisions AI can't make for you.**

## Install (one time)

Run this in your project folder:

```bash
npx skills add adamevansdesign/design-loop
```

Or paste this to your agent: `Install design-loop for me by running: npx skills add adamevansdesign/design-loop`

Then start a new agent session in that folder and type `/design-loop`.

Typing `/design-loop` before you install will not work. The skills are not in the project yet, so the command is not there. Install first, then open a new session.

Claude Code plugin: `/plugin marketplace add adamevansdesign/design-loop`, then `/plugin install design-loop@design-loop`. I validated it with `claude plugin validate .` and installed it successfully.

Cursor rules and `AGENTS.md` are in `cursor/` if your setup does not read skills. More install detail is in [docs/install.md](docs/install.md).

## How it works

`/design-loop` walks you through every step. It asks before each one and waits for a yes. You can still run any single step directly: `/gate`, `/directions`, `/build-rules`, `/design-review`, or `/ship-it`.

You can also move faster. "I'm the decider, accept and move on" accepts an open call, writes it down as a risk, and continues. "skip to <step>" jumps ahead and notes what you skipped in `LOOP.md`. Replies stay short. A decision is said once, when it is written down.

Use whatever design tools you love. This makes sure you're building the right thing, and that it's really done.

I'm Adam, a product designer. I build with AI agents a lot now. The tools for making a screen look good are great and getting better. What I kept missing were the parts around them: deciding whether to build the thing at all, and knowing when it is actually done. So I wrote those down as five commands, and `/design-loop` walks them in order.

![Decide, build, review, ship, and what you learn goes back to decide.](assets/loop-map.svg)

## The loop

| Step | Command | What it does | What you end up with |
|---|---|---|---|
| Decide | `/gate` | A go, test small, or no. The open questions go out in one batch. You can skip any, and you can accept an open call in one line. | `design-loop/DECISION.md` |
| Build | `/directions`, `/build-rules` | Lay out 6 to 8 real directions, including your own idea labeled as yours. You pick or combine. Then brief the build with written rules, any rules of your own, and your design system. | `design-loop/DIRECTION.md`, `BUILD.md` |
| Review | `/design-review` | Checks the result against your tokens, accessibility, and copy rules. Runs the same on a pull request. | `design-loop/REVIEW.md` |
| Ship | `/ship-it` | Blockers versus fast-follows, a prototype or a release, and a signature line only a person can fill. A prototype does not promise production readiness. | `design-loop/ship/` |

Everything runs through one file, `LOOP.md`, at the root of your project. Each command reads what the one before it wrote and writes only its own section. `/design-loop` finds the next step and asks before it runs. `/directions` always lists 6 to 8 ways to do the job, even if you already described one flow. Your idea is one of the options, labeled. It does not recommend one. You pick or combine. Between build rules and design review, you build (or the agent builds from the brief) and the walk waits until you say the build is ready for review. If the gate says no, the walk stops, unless you override that call in one line. The loop records the risk and moves on. `/ship-it` never fills in the signature. The walk prepares the launch packet only when you explicitly ask. An agent is not supposed to run that command on its own. A missing stage is a prototype.

`/design-review` and `/ship-it` use those names because `/review` and `/ship` are Claude Code commands. I checked that list on 10 Dec 2026.

## One step, if that is all you want

You can still run a single command. The fastest decision:

```text
/gate "a chat widget that recommends campsites"
```

A short gate, one batch of questions, one verdict. You can answer in a few words or skip any. If the answer is no, you just saved a week. You can also accept an open call and move on. Test small means a thinner first version of the thing you want to make, such as a clickable prototype or one happy path. A study that is not that product is a choice you make. The loop does not swap it in for you.

Install one piece: `npx skills add adamevansdesign/design-loop --skill gate`

## Designed to sit alongside the tools you already use

I'm not trying to replace any of these. They are good at what they do. Design Loop is the part before and the part after.

| Where | Tools you may already use | How they fit |
|---|---|---|
| Before | none of the popular build tools | `/gate` decides whether to open them at all |
| Direction | [Oil UI](https://github.com/oil-oil/oil-ui), [Emil Kowalski's skills](https://github.com/emilkowalski/skills) `prototype` | Designed to sit alongside `/directions`. You choose one of the 6 to 8. I do not recommend one. I have not run those tools from this repo. |
| Build | [Impeccable](https://github.com/pbakaus/impeccable), [Taste Skill](https://github.com/Leonxlnx/taste-skill), [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Emil Kowalski's skills](https://github.com/emilkowalski/skills), [Design Motion Principles](https://github.com/kylezantos/design-motion-principles) | Designed to sit alongside `/build-rules`, which gives them the question, the rules, and your tokens. I have not run them from this repo. |
| Start from a system | [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md), [Awesome Claude Design](https://github.com/VoltAgent/awesome-claude-design), [design-md-chrome](https://github.com/bergside/design-md-chrome) | I ran the token script on three DESIGN.md files from Awesome DESIGN.md (Figma, GitHub, and x.ai). It wrote color, type size, space, and radius tokens, and skipped component recipes. I did not run design-md-chrome, and I did not generate a file with UI UX Pro Max. A `MASTER.md` table in the shape that tool documents can go through the same script. The notes are in [skills/build-rules/references/tool-bridges.md](skills/build-rules/references/tool-bridges.md). |
| Review | design-review-checks, Impeccable `detect`, `critique`, and `audit`, Emil's review skills | `/design-review` runs design-review-checks. The other reviewers are designed to sit alongside it. Paste what they find. I have not run Impeccable's detector. |
| After | none | `/ship-it` turns findings into blockers and fast-follows and waits for a person to sign. |

`/design-review` and `/ship-it` do not care what built the screen. `/design-review` looks at your diff and holds it to your tokens, your accessibility bar, and your copy rules. `/ship-it` puts every blocker in one list. What I can check by machine is limited to those rules. Whether it looks good is still a judgment, and the tools above are built for that part.

## One real run: CampTourz

[CampTourz](https://camptourz.com) is a free map where campers look at real campsites in 360 before they book. Booking happens on Recreation.gov. I ran the loop on it. The files are in [examples/camptourz](examples/camptourz).

- **Decide.** Two pitches went through the same seven questions. The chat widget was a no. The 360 campsite preview was test small, with a few questions still open. The map was already live, so that test was one camper using it. The result that would keep the idea going, and the result that would stop it, are in the file.
- **Review and ship.** A later color and border pass on the site was checked against the tokens. The machine check passed on color blockers (0 color blockers, 595 warnings). Two text pairs on emerald were still under WCAG 2.2 AA, at 2.80:1 and 3.21:1. Those two blockers held the sign-off, and the signature line is still blank. That is the point: a green check is not the same as done.

![Two pitches on the same seven questions. The chat widget is a no. The 360 preview is test small.](assets/decision-gate-example.png)

## What is in the box

| Folder | What it is |
|---|---|
| `skills/` | The six skills: `design-loop`, `gate`, `directions`, `build-rules`, `design-review`, `ship-it` |
| `packages/design-review-checks` | The checker. Ready to publish as `design-review-checks`. I have not published it. |
| `cursor/` | Generated Cursor rules for older setups |
| `examples/camptourz` | The CampTourz run, in order |
| `examples/ride-booking` | A made-up ride confirmation, before and after the build rules |

## Add the check to your pull requests

After the package is on npm:

```yaml
- uses: actions/checkout@v4
- uses: actions/setup-node@v4
- run: npx design-review-checks --baseline --format github
```

The steps I still have to do, including the publish, are in [docs/publish.md](docs/publish.md). The Action note is [docs/github-action.md](docs/github-action.md).

## Who it is for

Product designers who build in code, or want to start. Design engineers and PMs who brief agents on interface work. If you only work in a visual design tool, this is not that.

## What this is not

A design system. A replacement for the tools in the table above. A way to skip using the thing you built.

## License

MIT. Copyright 2026 Adam Evans. [adamevans.us](https://adamevans.us)
