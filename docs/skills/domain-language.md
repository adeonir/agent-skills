# Domain Language

Keep one canonical term per domain concept and write each resolution into the project's glossary.

## What It Does

```mermaid
flowchart TD
    T[Term in question] --> L[Locate glossary]
    L --> R[Read it]
    R --> W{Work the term}
    W -->|Conflict| C[Name both meanings, ask which holds]
    W -->|Fuzzy or overloaded| S[Propose one canonical term]
    W -->|Relationship| E[Test with a concrete scenario]
    W -->|Behavior claim| X[Check the code]
    C --> U[Update the glossary]
    S --> U
    E --> U
    X --> U
```

| Phase | Output |
|-------|--------|
| Locate | Target glossary: the root `GLOSSARY.md`, the glossary of one context when the project is split, or none yet |
| Work the term | Resolved term, after conflicts are challenged, vague words sharpened, edge cases probed, and the code cross-checked |
| Write | Edited glossary, updated as soon as the term resolves |

## Usage

```text
we call these customers and clients interchangeably, which one is right
what should we name this concept
rename "account" to "customer" in the glossary
the code says "order" but the docs say "purchase"
add this term to the glossary
```

## Output

```text
GLOSSARY.md
docs/glossaries/<context>.md
```

The second path exists only when you split the glossary by context. The root file is created at the first resolved term, never ahead of it.

## FAQ

**Q: What belongs in the glossary?** A: Terms specific to this project's domain. General programming concepts and implementation detail stay out.

**Q: What happens to a term that is still open?** A: It stays out of the file until it resolves.

**Q: When does a project need more than one glossary?** A: When areas such as sales and support use the same word with different meanings in their own code or conversations. The skill asks before splitting. The root keeps the terms with one meaning everywhere and lists the glossary of each context.
