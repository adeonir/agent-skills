# Trigger Reliability

Probe a skill's name and description as a retrieval surface, then draft fixes — no execution, no eval runs.

## Deterministic Pass

Treat the `trigger_lint.py` findings as the structural floor of the frontmatter conventions; reason about the rest below.

## Probe Set

Generate a small, decision-relevant set of requests — not an exhaustive suite:

- 1–2 **explicit** — the user names the capability directly
- 2–3 **implicit** — the user describes the intent without naming the skill
- 2 **negative** — adjacent requests that must not fire
- 1 **ambiguous** — a boundary case

For each probe, reason about two things and compare them:

- **Would** the current description fire? (retrieval match)
- **Should** it fire? (intended scope)

## Diagnosis

| Symptom | Verdict | Fix direction |
|---------|---------|---------------|
| Misses explicit/implicit probes | Narrow | add missing task-family, file-type, or synonym terms |
| Fires on negative probes | Leaky | remove overloaded nouns and generic verbs ("helps with"), sharpen the `Not for` clause |
| Right on every probe | Clean | leave the description alone |

## Description Rewrite

When a probe misses, propose the smallest description change that fixes it without overfitting — generalize to the intent category rather than appending a growing list of literal queries, but keep the concrete anchors (task family, file types, domain nouns, real user phrasings) that let it fire when the user never names the skill. Beyond what `trigger_lint.py` checks, hold the rewrite to the repo conventions:

- the trigger in an inline "Use when …" clause, never "this skill does …"
- what + when in the user's vocabulary — keep the concrete anchors a user would say (the anchors above), drop the mechanics a user would not (execution mechanism, tooling, MCP or CLI transport, storage, fallback logic); the test is "would the user say this word?" — mechanics live in the skill body, not the trigger surface
- distinctive enough to compete with sibling skills
- a `Not for` clause that names the adjacent jobs the skill does not cover

## Held-Out Re-Test

A rewrite validated only against the probes that produced it can overfit them. When you propose a rewrite, re-test it against 5–10 **fresh** phrasings — real user wordings not drawn from the probe set or the description's own "Use when" list. Include positives that must fire, negatives that must stay quiet, and 1–2 boundary cases. Judge **Would** vs **Should** for each using only the rewritten name + description. The rewrite passes when every positive fires, every negative stays quiet, and each boundary case resolves on the intended side. Reason it through — no execution.
