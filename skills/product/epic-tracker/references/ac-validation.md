# AC Validation

Enforce the checklist of conditions on Task, Spike, and Bug create and on edits that change a condition. Each condition is one checklist line. A well-formed line keeps each condition testable and parseable; a malformed one is ambiguous to anything that consumes it. Shape is what this reference judges — how many outcomes a condition carries is settled while it is drafted, and what it promises is measured against the epic's requirements, upstream, where the epic is in hand.

## Contents

- Condition Schema
- Workflow
- Requirements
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

## Workflow

### 1. Run the validator

Resolve `<this-skill>` to the directory the `SKILL.md` was read from. Pass the whole body on stdin through a quoted heredoc, so the shell expands nothing in it:

```bash
python3 <this-skill>/scripts/validate_conditions.py --type <task|spike|bug>
```

The script reads the section under `## Acceptance Criteria`, or `## Exit Criteria` on a spike, up to the next `## ` heading. Every line opening with a checklist marker begins a new condition, and a following line with no marker continues it.

It tolerates tracker normalization: trailing whitespace, blank lines between items, `*` for `-`, a checked box `[x]` for `[ ]`, escaped brackets, and items rewrapped across lines.

On a pass it exits 0 and prints the number of conditions. On a failure it exits 1 and prints one error per failed rule on stderr.

### 2. The rules

The script enforces V1-V3 against the parsed conditions and the raw section text. Every rule is strict.

| # | Rule | Trigger |
|---|------|---------|
| V1 | The artifact has at least one condition | parse yields zero checklist lines |
| V2 | Each condition has text | a checklist line with no text after the marker, or text under the heading before the first checklist line |
| V3 | No duplicate condition | two conditions with identical normalized text |

What a condition asserts beyond its requirement — a timing, a count, a threshold, a mechanism, an extra outcome — is not checked here. Its source is a requirement the epic declares, and this reference reads the task in isolation. See Requirements below.

### 3. Report

On failure, surface a structured error per failed rule:

```text
Condition {n} fails {V#}: {reason}. {suggested fix}.
```

Examples:

```text
Artifact fails V1: no checklist lines under the criteria heading. Add at least one `- [ ]` condition.

Condition 2 fails V2: empty condition. Write the condition after the marker, or remove the line.

Condition 3 fails V3: duplicate of condition 1. Remove or differentiate one of them.
```

If any rule fails: do not dispatch. The caller (the validation step of `create-task.md`, `create-spike.md`, or `report-bug.md`, or `edit-artifact.md`) loops back to Draft until the user fixes the conditions.

## Requirements

Two relations hold across the epic↔task boundary — neither checked here (this reference reads the task's section in isolation), both owned by the create/edit flow that has the parent epic in hand:

- **Bound provenance** — a bound in a condition traces to a requirement the epic declares. `create-task.md` Step 3 checks it, right after V1-V3, with the epic it fetched in Step 1.
- **Requirement coverage** — every requirement the epic declares is demonstrated by a condition on at least one of its tasks. It is settled in two halves, neither here: `break-down-epic.md` assigns each of the epic's requirements to the child that will carry it, and `create-task.md` confirms that child's conditions demonstrate every requirement it was assigned. Coverage then holds by construction — no pass re-checks it across the children afterward.

A condition may demonstrate no requirement: it may be implied quality with no backing requirement. What this reference enforces is shape; the two relations above hold upstream.

## Read-path tolerance

Read paths do not invoke this reference:

- `fetch_artifact` from the tracker -- a task, spike, or bug fetched to be read, or fetched as the first step of an edit, is not validated on arrival. A fetched body may carry conditions in any shape; the consumer decides how to handle it.
- Status and overview reads -- no body inspection.

Edits that do not change a condition skip validation (see `edit-artifact.md`) — validation fires on the write path, when a condition changed, never on the read that precedes it.

## Guidelines

**DO:**
- Run the script rather than judging a rule by reading the conditions
- Surface every failure with the condition number, rule name, and a concrete suggested fix
- Run validation locally before any tracker round-trip so failures cost no dispatch latency

**DON'T:**
- Invent a condition for the user; surface the failure and let the user fix it
- Validate on a `fetch_artifact` read; validate only on create and condition-changing edits
- Judge a bound in a condition here: its source is the requirement statement, which only the flow holding the epic can read
- Embed validation logic in an instruction: this reference is the single home, and each flow loads it on create and edit

## Error Handling

- Section missing entirely: V1 fires; ask the user to add at least one condition.
- Text under the heading before the first checklist line: V2 fires.
- The script reports V1 on a body that visibly holds conditions (Linear collapsed list items): route to manual fix in the tracker UI.
