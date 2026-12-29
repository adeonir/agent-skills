---
name: rule-creator
description: "Writes standing rules and project facts at project or user level, as a line in AGENTS.md or CLAUDE.md or as a rule file, from a stated convention or fact, an existing rule to change, or the sections of an oversized memory file. Use when adding a coding convention, standing preference, or project fact to the agent instructions, changing an existing rule, or splitting an oversized AGENTS.md or CLAUDE.md into rule files. Not for linter rules, procedural workflows, lifecycle hooks, or one-off task instructions."
compatibility: Requires python3.
---

# Rule Creator

Writes standing rules and project facts at project or user level, as a line in a memory file (`AGENTS.md` or `CLAUDE.md`) or as a rule file in the rules directories, from a statement, an existing rule, or an oversized memory file.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Identify the source
- [ ] Step 2: Select the sections
- [ ] Step 3: Classify
- [ ] Step 4: Check the context
- [ ] Step 5: Decide the destination
- [ ] Step 6: Render
- [ ] Step 7: Verify
- [ ] Step 8: Write
- [ ] Step 9: Clean the source
- [ ] Step 10: Report
```

Resolve `<this-skill>` to the directory this `SKILL.md` was read from; if the host does not expose it, stop and report an environment problem. A failed step stops the run; never write a partial rule file.

1. **Identify the source.** Run `python3 <this-skill>/scripts/rules_index.py`. It prints the rules in the four rules directories, with notes on a topic present in several directories, a symlink and its target, a dangling link, and a file that departs from the template. The source is one of three:
   - **Statement:** the user states a convention or a project fact.
   - **Existing rule:** the user names a rule to change. Match the name against the index as a filename, a topic, or a rule title. When several match, list them with their level and ask. When none matches, look for the rule in the memory files at both levels; when it is not there either, tell the user and stop. When the index marks the file as a symlink, name its target and state that the change writes through to every project linked to it. Read the file.
   - **Memory file:** the user names an `AGENTS.md` or `CLAUDE.md` to split. Load [memory-file.md](references/memory-file.md) · the destination each source sets, the verdicts, and the cleanup checks. Run `python3 <this-skill>/scripts/resolve_memory.py <memory-file>`, then set the source file and the destination directory as Source and Level in memory-file.md states.

   Done when the source is identified, and for an existing rule one file is read.

2. **Select the sections.** Memory file only. Keep the `## Rules` section that holds the `When | Read` table in `AGENTS.md`. Give each H2 and H3 the script listed a verdict as Verdicts in memory-file.md states, output the verdict list, and ask the user to confirm or amend it. Done when the user approved each verdict; an item without approval stays in the source.

3. **Classify.** Load [classify-and-context.md](references/classify-and-context.md) · the classifier, the context check, and the destination decision. Classify the statement, the changed rule, or each approved section. Done when every candidate reads as a declarative rule or a project fact; a rejected candidate is reported with the verdict and dropped, and the run stops when none is left.

4. **Check the context.** Run the context check for each candidate. For an existing rule, run it only when the change touches the scope or a stack. Done when every finding was flagged and the user decided it.

5. **Decide the destination.** Decide the level, the home, the form, and the scope as the destination decision states. A file the request names to write into is the destination: it fixes the level, the home, and the form. When splitting a memory file, the source fixed the level and the home, and the form is a rule file, so decide the scope only. An existing rule stays in its file unless the change moves its scope or its form. Name a new rule file for its topic: a kebab-case noun, lowercase ASCII, hyphens only (`testing.md`, `api-design.md`, never `rules.md` or `misc.md`); a subdirectory such as `frontend/testing.md` groups topics once a level holds many. Done when each candidate has its file and, for a rule file, its scope.

6. **Render.** Write each candidate as Output format states for its form, checked against Rules. Done when every part the rule carries is written and every optional part is either written or left out by its condition.

