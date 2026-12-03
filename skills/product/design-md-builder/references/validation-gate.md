# Validation Gate

What a gate run on the root `DESIGN.md` does, and what it is allowed to change.

## Run

1. Confirm that `DESIGN.md` exists at the project root.
2. Run the official lint in parseable form:

   ```bash
   npx -y @google/design.md@latest lint --format json DESIGN.md
   ```

3. Parse `findings` and `summary`. Never infer the result from the exit code because warnings do not make the command fail.
4. Run the component contrast checker:

   ```bash
   python3 <this-skill>/scripts/check-contrast.py DESIGN.md --json
   ```

5. Check the document structure: the frontmatter carries only the official schema keys, and every present body section follows the canonical order, reading an official alias as its canonical section.
6. Run the anti-pattern rules whose Surface is `DESIGN.md` or `both`.

## Fix inside an authoring workflow

When the gate runs inside an authoring workflow, it may:

- Fix structural errors and rerun until `errors: 0`. Stop when a correction changes the identity or needs a user decision.
- Fix warnings when the correction is supported by the source and does not change a confirmed identity decision.
- Keep deliberate warnings visible. Never clear `orphaned-tokens` by adding a component or a `textColor` the source does not have.
- Use `omitted` only for a genuinely absent official group or section.
- Present an identity delta the gate proposed and write it only after the user accepts it.

## Contrast

- Every component that declares both `backgroundColor` and `textColor` reaches 4.5:1 after compositing a translucent text color over its background. Report a pair below it as a warning.
- Composite a translucent background over the opaque `backgroundColor` of `components.page`.
- When the component's `## Components` line places a scene, image, or video behind it, report its pair as a warning that contrast over that backdrop is unverified.
- Treat an unparseable color, or a translucent background without an opaque `components.page` background, as an error, never a skip.
- Never infer a pair from token names: a text color is checked only against the surfaces that components put it on.
