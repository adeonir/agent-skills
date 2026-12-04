# Plan

Plans the app flows of a product and writes them to `docs/product/FLOWS.md`.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Settle the platform, the tasks, the priority flows, and the entries
- [ ] Step 2: List the flows
- [ ] Step 3: Draft the happy path of each flow. If a draft reveals an unlisted task, return to Step 1
- [ ] Step 4: Fill the dead-end register of each priority flow and the rules of each flow
- [ ] Step 5: Name every hand-off
- [ ] Step 6: Write docs/product/FLOWS.md
```

1. **Discover.** Load [flow-model.md](flow-model.md) · the vocabulary, the wireflow notation, and the structure rules, and [discovery.md](discovery.md) · the intake and the interview. Settle the platform in the product's own words (a website, a mobile app, a desktop client, whatever the intake names), the tasks users perform, the 1–2 flows that carry the value, and where a first-time user enters versus a returning one. When the intake is an upstream product doc, read it for context only: its section numbers, doc codes, and framing never cross into `FLOWS.md`. Never draft a flow from its task name alone, because a guessed flow opens the wrong screens. Done when the four points are settled or carried as TBD.

2. **List the flows.** List one flow per task, and split any flow that covers two tasks; the flow types in `flow-model.md` show the shapes. Mark the 1–2 priority flows. Done when every task has its own flow and the priority flows are marked.

3. **Draft the happy path.** For each flow, draw entry → screens → success exit in wireflow notation. If a draft reveals a task the list does not hold, return to Step 1. Done when every flow has its happy path.

4. **Fill the dead-end register and the rules.** For each priority flow, go through the register categories `flow-model.md` lists. For a category that applies, draw the branch in wireflow notation and give it an exit into a known screen; for a category that does not apply, mark it `n/a` in the register. A state missing from the register is an unexamined category. For every flow, record the business rules it enforces in its rules field, or `none`. Done when every priority flow's register covers every category and every flow's rules field is filled.

5. **Connect.** Name every hand-off: which flow ends where, and which flow receives it. A flow that ends anywhere but its success exit with no named receiver is a gap: flag it. Done when every flow end is its success exit, names its receiver, or is flagged.

6. **Write.** Fill [flows.template.md](../assets/flows.template.md) · the sections of the artifact, as written, and create `docs/product/FLOWS.md` with the flows in priority order. End the reply by naming which flows are priority-complete and which are happy-path-only. Done when the file holds every flow from Step 2 and the reply names the detail level of each.
