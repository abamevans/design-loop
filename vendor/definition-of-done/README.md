# definition-of-done

In a fast-paced world, AI lets a team ship a change every day. Shipping slop is what happens when a green CI run gets mistaken for a finished product. This repo is the guardrail you sign before you call it shipped: a written launch bar that pairs automated checks with a human sign-off.

The four kits run as a loop, not a straight line: direction is set before the gate, and what you learn after shipping feeds back in.

| Step | Repo | What it stops |
|---|---|---|
| Decide | [should-we-build-this](https://github.com/abamevans/should-we-build-this) | Idea slop, before a prototype |
| Build | [designer-agent-rules](https://github.com/abamevans/designer-agent-rules) | Interface slop, while the work is built |
| Review | [design-review-checks](https://github.com/abamevans/design-review-checks) | Review slop, on the pull request |
| Ship | definition-of-done (this repo) | Shipping slop, before anyone calls it shipped |

![Launch gate for the CampTourz color tokens. The machine check passes. Two contrast blockers hold the human sign-off.](assets/launch-gate-example.png)

A launch is done when the job works, the bar is written down, and someone signs it. This kit is a set of templates for that, not a process diagram. A preview and a general launch share them. A preview may be rough only where you name it. It is never rough on a blocker finding, on critical-path accessibility, or on copy that states the wrong outcome. It tells people we will iterate, and it names the date of the first visible fix. Where a machine can check the work, the item points at [design-review-checks](https://github.com/abamevans/design-review-checks). How the work was built should already follow [designer-agent-rules](https://github.com/abamevans/designer-agent-rules). Whether it should have been built is [should-we-build-this](https://github.com/abamevans/should-we-build-this).

## Templates

| File | Use it for |
|---|---|
| [scope-and-timeline.md](scope-and-timeline.md) | What is in, what is out, the stage, and the date you mean |
| [definition-of-done.md](definition-of-done.md) | The bar for each area, and which checks cover it |
| [triage.md](triage.md) | Blocker or fast-follow |
| [launch-checklist.md](launch-checklist.md) | The last pass before you ship |
| [sign-off.md](sign-off.md) | Who says it is done, the stage, and what they actually tried |

## A filled packet

[examples/camptourz-color-tokens](examples/camptourz-color-tokens/) is these forms filled for the public CampTourz color and border pass: `css/style.css` and `css/admin.css`, borders at 3:1 or better, blur kept on photos and maps, emerald held to availability and 360. The [design-review report](examples/camptourz-color-tokens/design-review-report.md) is the machine half of that gate. The scorecard above is that packet.

The signature line in that packet is blank. Two text pairs on emerald are still under WCAG 2.2 AA, at 2.80:1 and 3.21:1. The signature stays a person's, and a blocker stays in the blocker list. The packet is a general launch, so the preview lines are not filled. The visible fix row is open, because nothing has been signed.

## License

MIT. Copyright (c) 2026 Adam Evans.
