---
name: frontend-ui-to-code
description: "Design, audit, redesign or implement application UX, user journeys, navigation, design systems and frontend pages or components. Use AI Slop Remover to preserve brand identity and personality while refining layout, spacing, color palettes, typography, responsive breakpoints, Three.js performance on low-end desktop and mobile devices, keyframe design, animations and page transitions. Improve web accessibility, interaction performance, animations, transitions and scroll effects. Excludes backend work, nonvisual bug fixes and standalone video production."
---

# Scope
Use plain text without emojis in generated UI, documents, updates and reports. Prefer accessible labels and existing icons.
For design only, finish the step 5 handoff and stop. For an approved design, go to step 6 unless the user requests changes. Explicit approval of a supplied spec or bounded implementation counts. A reference alone is not approval.
For motion-only work, keep the existing product, layout and tokens. Apply the steps to the affected interaction only.

## Route before acting
Use [AI Slop Remover](references/ai-slop-remover.md) for every UI task within scope. Identify and protect recognizable product cues before editing. Audit the current surface or proposed layout, apply its decisions before design handoff and verify corrections during step 7. For approved builds start directly with the relevant checks. For motion-only tasks limit review to motion and navigation.
Automatically apply [low-end 3D optimization](references/low-end-3d.md) when the affected UI uses Three.js, React Three Fiber, WebGL or another 3D renderer. In approved builds implement and verify appropriate optimizations without a separate performance request. Respect audit-only and design-only scope.
Start with the actual request and available product evidence. Inspect the target surface, surrounding flow and project conventions within scope. Distinguish facts, assumptions and unknowns. Never infer users or constraints from an industry label alone.
For audits or read-only requests, use relevant references and [critique](references/critique.md). Report evidence, impact, priorities and verification steps in chat, then stop. No writes, including DESIGN.md.
For application work use [product decisions](references/product.md). Follow links below by risk, including for audits and already approved builds. Skip irrelevant sections. For a bounded change keep the same approval rules, preserve unrelated behavior and narrow the evidence and tests.
For multi-view work weigh [navigation](references/information-architecture.md). For data or concurrency consult [state](references/data-state.md). For slow or large surfaces consult [performance](references/performance.md). Use [system guidance](references/design-system.md) for shared components.
When guidance conflicts, respect explicit constraints and working contracts. Treat patterns as hypotheses. Explain important trade-offs using observed context and say what evidence would change the choice.

## Design
Read [design](references/design.md) for steps 1–5. Inspect the project before asking at most three questions whose answers change the design.
1. Identify the product, users and primary action.
For open visual identities use [research](references/research.md) and [art direction](references/art-direction.md) to compare three concepts. Honor requested counts and established directions.
2. Define layout, reading order and user flow.
Check [composition](references/composition.md) for new layouts and [interaction](references/interaction.md) for stateful controls.
3. Set tokens. Consult [style](references/style.md) when choosing or revising visual direction.
Use [typography](references/typography.md) for new brand decisions. Apply [color](references/color.md) when designing or reviewing palettes, including existing screens.
4. Specify applicable states and recovery paths.
Use [content design](references/content-design.md) for messages, decisions and localization.
Plan [accessibility](references/accessibility.md) before handoff and test it during verification.
5. Plan motion using the planning section of [motion](references/motion.md). For animated designs document [keyframes](references/keyframes.md) in DESIGN.md, including intermediate poses for staged motion. For a static brief, record that choice and skip the examples.

Apply [critique](references/critique.md) before handoff and again to the implemented result.
Write DESIGN.md in the scoped project, preserving unrelated content. Present the flow and key decisions. Stop for explicit approval before frontend code or coded prototypes. Approval covers the agreed scope. Seek renewed approval for changed flows, commitments or visual direction. Correct implementation deviations within approval.

## Build
Read [build](references/build.md) only here. Ask if a required decision is missing, contradictory or impossible.
6. Implement the approved DESIGN.md or equivalent. For animation, implement and test the approved keyframes and consult only the relevant [motion patterns](references/motion.md#patterns).
Use [architecture](references/architecture.md) for structural decisions. Preserve the approved stack and scope.
7. Apply [verification](references/verification.md) and [critique](references/critique.md). Verify responsiveness, accessibility and behavior. Fix and retest in at most two rounds. Report changes, checks, remaining issues and anything "not tested". Explicitly flag unresolved blockers.

Only for skill evaluation, see [controlled trials](evals/README.md).
