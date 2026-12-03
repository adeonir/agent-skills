# Validate

Validate the root `DESIGN.md` and report the result, without changing the identity.

## Workflow

1. **Load the context.** Read [discovery.md](discovery.md) · the available context and the field this job must respect. Read [cli.md](cli.md) · the commands and the validation states, [validation-gate.md](validation-gate.md) · what the gate runs and what it checks, [artifact-contract.md](artifact-contract.md) · the canonical shape, and [anti-patterns.md](anti-patterns.md) · the document rules the gate applies. Resolve `<this-skill>` to the directory this skill's `SKILL.md` was read from before running any bundled script below.

2. **Run the gate read-only.** Confirm that `DESIGN.md` exists at the project root, then run the gate: the official lint, the component contrast checker, the document-structure check, and the anti-pattern rules whose Surface is `DESIGN.md` or `both`. Never infer the state from the exit code, because warnings do not make the command fail.

3. **Report.** Report the path, the result in one to three sentences — the initial and final CLI counts, the exact final state, and every remaining finding — and every remaining CLI and supplemental finding as an open item. Never paste the file.

## Output format

Every validation report carries:

1. **State:** `clean`, `passed with warnings`, `failed`, or `not audited`.
2. **Counts:** the CLI errors and warnings before and after the run, and the supplemental errors and warnings.
3. **Errors:** each finding with the path it sits in.
4. **Warnings:** each finding with the path it sits in.

## Rules

- A standalone validation never writes. The gate's fixes belong to an authoring workflow that gates on this run.
- Do not repeat CLI rules as supplemental rules.
- Do not turn every anti-slop tell into a lint finding.
- Do not call a result with warnings `clean`.
- If Node, `npx`, registry access, or the package is unavailable, report `not audited`; never replace the official gate with the supplemental checks.
