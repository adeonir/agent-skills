# Model Tiers

How to choose the model and reasoning effort of each sub-agent, replace a model that fails, and escalate work that proved too hard for its settings.

## Tiers

Judge a task by the uncertainty it leaves, not by its size: a rename across twenty files is light, and thirty lines of concurrency control are heavy.

| Tier | Use for |
|------|---------|
| Light | A mechanical change whose path the task already describes, or that copies an existing pattern |
| Medium | New behavior inside the existing architecture |
| Heavy | A design choice that no other task depends on, concurrency, a data migration, security, or a contract other tasks consume |

Medium is the default for implementers. Investigation runs on light, a merger starts on light, and a fixer starts on medium. Heavy models spend the user's plan limits fastest, so choose heavy only when you can name what in the task requires it.

## Reasoning Effort

Start every sub-agent at `low` reasoning effort, and raise it only when what it has to solve calls for it:

- `low` (default): the path is known, copies a pattern, or its architecture and contract decisions are already settled in the spec.
- `medium`: the work needs chained reasoning, tracing interactions across parts, or finding a cause before coding.
- `high`: subtle concurrency, complex invariants, or a bug with no obvious cause. Choose `high` only when you can name what in the task requires it.

An implementer's effort is chosen together with its task's tier. Investigation, merger, and fixer sub-agents also start at `low` and rise by these same rules for the problem in front of them.

## Choosing the Model

At each dispatch, map the tier to a model available on the provider active at that moment, because the provider can change during a run. Take a model's tier from the lineup its provider gives it: the smallest or fastest tier of a lineup is light, the standard tier is medium, and the flagship tier is heavy. When a provider offers several model families with no shared lineup, rank the candidate models by their reference input and output token prices on that provider, or by plan credit weights when the provider publishes them: the low prices are light, the highest prices are heavy, and the prices in between are medium.

Pass that model and the chosen reasoning effort explicitly in the dispatch tool's arguments, even when they match your own settings: a sub-agent dispatched without them can inherit the orchestrator's model. When the model offers no variant at that effort, pass the closest effort it does offer, breaking a tie toward the higher effort, and record it under Notes. When the host does not let you choose the model or the effort, omit that argument and record it under Notes.

## When a Model Fails

A sub-agent that fails on its model, its provider, or a usage limit has not failed its task. Never switch the model on an existing session to recover from it. Read the available models again and make a model replacement: dispatch a fresh sub-agent in the same role, and in the same worktree when it has one, on another model of the same tier and at the same reasoning effort the failed sub-agent ran at, with the brief and its inputs for a previous attempt. When that tier has none left, use the next tier up, then the next tier down. Do not dispatch a model that failed this way again in this run, unless the user says it is available. When no model is left, the work is blocked. Record each model replacement under Notes.

## When Work Is Too Hard for Its Settings

When the only blocker in an implementer's, a merger's, or a fixer's report is a check that still fails after its three attempts, escalate once by reasoning effort when effort can be set and then, if it still fails, once by model tier when a model can be chosen. Never escalate effort repeatedly for the same work. Every other blocker, such as a missing decision, a contradiction, or an action that cannot be undone, stays a blocker, because more effort or a stronger model does not resolve it.

- **Effort escalation (raise effort, keep the model).** Skip this step when you could not set reasoning effort on the failing sub-agent. Otherwise, when its current effort is below `high` and this work has had no effort escalation yet, raise effort one step: `low` to `medium`, or `medium` to `high`. When the host lets you set effort while continuing a sub-agent session, continue that same session with the higher effort set on its next turns — never another model — because the session keeps its context and, where the provider supports per-message effort, its prompt cache. Give it the last error and what it tried, let it make up to three more attempts on the failing check, and have it report in the same format as its brief. When the host lets you set effort on a fresh dispatch but not on a continuation, dispatch a fresh sub-agent on the same model at the higher effort with the brief and its inputs for a previous attempt, and record that host limit under Notes. Record each effort escalation under Notes.

- **Tier retry (raise model tier, fresh dispatch).** Run this step only when the host lets you choose a model and the failing sub-agent ran on a tier below heavy, and any one of these holds: it already ran at `high` effort, effort escalation was skipped, or an effort escalation still ended with that check failing after its attempts as its only blocker. Dispatch a fresh sub-agent in the same role and in the same worktree, one model tier above the model that failed and at the reasoning effort chosen for it under Reasoning Effort, passed as Choosing the Model says, with the brief and its inputs for a previous attempt. Changing the model always takes a fresh dispatch. Do this at most once per task for an implementer, once per merge for a merger, and once per full-suite run for a fixer. Record each tier retry under Notes.

When an escalation does not apply because the host does not let you choose a model or effort, leave the work blocked and record under Notes what the host did not let you set.
