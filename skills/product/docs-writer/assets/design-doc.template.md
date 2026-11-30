Use this template as written:
<!--
Design Doc skeleton. Remove an optional section that has no content. Delete every comment and replace every square-bracket slot before writing the file.

ALWAYS use this exact template structure.
-->

# Design Doc: [Project Name]

- Created: [YYYY-MM-DD]
- Updated: [YYYY-MM-DD]

## Overview

[One paragraph: the system and what it does.]

```mermaid
[System-context or component diagram]
```

## Stack

- **[Layer]:** [technology] — [one-line justification] ([ADR-NNN, when an ADR records the choice])

## Architecture

[Modules or layers, how they communicate, and where each responsibility lives. Add Mermaid diagrams when they clarify the design.]

## Data Model

<!-- Optional. -->

[Main entities and their relationships.]

## External Integrations

<!-- Optional. -->

- **[Service]:** [use, and behavior on failure]

## Infra & Deploy

- **Hosting:** [where the system runs]
- **Environments:** [the environments in use]
- **CI/CD:** [how a change reaches production]

## Non-Functional Requirements

[For each PRD non-functional requirement the design must satisfy, how the design meets it. Name the requirement in a few words; do not restate it. Cover only the requirements that shape the design.]

- **[Non-functional requirement]:** [how it is met]

## Conventions

<!-- Optional: only what is not documented elsewhere. -->

- [Folder structure, code patterns, or testing approach.]

## References

<!-- One link per line to a related document that exists, such as the PRD or an ADR: the repository path as the link text and the path relative to this document as the target. Write a URL bare. Write `- None` when none exists. -->

- [[repository path]]([path relative to this document])

## Sources

<!-- One link per line to a file the user supplied as input: the repository path as the link text and the path relative to this document as the target. Write a URL bare. Write `- None` when none was supplied. -->

- [[repository path]]([path relative to this document])

MUST NOT contain: product KPIs, personas, journey walkthroughs, or restated PRD prose or requirement text — cite the PRD and name its requirements in a few words instead; nor product framing; nor conversation narrative ("as discussed", "we agreed", "the user confirmed").
