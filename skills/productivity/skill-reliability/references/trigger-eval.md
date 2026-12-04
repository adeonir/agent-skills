# Trigger Reliability

Probe a skill's name and description as a retrieval surface, then draft fixes — no execution, no eval runs.

## Deterministic Pass

Treat the `trigger_lint.py` findings as the structural floor of the frontmatter conventions; reason about the rest below. Report every finding under Trigger reliability. A `MAJOR` or `BLOCKER` finding on the description forces a rewrite even when every probe fires.

## Probe Set

Generate a small, decision-relevant set of requests — not an exhaustive suite:

- 1–2 **explicit** — the user names the capability directly
- 2–3 **implicit** — the user describes the intent without naming the skill
- 2 **negative** — adjacent requests that must not fire
- 1 **ambiguous** — a boundary case

Read the host's skill inventory — in this repository, the `README.md` skill table — and take the two or three descriptions nearest the target. For each probe, record whether the target wins, ties, or loses against them as well.

Then compare two things:

- **Would** the current description fire? (retrieval match)
- **Should** it fire? (intended scope)

A tie or a loss on a positive probe counts as a miss; a win on a negative probe counts as a misfire.

## Diagnosis

| Symptom | Verdict | Fix direction |
|---------|---------|---------------|
| Misses, ties, or loses a positive probe | Narrow | add missing task-family, file-type, or synonym terms |
| Fires on a negative probe | Leaky | remove overloaded nouns and generic verbs ("helps with"), sharpen the `Not for` clause |
| Right on every probe | Clean | leave the description alone |

## Description Rewrite

When a probe misses, propose the smallest description change that fixes it without overfitting — generalize to the intent category rather than appending a growing list of literal queries, but keep the concrete anchors (task family, file types, domain nouns, real user phrasings) that let it fire when the user never names the skill. Beyond what `trigger_lint.py` checks, hold the rewrite to the repo conventions:

- the trigger in an inline "Use when …" clause, never "this skill does …"
- what + when in the user's vocabulary — keep the concrete anchors a user would say (the anchors above), drop the mechanics a user would not (execution mechanism, tooling, MCP or CLI transport, storage, fallback logic); the test is "would the user say this word?" — mechanics live in the skill body, not the trigger surface
- distinctive enough to compete with sibling skills
- a `Not for` clause that names the adjacent jobs the skill does not cover

## Held-Out Re-Test

A rewrite validated only against the probes that produced it overfits. Run a held-out set of 10 **fresh** phrasings against the current description, and again against any rewrite: real user wordings not drawn from the probe set or the description's own "Use when" list. Ten because the pass rate is the trigger factor and five would move it in 20-point steps. Include positives that must fire, negatives that must stay quiet, and 1–2 boundary cases. Judge **Would** vs **Should** for each, with the neighbouring descriptions in view, using only the name and description. A probe passes when it resolves on the intended side: a positive fires and wins, a negative stays quiet, and a boundary case lands where the scope says.

`P(trigger)` is the passed probes over the total for the current description. Keep the fraction visible — it feeds the end-to-end product, and the verdict never substitutes for it. A rewrite is accepted only when all 10 pass; report its rate beside the current one, and keep the summary on the current description. Reason both runs through — no execution.
