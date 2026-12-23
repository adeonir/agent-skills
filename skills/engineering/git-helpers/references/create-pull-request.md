# Create Pull Request

Pushes the current branch and opens a pull request shaped to the project's conventions.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Resolve the base
- [ ] Step 2: Check the guards
- [ ] Step 3: Push
- [ ] Step 4: Read the branch
- [ ] Step 5: Write the title and body
- [ ] Step 6: Open the pull request
- [ ] Step 7: Report
```

`{branch}` is the current branch, and `{owner}/{repo}` comes from `git remote get-url origin`.

1. **Resolve the base.** Use the base the user named. Otherwise the repo default (fall back to `main`). Done when `{base}` is named.

2. **Check the guards.**

   ```bash
   git branch --show-current
   ```

   Call `GitHub:list_pull_requests` with `head: "{owner}:{branch}"`, `state: "open"`, and `fields: ["number", "html_url"]`.

   Stop when `{branch}` is `{base}`: a pull request needs a separate head branch. If the branch already has an open pull request, do not open a second one: keep its number as `{number}` for Step 6 to update. Done when `{branch}` differs from `{base}` and either has no open pull request or `{number}` is named.

3. **Push.**

   ```bash
   git push -u origin HEAD
   ```

   Done when the push succeeds and the remote has `{branch}`.

4. **Read the branch.** Load [message-sourcing.md](message-sourcing.md) · the trust boundary, where the words come from, and the diction bar.

   ```bash
   git log --oneline {base}..HEAD
   git diff --stat {base}...HEAD
   ```

   Pick the paths from the stat that the body will describe, and read their hunks with `git diff {base}...HEAD -- <path>`. Done when each claim the body will make has a hunk read in this step.

5. **Write the title and body.** Write them in the form Output format states, checked against Rules. Source the change from the branch diff and commit log against the base; use explicit user directives for a title override, an issue to close, or the stated reason for the change. Use the project's glossary terms when available; surface a conflict with the diff instead of silently inheriting a source claim. Read the tracker with `git config --local --get tracker.kind` for the closing reference. Done when each claim about the change maps to a hunk read in Step 4 and every optional part is either earned or left out.

6. **Open the pull request.** Call `GitHub:create_pull_request` with `head: "{branch}"` and the base, title, and body above, and keep the number it returns as `{number}`. When Step 2 named `{number}`, call `GitHub:update_pull_request` on it with the title and body instead. Pass a multiline body as a structured tool argument, or write it to a file and pass the path; never pass it through stdin, which saves an empty body when nothing reaches it. If the call fails because the remote lacks `{branch}`, return to Step 3. Read the pull request back and check its body. An empty body means the description did not arrive: set it with `GitHub:update_pull_request`, or `gh pr edit {number} --body-file <path>`, and read it back again. Done when the call returns the pull request URL and the read-back body is not empty.

7. **Report.** Report the pull request title and URL in chat — not the full body. Name the base in the report so a wrong base is visible right away. Done when the report carries the title, the URL, and the base.

## Output format

The title is a conventional type and a human-readable description of the change, without location or implementation detail: the primary commit's subject when the branch is one commit, otherwise a subject covering the branch. The body holds these parts in order, the first two written as `## <title>` sections. Summary is always present; any other part with nothing to carry is left out.

1. **Summary:** what the branch does or fixes, in one to three short sentences, with the smallest visual that makes the key point clear: a shaped diff for a change within an existing structure, Mermaid for interactions or relationships, and a shallow file tree when ownership is what the reviewer needs. Show a whole block when most of it is new, omitted context would hide ownership or order, or the reviewer needs a copyable target. Usually use one visual; place each next to the short text it supports and retain only the calls, files, props, states, and boundaries needed to explain the change.
2. **Merge risk:** only when the change cannot be rolled back cheaply — a migration, deleted data, a changed public contract, or another effect a code revert does not undo. Name what cannot be undone and what it affects, grounded in the diff; mark uncertainty rather than inventing safety claims.
3. **Closing reference:** one `Closes #N` line per issue, only when `tracker.kind` is `github`; when closing a parent, omit its sub-issues. When it is `linear`, the merge already completes the issue through the id in the branch name, so write none; when it is unset, write none either.

## Rules

- Use the GitHub MCP server, and `gh` only when the server is unavailable. Never retry through `gh` a call that GitHub rejected: handle the rejection as the step says, and otherwise stop and surface the error. Use Git commands for local repository operations.
- Push before opening the pull request: the API resolves the head ref on the remote, so a branch that exists only locally cannot be a pull request head.
- The body carries no future tasks, release plans, roadmap references, test or check results, or attribution lines.
- Keep implementation detail out of outcome prose; include identifiers and paths only where the visual needs them.
