---
name: implement
description: "Implements a spec issue end to end, building each task in a fresh sub-agent and integrating the results on one integration branch, implements several standalone tasks in parallel, each on its own branch and worktree, or implements one task of a spec, a standalone task, a plan, a described change, or the work agreed in the conversation directly on the current branch or a new one. Use when implementing a spec end to end, running its tasks in dependency order, implementing several independent tasks at once, implementing a single task, or implementing a plan, a described change, or the work agreed in the conversation. Not for writing or changing the spec, breaking a spec into tasks, reviewing a result, opening or merging a pull request, or pushing."
argument-hint: "[spec] [issue] | [task] [--subagent] [issue, file, link, or text] | [task] [issue] [issue]..."
---

# Implement

Implement a spec on an integration branch, several standalone tasks on their own branches, or one task or other agreed work on the current branch or a new one.

## Triggers

- **Implement a spec** — the whole spec should run (`/implement [spec] [issue]`, "implement every task of this spec") → [implement-spec.md](references/implement-spec.md) · each task in a fresh sub-agent, integrated on one branch
- **Implement several tasks** — more than one standalone task should run in parallel (`/implement [task] [issue] [issue]...`, "implement these tasks in parallel") → [implement-tasks.md](references/implement-tasks.md) · each task in a fresh sub-agent on its own branch and worktree, and the files the branches share
- **Implement one task or other agreed work** — a single task, a plan, a described change, or the work agreed in the conversation (`/implement [task] [--subagent] [issue, file, link, or text]`, "implement this task") → [implement-task.md](references/implement-task.md) · direct implementation in the session, or one sub-agent on a chosen tier with `--subagent`

The `spec` and `task` arguments are optional. When neither is given, follow the issue's label: `spec` implements the whole spec, and `task` implements that task. An issue with neither label runs as one task, several issues run as several tasks, and work that is not in an issue runs as one task.

A spec run ends with its report, and its procedure no longer applies. A later request in the same session works on the integration branch directly, with no worktree.
