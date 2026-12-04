# Audit

Examines a product's app flows for structural and notation defects and reports ranked findings in chat, writing no artifact.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Take the flows in
- [ ] Step 2: Check each flow against the rubric
- [ ] Step 3: Rank the findings. If a finding exposes an unstated flow boundary, return to Step 1
- [ ] Step 4: Report
```

1. **Take the flows in.** Load [flow-model.md](flow-model.md) · the structure rules and the wireflow notation, and [discovery.md](discovery.md) · the intake. When the artifact exists, read every flow section in it, the connect map, and the dead-end registers; the audit judges what was written, not what the conversation adds. When the user describes flows in chat, build the same model and confirm the description back in one sentence before judging it. When the product is code, read the routing, the screen list, and the navigation state to extract the flows that run; implementation detail is evidence for a finding, never new content in the report. Done when every flow under audit is read or confirmed.

2. **Check the rubric.** Check the priority flows first against every rule below; check the other flows for consistency with the same rules.

   - **Dead end** — a screen or state whose only outcome is neither success nor a return (error, empty, denied).
   - **Merged flows** — one flow covering two tasks; each task deserves its own diagram and its own metric.
   - **Broken hand-off** — a flow ends anywhere but its success exit with no named receiver, or connects to a flow from a state that flow does not cover.
   - **Action as step** — a step drawn for an action ("pay") instead of the screen it happens on.
   - **Branch before happy path** — the happy path cannot be read as its own line.
   - **Notation** — a label, condition, or state change drawn against the wireflow notation: a label that carries a rule or "X or not X", a condition repeated across paths with no diamond, a domain state in the exit circle.
   - **Priority without detail** — a priority flow with nothing but its happy path drafted.

   Done when every flow was checked.

3. **Rank.** Rank by impact: a broken hand-off on a priority flow outranks a merged flow on a settings flow. Drop a finding that has no evidence before ranking. If a finding exposes a flow boundary the intake did not state, return to Step 1. Done when every finding carries the fields Output format lists.

4. **Report.** Print the report as Output format states. Edit neither `docs/product/FLOWS.md` nor the flows; the user decides what happens to the findings. Done when the report is printed and no file changed.

## Output format

The report is printed in chat: the findings in rank order, then the verdict.

1. **Findings:** one per line, in the form `- **<high | medium | low>** · <flow> · <rule> — <evidence>`, where the rule is a rubric name and the evidence names the screen, state, hand-off, or arrow label where the path breaks down.
2. **Verdict:** one line, `Verdict: <the 1–2 fixes that would change the product most>`.
