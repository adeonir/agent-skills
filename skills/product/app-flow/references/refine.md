# Refine

Restructures, shortens, extends, or revises one app flow the user names and writes it back to `docs/product/FLOWS.md`.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Locate the flow
- [ ] Step 2: Name the goal
- [ ] Step 3: Copy the register and the rules, then draft the new happy path
- [ ] Step 4: Judge the draft. If it loses a hand-off, return to Step 3
- [ ] Step 5: Write the flow back
```

1. **Locate.** Load [flow-model.md](flow-model.md) · the structure rules and the wireflow notation, and [discovery.md](discovery.md) · the intake. Find the named flow's section in `docs/product/FLOWS.md` and its role on the connect map. When the artifact exists, take the flow's shape (errors, dead ends) from what it says, never from memory. Done when the flow's section and its connect-map role are in hand, or the user's description of the flow is.

2. **Name the goal.** State the goal in one line, or one line per review comment: shorter, fewer screens, a branch added, a dead end closed, two tasks unmerged, the diagram readable, the labels clear. With review comments, list each comment and the change it asks for. Have the user confirm the goal, or proceed on it as a declared assumption the user can redirect, because a flow rebuilt for the wrong goal is lost work. Done when the goal is confirmed or declared.

3. **Copy the register and the rules, then draft the new happy path.** Before drawing, copy the flow's dead-end register lines, its rules, and its connect-map role from the artifact, or from the user's description when there is no artifact; the rewrite must account for each. Then draft the new happy path, entry → screens → success exit, in wireflow notation, before touching branches, because a rewrite that starts from the old branch list inherits the old shape. Done when the copy and the new happy path are in hand.

4. **Judge and keep.**

   - **Against the goal** — count screens, exits, and hand-offs against the stated goal; a shorter flow with a lost hand-off is a worse flow.
   - **Reconcile the copied register** — every state of the old flow that survives the rewrite keeps its exit; a state dropped while a branch it served still exists is a hole. Mark a state dropped on purpose `dropped` in the register with the reason, never remove it silently. Mark a copied rule dropped on purpose `dropped` in the rules field with the reason.
   - **Check every label** — check every arrow label of the flow against the notation, not only the labels the user named.
   - **Update the connect map** — rename the flow's inbound and outbound hand-offs where the rewrite moved them.

   If the draft loses a hand-off, return to Step 3. Done when every copied state and rule is kept or marked `dropped`, every label follows the notation, and the connect map names the moved hand-offs.

5. **Write back.** Apply the result to the flow's section in `docs/product/FLOWS.md`. When the product has no file yet, create it from [flows.template.md](../assets/flows.template.md) · the sections of the artifact, holding only this flow, with the other sections empty. Show the before-and-after wireflows of the changed structure in chat, with what the counts of screens and dead ends did. When a rewrite makes the flow longer with no structural gain, say so and do not write it. Judge a readability or label goal by the notation, not by the counts. Done when the section is written, or withheld with the reason, and the before-and-after is shown.
