# Debugging Patterns

Pattern comparison against working code, and regression tracing.

## Pattern Comparison

Compare the broken code against similar code in the project that works, to spot where it diverges.

1. **Find working examples** — search the codebase for similar functionality that works correctly: the same API calls, the same component patterns, the same data flow.
2. **Diff structurally** — compare the working and broken code side by side, focusing on structure rather than variable names.
3. **Check for divergence** — identify where the broken code deviates from the working pattern.

## Regression Tracing

When the user reports that something used to work, treat the change history as primary evidence.

1. **Confirm the last working state** — ask the user when it last worked: a commit, a release, or a date.
2. **Inspect the log of the suspect area** — list the commits that touch the relevant files since that point.
3. **Diff against the last working commit** — focus on logic changes, not formatting.
4. **Check dependency changes** — review the manifest and the lockfile for upgrades in the same window.
5. **Bisect when the suspect range is wide** — `git bisect`.

A recent commit that touches the failing path is strong evidence and scores above generic theories when the ranking is revised.
