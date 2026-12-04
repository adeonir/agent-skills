# Quick Review

The fast, default mode: a walkthrough agent and a findings agent run in parallel, plus a spec agent when a spec was found. No deep fan-out, no history or PR lookups.

## Fan Out by Role

Dispatch every active agent in a single turn, one Task call each.

- **Walkthrough (fast model):** produce the `## Summary` walkthrough — a plain-language description of what the change does, grouped by area or file — and the `## Highlights`, with at least one positive observation. No findings, just orientation.
- **Findings (reasoning model):** a single generalist pass over `ANNOTATED_DIFF` covering every scope. Code findings (security, bugs, data-loss, performance, structure) are returned in the Finding Format of `common.md`; guideline violations follow `guidelines-audit.md`. Apply the confidence gate here, since quick has no separate judge, and attach a suggested fix where non-obvious. After listing findings, re-read the diff once and name every file left uncommented, stating why it is clean.
- **Spec (reasoning model), only when a spec was found:** also receives the spec content and the implementation notes. Compares the diff against the spec per `spec-review.md`, applies the confidence gate, and returns the `## Spec Compliance` block.

## Assemble

With a spec in hand, run the Check Findings Against the Spec section of `spec-review.md`. The walkthrough's Summary and Highlights, and the files the findings agent named clean, go straight into the report.

## Guidelines

- The findings agent covers every scope in one pass; do not silently drop one because the diff "looks" unrelated.

## Error Handling

- Binary files in diff: skip them and note them in the summary.
