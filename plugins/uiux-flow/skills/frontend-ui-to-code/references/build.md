# 6. Implement the approved specification

Inspect manifests, lockfiles, scripts and neighboring components. Follow the existing stack. For an empty project ask which stack to use unless already specified. Preserve routes, data wiring and working interactions.

## Defensive boundaries
Render user and remote content as data through existing safe bindings. Avoid raw HTML sinks. Validate untrusted navigation targets and file inputs with project utilities. Preserve authentication, permission checks and server validation. Never embed secrets in client assets or log private values. Confirm retention and scope before storing sensitive drafts. Test denied and expired states with fixtures. Label simulated outcomes and infrastructure still required.

## Keep changes small
- Simplify code without cutting approved UI, states, motion, accessibility or safeguards.
- Reuse components, icons, browser APIs and installed tools first. Justify new dependencies. Share repeated logic without speculative abstractions or unrelated refactors.
- Use stable keys or update only changed DOM nodes. Preserve focus, selection, scroll and motion. After deletion focus a neighbor or entry control.

Use semantic landmarks, headings, labeled native controls and reusable components for repeated behavior. Derive summaries and confirmation from the same state. Invalidate stale feedback on edits. For save or reserve actions, confirm the required storage lifetime with the user if unclear. Show success only after the write succeeds. Verify the stored result independently of its message, including reload when persistence is required, and exercise write failure. Reserve media dimensions and keep content usable without animation. Honor prefers-reduced-motion by removing nonessential movement, including scroll effects.

## Approved fonts
Verify the selected family, license, distribution terms, glyphs, weights and italics against the actual files or publisher. Prefer project assets and the existing loader. Load only approved faces and needed subsets, preserve license notices and use suitable fallback metrics and font-display behavior. If the approved choice is unavailable, ask before substituting.

In the browser verify loaded and rendered fonts with representative scripts, digits and punctuation. Check wrapping, clipping and layout shifts at each test width and with web fonts blocked. Watch for synthetic bold, missing glyphs and unintended fallback. Report any coverage that was not tested.

## 7. Verify and correct
For each approved motion, including replay or theme changes when available, test the live page with normal motion first. Reload and trigger the primary action. Inspect the start, an intermediate frame and the settled result, including a touch-width view. Check that the effect is visible, does not block input and stops or reverses on interruption. Then emulate reduced motion and verify equivalent feedback without movement. Report both results separately. A still screenshot cannot verify animation.

1. Run project build and lint commands using the detected package manager. Record failures or missing scripts. Exercise the primary path, alternate selections, boundaries, error recovery and repeated actions against approved examples.
2. Meet [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Check applicable criteria including keyboard order and escape, visible unobscured focus, labels, status updates, error association, contrast, target sizing, zoom and reflow. Do not infer conformance from screenshots or automated checks alone.
3. When browser tooling exists, capture screenshots at 375, 768 and 1440 CSS px. Compare each to the approved layout, typography, spacing, states and action placement. Check overflow, slow loads and layout shifts. Record expected versus observed results.
4. Separate visual critique from functional defects. Prioritize blocked tasks and accessibility failures, then design discrepancies. Batch fixes by impact. Rerun affected checks and recapture changed views after each round. Report residual issues, screenshot locations and untested checks.

For collections verify empty, first add, populated, reload and last removal. Check counts and empty hints agree. Changing a sibling must not replay completed animations.

For efficiency comparisons hold brief, inputs, tests and tokenizer constant. Compare visuals, accessibility and motion first. Report readable source tokens and dependencies separately from session usage, marking unavailable measurements.

Reference rationale: [review](https://github.com/pbakaus/impeccable), [motion and layout](https://github.com/emilkowalski/skills), [interaction details](https://ui-skills.com/), [optional icon reference](https://lucide.dev/). These are references only.


