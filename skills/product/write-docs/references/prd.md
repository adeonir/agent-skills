# PRD

Creates or updates `docs/product/PRD.md`, the product's requirements: problem, audience, expected outcome, scope, and non-functional requirements.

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

1. **Check the disk.** Look for `docs/product/PRD.md`. Absent, the run creates the PRD; present, the run updates the requested parts. Done when the run is named a create or an update.

2. **Read the context.** Load [discovery.md](discovery.md) · the reading of project files, the upstream files, the interview, and the critical review. Find the brief and the brainstorm, and read them through `## Upstream Files` below. Read `PRODUCT.md` when it exists, for the audience and purpose facts it confirms; carry none of its positioning into the PRD. On an update, load [reconcile.md](reconcile.md) · what an update reads, changes, and keeps, and read the PRD. Done when every file found is read and what it supplies is listed.

3. **Discover.** On a create, run the topics under `## Topics` for what the files read in Step 2 do not supply. On an update, scope and validate the change per reconcile.md. Done when the quality gate in discovery.md passes, or the change is scoped and validated.

4. **Validate.** Point out the risks and weak spots discovery surfaced. Push back on scope that is not realistic, and propose cuts when it is ambitious ("How much does the user need X?"). The PRD does not generate or choose alternatives. Name the hypotheses that need evidence before or during implementation. Done when every requirement carries a priority and an order, every Later item what would bring it in, every Out of Scope item its reason, and the hypotheses are named.

5. **Draft.** Load [quality.md](quality.md) · the metadata and link forms, the review checklist, and the reread. Write the PRD in the form Output format states, checked against Rules and the review checklist. Done when every check passes; a failed check is fixed and run again.

6. **Write and reread.** Write `docs/product/PRD.md`, then reread it per quality.md. Done when the reread passes.

7. **Report.** Report the path and, in one to three sentences, the expected outcome, the most important requirements, and the primary metric — on an update, what changed — with every open question or TBD still carried. Never paste the document. Done when the report carries the path and the summary.

## Upstream Files

The brief supplies the work as agreed, in one or two sentences per section; the PRD deepens it with evidence and requirements:

| Brief section | Supplies | Behavior |
|---|---|---|
| Background + Problem | Topic 1 — problem, current state | confirm; ask follow-ups for evidence |
| Objectives + Success Measures | Expected Outcome | confirm |
| Audience | Topic 2 — user profiles | confirm; ask follow-ups for use cases |
| Scope | Topic 3 — the deliverables to turn into requirements; Out of Scope | confirm; ask for priority and order |
| Constraints | Assumptions & Risks | confirm; ask about each `unconfirmed` line |
| Gaps | Open Questions | carry |

The brainstorm supplies the chosen direction:

| Brainstorm section | Supplies | Behavior |
|---|---|---|
| Context | Topic 1 — problem, motivation, current state | confirm; ask follow-ups only for evidence gaps |
| Constraints | Assumptions & Risks | confirm |
| Success Criteria | Expected Outcome | confirm |
| Decision | Topic 3 — what the chosen direction commits the product to | confirm |
| Trade-offs Accepted | Out of Scope; Risks when a trade-off rests on a fragile assumption | confirm |
| Key Assumption | Assumptions | carry |
| Open Questions | Open Questions | carry |

Run discovery for what the upstream files do not contain, such as the audience when no brief supplies it, the requirements with their priority and order, what waits for a later release, and the non-functional requirements.

## Topics

### Topic 1: Problem

**Opening questions:**

- What problem are you solving, and who has it?
- What evidence shows the problem exists?
- Why is it worth solving now?

**Ask follow-up when:**

- User describes symptoms, not root cause → "Why does this happen? What causes it?"
- No evidence → "What would convince you this is real? Have you talked to users?"
- Multiple problems mixed → "These sound like separate problems. Which one is primary?"
- User starts with solution → "What problem does this solution address? Let's start there."
- Current situation not described → "How do people cope with this today?"

**Complete when:**

- Problem can be stated in one clear sentence
- How people cope today is known or marked unknown
- Evidence exists or is explicitly marked as hypothesis
- Single primary problem identified (secondary problems noted separately)

### Topic 2: Users

**Opening questions:**

