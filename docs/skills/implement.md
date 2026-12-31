# Implement

Implement a spec with each task in a fresh sub-agent integrated on one branch, several standalone tasks in parallel on their own branches, or one task or other agreed work in the session or, with `--subagent`, in one sub-agent.

## What It Does

```mermaid
flowchart TD
    M{Mode} -->|spec| A[Read spec and relations]
    A --> B[Prepare integration branch]
    B --> C[Rebuild state from the checklist]
    C --> D[Investigate when tasks need it]
    D --> S[Ask for open design choices tasks share]
    S --> E[Dispatch ready tasks]
    E --> F[Integrate each finished task]
    F -->|Integration branch moved| H[Merge with a merger]
    H --> F
    F -->|Tasks unblocked| E
    F -->|Nothing ready| G[Report]
    M -->|several tasks| O[Read the tasks]
    O --> P[One sub-agent per task on its own branch]
    P --> Q[Report with overlaps]
    M -->|one task| I[Read the source]
    I --> J{--subagent?}
    J -->|no| K[Implement in the session]
    J -->|yes| L[One sub-agent implements on a chosen tier]
    K --> N[Report]
    L --> N
```

| Mode | Output |
|------|--------|
| Spec | One integration branch per spec, reused across runs; one fresh implementer per ready task in its own worktree; the integration branch fast-forwarded to each finished task, with a lighter merger bringing a task up to a moved integration branch; integration tracked in `.artifacts/implement/[issue-id]/checklist.md` with investigation notes beside it; a report of tasks with commits and verification, blockers, and tasks not started |
| Several tasks | One branch and worktree per standalone task, each implemented by a fresh sub-agent in parallel, and a report of commits, verification, blockers, and the files more than one branch changed |
| One task | Commits on the chosen branch for one task of a spec, a standalone task, or other agreed work, implemented directly in the session by default or by one sub-agent with a chosen model tier with `--subagent`, with a task issue left in progress for its pull request to close, and a report of commits, verification, and blockers |

## Usage

```text
/implement implement every task of this spec issue
/implement implement this task of the spec
/implement implement these standalone tasks in parallel
/implement --subagent implement this task in a sub-agent
/implement implement the plan in docs/plan.md
/implement add a retry to the failed upload request
/implement implement what we agreed
```

One task can come from an issue, a file, a link, text, or the conversation. A spec and several tasks come from issues.

The `spec` and `task` arguments are optional, as in `/implement spec 40`. Without them, the issue's label decides: `spec` implements the whole spec, and `task` implements that task. An issue with neither label runs as one task, several issues run as several tasks, and work that is not in an issue runs as one task.

## Output

In `spec` mode: local commits on the integration branch `[issue-id]-[slug]`, one branch per task until it is integrated, each task set to in progress on dispatch and to done once it is integrated with every criterion ticked, the spec set to in progress with its first task, and the checklist and investigation notes in `.artifacts/implement/[issue-id]/`; the main checkout is never switched. In `task` mode: local commits on the chosen branch, or on one branch per task when there are several, with each task issue set to in progress. Nothing is pushed.

A task labelled only `human` is work only a person can do, so no mode implements it. In `spec` mode, the tasks that depend on it wait until it is done in the tracker, and the report lists it.

In a task labelled `agent` and `human`, the agent does everything except the criteria marked `human`. In `task` mode with one task, it asks you to do them at the end. In the other runs, the report lists them, the task stays in progress, and its worktree is kept for you. Once you tick them, the next `spec` run closes the task and removes the worktree. A task that needs the result of one of those criteria waits for it.

When a task finishes, the acceptance criteria that a test, a command, or an observation of the running app proves are ticked in its issue. In `spec` mode, a design choice that is still open and that more than one task depends on is asked before the first dispatch. Once no task is ready or running, the decisions the blocked tasks need are asked in one message, and the tasks you answer for run again.

In the runs that use sub-agents, each task runs on a light, medium, or heavy model, the lightest that solves the task, chosen by how much the task leaves uncertain. The reasoning effort is chosen with it, by what the work calls for. When a sub-agent ends with an error and returns no report, the run shows you the error and stops, and you decide what to do. When an implementer's, a merger's, or a fixer's only blocker is a check that still fails after three attempts, it gets one reasoning-effort step up on the same model and in the same session. If the check still fails, or the sub-agent already ran at the highest effort its model offers, the work is blocked. The report lists each model that ran and each effort escalation.

## Requirements

Git. For `spec` mode, a connected tracker tool or authenticated CLI with sub-issues and blocking links, git worktree support, sub-agents, and a spec whose testing decisions name a test boundary. For `task` mode with an issue, a connected tracker tool or authenticated CLI.

## Integration

Loads the `tdd` skill when the change alters behavior a test can verify, and the `commit` skill to commit.
