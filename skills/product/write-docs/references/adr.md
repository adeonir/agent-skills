# ADR

Creates or updates one architecture decision record under `docs/adr/`, with its status, context, decision, consequences, and references.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Read the context
- [ ] Step 2: Select the decision
- [ ] Step 3: Discover
- [ ] Step 4: Number
- [ ] Step 5: Draft
- [ ] Step 6: Write and reread
- [ ] Step 7: Link the Design Doc
- [ ] Step 8: Report
```

1. **Read the context.** Load [discovery.md](discovery.md) · the reading of project files, the interview, and the critical review. Read the existing ADRs under `docs/adr/`. When the user names an existing ADR, the run updates it: load [reconcile.md](reconcile.md) · what an update reads, changes, and keeps, read that ADR, and scope the requested change. Done when the existing ADRs are read and the run is named a create or an update.

2. **Select the decision.** On an update, the decision is the record's own; skip to Step 3. On a create, scan the sources below for decisions with no ADR:

   | Source | Where decisions hide |
   |--------|---------------------|
   | `PROJECT.md`, when it exists | `## Decisions` entries not yet recorded as ADRs |
   | `docs/product/design-doc.md` | `## Stack` items without an `ADR-NNN` |
   | `docs/product/PRD.md` | Constraints, non-functional requirement rationale, research notes |

   Keep a candidate only when it is an architecture decision future engineers will need to understand — a technology choice, an integration pattern, a data model shape, a deprecation, or a migration strategy — and not trivial, still being explored, or implementation detail (naming, file layout, formatting). When the request names the decision, select it; otherwise list the candidates and ask which one this ADR records. A source holding several decisions yields one ADR per decision. Ask whether the new ADR supersedes an existing one. Done when one decision is selected and the superseded ADR, if any, is named.

3. **Discover.** Run the topic under `## Topic`. On an update, scope and validate the change per reconcile.md. Done when exactly one decision is named, the forces behind it are documented, the response is stated, and the material consequences are identified; missing information returns to the topic rather than being drafted around.

4. **Number.** On a create, take the next ID after the highest file in `docs/adr/`, zero-padded to three digits (`001`, `002`, ...). The file name uses the bare ID and the slug (`001-use-postgres`); the title uses the prefix (`ADR-001`). An update keeps the record's number. Done when the ID and the slug are set.

5. **Draft.** Load [quality.md](quality.md) · the metadata and link forms, the review checklist, and the reread. Write the ADR in the form Output format states, checked against Rules and the review checklist. A new ADR takes `Status: proposed`; an update keeps the status unless the requested change includes one. Done when every check passes; a failed check is fixed and run again.

6. **Write and reread.** Write `docs/adr/<NNN>-<slug>.md`, then reread it per quality.md. When the ADR supersedes another, set that ADR's `Status:` to `superseded by ADR-<NNN>` and its `Updated:` to the current date. Done when the reread passes and the superseded record names its replacement.

7. **Link the Design Doc.** When the ADR records a choice in the Design Doc's `## Stack`, append ` (ADR-<NNN>)` to that stack item and set the Design Doc's `Updated:` to the current date. Done when the stack item carries the ID, or no stack item is involved.

8. **Report.** Report the ADR's path, its ID, and the decision it records in one to three sentences — on an update, what the record now says differently — plus any TBD it carries and any other file the run changed. Never paste the record. Done when the report carries the path, the ID, and the summary.

## Topic

**Opening questions:**

- What is the decision being recorded?
- What forces (technical, business, regulatory, team) made this decision necessary now?
- What becomes easier or more difficult because of this decision?

**Ask follow-up when:**

- Multiple decisions appear → "These look like separate decisions. Should we split them?"
- The reason is unclear → "Which force or constraint made this response appropriate?"
- No alternative mentioned → "What else was considered, and why was it not chosen?"
- Consequences omit material costs → "What becomes harder or riskier because of this decision?"
- Decision is vague → "Stated as a positive imperative, what will we do? 'We will X' or 'We will not X'."

## Output format

The ADR opens with the title `# ADR-<NNN>: <the decision as an affirmative imperative>`, such as "Use Postgres as the primary database", and the metadata list with `- Status: <status>` as its first item, then these sections, each written as `## <title>` in this order. Alternatives Considered is removed when no real alternative was weighed. The ADR fits on one page.

1. **Context:** the issue and the forces that motivate or constrain the decision, named in the first sentence and value-neutral.
2. **Decision:** the response, in active voice as "We will ..." or "We will not ...", and nothing else.
3. **Alternatives Considered:** one `- **<Alternative not selected>:** <the reason>` line per alternative.
4. **Consequences:** what becomes easier or more difficult, and the risks or constraints the decision introduces, without forced positive, negative, and neutral subsections.
5. **References:** related documents that exist: project documents, other ADRs, external documentation; the Design Doc's Stack section when the ADR records a stack choice; `PROJECT.md` when the decision came from it.
6. **Sources:** the files and URLs the user supplied.

The status is one of `proposed` (drafted and awaiting review), `accepted` (approved and in effect), `deprecated` (no longer recommended, not replaced), or `superseded by ADR-<NNN>` (replaced by the linked ADR). `proposed` moves to `accepted`; `accepted` moves to `deprecated` or `superseded`.

## Rules

- One decision per ADR. A draft with several "We will..." statements on distinct concerns splits into several ADRs.
- The title and the slug name the decision with the same words.
- Context states the forces and stops: it never argues for the outcome, re-introduces the product, or lists the alternatives.
- The Decision never carries rationale, implementation planning, or product scope: rationale belongs in Context, planning in the tracker or the Design Doc, scope in the PRD.
- Monitoring criteria, confirmation steps, and follow-up actions belong in the issue tracker.
- External facts such as vendor pricing or provider capabilities carry the date they were valid for and stay verifiable.
- A replaced decision gets a new ADR; an existing ADR is updated only to correct or clarify its record.
