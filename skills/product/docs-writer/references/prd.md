# PRD — Product Requirements Document

Capture product requirements: problem, audience, expected outcome, scope, and non-functional requirements.

## Contents

- Scope
- Workflow
- PRD Template
- PRD Schema
- Guidelines
- Output

## Scope

Product requirements only: problem, audience, expected outcome, scope, and non-functional requirements. Never carries implementation content — no architecture, tech stack, UI components, API endpoints, or code-level decisions — nor strategic positioning (brand personality, anti-references). Architecture and implementation details belong to the Design Doc or ADR; positioning belongs to PRODUCT.

A section is a technical decision in disguise when it presents two implementation options and asks the reader to choose — microservices vs monolith, SQL vs NoSQL, REST vs GraphQL, framework choice, deployment topology. Move that decision to the Design Doc or an ADR and leave a reference here.

## Workflow

```text
check disk
├ PRD absent  → discovery → validation → drafting
└ PRD present → update requested parts (reconcile.md)
```

Check whether `docs/product/PRD.md` exists; see [discovery.md](discovery.md) `## Discovery or Update by Document State`. If absent, run the three phases below and use any confirmed brief or brainstorm as input. If present, update only the requested parts by following [reconcile.md](reconcile.md). Handle PRODUCT independently based on whether it exists.

### Phase 1: Discovery

Load [discovery.md](discovery.md) for the shared interview method and critical review.

Run these three phases when no PRD exists. Never assume context.

#### Read the Upstream Files

Apply [discovery.md](discovery.md) `## Finding Upstream Files` before interviewing. When neither a brief nor a brainstorm is found, run full discovery. When either is found, confirm its claims and ask only for missing PRD information.

The brief supplies the work as agreed, in one or two sentences per section; the PRD deepens it with evidence and requirements:

| Brief section | Supplies | Behavior |
|---|---|---|
| Background + Problem | Topic 1 — problem, current state | confirm; ask follow-ups for evidence |
| Objectives + Success Measures | Expected Outcome | confirm |
| Audience | Topic 2 — user profiles | confirm; ask follow-ups for use cases |
| Scope | Topic 4 — the deliverables to turn into requirements; Out of Scope | confirm; ask for priority and order |
| Constraints | Assumptions & Risks | confirm; ask about each `unconfirmed` line |
| Gaps | Open Questions | carry |

Leave Budget, Timing, Approver, and Assets out of the PRD; they are conditions of the work, not requirements.

The brainstorm supplies the chosen direction:

| Brainstorm section | Supplies | Behavior |
|---|---|---|
| Context | Topic 1 — problem, motivation, current state | confirm; ask follow-ups only for evidence gaps |
| Constraints | Assumptions & Risks | confirm |
| Success Criteria | Expected Outcome | confirm |
| Alternatives Considered + Decision | Topic 3 (when it runs), chosen-approach rationale | confirm |
| Trade-offs Accepted | Out of Scope; Risks when a trade-off rests on a fragile assumption | confirm |
| Key Assumption | Assumptions | carry |
| Open Questions | Open Questions | carry |

Present each supplied topic as an interpretation for the user to confirm or correct. Do not repeat its opening questions. Run discovery for information the upstream files do not contain, such as the audience when no brief supplies it, the requirements with their priority and order, what waits for a later release, and the non-functional requirements.

Do not copy rejected alternatives, Revision History, or the direction's name into the PRD. Carry only the confirmed problem, constraints, and criteria, expressed as product requirements.

The upstream files supply product intent. Codebase inspection supplies facts about current behavior. Each source is optional and independent.

#### Topic 1: Problem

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

#### Topic 2: Users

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

#### Topic 3: Market & Differentiation

**Used by PRODUCT, not the PRD** — run this topic only when writing PRODUCT in the same run. Skip it for a PRD-only run.

**Opening questions:**

- How do people solve this today? (existing tools, workarounds, competitors)
- What makes your approach different or better?
- Why hasn't this been solved yet? (timing, technology, market gap)

**Ask follow-up when:**

- "Nothing like this exists" → "How do people cope today? Even manual workarounds count."
- Crowded market → "With X, Y, Z already out there, why would someone switch to this?"
- Weak differentiator → "If a competitor copied this feature tomorrow, what would you still have?"
- Unaware of alternatives → name known alternatives and ask how the proposal compares

**Complete when:**

- Clear picture of how the problem is currently solved
- Differentiator is articulated beyond feature comparison
- User understands the competitive context

#### Topic 4: Scope

**Opening questions:**

