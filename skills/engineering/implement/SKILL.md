---
name: implement
description: "Implements a spec issue end to end, building each task in a fresh sub-agent and integrating the results on one integration branch, implements several standalone tasks in parallel, each on its own branch and worktree, or implements one task of a spec, a standalone task, or a free-form request directly on the current branch or a new one. Use when implementing a spec end to end, running its tasks in dependency order, implementing several independent tasks at once, implementing a single task, or implementing a described change. Not for writing or changing the spec, breaking a spec into tasks, reviewing a result, opening or merging a pull request, or pushing."
argument-hint: "spec [issue] | task [--subagent] [issue or request] | task [issue] [issue]..."
---

# Implement

Implement a spec on an integration branch, several standalone tasks on their own branches, or one task or request on the current branch or a new one.

## Triggers

- **Implement a spec** — the whole spec should run (`/implement spec [issue]`, "implement every task of this spec") → [implement-spec.md](references/implement-spec.md) · each task in a fresh sub-agent, integrated on one branch
- **Implement several tasks** — more than one standalone task should run in parallel (`/implement task [issue] [issue]...`, "implement these tasks in parallel") → [implement-tasks.md](references/implement-tasks.md) · each task in a fresh sub-agent on its own branch and worktree, and the files the branches share
- **Implement one task or request** — a single task or a described change (`/implement task [--subagent] [issue or request]`, "implement this task") → [implement-task.md](references/implement-task.md) · direct implementation in the session, or one sub-agent on a chosen tier with `--subagent`

If the mode is missing or is neither `spec` nor `task`, ask for it.

A spec run ends with its report, and its procedure no longer applies. A later request in the same session works on the integration branch directly, with no worktree.
