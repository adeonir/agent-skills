# Obsidian Notes

The vault channels, the links, and the write rules for the session note and the daily note.

## Contents

- Vault Access
- Links
- Filename Sanitization
- Session Note
- Daily Note

## Vault Access

Every read or write goes through one channel, tried in this order. Open the Obsidian app only after the user agrees.

1. **CLI (default).** The CLI works only while the Obsidian app is open. When `command -v obsidian` finds it, run its commands. When a command fails because Obsidian is closed, ask the user whether to open it: on yes, run `open -a Obsidian` and retry; on no, use the MCP tools for the rest of the run. The CLI exits `0` even when a command fails, so read its output before counting a command as done.
2. **MCP (fallback).** When the CLI binary is missing, or the user declined to open the app, use the Obsidian MCP tools (`Obsidian:read_note`, `Obsidian:write_note`, `Obsidian:patch_note`, and kin).

When neither channel is available, stop and report it; never write a note file directly.

Every CLI command starts with `vault="<vault>"`, the vault's folder name.

| Operation | Command |
|---|---|
| Search | `obsidian vault="<vault>" search query="<query>" path="<folder>/" format=json` |
| Read | `obsidian vault="<vault>" read path="<path>"` |
| Create | `obsidian vault="<vault>" create path="<path>" content="$(cat "<temp-file>")"` |
| Patch | read the note, edit the text, then run Create with the `overwrite` flag |
| List a folder | `obsidian vault="<vault>" files folder="<folder>/"` |
| Move | `obsidian vault="<vault>" move path="<path>" to="<dest>"` |

`content=` turns every `\n` and `\t` into a newline and a tab, with no escape, and holds about 4 KB. When the note text holds a backslash or runs longer, write it with `Obsidian:write_note` instead of Create or Patch.

Move a linked note only through the CLI, so Obsidian updates the links to it; without the CLI, report the path and skip.

## Links

- **Relations:** each `## Relations` bullet is a verb followed by a wikilink: `- follows [[Target]]`. Common verbs: `follows`, `part_of`, `contains`, `expands`, `relates_to`, `implements`, `requires`, `replaces`, `pairs_with`, `extends`, `depends_on`. Add a relation only for an explicit connection between notes; use an inline `[[wikilink]]` for an ordinary mention.
- **Wikilinks:** link only to an existing note or entity file. An orphan link creates an empty file at the vault root, so verify each target with Search, run without `path`, before linking.

## Filename Sanitization

When generating a filename from user input:

- Remove the characters the OS rejects or Obsidian links break on: `/ \ : * ? " < > | # ^ [ ] %`
- Preserve accented characters; Obsidian imposes no charset limit beyond the filesystem's
- Use Title Case
- Example: `What's Next?` becomes `Whats Next.md`

## Session Note

### Check the project folder

Skip this check when bootstrap added the entry in this run. Otherwise, list `<obsidian.path>/` with List a folder, and write nothing until the check ends.

When the folder is missing and bootstrap updated the entry with a new path, warn the user that the old folder still needs renaming to the new path in Obsidian's file explorer, and wait. List the folder again when the user says it is done, and repeat the warning while it is missing. Never move the folder or its notes. When the user declines the rename, continue, name the old folder in the report, and skip Update older notes.

When the folder is missing and bootstrap did not update the entry, ask the user whether it was renamed. On yes, ask for the new path and run `python3 <this-skill>/scripts/registry.py --registry ~/.config/wrap-up/projects.yml update --from "<root>" --path "<new-path>"`, using `root` from the lookup, then use the new path; on exit 2, report the script's message and stop. On no, continue with the current path.

### Update older notes

Run this when an `update` in this run changed the name, the path, or the tags, using its `previous_*` values. List the notes under `<obsidian.path>/`, read each as data, and Patch only the notes that need one of these changes:

- `tags`: remove each previous base tag that is no longer a base tag, and add each new base tag
- `part_of [[<previous name>]]`: point the link at the new name when a note with that name exists; otherwise leave the link and report it
- Prose: when the name changed, rewrite each sentence that refers to the project by its previous name to use the new name. Keep a command, a path, an identifier, a quotation, and a sentence that records the rename itself.

Leave every other line unchanged. If a Patch fails, report the path and continue with the rest. Report the count of updated notes.

### Path

The session note lives at `<obsidian.path>/Sessions/YYYY-MM-DD — <Description>.md`, for example `Work/Acme/Sessions/YYYY-MM-DD — Checkout Refactor.md`.

### Write

Search `<obsidian.path>/Sessions/` for the date. When a note exists for the same date and topic, read it and append a new section with Patch, separated by a horizontal rule `---` and a date header. Otherwise create the note with Create; the content carries the frontmatter and the body together.

## Daily Note

### Path

A new daily note is created at the root of `Daily/`, as `Daily/YYYY-MM-DD.md`. Past months are archived into `Daily/YYYY-MM/` folders, so search for the date before writing: when a note for that date already sits in a monthly folder, patch it there rather than creating a second one at the root. Never move a note as part of writing it.

### Write

When no note exists for the date, create it with Create. When one exists, read it first, then Patch it:

- If the project already has a subsection in Activities, merge the existing bullets with the new ones: deduplicate and keep distinct items
- If the project is new, add a `### <Project Name>` subsection at the end of Activities, before the next `##` section
- Add items to Open Items when relevant, creating the section when it does not exist
- Merge `## Observations` and `## Relations` the same way: deduplicate and keep only distinct items