7. **Verify.** Check every candidate: it changes what the agent would do without it, and it states what to do, with a prohibition only where no positive wording holds the limit. A fact also names the exact path, command, or name. A convention also passes three checks: it carries an action verb (use, prefer, validate, reject, never, always); it cites a specific tool, file pattern, or syntax, never a gesture such as "format code properly" or "write good tests"; a reviewer reading a diff could point at a line and say it violates the rule. Done when every candidate passes its checks; one that changes nothing is reported and dropped, and any other failed check returns to Step 6.

8. **Write.** Write each line into the section of its memory file that covers the subject, or into a new section when none does, and change nothing else there. Write each rule file; in an existing one, keep the order of the rules the change does not touch. Run `python3 <this-skill>/scripts/rules_index.py` again. A template departure for a file written now returns to Step 6. For each new rule file in the agents home, update `AGENTS.md` as Home in classify-and-context.md states. Done when every line is in its memory file, the rule files pass the template check, and each required row exists or is recorded for Step 10.

9. **Clean the source.** Memory file only. Run `python3 <this-skill>/scripts/remove_sections.py <source-file> <heading>...` with the heading of each section that has a rule file, written now or found from an earlier run, then run `resolve_memory.py` on the memory file again and check it as Cleanup in memory-file.md states. Done when every extracted heading is gone and every kept or rejected heading is still listed; a failed check restores what was lost from the source text read in Step 1 and returns to the start of this step.

10. **Report.** Report three labelled fields: `Path`, one per file written; `Holds`, what the rule holds, or for an existing rule what changed, in one to three sentences; `Open items`, any pending `AGENTS.md` row, the link command the destination decision names, the sections removed and those already extracted for a memory file, or `none`. Done when the report carries all three fields and no rule text.

## Output format

A line in a memory file is one bullet of one or two sentences, in the style of the section it joins, with no title, impact, or example.

A rule file carries no H1. A path-scoped file opens with frontmatter holding `paths:` as a list of quoted globs; an unconditional file has no frontmatter at all. Then come the rules, HIGH first, then MEDIUM, then LOW, each made of these parts in order. An optional part with nothing to carry is left out.

1. **Title:** `## <Rule title>`, a noun phrase naming the constraint, such as `Test File Placement` or `No Implicit Any`, never a verb command such as `Use type instead of interface` or a single broad word such as `Types`.
2. **Impact:** the line `**Impact: HIGH**`, `**Impact: MEDIUM**`, or `**Impact: LOW**`. HIGH covers bug-prone code, a security risk, data loss, or a production break; MEDIUM covers consistency, maintainability, and team conventions; LOW covers style and cosmetic preference. When unsure, write MEDIUM.
3. **Explanation:** one paragraph of two to four sentences that states the constraint and its reason.
4. **Principles:** optional, when the rule holds independent principles clearer as a list than in the paragraph; `### Principles` with `- <principle>` bullets, one constraint each.
5. **Examples:** optional, when a concrete contrast helps a reviewer verify the rule; `**Incorrect:**` and `**Correct:**`, each followed by a fenced block, both with the same language tag.
6. **Reference:** optional, when a canonical source applies; the line `Reference: [<label>](<url>)`, one link to official docs, an RFC, or a style guide.

## Rules

- Every rule in a file shares the file's `paths:` scope; a rule that needs another scope goes in another file.
- Write `paths` as a list even with one entry, quote every glob, and add a second entry only when brace expansion does not fit. Never write an empty `---` block.
- The explanation or the line states the constraint or the fact directly: no preamble, no motivation history, no "this rule ensures" filler, and no trace of the conversation that produced it ("as discussed", "the user asked", "we agreed"). A changed rule states the rule as it now stands, never the change.
- Examples are the smallest snippet that shows the contrast, both blocks or neither, with no imports, setup, or comments unless they are the point of the rule.
- Never fabricate a reference, and never link internal docs that move or rot.
