# Skill Feedback

Report a skill's defects, or judge and apply feedback on it.

## What It Does

```mermaid
flowchart TD
    J{Job} -->|write| S[Identify the skill]
    S --> F[Settle the findings with the user]
    F --> E[Quote the evidence and name the cause]
    E --> R[Print the report in chat]
    J -->|evaluate| A[Read the feedback and the skill's source]
    A --> C[Check each finding]
    C --> B[Decide where each finding belongs]
    B --> V[Present the verdicts]
    V -->|approved changes| P[Apply and reread the skill]
```

| Job | Output |
|-----|--------|
| Write feedback | One markdown report in chat, with the quoted instruction, the session excerpt, the cause, and the basis of each finding |
| Evaluate feedback | A verdict per finding with its reason, where it belongs, and the smallest change; then the approved changes in the skill's source |

## Usage

```text
write a skill feedback report for the step that skipped the tests
report this skill issue: it ignored the template
write feedback on the skill I just used
does this feedback make sense? <pasted report>
apply this feedback to the skill
```

## Output

Writing feedback prints the report in chat only: nothing is written to disk and no skill file changes.

Evaluating feedback prints the verdicts in chat and waits. After you approve, it edits the skill's source and leaves the changes uncommitted.

## FAQ

**Q: Why not apply the fix in the same session?** A: The session that hit the problem carries its bias toward that one case, and often runs in another repository; the report keeps the evidence so the editing session can judge the fix on its merits.

**Q: Why quote the instruction instead of a line number?** A: The installed copy of a skill can differ from its source, so quoted text still finds the line where a number would not.

**Q: Does every valid finding change the skill?** A: No. A failure that depends on the stack, a tool, the host, or a convention of one project belongs to that project's instructions, and a preference you hold everywhere belongs to your own. The verdict carries the rule for you to put there, and the skill stays usable in any project.

**Q: What happens to a finding with no evidence?** A: The skill asks you whether the failure happened. Without a yes, it changes nothing.
