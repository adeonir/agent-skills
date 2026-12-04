## Output format

The epic body is the tracker description. It opens at `## Outcome`, with no title heading, because the tracker renders the title above the description. Then come the sections below, each written as `## <title>` in this order. An optional section is removed when it has nothing to record, and its heading carries no `(optional)` mark.

1. **Outcome:** the result this epic delivers, in one to three sentences.
2. **Why:** the problem or opportunity that makes the result worth delivering.
3. **Scope:** two labelled lists, `**In:**` and `**Out:**`. In names what is included by what users get, never by technology: "Secure password storage", not "bcrypt hashing". Out names what is explicitly excluded, in this epic's own terms: "Multi-factor authentication", not "MFA epic".
4. **Success Criteria (optional):** a list of observable conditions that say the epic delivered, checked after it ships: "Password reset stops appearing among the top support contact reasons", not "the reset requirement is satisfied". They answer whether the outcome landed; Requirements answers what had to hold. Each traces to the PRD's expected outcome, PRODUCT's positioning, or what the user stated, and one that feels real with no source is asked about, never asserted. They gate nothing: an epic closes when its children close. Finding no criterion is a result, not a gap to fill.
5. **Requirements (optional):** a list, one requirement statement this epic owns per line, such as `- A reset link expires 15 minutes after it is issued.`, written as the requirement statements rule states. The list is the contract the children's conditions demonstrate, so every line must be coverable by a child inside this epic. Removed when the epic derives from a feature source with no enumerated requirements, or from no PRD.
6. **Open Questions (optional):** a list of decisions that can change the scope or how the epic is broken down.
7. **References (optional):** a list of durable pointers to what the tracker does not model, chosen for what matters to this epic: a PRD, a design doc, an ADR, a UI design. They travel in the description, so a fresh session recovers context from the tracker alone.

## Rules

- Write every section as standing fact: no conversation narrative ("as discussed", "we agreed", "the user confirmed"), no decision history, no `§x.x` section numbers.
- No section carries implementation detail or technical design.
- Outcome carries no scenario narrative, document reference, sibling epic name, roadmap language, or list of children. A requirement statement belongs in Requirements, and `ADR-NNN` in References.
- Out never names the sibling that owns the excluded work.
- A success criterion is never a restatement of a requirement, a metric with no source, a date, or a condition phrased as a gate.
- A requirement line carries no section number, priority label, sibling name, roadmap reference, or `ADR-NNN`.
- References never carries a child list or a dependency list, which the tracker's child panel and relations hold, nor a roadmap reference, a sibling epic name, or a feature source, and never a line saying "None", which rots the same as a stale link.
- A link to a file in a repository is an absolute URL or a repo-relative path. A relative path resolves only when the tracker and the file share a host, such as a GitHub tracker linking a file in the same GitHub repository; across hosts, such as a Linear tracker pointing at a GitHub repository, use an absolute URL.
