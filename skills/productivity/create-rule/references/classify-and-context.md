# Classify and Context

The gates a candidate rule passes before it is rendered: the classifier, the context check, and the destination decision.

## Contents

- Classifier: decision table, refusal
- Context check: resolving a memory file, checks in order
- Destination decision: home, form, level, scope, glob shape

## Classifier

The input must be **declarative**: a standing constraint the agent follows, or a standing fact about the project it works from. Anything else belongs elsewhere.

### Decision table

| Pattern in the input | Verdict |
|----------------------|---------|
| Numbered steps, "first X then Y", explicit ordering, conditional branches | Procedural → recommend authoring a skill |
| Lifecycle trigger ("before commit", "on save", "after edit", "pre-push") | Hook territory → recommend a hook |
| Time-bound task ("today", "for this PR", "this one time") | One-off → suggest doing the work directly |
| Declarative convention ("always use X", "never Y", "X must Z", "prefer A over B") | Rule → proceed |
| Project fact ("generated types live in X", "Y runs only with Z set") | Fact → proceed |

When the input is ambiguous, ask one targeted question:

> "Is this a standing convention or a one-off task?"

### Refusal

When the classifier rejects, state the verdict and where the input belongs, then stop:

> "This reads as a multi-step workflow. Rules describe standing constraints, not procedures; this belongs in a skill."

Write no partial rule file, and never start the skill or hook work yourself; the user decides and asks for it.

## Context check

Rules live at two levels in two homes, and a rule in any of the four directories may already cover the input. Check against all four, whichever directory the new rule targets.

| Level | Agents home | Claude home | Reaches |
|-------|-------------|-------------|---------|
| user | `~/.agents/rules/` | `~/.claude/rules/` | every project on the machine |
| project | `.agents/rules/` | `.claude/rules/` | this repository |

Project rules load after user rules and take priority. Claude Code loads only the Claude home; it reaches the Agents home through a linked file or directory, or through an import in a memory file.

### Resolving a memory file

A `CLAUDE.md` at either level may hold its content behind `@path` imports: a one-line `CLAUDE.md` importing `AGENTS.md` carries every line of that file. Resolve imports before reading: run `python3 <this-skill>/scripts/resolve_memory.py <memory-file>`, which follows each `@path` up to four hops, skips any `@path` inside a code span or fenced block, and maps each section to the file that holds it.

### Checks in order

1. **Stack mismatch.** Project level only. Read `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, or the equivalent to identify the stack; when the rule names a stack the project does not use, flag it and ask whether to proceed. Skip at user level, because a rule spanning every project is not bound to the current one's stack.
2. **Duplicate topic.** Match the intended topic against the rules index. Topic identity is the path relative to the rules directory, so `frontend/testing.md` and `backend/testing.md` are distinct topics. When a file matches, read it: already covered → tell the user and drop the candidate; adjacent topic → propose appending an H2 section instead of a new file.
3. **Contradiction.** Read the memory files at both levels with imports resolved (`AGENTS.md`, `CLAUDE.md`, and `.claude/CLAUDE.md` in the project, `~/.claude/CLAUDE.md` at user level), the memory file of the folder the rule targets, plus the rules in the other directories. When a line there already states it, tell the user and drop the candidate; a section being split out of its own source does not count. When the rule contradicts an instruction there, flag both passages and ask which wins. When the conflict crosses levels, name the winner: project.

Flag findings as a short list and let the user decide. Never override silently.

## Destination decision

Four axes.

| Axis | Values | Materializes as |
|------|--------|-----------------|
| Level | user / project | the memory file or the directory written to |
| Home | agents / claude | `AGENTS.md` and `.agents/rules/`, the neutral home, or `CLAUDE.md` and `.claude/rules/`, the Claude mirror |
| Form | line / rule file | a bullet in a memory file, or a file in a rules directory |
| Scope | unconditional / path-scoped, rule files only | absence or presence of `paths:` frontmatter |

**User + path-scoped is unavailable.** Path-scoped user rules are not documented as supported and are reported to be ignored, so a path signal resolves the level to project. A user-level rule is always unconditional.

### Home

**Claude signals:** the rule is Claude-specific, or the user names `.claude`. **No signal → agents home**. Register new rule files in `AGENTS.md` so agents can discover them.

An agents rule file is always unconditional and carries no `paths:` block; a path signal still resolves the level to project. Claude Code reaches it through a link in the Claude mirror, so the report names the link to add: `ln -s ../../.agents/rules/<topic>.md .claude/rules/<topic>.md`. Never create the link unasked.

Use the repository-root `AGENTS.md` for project rules and `~/.agents/AGENTS.md` for user rules. Find or create the `## Rules` section and its `| When | Read |` table. Keep one row per rule file. In `When`, name the work that triggers reading the rule. In `Read`, put the rule path in backticks, using `.agents/rules/` for project rules and `~/.agents/rules/` for user rules. Retain an existing row for the same file. If the index cannot be updated, report the `AGENTS.md` path and the proposed row under `Open items`.

