---
name: wrap-up
description: "End-of-session persistence of the session's work to Obsidian as a session note per project and the daily note. Use when closing a work session and recording what it changed. Not for mid-session checkpoints, conversation handoffs, standalone project or meeting notes, or repository-wide project context."
compatibility: Requires python3, git, and Obsidian, reached through its CLI with the app open, or through the Obsidian MCP server.
disable-model-invocation: true
---

# Wrap Up Session

Document the end of a session in Obsidian: the session note per project and the daily note.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Resolve the project
- [ ] Step 2: Load the session's handoff blocks
- [ ] Step 3: Write the session note and the daily note. If a draft fails the check, rewrite it
- [ ] Step 4: Remove the session's handoff blocks
- [ ] Step 5: Collect past-month daily notes
- [ ] Step 6: Report
- [ ] Step 7: Archive past months, on the user's yes
```

Run the steps in one pass. The invocation authorizes Steps 1 to 4: never pause for confirmation between them, never preview the note content in chat, and report only at the end. Four exceptions wait for the user: the bootstrap questions in Step 1, the warning or question about a missing project folder in Step 3, the question whether to open Obsidian when the CLI finds the app closed, and the archive question in Step 6.

Resolve `<this-skill>` to the directory the `SKILL.md` was read from; if the host does not expose that directory, stop and report an environment problem. The registry is `~/.config/wrap-up/projects.yml`.

1. **Resolve the project.** Load [mapping.md](references/mapping.md) · the registry schema and the note paths an entry resolves to. Run `python3 <this-skill>/scripts/registry.py --registry ~/.config/wrap-up/projects.yml lookup`; it resolves the repo root to the main worktree, so a linked worktree finds the same entry. Exit `0` prints the entry as JSON (`root`, `name`, `obsidian_path`, `tags`). Exit `1` means the registry or the entry is missing, and the message lists every entry whose root no longer exists: load [bootstrap.md](references/bootstrap.md) · the entry and registry creation, and work it. Exit `2` means the registry cannot be parsed: report the script's message and stop; never edit the registry by hand. Done when the entry's `name`, `obsidian_path`, and `tags` are known.

2. **Load the handoff.** Load [handoff.md](references/handoff.md) · picking this session's blocks and the fields they carry, and work it over `.artifacts/HANDOFF.md`. Done when the fields of this session's blocks are in working context, or the handoff is known to be absent or unrelated.

3. **Write the notes.** Load [notes.md](references/notes.md) · the vault channels, the links, and the write rules for each note. When `obsidian.path` is `--`, skip the session note and write only the daily note. Compose each note in full in the form Output format states, then check the draft line by line against Rules; rewrite or cut every line that fails, and check again. With no meaningful session content, keep the session note brief and still update the daily note. Write the session note through the Session Note section of notes.md, then the daily note through its Daily Note section. Done when each configured write returned success or a failure to report.

4. **Remove the handoff blocks.** When every configured note write succeeded, run `python3 <this-skill>/scripts/drop_blocks.py .artifacts/HANDOFF.md "<heading>" ...` with the exact heading of each block Step 2 kept, without asking. The script leaves every other block unchanged and empties the file when no block remains. On exit `1` (a heading names no block) or `2` (the file cannot be read or written), report its message and leave the file as it is. When any configured write failed, leave the whole file for a retry. Done when this session's blocks are gone, or preserved for one of these reasons; when Step 2 kept no block, the step is skipped.

5. **Collect past months.** List `Daily/` through the vault channel in notes.md and collect the `YYYY-MM-DD.md` files at its root whose month is earlier than the current month. Done when the list is collected, or none exist.

6. **Report.** Print the report in the form Output format states. When Step 5 collected notes, end with one question: move them into `Daily/YYYY-MM/`? Done when the report is printed, with the question when it applies.

7. **Archive past months.** On yes, move each collected note into its `Daily/YYYY-MM/` folder with the Move command in notes.md, which needs the CLI; when the CLI is unavailable, report the paths and leave the notes at the root. If a move fails, report the path and continue with the rest. Report the count moved per folder. Done when each note is moved or reported; on no, or with nothing collected, the step is skipped.

## Output format

Each note opens with YAML frontmatter carrying `title`, `type`, and `tags`, then body sections written as `## <title>`, with no `# H1`: the frontmatter `title` is the heading. The tags are the note type, then the entry's base tags, then context tags derived from the content. A section with nothing to carry is left out.

