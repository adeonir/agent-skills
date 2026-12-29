# Session Retro

Proposes changes to the agent's environment from what went wrong in a session, and applies the ones you pick.

## What It Does

```mermaid
flowchart LR
    S[Read the session] --> E[Read the environment]
    E --> C[Classify each point]
    C --> R[Print the candidates by severity]
    R --> A[Apply what you pick]
```

| Phase | Output |
|-------|--------|
| Session | The points where the agent searched long, took a wrong turn, was corrected, or lacked information, each tied to a turn; the logs of its subagents and of the sessions it launched add their failed tool calls and repeated edits |
| Environment | What the `AGENTS.md` files say and which checks already run |
| Classification | A category and a cause for each point: automated check, standard, navigation, `AGENTS.md` size, no-op, tooling gap, tool economy, or information access |
| Candidates | A list in chat ordered by severity, each with evidence, cause, and the change, then the categories where nothing was found |
| Apply | The candidates you pick, applied and left uncommitted; a rule or an `AGENTS.md` line goes through `rule-creator` |

## Usage

```text
run a retro on this session
/session-retro the implementation of ENG-42
what should we change in the setup so the agent does not make this mistake again
review this implementation session and propose environment improvements
```

## Output

The candidates are printed in chat. No file changes until you pick which ones to apply.

A defect in a skill is not a candidate: it comes as a `skill-feedback` block at the end, ready to paste into the session that edits the skill.

## Requirements

- The `rule-creator` skill, to apply a change to a rule or an `AGENTS.md`
- The `skill-feedback` skill, optional, for the defects found in skills

## FAQ

**Q: Can it review an earlier session?** A: Yes. Name it by what it did, its date, or its ID, and the skill searches the session logs on the machine. With none named, it reads the current session.

**Q: Why prefer a check over a rule?** A: A linter rule, hook, or CI job fails the same way every time, while a written rule depends on the agent reading and following it.

**Q: Does it apply the changes?** A: Only the ones you pick, and it leaves them uncommitted.
