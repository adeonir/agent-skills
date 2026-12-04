# Review Lens

Confidence-scored code review in quick and deep modes, checked against the spec.

## What It Does

```mermaid
flowchart TD
    A[Get diff] --> N[Annotate lines L&lt;n&gt;]
    N --> S[Locate spec]
    S --> G{Mode}
    G -->|quick · default| Q1[Fast model: walkthrough]
    G -->|quick · default| Q2[Reasoning model: findings]
    G -->|quick · with spec| Q3[Reasoning model: spec]
    G -->|deep| D1[Reasoning model: bug-scan]
    G -->|deep| D2[Fast model: compliance]
    G -->|deep · with spec| D5[Reasoning model: spec]
    G -->|deep| D3[Reasoning model: git-history]
    G -->|deep| D4[Fast model: prior-PRs]
    Q1 --> R[Report: summary + findings + fixes]
    Q2 --> R
    Q3 --> R
    D1 --> J[Strongest model: judge]
    D2 --> J
    D5 --> J
    D3 --> J
    D4 --> J
    J --> R
    R --> F{User confirms fixes?}
    F -->|Yes| X[Apply confirmed fixes]
```

| Phase | Output |
|-------|--------|
| Annotate | Diff with `[L<n>]` post-image markers (anti-hallucination allowlist) |
| Locate spec | Spec from the request or the issue referenced in commits or branch; skipped when none |
| Quick (default) | Change walkthrough (fast model) + generalist findings (reasoning model) + spec gaps (reasoning model, with a spec), in parallel |
| Deep (on demand) | Fan-out by material (diff, guideline files, spec, git history, prior PRs) + an independent confidence judge |
| Report | Summary + severity-sorted findings with suggested fixes; chat output, optional `CODE_REVIEW.md` |
| Apply fixes | Only the fixes you confirm, applied to the working tree |

## Usage

```text
review my changes
review against main
review my changes against issue #42
deep review my changes
full review
apply the suggested fixes
re-review to check if the issues are fixed
```

## Output

The report prints to the chat by default. On request it can be saved to `CODE_REVIEW.md`, and the suggested fixes can be applied to the working tree (opt-in, with confirmation). The review runs before a pull request exists, so it never posts to a PR.

## Requirements

- Git
- Python 3.9 or newer, standard library only — annotates the diff and validates, dedups, and sorts the findings
- GitHub MCP, `gh` CLI, or Linear MCP — optional, to read a spec issue the change references
- `gh` CLI — optional, for the deep review's prior-PRs pass; it is skipped gracefully when `gh` or a GitHub remote is absent

## FAQ

**Q: Quick vs deep — when do I use which?** A: Quick is the default: two cheap agents (a walkthrough and a generalist findings pass) over the diff, plus a spec pass when a spec exists — fast, good for everyday changes. Deep fans out across different materials — the diff, your guideline files, the spec, git history, and prior PRs — with a separate judge, and costs more. Use it on risky or wide-reaching changes, or say "deep review".

**Q: How does it keep cost down?** A: Model tiering. Quick runs the walkthrough on a fast model, and the findings and spec passes on a reasoning model. Deep runs the reasoning model for bug-scan, spec, and git-history, and the fast model for compliance and prior-PRs; the single batched judge runs on the strongest model, since it is the only gate to the report. The history and PR passes are skipped when there is nothing to read.

**Q: Will it change my code?** A: It suggests fixes as code blocks in the report. It only edits the working tree if you explicitly confirm.

**Q: What guideline files does it read?** A: `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.editorconfig`, `.claude/rules/*.md`, and `.agents/rules/*.md` inside the repository root. Personal global settings (e.g. `~/.claude/`) are excluded.

**Q: Where does the spec come from?** A: An issue you name in the request, else an issue referenced in the commit messages or branch name. With no spec, the spec check is skipped and the totals line shows `Spec: none`.

**Q: Why are some issues not reported?** A: Conservative confidence scoring (≥ 80) in both modes, plus a separate judge in deep. Refactoring and simplification are reported as `suggestion` or `nit` when they come with a concrete rewrite; style preferences and hypotheticals are intentionally skipped.
