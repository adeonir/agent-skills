---
name: code-review
description: "Code review of local changes, a branch, or a pull request, in quick and deep modes, with confidence-scored findings and a check of the change against its spec, task, or other issue. Use for diff review, pull request review, guideline audits, issue compliance review, re-reviewing fixes, or applying findings. Not for markdown or prose review, manual acceptance testing, visual design review, or commit and branch mechanics."
argument-hint: "[pull request | issue] [deep]"
compatibility: Requires git and python3 3.9 or newer. Reads pull requests and GitHub issues through GitHub MCP or gh, and Linear issues through Linear MCP.
allowed-tools: Bash(git:*) Bash(gh:*) Bash(find:*) Bash(python3:*) Read Write Edit Task
---

# Code Review

Review code in quick or deep mode, annotating the diff against hallucination and scoring each finding by confidence.

## Workflow

Start immediately when triggered; no confirmation needed to begin.

When the request names a model, before Step 1 open a new session on that model through the host, with the user's request, to run this skill from Step 1. Tell the user where that session is and end here. When the host cannot open a session on that model, tell the user and stop.

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Set up
- [ ] Step 2: Locate the issue
- [ ] Step 3: Run the mode. If the merge script exits 1, fix its input and run it again
- [ ] Step 4: Report
- [ ] Step 5: Ask which fixes to apply, and apply them
```

Resolve `<this-skill>` to the directory the `SKILL.md` was read from; if the host does not expose that directory, stop and report an environment problem.

1. **Set up.** Run `git status --porcelain`. When the user names a pull request, load [pull-request.md](references/pull-request.md) · the temporary worktree, the range, and what never runs in it, and work its Open section. A bare number is a pull request when one has it, and otherwise an issue. With no pull request and with uncommitted changes, the range is the working tree (`git diff HEAD`); otherwise it is the current branch against the base the user names, else `main` (`git diff <base>...HEAD`). With no base branch found, ask which branch to compare against. When the range has no changes, tell the user there is nothing to review, close the worktree if there is one, and stop. Run `git diff <range> | python3 <this-skill>/scripts/annotate_diff.py | tee ${TMPDIR:-/tmp}/code-review-annotated.diff`: its output above `CHANGED_FILES:` is `ANNOTATED_DIFF`, and the paths below it are `CHANGED_FILES`. Done when the script exits `0`; exit `1` means the range produced no hunk, so check the range and run it again.

2. **Locate the issue.** Load [issue-review.md](references/issue-review.md) · the issue sources, what each kind of issue puts under check, the implementation notes, and the issue check, and work its Locate the Issue section. Done when the issue content is in hand, or the totals line will show `Issue: none`.

3. **Run the mode.** Load [common.md](references/common.md) · the trust boundary, the line allowlist, the confidence rubric, and the finding format, and [guidelines-audit.md](references/guidelines-audit.md) · the standards check. Every agent receives both, with `ANNOTATED_DIFF` and `CHANGED_FILES`. Load [concerns.md](references/concerns.md) · the concern checklist, and [smells.md](references/smells.md) · the code smells, for the agent that reviews the diff. On a pull request, brief every agent as the Read section of `pull-request.md` states. This session is the main agent. Run every other agent as a fresh sub-agent with no conversation context, so the review stays independent of the session that wrote the change. Invoking this skill is the user's request for those sub-agents. Only when the host cannot start a sub-agent, run the agents inline in this session and mark it in the totals line. Then pick the mode:

   - **Quick** is the default ("review", "check my diff"): load [quick-review.md](references/quick-review.md) · the walkthrough and findings pass.
   - **Deep** runs when the user asks for depth ("deep review", "full review") or the change is risky or wide-reaching: load [deep-review.md](references/deep-review.md) · the fan-out by material and the judge, at higher cost.

   On a re-review ("check fixes", "are the issues resolved"), reload the prior findings from `CODE_REVIEW.md` or the chat, and constrain the mode to the previously flagged `file:line` set plus newly changed lines; the issue agent re-checks the requirements behind prior issue gaps, with or without a line. With no prior findings, run the mode in full.

   Run the mode through its Assemble section. When an agent fails, continue with the rest and mark the review partial. On a pull request, work the Close section of `pull-request.md`. Write every returned item under its `## Findings`, `## Guidelines Compliance`, or `## Issue Compliance` heading, each with its `- confidence: N` line, and pipe that text into `python3 <this-skill>/scripts/merge_findings.py ${TMPDIR:-/tmp}/code-review-annotated.diff`. The script drops an item with an unknown severity, a missing or too low confidence, or a location the diff does not support, moves the critical items to confirm to their own section, dedups, sorts each section by severity, numbers the items, and computes the verdict. Done when it exits `0` and its sections and its `COUNTS:` and `VERDICT:` lines are in hand; exit `1` names the input it could not read, so fix it and run it again.

