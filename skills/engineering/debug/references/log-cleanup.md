# Log Cleanup

The cleanup script, its exit codes, and the review of what it holds back.

## Commands

Resolve `<this-skill>` to the directory the `SKILL.md` was read from; if the host does not expose that directory, stop and report an environment problem. Resolve `<root>` to the project root.

```bash
python3 <this-skill>/scripts/debug_logs.py find <root>
python3 <this-skill>/scripts/debug_logs.py remove <root>
```

`find` lists removable `[DEBUG]` log calls, held-back candidates, and near-miss prefixes, including calls split across lines. It skips dependency and build directories. It exits `0` when no exact marker candidate remains, `1` when removable calls or held candidates remain, and `2` on an invalid argument.

`remove` deletes only recognized, standalone parenthesized calls, then prints the same report for what is left, with the same exit codes.

## What It Leaves

- **Held back** — shared lines, unclosed brackets, unsupported call forms, comments, or non-log data. Inspect the source; remove only confirmed debug calls by hand, and preserve surrounding code and non-log markers. A `[DEBUG]` string alone does not establish a log call.
- **Near-miss prefix** (`[debug]`, `[DEBUG ]`) — report it, and remove it only on user confirmation.

Only `[DEBUG]` statements are in scope; the project's own logging stays untouched, however stray it looks. In generated or compiled output, rebuild instead of editing.

## Verify

Run `find` again after removing. Review held candidates one by one; preserve confirmed non-log content and report those markers instead of deleting them to force exit `0`. When a debug call remains, remove it and run `find` again. Then run the project's syntax or type check when it has one, and fix any cleanup damage.
