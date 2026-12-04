# Capture

Where the artifact lives, how a re-run treats an existing file, and the review the artifact passes before it is saved.

## Path

A work is the idea or question the session explored, such as a feature, a website, or a campaign, never the whole product. Name it in a short kebab-case slug and save the artifact to `docs/product/brainstorm-<work>.md`, one file per work. A later brief for the same work reuses the slug.

## Existing File

When the file already exists, pivot or validate it rather than spawning a new one. Compare the chosen direction against the existing `## Decision`:

- **Validated** — the chosen direction matches the existing Decision. Do not ask pivot-or-replace. Refresh Alternatives Considered with any new challengers, then append a `— Validated` entry to Revision History recording what the challenge attacked and why the direction survived.
- **Direction changed** — ask the user: pivot the existing direction, or replace from scratch?
  - **Pivot** — keep Context, Constraints, and Success Criteria as they are unless discovery surfaced changes, update Alternatives Considered and Decision, and append a `— Pivot` entry to Revision History.
  - **Replace** — confirm with the user that the prior direction is being abandoned, not pivoted, then rewrite the file fresh; Revision History resets to a single `— Replaced` entry recording the abandoned direction and the reason, so the abandonment leaves a trace.

On any change, bump `Updated` to today's date and increment `Revisions`.

## Review

Before saving, verify:

- [ ] No unresolved TBD blocks the chosen direction.
- [ ] No contradiction between the constraints and the chosen alternative.
- [ ] The scope is focused enough to act on: one direction, not three.
- [ ] The trade-offs are explicit: nothing hidden to make the choice look better.
- [ ] The open questions are genuine unknowns.

Fix an issue inline before saving; never deliver a flawed artifact.
