# AC Validation

The condition contract for stories, spikes, and bugs, the validator that enforces its shape, and the requirement check a story runs against the menu its epic supplies. Each condition is one checklist line; a well-formed line keeps each condition testable and parseable, and a malformed one is ambiguous to anything that consumes it.

## Contents

- Condition Schema
- Validator
- Requirement Check
- Read-path tolerance
- Guidelines
- Error Handling

## Condition Schema

Each condition is a checklist line under `## Acceptance Criteria` (`## Exit Criteria` on a spike): `- [ ]`, then the condition.

````markdown
## Acceptance Criteria

- [ ] A signed-in user can reset their password without contacting support
- [ ] A reset link stops working 15 minutes after it is issued
- [ ] The reset screen is reachable from the sign-in screen
````

Rules:

- One line is one condition, one outcome.
- The line starts with `- [ ]`.
- The condition text is non-empty.
- No two conditions share the same text.

## Validator

Resolve `<this-skill>` to the directory the `SKILL.md` was read from. Pass the whole body on stdin through a quoted heredoc, so the shell expands nothing in it:

```bash
python3 <this-skill>/scripts/validate_conditions.py --type <story|spike|bug>
```

The script reads the section under `## Acceptance Criteria`, or `## Exit Criteria` on a spike, up to the next `## ` heading. Every line opening with a checklist marker begins a new condition, and a following line with no marker continues it. It tolerates tracker normalization: trailing whitespace, blank lines between items, `*` for `-`, a checked box `[x]` for `[ ]`, escaped brackets, and items rewrapped across lines.

On a pass it exits `0` and prints the number of conditions. On a failure it exits `1` and prints one error per failed rule on stderr. Every rule is strict:

| # | Rule | Trigger |
|---|------|---------|
| V1 | The artifact has at least one condition | parse yields zero checklist lines |
| V2 | Each condition has text | a checklist line with no text after the marker, or text under the heading before the first checklist line |
| V3 | No duplicate condition | two conditions with identical normalized text |

On failure, surface a structured error per failed rule, and dispatch nothing until the user fixes the conditions:

```text
Condition {n} fails {V#}: {reason}. {suggested fix}.
```

Examples:

```text
Artifact fails V1: no checklist lines under the criteria heading. Add at least one `- [ ]` condition.

Condition 2 fails V2: empty condition. Write the condition after the marker, or remove the line.

Condition 3 fails V3: duplicate of condition 1. Remove or differentiate one of them.
```

## Requirement Check

A story with a requirement menu runs this check after the validator, with the epic in hand. The validator reads the section in isolation and cannot run it. The check answers two questions:

- **Every bound in a condition has a source.** Find the requirement on the menu the condition demonstrates. A condition that asserts more than that statement asks (a timing, a count, a threshold, a mechanism, or an outcome beyond the one it names) promises something nobody requested: the story now owes more than the requirement demands, and the extra strength forbids implementations the requirement would have accepted. A condition that demonstrates no requirement on the menu has no statement at all, so any bound in it is unsourced.
- **Every assigned requirement is demonstrated.** When a breakdown assigned this story requirements, each one reaches some condition. An assigned requirement no condition demonstrates is the story silently dropping work the epic's coverage counts on: surface it, and add the condition or settle with the user that it belongs to a sibling. A direct create has no assignment, so nothing is owed and this question does not run.

A bound with no source is a confirm, not a hard failure, because the story may be tightening the requirement on purpose:

```text
Condition {n} asserts "{bound}", which no requirement on the menu asks for. Drop the bound, or confirm the story owes it. [drop/keep]
```

Default keep. A `keep` records the extra scope as deliberate.

A condition may demonstrate no requirement: it may be implied quality with no backing requirement. Coverage across an epic's children holds by construction: the breakdown assigns each requirement to a child, and each child's check confirms its assigned requirements reach a condition. No pass re-checks it across the children afterward.

## Read-path tolerance

Read paths never validate:

- A story, spike, or bug fetched to be read, or fetched as the first step of an edit, is not validated on arrival. A fetched body may carry conditions in any shape; the consumer decides how to handle it.
- Status and overview reads inspect no body.

An edit that does not change a condition skips validation: validation fires on the write path, when a condition changed, never on the read that precedes it.

## Guidelines

**DO:**
- Run the script rather than judging a rule by reading the conditions
- Surface every failure with the condition number, rule name, and a concrete suggested fix
- Run validation locally before any tracker round-trip so failures cost no dispatch latency

**DON'T:**
- Invent a condition for the user; surface the failure and let the user fix it
- Validate on a `fetch_artifact` read; validate only on create and condition-changing edits

## Error Handling

- Section missing entirely: V1 fires; ask the user to add at least one condition.
- Text under the heading before the first checklist line: V2 fires.
- The script reports V1 on a body that visibly holds conditions (Linear collapsed list items): route to manual fix in the tracker UI.
