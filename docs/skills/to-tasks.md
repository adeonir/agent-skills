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
| Registration | One sub-issue per task, with its blocking tasks |
| Review | User-approved tasks |

## Usage

```text
/to-tasks break this spec issue into tasks
```

## Output

One sub-issue of the spec issue per task, with the `task` label and its blocking tasks.

## Requirements

A connected tracker tool or authenticated CLI.