- What does the user need the product to do, and is each item a blocker for shipping the product (P0), a significant improvement that ships in this release though a workaround exists (P1), or a low-impact improvement, the first cut when time runs short (P2)?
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

- Each requirement carries a priority (P0, P1, P2) and, within a priority, the requirements are ordered from most to least important to the user; each Later item says what would bring it in; each Out of Scope item carries a reason
- The expected outcome states what changes for the user
- A primary metric exists, with how it is measured, or is marked TBD
- Assumptions and risks are named

### Phase 2: Validation

Challenge what was learned.

1. **Challenge viability**: Point out risks and weak spots identified during discovery
2. **Question scope**: Is the scope realistic? If not, push back
3. **Suggest simplifications**: Propose cuts when scope is ambitious. "How much does the user need X?"
4. **Flag a fragile direction**: If the direction itself seems fragile after discovery, say so and recommend reopening the direction decision before specifying — the PRD does not generate or choose alternatives
5. **Define scope**: Give each requirement a priority, order requirements within a priority from most to least important to the user, record what waits for a later release under Later, and record exclusions under Out of Scope
6. **Identify hypotheses**: What assumptions need evidence before or during implementation?

### Phase 3: Drafting

1. Use the PRD template below.
2. Handle PRODUCT by following [product.md](product.md). If `PRODUCT.md` is absent, write it from the confirmed discovery facts. If it exists, update it by following [reconcile.md](reconcile.md). Do not replace supported positioning without new evidence.
3. Run [quality.md](quality.md).
4. Write each document to its path, then reread each per [quality.md](quality.md) `## Reread`.
5. **Report.** Report each path and, for the PRD, its expected outcome, most important requirements, and primary metric in one to three sentences — on an update, what changed — with every open question or TBD still carried. The documents themselves stay out of the reply.

**Drafting notes:**

- Market & differentiation content, and any value proposition, go to PRODUCT, not PRD
- Requirements sit under the subsection of their priority; remove a priority subsection that has none
- Each requirement under P0, P1, and P2 carries an `FR-N` ID, and each non-functional requirement an `NFR-N` ID. A new requirement takes the next unused number. Never renumber or reuse an ID, even when numbers run out of order. Later and Out of Scope items carry no ID
- Later lists what waits for a later release, each with what would bring it in; Out of Scope lists what never enters, each with the reason for exclusion
- Non-functional requirements state the requirement without prescribing the mechanism ("search stays responsive on mobile networks", not "use Redis caching"). Add a number only when the user supplies one; otherwise keep the requirement in words
- Assumptions & Risks is a flat list; each risk carries its mitigation
- Out-of-team blockers enter Assumptions & Risks; technical dependencies belong in the Design Doc

## PRD Template

For a new document, read `<this-skill>/assets/prd.template.md`, copy its exact structure, remove every comment, and replace every square-bracket slot. For an existing document, follow [reconcile.md](reconcile.md); use the template only to check structure and never copy it over unchanged content.

## PRD Schema

The sections of the template:

| Section | Content | Discovery Source |
|---------|---------|-----------------|
| Problem | The pain, who has it, how they cope today, evidence, why it is worth solving | Topic 1: Problem |
| Audience | User profiles and main use cases | Topic 2: Users |
| Expected Outcome | What changes for the user and one primary metric with how it is measured | Topic 1: Problem, Topic 4: Scope |
| Scope | Requirements with an `FR-N` ID, grouped under P0, P1, and P2, from most to least important within a priority, then Later and Out of Scope | Topic 4: Scope |
| Non-Functional Requirements | Performance, security, accessibility, or privacy needs, each with an `NFR-N` ID, in words or with a supplied number | Topic 4: Scope |
| Assumptions & Risks | What is assumed and what could invalidate the project, with mitigations | Validation phase |
| Open Questions | Unresolved questions as a checklist | Validation phase |
| References | Links to related documents that exist | All phases |
| Sources | Links to the files the user supplied as input, and the brief and brainstorm used | All phases |

Topic 3 (Market & Differentiation) supplies PRODUCT, not the PRD.

## Guidelines

- Complete discovery before writing a new PRD. For an existing PRD, update only the requested parts.
- Challenge weak claims during discovery, validation, and updates.
- Mark unknowns as TBD rather than inventing constraints or numbers
- Discover PRODUCT if absent. Update only the requested parts if present.
- Record a reason for exclusion on every Out of Scope item, and what would bring it in on every Later item
- Reference only documents that exist; write `- None` when none exists

## Output

- PRD: `docs/product/PRD.md`
- PRODUCT: `PRODUCT.md`
