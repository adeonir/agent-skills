# Export

Export validated DESIGN.md tokens through the official CLI.

## Formats

Allow only:

- `json-tailwind`
- `css-tailwind`
- `tailwind`, the alias for `json-tailwind`
- `dtcg`
- `css-vars`, accepts an optional `--prefix`

## Workflow

1. **Load the context.** Read [discovery.md](discovery.md) · the available context and the field this job must respect. Read [cli.md](cli.md) · the commands, the result rules, and the validation states.

2. **Gate on the file.** Run the gate: [validation-gate.md](validation-gate.md) · what it runs and what it checks. Stop on `failed` or `not audited`; allow `clean` and `passed with warnings`, preserving every warning in the report.

3. **Resolve the format** from the request. Ask when it is missing. For `css-vars`, resolve a `--prefix` only when the user names one.

4. **Export.** Run the official CLI without a separate conversion layer:

   ```bash
   npx -y @google/design.md@latest export DESIGN.md --format <format>
   ```

   For `css-vars` with a named prefix:

   ```bash
   npx -y @google/design.md@latest export DESIGN.md --format css-vars --prefix <prefix>
   ```

5. **Return the output.** Return stdout when the user requested output only. If the user expects a file and did not name its path, confirm the destination before writing. Never invent a committed export path.

6. **Report.** Report the destination path or stdout, what the export holds in one to three sentences, naming the format, and the open items it carries: the validation state and every preserved warning. Never paste a written file.

## Error handling

- Unsupported format: list the five supported values and stop.
- CLI emitter error: report stderr and do not create a partial file.
- Unreadable input: route to validate.