### Form

Take the first row that fits:

| Destination | When |
|-------------|------|
| The memory file of a folder | it holds only for the code in that folder |
| The root memory file | it applies to nearly every task and fits in one or two sentences |
| A rule file | a clear moment calls for reading it, or it needs an explanation or an example |

In the Claude home, a rule for one folder is a path-scoped rule file, not a memory file in the folder. The root memory file is the repository-root one at project level, and `~/.agents/AGENTS.md` or `~/.claude/CLAUDE.md` at user level. When it holds its content behind an import, write into the file that holds the content.

### Level

**User signals:** "all my projects", "every project", "user-level", or a personal tooling or workflow preference naming no repository.

**Project signals:** the input names a stack, directory, or framework of the current repository, or says "this project", "here", "in this repo". A path signal is a project signal.

**No signal → ask.** Never infer the level from the content of the rule; writing to a user directory reaches every project on the machine.

When the rule belongs to several projects but not all of them, neither level fits. Write the rule once into a shared directory the user names, then link it into this project's rules directory:

```bash
ln -s ~/shared-claude-rules/security.md .claude/rules/security.md
```

Never use `ln -sf` for any link: the link must fail on an existing path rather than replace what is there. Only the current project is reachable, so the report carries the same command for the user to run in the others rather than linking outside the working directory.

Symlinks in a rules directory are resolved and loaded normally, and a circular link is detected rather than followed. A linked rule has a blast radius wider than its directory: changing it writes through to every project linked to the same target.

### Scope

**Path signals** (path-scoped):

- File extension mentioned: `.ts`, `.tsx`, `.py`, `.go`, `.rs`, `.md`, `.sql`, and so on.
- Directory mentioned: `src/`, `tests/`, `app/api/`, and so on.
- Framework or library tied to a directory: "React components", "API handlers", "Django models", "Next.js pages".
- Scope phrase: "when working with X", "in the API code", "for tests".

**Unconditional signals** (no `paths:` block):

- Universal stylistic conventions: "indentation", "naming", "imports".
- Cross-cutting concerns: "security", "logging", "error handling".

### Glob shape

When path-scoped, infer the most specific glob from the signal:

| Signal | Glob |
|--------|------|
| "TypeScript files" | `**/*.ts` |
| "TypeScript and TSX" | `**/*.{ts,tsx}` |
| "API handlers under src/api" | `src/api/**/*.{ts,tsx}` |
| "React components" | `src/components/**/*.tsx` |
| "Python tests" | `tests/**/*.py` |

Prefer brace expansion (`{ts,tsx}`) over multiple array entries when extensions share a parent. Each brace group multiplies the expanded pattern count, and a rule's whole `paths` list shares one budget of 1,000 expanded patterns; a pattern that would exceed it is used unexpanded, and its literal braces match nothing. Patterns without braces do not count against the budget.

Validate every glob: forward slashes, standard glob syntax, no backslashes or shell-specific expansions. A `[` opens a bracket expression, so one that cannot be read as such matches nothing; escape a literal bracket as `\[`.

When the signal is ambiguous between two globs, ask once with both options. Infer a clear scope signal without a question, because each question is a cost.
