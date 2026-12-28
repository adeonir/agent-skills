# Preview

Render document and styleguide views from one DESIGN.md, collect feedback in batches, and apply the deltas the user stated or accepted.

## Workflow

1. **Load the context.** Read [discovery.md](discovery.md) · the available context and the field this job must respect. Read [artifact-contract.md](artifact-contract.md) · the canonical sections the sidebar navigates. Load [anti-slop.md](anti-slop.md) · the visual review, and [anti-patterns.md](anti-patterns.md) · the rendered-output rules. Resolve `<this-skill>` to the directory this skill's `SKILL.md` was read from before running any bundled script below.

2. **Gate on the file.** Read [cli.md](cli.md) · the commands and the validation states, and [validation-gate.md](validation-gate.md) · what the gate runs. Stop on `failed` or `not audited`; allow `passed with warnings` and keep its warnings visible.

3. **Prepare the session directory.** Ensure `.artifacts` is locally excluded:

   ```bash
   grep -qxF '.artifacts' .git/info/exclude 2>/dev/null || echo '.artifacts' >> .git/info/exclude
   ```

4. **Render both views** under `.artifacts/design/preview/` from the current root `DESIGN.md`:

   - `design.html` — a readable document view of the frontmatter and body. Escape embedded HTML so source content cannot execute.
   - `styleguide.html` — a visual identity view for colors, typography, spacing, radii, components, depth, shape, imagery, and motion.

   Use the frontmatter as the normative value source. Bind each specimen through CSS custom properties to its source token or to the exact prose value when the schema cannot carry it. A literal token value may appear only as its label. Show a quiet placeholder when an official group is omitted deliberately.

   Render in `styleguide.html` what the frontmatter alone cannot show, from the exact values the prose carries:

   - Each component in its default, hover, focus, and active states, from its `## Components` line. Show only the states that line names.
   - One specimen per elevation tier with its exact shadow, and one animated specimen per duration and easing in `## Motion`.
   - A brand color scale as one strip per family, marking the step each role references. Render a strip only for steps that exist as tokens; never synthesize a step.

   Add IDs matching the canonical body sections so the server sidebar can navigate both views. Add `data-tune-swatch`, `data-token`, `data-var`, `data-pair`, and `data-original` to tunable color specimens.

5. **Start the server:**

   ```bash
   bun run <this-skill>/scripts/preview-server.ts --session .artifacts/design/preview
   ```

   The server provides:

   - `/design` and `/styleguide` from the two transient files.
   - Top-level tabs for switching views.
   - A sidebar for canonical section navigation.
   - Comment mode with a queue that survives view switches.
   - An inspector sidebar for temporary color tuning.
   - Live reload and append-only events at `.artifacts/design/preview/.events`.

   The server stays local to `127.0.0.1` and serves only files inside the session directory.

6. **Collect the feedback.** The user activates Comment mode, selects an element, writes a comment, and adds it to the queue. The user may switch views and add more comments. Each item records `view`, `selector`, and `text`. Inspector edits update the rendered custom property only. Each adjustment records `token`, `old`, `new`, and `view`. Send records one `feedback` event with all queued comments and adjustments. It does not write `DESIGN.md`.

7. **Apply the batch.** Read it and map each item to a frontmatter group or prose section. A composed instruction may combine aspects named in several comments; reconcile it into one coherent identity instead of pasting incompatible systems together. Write a delta the user stated directly; present a delta the agent proposed and write it only after the user accepts it. A comment or adjustment that names the change is a delta the user stated. Patch frontmatter first and then only affected prose. Write the new values as the standing identity, never the old value, the change, or the comment that asked for it.

   Conversational tweaks follow the same flow from this step. No interaction in the served views writes the identity.

8. **Regenerate and re-gate.** Regenerate both transient views and run the full gate. Errors block completion; warnings remain visible.

9. **Export on request.** Do not create persistent HTML during normal preview. When the user explicitly requests export, write the current views to `docs/design/design.html` and `docs/design/styleguide.html`, or to a user-supplied destination. Exported files contain no feedback chrome, event client, or server dependency. Report the paths, what the exported views hold in one to three sentences, and any open item they carry. Never paste the HTML.

10. **Report.** Report the path, what changed in one to three sentences, naming each old and new value, and the open items `DESIGN.md` carries: the validation state and every remaining warning. Never paste the file.

## Rendered review

Run only the anti-pattern rules whose Surface is `rendered-output` or `both`. Keep the qualitative anti-slop review separate from the deterministic findings.

## Error handling

- Missing root `DESIGN.md`: route to design.
- Missing transient view: regenerate both from the same source before starting the server.
- Comment without selector: ask the user to select the element again.
- Adjustment for an unknown token: propose adding or remapping the token; do not apply automatically.
- Empty feedback batch: report no requested change.
- Port in use: rely on the server's bounded port retry or pass another explicit port.
