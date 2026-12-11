---
name: review-lens
description: "Code review in quick and deep modes, with confidence-scored findings and a check of the change against its spec or issue. Use for diff review, guideline audits, spec compliance review, re-reviewing fixes, or applying findings before a pull request. Not for markdown or prose review, manual acceptance testing, visual design review, or commit and branch mechanics."
compatibility: Requires git and python3 3.9 or newer. Reads a referenced spec issue through GitHub MCP, gh, or Linear MCP; gh also serves the deep review's prior-PRs pass.
allowed-tools: Bash(git:*) Bash(gh:*) Bash(find:*) Bash(python3:*) Read Write Edit Task
---

# Review Lens

Review code in quick or deep mode, annotating the diff against hallucination and scoring each finding by confidence.

## Workflow

Start immediately when triggered; no confirmation needed to begin.

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Set up
- [ ] Step 2: Locate the spec
- [ ] Step 3: Run the mode. If the merge script exits 1, fix its input and run it again
- [ ] Step 4: Report
- [ ] Step 5: Apply the confirmed fixes
```

Resolve `<this-skill>` to the directory the `SKILL.md` was read from; if the host does not expose that directory, stop and report an environment problem.

1. **Set up.** Run `git status --porcelain`. With uncommitted changes, the range is the working tree (`git diff HEAD`); otherwise it is the current branch against the base the user names, else `main` (`git diff <base>...HEAD`). With no base branch found, ask which branch to compare against. When the range has no changes, tell the user there is nothing to review and stop. Run `git diff <range> | python3 <this-skill>/scripts/annotate_diff.py | tee ${TMPDIR:-/tmp}/review-lens-annotated.diff`: its output above `CHANGED_FILES:` is `ANNOTATED_DIFF`, and the paths below it are `CHANGED_FILES`. Done when the script exits `0`; exit `1` means the range produced no hunk, so check the range and run it again.

2. **Locate the spec.** Load [spec-review.md](references/spec-review.md) · the spec sources, the implementation notes, and the spec check, and work its Locate the Spec section. Done when the spec content is in hand, or the totals line will show `Spec: none`.

3. **Run the mode.** Load [common.md](references/common.md) · the trust boundary, the line allowlist, the confidence rubric, and the finding format, and [guidelines-audit.md](references/guidelines-audit.md) · the standards check. Every agent receives both, with `ANNOTATED_DIFF` and `CHANGED_FILES`. Run every agent as a fresh sub-agent with no conversation context, so the review stays independent of the session that wrote the change. Invoking this skill is the user's request for those sub-agents. Only when the host cannot start a sub-agent, run the agents inline in this session and mark it in the totals line. Then pick the mode:

   - **Quick** is the default ("review", "check my diff"): load [quick-review.md](references/quick-review.md) · the walkthrough and findings pass.
   - **Deep** runs when the user asks for depth ("deep review", "full review") or the change is risky or wide-reaching: load [deep-review.md](references/deep-review.md) · the fan-out by material and the judge, at higher cost.

   On a re-review ("check fixes", "are the issues resolved"), reload the prior findings from `CODE_REVIEW.md` or the chat, and constrain the mode to the previously flagged `file:line` set plus newly changed lines; the spec agent re-checks the requirements behind prior spec gaps, with or without a line. With no prior findings, run the mode in full.

   Run the mode through its Assemble section. When an agent fails, continue with the rest and mark the review partial. Write every returned item under its `## Findings`, `## Guidelines Compliance`, or `## Spec Compliance` heading, each with its `- confidence: N` line, and pipe that text into `python3 <this-skill>/scripts/merge_findings.py ${TMPDIR:-/tmp}/review-lens-annotated.diff`. The script drops an item with an unknown severity, a missing or sub-80 confidence, or a line with no `[L<n>]` marker, dedups, and sorts each section by severity. Done when it exits `0` and its sections and `COUNTS:` line are in hand; exit `1` names the input it could not read, so fix it and run it again.

4. **Report.** Render the report in the form Output format states, from the script's sections and its `COUNTS:` line, and print it to the chat. Save it to `CODE_REVIEW.md` only when the user asks. Never post it to a pull request. Then offer to apply the suggested fixes. Done when the report is printed and the offer is made.

5. **Apply the confirmed fixes.** Apply only the fixes the user explicitly confirms after the offer; never write to a code file without that confirmation. Then report what changed. Done when every confirmed fix is applied and reported; when the user declines, the step is skipped.

## Output format

On a re-review, the report opens with a status table with the columns `Finding`, `Status`, and `Notes`: one row per prior finding, with its `file:line` and title, its status `fixed`, `persisting`, or `regressed`, and a short detail. Then comes the title `# Code Review: <branch or working tree>` and the line `` Reviewed against `<base>` | <date> ``, followed by these sections, each written as `## <title>`, in this order. An optional section with nothing to show is left out.

1. **Summary:** a plain-language walkthrough of what the change does, grouped by area or file, in two to five sentences; then every `Spec conflict:` line, every skipped binary file, every `Anomaly:` line, and the `No guideline files found.` line when the audit returned it.
2. **Findings:** the script's `## Findings` items.
3. **Guidelines Compliance:** the script's `## Guidelines Compliance` items.
4. **Spec Compliance:** the script's `## Spec Compliance` items; left out when the spec agent was skipped.
5. **Highlights:** at least one positive observation drawn from the change.
6. **Files With No Findings:** the changed files that received no item; optional.
7. **Totals:** the line `<X> files | <Y> findings | <Z> guideline violations | <W> spec gaps`, with the counts from `COUNTS:`. With no spec, `| Spec: none` replaces `| <W> spec gaps`. When a reviewing pass was skipped or failed, append `| Partial review (<N> of <M> agents)`. With inline agents, append `| Inline review`.

## Rules

Write every line as a present-tense fact about the code under review, never the review session behind it or the conversation around it ("as discussed", "as you asked", "the user confirmed"). The status table is the one record of what changed since the previous review, and it carries no conversation either.
