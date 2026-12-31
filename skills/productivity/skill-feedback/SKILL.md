---
name: skill-feedback
description: 'Writes a report on the defects of a skill used in the current session, or evaluates feedback about a skill against its source and applies the changes the user approves. Use when a skill misbehaved, missed a case, or gave an unclear instruction during the session, when the user says "skill feedback" or "report this skill issue", or when the user brings feedback on a skill to judge or apply. Not for creating a skill, auditing one without feedback, scoring trigger precision, or session handoffs.'
argument-hint: "[skill-name | feedback]"
---

# Skill Feedback

Report what went wrong with a skill in this session, or judge the feedback another session wrote and apply what the user approves.

## Triggers

- **Write feedback** — a skill went wrong in this session and the user wants it reported ("skill feedback", "report this skill issue") → [write-feedback.md](references/write-feedback.md) · the findings, their evidence, and the report format
- **Evaluate feedback** — the user brings feedback about a skill, as a report or as free text ("does this feedback make sense", "apply this feedback") → [evaluate-feedback.md](references/evaluate-feedback.md) · the check against the source, what belongs to the skill, the verdicts, and the approved changes
