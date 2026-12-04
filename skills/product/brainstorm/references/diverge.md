# Diverge

The techniques that generate alternatives, the form each alternative takes, and the minimum bar before converge.

Explore the space broadly. Quantity over quality. Non-obvious options matter more than safe ones.

## Open TBDs

Before generating alternatives, surface the open TBDs carried from discovery. List them with their topic weights and note which alternatives might resolve them. Flag constraint TBDs explicitly — they block screening in converge if unresolved.

Breadth over depth: aim for 6-8 alternatives. Separate generation from evaluation: no judging during diverge.

## Plan Entry: Plan as Baseline

On plan entry, the existing idea or plan enters the pool as a named baseline alternative before any technique runs, in the alternative form below with `baseline (existing plan)` as its technique. The baseline counts toward the minimum bar and satisfies the status-quo requirement. Techniques then attack its assumptions: run inversion and constraint removal against the baseline first — alternatives that survive contact with the plan's weak points are the ones worth carrying to converge.

## Techniques

Select 3-4 techniques relevant to the problem. Not every technique applies to every brainstorm.

- **Constraint removal:** remove one constraint at a time and ask, "What would we do if X was not a limitation?"
- **Analogy exploration:** look at how other industries, domains, or products solve similar problems — "How does [industry Y] handle [problem X]?" — and transfer the pattern.
- **Inversion:** "What is the opposite approach? What if we did the exact reverse?"
- **Decomposition:** break the problem into smaller sub-problems — "Can we solve a smaller version first? What is the minimum viable experiment?" Useful when the scope feels overwhelming or no single approach covers everything.
- **Extreme positions:** "What if we went all-in on X? What if we completely ignored Y?"
- **Status quo plus:** "What if we just improved what exists? What is the least disruptive change?" Include it as a baseline alternative.

## Alternative Form

Capture each alternative as it emerges, in three lines: the name in bold followed by a one-sentence description, then `Technique:` with the technique that generated it, then `Key assumption:` with what must hold for it to work. No evaluation yet; that happens in converge.

## Minimum Bar

Before advancing to converge, the pool holds:

| Requirement | Why |
|-------------|-----|
| At least 4 distinct alternatives | Ensures the space is explored, not just the obvious |
| At least 1 non-obvious option | From constraint removal, inversion, or analogy |
| At least 1 uncomfortable option | Challenges assumptions about what is acceptable |
| A status quo or incremental option | Provides a baseline for comparison; on plan entry, the existing plan |

With fewer than 4 alternatives, apply unused techniques before advancing.

## Error Handling

- The user wants to skip to a specific solution: warn once that brainstorming value comes from exploring alternatives; suggest formalizing as a document if they already have a direction.
- The alternatives feel too similar: apply inversion or constraint removal to generate genuinely different options.
- The problem is too narrow for 4 alternatives: check whether it is too specific — broaden the scope or decompose differently.
