# AI Slop Remover

Apply this review to the requested surface. In an audit give prioritized findings only. For design include decisions and acceptance checks in DESIGN.md. During approved implementation correct the shared cause, then repeat the same checks within the normal verification rounds. Preserve intentional density, brand, copy meaning, keyboard order and working behavior. Skip unrelated changes.

## Start with evidence

Identify the next action and what the user needs to decide. Compare the busiest state with empty, loading and error states. Capture the same route, state, viewport and motion preference before and after where possible. Start with blocked actions and lost content, then reading order and consistency, then decoration. Keep a working design when no defect is evident.

## Preserve identity before simplifying

1. Use explicit brand guidance first, then original screens, shared components and assets. When iterating, compare against the original as well as the last pass. Identify what repeats across routes and device sizes. Distinguish intentional conventions from isolated styling accidents. If evidence is sparse, keep the current direction and state uncertainty.
2. Record a short list of recognizable cues with their source, purpose and a visible acceptance check. Look beyond the logo at silhouette, color proportions, type rhythm, illustration, density, voice and characteristic movement. Describe personality through evidence, such as playful hand-drawn icons or compact technical labels. Keep this in the audit or design notes for the current task.
3. For every proposed change name the usability issue. Try the smallest adjustment that keeps the cue. For competing actions, adjust emphasis locally before replacing an entire navigation surface. Preserve expressive copy, distinctive shapes and useful motion. If a cue harms accessibility, adapt the specific treatment and preserve its role. Respect explicit rebranding requests.
4. Check the same screen at full size and thumbnail scale, mentally covering the wordmark. Can you still point to the original cues? Check a neighboring route, narrow layout and interaction state where available. If a change erased a cue without a demonstrated benefit, restore it and retest. Report cues retained, deliberately adapted and unverified. Automated measurements cannot establish brand recognition.

## Layout and spacing

- Trace the eye from title to decision to action. Give competing actions different emphasis. Group controls with what they affect. Remove repeated headings, generic filler, empty wrappers and redundant borders only when meaning and affordances survive. Keep independent cards where they help comparison.
- Compare computed edges across header, content and footer. Share a container and gutter. Map repeated gaps to existing tokens. If none exist, try 4, 8, 12, 16, 24 and 32 CSS pixels in rem units. Keep label to field closer than field to field. Let one parent own each gap. Check first and last items for doubled margins.
- Inspect sticky bars with keyboard focus, dialogs with long errors and the final action with the mobile keyboard open. Reserve media dimensions. Preserve visible focus, contrast and comfortable hit areas even in dense views.

## Color and brand

Use [color](color.md) to map the rendered palette to brand, hierarchy, actions, status and data. Start with the product's existing tokens, logo, imagery and neighboring screens. If there is no established palette, choose a base and accent grounded in the content and explain why they fit. Avoid imposing the same neutral theme on every product.

- Review the full screen at a glance. Flag competing accents, decorative rainbow cards, neon glows, gradient headlines and tinted backgrounds when they distract from the task or have no connection to the product. Keep distinctive colors and gradients that serve the brand. No hue is inherently a defect.
- Compare a quieter version of the busiest region. For example, if four unrelated badge colors compete with Checkout, use a shared secondary treatment for ordinary metadata and retain distinct warning and action roles. Preserve meaningful category colors. Consolidate accidental near-duplicates in shared tokens.
- Check actual text, icons, borders and focus indicators against their rendered backgrounds in each supported theme. Include hover, selected, disabled, error and loading states. Check gradient extremes and overlays during transitions. Keep links, selection and status identifiable without hue alone.
- Report the competing elements, the role each color should serve and the observed effect of the change. Separate subjective style recommendations from measured contrast failures.

## Type by role

Apply [typography](typography.md) to existing screens too. Inventory computed family, size, weight, style and line height per role. Consolidate accidental variants. Prefer a readable project text face with script coverage and a metric-compatible fallback. Use a distinct display family only for an intentional hierarchy. Check actual loaded weights and italic faces. Avoid synthetic emphasis.
For a reading surface without tokens try body 1rem/1.5, labels 0.875rem/1.4 at medium weight and titles clamp(1.5rem, 1rem + 2vw, 2.5rem) with 1.15 line height. Adjust to real content and zoom. Check fallback wrapping and avoid shrinking labels to fit a row.

