# Memory File

The destination each source sets, the section verdicts, and the cleanup checks for splitting an oversized `AGENTS.md` or `CLAUDE.md` into rule files.

## Source and Level

The memory file sets the destination directory, never a judgment about a section's content:

| Source | Destination |
|--------|-------------|
| `./AGENTS.md` | `.agents/rules/` |
| `./CLAUDE.md`, `./.claude/CLAUDE.md` | `.claude/rules/` |
| `~/.agents/AGENTS.md` | `~/.agents/rules/` |
| `~/.claude/CLAUDE.md` | `~/.claude/rules/` |

One run has one source, so one destination level. Never move a section across levels: when a project section reads as a personal preference that belongs at user level, report it as a finding and leave it in the source; the user runs the split again against the other source if they agree.

Target the file `resolve_memory.py` names as holding the sections; when they sit in several files, confirm the source with the user.

Claude Code loads `AGENTS.md` only when no `CLAUDE.md` or `CLAUDE.local.md` sits in the working directory or above it, or when a `CLAUDE.md` imports or links to it. When neither case holds, removing a section from that `AGENTS.md` changes nothing for Claude; say so before editing, because the file reaches other agents only.

Measure the size with the `RESOLVED LINES` count, not the file on disk. The Claude Code memory documentation puts the target under 200 lines per memory file, past which context cost rises and adherence drops. Use the number to suggest a split, never as a gate.

## Verdicts

- **Keep:** short, cross-cutting, with no clear topic.
- **Extract:** declarative, self-contained, with a verifiable instruction.
- **Reject:** procedural, which belongs in a skill, or lifecycle, which belongs in a hook.

Output the list one section per line, with the verdict and, for an extraction, the file and the scope:

```text
## Testing conventions          → extract (testing.md, unconditional)
## API validation               → extract (api-design.md, src/api/**/*.ts)
## Pre-commit checks            → reject (lifecycle, belongs in hook)
## General guidance             → keep (cross-cutting)
```

A section whose heading matches an H2 the rules index lists at the destination level was extracted by an earlier run: mark it already extracted and write no new file for it.

Scope each extracted rule to its own topic. Drop cross-references to other sections of the source or to sibling rule files, so the rule stands alone.

## Cleanup

`remove_sections.py` takes each heading as its text, or as `## Heading` when the same text appears at two levels. It removes the heading with its body up to the next heading of the same or a higher level, reports a heading that is already gone as absent, and exits `2` without writing when a heading matches more than one section.

After the removal, every extracted heading is gone from the resolved sections, and every kept or rejected heading is still listed.
