# Write Docs

Product and technical documents through guided discovery, from requirements to decisions.

## What It Does

```mermaid
flowchart TD
    T[Trigger] --> R{Document type}
    R -->|PRD| P[docs/product/PRD.md]
    R -->|PRODUCT| PM[PRODUCT.md]
    R -->|Design Doc| D[docs/product/design-doc.md]
    R -->|ADR| A[docs/adr/NNN-slug.md]
    R -->|Feature PRD| FP[docs/features/feature-slug/prd.md]
    R -->|Feature design doc| FD[docs/features/feature-slug/design-doc.md]
    D -.->|ADR candidates in the report| A
    A -.->|ADR-NNN on the stack item| D
```

Every document is created through discovery when absent, or updated in the requested parts only when present.

| Type | Output |
|------|--------|
| **PRD** | `docs/product/PRD.md`: problem, audience, expected outcome, prioritized requirements, non-functional requirements, assumptions and risks |
| **PRODUCT** | `PRODUCT.md`: register, audience posture, purpose and differentiation, personality, anti-references, design principles |
| **Design Doc** | `docs/product/design-doc.md`: stack, architecture, infra, and how the design meets each non-functional requirement; the report names the stack choices that warrant an ADR |
| **ADR** | `docs/adr/<NNN>-<slug>.md`: one decision with its context, consequences, and status; a record of a stack choice adds its ID to the Design Doc |
| **Feature PRD** | `docs/features/<feature-slug>/prd.md`: the focused requirements of one feature |
| **Feature design doc** | `docs/features/<feature-slug>/design-doc.md`: the technical design of one feature, complete enough to implement from |

## Usage

```text
create PRD for my project
create PRODUCT.md with the positioning for my project
create a feature PRD for saved searches
write a feature design doc for bulk export
create the feature PRD and design doc for team invitations
create design doc for my project
create ADR for switching from REST to gRPC
write requirements for the new feature
update design doc with new component
```

## Output

```text
PRODUCT.md
docs/product/PRD.md
docs/product/design-doc.md
docs/adr/<NNN>-<slug>.md
docs/features/<feature-slug>/prd.md
docs/features/<feature-slug>/design-doc.md
```

## FAQ

**Q: When should I use an ADR vs a Design Doc, and how are they linked?** A: Use the Design Doc for the stack and architecture, with one line of reasoning per stack choice. When a stack choice has real trade-offs, the Design Doc report names it as an ADR candidate. Recording it as an ADR adds `ADR-NNN` to the stack item and links the ADR back to the Design Doc Stack section.

**Q: How do I record decisions found in project documents?** A: Ask for an ADR. The skill scans `PROJECT.md`, the PRD, and the Design Doc for qualifying decisions that have no ADR. Each decision gets its own ADR.

**Q: How does PRODUCT relate to the PRD?** A: PRODUCT records what the product is and stands for. The PRD records what the product does. Each is written on its own; when the other exists, the skill reads it as context so it does not ask the same questions again.

**Q: What happens when I run the skill for an existing document?** A: The skill reads the existing document and reviews only the requested change. It keeps every section outside the change and never renumbers a requirement ID.

**Q: Can a feature have a PRD, a design doc, or both?** A: Yes. When both are requested, the feature PRD is written first and the design doc references it without duplicating its content.

**Q: How do the documents use the glossary?** A: When the project has a `GLOSSARY.md`, every document uses its terms. When the glossary lists contexts, the Design Doc also records which modules implement each one, how they communicate, and where terms are translated.

**Q: What if there is no PRD when starting a Design Doc?** A: Design Doc discovery runs without it and gathers the product context the Overview needs. When `docs/product/PRD.md` exists, the skill reads it for context and cites it in References.

**Q: What content stays out of each document?** A: PRODUCT carries positioning and no requirements. The PRD carries the product specification and no architecture, stack, APIs, or UI components. The Design Doc carries the technical foundation and cites the PRD instead of copying it. An ADR carries one decision. Content relevant to two documents stays in the one that owns the subject, and the other links to it.

**Q: What happens when a decision recorded in an ADR is replaced?** A: A new ADR records the replacement and the prior ADR is marked superseded. An ADR can still be updated when its record needs correction or clarification.
