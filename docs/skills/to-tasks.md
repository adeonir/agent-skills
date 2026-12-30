# To Tasks

Break a plan, a spec, a described change, or the conversation into tasks an agent can implement.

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
| Source | Requirements, decisions, and exclusions from an issue, a file, a link, text, or the conversation, plus any existing sub-issues |
| Investigation | Prefactor candidates, wide mechanical changes, and open questions whose answers change the tasks |
| Breakdown | Tasks cut as vertical slices that together cover the requirements, each with its blocking tasks |
| Breakdown review | User-approved titles, one-line summaries, blocking tasks, and labels, plus the questions still unanswered and the open exclusions, which are the differences between the source and the code that the tasks leave out |
| Registration | One issue per task, with its blocking tasks |
| Return | Task links, the unanswered questions with the requirements they leave uncovered, and any open exclusions not yet approved |

## Usage

```text
/to-tasks break this spec issue into tasks
/to-tasks break the plan in docs/plan.md into tasks
/to-tasks break adding a retry to failed uploads into tasks
/to-tasks break what we discussed into tasks
```

## Output

One issue per task, with the `task` label and its blocking tasks. When the source is an issue, each task is its sub-issue. Two more labels say who does the work:

| Labels | Who does it |
|--------|-------------|
| `agent` | An agent does the whole task |
| `human` | Only a person can do it, such as issuing a credential |
| `agent` and `human` | An agent does most of it, and a person does the criteria marked `human`, such as judging whether a printed label is legible |

Each criterion is in one task, where it can be proved. When the proof needs an environment that neither the code nor the tasks deliver, a separate verification task prepares it and proves those criteria.

The delivery ends at the code committed on the branch, so no task or criterion depends on anything that happens after it.

## Requirements

A connected tracker tool or authenticated CLI.
