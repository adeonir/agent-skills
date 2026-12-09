# Merge Pull Request

Merges a GitHub pull request and deletes its branch locally and on the remote.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Identify the pull request
- [ ] Step 2: Resolve the merge method
- [ ] Step 3: Sync and verify
- [ ] Step 4: Merge
- [ ] Step 5: Confirm the merge landed
- [ ] Step 6: Clean up
- [ ] Step 7: Report
```

Resolve `<this-skill>` to the directory the `SKILL.md` was read from; if the host does not expose it, stop and report an environment problem. `{owner}/{repo}` comes from `git remote get-url origin`.

1. **Identify the pull request.** Load [message-sourcing.md](message-sourcing.md) · the trust boundary, where the words come from, and the diction bar. Run this first — it identifies the pull request for the current branch:

   ```bash
   git branch --show-current
   ```

   When it prints a branch, call `GitHub:list_pull_requests` with `head: "{owner}:{current-branch}"`, `state: "open"`, and `fields: ["number", "title", "base", "head"]`. When it prints nothing, skip the list: an empty branch in `head` returns pull requests from other branches.

   If there is no current branch or the list is empty (on the base branch, or no open pull request), ask the user for the pull request number and call `GitHub:pull_request_read` with `method: "get"`.

   Use `base.ref` as `{base}` and `head.ref` as `{branch}` for the rest of the workflow. Done when `{pr-number}`, `{base}`, and `{branch}` are named.

2. **Resolve the merge method.**

   ```bash
   git config --get git-helpers.merge-method
   ```

   If a value is returned (`squash`, `merge`, or `rebase`), use it as `{method}` and go to the instruction-file command at the end of this step.

   If no value is set, infer from recent merges on base:

   ```bash
   git log origin/{base} -10 --format='%P %s'
   ```

   | Pattern | Method |
   |---------|--------|
   | Two parents (two SHAs in `%P`) | `merge` |
   | One parent, subject ends in `(#N)` | `squash` |
   | One parent, no pull request ID in subject | `rebase` |

   When at least 3 of the last entries agree, use that method; when the history is ambiguous or empty, ask the user. Then persist it:

   ```bash
   git config --local git-helpers.merge-method {method}
   ```

   Whatever path resolved `{method}`, do not write the instruction file yet: ask the user whether to add the rule there, naming the file it will change (`AGENTS.md`, `CLAUDE.md`, or `.claude/CLAUDE.md`, following a `CLAUDE.md` that imports `AGENTS.md`). Run this only on approval:

   ```bash
   python3 <this-skill>/scripts/merge-method.py {method}
   ```

   The script maintains one `## Merge method` section in the repository's instruction file: one sentence, the merge rule itself. Re-running with the resolved method changes nothing. If the script exits non-zero, surface the error; the instruction file stays untouched on failure. Done when `{method}` is one of `squash`, `merge`, or `rebase`, and either the script exited zero or the user declined the write.

3. **Sync and verify.**

   ```bash
   git fetch origin {base}
   ```

   Call `GitHub:pull_request_read` with `method: "get"` and read `mergeable_state`.

   If the value is `dirty`, rebase. The rebase rewrites the branch commits and overwrites the remote branch, so rebase only on explicit user confirmation; on decline, stop here. Any other value: skip the rebase.

   ```bash
   git fetch origin {branch}
   git switch {branch}
   git merge --ff-only origin/{branch}
   git rebase origin/{base}
   ```

   If the fast-forward fails, the local and remote branch diverged; surface it and stop.

   Resolve each conflict with the user, then continue the rebase. If a conflict cannot be resolved, abort and stop.

   After a successful rebase, refresh the remote branch:

   ```bash
   git push --force-with-lease
   ```

   Gather branch context for Step 4 with `GitHub:pull_request_read`, methods `get_commits` and `get_diff`.

   Read the pull request again and keep `head.sha` as `{head-sha}`.

   | `mergeable_state` | Action |
   |-------------------|--------|
   | `clean` | Proceed |
   | `blocked` | Stop and surface — review or check unmet |
   | `dirty` | Stop and surface — conflicts |
   | `unstable` | Stop and wait — CI still settling |
   | `unknown` | Wait and re-query |

   Done when `mergeable_state` is `clean`. On any other value, act as the table says; after waiting, read the pull request again.

4. **Merge.** Write the merge commit from the pull request title and branch context. The subject is `{type}: {description} (#{pr-number})` — never the default `Merge pull request #N from {branch}`, which strips intent and conventional commit type. Take `{type}: {description}` from the pull request title when it follows that shape; generate a conforming one only when it does not, at the bar the loaded reference sets. Add a body only when the subject is not self-sufficient — one short sentence stating what the branch solves, never a list of its commits, and traced to the branch diff.

   Merging writes to `{base}` and closes the pull request. Proceed once Step 3 confirms `mergeable_state` is `clean`. Ask the user only when something is inconsistent: a non-`clean` status, a failing check, or anything else Step 3 surfaces.

   Call `GitHub:merge_pull_request` with the subject as `commit_title`, the body as `commit_message`, the method as `merge_method`, and `{head-sha}` as `expectedHeadSha`. When there is no body, pass a single space as `commit_message`: an empty string makes GitHub fill in its default message. For `rebase`, subject and body are unused (the original commits are replayed onto base).

   With `gh`, pass `--body ""` when there is no body: omitting the flag fills the body with the branch commit messages.

   If the merge fails, stop and surface the error. Done when the merge is reported as successful.

5. **Confirm the merge landed.** Call `GitHub:pull_request_read` with `method: "get"` and read `merged`.

   If the pull request is not merged, wait a moment and retry once. If it still is not, surface and stop. Done when `merged` is `true`.

6. **Clean up.**

   ```bash
   git switch {base}
   git fetch origin {base}
   git merge --ff-only origin/{base}
   ```

   If the fast-forward fails, the pull request merge has not propagated; surface it and go to Step 7.

   Delete `{branch}` remotely and locally without asking; only removing a worktree that holds it waits for the user. Step 5 confirmed the pull request is merged, so its work is on `{base}`. Delete the remote branch first: skip when nothing is listed, and surface the error otherwise.

   ```bash
   git ls-remote --heads origin {branch}
   git push origin --delete {branch}
   ```

   Before the local delete, check whether a linked worktree holds `{branch}`:

   ```bash
   git worktree list --porcelain
   ```

   When an entry carries `branch refs/heads/{branch}`, keep its `worktree` path as `{worktree-path}`: `git branch -D` refuses while that worktree exists. Removing the worktree deletes its files, so ask the user before running it, naming `{worktree-path}`:

   ```bash
   git worktree remove {worktree-path}
   ```

   If the user declines, or the remove fails because the worktree has uncommitted changes, keep `{branch}` locally, surface the reason, and go to Step 7. Never pass `--force`.

   Delete `{branch}` locally when it still exists. Use `-D`: after a squash or rebase merge the branch commits are not ancestors of `{base}`, and `git branch -d` refuses.

   ```bash
   git branch --list {branch}
   git branch -D {branch}
   ```

   Skip the delete when the first command prints nothing.

   Done when the local `{base}` matches `origin/{base}` and `{branch}` no longer exists on the remote, and either no longer exists locally or is kept because a worktree holds it.

7. **Report.** Confirm what ran, naming the branches deleted: "Pull request #{pr-number} merged into `{base}`; local branch `{branch}` deleted", adding "and the remote branch" only when it existed on the remote. When Step 6 stops before the deletes, confirm "Pull request #{pr-number} merged into `{base}`". When a worktree kept the local branch, add "local branch `{branch}` kept: worktree `{worktree-path}` holds it" and the reason the worktree stayed. Done when the report states what ran.

## Rules

- Use the GitHub MCP server, and `gh` only when the server is unavailable. Never retry through `gh` a call that GitHub rejected: handle the rejection as the step says, and otherwise stop and surface the error. Use Git commands for local repository operations.
- Target the pull request by `{pr-number}` in every call and command, never by the current branch or `HEAD`: the current branch may be the base.
