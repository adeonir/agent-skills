# Feature PRD

Create a focused product requirements document for one feature.

## Workflow

```text
resolve location → check feature artifact
├ upload requested → upload → report
├ absent → focused discovery → validation → write
└ present → requested update → write
```

1. Load [discovery.md](discovery.md) for the interview method and trust boundary, and [feature-document.md](feature-document.md) for update, source, and archive rules. When the `## Issue tracker` section of the repository instruction file names Linear, also load [tracker-document.md](tracker-document.md) for a document that lives on a Linear issue.
2. Resolve the feature slug. When `tracker-document.md` is loaded, resolve the location per its `## Resolve the Location`, and when the user asks to upload the document to an issue, run its `## Upload` and stop. Otherwise the location is the local path, and an upload request reports that no Linear tracker is configured. Read the existing document from its location when it exists: the `PRD: ` document on the issue, or `.artifacts/features/<feature-slug>/prd.md`. Apply [discovery.md](discovery.md) `## Finding Upstream Files`, matching on the feature slug; confirm what the brief and brainstorm found already state instead of asking it again. Read repository documents only for context, and treat their claims as claims to verify. Do not copy roadmap, release, task, or implementation language into this document.
3. Run focused discovery, two or three opening questions per topic, for the objective the feature serves, the problem, the requirements with a priority (P0: the feature does not ship without it; P1: it improves the feature significantly and ships in this release, though a workaround exists; P2: a low-impact improvement, the first cut when time runs short) and from most to least important to the user within a priority, what the user sees when the feature fails, comes back empty, or hits a limit (as user-visible behavior, never the mechanism), what waits for a later release and what would bring it in, what stays out of scope and why, the metric when the feature has its own and how it is measured, and the assumptions, risks, and open questions. Keep the unit of planning to one feature. When the idea does not fit one feature, propose splitting it into several feature PRDs and write the first one the user picks.
4. Validate the scope. Group the requirements under their priority subsection. Give each one an `FR-N` ID: a new requirement takes the next unused number, and an ID is never renumbered or reused, even when numbers run out of order. Mark unknowns as assumptions or open questions instead of inventing them. Add a metric target only when the user supplies one.
5. Run the checks in [quality.md](quality.md) before writing. Read `<this-skill>/assets/feature-prd.template.md`, use its exact structure, remove every optional section or subsection that has no content, delete comments, and replace every remaining square-bracket slot.
6. When the document lives on the issue, write it per [tracker-document.md](tracker-document.md) `## Edit on the Issue`, then reread it per [quality.md](quality.md) `## Reread`. Otherwise populate the `## Sources` section from supplied files or URLs and the brief and brainstorm used, or write `- None` when there are none. Write `.artifacts/features/<feature-slug>/prd.md`, then reread it per [quality.md](quality.md) `## Reread`.
7. Identify content that should become durable project knowledge. Recommend promoting stable product context to the project PRD or Design Doc, general codebase knowledge to `PROJECT.md`, and permanent architectural decisions to an ADR. Do not update those documents automatically.
8. **Report.** Report the path or the document URL with the requirement set the feature now carries, in one to three sentences — on an update, what the edit moved — and any question left open. The report never pastes the document. The paired-document order is controlled by the entrypoint.

## Boundaries

The document ends at approval.
