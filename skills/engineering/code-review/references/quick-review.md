# Quick Review

The fast, default mode: a walkthrough agent and a findings agent run in parallel, plus an issue agent when an issue was found. No deep fan-out, no history or PR lookups.

## Fan Out by Role

Dispatch every active agent in a single turn, one fresh sub-agent each.

- **Walkthrough (fast model):** produce the `## Summary` walkthrough — a plain-language description of what the change does, grouped by area or file — and the `## Highlights`, with at least one positive observation. No findings, just orientation.
- **Findings (reasoning model):** also receives `concerns.md`, `smells.md`, and what `concerns.md` says the diff reviewer gets. A single generalist pass over `ANNOTATED_DIFF` covering every concern in `concerns.md` and the guideline files. Code findings are returned in the Finding Format of `common.md`; guideline violations follow `guidelines-audit.md`. Apply the confidence gate here, and attach a suggested fix where non-obvious. After listing findings, re-read the diff once and name every file left uncommented, stating why it is clean.
- **Issue (reasoning model), only when an issue was found:** also receives the issue content, its parent spec when it is a task, and the implementation notes. Compares the diff against the issue per `issue-review.md`, applies the confidence gate, and returns the `## Issue Compliance` block.

## Assemble

With an issue in hand, run the Check Findings Against the Issue section of `issue-review.md`. The walkthrough's Summary and Highlights, and the files the findings agent named clean, go straight into the report.

## Guidelines

- The findings agent covers every concern in one pass; do not silently drop one because the diff "looks" unrelated.

## Error Handling

- Binary files in diff: skip them and note them in the summary.