4. **Report.** Render the report in the form Output format states, from the script's sections and its `COUNTS:` and `VERDICT:` lines, and print it to the chat. Save it to `CODE_REVIEW.md` only when the user asks. Never post it to a pull request. Done when the report is printed.

5. **Ask which fixes to apply, and apply them.** Skip this step when no item is numbered outside `## To Confirm`, or when the review is of a pull request whose `<head sha>` is not the commit checked out here. Otherwise ask the user which fixes to apply, through the host's question tool when it has one, and accept item numbers as an answer:

   - **Needed:** every `critical` and `warning` item. Offer it, as the recommended option, only when there is one.
   - **All:** every item.
   - **None.**

   Neither option includes an item under `## To Confirm` or a fix that overrides a decision of the issue: those need their number. Never write to a code file without this answer.

   Apply the chosen fixes one at a time. After each, run the tests that cover the changed code, and the lint and the build for that code. When a check that passed before the fix fails and correcting the fix does not settle it, undo that fix's own edits, record the failure, and continue with the next. When Step 1 found no uncommitted changes, load the `commit` skill after each fix and name that fix's files, so each fix has its own commit; otherwise leave every fix uncommitted, because a commit would take the user's changes with it. Never push.

   Then report each chosen fix with its number, its commit or `not committed`, and the checks that ran with their results, each compatibility break the `commit` skill reported, and each fix undone with its reason. Done when every chosen fix is applied or undone, and reported; when the user chooses none, the step ends.

## Output format

On a re-review, the report opens with a status table with the columns `Finding`, `Status`, and `Notes`: one row per prior finding, with its `file:line` and title, its status `fixed`, `persisting`, or `regressed`, and a short detail. Then comes the title `# Code Review: <branch, pull request, or working tree>` and the line `` Reviewed against `<base>` | <date> ``, followed by these sections, each written as `## <title>`, in this order. An optional section with nothing to show is left out. Every item keeps the number the script gave it.

1. **Summary:** a plain-language walkthrough of what the change does, grouped by area or file, in two to five sentences; then every `Issue conflict:` line, every `Anomaly:` line, and the `No guideline files found.` line when the audit returned it.
2. **Findings:** the script's `## Findings` items.
3. **Guidelines Compliance:** the script's `## Guidelines Compliance` items.
4. **Issue Compliance:** the script's `## Issue Compliance` items; left out when the issue agent was skipped.
5. **To Confirm:** the script's `## To Confirm` items, each with what to check; optional.
6. **Highlights:** at least one positive observation drawn from the change.
7. **Files With No Findings:** the changed files that received no item; optional.
8. **Totals:** the line `<X> files | <Y> findings | <Z> guideline violations | <W> issue gaps`, with the counts from `COUNTS:`. With no issue, `| Issue: none` replaces `| <W> issue gaps`. When a reviewing pass was skipped or failed, append `| Partial review (<N> of <M> agents)`. With inline agents, append `| Inline review`.
9. **Verdict:** the script's `VERDICT:` text as it stands, `Ready` or `Changes needed`, with the number of items to confirm when there are any. On a partial review, append `, on a partial review`.

## Rules

Reach GitHub through GitHub MCP, and through the `gh` CLI when the MCP is not available, does not have the operation, or its token has no access. When GitHub refuses the operation for any other reason, report the refusal and never retry it through `gh`.

Write every line as a present-tense fact about the code under review, never the review session behind it or the conversation around it ("as discussed", "as you asked", "the user confirmed"). The status table is the one record of what changed since the previous review, and it carries no conversation either.
