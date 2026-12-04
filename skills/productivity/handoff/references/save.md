# Save

Consolidate current conversation state into `.artifacts/HANDOFF.md`, one block per topic.

## Workflow

1. **Read the existing handoff.** Read `.artifacts/HANDOFF.md` when present — it is created when absent and consolidated when present. Read it now, in this step: the file can change between turns, and another skill may have read or emptied it earlier in the session. A copy read before this step is stale, and writing from it restores blocks the user removed. Treat its claims as unverified until checked against the current conversation, workspace, and artifacts. Preserve relevant information, update changed information, and remove superseded or redundant content, topic by topic. Record any unresolved conflict under `Open threads` in its topic. Before composing, list in working context one disposition per prior bullet — `kept`, `updated`, `removed`, or `open thread` — and never write the list to the file. Done when the list covers every prior bullet, or the file is confirmed absent.

2. **Confirm new work.** If the conversation holds no work beyond what the existing handoff carries, write nothing, offer to load it instead, and stop. Done when the conversation holds work the handoff does not carry, or the offer is made.

3. **Compose.** Compose the complete handoff from the prior handoff and current working context, as Output format states. Put the conversation's work under the block of its topic: update that block, or add one when no existing block covers the subject. Remove a block with nothing left to carry. Leave a block the conversation did not touch as Step 1 dispositioned it. When an argument is present, it names the topic of the conversation's work: use an existing heading when one covers that subject, otherwise use the argument as the new heading, and tailor that block's `Context` and `Current state` to it. Done when every block holds `Context` and `Current state` and each optional section is present only when its condition holds.

4. **Capture the check results.** Add to the `Current state` of the block each check run, with its command and result. For a failing check or error, capture the command that reproduces it. Done when every check run in the conversation is recorded in its block, or none ran.

5. **Mark unverified claims.** End each load-bearing claim not checked against current evidence with `(unverified: [source])`. A bullet without the mark was verified at save. Keep unresolved beliefs under `Open threads` rather than presenting them as findings or decisions. Done when every load-bearing claim was checked or carries the mark.

6. **Write.** Write the handoff to `.artifacts/HANDOFF.md`. Done when the file is written.

7. **Report.** Report the path, the topic headings, which block this save updated or added, what the handoff holds in one to three sentences, and the open threads and blockers it carries. List on one line the prior bullets Step 1 marked `removed`. Never paste the handoff. Done when the report names the path, every topic, the block this save touched, every open thread and blocker, and every removed bullet.

## Output format

The handoff opens with the title `# Handoff`, then one `## <topic>` block per topic: a subject the next session can resume without the others, its heading naming the subject in a few words. Each block holds the sections below in this order, each written as `**<Section>:**` followed by a list of terse bullets. `Context` and `Current state` are always present; every other section is written only when its condition holds, and never reads "none" — an absent section is the empty answer.

1. **Context:** the user's goal, stated in the first bullet, the condition that marks it done, the constraints that bind the next session — access, tooling, or scope limits — and why the work is in its current direction.
2. **Current state:** the state the artifacts are in now, referenced by path, the work still open, and the checks run with their commands and results.
3. **Decisions:** added when an active decision, its rationale, or an alternative rejected for it lives in no artifact.
4. **Findings:** added when something was discovered worth carrying.
5. **Open threads:** added when a question that decides the topic's remaining work is still open. A decided matter belongs under `Decisions`, never here.
6. **Blockers:** added when something blocks progress.
7. **References:** added when a path, artifact, or URL orients the next session.

## Rules

- No content already carried by artifacts on disk, commits, pull requests, issues, or documentation; reference that content by path or URL instead.
- No list of edits the session made: state what the artifacts are now and where they are, because the edits are history the artifacts already carry.
- No git state: commit hashes, the branch, changed paths, or a commit, push, or merge still to do. The next session reads it from git.
- No matter outside the topic of its block. A side matter the next session can resume on its own gets its own block; any other stays out.
- No raw conversation history.
- No chat phrasing ("as discussed", "the user confirmed", "we agreed", "you chose"): state a rationale, decision, or constraint as a fact about the work, keeping all of its content.
- No secrets of any kind: replace API keys, tokens, passwords, personally identifiable information, and credentials embedded in URLs with `{redacted}`.

## Examples

A consolidated handoff with two topics, one optional section, and one unverified claim:

```markdown
# Handoff

## handoff skill audit

**Context:**
- Goal: the skill passes the audit checklist with no fail left; done when the decision items are settled and the validator shows no new warning
- Constraint: every edit follows the rules in `.agents/rules/`

**Current state:**
- `references/save.md` and `references/load.md` follow the audit checklist
- Validator not re-run since the edits

**Open threads:**
- Whether `load.md` keeps its last guideline (unverified: no with/without test run yet)

## auth race fix

**Context:**
- Goal: concurrent token refreshes send one request; done when the refresh test passes

**Current state:**
- Race reproduced with the refresh test; fix not started
```
