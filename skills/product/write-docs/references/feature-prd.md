# Feature PRD

Creates or updates `docs/features/<feature-slug>/prd.md`, the focused requirements of one feature.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Check the disk
- [ ] Step 2: Read the context
- [ ] Step 3: Discover
- [ ] Step 4: Validate
- [ ] Step 5: Draft
- [ ] Step 6: Write and reread
- [ ] Step 7: Report
```

1. **Check the disk.** Name the feature in a short kebab-case slug and look for `docs/features/<feature-slug>/prd.md`. Absent, the run creates it; present, the run updates the requested parts. Done when the slug is set and the run is named a create or an update.

2. **Read the context.** Load [discovery.md](discovery.md) · the reading of project files, the upstream files, the interview, and the critical review. Find the brief and the brainstorm, matching on the feature slug, and confirm what they state instead of asking it again. Read the project PRD and other repository documents only for context. On an update, load [reconcile.md](reconcile.md) · what an update reads, changes, and keeps, and read the feature PRD. Done when every file found is read and what it supplies is listed.

3. **Discover.** On a create, run focused discovery, two or three opening questions per topic, for:
   - the objective the feature serves and the problem;
   - the requirements, each with a priority as Output format defines it and ordered from most to least important to the user within a priority;
   - what the user sees when the feature fails, comes back empty, or hits a limit, as user-visible behavior, never the mechanism;
   - what waits for a later release and what would bring it in, and what stays out of scope and why;
   - the metric, when the feature has its own, and how it is measured;
   - the assumptions, risks, and open questions.

   A topic is complete when its answer is concrete enough to write the section it feeds. When the idea does not fit one feature, propose splitting it into several feature PRDs and continue with the one the user picks. On an update, scope and validate the change per reconcile.md. Done when the quality gate in discovery.md passes, or the change is scoped and validated.

4. **Validate.** Group the requirements under their priority. Mark unknowns as assumptions or open questions instead of inventing them. Done when every requirement carries a priority and an order, every Later item what would bring it in, and every Out of Scope item its reason.

5. **Draft.** Load [quality.md](quality.md) · the metadata and link forms, the review checklist, and the reread. Write the feature PRD in the form Output format states, checked against Rules and the review checklist. Done when every check passes; a failed check is fixed and run again.

6. **Write and reread.** Write `docs/features/<feature-slug>/prd.md`, then reread it per quality.md. Done when the reread passes.

7. **Report.** Report the path and, in one to three sentences, the requirement set the feature carries — on an update, what the edit moved — with any question left open. Name the content that should become durable project knowledge, as a recommendation: stable product context for the project PRD, permanent architectural decisions for an ADR; update none of those documents. Never paste the document. Done when the report carries the path, the summary, and the recommendations.

## Output format

The feature PRD opens with the title `# Feature PRD: <Feature Name>` and the metadata list, then these sections, each written as `## <title>` in this order. Metric, Assumptions & Risks, and Open Questions are optional and removed when they have nothing to record; a priority subsection is removed when it has no requirements, and Later when nothing waits for a later release.

1. **Context:** the product objective this feature serves, in one or two sentences.
2. **Problem:** the pain, who has it, the evidence behind it or an explicit hypothesis, and why it is worth solving now.
3. **Scope:** the subsections `### P0` (the feature does not ship without it), `### P1` (a significant improvement that ships in this release, though a workaround exists), and `### P2` (a low-impact improvement, the first cut when time runs short), each holding `- FR-<N>: <requirement, as user-visible behavior>` lines from most to least important to the user; then `### Later` with `- <what waits> — <what would bring it in>` lines, and `### Out of Scope` with `- <what is left out> — <why it is out>` lines. A new feature PRD numbers its requirements from `FR-1`.
4. **Metric:** `- <the metric> — <a target the user supplied, or TBD> — <how it is measured>`, when the feature has its own measurable impact.
5. **Assumptions & Risks:** `- Assumption: <what is taken as true; if wrong, the plan changes>` and `- Risk: <what could invalidate the feature> — <mitigation>` lines.
6. **Open Questions:** one `- [ ] <question with no safe default>` line per question.
7. **References:** related documents that exist, such as the project PRD.
8. **Sources:** the files and URLs the user supplied, and the brief and brainstorm used.

## Rules

- The feature PRD never carries positioning, roadmap, architecture, detailed technical contracts, implementation tasks, release plans, tracker user stories, or references to another skill.
- The unit of planning is one feature.
- A metric carries a target only when the user supplied one.
- The document ends at approval.
