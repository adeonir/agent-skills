# Create Skill

Write a new skill that follows the repository's conventions.

## What It Does

```mermaid
flowchart LR
    C[Read the conventions] --> O[Settle the outline]
    O --> W[Write the skill]
    W --> K[Check and register]
    K -->|something fails| W
```

| Phase | Output |
|-------|--------|
| Conventions | The folder, the repository's instructions on skills, and the adjacent skills; it asks before continuing when one of them already covers the job |
| Outline | What the skill does, what it produces, what triggers it, and what it leaves out, with questions only for what is missing |
| Writing | `SKILL.md` and the host metadata, plus a reference, script, or asset only when a step uses it |
| Check | One read of the whole skill, one request followed from start to end, and its commands run |

## Usage

```text
create a skill that writes our release notes
/create-skill review database migrations before they ship
turn what we just did into a skill
```

## Output

```text
<skills-folder>/<skill-name>/
├── SKILL.md
├── agents/openai.yaml
├── references/    # when a step needs it
├── scripts/       # when a step needs it
└── assets/        # when a step needs it
```

The skill is also added to the indexes the repository keeps. The changes are left uncommitted.

## FAQ

**Q: Does it run evals or an audit?** A: No. It reads the finished skill once against its own rules. Use `skill-reliability` to score a skill.

**Q: What if my repository has its own conventions?** A: They win over the pattern the skill carries.

**Q: Can it change an existing skill?** A: No. It only writes new ones.
