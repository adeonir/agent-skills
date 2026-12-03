# Revoice

The Revoice mode of Write: existing copy recast into a new voice with the same message, patched in place.

## Target voice

Get the target from the user: a stated direction ("more playful", "luxury", "drier") or a sample to match. The surface's intent and register bound how far the voice can move. Set the voice axes, and confirm the target back in one line before recasting. When the target is unclear, ask for a descriptor or a sample.

## Rules

- Rewrite each line into the target voice, keeping the message, every claim, every proof, and every content path.
- Hold the new voice consistently across every part.
- Never add or drop a claim, and never introduce dead adjectives or marketing clichés.
- Never change the surface function or introduce conversion, marketing, or task elements that were not present.
- Update the `voice` block to the target voice with `status: confirmed` in the same patch.
- When a claim cannot survive the new voice honestly, keep the claim and flag the tension.

## Checks

Every original claim remains.

## Report

Per content path: the original line, the revoiced line, and a one-line note.
