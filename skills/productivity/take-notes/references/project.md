# Project Note

Creates the overview note for the current repository's project in the Obsidian vault.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Resolve the project
- [ ] Step 2: Gather the project info
- [ ] Step 3: Check for an existing note
- [ ] Step 4: Compose the note
- [ ] Step 5: Write the note
- [ ] Step 6: Report
```

Resolve `<this-skill>` to the directory the `SKILL.md` was read from; if the host does not expose that directory, stop and report an environment problem.

1. **Resolve the project.** Load [mapping.md](mapping.md) · the registry schema and the note path an entry resolves to. Run `python3 <this-skill>/scripts/registry.py --registry ~/.config/wrap-up/projects.yml lookup`; it resolves the repo root to the main worktree, so a linked worktree finds the same entry. Exit `0` prints the entry as JSON (`root`, `name`, `obsidian_path`, `tags`). Exit `1` means the registry or the entry is missing: load [bootstrap.md](bootstrap.md) · the entry and registry creation, and work it. Exit `2` means the registry cannot be parsed: report the script's message and stop; never edit the registry by hand. When `obsidian_path` is `--`, report that the entry skips project-folder writes and stop. Done when `name`, `obsidian_path`, and `tags` are known, or the stop is reported.

2. **Gather.** Load [note-conventions.md](note-conventions.md) · the vault access and the filename, body, link, update, and report rules. Gather a brief summary of one or two sentences and the tech stack. Done when both are known.

3. **Check for an existing note.** The note lives at `<obsidian_path>/<name> Overview.md`; the filename stays unique across the vault so wikilinks resolve. Search for it:

   ```text
   obsidian vault="<vault>" search query="<name> Overview" path="<obsidian_path>/" format=json
   ```

   If the note exists, ask whether to append, choose a new name, or cancel. Done when the target path is free, or the user chose.

4. **Compose.** Compose the note in the form Output format states. Done when the context paragraph and `## Goals` are written and every other section carries content the user gave.

5. **Write.** Create the note with Create. Done when the CLI prints `Created:`.

6. **Report.** Report as Reporting the Note in note-conventions.md states. Done when the report carries the path and the summary.

## Output format

The note opens with YAML frontmatter carrying `created` and `updated` as `YYYY-MM-DD`, `stack` as a list of technologies, and `tags`: `project`, then the entry's base tags, then tags derived from the content. Then the heading `# <name> Overview` and these parts in order, every part after the first written as a `## <title>` section. Every part but the context paragraph and Goals is left out unless the user gave content for it.

1. **Context paragraph:** what the project is, why it exists, and what problem it solves, with the constraints, trade-offs, and context that shaped the approach, enough that a later reader understands the full picture without asking.
2. **Goals:** one bullet per goal.
3. **Learnings:** bullets on what worked, what did not, and what to remember next time.
4. **Observations:** `- #<category> <observation>` bullets, such as `#decision` for a key technical or product decision, `#stack` for a technology choice and its rationale, and `#risk` for a known risk.
5. **Relations:** `- [[<note>]]` bullets, one per related note.
