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
| **[code-review](skills/engineering/code-review)** | Confidence-scored review of local changes, a branch, or a pull request, in quick and deep modes, checked against its issue |
| **[commit](skills/engineering/commit)** | Conventional commits, one per subject, with messages written from the staged diff |
| **[debug-tools](skills/engineering/debug-tools)** | Evidence-led debugging, from investigation to verified fix |
| **[implement](skills/engineering/implement)** | Implement a spec with each task in a fresh sub-agent integrated on one branch, several standalone tasks in parallel on their own branches, or one task or request on the current branch or a new one |
| **[prototype](skills/engineering/prototype)** | Answer a question about logic or UI with throwaway code |
| **[pull-request](skills/engineering/pull-request)** | Open a pull request with evidence and follow its CI, or merge one that is ready |
| **[spec-driven](skills/engineering/spec-driven)** | Spec-driven feature development from spec to delivery, with acceptance-criteria traceability |
| **[strip-comments](skills/engineering/strip-comments)** | Delete narrating and excusing comments and fix the code they were covering |
| **[tdd](skills/engineering/tdd)** | Build a change test-first, with tests anchored to the spec, issue, or request at confirmed seams |
| **[to-intents](skills/engineering/to-intents)** | Turn inputs into concrete intents with the user, saved as Linear documents or local files |
| **[to-spec](skills/engineering/to-spec)** | Turn agreed context into a behavior and technical specification tracked as an issue |
| **[to-tasks](skills/engineering/to-tasks)** | Break a plan, a spec, or the conversation into tasks with their blocking tasks, registered in the tracker |
| **[tracker-config](skills/engineering/tracker-config)** | Configure the project's issue tracker, Linear or GitHub, in the repository's local git config |
| **[triage](skills/engineering/triage)** | Size an input or locate the work, and name the next skill |

### Product

| Skill | Description |
| ----- | ----------- |
| **[app-flow](skills/product/app-flow)** | Plan, audit, and refine app flows for a website, a mobile app, or another product surface, one flow per task |
| **[brainstorm](skills/product/brainstorm)** | Structured idea exploration from a blank space or an existing plan, diverge to converge |
| **[brief](skills/product/brief)** | Brief from the available materials: background, objectives, audience, scope, constraints, and gaps |
| **[copywriting](skills/product/copywriting)** | Copy for brand, product, and UX surfaces — write, extract, refresh, revoice, sync, plus critique and audit |
| **[craft-ui](skills/product/craft-ui)** | Wireframe the arrangement, then mockup the visual direction, and deliver the chosen one |
| **[design-md-builder](skills/product/design-md-builder)** | Visual identity — explore a direction, assess or evolve an existing one, and author its tokens |
| **[domain-language](skills/product/domain-language)** | Canonical domain vocabulary: challenge, sharpen, and record terms as they resolve |
| **[epic-tracker](skills/product/epic-tracker)** | Epics, stories, spikes, and bugs — tracked in Linear or GitHub |
| **[open-pencil-workflows](skills/product/open-pencil-workflows)** | Batch edits, auto-layout fixes, and layout checks for OpenPencil designs |
| **[research](skills/product/research)** | Sourced evidence on a product or code question: findings, implications, unknowns, and open questions |
| **[storytelling](skills/product/storytelling)** | Story and experience direction for a site: thesis, tension, arc, pacing, and the role of interaction and movement |
| **[write-docs](skills/product/write-docs)** | Product and technical documents through guided discovery, from requirements to decisions |

### Productivity

| Skill | Description |
| ----- | ----------- |
| **[anti-slop](skills/productivity/anti-slop)** | Edit drafts into sharper, more human prose, with a report of each change against the original |
| **[create-rule](skills/productivity/create-rule)** | Write standing agent rules at project or user level |
| **[create-skill](skills/productivity/create-skill)** | Write a new skill that follows the repository's conventions |
| **[grill-me](skills/productivity/grill-me)** | Round-by-round interview of a plan until every decision is settled, then reports terms and decisions to record |
| **[handoff](skills/productivity/handoff)** | Save and resume conversation state across sessions |
| **[plain-spoken](skills/productivity/plain-spoken)** | STE-inspired technical prose with less jargon and preserved precision |
| **[retro](skills/productivity/retro)** | Propose changes to the agent's environment from what went wrong in a session |
| **[skill-feedback](skills/productivity/skill-feedback)** | Report a skill's defects from the session where it ran, ready for the session that edits it |
| **[skill-reliability](skills/productivity/skill-reliability)** | Score a skill's trigger precision and workflow risk, then propose verifiable fixes |
| **[take-notes](skills/productivity/take-notes)** | Obsidian notes for projects, challenges, brag docs, and transcriptions |
| **[wrap-up](skills/productivity/wrap-up)** | Session and daily notes in Obsidian at the end of a work session |

