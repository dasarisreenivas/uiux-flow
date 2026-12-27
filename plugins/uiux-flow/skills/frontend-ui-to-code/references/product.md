# Product decisions across applications

## Work from evidence
Before choosing a pattern, trace a representative task in the target product. Inspect neighboring screens, actual copy, permissions, data shapes, active theme, device constraints and tests where available. Prefer observed behavior and supplied research over assumptions. Distinguish reported pain from verified causes. Do not send private project details to external sources.
Identify whose outcome matters, what they already know, the constraint that changes the design and what failure costs. Rank competing goals by harm, frequency and reversibility. Protect user intent when business incentives conflict. Remove work before adding controls. A familiar recurring action may need no confirmation. A rare irreversible one may require scope review.
For each consequential decision give the evidence, alternative, cost and condition that would reverse the recommendation. Example — a field worker needs interrupted entry to survive connectivity loss. If devices are shared and records sensitive, check whether a local draft is permitted before choosing storage. Test account switch. Ask only questions that materially change scope or risk. For low-risk unknowns proceed with a visible assumption.
Use the examples below selectively. When none fit, derive a new check from an actual failure mode. Avoid adding features, phases or metrics solely to complete this reference.

Pick an observable outcome such as successful recovery without re-entry. Never invent metrics or research.

Map entry → decision → effect → return. Include a deep link, back, refresh or interruption where relevant. Separate navigation that persists across tasks from actions on a selection. Preserve orientation and work between views. Name the source of truth for each editable value and how stale responses, access changes and unsaved edits resolve. Document constraints the frontend alone cannot enforce.

Choose by behavior. Combine only relevant rows. For unfamiliar products derive a test from the most costly plausible failure and verify domain assumptions with the owner or primary sources.

| Job | Decision and evidence to test |
| --- | --- |
| Monitor or compare | Put units, time range, freshness and denominators beside values. Distinguish zero, missing and stale. Provide chart equivalents. Check drill-down and return with filters intact. |
| Operate a queue | Balance compact rows with keyboard and touch. Clarify selection across pages. Test bulk scope, partial failures, concurrent edits and returning to the same record. |
| Enter or transact | Group by dependency. Preserve valid fields. Show consequences before commitment. Test double submission, uncertain outcome, correcting an earlier step and resuming after interruption. |
| Create or collaborate | Separate draft, saved and published. Check undo, conflict resolution and offline recovery. Make shortcuts discoverable and keep focus out of unrelated tools. |
| Search, learn or explore | Prioritize recognition and comparison. Preserve query, progress, reading position and history. Distinguish first use from exhausted results and offer a meaningful next move. |
| Administer access | Map role to visible action and resulting scope. Explain restrictions without leaking data. Verify denied responses even for deep links. UI visibility is never authorization. |
| Delegate to automation | Preview scope, show progress, cancellation and partial output. Separate suggestions from completed effects. Provide inspection and correction before a costly action. |

Design for actual constraints such as one-handed use, low bandwidth, long translations, RTL, magnification or high repetition. Reuse the system across routes. Document variants, content limits and what should remain local. Prefer a compact table over decorative panels when comparison matters. Omit motion when it competes with frequent updates.

Before handoff trace one representative task and one failure with realistic data. Record the tradeoff and rejected alternative. During verification compare against the prior workflow using the same scenario. Classify findings by blocked task, data loss, friction and polish. State what needs real user or backend validation. Do not claim conversion gains from a visual review.
