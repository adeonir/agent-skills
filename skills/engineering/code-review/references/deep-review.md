# Deep Review

The thorough mode: several agents run in parallel, each reading a different source of material — the diff, the project's guideline files, the issue, the git history, and prior pull requests — and a separate judge scores every finding.

## Prepare

- Gather the project's guideline file paths once (Find Guideline Files in `guidelines-audit.md`) and pass them to the compliance agent.
- Write the `## Summary` walkthrough — a plain-language description of the change, grouped by area — and the `## Highlights`, with at least one positive observation drawn from the change.

## Select Active Agents

Two agents always run; three are conditional:

- **bug-scan** and **compliance** — always.
- **issue** — when an issue was found. If not, skip it.
- **git-history** — when the changed files have meaningful history (skip on brand-new files with no prior commits).
- **prior-PRs** — when `gh` is available **and** the repo has a GitHub remote. If not, skip it and note the skip in the totals line.

## Fan Out by Material

Dispatch the active agents in a single turn, one fresh sub-agent each. Each returns findings in the Finding Format of `common.md` and attaches a suggested fix where non-obvious. Finders **surface candidates** with their reasoning — they do not drop on confidence; the judge is the single gate.

| Agent | Model | Reads | Looks for |
|-------|-------|-------|-----------|
| bug-scan | reasoning model | `ANNOTATED_DIFF`, `concerns.md`, `smells.md`, and what `concerns.md` says the diff reviewer gets | every concern in `concerns.md`, in one pass |
| compliance | fast model | the gathered guideline files | diff vs explicit documented rules — follow `guidelines-audit.md` |
| issue | reasoning model | the issue content, its parent spec when it is a task, and the implementation notes | missing/partial, incorrect, and out-of-scope behavior — follow `issue-review.md` |
| git-history | reasoning model | `git log` / `git blame` of `CHANGED_FILES` | regressions, reverted fixes, and changes that contradict why the code was last touched |
| prior-PRs | fast model | past PRs touching these files + their review comments (`gh`) | recurring concerns reviewers raised before that apply again |

## Judge (batched, strongest model)

Collect every finding from every agent and pass them to **one** judge on the strongest available model in a single call. When this session was started as the conductor, it is the judge: score the findings here, with no judge sub-agent. For each finding it returns a confidence score 0-100 (rubric in `common.md`), and the `To confirm` line for a `critical` finding it scores 60 to 79; for guideline findings it confirms the cited rule actually says what the finding claims, and for issue findings that the quoted requirement says what the gap claims. The judge is independent of the finders — a finder never scores its own work.

## Assemble

1. Attach each judge score to its finding as a `- confidence: N` line, after the `To confirm` line when the judge returned one.
2. With an issue in hand, run the Check Findings Against the Issue section of `issue-review.md`.
3. For `## Files With No Findings`: from `CHANGED_FILES`, list files that received zero findings; exclude `*.json`, `*.yaml`, `*.lock`, `*.d.ts`, and pure type-declaration files.

## Guidelines

- Skip a conditional agent cleanly and note it, rather than running it on empty material.

## Error Handling

- `gh` unavailable or no GitHub remote: skip prior-PRs, note it, continue.
