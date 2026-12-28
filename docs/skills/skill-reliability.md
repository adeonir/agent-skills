# Skill Reliability

Score a skill's trigger precision and workflow reliability, audit its prose, and propose verifiable fixes.

## What It Does

```mermaid
flowchart LR
    A[Locate + read] --> P[Prose audit]
    P --> B[Trigger reliability]
    B --> C[Map steps]
    C --> D[Assess compound risk]
    D --> E[Top variance]
    E --> F[Analysis + verification plan]
    F --> G[Apply on confirmation]
```

| Phase | Output |
|-------|--------|
| Prose audit | Instructions that are no-ops, ambiguous, duplicated, over-specified, or missing a done condition, each with a rewrite or a deletion |
| Trigger reliability | Verdict (Clean / Leaky / Narrow), held-out pass rate, lint findings, and a description fix |
| Map steps | Per-workflow step inventory, with nature and baseline on decisions only |
| Assess compound risk | End-to-end product and tier per workflow and full chain |
| Top variance points | Up to three decisions ranked by risk, each with failure mode, complexity cost, suggestion, and expected gain |
| Verification plan | How to confirm each proposed fix worked |
| Apply | Writes a confirmed description rewrite to the target; implements workflow fixes on request |

## Usage

```text
/skill-reliability pull-request
analyze the reliability of spec-driven
check whether epic-tracker fires on the right requests
```

## Output

A reliability analysis printed in the chat: the trigger verdict, held-out pass rate, and lint findings, the prose findings with their fixes, per-workflow step tables with baselines, the compound product and tier, the top variance points with their complexity cost and levers, a verification plan, and a summary whose P(useful) line multiplies the pass rate by the workflow product.

## Requirements

- Python 3 — for the bundled `inventory.py` and `trigger_lint.py` helpers

## FAQ

**Q: Does it run the skill or any evals?** A: No. The analysis is static — it reads the skill's files and reasons about them. Trigger reliability is judged by probing the description, not by executing it. That keeps it cheap and side-effect-free.

**Q: Where do the percentages come from?** A: The trigger factor is the held-out probe pass rate, passed over total. Each step nature has a heuristic baseline, and the workflow number is their product. Both factors stay visible, so the end-to-end figure is a transparent calculation over visible inputs, not a measured hit rate.

**Q: Can a fix add steps, inputs, or rigid rules?** A: No. Every suggestion must fit the target's complexity budget: the same or fewer steps, branches, required inputs, and tools, and no new fixed order, hard-coded value, or mandatory step. A script may only replace an existing step's body and add no runtime the target lacks. When no reliable fix stays inside the budget, the report names the risk and proposes nothing.

**Q: Will it change my skill?** A: Only with your confirmation. It proposes changes and can apply a description rewrite straight to the target on your OK; workflow fixes it implements on explicit request. Nothing is applied silently.
