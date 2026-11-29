# Agent Skills

A personal collection of skills for AI coding agents. Each skill packages instructions, references, and workflows that extend agent capabilities beyond their defaults.

## What are Skills?

Skills are packaged instructions that teach AI agents new workflows and specialized knowledge. Think of them as plugins — a `SKILL.md` file with YAML frontmatter tells the agent when to activate, and markdown content tells it what to do. Supporting files (references, templates, scripts) are loaded on demand to keep context usage minimal.

Skills follow the [Agent Skills](https://agentskills.io) open standard, which originated in Claude Code and has been adopted across all major AI coding agents.

## Installation

Install any skill with a single command using the [Skills CLI](https://skills.sh):

```bash
npx skills add adeonir/agent-skills
```

Or install a single skill:

```bash
npx skills add adeonir/agent-skills/<skill-name>
```

## Skills

### Engineering

| Skill | Description |
| ----- | ----------- |
| **[debug-tools](skills/engineering/debug-tools)** | Iterative investigate–fix–verify debugging with confidence scoring |
| **[git-helpers](skills/engineering/git-helpers)** | Conventional commits, pull request creation, and pull request merging |
| **[implement](skills/engineering/implement)** | Implement a spec with each task in a fresh sub-agent integrated on one branch, or one task or request on the current branch |
| **[review-lens](skills/engineering/review-lens)** | Confidence-scored pre-PR code review in quick and deep modes |
| **[spec-driven](skills/engineering/spec-driven)** | Spec-driven feature development from spec to delivery, with acceptance-criteria traceability |
| **[strip-comments](skills/engineering/strip-comments)** | Delete narrating and excusing comments and fix the code they were covering |
| **[tdd](skills/engineering/tdd)** | Build a change test-first, with tests anchored to the spec, issue, or request at confirmed seams |
| **[to-tasks](skills/engineering/to-tasks)** | Break the work in the conversation or in supplied material into tasks with their blocking issues, as sub-issues when an issue is supplied |
| **[tracker-config](skills/engineering/tracker-config)** | Configure tracker destinations and operate issues through Linear or GitHub |
| **[write-intents](skills/engineering/write-intents)** | Turn inputs into concrete intents with the user |
| **[write-spec](skills/engineering/write-spec)** | Turn agreed context into a behavior and technical specification, saved as a tracker issue or in `docs/specs/` |

### Product

| Skill | Description |
| ----- | ----------- |
| **[app-flow](skills/product/app-flow)** | Plan, audit, and refine user flows for a website or mobile app, one flow per task |
| **[brainstorm](skills/product/brainstorm)** | Structured idea exploration from a blank space or an existing plan, diverge to converge |
| **[briefing](skills/product/briefing)** | Work brief: background, objectives, audience, budget, timing, constraints, and gaps in `briefing.md` |
| **[copywriting](skills/product/copywriting)** | Authors `copy.yaml` — write, extract, refresh, plus critique and audit |
| **[craft-ui](skills/product/craft-ui)** | Wireframe the arrangement, then mockup the visual direction, and deliver the chosen one |
| **[design-md-builder](skills/product/design-md-builder)** | Visual identity — explore a direction, assess or evolve an existing one, and author `DESIGN.md` |
| **[docs-writer](skills/product/docs-writer)** | Structured docs: PRD and Design Doc for a project or a feature, plus ADR |
| **[domain-modeling](skills/product/domain-modeling)** | Canonical domain vocabulary kept in `GLOSSARY.md`: challenge, sharpen, and record terms as they resolve |
| **[epic-tracker](skills/product/epic-tracker)** | Epics, tasks, spikes, and bugs — tracked in Linear or GitHub |
| **[research](skills/product/research)** | Sourced evidence on a product or code question: findings, implications, unknowns, and open questions in `.artifacts/research/` |
| **[storytelling](skills/product/storytelling)** | Story and experience direction for a site: thesis, tension, arc, pacing, and the role of interaction and movement in `storytelling.md` |

### Productivity

| Skill | Description |
| ----- | ----------- |
| **[anti-slop](skills/productivity/anti-slop)** | Edit drafts into sharper, more human prose, with a report of each change against the original |
| **[grill-me](skills/productivity/grill-me)** | Round-by-round interview of a plan until every decision is settled, then reports terms and decisions to record |
| **[handoff](skills/productivity/handoff)** | Save and resume conversation state across sessions |
| **[notes](skills/productivity/notes)** | Obsidian notes for projects, meetings, challenges, and brag docs |
| **[plain-spoken](skills/productivity/plain-spoken)** | STE-inspired technical prose with less jargon and preserved precision |
| **[rule-creator](skills/productivity/rule-creator)** | Create and manage Claude Code rules in `.claude/rules/` |
| **[session-retro](skills/productivity/session-retro)** | Propose changes to the agent's environment from what went wrong in a session |
| **[skill-feedback](skills/productivity/skill-feedback)** | Report a skill's defects from the session where it ran, ready for the session that edits it |
| **[skill-reliability](skills/productivity/skill-reliability)** | Score a skill's trigger precision and workflow risk, then propose verifiable fixes |
| **[wrap-up](skills/productivity/wrap-up)** | End-of-session context persistence to Obsidian |

## How They Connect

```mermaid
flowchart TD
    CTX["context or materials"]:::plain --> BF[briefing]
    IDEA["vague idea"]:::plain --> BR[brainstorm]
    BR -->|direction| BF
    BF -->|open questions| RS[research]
    RS -->|findings| BF
    BF -->|brief| DW_P[docs-writer · product]
    BR -->|direction| DW_P
    DW_P -->|requirements| DW_T[docs-writer · technical]
    DW_T -.->|record decision| DW_A[docs-writer · ADR]
    DW_P -->|requirements| ET[epic-tracker]
    DW_F[docs-writer · feature PRD/design doc] -->|feature source| ET
    DW_T -->|technical context| ET

    DW_P -.->|identity input| SB[design-md-builder]
    SB -.->|visual identity| CU[craft-ui]
    DW_P -.->|product requirements| AF[app-flow]
    AF -.->|flow map| CU
    DW_P -.->|content input| CW[copywriting]
    CU -.->|mockup| CW

    ET -->|delivery item| SD[spec-driven]
    DW_T -.->|technical context| SD
    CU -.->|mockup| SD
    CW -.->|final copy| SD

    SD -.->|review changes| RL[review-lens]
    SD -.->|commit or pull-request| GH[git-helpers]
    RL -.->|review findings resolved| GH
    classDef plain fill:transparent,stroke:transparent
```

Dotted arrows show optional handoffs. The visual path goes through `design-md-builder` to `craft-ui`. `copywriting` can supply final copy after it. `review-lens` and `git-helpers` act after implementation when needed.

**debug-tools**, **rule-creator**, **domain-modeling**, **grill-me**, **notes**, **handoff**, **session-retro**, **skill-feedback**, and **wrap-up** run when their own jobs are needed.
**storytelling** runs at any phase and reads whatever materials exist.

## Using the Flow

For a feature, a common route is:

1. `brainstorm` -> direction and constraints from a vague idea.
2. `briefing` -> context, objectives, audience, constraints, and gaps.
3. `research` -> evidence for open questions when needed.
4. `docs-writer` -> product or feature requirements.
5. `docs-writer` -> technical decisions and trade-offs when needed.
6. `epic-tracker` -> delivery work in the tracker.
7. `design-md-builder` -> visual identity when a visual path is needed.
8. `craft-ui` -> wireframes and mockups when this visual path is used.
9. `copywriting` -> final copy when needed, including after the visual path.
10. `spec-driven` -> feature specification and implementation.
11. `review-lens` -> review of the changes when needed.
12. `git-helpers` -> commits and pull requests when needed.

### Feedback loop

`spec-driven` discovers coherence gaps during implementation and signals back:

```
spec-driven discovers gap (missing entity, orphan flow, NFR drift)
    --> records the gap in PROJECT.md ## Gotchas
    --> user reruns docs-writer with update mode
    --> docs-writer re-enters the responsible phase scoped to the gap
    --> spec-driven resumes with updated technical doc
```

## Output Structure

```
.artifacts/
├── archive/
│   ├── features/   # docs-writer: feature PRD/design doc folders archived manually
│   └── specs/      # spec-driven: specs archived manually
├── design/         # design-md-builder: tune session events · craft-ui: structure.yaml + wireframes/ + mockups/ + experiments/
├── features/       # docs-writer: feature PRD and design doc per feature
├── implement/      # implement: exploration notes and worktrees per spec
├── research/       # research: <topic>.md reports · spec-driven: research cache
└── specs/          # spec-driven: per-feature artifacts and state

docs/
├── adr/            # docs-writer: append-only decision log
├── design/         # design-md-builder: locked direction (moodboard.md) · craft-ui: chosen mockup · storytelling: storytelling.md
├── intents/        # write-intents: <id>-<slug>.md per intent
├── product/        # briefing: briefing.md · brainstorm: brainstorm.md · docs-writer: project PRD · copywriting: copy.yaml · app-flow: FLOWS.md
├── specs/          # write-spec: <NNN>-<slug>.md per spec when no tracker is configured
└── tech/           # docs-writer: design-doc

GLOSSARY.md         # domain-modeling: canonical domain terms
PROJECT.md          # spec-driven: committed project memory
```

Skills write to `docs/` (committed, human-facing) and `.artifacts/` (gitignored agent workspace).

## License

MIT
