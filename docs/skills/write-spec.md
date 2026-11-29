# Write Spec

Turn agreed context into a specification of behavior, technical decisions, and tests, written for an implementing agent that reads only the spec.

## What It Does

```mermaid
flowchart TD
    A[Read context] --> B[Investigate code]
    B --> C[Settle open decisions]
    C --> D[Draft spec]
    D --> E[Save draft]
    E --> F[Review saved spec]
    F -->|Corrections| D
```

| Phase | Output |
|-------|--------|
| Context | Intended outcome and constraints |
| Investigation | Grounded decisions, unverified claims marked, and a recommended test boundary |
| Open decisions | Each open decision answered, delegated by the user, or recorded in Notes |
| Specification | Draft spec with problem, current state, decision, behavior, out of scope, implementation and testing decisions, notes, and references |
| Save | One tracker issue with the `spec` label, or one file in `docs/specs/` |
| Review | User-approved spec, with the test boundary confirmed |

## Usage

```text
/write-spec turn this conversation into a specification
/write-spec specify the agreed change from the supplied materials
/write-spec update the existing specification with these revised decisions
```

## Output

One spec per unit of work. With a configured tracker, the spec is an issue with the `spec` label. Without one, the spec is `docs/specs/NNN-<title-in-kebab-case>.md`, where `NNN` is the next three-digit number in the folder.

## Requirements

None. A connected tracker tool or authenticated CLI is used when the project configures one.
