# Converge

The screening, the evaluation, the trade-off method, and the challenge that narrow the alternatives to one direction.

Every alternative gets a fair hearing before elimination. Trade-offs are explicit, not hidden. The user decides; the agent informs.

## Contents

- Open TBDs
- Screen
- Evaluate against criteria
- Trade-offs
- Hybrids
- Recommend
- User decision
- Challenge
- Error handling

## Open TBDs

Before screening, check the open TBDs carried from discovery:

- **Constraint TBDs:** resolve them, or have the user explicitly accept the ambiguity, before screening. Alternatives cannot be properly eliminated against unknown constraints.
- **Criteria TBDs:** note them as evaluation gaps in the comparison table; they produce incomplete scores, which is acceptable.
- **Motivation TBDs:** when present, consider looping back to discovery.

## Screen

Eliminate the alternatives that violate a hard constraint identified in discovery, stating in one sentence why each fails. Also eliminate the ones that violate YAGNI: solutions that add complexity for hypothetical future needs, solve problems that do not exist yet, or over-engineer beyond the stated success criteria. The rest proceed to evaluation.

## Evaluate Against Criteria

Use the success criteria from discovery as the evaluation dimensions. Build a table with one row per surviving alternative and one column per criterion, each cell `strong`, `adequate`, or `weak`. On plan entry, the baseline plan is evaluated in the same columns as every challenger, with no incumbency bonus.

When an alternative has several parts, name the part that sets the work apart from what already exists and the parts that only support it. Propose an existing product or the simplest form for each supporting part, unless a hard constraint rules it out, and count effort spent on a supporting part as a cost.

## Trade-offs

For each surviving alternative, state four lines under its name in bold: `Gain:` what you get, `Give up:` what you lose, `Risk:` what could go wrong, and `Assumption:` what must hold. Surface tensions explicitly: "Alternative A is best for speed but worst for flexibility."

## Hybrids

Check whether strengths from several alternatives combine. Propose a hybrid only when it resolves a genuine trade-off, never parts joined without purpose.

## Recommend

Present a recommendation with its rationale, stated as a recommendation, not a decision. When no alternative clearly wins, present the top two with the key deciding factor between them.

## User Decision

The user picks the direction or asks to loop back. A picked direction goes to the challenge. A loop back returns to discovery with the refined understanding; state what new information is needed before restarting.

## Challenge

Attack the chosen direction before capture. The challenge always runs; the `deep` argument sets its width.

- **Standard:** attack the key assumption, the one thing that must hold for the direction to work. State the strongest realistic scenario where it breaks and let the direction answer.
- **Deep:** attack every assumption and dependency, demand evidence per claim, state an explicit failure criterion ("what result would prove this direction wrong?"), and invert the decision ("argue the strongest rejected alternative over the chosen one").

When reasoning alone cannot settle a decisive assumption, write one Open Questions item naming the smallest disposable experiment, what it would test, and which observation would rule out the direction. Leave the assumption open. Do not run the experiment or count the prototype as a deliverable.

The direction either survives and goes to capture, or the challenge finds a hole: name the hole, then loop back — to diverge when new alternatives could close it, to discovery when the hole is in the motivation or the constraints.

## Error Handling

- Every alternative eliminated by constraints: loop back to discovery; the constraints may be too tight, or the problem needs reframing.
- The user cannot decide between the top two: name the one question that would break the tie, and suggest answering it before deciding.
- The user wants to combine everything: warn about the complexity, and ask which trade-off they are trying to avoid.
