# Worktree Location

Where a new worktree goes.

`[worktree root]` is the absolute path of `~/.implement/worktrees/[repo]`. `[repo]`, in lowercase, is `[owner]-[name]` from `git remote get-url origin`, or the folder name of the first entry in `git worktree list --porcelain` when there is no remote.
