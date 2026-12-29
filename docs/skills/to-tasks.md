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
| Breakdown review | User-approved titles, one-line summaries, blocking tasks, and labels, plus the questions still unanswered |
| Registration | One issue per task, with its blocking tasks |
| Return | Task links, and the unanswered questions with the requirements they leave uncovered |

## Usage

```text
/to-tasks break this spec issue into tasks
/to-tasks break the plan in docs/plan.md into tasks
/to-tasks break what we discussed into tasks
```

## Output

One issue per task, with the `task` label and its blocking tasks. When the source is an issue, each task is its sub-issue. Two more labels say who does the work:

| Labels | Who does it |
|--------|-------------|
| `agent` | An agent does the whole task |
| `human` | Only a person can do it, such as issuing a credential |
| `agent` and `human` | An agent does most of it, and a person does the criteria marked `human`, such as typing an administrator password |

Each criterion is in one task, where it can be proved. When the proof needs an environment that no task delivers, such as two signed builds and a local update feed, a separate verification task prepares it and proves those criteria.

No task waits for a published release or a deployed environment. A requirement that needs one is named in the breakdown review.

## Requirements

A connected tracker tool or authenticated CLI.
