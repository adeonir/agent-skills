# Handoff Blocks

Picking this session's blocks from `.artifacts/HANDOFF.md`, and the fields they carry into the notes.

## Pick This Session's Blocks

When `.artifacts/HANDOFF.md` is absent, empty, or holds no `## <topic>` block, there is nothing to load.

Otherwise read the whole file. It holds one `## <topic>` block per subject, saved by this session and by others. A block belongs to this session when its `**Context:**` goal and its `**Current state:**` describe work this conversation did or continued. Leave every other block untouched, and report its heading once as belonging to another session. When no block belongs, the handoff is unrelated: report it once, and leave the file as it is.

Keep the exact heading of each block that belongs, for the cleanup.

## Fields

Keep these fields of each block that belongs in working context; the notes are written from it, never from a second read of the file:

- `**Context:**` and `**Current state:**`, always present
- `**Decisions:**`, `**Findings:**`, `**Open threads:**`, `**Blockers:**`, and `**References:**`, when present; an absent field is silent

A line marked `(unverified: ...)` is not a fact and never enters the notes as one.