## Breakpoints from content

Resize continuously until the first collision, unreadable line, hidden action or cramped column. Record the available width and change layout before failure. Prefer wrapping, intrinsic grids and min-width: 0 on shrinking children. Use container queries for reusable panels and viewport queries for the shell. Stack secondary controls or collapse navigation with an accessible trigger and focus return. Keep essential data reachable. Confine necessary horizontal scrolling to labeled regions. Never mask page overflow globally.
Check 320, 390, 768, 1024 and 1440 CSS px as applicable, a short landscape height and each real boundary at minus one, exact and plus one pixel. Include long translations, 200% text, touch and keyboard. Record which widths were simulated and which devices were tested.

## Navigation and motion

Check the [keyframe plan](keyframes.md) for competing tracks, unnecessary holds and abrupt interruption. Map trigger, destination, active state, focus, scroll and interruption for forward, Back and rapid repeated navigation. Keep native links and history. Restore scroll on return and announce a changed view via its heading or route announcement. Keep the current location clear without motion.
Follow [motion](motion.md). For related views try a short crossfade. For a drawer use a small translation from its anchored edge and reverse on close. Set transform origin at the trigger for anchored menus. Avoid stacking transforms on the same element or transforming ancestors of fixed overlays. Cancel stale animations on reversal. Never delay navigation, trap focus in exiting content or rely solely on transitionend. Under reduced motion remove decorative travel and ensure the final state is immediately usable. Preserve static briefs.

## Three.js animation and page transitions

Include [low-end desktop and mobile optimization](low-end-3d.md) throughout this pass. Apply this pass to Three.js, WebGL and other interactive scenes. Use the existing renderer and framework conventions. Keep an unchanged runnable build for comparison. Match camera, model, lighting, layout, viewport and input sequence. Separate visual changes from measured performance results.

- Trace input, animation, rendering and navigation. Compare idle, drag, resize, entry, exit and interrupted Back. Record draw submissions, frame intervals or long tasks with the measurement method. A draw count alone cannot establish FPS or GPU time.
- Use one frame scheduler per scene. Coalesce pointer updates into the next frame. For direct manipulation use the latest absolute position. Accumulate relative deltas. Use elapsed time, cancel stale targets and settle exactly. Keep continuous loops for active simulations and video. Render static viewers on demand. Suspend invisible work and invalidate on resume, resize, asset load and context restoration.
- Size the drawing buffer from the rendered container. Bound pixel cost when warranted by measurements. Inspect edge quality on high-density screens. Avoid per-frame allocation, material recompilation and repeated layout reads. Reuse shared assets. On unmount release owned resources, subscriptions, observers and pending frames.
- Preserve the shared scene and user's chosen angle, zoom and selection through navigation when appropriate. Coordinate panel movement with camera or object motion. Give each transform one owner. Retarget from the current pose on reversal. Preserve deep links, focus, Back and scroll. Keep actions usable during transitions.
- Check drag, touch scrolling, keyboard, rapid reversal, resize during motion and reduced motion toggled mid-flight. Remove decorative travel immediately while retaining direct manipulation. Keep essential controls usable when rendering fails. Verify final state and idle work on desktop and narrow views. Report simulated devices separately.

## Optional measurement

In an authorized local browser test with a page evaluation API, pass the exported function from ../scripts/inspect.cjs to page.evaluate after fonts and layout settle. Repeat under reduced motion and during affected interactions. It reads the current document only. Element indices refer to document.querySelectorAll('*') in that snapshot. Inspect flagged elements before changing them. Intentional truncation and essential motion can be valid. A clean result cannot establish visual quality, coverage of frames or keyboard usability.

For each material change report the affected screen and state, observed symptom, correction and retest outcome. Separate inferred risks from measured failures. Mark unavailable checks as not tested.
