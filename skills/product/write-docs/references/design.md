# Design Doc

Creates or updates `docs/product/design-doc.md`, the project's technical foundation and the reasons behind its stack, as short as the design allows.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Check the fit and the disk
- [ ] Step 2: Read the context
- [ ] Step 3: Discover
- [ ] Step 4: Draft
- [ ] Step 5: Write and reread
- [ ] Step 6: Report
```

1. **Check the fit and the disk.** Look for `docs/product/design-doc.md`: present, the run updates the requested parts; absent, the run creates it. Before a create, when the work is a trivial fix, has no meaningful technical choice (no stack, no architecture decision), or is too early to commit to a technical direction, report that a Design Doc does not fit yet and stop. Done when the run is named a create or an update, or stopped with its reason.

2. **Read the context.** Load [discovery.md](discovery.md) · the reading of project files, the interview, and the critical review. Read `docs/product/PRD.md` when it exists, for context only: its Problem and Scope inform the Overview, and its non-functional requirements are the ones the design must meet. Read the ADRs under `docs/adr/` to know which stack choices already carry a record. On an update, load [reconcile.md](reconcile.md) · what an update reads, changes, and keeps, and read the Design Doc; the change is a stack choice, a component, or a structure that no longer matches the implementation. Done when every file found is read.

3. **Discover.** On a create, run the topics under `## Topics`; with no PRD, gather the product context the Overview needs in Topic 1. On an update, scope and validate the change per reconcile.md, and report a change that conflicts with a linked ADR. Done when the quality gate in discovery.md passes, or the change is scoped and validated.

4. **Draft.** Load [quality.md](quality.md) · the metadata and link forms, the review checklist, and the reread. Write the Design Doc in the form Output format states, checked against Rules and the review checklist. Done when every check passes; a failed check is fixed and run again.

5. **Write and reread.** Write `docs/product/design-doc.md`, then reread it per quality.md. Done when the reread passes.

6. **Report.** Report the path and, in one to three sentences, the stack and architecture the document records — on an update, what changed — with any TBD. Name every Stack item without `ADR-NNN` whose choice has real trade-offs, affects people beyond the authors, or will be needed by future engineers without the full Design Doc, as an ADR candidate. Never paste the document. Done when the report carries the path, the summary, and the candidates.

## Topics

### Topic 1: Overview & Stack

**Opening questions:**

- What is being built, and what does the system do in one paragraph?
- Which technologies were chosen for each layer, and why?

**Ask follow-up when:**

- Scope vague → "Where does this system stop?"
- A choice has no reason → "Why this over the alternatives?"
- A choice has real trade-offs → note it as an ADR candidate for the report

**Complete when:** the system fits in one paragraph and every stack item has a one-line justification.

### Topic 2: Architecture, Data & Integrations

**Opening questions:**

- What are the modules or layers, how do they communicate, and where does each responsibility live?
- Which main entities, relationships, and external services does the design depend on?

**Ask follow-up when:**

- Components ungrouped → "What does this own?"
- A component built in-house does not set the product apart → "Would an existing product or library do this?"
- The design is a list of tech with no shape → "How do the pieces relate?"
- The glossary lists contexts → "Which modules implement each context, how do related contexts communicate, and where is a term of one translated into the other's?"
- An external service is named → "What happens when it fails?"

**Complete when:** the design can be drawn as a component or system-context sketch, the main entities and integrations are named to the depth the decisions require, no more, and each context the glossary lists has its modules.

### Topic 3: Infra, Non-Functional Requirements & Conventions

**Opening questions:**

- Where does the system run, in which environments, and how does a change reach production?
- Which non-functional requirements shape the design, and how are they met?

**Ask follow-up when:**

- A requirement is named but has no design impact → drop it
- A requirement matters but lacks detail → "How does it change the design?"
- Conventions are not documented elsewhere → ask for the folder structure, code patterns, and testing approach

**Complete when:** hosting, environments, and CI/CD are stated, and each non-functional requirement that shapes the design has a way to be met.

## Output format

The Design Doc opens with the title `# Design Doc: <Project Name>` and the metadata list, then these sections, each written as `## <title>` in this order. Data Model, External Integrations, and Conventions are optional and removed when no decision needs them. Every diagram is Mermaid.

1. **Overview:** one paragraph on the system and what it does, then a system-context or component diagram.
2. **Stack:** one `- **<Layer>:** <technology> — <one-line justification>` line per layer, ending in ` (ADR-NNN)` when an ADR records the choice.
3. **Architecture:** the modules or layers, how they communicate, and where each responsibility lives, and why a component is built in-house when an existing product would do its job, with an ER or sequence diagram when relationships or flows are non-trivial. When the glossary lists contexts, also the modules that implement each one, how related contexts communicate, and where a term of one is translated into the other's.
4. **Data Model:** the main entities and their relationships.
5. **External Integrations:** one `- **<Service>:** <use, and behavior on failure>` line per service.
6. **Infra & Deploy:** the lines `- **Hosting:**`, `- **Environments:**`, and `- **CI/CD:**`.
7. **Non-Functional Requirements:** one `- **<requirement, in a few words>:** <how the design meets it>` line per PRD non-functional requirement that shapes the design.
8. **Conventions:** the folder structure, code patterns, or testing approach not documented elsewhere.
9. **References:** related documents that exist, such as the PRD and the ADRs.
10. **Sources:** the files and URLs the user supplied.

## Rules

- The Design Doc never carries product KPIs, personas, journey walkthroughs, product framing ("users will love...", "this drives engagement..."), or restated PRD prose: cite the PRD and name its requirements in a few words.
- The full trade-offs of a stack choice belong in its ADR, never in the Design Doc.
- The Design Doc is not a full technical specification: testing, observability, and backups enter only when they affect the design.
