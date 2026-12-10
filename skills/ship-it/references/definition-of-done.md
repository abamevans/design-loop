# Definition of done

Each area is done only when the line under it is true. "Looks fine" is not a line. On a prototype, named roughness is the exception, and only for the kinds [scope-and-timeline.md](scope-and-timeline.md) allows. A prototype does not promise production readiness.

A filled packet is [example-camptourz-color-tokens](example-camptourz-color-tokens/). Copy its shape onto a real release. The open contrast blocker in that packet stays a blocker.

Automated checks are from design-review-checks (`npx design-review-checks`). One blocker there fails the pass. A warning is not a pass. Checks do not cover every line below. Where they do not, a person still has to look.

## Stage

Name it in [scope-and-timeline.md](scope-and-timeline.md). Prototype or release. A missing stage is a prototype. A prototype tests the job and does not promise production readiness.

On a release, every area below is the bar.

On a prototype, you may ship the roughness named in that file. A prototype is never rough on a blocker finding, on accessibility of the paths in the in-list (the critical path), or on copy that states the wrong outcome. The screen tells people this is a prototype, what they can try, and the date the first visible fix ships.

## Design fit and finish

Type, color, and spacing come from the token set. Nothing on the critical path is a one-off gray, a raw font size, or a radius that is not a token.

Checks: `design-system/hardcoded-color`, `design-system/hardcoded-spacing`, `design-system/hardcoded-font-size`.

## Product cohesion

The screen is built from the approved components. A new component is a decision, added to the allow list on purpose, not invented in the file.

Check: `design-system/unknown-component`.

## Accessibility

The path can be finished with a keyboard. Controls have visible labels. Images that mean something have alt text. A `div` or `span` is not the button. Text contrast meets WCAG 2.2 AA (4.5:1 for body text, 3:1 for large text and for a border that is the only edge of a control).

Checks: `accessibility/missing-label`, `accessibility/missing-alt`, `accessibility/clickable-div`, `accessibility/contrast`.

These checks read JSX and HTML. Contrast reads an element's inline style. It does not measure a rule in a stylesheet, and it does not cover every WCAG 2.2 criterion. A person still tabs through the flow and checks the stylesheet.

## Copy and content

The words say what the screen does. Buttons name the outcome. There is no dummy copy, no placeholder left in the UI, and no term that fights the content guide.

Checks: `copy/lorem-ipsum`, `copy/placeholder-text`, `copy/banned-phrase`, `copy/terminology`.

## States

Empty, loading, error, and success exist where the flow can be in that state. Each one says what happened and what to do next. Disabled controls look disabled.

Not automated. Open the flow and force each state.

## Performance

The first screen is usable on a phone on an ordinary connection. You have a number for the path you care about (a load, a submit, a scroll), and it is not a guess.

Not automated by design-review-checks.

## Analytics and instrumentation

The one question this release is supposed to answer has an event. You know the event name, when it fires, and where you will read it. You are not collecting a field you do not need.

Not automated by design-review-checks.

After it ships, write the visible fix in [scope-and-timeline.md](scope-and-timeline.md): what we heard, what we changed, and when we shipped it. A number with no visible change is not the loop. On a prototype, the first row is the fix you dated under Stage.