The session note has the title `YYYY-MM-DD — <Description>`, the type `session`, and these sections in order:

1. **Summary:** always present; a two-to-three-sentence narrative of what happened, the key outcome, and why it matters, with inline wikilinks only to existing notes. The handoff's `**Context:**`, the completed work in `**Current state:**` (never the checks run and their results), and `**References:**` feed it.
2. **Decisions:** each decision with its rationale, and the rejected alternative when a real option was considered; the handoff's `**Decisions:**` feed it.
3. **Findings:** brief bullets, each a notable discovery about this codebase, its stack, or the project's tooling; the handoff's `**Findings:**` feed it.
4. **Problems:** brief bullets, each a problem in the project with its root cause and fix, or noted when unresolved; the handoff's `**Blockers:**` feed it when they apply.
5. **Next:** work the next session would plan around — a feature, a fix, a decision, or a blocker — each with its concrete entry point: a file, a function, a path, or a command. A small edit that one command or one sentence finishes stays out, even when it names a real file or issue. The handoff's `**Open threads:**`, the work still remaining in `**Current state:**`, a blocker flagged as blocking, and each `(unverified: ...)` line phrased as a check to run feed it.
6. **Relations:** `- follows [[<previous session>]]`, `- part_of [[<project name>]]`, and any other explicit connection between notes.

The daily note has the title `<Weekday, Month D, YYYY>`, the calendar day it covers, weekend included; the type `daily`; and these sections in order:

1. **Activities:** always present; one `### <Project Name>` subsection per project, with outcome bullets; the first bullet links the session note inline, as `[[YYYY-MM-DD — <Description>]]`.
2. **Open Items:** `- [ ] <item>` checkboxes, only for commitments with an owner, a deadline, or an active blocker; a mental follow-up belongs in the session note's `## Next`.
3. **Observations:** `- #<category> <observation>` bullets with a free-form category, such as `#pattern`, `#method`, `#cadence`, `#blocker`, or `#mood`: cross-cutting day-level facts and recurring practice, never a method tried once in a session.
4. **Relations:** `- contains [[<session note>]]` for today's session notes and other day-level references.

The report in Step 6 gives the session note path, when one was written, and the daily note path; what the notes record in one to three sentences, and what changed on an update; then every open item: handoff blocks left because they belong to other sessions, a failed write, an old Obsidian folder the user did not rename, older notes updated or left with a link to the previous project name, and the past-month daily notes grouped by target folder. With no open item, it says so. It never pastes either note.

## Rules

- The session note serves future-you continuing the work: it carries the technical detail, and it may reference PR `#N`, Issue `#N`, file paths, commands, and `file:line`.
- The daily note serves a stakeholder, or future-you scanning what moved: it carries outcomes at product or project level, in prose, and never restates the session's technical detail. It names only projects and features: never a PR or Issue number, a file path, or a shell command.
- Neither note carries a branch name, a commit hash, or a path under `.artifacts/`: each names a workspace artifact that can be deleted and leave the reference without a target. Name the work in prose instead (`Checkout Refactor`). The split holds for material folded in from a handoff too.
- Both notes carry the work, never the session that produced it. A fact that changed the project's code, configuration, or content stays, stated as the project fact it became. A borderline line passes three tests: it holds true for anyone reading the repository months later, it reads the same whether a person or an assistant did the work, and a reader tomorrow, in a week, or in a month would use it to understand or continue the project. A line that fails any test is cut.
- Keep out of both notes: the mechanics of the session (which steps ran, how work was split, what a subagent did); failures and retries of agents or tools, unless the cause is a defect in the project; the state of the working tree, where a pending item enters `## Next` or `## Open Items` only as project work that remains; quirks of the assistant's own tooling, unless the workaround now lives in the project; self-correction; and the exchange behind a decision ("as discussed", "the user confirmed"), whose rationale or rejected alternative is stated as a fact about the project.
- Write in the past tense, briefly: a human note, never a changelog or a list of steps taken. One project per session note.
