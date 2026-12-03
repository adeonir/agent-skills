---
name: copywriting
description: "Creates and evaluates copy for brand, editorial, product, UX, conversion, and informational surfaces. Use when writing, extracting, editing, syncing, critiquing, or auditing copy. Not for visual identity, page layout, or standalone social bios."
allowed-tools: Read Write Edit Grep Glob WebFetch Bash(python3:*)
---

# Copywriting

Own `copy.yaml`, the structured content payload that design consumes. The same payload must work with any visual identity, so this skill carries words, not design decisions.

## Triggers

- **Write** — produce or change copy: new copy from intent ("write the headline", "we need a value proposition"), a source to structure ("pull the copy from this URL", "turn this brief into copy.yaml"), loose copy to tighten ("tighten this", "polish before handoff"), a voice change ("make it sound premium"), or drift from code ("sync copy from code") → [write.md](references/write.md) · the written or patched `copy.yaml`
- **Evaluate** — a non-mutating verdict on existing copy: a slop verdict and score ("does this read as slop", "score the copy") or a defect report ("is this copy ready to ship", "defect report before handoff") → [evaluate.md](references/evaluate.md) · the verdict or the defect report

Classify the request by what it wants done to the copy, and infer from source and intent rather than asking. "Before handoff" matches both jobs: a judging request with no implementation source is **Evaluate**, while a sync request naming code or a live URL as the source of truth is **Write**.
