# Code Review

Confidence-scored code review in quick and deep modes, for local changes, a branch, or a pull request, checked against its issue.

## What It Does

```mermaid
flowchart TD
    A[Get diff] --> N[Annotate lines L&lt;n&gt;]
    N --> S[Locate issue]
    S --> G{Mode}
    G -->|quick · default| Q1[Fast model: walkthrough]
    G -->|quick · default| Q2[Reasoning model: findings]
    G -->|quick · with issue| Q3[Reasoning model: issue]
    G -->|deep| D1[Reasoning model: bug-scan]
    G -->|deep| D2[Fast model: compliance]
    G -->|deep · with issue| D5[Reasoning model: issue]
    G -->|deep| D3[Reasoning model: git-history]
    G -->|deep| D4[Fast model: prior-PRs]
    Q1 --> R[Report: summary + findings + verdict]
    Q2 --> R
    Q3 --> R
    D1 --> J[Strongest model: judge]
    D2 --> J
    D5 --> J
    D3 --> J
    D4 --> J
    J --> R
    R --> F{Which fixes?}
    F -->|Needed, all, or by number| X[Apply, check, and commit each one]
```

| Phase | Output |
|-------|--------|
| Annotate | Diff with `[L<n>]` post-image markers (anti-hallucination allowlist) |
| Locate issue | Spec, task, bug, or other issue, from the request, the branch name, the commits, or the pull request; skipped when none |
| Quick (default) | Change walkthrough (fast model) + generalist findings (reasoning model) + issue gaps (reasoning model, with an issue), in parallel |
| Deep (on demand) | Fan-out by material (diff, guideline files, issue, git history, prior PRs) + an independent confidence judge |
| Report | Summary + numbered, severity-sorted findings with suggested fixes, and a `Ready` or `Changes needed` verdict; chat output, optional `CODE_REVIEW.md` |
| Apply fixes | Only the fixes you choose, each followed by its tests, lint, and build, and committed on its own when there were no uncommitted changes |

## Usage

```text
review my changes
review against main
review my changes against issue #42
review PR 42
deep review my changes
full review
apply the suggested fixes
re-review to check if the issues are fixed
review my changes with <model>
```

## Output

The report prints to the chat by default. On request it can be saved to `CODE_REVIEW.md`, and the skill then asks which fixes to apply: the needed ones, all, none, or by number. A critical finding that could not be confirmed is listed apart, under `To Confirm`, and does not count in the verdict.

A pull request is read in a temporary worktree, which is removed after the review. Nothing in it runs, and the skill never posts to the pull request. Fixes are offered only when its head commit is the one checked out.

## Requirements

- Git
- Python 3.9 or newer, standard library only — annotates the diff and validates, dedups, and sorts the findings
- The `commit` skill — to commit each fix
- GitHub MCP or `gh` CLI — to review a pull request
- GitHub MCP, `gh` CLI, or Linear MCP — optional, to read an issue the change references
- A host that can open a session on another model — only to review with a model you name
- `gh` CLI — optional, for the deep review's prior-PRs pass; it is skipped gracefully when `gh` or a GitHub remote is absent

## FAQ

**Q: Quick vs deep — when do I use which?** A: Quick is the default: two cheap agents (a walkthrough and a generalist findings pass) over the diff, plus an issue pass when an issue exists — fast, good for everyday changes. Deep fans out across different materials — the diff, your guideline files, the issue, git history, and prior PRs — with a separate judge, and costs more. Use it on risky or wide-reaching changes, or say "deep review".

**Q: What happens when I name a model?** A: The skill opens a new session on that model, and that session conducts the whole review, from choosing the mode and judging the findings to asking which fixes to apply. You follow it there; it does not report back to the session you started from. When the host cannot open a session on that model, the skill tells you and stops.

**Q: How does it keep cost down?** A: Model tiering. Quick runs the walkthrough on a fast model, and the findings and issue passes on a reasoning model. Deep runs the reasoning model for bug-scan, issue, and git-history, and the fast model for compliance and prior-PRs; the single batched judge runs on the strongest model, since it is the only gate to the report. The history and PR passes are skipped when there is nothing to read.

**Q: Will it change my code?** A: It suggests fixes as code blocks in the report. It only edits files when you choose which fixes to apply.

**Q: What guideline files does it read?** A: `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.editorconfig`, `.claude/rules/*.md`, and `.agents/rules/*.md` inside the repository root, taken from the base branch when it reviews a pull request. Personal global settings (e.g. `~/.claude/`) are excluded.

**Q: Does it read the glossary?** A: Yes, when the project has a `GLOSSARY.md`. It suggests the glossary's term when new code uses a rejected word. When the glossary lists contexts, it also points out code that changes another context's data directly or uses its terms untranslated.

**Q: Where does the issue come from?** A: An issue you name in the request, else the one in the branch name, the commit messages, or the pull request. A spec is checked in full; a task of a spec is checked against its own criteria, with the spec as context. Criteria marked `human` are left out, because a person checks them. With no issue, the check is skipped and the totals line shows `Issue: none`.

**Q: Why are some issues not reported?** A: Conservative confidence scoring (≥ 80) in both modes, plus a separate judge in deep. Code smells and simplification are reported as `suggestion` or `nit` when they come with a concrete rewrite; style preferences and hypotheticals are intentionally skipped.
