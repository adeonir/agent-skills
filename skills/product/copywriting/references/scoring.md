# Scoring

The severity levels and score bands for Evaluate.

## Severity (P0–P3)

Tag every finding, in both modes, with one level:

| Priority | Name | Meaning | Action |
|---|---|---|---|
| **P0** | Blocking | Misleads the reader, or blocks comprehension or the action | Fix immediately |
| **P1** | Major | A claim with no proof, real friction, or off-register voice | Fix before ship |
| **P2** | Minor | Reads as slop a reader would notice; weak but not broken | Fix next pass |
| **P3** | Polish | No real reader impact | Fix if time permits |

Unsure between two levels? Ask "would this prevent the reader's goal, mislead the reader, or create meaningful friction?" If yes, it is at least P1.

Anti-pattern rules carry an `error | warning` severity. Map them into findings: **error → P0/P1** (P0 if it misleads or blocks, else P1); **warning → P2/P3** (P2 if a reader would notice, else P3).

## Score bands

Score each axis or dimension from **0–4**: 0 absent, 1 major gaps, 2 partial, 3 good with minor gaps, 4 excellent. Most copy falls in the middle.

**Critique: the seven sweeps, total /28**

| Band | Total | Reading |
|---|---|---|
| Excellent | 25–28 | Ship; polish only |
| Good | 20–24 | Address the weak sweeps |
| Acceptable | 14–19 | Real work needed |
| Poor | 8–13 | Major rewrite |
| Critical | 0–7 | Start over from intent |

**Audit: five ship-readiness dimensions, total /20**

| Band | Total | Reading |
|---|---|---|
| Excellent | 18–20 | Minor polish |
| Good | 14–17 | Address weak dimensions |
| Acceptable | 10–13 | Significant work |
| Poor | 6–9 | Major overhaul |
| Critical | 0–5 | Not ready to ship |
