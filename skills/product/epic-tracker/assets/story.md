## Output format

The story body is the tracker description. It opens at `## Summary`, with no title heading, because the tracker renders the title above the description. Then come the sections below, each written as `## <title>` in this order. An optional section is removed when it has nothing to record, and its heading carries no `(optional)` mark.

1. **Summary:** what this story delivers and why, in one to three sentences, one outcome.
2. **User Stories:** a numbered list, each line `As a <actor>, I want <feature>, so that <benefit>`. The actor is whoever gains from the outcome, the team that operates or maintains the product included. One line per distinct need; one user story is a valid list.
3. **Acceptance Criteria:** a checklist, each line `- [ ] ` followed by one verifiable condition on what this story delivers, under the condition contract. Every user story is demonstrated by at least one condition. With a requirement menu, the story demonstrates at least one requirement on it. Two independent outcomes are two conditions; two observables of one outcome stay one. A behavior detail the source settles may stay in a condition.
4. **Out of Scope (optional):** a list of what this story does not cover, in this story's own terms: "Email-based password reset", not "the reset-via-SMS story". Kept when an exclusion was decided for this story: work cut, a capability deferred, a boundary settled against a neighbour. A story from a breakdown always has one, since its boundary was settled with the set.
5. **Open Questions (optional):** a list of the unknowns that bear on this story, including the behavior details the conditions leave open, so a fresh session knows what to ask rather than re-decide. A foundational decision spanning stories may stay as a blocked open question that suggests an ADR to settle it.
6. **References (optional):** a list of durable pointers to what the tracker does not model, chosen for what matters to this story: a design doc, a UI design, an `ADR-NNN` it depends on, a source link.

## Rules

- Write every section as standing fact: no conversation narrative ("as discussed", "we agreed", "the user confirmed"), no decision history, no `§x.x` section numbers.
- No section carries implementation detail or technical design.
- A user story is written only when its need traces to a source, and states no bound: a timing, a count, or a threshold belongs in a condition.
- Summary and User Stories carry no sibling story name, roadmap language, or stray cross-reference; `ADR-NNN` belongs in References.
- A condition is never observed on a surface a sibling story owns (it moves to that story), never satisfied by platform, runtime, service, or library behavior nobody here builds and nobody can fail, and never a restatement of a sibling's deliverable or of anything in Out of Scope.
- A behavior detail the source leaves open (an error path, an edge case, a message, a mechanism) goes to Open Questions, never into a condition.
- Out of Scope never names the sibling that covers the excluded work, and never carries what the parent epic excludes, which is the epic's boundary.
- An open question that gates no condition in this story moves to the story whose domain it gates. A story suggests an ADR, never generates one, and never parks a foundational decision on whichever story is created first.
- References never carries the parent epic or a dependency, which are tracker relations, nor a feature source, whose facts the body already carries, and never a line saying "None", which rots the same as a stale link.
- A link to a file in a repository is an absolute URL or a repo-relative path. A relative path resolves only when the tracker and the file share a host, such as a GitHub tracker linking a file in the same GitHub repository; across hosts, such as a Linear tracker pointing at a GitHub repository, use an absolute URL.
