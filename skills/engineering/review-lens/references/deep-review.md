# Deep Review

The thorough mode: several agents run in parallel, each reading a different source of material — the diff, the project's guideline files, the spec, the git history, and prior pull requests — and a separate judge scores every finding. The history and prior reviews carry signal the diff alone does not.

## Prepare

- Gather the project's guideline file paths once (Find Guideline Files in `guidelines-audit.md`) and pass them to the compliance agent so it does not rediscover them.
- Write the `## Summary` walkthrough — a plain-language description of the change, grouped by area — and the `## Highlights`, with at least one positive observation drawn from the change.

## Select Active Agents

Two agents always run; three are conditional:

- **bug-scan** and **compliance** — always.
- **spec** — when a spec was found. If not, skip it.
- **git-history** — when the changed files have meaningful history (skip on brand-new files with no prior commits).
- **prior-PRs** — when `gh` is available **and** the repo has a GitHub remote. If not, skip it and note the skip in the totals line.

## Fan Out by Material

Dispatch the active agents in a single turn. Each returns findings in the Finding Format of `common.md` and attaches a suggested fix where non-obvious. Finders **surface candidates** with their reasoning — they do not drop on confidence; the judge is the single gate.

| Agent | Model | Reads | Looks for |
|-------|-------|-------|-----------|
| bug-scan | reasoning model | `ANNOTATED_DIFF` | the full concern checklist in one pass: security, bugs, data-loss, performance, structure |
| compliance | fast model | the gathered guideline files | diff vs explicit documented rules — follow `guidelines-audit.md` |
| spec | reasoning model | the spec content and the implementation notes | missing/partial, incorrect, and out-of-scope behavior — follow `spec-review.md` |
| git-history | reasoning model | `git log` / `git blame` of `CHANGED_FILES` | regressions, reverted fixes, and changes that contradict why the code was last touched |
| prior-PRs | fast model | past PRs touching these files + their review comments (`gh`) | recurring concerns reviewers raised before that apply again |

The bug-scan concern checklist:

- **security** — injection, XSS, auth bypass, credential/secret exposure, PII in logs, missing signature/CORS checks, sensitive fields in response DTOs
- **bugs** — logic errors, runtime failures, swallowed errors, weakened error handling or test assertions, dead code, type assertions hiding real errors
- **data-loss** — destructive migrations, wrong update/delete predicates, missing transactions on multi-write paths, irreversible ops behind weak guards
- **performance** — N+1 queries, unbounded `find()` without pagination, sequential `await` for independent operations
- **structure** — duplication, extractable helpers, and simpler control flow in the changed lines, each with its behavior-preserving rewrite

## Judge (batched, strongest model)

Collect every finding from every agent and pass them to **one** judge on the strongest available model in a single call. For each finding it returns a confidence score 0-100 (rubric in `common.md`); for guideline findings it confirms the cited rule actually says what the finding claims, and for spec findings that the quoted requirement says what the gap claims. The judge is independent of the finders — a finder never scores its own work.

## Assemble

1. Attach each judge score to its finding as a `- confidence: N` line.
2. With a spec in hand, run the Check Findings Against the Spec section of `spec-review.md`.
3. For `## Files With No Findings`: from `CHANGED_FILES`, list files that received zero findings; exclude `*.json`, `*.yaml`, `*.lock`, `*.d.ts`, and pure type-declaration files.

## Guidelines

- Skip a conditional agent cleanly and note it, rather than running it on empty material.

## Error Handling

- `gh` unavailable or no GitHub remote: skip prior-PRs, note it, continue.
