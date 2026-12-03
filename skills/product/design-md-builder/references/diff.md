# Diff

Compare two DESIGN.md files through the official CLI.

## Workflow

1. **Load the context.** Read [discovery.md](discovery.md) · the available context and the field this job must respect. Read [cli.md](cli.md) · the commands, the result rules, and the validation states.

2. **Resolve the paths**: the before and after file paths from the request. Ask only for a missing path.

3. **Gate on both files.** Run the gate on each: [validation-gate.md](validation-gate.md) · what it runs and what it checks. Stop when either result is `failed` or `not audited`; allow warnings and carry them into the report.

4. **Compare.** Run:

   ```bash
   npx -y @google/design.md@latest diff --format json <before> <after>
   ```

5. **Present the report.**

   - Tokens added, removed, and modified by official group.
   - Finding counts before and after.
   - Error or warning regressions.
   - The CLI regression flag.

6. **Keep the job read-only.** Do not implement a separate diff algorithm or patch either file.

## Error handling

- Missing or unreadable file: name the path and stop.
- CLI regression exit: parse and report the JSON; a regression exit is a finding, not a command failure.
- Malformed report: return stderr and mark the comparison incomplete.
