---
name: brainstorm
description: "Idea exploration from a blank problem space or from an existing plan, before building. Use when comparing approaches, reconsidering a direction, or weighing a pivot. Not for documenting a finalized direction, stress-testing a plan, or settling open decisions one question at a time."
---

# Brainstorm

Explore an idea from vague to a direction, in two entries — **greenfield** from a blank problem space, **plan** from an existing idea or plan.

## Workflow

The `deep` argument widens the challenge on either entry.

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Detect the entry
- [ ] Step 2: Map the problem space
- [ ] Step 3: Diverge
- [ ] Step 4: Converge and challenge
- [ ] Step 5: Capture
- [ ] Step 6: Report
```

1. **Detect the entry.** Greenfield when no concrete idea is present: exploratory framing, open questions, a request to map a space from scratch. Plan when an idea or plan exists, regardless of its maturity: a request to refine, pivot, or reconsider committed thinking. Both run the same chain — they differ in when the challenge starts, not whether it runs. The `deep` argument never selects the entry. Done when the entry is named.

2. **Map the problem space.** Load [discovery.md](references/discovery.md) · the interview, the topics, and the quality gate that opens diverge. On greenfield, a description of what to build is a hypothesis, not a direction: redirect to the problem before generating alternatives, because without grounded motivation diverge produces options for an unverified target. On plan entry the solution is the input by definition — do not redirect; map the assumptions, dependencies, and signals behind the existing plan so diverge can attack from grounded vectors. Done when the problem space is mapped and the quality gate passes.

3. **Diverge.** Load [diverge.md](references/diverge.md) · the techniques and the minimum bar. Generate alternatives with the loaded techniques; when pressure to commit shows up early, push for breadth first. Done when the pool meets the minimum bar.

4. **Converge and challenge.** Load [converge.md](references/converge.md) · the screening, the trade-off method, and the challenge. Evaluate trade-offs, let the user pick a direction, and name the gain and the give-up of every recommendation — a direction recommended without its cost misleads the user, and a trade-off that feels too small to mention usually is not. Then challenge the chosen direction at the width the `deep` argument sets. Done when the direction survives the challenge. When the challenge opens a hole that new alternatives could close, return to Step 3; when the hole sits in the motivation or the constraints, every alternative was eliminated, or the user asks to loop back instead of picking, return to Step 2.

5. **Capture.** Load [capture.md](references/capture.md) · the path, the existing-file handling, and the review. Write the artifact in the form Output format states, checked against Rules and the review. Done when the direction is written and an existing file carries the pivot, the validation, or the replace.

6. **Report.** Report the path, what the artifact holds in one to three sentences — what changed, on a pivot, validation, or replace — and any open question it carries. Never paste the artifact. Done when the report carries the path and the summary.

## Output format

The artifact opens with the title `# Brainstorm: <Direction title>` and three metadata lines: `- Created: YYYY-MM-DD`, `- Updated: YYYY-MM-DD`, and `- Revisions: <n>`, which starts at `0`. Then come these sections in order, each written as `## <title>`. Revision History is left out on the first capture.

1. **Context:** the motivation, the current state, and the timing from discovery.
2. **Constraints:** `### Hard Constraints` with one `- <boundary>` bullet per non-negotiable boundary, then `### Soft Constraints` with one bullet per preference that can flex.
3. **Success Criteria:** one bullet per criterion the direction is judged against.
4. **Alternatives Considered:** one bullet per alternative explored — `- **<Name>** — selected (rationale in Decision below)` for the chosen one, and `- **<Name>** — rejected: <reason>` for each other, with the reason tied to a constraint or a success criterion.
5. **Decision:** `**Chosen Direction:** <name>`; `**Why this over the others:**` in two or three sentences that link to the criteria and name the deciding factor against the strongest rejected option; `**What sets it apart:**` with that part and the parts that only support it, left out when the direction has a single part; `**Trade-offs Accepted:**` with one bullet per give-up and why it is acceptable; and `**Key Assumption:**` with what must hold for the direction to work.
6. **Open Questions:** one `- [ ] TBD: <question>` line per question that needs an answer before proceeding.
7. **Revision History:** one dated entry per pivot, validation, or replace. A pivot is `### YYYY-MM-DD — Pivot` with `**From:**`, `**To:**`, `**Trigger:**` (what changed in the problem or its inputs), and `**Trade-offs reassessed:**`. A validation is `### YYYY-MM-DD — Validated` with `**Direction:**`, `**Challenged on:**` (the key assumption, or every assumption on `deep`), and `**Survived because:**`, naming the strongest challenger and why it lost. A replace is `### YYYY-MM-DD — Replaced` with `**Abandoned:**` and `**Reason:**`.

## Rules

- Mark unknowns as TBD rather than inventing constraints.
- Stay at the problem-and-direction level: defer implementation choices, and keep implementation detail and codebase symbols (file paths, function or class names) out of the artifact.
- Every section except Alternatives Considered and Revision History states the direction as it stands, in present tense, never how it was reached; on a pivot or validation, the section carries the new state, never the change.
- No section, Alternatives Considered and Revision History included, quotes the session that produced it ("as discussed", "the user preferred", "we agreed") — a rejected alternative or a past event is a fact about the direction.
