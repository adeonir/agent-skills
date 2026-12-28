---
name: design-md-builder
description: "Develops visual identities and documents them in `DESIGN.md`. Use when exploring a visual direction, auditing an existing identity, extracting design tokens from a reference or codebase, or creating, updating, validating, previewing, exporting, or comparing `DESIGN.md` tokens. Not for page layout, rendered variants, product copy, feature specs, production code, or code review."
compatibility: Requires bun, npx, and python3.
allowed-tools: Bash(bun:*) Bash(npx:*) Bash(python3:*) Read Write Edit Grep Glob WebFetch
---

# DESIGN.md Builder

Develop and validate the visual identity carried by the root `DESIGN.md`.

## Triggers

- **Direction** — no visual reference yet, and the user wants to find a look ("explore", "find a look", "not sure how it should feel") → [direction.md](references/direction.md) · the exploration and the chosen direction
- **Identity assessment** — assess the current identity ("audit", "what is consistent or drifted") → [identity-assessment.md](references/identity-assessment.md) · findings on the existing `DESIGN.md`
- **Design** — author, create, extract, codify, refresh, rebrand, evolve, or sync → [design.md](references/design.md) · the written or updated `DESIGN.md`
- **Preview** — preview, tune, comment, or inspect visually → [preview.md](references/preview.md) · the rendered preview and the tuning loop
- **Validate** — validate, lint, or check `DESIGN.md` → [validate.md](references/validate.md) · the lint result and every finding it names
- **Export** — export tokens → [export.md](references/export.md) · the tokens in the target format
- **Diff** — compare versions or check token regressions → [diff.md](references/diff.md) · the token diff

Load one job at a time. A greenfield request with no visual reference runs through direction first; a brownfield request runs through the identity assessment first. A design write is gated before preview, export, or diff read the file.
