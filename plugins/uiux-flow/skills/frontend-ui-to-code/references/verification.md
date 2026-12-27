# Verify the contract
For each consequential change connect a requirement to a fixture, action, expected outcome and observed evidence. Prefer existing test commands. Add regression coverage at the lowest useful level within scope. Use unit tests for derived totals, component tests for focus and errors, browser tests for routes, storage and visual behavior. Use isolated fixtures and safe substitutes for external side effects.

1. Reproduce the issue or baseline before changing code. Preserve an unaffected route and compare its observable behavior afterward.
2. Run applicable existing tests, type checks, build and lint. Report missing commands explicitly. Distinguish existing failures with baseline evidence.
3. Follow build.md verification. Include critical widths just above and below actual breakpoints, short heights and supported browser engines when available. Inspect failed assets, text expansion and console errors. Test reduced motion independently.
4. Confirm recovery by inspecting the result beyond the toast. Example — delay a save, navigate away, return and inspect the authoritative record. If unavailable, qualify what a mock proved.
5. Group corrections into the same two rounds as the main workflow. Recheck affected paths and adjacent behavior. Mark each material check passed, failed, blocked or not tested. A blocked critical path prevents a readiness claim.

Report the smallest useful evidence: environment, expected versus observed, remaining risk and reproducible next check. Keep private records out of screenshots and logs.
