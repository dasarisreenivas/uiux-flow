# Measure a task
Choose the bottleneck the user feels. Record build mode, representative dataset, device/viewport, cache and network conditions. Compare identical actions before and after. Use project budgets or agree a relevant tolerance. Without tooling state the hypothesis and mark measurements not tested.

| Symptom | Inspect first | Intervention and regression check |
| --- | --- | --- |
| Slow entry | Waterfall, critical CSS, LCP resource and route JS | Size responsive images, prioritize the actual leading asset, defer below-fold assets and split expensive optional code. Compare transfer and LCP cold and warm. |
| Layout jumps | CLS sources, late media, fonts, placeholders | Reserve geometry and match fallback metrics. Block fonts and check wrapping and focus position. |
| Typing or scrolling stalls | Event trace, long tasks, render counts, layout reads | Bound work to changed rows. Measure keystroke to visible update, frame stalls and selection stability. Use field INP only when available. |
| Large collection | Payload, DOM nodes, query cost, full versus paged data | Start with server paging if supported. Virtualize only with demonstrated benefit. Recheck find, focus, accessible counts and variable heights. |
| Slow repeat visits | Cache scope, retained listeners, detached nodes | Repeat navigation or dialog cycles, compare memory after settling and verify cleanup on exit. |

Repeat representative runs and report median and spread, including any regression. Keep lab observations separate from field experience. Optimize the measured constraint before adding caching, memoization or dependencies. Test correctness with a stale cache and constrained device.
