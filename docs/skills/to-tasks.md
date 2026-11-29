# To Tasks

Break a spec into tasks an agent can implement.

## What It Does

```mermaid
flowchart TD
    A[Read spec] --> B[Investigate code]
    B --> C[Draft tasks]
    C --> D[Review breakdown]
    D -->|Corrections| C
    D -->|Approved| E[Register tasks]
    C -->|Body correction| E
    E --> F[Review saved tasks]
    F -->|Corrections| C
```

| Phase | Output |
|-------|--------|
| Spec | Behavior, acceptance lines, decisions, and exclusions to break down, plus existing sub-issues or tasks |
| Investigation | Prefactor candidates, wide mechanical changes, and answered open questions, including the spec's open notes |
| Breakdown | Tasks cut as vertical slices that together cover the spec, each with its blocking tasks |
| Breakdown review | User-approved titles, one-line summaries, and blocking tasks |
| Registration | One sub-issue per task, or one entry per task in the spec file |
| Review | User-approved tasks |

## Usage

```text
/to-tasks break this spec issue into tasks
/to-tasks split docs/specs/001-export-csv.md into tasks
```

## Output

For a spec issue, one sub-issue per task with the `task` label and its blocking issues. For a spec file, a `## Tasks` section at the end of the file, with one entry per task: an ID such as `001-01`, a `Blocked by:` line, and the task body.

## Requirements

A connected tracker tool or authenticated CLI when the spec is an issue. None when the spec is a file.
