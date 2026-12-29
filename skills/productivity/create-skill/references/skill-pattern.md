# Skill Pattern

The files of a skill and the form of each one, built on the [Agent Skills](https://agentskills.io) specification and stricter than it in a few places.

## Contents

- The skill directory
- SKILL.md: frontmatter, opening, index, injected commands, length
- references/: header, procedure, material, naming
- scripts/: interface, invocation
- assets/
- MCP tools
- Host metadata

## The skill directory

```text
skill-name/
├── SKILL.md
├── references/
├── scripts/
├── assets/
└── agents/
    └── openai.yaml
```

The directory holds these five entries and nothing else, plus a `LICENSE` file when a copied passage requires its notice to travel with the text. `SKILL.md` and `agents/openai.yaml` are always present; the other three exist only when they hold a file.

Scope the skill to one job: one request in, one outcome out. A mode, a phase, or a depth setting belongs to that job while the outcome stays the same.

Make the skill a router when the requests it answers produce distinct end-to-end outcomes. Route each job to one file under `references/`.

Keep one routing level. `SKILL.md` selects the procedure, and the procedure loads the material its steps need. A procedure never hands the job to another procedure.

Behavior that makes the skill work belongs in `SKILL.md` and `references/`; behavior that involves one host belongs in that host's metadata. The skill keeps working when a host ignores a host-specific field.

## SKILL.md

### Frontmatter

| Field | Rule |
|-------|------|
| `name` | Same as the folder: 1 to 64 characters, lowercase letters, digits, and single hyphens, beginning and ending with a letter or digit. Unique across the library and distinct from a host's built-in command. |
| `description` | Third person, plain text, at or below 1024 characters, primary use case first. |
| `license` | Required when the skill copies a passage that carries a license obligation. |
| `compatibility` | Environment requirements: runtime, packages, network. Required when the skill has any. |
| `metadata` | Additional properties. |
| `allowed-tools` | Optional. Every step runs when a host withholds these tools. |

### Opening

Open with the H1, then one sentence stating what the skill covers, then `## Triggers` for a router or `## Workflow` for a single job.

The `SKILL.md` of a router holds the opening and the index. The procedures and the rules that shape their output live in the files it points to.

### Index

Put the index of a router directly after the opening. Give every procedure under `references/` exactly one entry, in this shape:

```text
- **<branch>** — <the situation that makes it relevant> → [references/<file>.md](references/<file>.md) · <what loading it buys>
```

For example:

```markdown
- **Commit** — the user asks to commit staged or unstaged changes → [references/commit.md](references/commit.md) · staging rules and the message bar
```

State a situation, not a topic, so the agent can choose from the entry alone. Material has no entry.

### Injected commands

A `` !`<command>` `` placeholder is replaced by the output of its command before the agent reads the file. Use it only in `SKILL.md`, because a reference reaches the agent with the placeholder unreplaced, and only with a command that reads state, because it runs on every invocation. A step that needs the output also carries the command, for a host that does not replace placeholders.

### Length

Keep the body at or below 150 lines. Move detail into the file that needs it.

## references/

### Header

Open with the H1, then one sentence: the result a procedure produces, or what the material provides. The H1 of a procedure reuses the words of the index branch that selects it; the H1 of a material file names its topic.

### Procedure

A procedure has this form, in a file under `references/` or in the `SKILL.md` of a single-job skill:

````markdown
## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Stage the files
- [ ] Step 2: Write the message from the diff
```

1. **Stage.** Stage by name the files that belong to this change. Done when `git diff --cached` shows exactly the intended set; when an unrelated file slipped in, return to this step.

2. **Write the message.** Write from the staged diff, taking the words from the hunks. Done when every line traces back to a hunk.
````

Every step declares its input and its action, and closes with `Done when`. Add the checklist only when the run crosses turns or repeats a step. End where the job ends, and never hand over the next one.

### Material

Use free sections. The step that needs the material loads it, and says what loading it buys. Material never links to another file. Put a `## Contents` list at the top of a file over 100 lines.

### Naming

Keep files directly under `references/`, in kebab case, named for the job or the topic they hold.

## scripts/

Bundle a script when the operation is deterministic and repeatable, when a wrong result is expensive or irreversible, or when the agent would write the same code on every run. Use prose for every other operation.

### Interface

1. Take input from arguments, paths included.
2. Report through the exit code: `0` for success, non-zero with an actionable message on stderr for failure.
3. Resolve the expected errors itself, with a message that says what to do next.
4. Justify every constant in a comment.
5. Be self-contained, or declare the dependency in `compatibility`.
6. Write only to the given paths.
7. Make a mutation idempotent, or refuse a second run.

### Invocation

State the exact command, the input, and what each exit code means, then anchor the step's completion condition to the exit code.

```markdown
3. **Validate.** Run `python3 <this-skill>/scripts/validate_fields.py fields.json`. Done when it exits `0`; a non-zero exit lists the offending field and returns to Step 2.
```

A skill with scripts says once, before its first command, that `<this-skill>` is the directory its `SKILL.md` was read from.

Have the agent run the script. When it must read the script to adapt the algorithm, say so: "See `scripts/<name>.py` for the extraction algorithm".

Pin every package the skill runs to a version, and never pipe a download into a shell. Take credentials from environment variables, never from the text of the skill.

## assets/

An asset is data that a procedure reads or fills.

- Keep a template in `assets/` only when several jobs fill it, named for the artifact it produces, such as `design.template.md`. A template that one job fills stays in that job's procedure, under `## Output format`.
- Write a template in prose: one opening sentence with the title, the fixed lines, and the rule for an empty or optional section, then a numbered list of the sections in order, each as `**<Section>:**` followed by what it carries, with every literal form in code. Put what the output must not carry under `## Rules`. Use no `{{slots}}` and no `{notes}`.
- Have the step say whether it reads or fills the asset, and whether to fill it as written or adapt it.

## MCP tools

Name every MCP tool as `Server:tool_name`. Have the step check that the server is available before it calls the tool, and say what to do when it is not: the alternative to use, or that the run stops. State in `compatibility` whether the server is required or optional.

## Host metadata

`agents/openai.yaml` holds what Codex displays and enforces: `interface.display_name` and `interface.short_description`, always present, and `policy` and `dependencies.tools` when the skill needs them.

Claude Code reads two fields, both outside the specification, from the `SKILL.md` frontmatter: `argument-hint`, the argument shown next to the command, and `disable-model-invocation`.

Let the agent start the skill by default. Reserve the start for the user when the skill has a side effect that a person should decide, such as a deploy, a send, a merge, or a publication, and declare it for each host: `disable-model-invocation: true` for Claude Code and `policy.allow_implicit_invocation: false` for Codex.
