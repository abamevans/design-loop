# Example scoring sheet

**Prototype:** `examples/signup-form/`, a generic "create an account" screen for a made-up notes app called Harbor Notes.  
**Job:** Create an account with a name, email, and password, and understand what went wrong if the form is invalid.  
**Does it run?** Yes. Open `before.html` and `after.html` in a browser.

This sheet is a worked example of the rubric, not a claim about a real product.

---

## Pass A: `before.html`

| Dimension | Score | Evidence |
|---|---|---|
| Hierarchy | 2 | There is a large decorative headline, but "Submit" and the form compete with a sidebar of marketing claims. The primary action does not stand out as one thing. |
| Spacing and layout | 2 | Padding is uneven (8px here, 22px there). The card, the sidebar, and the footer do not share an edge. Fields are tight; the last field sits against the button. |
| States | 1 | No visible focus style. No error or empty guidance. The password field has no error behavior. Hover is identical to default. |
| Accessibility | 1 | Fields use placeholders as labels. The muted helper text fails contrast on the white card, about 2.72:1. The sidebar text is the part that sits on purple. The button is a `div`. Keyboard users cannot submit. |
| Copy | 2 | "Join the future of notes" does not say what the screen does. The button says "Submit." Helper text is generic ("Something something secure."). |
| Responsiveness | 2 | At a narrow width the sidebar sits beside the form and forces horizontal scroll. "Click here for details" in the footer is plain text, not a link. |

**Average:** 1.7  
**Blockers:** Clickable `div` instead of a button; no field labels; no focus style; contrast failure; cannot complete with a keyboard; horizontal scroll on a phone.  
**Overall:** Fail. Do not test this with a person yet.

### Fixes to send back (in order)

1. Replace the `div` with a real `button`, add visible labels, and restore a focus ring so the form can be completed with a keyboard.
2. Drop the sidebar. One column, one job: create an account.
3. Rewrite the heading and button to name the action ("Create your account").
4. Add a specific error state for an invalid email and a too-short password, next to the fields.
5. Snap spacing and type to the token scale; check the layout at 375px and 1280px.

---

## Pass B: `after.html` (after those fixes)

| Dimension | Score | Evidence |
|---|---|---|
| Hierarchy | 5 | "Create your account" is the first readable line. The form is the only job. The button is clearly primary; "Sign in" is a text link. |
| Spacing and layout | 5 | Spacing, the input border, the success background, and the link focus radius all use the token scale. Label, field, and helper text form a tight group. Edges align. |
| States | 5 | Default, hover, focus, and disabled are present. Empty name, invalid email, and a short password each show an error next to the field. Submit disables the button and says "Creating your account…", then a success status. |
| Accessibility | 5 | Native form and button. Visible labels. Empty name, email, and password errors use `aria-invalid` and `aria-describedby`. The input border is `--color-border-strong` (at least 3:1 on white). Focus is visible. The path completes by keyboard. |
| Copy | 5 | The lede is "Harbor Notes keeps your lists in one place. All you need is a name, an email, and a password." Heading, button, and errors are specific. The password hint states the rule before a failure. No filler. |
| Responsiveness | 5 | Single column. At 375px the form is readable, targets are large, and nothing scrolls sideways. At 1280px the card stays a comfortable measure. |

**Average:** 5  
**Blockers:** None.  
**Overall:** Pass for a learning prototype. The six scores are 5 because this pass meets the bar it sets. It is still a prototype, not a finished product.

### Remaining, if you keep going

- Sign in links to `sign-in.html`, which says the flow is not part of this prototype. A real sign-in flow is a different question.
- A password-show toggle, only if a test shows people need it.

That is the loop: score, fix the blockers, re-score, stop when you can learn from it.
