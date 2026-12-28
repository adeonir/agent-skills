## Output format

The spike body is the tracker description. It opens at `## Question`, with no title heading, because the tracker renders the title above the description. Then come the sections below, each written as `## <title>` in this order. An optional section is removed when it has nothing to record, and its heading carries no `(optional)` mark.

1. **Question:** the one question this spike answers, phrased so the answer is a decision, a measurement, or a recommendation.
2. **Why:** why the answer is needed now and which work it unblocks, stated as plain facts. Name the decision that depends on the answer.
3. **Scope:** what will be investigated: the options to compare, the systems to read, the constraints to respect.
4. **Out of Scope (optional):** a list of what this spike does not investigate or implement, in this spike's own terms. Kept when an exclusion was decided.
5. **Exit Criteria:** a checklist, each line `- [ ] ` followed by one verifiable condition under the condition contract, each checkable against the output of the investigation. The lines say that the question is answered with the specific observation, measurement, or comparison needed to settle it; that the relevant alternatives, trade-offs, and risks are recorded; that the resulting decision or recommendation is documented; and that the follow-up work is identified, a line omitted when the answer needs none. Each line is adapted to this spike, and a line is added for any condition the answer must meet, such as a measured threshold.
6. **Expected Deliverable:** where the answer is recorded and in what form: an ADR, a decision in the spec, a throwaway prototype, a benchmark, a report. Mark experimental code as disposable and state what evidence to retain independently of it. Keep production implementation out of the spike.
7. **References (optional):** a list of durable pointers to what the tracker does not model, chosen for what matters to this spike: a doc, a link, material the investigation starts from.

## Rules

- Write every section as standing fact: no conversation narrative ("as discussed", "we agreed", "the user confirmed"), no decision history, no `§x.x` section numbers.
- Question and Why carry no proposed answer, sibling artifact name, or roadmap language.
- Out of Scope never names the sibling that covers the excluded work: state each boundary by what this spike does not cover, never by where the excluded work lives.
- An exit criterion never presumes the answer, and never states a condition no output of this spike can show.
- References never carries the parent epic or a dependency, which are tracker relations, and never a line saying "None", which rots the same as a stale link.
- A link to a file in a repository is an absolute URL or a repo-relative path. A relative path resolves only when the tracker and the file share a host; across hosts, use an absolute URL.
