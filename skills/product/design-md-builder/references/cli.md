# Official CLI

Command contracts, result handling, and the validation states for the official DESIGN.md tool.

## Invocation

Every command in this skill is written `<invocation> <command>`. The invocation runs the registry-resolved package without installing it into the project:

```bash
npx -y @google/design.md@0.4.0
```

On PowerShell, the invocation is the dot-free executable alias:

```powershell
npx -y -p @google/design.md@0.4.0 designmd
```

If the project already provides the CLI, its project command is the invocation instead of adding a dependency.

## Result rules

- Parse JSON output for lint and diff.
- Lint exit status reflects errors, not warnings. Read `summary.errors` and `summary.warnings`.
- Diff may exit non-zero to signal a regression; parse its JSON before treating the run as failed.
- Export success does not prove the source linted clean; validate first.
- If `npx` cannot run, report the job as unaudited instead of substituting another linter.

## Validation states

The lint result is one state:

- `clean` — zero errors and zero warnings across the CLI and supplemental checks.
- `passed with warnings` — zero CLI errors, one or more CLI or supplemental warnings, and no supplemental error.
- `failed` — one or more CLI or supplemental errors.
- `not audited` — the official CLI could not run.

Warnings prevent `clean` but do not block. Errors and `not audited` block design completion, preview, export, and diff.
