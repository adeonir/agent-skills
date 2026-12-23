# Merge Pull Request

Merges a GitHub pull request and, unless its branch is permanent, deletes the branch locally and on the remote, with the worktree that holds it.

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

`{owner}/{repo}` comes from `git remote get-url origin`.

1. **Identify the pull request.** Load [message-sourcing.md](message-sourcing.md) · the trust boundary, where the words come from, and the diction bar. When the request gives one or more pull request numbers, call `GitHub:pull_request_read` with `method: "get"` for each and skip the branch lookup. Otherwise, look up the pull request of the current branch:

   ```bash
   git branch --show-current
   ```

   When it prints a branch, call `GitHub:list_pull_requests` with `head: "{owner}:{current-branch}"`, `state: "open"`, and `fields: ["number", "title", "base", "head"]`. When it prints nothing, skip the list: an empty branch in `head` returns pull requests from other branches.

   If there is no current branch or the list is empty (on the base branch, or no open pull request), ask the user for the pull request number and call `GitHub:pull_request_read` with `method: "get"`.

   Use `base.ref` as `{base}` and `head.ref` as `{branch}` for the rest of the workflow. Done when `{pr-number}`, `{base}`, and `{branch}` are named.

   When the request names more than one pull request, take the merge order from the request, or from the blocking links between their issues when the session already holds those issues. Ask the user for the order only when neither gives one. Run Steps 2 to 7 once per pull request, in that order.

2. **Resolve the merge method.**

   ```bash
   git config --local --get tracker.merge-method
   ```

   If a value is returned (`squash`, `merge`, or `rebase`), use it as `{method}` and proceed to Step 3.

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
   git config --local tracker.merge-method {method}
   ```

   Done when `{method}` is one of `squash`, `merge`, or `rebase` and is available from Git config.

3. **Sync and verify.**

   ```bash
   git fetch origin {base}
   ```

   Call `GitHub:pull_request_read` with `method: "get"` and read `mergeable_state`.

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

   Check whether `{branch}` is permanent: it is the repository's default branch, which the `ref:` line below names, or the project's documented branch rules keep it after a merge.

   ```bash
   git ls-remote --symref origin HEAD
   ```

   Keep a permanent `{branch}` locally and on the remote, with any worktree that holds it, and go to Step 7.

   Delete any other `{branch}` remotely and locally, and remove the worktree that holds it. Step 5 confirmed the pull request is merged, so its work is on `{base}`. Delete the remote branch first: skip when nothing is listed, and surface the error otherwise.

   ```bash
   git ls-remote --heads origin {branch}
   git push origin --delete {branch}
   ```

   Before the local delete, check whether a linked worktree holds `{branch}`:

   ```bash
   git worktree list --porcelain
   ```

   When an entry carries `branch refs/heads/{branch}`, keep its `worktree` path as `{worktree-path}`: `git branch -D` refuses while that worktree exists. Remove it:

   ```bash
   git worktree remove {worktree-path}
   ```

   If the remove fails because the worktree has uncommitted changes, keep `{branch}` locally, surface the reason, and go to Step 7. Never pass `--force`.

   Delete `{branch}` locally when it still exists. Use `-D`: after a squash or rebase merge the branch commits are not ancestors of `{base}`, and `git branch -d` refuses.

   ```bash
   git branch --list {branch}
   git branch -D {branch}
   ```

   Skip the delete when the first command prints nothing.

   Done when the local `{base}` matches `origin/{base}` and a permanent `{branch}` is kept, or any other `{branch}` no longer exists on the remote and either no longer exists locally or is kept because the worktree that holds it could not be removed.

7. **Report.** Confirm what ran, naming the branches deleted: "Pull request #{pr-number} merged into `{base}`; local branch `{branch}` deleted", adding "and the remote branch" only when it existed on the remote. When Step 6 stops before the deletes, confirm "Pull request #{pr-number} merged into `{base}`". When `{branch}` is permanent, add "branch `{branch}` kept:" and whether it is the default branch or the documented rule that keeps it. When the worktree was removed, add "worktree `{worktree-path}` removed". When a worktree kept the local branch, add "local branch `{branch}` kept: worktree `{worktree-path}` holds it" and the reason the worktree stayed. Done when the report states what ran.

## Rules

- Use the GitHub MCP server, and `gh` only when the server is unavailable. Never retry through `gh` a call that GitHub rejected: handle the rejection as the step says, and otherwise stop and surface the error. Use Git commands for local repository operations.
- Target the pull request by `{pr-number}` in every call and command, never by the current branch or `HEAD`: the current branch may be the base.