## How They Connect

```mermaid
flowchart TD
    CTX["context or materials"]:::plain --> BF[brief]
    IDEA["vague idea"]:::plain --> BR[brainstorm]
    BR -->|direction| BF
    BF -->|open questions| RS[research]
    RS -->|findings| BF
    BF -->|brief| DW_P[write-docs · product]
    BR -->|direction| DW_P
    DW_P -->|requirements| DW_T[write-docs · technical]
    DW_T -.->|record decision| DW_A[write-docs · ADR]
    DW_P -->|requirements| ET[epic-tracker]
    DW_F[write-docs · feature PRD/design doc] -->|feature source| ET
    DW_T -->|technical context| ET

    DW_P -.->|identity input| SB[design-md-builder]
    SB -.->|visual identity| CU[craft-ui]
    DW_P -.->|product requirements| AF[app-flow]
    DW_P -.->|content input| CW[copywriting]
    CU -.->|mockup| CW

    ET -->|delivery item| SD[spec-driven]
    DW_T -.->|technical context| SD
    CU -.->|mockup| SD
    CW -.->|final copy| SD

    SD -.->|review changes| RL[code-review]
    SD -.->|commit| CM[commit]
    SD -.->|open a pull request| PR[pull-request]
    RL -.->|review findings resolved| PR
    classDef plain fill:transparent,stroke:transparent
```

Dotted arrows show optional handoffs. The visual path goes through `design-md-builder` to `craft-ui`. `copywriting` can supply final copy after it. `code-review`, `commit`, and `pull-request` act after implementation when needed.

**debug-tools**, **prototype**, **create-rule**, **create-skill**, **domain-language**, **grill-me**, **take-notes**, **handoff**, **retro**, **skill-feedback**, and **wrap-up** run when their own jobs are needed.
**storytelling** runs at any phase and reads whatever materials exist.
**open-pencil-workflows** extends the official [open-pencil](https://github.com/open-pencil/open-pencil/tree/master/skills/open-pencil) skill and needs it installed.

## Using the Flow

For a feature, a common route is:

1. `brainstorm` -> direction and constraints from a vague idea.
2. `brief` -> context, objectives, audience, constraints, and gaps.
3. `research` -> evidence for open questions when needed.
4. `write-docs` -> product or feature requirements.
5. `write-docs` -> technical decisions and trade-offs when needed.
6. `epic-tracker` -> delivery work in the tracker.
7. `design-md-builder` -> visual identity when a visual path is needed.
8. `craft-ui` -> wireframes and mockups when this visual path is used.
9. `copywriting` -> final copy when needed, including after the visual path.
10. `spec-driven` -> feature specification and implementation.
11. `code-review` -> review of the changes when needed.
12. `commit` -> commits when needed.
13. `pull-request` -> pull requests when needed.

### Feedback loop

`spec-driven` discovers coherence gaps during implementation and signals back:

```
spec-driven discovers gap (missing entity, orphan flow, NFR drift)
    --> records the gap in PROJECT.md ## Gotchas
    --> user asks write-docs to update the affected document
    --> write-docs updates only the parts the gap touches
    --> spec-driven resumes with updated technical doc
```

## Output Structure

```
.artifacts/
├── archive/
│   └── specs/      # spec-driven: specs archived manually
├── design/         # design-md-builder: tune session events · craft-ui: structure.yaml + wireframes/ + mockups/ + experiments/
├── implement/      # implement: checklist and notes per spec
├── intents/        # to-intents: <id>-<slug>.md per intent, when not saved in Linear
├── prototypes/     # prototype: one HTML file per question, outside a repository
├── research/       # research: <topic>.md reports · spec-driven: research cache
└── specs/          # spec-driven: per-feature artifacts and state

docs/
├── adr/            # write-docs: append-only decision log
├── design/         # design-md-builder: locked direction (moodboard.md) · craft-ui: chosen mockup · storytelling: storytelling.md
├── features/       # write-docs: feature PRD and design doc per feature
├── glossaries/     # domain-language: <context>.md per context, when the glossary is split
└── product/        # brief: brief-<slug>.md · brainstorm: brainstorm-<work>.md · write-docs: project PRD and design-doc · copywriting: copy.yaml · app-flow: FLOWS.md

DESIGN.md           # design-md-builder: visual identity tokens
GLOSSARY.md         # domain-language: canonical domain terms
PRODUCT.md          # write-docs: product positioning
PROJECT.md          # spec-driven: committed project memory
```

## License

MIT
