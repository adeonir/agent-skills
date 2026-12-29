# Rule Creator

Write standing agent rules and project facts at project or user level, in `AGENTS.md` or `CLAUDE.md` or in a rule file.

## What It Does

```mermaid
flowchart TD
    S{Source} -->|statement| C[Classify]
    S -->|existing rule| C
    S -->|memory file| V[Section verdicts, approved one by one] --> C
    C -->|declarative| X[Context check, memory files and all four directories]
    C -->|procedural / lifecycle / one-off| R[Report where it belongs, write nothing]
    X --> D[Destination: level + home + form + scope]
    D --> RE[Render and verify]
    RE --> W[Write the line or the rule file]
    W -->|memory file| CL[Remove extracted sections from the source]
```

| Source | Output |
|--------|--------|
| A stated convention or project fact | One line in a memory file (`AGENTS.md` or `CLAUDE.md`), at the root or in a folder; or `<rules-dir>/<topic>.md`, or a new H2 in an existing topic file. The level and home pick the directory (`.agents/rules/`, `.claude/rules/`, `~/.agents/rules/`, or `~/.claude/rules/`), and a path-scoped rule in a Claude home carries `paths:` frontmatter |
| An existing rule | The same file, with the rule rewritten as it now stands and checked again |
| An oversized `AGENTS.md` or `CLAUDE.md` | One rule file per section you approve, and the source with those sections removed |

Input that is not a standing convention or fact is not written: a multi-step workflow belongs in a skill, a lifecycle trigger in a hook, and a one-off task is done directly.

## Usage

```text
create a rule that always uses type instead of interface in TypeScript files
add a rule for API handlers under src/api: validate body with Zod before db calls
new rule for all my projects: never commit secrets in plain text
add to AGENTS.md: the generated types live in src/gen, run pnpm codegen to update them
edit the testing rule to cover integration tests
extract rules from CLAUDE.md
```

## Output

```text
AGENTS.md, CLAUDE.md          # project level, root; AGENTS.md also in a folder
~/.agents/AGENTS.md           # user level, agents home
~/.claude/CLAUDE.md           # user level, Claude home
.agents/rules/<topic>.md      # project level, agents home
.claude/rules/<topic>.md      # project level, Claude home
~/.agents/rules/<topic>.md    # user level, agents home
~/.claude/rules/<topic>.md    # user level, Claude home
```

Claude Code loads `.claude/rules/` without a manual `@` import, recursively, so `<rules-dir>/frontend/naming.md` loads too. Path-scoped rules load only when Claude reads files matching the glob, and project rules take priority over user rules.

## Requirements

- Python 3, standard library only, for the bundled scripts that index the rules, resolve `@path` imports, and remove sections from a memory file.

## FAQ

**Q: Why does the skill classify input before writing?** A: A procedural workflow forced into a rule reads as broken instructions ("first do A, then B" does not behave like a constraint). The classifier points procedural input to a skill and lifecycle input to a hook, so each artifact carries content it can enforce.

**Q: When does a rule go into AGENTS.md instead of a rule file?** A: Into the root file when it applies to nearly every task and fits in one or two sentences, and into a folder's file when it holds only for the code there. It becomes a rule file when a clear moment calls for reading it, or when it needs an explanation or an example.

**Q: When should a rule be path-scoped vs unconditional?** A: Path-scoped when the input names an extension, directory, or framework; those rules load only when Claude touches matching files, which saves context. Unconditional for conventions that cross file types, such as security or naming.

**Q: How does the skill choose between user and project level?** A: From explicit signals: "for all my projects" or "user-level" picks user, and naming the repository's stack or a directory picks project. With no signal it asks, because a user-level rule reaches every project on the machine. It never infers the level from what the rule says.

**Q: Where does a rule go when nothing names the home?** A: To the agents home, `AGENTS.md` and `.agents/rules/`. Claude Code loads rule files only from `.claude/rules/`, so for a rule file the report gives the link to add, `ln -s ../../.agents/rules/<topic>.md .claude/rules/<topic>.md`. An agents rule file is always unconditional.

**Q: Can a user-level rule be path-scoped?** A: No. Path-scoped user rules are not documented as supported and are reported to be ignored, so a path signal resolves the level to project.

**Q: What if the rule belongs to several projects but not all of them?** A: Neither level fits, so the rule is written once into a shared directory you name and linked into the current project, for example `ln -s ~/shared-claude-rules/security.md .claude/rules/security.md`. Only the current project is reachable, so the report gives the same command for you to run in the others.

**Q: What happens when I edit a linked rule?** A: The change writes through to the shared target, so the skill names the target and every project it reaches before applying.

**Q: What if a rule already exists for the same topic?** A: The context check reads the memory files and all four directories. When the existing rule already covers the input, the skill stops. When the topic is adjacent, it proposes a new H2 in the existing file. When the rules contradict, it asks which wins, and across levels it names the winner: project.

**Q: How does extract decide what to pull from AGENTS.md or CLAUDE.md?** A: It gives each H2 and H3 a verdict: keep (cross-cutting), extract (declarative and self-contained), or reject (procedural or lifecycle). You approve each verdict before anything moves. The source file sets the destination level, and a section never moves across levels.

**Q: My CLAUDE.md is one line that imports AGENTS.md. Does extract still work?** A: Yes. The skill resolves `@path` imports first and targets the file that holds the content, so a one-line `CLAUDE.md` importing four hundred lines is measured at four hundred.

**Q: How do I list or delete rules?** A: Without the skill. The rules are plain Markdown in the files above.
