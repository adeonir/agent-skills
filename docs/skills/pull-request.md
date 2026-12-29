# Pull Request

Open a pull request with evidence and follow its CI, or merge one that is ready.

## What It Does

```mermaid
flowchart LR
    A[Commit related changes] --> B[Push]
    B --> C[Open the pull request]
    C --> D[Follow the CI]
    D -.->|when it is ready| E[Merge and clean up]
```

| Operation | Output |
|-----------|--------|
| Create | An open pull request, or an updated one, with a report right away and a second message when the CI ends |
| Merge | A merged pull request, with its branch and worktree deleted unless the branch is permanent |

Each operation runs on its own.

## Usage

```text
/pull-request create
/pull-request create develop
/pull-request merge 42
```

## Output

The body follows the repository's pull request template. Without one, it has a Summary, then Evidence, Merge risk, and `Closes #N` when each applies. It writes `Refs #N` instead while the issue or one of its sub-issues still has a person's work open, so the merge does not close it.

The repository's local git config stores the merge method under `tracker.merge-method`.

## Requirements

- Git
- GitHub MCP or `gh`
- `gh` with the `--attach` option, to attach images
- The `commit` skill, for pending changes and CI fixes

## FAQ

**Q: What happens to uncommitted changes?** A: The files that belong to the branch's work are committed and enter the pull request. The others stay pending and appear in the report. The skill asks only when it cannot tell.

**Q: Do I need to take screenshots?** A: No. For a visual change, the agent captures the screen and attaches the image. When it cannot run the app, the pull request goes without the image and the report says why.

**Q: What does it do when the CI fails?** A: It fixes a failure caused by the branch, with up to three attempts. It only reports a failure with another cause.

**Q: When does the title get a `!`?** A: When the issue, the spec, or the request says the change breaks compatibility, or when the diff shows what breaks and for whom. The report always says so.

**Q: Does the merge ask for confirmation?** A: No, when GitHub reports the pull request as ready. In any other state, it stops and reports the reason.
