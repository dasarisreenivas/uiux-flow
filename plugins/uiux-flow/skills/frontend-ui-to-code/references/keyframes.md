# Keyframes in the design handoff

## Plan before implementation

For each meaningful animation in DESIGN.md, identify the trigger, visual purpose, target, resting state and owner of each property. Specify a named timeline with duration, delay, repetition and playback direction. Use a compact table for staged motion. Keep simple transitions to two endpoints. For a static brief, record the decision and omit timelines.

- Give offsets in percentages and elapsed time. Measure from the start of playback, excluding delay. For scroll or gesture timelines name the progress source, bounds and behavior when reversed. For physical springs specify initial velocity, damping and a settling threshold. Treat intermediate poses as review checkpoints rather than forcing a fixed duration.
- List changed values, units, transform order and origin where relevant. Specify easing from each checkpoint to the next. Include deliberate holds. Explain how parallel tracks synchronize and which movement receives attention. Keep focus, input and announcements independent of animation completion.
- Define narrow-screen and reduced-motion behavior, interruption, restart and cleanup. Preserve the final state without playback. Keep signature movement when it helps recognition. Remove redundant stagger, overshoot and simultaneous effects that obscure the action.
- For Three.js name the coordinate space, pivot, camera target and retained user pose. Use elapsed time, interpolate rotations along the intended arc and update related tracks in one loop. Avoid resetting a user-controlled view. Reduced motion snaps to the requested state while keeping manual orbit usable.

## Example handoff for DESIGN.md

**Saved indicator** runs once when the save succeeds. Show the status text immediately. The decorative check grows from its center for 240 ms with no delay. Its resting scale is 1.

| Offset | Elapsed | Scale | Easing to next checkpoint |
| --- | --- | --- | --- |
| 0% | 0 ms | 0.80 | ease-out |
| 75% | 180 ms | 1.06 | ease-in-out |
| 100% | 240 ms | 1 | End |

Below 600 CSS px, start at 0.94 and finish at 1 in 160 ms without overshoot. Reduced motion displays the final check immediately. Cancel on edit or failure and remove the stale success state. A repeat save while the check is visible updates the status without replay. The icon is decorative and never moves neighboring text.

For a coordinated 3D example, a layer inspection can separate the plate from 0 to -1.2 local units over 0-60% of 400 ms and hold through 100%. Keep the keys at rest through 25%, then lift them to 2.4 units by 100%. Use ease-in-out on each moving interval. Preserve orbit and selection. Reverse from the displayed pose on Back. Check for intersections throughout and adapt distances to actual geometry.

## Approved implementation and verification

Use the existing animation system. Map the agreed offsets to CSS keyframes, Web Animations, a library timeline or a Three.js animation track. Reserve transitions for simple state changes. Never require a new library solely for keyframes. Keep implementation code out of a design-only handoff.

~~~css
.saved-check { display: inline-block; transform: scale(1); transform-origin: center; }
@keyframes saved-check-in {
  0% { transform: scale(.8); animation-timing-function: ease-out; }
  75% { transform: scale(1.06); animation-timing-function: ease-in-out; }
  100% { transform: scale(1); }
}
@keyframes saved-check-small {
  from { transform: scale(.94); }
  to { transform: scale(1); }
}
@media (prefers-reduced-motion: no-preference) {
  .saved-check[data-enter] { animation: saved-check-in 240ms ease-out; }
  @media (max-width: 599.98px) {
    .saved-check[data-enter] { animation: saved-check-small 160ms ease-out; }
  }
}
~~~

Inspect start, intermediate and final values at the specified offsets. Test cancellation midway, rapid navigation, resizing and reduced motion during playback. Verify that controls remain usable, no stale layers intercept input, and the resting pose persists after animations are removed. Report deviations from the approved timeline and any untested states.
