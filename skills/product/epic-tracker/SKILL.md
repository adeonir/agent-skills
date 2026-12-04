---
name: epic-tracker
description: "Roadmap and delivery artifact management in Linear or GitHub. Use when creating, editing, decomposing, moving, or closing roadmaps, epics, tasks, spikes, or bugs as tracker issues, listing what is in progress, setting blockers, or sizing an existing feature document into those issues. Not for breaking a spec into tasks, implementing a named task, tracker setup, writing feature documents, project overviews, or quick fixes."
compatibility: Requires python3 and a Linear or GitHub tracker.
---

# Epic Tracker

Manage the delivery lifecycle in Linear or GitHub: plan epics, track tasks and spikes, and report bugs.

## Triggers

- **Create From Feature** — a feature design doc or PRD should become issues ("create from this feature design doc", "track this feature") → [create-from-feature.md](references/create-from-feature.md) · the issue sized from the feature
- **Plan Epics** — turn a PRD into a roadmap ("create roadmap", "decompose the PRD", "create the epics from the roadmap") → [plan-epics.md](references/plan-epics.md) · the roadmap and its epics
- **Break Down Epic** — one epic should become child issues ("break this epic into tasks", "decompose this epic") → [break-down-epic.md](references/break-down-epic.md) · the epic's children
- **Create** — one new epic, task, spike, or bug ("create epic", "add task", "create spike", "report bug") → [create.md](references/create.md) · the issue, drafted and validated
- **Edit Artifact** — an existing artifact's body should change ("edit task", "update spike", "edit bug") → [edit-artifact.md](references/edit-artifact.md) · the corrected body
- **Sync State** — move, close, or link existing issues, or read what is in progress ("mark done", "what's in progress", "reparent this task", "block this on X") → [sync-state.md](references/sync-state.md) · the moved, closed, or linked issue

Classify the request by its starting point. A feature document is **Create From Feature**, the project PRD or its roadmap is **Plan Epics**, and an existing epic to decompose is **Break Down Epic**; a single artifact described in the request is **Create**.
