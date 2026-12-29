# Motion

## Planning

Use the [keyframe handoff](keyframes.md) for timed motion, gesture progress, springs and coordinated 3D tracks.

Treat ranges below as starting points. Tune to distance and task frequency. Reserve attention for consequence and orientation. Avoid replaying an entrance on background refresh. For a chart preserve series identity and domain, crossfade incompatible scales and keep exact values available. For shared-element transitions keep the origin recognizable and restore focus independently.
For an expanding panel or route change, reverse during entry and navigate away during exit. Ensure no stale overlay captures input. For optimistic changes separate pending movement from confirmed feedback and rollback. Release a dragged item into its new position with an equivalent non-gesture path. Verify undo restores order without replaying siblings. Keep skeleton geometry stable through loading and failure.
Every animation must guide attention, give feedback or show a change. Name its purpose, trigger, start and end states, timing, easing, interruption behavior and reduced-motion equivalent. Omit motion that serves none of these purposes. Keep inputs usable during entry. Never delay a real response to finish an effect.

| Interaction | Duration |
| --- | --- |
| Micro-interaction | 100–200 ms |
| UI transition | 200–300 ms |
| Page or hero | 300–600 ms |

Use ease-out for entering and ease-in for exiting. Reverse from the current position on interruption. Keep loading cycles separate from transition durations. Match keyboard and touch feedback to pointer feedback. Distinguish one-shot, replayable and continuous behavior. Provide pause or stop controls for persistent movement. Keep content and status understandable without animation.

## Implementation
Start with CSS. Use [Motion for React](https://motion.dev/docs/react-animate-presence) for coordinated React layout or mount/unmount transitions. Reserve [GSAP ScrollTrigger](https://gsap.com/docs/v3/GSAP/Timeline/scrollTrigger/) for complex synchronized scroll timelines. Reuse existing tooling, justify dependencies and clean up listeners, observers and timelines on unmount.

Prefer transform and opacity. Avoid animating dimensions, margins or positional offsets. Reserve space, batch layout reads before writes and avoid per-frame rerenders. Default to the final usable state. Opt into movement with prefers-reduced-motion: no-preference. Apply the same preference to JS and respond to changes.

## Patterns
Each CSS sample stands alone. Adapt selectors to the approved components and keep existing visible focus indicators.

### Button feedback
Give immediate press feedback. Prevent duplicate submissions separately while pending.
```css
@media (prefers-reduced-motion: no-preference) {
  .action { transition: transform 140ms ease-out }
  .action:enabled:active { transform: scale(.97); transition-timing-function: ease-in }
}
```

### Staggered list entry
Set --i to each item's zero-based index. Cap the delay so long lists remain responsive. Apply data-entering only for a fresh batch. Clear it on completion, cancellation or focus entry. Test tabbing out without replay and adding a sibling without remounting existing rows.
```css
@keyframes item-in { from { opacity: 0; transform: translateY(6px) } }
@media (prefers-reduced-motion: no-preference) {
  .results[data-entering] > li { animation: item-in 220ms ease-out backwards;
    animation-delay: min(160ms, calc(var(--i, 0) * 40ms)) }
  .results:focus-within > li { animation: none }
}
```

### Modal transitions
Use a labeled native dialog with showModal(), a close button and Escape. Restore focus to the opener. Browsers without discrete transition support can close immediately.
```css
@media (prefers-reduced-motion: no-preference) {
  dialog.sheet { opacity: 0; transform: translateY(10px);
    transition: opacity 200ms ease-in, transform 200ms ease-in,
      display 200ms allow-discrete, overlay 200ms allow-discrete }
  dialog.sheet[open] { opacity: 1; transform: none; transition-timing-function: ease-out }
  @starting-style { dialog.sheet[open] { opacity: 0; transform: translateY(10px) } }
}
```

### Page transitions
Use on the incoming view after navigation. Update the title and focus the new heading independently.
```css
@keyframes page-in { from { opacity: .5; transform: translateY(12px) } }
@media (prefers-reduced-motion: no-preference) {
  .new-view { animation: page-in 360ms ease-out }
}
```

### Skeleton loading
Match the final geometry. Hide placeholders from assistive technology, announce loading separately and clear aria-busy on success or failure. Stop pulsing after three cycles.
```css
.skeleton { background: currentColor; opacity: .15; min-height: 1em }
@keyframes pulse { 50% { opacity: .32 } }
@media (prefers-reduced-motion: no-preference) {
  [aria-busy="true"] .skeleton { animation: pulse 1.2s ease-in-out 3 }
}
```

### Scroll reveals
Preserve native scrolling. Reveal supporting artwork as it enters the viewport. Unsupported browsers retain the final view.
```css
@keyframes reveal { from { opacity: .35; transform: translateY(16px) } }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal { animation: reveal auto ease-out both;
      animation-timeline: view(); animation-range: entry 0% entry 100% }
  }
}
```

### Sticky-stacking cards
For three short narrative cards, reserve a 56 px title strip per layer. Use ordinary flow on mobile, short screens and reduced motion. Only set data-fit when the tallest card plus all offsets fits the viewport. Recheck after font load, resize and content changes. Keep controls outside overlapping regions.
```css
@media (min-width: 48rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference) {
  .story[data-fit]:not(:focus-within) > article { position: sticky; top: 24px }
  .story[data-fit]:not(:focus-within) > article:nth-child(2) { top: 80px }
  .story[data-fit]:not(:focus-within) > article:nth-child(3) { top: 136px }
  .story[data-fit]::after { content: ""; display: block; height: 25vh }
}
```
