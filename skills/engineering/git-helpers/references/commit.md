# Commit

Creates a conventional commit, shaped to the project's conventions, from the staged changes.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Stage
- [ ] Step 2: Read the staged diff
- [ ] Step 3: Check one type
- [ ] Step 4: Write the subject
- [ ] Step 5: Decide the body
- [ ] Step 6: Match the project's form
- [ ] Step 7: Commit
- [ ] Step 8: Report
```

1. **Stage.** Load [message-sourcing.md](message-sourcing.md) · the trust boundary, where the words come from, and the diction bar. Read `git status --short` to plan staging and `git log --oneline -10 --no-merges` for Step 6, in the same turn. When the request names files or a scope, stage those files by name. When it names no scope and no files, stage every pending file by name. If a file you mean to stage is ignored, stop and surface it, staging only on explicit user confirmation. If files are already staged, flag them before adding more; `git add .` is only for an explicit "stage everything". When the user says "only staged", commit the existing index as-is. Done when every file the request covers is staged.

2. **Read the staged diff.** Read `git diff --cached` in one call. If the output arrives truncated or compacted, rerun it once with truncation disabled; never page through it in slices. Done when the whole staged diff has been read.

3. **Check one type.** Run the mixed-type check on the staged diff before writing — not optional: if the diff mixes unrelated change types (a feature plus an unrelated fix), flag it and ask whether to split. On accept, unstage the unrelated files, commit this change first, then return to Step 1 for the rest; on decline, pick the primary type.

   Split only when the types fall on file boundaries. When one file carries both, the split is no longer available: never stage selected hunks to manufacture it, because every commit built that way asserts a file state that never existed on disk and was never read. Say the commit mixes types, pick the primary one, and commit it whole.

   Done when the staged diff carries one type.

4. **Write the subject.** Write it in the form Output format states, at the bar the loaded reference sets:

   1. **Imperative mood:** write the subject as a command — "add", "fix", "move", never "added" or "fixes".
   2. **Human readable:** write the subject so a teammate understands it without opening the diff:
      - `refactor: make db and auth per-request for d1 binding`
      - `refactor: swap client and adapter for d1 pattern`
   3. **The subject carries the whole *what*:** it names the user-observable effect and is the only place the *what* lives. Keep out *where* and *how* as the loaded reference sets out. This holds even when a single file is the whole change: name what the edit does (`docs: document the install steps`), not the file it lands in. When the diff holds several related changes, name their shared effect at topic altitude; the subject never lists each change, and a change left unnamed is not a gap. The first names the shared effect; the second lists the changes:
      - `feat(implement): harden resume and integration checks`
      - `feat(implement): find branches by ID and tie verification to the task tip`
   4. **Follow project conventions:** documented rules (AGENTS.md / CLAUDE.md) win over everything here. Otherwise match the log, as Step 6 sets out. The user can override (e.g. "add scope `auth`", "drop the scope").
   5. **Breaking changes:** use a breaking marker only when the diff makes an existing consumer incompatible with an established, observable contract. Identify the affected consumer and the concrete incompatibility. A changed internal artifact format or documentation example alone does not establish a breaking change; check whether existing consumers still work with the new form.

      If the evidence supports a breaking classification, state the affected contract and proposed marker, then ask whether to proceed with that classification or use another one. Wait for the user's answer before committing. If the diff does not show a concrete incompatibility, do not propose a breaking marker or interrupt the commit. Do not ask about ordinary type or scope choices. Skip confirmation when the user explicitly specifies the breaking marker.

   Done when the subject passes the five rules.

5. **Decide the body.** Default to no body. The subject carries the *what*, and most commits stop there. Commit the subject alone unless a sentence passes both tests below.

   The order. Write the subject. Run both tests against the staged diff. Write the sentence only once both pass. Never draft a sentence and then judge whether it stays: a body written first and justified second always finds its justification.

   **Test 1 — does the diff already answer it?** Read the staged diff alone and ask what problem it solves. If the changed lines answer, there is no body. A body is for the goal the diff cannot show: a problem in code the diff does not touch, or a constraint that forces this solution over the obvious one. "The previous behavior was wrong" never qualifies on its own: every commit has a previous behavior, and the diff shows what replaced it.

   **Test 2 — substitution.** Take the candidate sentence, put another commit of the same type in front of it, and read it again. A sentence that stays true does not describe this commit, and it goes. `The request crashed instead of returning an error` stays true for most fixes — cut it. `A deploy that rewrote the config while the process ran served two different configs in the same second` is true of one commit only — keep it.

   What survives both tests is one of two facts:

   - **A problem in the surrounding code that the changed lines do not show.** Drop it when the changed lines already show the problem.
   - **A constraint that binds the solution** — a compatibility requirement, a limitation worked around, a tradeoff forced on you.

   One sentence. Write the fact and stop. Never pair the two as the problem and then why this solution: that arc retells the session behind the change, which is the leak the body exists to keep out. Never bullets either: a list opens empty slots that ask to be filled, and filling them turns the message into a transcript of the diff. A commit doing so many separable things that you want to enumerate them is a commit to split.

   The rationale is not a finding. The reader already holds the change, so the reasoning that led to it — the discarded alternative, the design justification, why this solution beat the other one — retells the conversation instead of arming them. Neither are the files touched, the mechanics, the values, versions, or counts.

   When the user asks to reevaluate or fix a bloated body, do not silently delete it. Cut it to what the tests support first. Drop the body entirely when nothing survives them, and tell the user that is what you did and why.

   Done when the commit is subject-only or carries one sentence that passed both tests.

6. **Match the project's form.** With the message drafted, take the log read at Step 1 and adjust the draft to the form the log establishes: scope usage (`type(scope):` vs `type:`) and which scopes exist, subject casing, the type vocabulary in use, the language the messages are written in, and any trailing reference the merge style appends (`(#42)`). Never add or strip a form element against it. The log sets form only. It never sets what the subject says. Done when the draft matches the log's form.

7. **Commit.** Run the commit. If a hook fails, fix the cause, return to Step 1, and make a new commit. Confirm the commit landed — if the files still show as pending, stop and tell the user. Done when `git status --short` no longer lists the staged files.

8. **Report.** Report the subject and body in chat, not the diff. Never comment on changes the subject does not name. Done when the report carries the subject and body.

## Output format

The message opens with the subject line and, for most commits, ends there. Its parts, in order:

1. **Subject:** `type: subject` or `type(scope): subject`, lower case unless the log sets otherwise, with `type!:` or a `BREAKING CHANGE:` footer, per project style, only for a breaking change Step 4 confirmed.
2. **Body:** optional, only when Step 5 admits it; one sentence of prose after a blank line.

## Rules

- Stage by name the files the request covers — never a blind `git add -A`, never a file containing secrets, never `git add -f` an ignored path: ignored files (build output, local scratch, secrets) are excluded on purpose.
- Never run `git diff` before staging is complete: unstaged changes and the chat pollute the message with content that will not land.
- Never use `--no-verify`, `--no-gpg-sign`, or any bypass flag: the project's hooks (lint, tests, secret scans) are the gate. Never use `--amend` without explicit confirmation; a failed commit did not land, so after a hook failure a new commit is the only forward path.
- Never add a `Co-Authored-By` line or any other attribution.
- Never mention upcoming work.
