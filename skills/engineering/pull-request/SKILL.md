---
name: pull-request
description: "Opens a GitHub pull request from the current branch, or merges one that is ready. Use when pushing a branch for review, creating or updating a pull request, or merging one. Not for committing changes, reviewing code, resolving merge conflicts, or rewriting history."
argument-hint: "create [base] | merge [number]..."
compatibility: Requires git and the GitHub MCP server or gh. Attaching images requires gh, and so does reading a CI log when the server has no operation for it.
allowed-tools: Bash(git status:*) Bash(git diff:*) Bash(git log:*) Bash(git push:*) Bash(git switch:*) Bash(git fetch:*) Bash(git merge:*) Bash(git branch:*) Bash(git config:*) Bash(git remote:*) Bash(git ls-remote:*) Bash(git worktree list:*) Bash(git worktree remove:*) Bash(gh pr:*) Bash(gh run view:*) Read
---

# Pull Request

Open a pull request from a finished branch, and merge it when it is ready.

## Triggers

- **Create** — a branch is ready for review ("push this", "create PR"), or its open pull request needs an update → [create.md](references/create.md) · pending changes, title and body, evidence, and CI
- **Merge** — a pull request is ready to land ("merge PR") → [merge.md](references/merge.md) · merge method, state checks, and cleanup
