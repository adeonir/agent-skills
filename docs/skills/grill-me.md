# Grill Me

Interview a plan, decision, or idea in rounds until every decision is settled.

## What It Does

```mermaid
flowchart TD
    P[Plan or idea] --> T[Map the design tree]
    T --> L[Look up the facts]
    L --> Q[Ask independent frontier questions]
    L -.-> F[Evidence and terminology discrepancies]
    F --> A
    Q --> A[Answers reshape the tree]
    A --> E{Frontier empty?}
    E -->|No| Q
    E -->|Yes| S[Summarize decisions, glossary terms, and ADRs]
    S --> C[User confirms or corrects]
    C --> W[Ask whether to record terms and ADRs]
```

| Phase | Output |
|-------|--------|
| Map and round | Questions: every decision whose prerequisites are settled, from the design tree the plan breaks into |
| Facts | Findings scoped to a blocking fact, read directly when the agent knows where to look and by a subagent when it takes a search, with source locations, terminology discrepancies, and unresolved facts; repository lookups include relevant glossary entries, and code unless the stated focus excludes implementation |
| Ask | Answers to independent questions while lookups run, collected through the harness question tool within its limits, or through a numbered list in chat without the tool |
| Close | Summary of the settled decisions, confirmed defaults, decisions left to the agent, glossary terms and context relationships, decisions that need an ADR, and decisions left outside the stated focus, which the user confirms or corrects; then a question about recording the terms and the ADRs |

## Usage

```text
grill me on this plan
grill this architecture before we write the document
stress-test my idea for the export feature
ask me questions until we agree on the export feature
resolve the open decisions before the spec
grill me on the requirements only, with no implementation questions
```

## Output

The interview writes nothing to the repository. From the second round on, it keeps the decision tree in a JSON ledger in a temporary directory. It closes with a brief summary of the settled decisions, confirmed defaults, decisions left to the agent, glossary terms and context relationships, decisions that need an ADR, and decisions left outside the stated focus. Once the summary is confirmed, it asks whether to record the terms and relationships through `domain-modeling` and the ADRs through `write-docs`.

## Requirements

Uses the harness question tool when available and falls back to a numbered list in chat. Uses subagents for wide searches when available and falls back to a bounded lookup in the main thread. A repository is optional. Python 3, standard library only, for the bundled ledger script. `domain-modeling` and `write-docs` are optional, for recording glossary entries and ADRs.

## FAQ

**Q: How is this different from brainstorming?** A: Brainstorming generates and compares alternatives. Grilling takes a plan as given and settles each decision in it.

**Q: What if a question has no fixed options?** A: It is asked in chat, alone, instead of through the question tool. A "yes" accepts the recommended answer.

**Q: Can I leave a decision to the agent?** A: Yes. It takes the recommended answer and marks it as its own choice in the summary, which you still confirm.

**Q: Can I keep the questions to requirements or to implementation?** A: Yes. State the focus when you invoke the skill; decisions outside it are never asked and are listed in the close.
