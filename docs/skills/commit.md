# Commit

Conventional commits, one per subject, with messages written from the staged diff.

## What It Does

```mermaid
flowchart LR
    A[Set the scope] --> B[Group files by subject]
    B --> C[Commit each group]
    C --> D[Report]
```

| Who asks | What is committed |
|----------|-------------------|
| You, with no files named | Every pending file |
| You, naming files or a subject | Only those files |
| You, with "only staged" | The index as it is, in one commit |
| Another skill | Only the files its work changed |

## Usage

```text
commit these changes
commit only staged files
commit src/login.ts
```

## Output

Local commits, and a report with the hash and message of each one. The report also names each file left out and any change that may break existing consumers. The skill never pushes.

## Requirements

Git.

## FAQ

**Q: Does it ask before splitting the changes?** A: No. It makes one commit per subject. A file with two subjects goes whole into one commit.

**Q: When does a commit get a body?** A: When the diff does not show the reason for the change and someone could undo or break it without knowing that reason.

**Q: Does it mark breaking changes?** A: No. It names what breaks in the report, so you can decide on the marker in the pull request title.
