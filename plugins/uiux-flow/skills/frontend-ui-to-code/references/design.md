# 1. Product and primary action
Identify the target product and theme before inspecting adjacent routes, components, tokens, assets and typography. Reuse its components, colors and fonts first unless the brief requests a change. Treat unrelated demos, sibling apps, prior tasks and the plugin's own branding as outside the design system. During redesigns identify content, links, actions and data contracts to preserve. Ask only about unresolved choices such as target user, primary action or brand constraints.

Name the intended user, their immediate goal and the observable result that counts as success. Record constraints and the main action before choosing a style.

## 2. Layout and flow
Start with what the user must decide. Sketch the path in words from entry through action, feedback, correction and completion. For commerce, connect variant selection to availability, price and purchase. For an agent action, distinguish waiting for approval, running, failed and completed.

Choose the layout by task. On a landing page, establish a specific promise and show the product or evidence near the action. In a dashboard, put the next decision near the relevant metric. For comparison, align values and units in scannable rows and keep actions discoverable. Name the task a card group serves before adding it.


Map reusable and new components in reading order. Define layout changes, long-content behavior, breakpoints and action placement at 375, 768 and 1440 CSS px. Give a changed-input example with its expected result.

Check the hierarchy without decoration. If the same gradient headline or grid of identical cards could be pasted into another product unchanged, replace it with content that supports this decision. Use repeated cards for comparable items and gradients only when they serve a clear visual role or the brief requests them.

## 3. Design tokens
Record reusable names and resolved values for surfaces, text, actions, borders, focus and status. Include font families and fallbacks, weights, sizes, line heights, spacing scale, widths, corner radii and shadows (offset, blur, spread and color, or none). Map them to components and supported themes. For open choices, show the recommended palette and type pairing with a reason and a contrasting alternative.

## 4. States
For each affected control or region map trigger, visible change, allowed action, focus destination, announcement and recovery. Include default, hover, focus, disabled, loading, empty, error and success as applicable. Distinguish an initial empty view from no results. For example, prevent duplicate submits while pending, preserve inputs on failure, associate errors with fields and focus the first invalid one. Cancel stale feedback on edits. Explain meaningful exclusions once.

## 5. Motion and handoff
For animated designs include [keyframe timelines](keyframes.md) with offsets, property values, easing, responsive variants and reduced motion. Include the motion plan alongside the decisions above in DESIGN.md. Include acceptance examples for the main path and a recovery path. In the approval summary describe the opening view and what changes on the primary action. Call out any new dependency or still-unverified assumption.

Source notes: [structure](https://github.com/prathameshagrawal/design-anti-slop), [task visibility](https://github.com/LeoStehlik/no-slop-ui), [action states](https://github.com/flohoeller/affectui), [tokens](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [commerce](https://x.com/StanWebDev/status/2135265939671093508), [quick actions](https://x.com/bestsaasdesigns/status/2133872399930032381).

