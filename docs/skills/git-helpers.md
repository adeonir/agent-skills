# Git Helpers

Conventional commits, pull request creation, and pull request merging.

## What It Does

```mermaid
flowchart LR
    A[Commit] --> B[Create PR]
    B --> C[Merge PR]
```

| Operation | Output |
|-----------|--------|
| Commit | Conventional commit message based on the staged diff, subject-only unless one sentence earns a body |
| Create PR | Opened pull request with a Summary and its smallest useful visual, plus Merge risk and a closing reference when they apply, via GitHub MCP or `gh` CLI |
| Merge PR | Merged pull request via GitHub MCP or `gh` CLI, followed by cleanup with Git that deletes the merged branch locally and on the remote, unless the branch is permanent |

Each operation runs on its own; chain them when you need more than one.

## Usage

```text
commit these changes
commit only staged files
push and create PR
create pull request against main
merge PR
merge pull request
```

## Output

The repository instruction file carries one `## Merge method` section.

## Requirements

- Git
- Python 3 (maintains the `## Merge method` section)
- GitHub MCP or `gh` CLI (for PR operations)

## FAQ

**Q: Do I need to stage files before committing?** A: No. By default, the skill stages modified and untracked files by name. If you already staged something before asking, the skill flags it so nothing lands silently. Use "commit only staged files" if you prefer to stage manually and skip the auto-stage step.

**Q: How does the skill decide whether a commit is breaking?** A: It checks whether the diff makes an existing consumer incompatible with an established contract. If so, it explains the impact and asks whether to use a breaking marker or another classification. A changed format alone is not enough; ordinary commit types and scopes need no confirmation.

**Q: What base branch is used for pull requests?** A: The repo's default branch, with `main` as fallback. Name another base upfront to override it: "create PR against develop".

**Q: Are all PR body sections required?** A: Summary is always present. Merge risk appears only when the change cannot be rolled back cheaply, and `Closes #N` only when the tracker is GitHub.

**Q: Can I use this without `gh` CLI?** A: Yes. The skill uses GitHub MCP, and `gh` only when GitHub MCP is not available.

**Q: Does "merge pull request" run start to finish on its own?** A: Yes. It merges once the merge state is clean, with no confirmation, and deletes the merged branch unless it is permanent. It stops and asks only when the merge state is not clean.

**Q: Does the skill delete branches?** A: Yes, in the same cleanup pass, with no confirmation: switch to the base branch, pull the merge, then delete the merged branch locally and on the remote. Deleting happens only after the merge is confirmed as MERGED. A permanent branch is kept: the repository's default branch, or one the project's documented branch rules keep after a merge.
