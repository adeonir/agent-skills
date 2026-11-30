Use this template as written:
<!--
PRD skeleton. Remove a priority subsection that has no requirements, and Later when nothing waits for a later release. Delete every comment and replace every square-bracket slot before writing the file.

ALWAYS use this exact template structure.
-->

# PRD: [Product Name]

- Created: [YYYY-MM-DD]
- Updated: [YYYY-MM-DD]

## Problem

[The pain, who has it, how they cope today, the evidence behind it (or an explicit hypothesis), and why it is worth solving now.]

## Audience

- [User profile]: [context and main use cases]

## Expected Outcome

[What changes for the user once the problem is solved.]

- Primary metric: [the one metric that defines success] — [a number the user supplied, the target in words, or TBD] — [how it is measured]

## Scope

### P0

- FR-[N]: [requirement, as user-visible behavior]

### P1

- FR-[N]: [requirement]

### P2

- FR-[N]: [requirement]

### Later

<!-- Optional: only when something waits for a later release. -->

- [What waits for a later release] — [what would bring it in]

### Out of Scope

- [What is left out] — [why it is out]

## Non-Functional Requirements

- NFR-[N]: [non-functional requirement: performance, security, accessibility, privacy, in words or with a number the user supplied]

## Assumptions & Risks

- Assumption: [what is taken as true; if wrong, the plan changes]
- Risk: [what could invalidate the project] — [mitigation]

## Open Questions

- [ ] [Question with no safe default]

## References

<!-- One link per line to a related document that exists, such as the Design Doc, an ADR, or research: the repository path as the link text and the path relative to this document as the target. Write a URL bare. Write `- None` when none exists. -->

- [[repository path]]([path relative to this document])

## Sources

<!-- One link per line to a file the user supplied as input: the repository path as the link text and the path relative to this document as the target. Write a URL bare. Write `- None` when none was supplied. -->

- [[repository path]]([path relative to this document])

MUST NOT contain: architecture, tech stack, framework or deployment choices, API contracts, database schema, or UI components — those belong to the Design Doc or ADR; nor strategic positioning (brand personality, anti-references) — that lives in PRODUCT; nor conversation narrative ("as discussed", "we agreed", "the user confirmed").
