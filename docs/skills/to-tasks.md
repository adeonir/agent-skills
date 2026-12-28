# To Tasks

Break a plan, a spec, or the conversation into tasks an agent can implement.

## What It Does

```mermaid
flowchart TD
    A[Read source] --> B[Investigate code]
    B --> C[Draft tasks]
    C --> D[Review breakdown]
    D -->|Corrections| C
    D -->|Approved| E[Register tasks]
    E --> F[Return saved tasks]
    F -->|Corrections| C
    C -->|Correction to saved tasks| E
```

| Phase | Output |
|-------|--------|
| Source | Requirements, decisions, and exclusions from a plan, a spec, or the conversation, plus any existing sub-issues |
| Investigation | Prefactor candidates, wide mechanical changes, and open questions whose answers change the tasks |
| Breakdown | Tasks cut as vertical slices that together cover the requirements, each with its blocking tasks |
| Breakdown review | User-approved titles, one-line summaries, and blocking tasks, plus the questions still unanswered |
| Registration | One issue per task, with its blocking tasks |
| Return | Task links, and the unanswered questions with the requirements they leave uncovered |

## Usage

```text
/to-tasks break this spec issue into tasks
/to-tasks break the plan in docs/plan.md into tasks
/to-tasks break what we discussed into tasks
```

## Output

One issue per task, with the `task` label and its blocking tasks. Work only a person can do, such as issuing a credential, gets its own task, which also has the `human` label. When the source is an issue, each task is its sub-issue.

## Requirements

A connected tracker tool or authenticated CLI.
