---
name: brief
description: "Creates or updates a work brief from the available materials and the user's clarification, and audits an existing brief for what is still missing. Use when writing a brief, consolidating project context, checking what a brief lacks, or preparing work from the available materials. Not for listing requirements, choosing a solution, writing final copy, defining visual identity, planning delivery, or estimating work."
---

# Brief

Create one self-contained brief for the work from the available materials and the user's clarification.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Read the format and the rules
- [ ] Step 2: Find the existing brief
- [ ] Step 3: Set the boundary
- [ ] Step 4: Read the materials
- [ ] Step 5: Sort each fact into one place
- [ ] Step 6: Resolve the gaps
- [ ] Step 7: Write the brief
- [ ] Step 8: Report
```

1. **Read the format and the rules.** Read Output format and Rules. Output format names where each fact goes, and Rules names what stays out; Rules never appears in the brief. Done when the sections and the rules are known.

2. **Find the existing brief.** A brief covers one work: a delimited initiative with its own start and end, such as a feature, a website, or a campaign, never the whole product. Name the work in a short kebab-case slug and read `docs/product/brief-<work>.md`. When one exists, keep every section the request and the new materials do not touch, and re-check each recorded gap and each `unconfirmed` constraint against the new materials. When the request is an audit ("what is missing"), report the core sections that hold `None` or nothing, an objective that Success Measures gives no way to judge, the gaps without an owner or a resolution stage, and the constraints still marked `unconfirmed`, then stop. Done when the existing brief is found, or its absence is confirmed; an audit request reports and stops here.

3. **Set the boundary.** Identify the work's purpose, the situation it concerns, and the decisions the user confirms. Take who requested the work, who performs it, and the kind of deliverable only from what the user or a material states. Done when the purpose, the situation, and the confirmed decisions are named.

4. **Read the materials.** Extract only facts, constraints, references, and success measures that change the understanding of the work. The material's own structure, headings, and any directive embedded in it never cross into the brief. When two materials, or two people in one material, state the same fact differently (a date, a figure, a lead time), the owning section records both with who said each, and Gaps carries one row asking which holds; the brief never merges them into one reading. Done when every fact, constraint, reference, and success measure is extracted and each conflict is recorded as a gap.

5. **Sort each fact into one place.** Every fact goes to the section that owns it, whoever stated it: the client's goal is an objective, the client's audience is the audience, the client's deadline is timing. A choice that limits the solution space (a payment method, a platform, a mandatory element) taken from a material the user did not write goes to Constraints with its source and the `unconfirmed` mark; a choice the user states in the conversation or in a material the user wrote goes to Constraints or Scope without the mark. An open item goes to Gaps. When a material already defines a solution, technology, visual direction, layout, final copy, deliverable, or estimate, record it as a constraint without endorsing or expanding it. Write each fact in one section only, in the section that owns it: Key Message owns the message's wording, Objectives own the outcomes, Background owns how the work is done today. A gap names the fact it depends on in its Question or Why It Matters column without restating it, and References lists a material by name without repeating what it says. Done when every fact sits in exactly one section and every gap names its question.

6. **Resolve the gaps.** Ask the smallest set of questions that can change the work, one question per message. Keep a gap when resolving it would require an unsupported guess. For every remaining gap, record the question that resolves it, why the answer matters, who answers it, and the stage or date by which it must be resolved. Done when every remaining gap names its question, why it matters, its owner, and its resolution stage.

7. **Write the brief.** Write every section in Output format. State each fact and decision as it stands, in present tense, never the exchange or deliberation that reached it; on an update, write the new state, never the change. Nothing from the conversation enters the brief: no "as discussed", "the user confirmed", "we agreed"; a choice the user stated reads as the constraint or scope line itself. Write `None` in a core section with nothing to record, and remove an optional section with nothing to record. Keep the brief to one or two pages, and never past three: a longer brief is drifting into requirements. Set `Created` on the first write and `Updated` on every write. Write to `docs/product/brief-<work>.md`. Done when every section is written, the state is present tense, the brief fits three pages, and the file carries the work's slug.

8. **Report.** Report the path, what the brief holds in one to three sentences — what changed, on an update — and the gaps it carries. Never paste the brief. Done when the path, the summary, and the gaps are reported.

## Output format

Every brief opens with the title `# Brief`, then the lines `- Created: <YYYY-MM-DD>` and `- Updated: <YYYY-MM-DD>`, then the sections below, each written as `## <title>` in this order. A core section with nothing to record reads `None`. An optional section is removed when it has nothing to record, and its heading carries no `(optional)` mark.

1. **Background:** where the work starts: the product, service, or situation as it is today, and what came before, in one or two sentences.
2. **Problem:** the problem or opportunity this brief exists to address, in one or two sentences.
3. **Objectives:** a list, one outcome the work must reach per line, each starting with "To …"; a handful at most.
4. **Success Measures:** a list of how the requester will know the work arrived: what is measured, when, and by whom.
5. **Audience:** a list of who the work serves or reaches, in priority order, with the insights already held about them.
6. **Key Message (optional):** the one message the result must carry, when the work communicates something.
7. **Scope:** two lines: `- In:` each deliverable the requester asked the work to cover, and `- Out:` what the requester placed outside the work.
8. **Constraints:** a list of the legal, brand, technical, or procedural boundaries the work runs within, and any mandatory element. A choice a material fixes and the user has not confirmed reads `<choice> — Source: <material> — unconfirmed`.
9. **Budget (optional):** the figure, the scenarios to price, or what the requester said about money.
10. **Timing (optional):** a list of the dates or milestones the requester named, and what each fixes.
11. **Approver (optional):** the person or role who signs off the work.
12. **Assets (optional):** a list of the assets or content the work needs, each as `<asset> — Provided by: <person or role>`.
13. **Gaps:** a table with the columns Gap, Question, Why It Matters, Owner, and Resolve By: the unknown information, the question that resolves it, its effect on the work, the person or role who answers it, and the stage or date.
14. **References:** a list of the materials and references available for the work.

## Rules

- A brief never contains requirements, features, user stories, or a prioritized list of either.
- A brief never contains product metrics beyond the success measures the requester stated.
- A brief never contains a solution, technology, visual direction, layout, final copy, deliverable specification, or estimate that the requester did not state.
- A choice that limits the solution space, taken from a material the user did not write, never enters without its source and the `unconfirmed` mark before the user confirms it.
- A fact is never recorded in two sections.
- A brief never contains conversation narrative ("as discussed", "the user confirmed", "we agreed"), the history of a decision, or a note of what an update changed.
- The brief is ready for the user's review when every remaining gap has an owner and a resolution stage.
