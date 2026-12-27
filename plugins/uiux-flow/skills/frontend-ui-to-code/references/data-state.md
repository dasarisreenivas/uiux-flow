# Correctness under change
For each risky operation specify owner, scope, pending UI, authoritative result, failure, retry and what survives navigation. Distinguish never loaded, refreshing with prior data, empty, stale, unavailable and denied. Keep prior content only when safe and label its age.

- Reads — key by actor, workspace, query, sort and page as relevant. Cancel obsolete work where supported and guard success, error and finally by current request identity. Debounce alone cannot order responses. Test A then B then A again with the oldest request finishing last. Repeat with an obsolete error.
- Writes — prevent repeat activation while pending. Optimistically update only reversible changes with a reconciliation path. Roll back the affected change without discarding later work. An interrupted response can mean the write succeeded. Reconcile with authoritative status before retry. Use an existing idempotency contract if available. If absent, expose uncertainty and identify the server dependency.
- Bulk — show selected count and page versus all matching scope. Capture IDs or the supported query snapshot. Test a filter change, partial success and one denied row. Retain failed rows and retry only confirmed failures.
- Concurrent editing — compare versions through supported preconditions. Preserve local input and show the latest revision on conflict. Never overwrite silently. Distinguish local draft, queued sync and confirmed save. Test offline, reconnect and interrupted sync.
- Expiry — stop private work, invalidate scoped caches and prevent a late response from repopulating them. Resume only authorized drafts after sign-in. Verify shared-device Back and direct links.
- Reports — align list, summary and export on authorization, units, filters, time zone and half-open date boundaries. Check midnight, daylight changes, null versus zero, rounding and a final partial page. Use the domain's currency precision. A loaded page cannot establish a dataset total.

For a failed save show what remains intact and the safest next action. If the outcome is unknown, offer status checking instead of another submission.
