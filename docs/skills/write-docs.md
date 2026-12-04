# Write Docs

Generates structured product and technical documents through guided discovery.

## What It Does

```mermaid
flowchart TD
    T[Trigger] --> R{Document type}
    R -->|Project PRD or PRODUCT| PD[Project-doc flow]
    R -->|Feature PRD| FP[Feature PRD flow]
    R -->|Feature Design Doc| FR[Feature Design Doc flow]
    R -->|Design Doc| DD[Design Doc workflow]
    R -->|ADR| ADR[ADR workflow]
    R -->|Archive feature| AR[Select feature folders]
    PD -->|discover if absent, update if present| P[PRD.md]
    PD -->|discover if absent, update if present| PM[PRODUCT.md]
    DD -->|discover if absent, update if present| D[design-doc.md]
    ADR --> A[adr/NNN-slug.md]
    FP --> FPM[.artifacts/features/feature-slug/prd.md]
    FR --> FRM[.artifacts/features/feature-slug/design-doc.md]
    AR --> ARM[.artifacts/archive/features/created-feature-slug/]
    D -.->|extract decision| ADR
```

| Type | Output |
|------|--------|
| **Project PRD** | `PRD.md`, from a three-phase discovery when absent, or with only the requested parts updated when present |
| **Feature PRD** | `.artifacts/features/<feature-slug>/prd.md`, from a focused discovery, or with only the requested parts updated when present |
| **Feature Design Doc** | `.artifacts/features/<feature-slug>/design-doc.md`, from a design discovery, or with only the requested parts updated when present |
| **PRODUCT** | `PRODUCT.md`, from discovery when absent, or with only the requested parts updated when present |
| **Design Doc** | `design-doc.md`, from discovery (3 topics) and drafting when absent, or with only the requested parts updated when present |
| **ADR** | `adr/NNN-slug.md`, from context, validation, and drafting, or with the requested update applied |
| **Archive feature** | each feature folder picked from a multi-select list, moved whole to `.artifacts/archive/features/<created>-<feature-slug>/` |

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
upload the feature PRD to the Linear issue
update design doc with new component
archive the saved searches feature
```

## Output

Project documents are saved at the project root and by category under `docs/`:

```text
PRODUCT.md
docs/product/PRD.md
docs/product/design-doc.md
docs/adr/<NNN>-<slug>.md
```

Feature documents are artifacts:

```text
.artifacts/features/<feature-slug>/prd.md
.artifacts/features/<feature-slug>/design-doc.md
.artifacts/archive/features/<created>-<feature-slug>/
```

Project documents live under `docs/` and ADRs remain permanent records under `docs/adr/`. Feature PRDs and feature design docs live under `.artifacts/features/`; the archive operation moves a whole feature folder to `.artifacts/archive/features/` when it is no longer active.

When the repository's `tracker.kind` git setting is `linear`, the conversation carries a Linear issue, and the Linear MCP server is connected, a feature PRD or feature design doc can live as a document on that issue, titled `PRD: <Feature Name>` or `Design Doc: <Feature Name>`, with no metadata list and no `## Sources` section. An upload request moves the local file to the issue and deletes it after the document reads back intact. Later edits go to the document on the issue.

## Requirements

The Linear MCP server is optional. Without it, feature documents stay under `.artifacts/features/`.

## FAQ

**Q: When should I use an ADR vs a Design Doc, and how are they linked?** A: Use the Design Doc for the stack and architecture, with one line of reasoning per stack choice. When a stack choice has real trade-offs, create a numbered ADR with one decision, add `ADR-NNN` to the stack item, and link the ADR back to the Design Doc Stack section.

**Q: How do I record decisions found in project documents?** A: Start an ADR workflow. The Context phase scans `PROJECT.md`, the PRD, and the Design Doc for qualifying decisions that have no ADR. Create one ADR for each decision.

**Q: How does PRODUCT relate to the PRD?** A: PRODUCT records what the product is and stands for. The PRD records what the product does. Discovery can produce both documents for a new product. Later changes can update either document on its own.

**Q: What happens when I run the skill for an existing PRD, PRODUCT, or Design Doc?** A: The skill reads the existing document and reviews only the requested change. After writing, it states what changed and where. The skill never silently replaces existing work.

**Q: Can a feature have a PRD, a design doc, or both?** A: Yes. When both are requested, the feature PRD is written first and the design doc references it without duplicating its content.

**Q: How is the Design Doc sized?** A: Keep the Design Doc as short as the design allows. A small service can use one page. Add content only when a decision needs it.

**Q: What if the user has no PRD when starting a Design Doc?** A: Start Design Doc discovery without a PRD. If `docs/product/PRD.md` exists, read it for product context and cite it in References. If no PRD exists, gather the required product context during the Overview & Stack topic.

**Q: What content stays out of each document?** A: PRODUCT carries strategic positioning and no requirements or technical content. The PRD carries the product specification and no architecture, tech stack, APIs, UI components, or framework choices. The Design Doc carries the technical foundation and cites the PRD instead of copying its prose. An ADR carries one decision. Content relevant to two documents stays in the one that owns the subject, and the other links to it.

**Q: What happens when a decision recorded in an ADR is replaced?** A: Create a new ADR and mark the prior ADR as superseded. An ADR can still be updated when its record needs correction or clarification.