- Who uses this, and in what situation?
- What are the main things they need to do with it?

**Ask follow-up when:**

- "Everyone" or too broad → "Who is the *most* affected? Describe one specific person."
- Multiple user types → "Which profile is primary? What happens when their needs conflict?"
- Vague use cases → "Walk me through a concrete scenario."

**Complete when:**

- One to three concrete user profiles
- Main use cases are specific enough to derive requirements from

### Topic 3: Scope

**Opening questions:**

- What does the user need the product to do, and which priority does each item carry (P0, P1, or P2, as Output format defines them)?
- What waits for a later release, and what would bring it in?
- What does the product deliberately not do?
- What changes for the user once the problem is solved, and what could invalidate the project?

**Ask follow-up when:**

- Everything seems equally important → "If the user could have only one of these, which would it be?"
- Requirements cover only the path where everything works → "What does the user see when this fails, comes back empty, or hits a limit?" Record the answer as user-visible behavior, never as the mechanism behind it.
- Scope keeps expanding → "We started with X, now it's X+Y+Z. Should we narrow down?"
- Features without clear user connection → "Which user profile needs this? What problem does it solve for them?"
- No success measure → "What single metric would tell you this worked, and how is it measured?"
- Non-functional needs (performance, security, accessibility, privacy) not mentioned → "Does the product have non-functional requirements beyond its features?"

**Complete when:**

- Each requirement carries a priority and, within a priority, the requirements are ordered from most to least important to the user; each Later item says what would bring it in; each Out of Scope item carries a reason
- The expected outcome states what changes for the user
- A primary metric exists, with how it is measured, or is marked TBD
- Assumptions and risks are named

## Output format

The PRD opens with the title `# PRD: <Product Name>` and the metadata list, then these sections, each written as `## <title>` in this order. A priority subsection with no requirements is removed, and Later is removed when nothing waits for a later release.

1. **Problem:** the pain, who has it, how they cope today, the evidence behind it or an explicit hypothesis, and why it is worth solving now.
2. **Audience:** one `- <User profile>: <context and main use cases>` line per profile.
3. **Expected Outcome:** what changes for the user once the problem is solved, then `- Primary metric: <the one metric that defines success> — <a number the user supplied, the target in words, or TBD> — <how it is measured>`.
4. **Scope:** the subsections `### P0` (the product does not ship without it), `### P1` (a significant improvement that ships in this release, though a workaround exists), and `### P2` (a low-impact improvement, the first cut when time runs short), each holding `- FR-<N>: <requirement, as user-visible behavior>` lines from most to least important to the user; then `### Later` with `- <what waits> — <what would bring it in>` lines, and `### Out of Scope` with `- <what is left out> — <why it is out>` lines. A new PRD numbers its requirements from `FR-1`.
5. **Non-Functional Requirements:** `- NFR-<N>: <requirement>` lines for performance, security, accessibility, or privacy, stated without prescribing the mechanism ("search stays responsive on mobile networks", not "use Redis caching"), in words or with a number the user supplied.
6. **Assumptions & Risks:** a flat list of `- Assumption: <what is taken as true; if wrong, the plan changes>` and `- Risk: <what could invalidate the project> — <mitigation>` lines, including blockers outside the team.
7. **Open Questions:** one `- [ ] <question with no safe default>` line per question.
8. **References:** related documents that exist, such as the Design Doc, an ADR, or research.
9. **Sources:** the files and URLs the user supplied, and the brief and brainstorm used.

## Rules

- The PRD never carries architecture, tech stack, framework or deployment choices, API contracts, database schema, UI components, or technical dependencies — those belong to the Design Doc or an ADR.
- The PRD never carries strategic positioning: brand personality, anti-references, market differentiation, or a value proposition — those belong to PRODUCT.
- A section that presents implementation options for the reader to choose (microservices or monolith, SQL or NoSQL, REST or GraphQL) is a technical decision: move it to the Design Doc or an ADR and leave a reference.
- The brief's Budget, Timing, Approver, and Assets stay out; they are conditions of the work, not requirements.
- Rejected alternatives, Revision History, and the direction's name from a brainstorm stay out; carry only the confirmed problem, constraints, and criteria, as product requirements.
