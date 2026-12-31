# Model Tiers

How to choose the model and reasoning effort of each sub-agent, and what to do when a sub-agent ends with an error or a check still fails.

## Tiers

Judge a task by the uncertainty it leaves, not by its size: a rename across twenty files is light, and thirty lines of concurrency control are heavy. Use the lightest tier that solves the task.

| Tier | Use for |
|------|---------|
| Light | A mechanical change whose path the task already describes, or that copies an existing pattern |
| Medium | New behavior inside the existing architecture |
| Heavy | A design choice that no other task depends on, concurrency, a data migration, security, or a contract other tasks consume |

At each dispatch, map the tier to a model of the active provider: its smallest or fastest model is light, its standard model is medium, and its flagship is heavy.

## Reasoning Effort

Choose the effort of each sub-agent together with its tier, from the levels its model offers, by what the work calls for:

- Lower levels: the path is known, copies a pattern, or its architecture and contract decisions are already settled in the spec.
- Middle levels: the work needs chained reasoning, tracing interactions across parts, or finding a cause before coding.
- Upper levels: subtle concurrency, complex invariants, or a bug with no obvious cause.

Pass the model and the effort explicitly in the dispatch tool's arguments, even when they match your own settings: a sub-agent dispatched without them can inherit the orchestrator's model.

## When a Sub-Agent Ends With an Error

When a sub-agent ends with an error and returns no report, show the user the error as it came and stop: dispatch nothing else and wait for the user. Never switch the model on your own.

## When a Check Still Fails

When the only blocker in an implementer's, a merger's, or a fixer's report is a check that still fails after its three attempts, make one effort escalation: continue the same session, on the same model, with the effort one step higher, because a model switch loses the prompt cache. Give it the last error and what it tried, let it make up to three more attempts on that check, and have it report in the same format as its brief. When the check still fails, or the sub-agent already ran at the highest effort its model offers, the work is blocked. Record each effort escalation under Notes.

Every other blocker, such as a missing decision, a contradiction, or an action that cannot be undone, stays a blocker, because more effort does not resolve it.
