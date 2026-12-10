# Generated UI rubric

Score each dimension from 1 to 5. Write one sentence of evidence for each score. If the prototype does not run, do not score the rest. Send it back.

**1:** Missing or broken. A person would get stuck or misled.  
**3:** Acceptable for a learning prototype. The job is possible, with rough edges.  
**5:** I would put this in front of a person today without apologizing for this dimension.

A **blocker** is anything that prevents completing the task, or that fails basic accessibility (no keyboard path, no labels, contrast below AA, no focus style). One blocker means the pass is not done, even if the average looks fine.

## Dimensions

### 1. Hierarchy
Can a person tell what this screen is and what to do first, in a few seconds?

### 2. Spacing and layout
Is spacing taken from a consistent scale? Are related items grouped, edges aligned, and the layout free of accidental gaps?

### 3. States
Do default, hover, focus, disabled, loading, empty, error, and success states exist where the flow needs them, and do they explain what to do next?

### 4. Accessibility
Can you complete the path with a keyboard? Are labels visible, contrast at least AA, focus visible, and meaning not conveyed by color alone?

### 5. Copy
Is the writing specific, honest, and complete? Do buttons name the outcome? Is there no lorem ipsum or filler?

### 6. Responsiveness
Does the screen work at ~375px and ~1280px without horizontal scroll, clipped controls, or unusable targets?

## Overall

Quality is accuracy times fit. Accuracy asks: did this do the job the person actually had? Fit asks: is this the right format for this moment? A zero on either one sinks the work. A polished screen that answers the wrong question fails. A correct answer in the wrong format fails.

- You can average the six scores for a conversation. The average does not rescue a zero on accuracy or fit, and it does not rescue a blocker.
- List blockers separately.
- List at most five fixes, highest leverage first.
- Re-score after the next pass. The point is the loop, not the number.
