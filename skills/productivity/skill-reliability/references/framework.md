# Reliability Framework

The model, step natures with their baseline and risk, tiers, chained skills, the complexity budget, and levers for the compound-reliability analysis.

## Model

```text
P(useful) = P(trigger) × P(workflow completes | triggered)
```

`P(trigger)` is the held-out probe pass rate: passed probes over total. Keep the fraction visible beside the product; the verdict (Clean / Leaky / Narrow) names the failure class and never replaces it.

## Step Natures

| Nature | Examples | Baseline | Risk |
|--------|----------|----------|------|
| Deterministic | git command, API call + lookup table, script | ~99% | low |
| Conditional | path A/B branch based on state | ~93% | low |
| Generation (isolated) | schema-validated output, narrow input, no conversation history | ~90% | medium |
| Prompt-driven | instruction guard ("discard X", "block Y") | ~88% | medium |
| Generation (free-form) | unconstrained text output (message, body, summary) | ~82% | high |

## Tiers

Label each end-to-end product with its tier:

| Tier | Product |
|------|---------|
| Strong | ≥ ~90% |
| Moderate | ~75–90% |
| Fragile | < ~75% |

Classify a step by its **decision**, not by its presence. A step whose only work is a fixed command, a file read, or a named check is a checkpoint and carries no baseline of its own. A step that asks the model to choose — which branch, which wording, which file — is a decision at that choice's baseline, even when it also runs a command or reads a file. Count only decisions in the product.

Baselines are heuristic and assume decisions fail roughly independently; the product is a transparent calculation over visible inputs, not a hit-rate prediction. Six conditional decisions at ~93% each compound to ~65%; six checkpoints add no risk.

## Chained Skills

A chained skill is a router whose index or flow diagram declares an order between two or more procedures, such as commit → pull request → merge. Read the order from the skill; procedures that share a topic without a declared order do not make a chain. A single-job skill is never chained.

## Complexity Budget

A fix may not add complexity or rigidity to the target. Complexity is the count of steps, branches, required inputs, and tools; rigidity is a fixed order where none is needed, a hard-coded value, or a step that cannot be skipped. Count both before and after. A rewrite, merge, reorder, or deletion is always in scope; a script is in scope only when it replaces an existing step and adds no runtime the target does not already require. When no fix stays inside that budget, report the variance point with `Suggestion: none within the complexity budget` — reliability does not justify a heavier or more rigid target.

## Levers

Three levers raise reliability, highest to lowest impact:

1. **Scripts > prompts** — when the work is mechanical, write code. The model decides *when*; the script decides *how*.
2. **Idempotence** — read state before writing; running twice produces one change.
3. **Explicit inputs/outputs** — declare what enters, what exits, validate deterministically.

A lever applies only where the model cannot do the work unaided and stays inside the complexity budget; when the model can do it, the change belongs in the instruction.
