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
| Accessibility | 1 | Fields use placeholders as labels. Contrast on the muted helper text fails against the purple background. The button is a `div`. Keyboard users cannot submit. |
| Copy | 2 | "Join the future of notes" does not say what the screen does. The button says "Submit." Helper text is generic ("Something something secure."). |
| Responsiveness | 2 | At a narrow width the sidebar sits beside the form and forces horizontal scroll. The button is full-bleed but the hit area of the legal text is tiny. |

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
| Spacing and layout | 5 | Spacing uses the token scale. Label, field, and helper text form a tight group; groups are separated by a larger gap. Edges align. |
| States | 4 | Default, hover, focus, disabled (with explanation), and a sample error are present. No loading state on submit yet. That is a remaining gap if we were testing a slow server. |
| Accessibility | 5 | Native form and button. Visible labels, `aria-describedby` on the error, visible focus ring, AA contrast, completed the path by keyboard. |
| Copy | 5 | Heading, button, and error text are specific. The password hint says the requirement before you fail it. No filler. |
| Responsiveness | 5 | Single column. At 375px the form is readable, targets are large, and nothing scrolls sideways. At 1280px the card stays a comfortable measure. |

**Average:** 4.8  
**Blockers:** None.  
**Overall:** Pass for a learning prototype. Worth putting in front of a person.

### Remaining, if you keep going

- Add a submitting / loading state on the button.
- Say what happens after success (a next screen, or a line of confirmation).
- Only then consider extras: social sign-in, legal links as a real destination, or password-show toggle.

That is the loop: score, fix the blockers, re-score, stop when you can learn from it.
