## Output format

The bug body is the tracker description. It opens at `## Summary`, with no title heading, because the tracker renders the title above the description. Then come the sections below, each written as `## <title>` in this order. An optional section is removed when it has nothing to record, and its heading carries no `(optional)` mark.

1. **Summary:** what is broken and who it affects, in one to three sentences.
2. **Steps to Reproduce:** a numbered list of specific actions, ending at the action where the bug shows, then the line `**Reproducible:**` followed by `always`, `intermittently`, or `once`, as the defect behaved while live: whether it still occurs, whether it reproduces on the mainline, and, when it is not `always`, what is known about when it happened.
3. **Expected Behavior:** what should happen.
4. **Actual Behavior:** what happens instead.
5. **Signals (optional):** forensic data from the pasted logs, dashboards, and error reports, as the lines `- **Links:**` (mainline deployment URL, error tracker issue, observability dashboard, repo URL), `- **Identifiers:**` (request id, trace id, deployment id, mainline commit hash, user id), `- **First observed:**` (a timestamp), and `- **Error excerpt:**` followed by an indented `text` code block holding the stack trace or error message verbatim. A line with nothing to say is dropped.
6. **Environment (optional):** what identifies the run the fix ships to, as `- <Field>: <value>` lines: browser and OS for a client defect; deploy, version, commit, runtime, and region for a server defect. Removed when nothing about the running system bears on the defect, and never skipped for a client-side defect. A branch, pull request head, or preview deployment identifies the session, not the run; when that is the only evidence, the section states that the mainline is unverified.
7. **Regression (optional):** the lines `- **Introduced in:**` and `- **Last known good:**`, each a release, commit, or deployment. Kept only when the bug is known to be a regression.
8. **Workaround (optional):** the known mitigation.
9. **Acceptance Criteria:** a checklist, each line `- [ ] ` followed by one verifiable condition under the condition contract. The first condition states that the steps above produce the expected behavior. A condition that a check fails before the fix and passes after it is present only when the project can run one.
10. **References (optional):** a list of durable pointers to what the tracker does not model, chosen for what matters to this bug: a design doc, a related issue, material the fix starts from.

## Rules

- Write every section as standing fact: no conversation narrative ("as discussed", "the user reported that"), no decision history, no `§x.x` section numbers. A fact extracted from a paste enters as a standing statement, never as the report of it.
- Summary carries no document or reference code, sibling-artifact name, fix suggestion, code identifier, fix mechanism, or severity, which travels as metadata.
- Source links, ticket ids, and the verbatim errors and stack traces travel in Signals, never in Summary.
- `ADR-NNN` belongs to the fix, not to the defect, and enters the bug nowhere.
- An acceptance criterion never carries a fix mechanism, and never states a condition no outcome of the fix can show.
- References never carries the parent epic or a dependency, which are tracker relations, and never a line saying "None", which rots the same as a stale link.
- A link to a file in a repository is an absolute URL or a repo-relative path. A relative path resolves only when the tracker and the file share a host; across hosts, use an absolute URL.
