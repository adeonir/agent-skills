# Feature design doc

Creates or updates `docs/features/<feature-slug>/design-doc.md`, the technical design of one feature and the decisions it settles.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Check the disk
- [ ] Step 2: Read the context
- [ ] Step 3: Discover
- [ ] Step 4: Draft
- [ ] Step 5: Write and reread
- [ ] Step 6: Report
```

1. **Check the disk.** Name the feature in a short kebab-case slug and look for `docs/features/<feature-slug>/design-doc.md`. Absent, the run creates it; present, the run updates the requested parts. Done when the slug is set and the run is named a create or an update.

2. **Read the context.** Load [discovery.md](discovery.md) · the reading of project files, the interview, and the critical review. Read `docs/features/<feature-slug>/prd.md` first when it exists and use it as the feature context, along with any PRD the user supplies. Read the project Design Doc, the ADRs, and other repository documents only for context. On an update, load [reconcile.md](reconcile.md) · what an update reads, changes, and keeps, and read the feature design doc. Done when every file found is read.

3. **Discover.** On a create, run focused discovery, two or three opening questions per topic, for what will be built, the proposed solution with its data changes and contracts, the alternatives weighed and the cost of the solution, the rollout, and the tests. A topic is complete when its answer is concrete enough to write the section it feeds. Carry every decision and detail a supplied report or source settles into the Proposed Solution. On an update, scope and validate the change per reconcile.md. Done when the quality gate in discovery.md passes, or the change is scoped and validated.

4. **Draft.** Load [quality.md](quality.md) · the metadata and link forms, the review checklist, and the reread. Write the feature design doc in the form Output format states, checked against Rules and the review checklist. Done when every check passes; a failed check is fixed and run again.

5. **Write and reread.** Write `docs/features/<feature-slug>/design-doc.md`, then reread it per quality.md. Done when the reread passes.

6. **Report.** Report the path and, in one to three sentences, the design the document settles — on an update, what the edit moved — with any TBD left open. Name the content that should become durable project knowledge, as a recommendation: stable technical context for the project Design Doc, permanent architectural decisions for an ADR; update none of those documents. Never paste the document. Done when the report carries the path, the summary, and the recommendations.

## Output format

The feature design doc opens with the title `# Feature Design Doc: <Feature Name>` and the metadata list, then these sections, each written as `## <title>` in this order. Alternatives & Trade-offs, Rollout, Tests, and the subsections Data Changes and Contracts are optional and removed when they have nothing to record.

1. **Context:** a summary of what will be built.
2. **Proposed Solution:** the flow, the components involved, and what changes in the system, with every decision taken and its reason, in enough detail for a new session to implement from this document alone; then `### Data Changes` with schema changes and migrations, and `### Contracts` with the APIs, events, and interfaces between parts of the system.
3. **Alternatives & Trade-offs:** `- **Cost of this solution:** <what going ahead gives up>` and one `- **<Alternative not selected>:** <the reason>` line per alternative, when a real alternative was weighed or the solution has a relevant cost.
4. **Rollout:** the feature flag, gradual migration, or rollback, when the release needs more than shipping directly.
5. **Tests:** what is tested beyond the project standard.
6. **References:** related documents that exist, such as the feature PRD or an ADR.
7. **Sources:** the files and URLs the user supplied.

## Rules

- The feature design doc never carries goals, non-goals, a scope list, requirements, acceptance criteria, edge-case lists, a task list, tracker user stories, an implementation sequence, or content repeated from the feature PRD: its context, problem, scope, metric, assumptions, risks, or open questions.
- Error handling enters only where the design decides it; a hypothetical case never becomes a rule.
- The document ends at approval.
