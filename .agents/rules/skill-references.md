---
paths:
  - "skills/**/*.md"
---

## One Routing Level

**Impact: HIGH**

`SKILL.md` selects the procedure; the procedure loads the material its steps need. A procedure never hands the job to another procedure, and material never links to another file.

A load is a step: the procedure says when to read the file and what it buys. A constraint two procedures need is one material file, loaded by each at the step that needs it, so a condition that only surfaces mid-procedure is still delivered.

**Incorrect:**

```markdown
<!-- references/create-pull-request.md -->
For the wording, see [message-sourcing.md](../references/message-sourcing.md).
```

**Correct:**

```markdown
<!-- references/create-pull-request.md -->
4. **Load [message-sourcing.md](references/message-sourcing.md)** · the diction bar and the sourcing rule. Done when every line of the body comes from a hunk read in Step 3.
```

## Reference Header

**Impact: MEDIUM**

Open with the H1. A procedure uses the same words as the index branch that selects it, which makes the pair checkable by comparison; a material file names its topic, and its branch states when to load it. Then one sentence: the result a procedure produces, or what the material provides. A single-job skill has no branch label, so its H1 names the job and the sentence carries the payload.

**Incorrect:**

```markdown
# Commit

## When to Use

Load this when the user asks to commit.
```

**Correct:**

```markdown
# Commit

Creates a conventional commit from the actual changes.
```

## Procedure Ends Where the Job Ends

**Impact: MEDIUM**

Every step declares its input, action, and completion condition. A check that can fail carries a line saying where to return. The file ends at its outcome and never hands over the next job.

**Incorrect:**

```markdown
## Next Steps

After generating the spec, run the design phase.
```

**Correct:**

```markdown
2. **Fill** the template at `assets/spec.md`; done when every section it lists is written, or removed as its rule allows.
```

## Scripts and Tool Calls

**Impact: MEDIUM**

A script takes input from arguments, including every path, and reports through the exit code: `0` for success, non-zero with an actionable message on stderr. A mutation is idempotent or refuses a second run. The step anchors its completion condition to the exit code, so a broken script fails loudly.

Name every MCP tool as `Server:tool_name`.

**Incorrect:**

```markdown
Run the validator and check that the output looks right. Call create_issue.
```

**Correct:**

```markdown
Run `python3 scripts/validate_fields.py fields.json`; done when it exits `0`, and a non-zero exit lists the offending field and returns to step 2. Call GitHub:create_issue.
```

## Assets Hold Data

**Impact: MEDIUM**

A template one job fills stays inline in that job's procedure, under `## Output format`.

A template lives in `assets/` when several jobs fill it, named for the artifact it produces. The step that uses it says whether to fill it as written or adapt it.

Wherever it lives, write the template in prose: one opening sentence with the title, the fixed lines, and the rule for an empty or optional section, then a numbered list of the sections in order, each as `**<Section>:**` followed by what it carries, with every literal form in code. What the output must not carry goes under `## Rules`. No `{{slots}}`, no `{notes}`, no rigidity line.

**Incorrect:**

```text
skill-name/templates/spec.md
```

````markdown
Use this template as written:

```markdown
## Summary
{{one-paragraph summary}}
{MUST NOT name a sibling task}
```
````

**Correct:**

```text
skill-name/assets/spec.md
```

```markdown
Every spec opens with the title `# <Feature>`, then the sections below, each written as `## <title>` in this order. A section with nothing to record reads `None.`

1. **Summary:** what the feature delivers and why, in one or two sentences.
2. **Out of scope:** what the feature leaves out, in its own terms.
```
