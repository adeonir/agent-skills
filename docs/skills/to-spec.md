# To Spec

Turn agreed context into a specification of behavior, technical decisions, and tests, written for an implementing agent that reads only the spec.

## What It Does

```mermaid
flowchart TD
    A[Read context] --> B[Investigate code]
    B --> C[Settle open decisions]
    C -->|Answers open new decisions| G[Stop and name grill-me]
    C -->|Settled| D[Draft and self-check]
    D --> E[Save draft]
    E --> F[Ask whether to record new glossary terms]
```

| Phase | Output |
|-------|--------|
| Context | Intended outcome and constraints |
| Investigation | Grounded decisions, unverified claims marked, and the chosen test boundary |
| Open decisions | One round of questions on what changes user-visible behavior or scope, and on the test boundary when there is a choice; the run stops and lists any decision still open |
| Specification | Draft with problem statement, solution, expected behavior, out of scope, implementation decisions, testing decisions, further notes, and reference, checked against the context and the code |
| Save | One tracker issue with the `spec` label, returned with the numbers and test boundaries chosen without asking |

Every check in the spec runs with the existing code and what the spec delivers. The delivery ends at the code committed on the branch, so no check depends on anything that happens after it. The steps of a manual test stay out of the spec.

## Usage

```text
/to-spec turn this conversation into a specification
/to-spec write a spec of the agreed change from the supplied materials
/to-spec update the existing specification with these revised decisions
```

## Output

One tracker issue per spec, with the `spec` label. When the spec settles a term the glossary does not hold, it asks whether to record it through `domain-modeling`.

## Requirements

A configured Linear or GitHub tracker, reached through a connected tool or authenticated CLI. `domain-modeling` is optional, for recording terms.
