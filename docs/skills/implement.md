# Implement

Implement a spec with each task in a fresh sub-agent integrated on one branch, or one task or request in the session or, with `--subagent`, in one sub-agent.

## What It Does

```mermaid
flowchart TD
    M{Mode} -->|spec| A[Read spec and relations]
    A --> B[Prepare integration branch]
    B --> C[Rebuild state from the checklist]
    C --> D[Investigate when tasks need it]
    D --> E[Dispatch ready tasks]
    E --> F[Integrate each finished task]
    F -->|Integration branch moved| H[Merge with a merger]
    H --> F
    F -->|Tasks unblocked| E
    F -->|Nothing ready| G[Report]
    M -->|task| I[Read the task or request]
    I --> J{--subagent?}
    J -->|no| K[Implement in the session]
    J -->|yes| L[One sub-agent implements on a chosen tier]
    K --> N[Report]
    L --> N
```

| Mode | Output |
|------|--------|
| Spec | One integration branch per spec, reused across runs; one fresh implementer per ready task in its own worktree; the integration branch fast-forwarded to each finished task, with a lighter merger bringing a task up to a moved integration branch; integration tracked in `.artifacts/implement/[issue-id]/checklist.md` with investigation notes beside it; a report of tasks with commits and verification, blockers, and tasks not started |
| Task | Commits on the chosen branch for one task of a spec, a standalone task, or a free-form request, implemented directly in the session by default or by one sub-agent with a chosen model tier with `--subagent`, with a task issue left in progress for its pull request to close, and a report of commits, verification, and blockers |

## Usage

```text
/implement spec implement every task of this spec issue
/implement task implement this task of the spec
/implement task implement this standalone task that has no spec
/implement task --subagent implement this task in a sub-agent
/implement task add a retry to the failed upload request
```

## Output

In `spec` mode: local commits on the integration branch `[issue-id]-[slug]`, one branch per task until it is integrated, each task set to in progress on dispatch and to done once it is integrated with every criterion ticked, the spec set to in progress with its first task, and the checklist and investigation notes in `.artifacts/implement/[issue-id]/`; the main checkout is never switched. In `task` mode: local commits on the chosen branch, with a task issue set to in progress. Nothing is pushed.

A task labelled only `human` is work only a person can do, so no mode implements it. In `spec` mode, the tasks that depend on it wait until it is done in the tracker, and the report lists it.

In a task labelled `agent` and `human`, the agent does everything except the criteria marked `human`. In `task` mode with one task, it asks you to do them at the end. In the other runs, the report lists them, the task stays in progress, and its worktree is kept for you. Once you tick them, the next `spec` run closes the task and removes the worktree. A task that needs the result of one of those criteria waits for it.

When a task finishes, the acceptance criteria that a test, a command, or an observation of the running app proves are ticked in its issue. In `spec` mode, once no task is ready or running, the decisions the blocked tasks need are asked in one message, and the tasks you answer for run again.

In the runs that use sub-agents, each task runs on a light, medium, or heavy model, chosen by how much the task leaves uncertain, with medium as the default. Sub-agents start at low reasoning effort, and the orchestrator raises it to medium or high when the work needs more reasoning. When a model, its provider, or a usage limit fails, a fresh sub-agent continues in the same worktree on another model. When an implementer's, a merger's, or a fixer's only blocker is a check that still fails after three attempts, it first gets one reasoning-effort step up in its own session when the host lets effort be set there, and then, if it still fails or is already at high effort or that step is unavailable, one model tier up in a fresh dispatch when the host lets a model be chosen. The report lists each model that ran, each replacement, and each escalation.

## Requirements

Git. For `spec` mode, a connected tracker tool or authenticated CLI with sub-issues and blocking links, git worktree support, sub-agents, and a spec whose testing decisions name a test boundary. For `task` mode with an issue, a connected tracker tool or authenticated CLI.

## Integration

Loads the `tdd` skill to build each task of a spec test-first, and the `commit` skill to commit.
