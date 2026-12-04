# Brag Entry

Adds an achievement to the brag document for the current period.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Determine the period file
- [ ] Step 2: Gather the achievement
- [ ] Step 3: Compose the entry
- [ ] Step 4: Write the note
- [ ] Step 5: Report
```

1. **Determine the period.** Load [note-conventions.md](note-conventions.md) · the vault access and the filename, body, link, update, and report rules. Search `Brags/` for the current year:

   ```text
   obsidian vault="<vault>" search query="YYYY" path="Brags/" format=json
   ```

   When quarter files (`YYYY Qn.md`) exist, use the current quarter's file; otherwise use the year file (`YYYY.md`). Use a quarter file for a new year only when the user asks for one. Done when the target filename is known and whether it exists.

2. **Gather.** Gather what was accomplished, the context (project, team, situation), the result with a metric, and the category: Impact (business results, user metrics), Technical (architecture, performance, reliability), or Growth (learning, mentoring, new skills, feedback received). Done when each of the four is known.

3. **Compose.** For a new file, compose the note in the form Output format states; for an existing file, compose the entry for its category section. Check it against Rules. If the entry carries neither a metric nor a stated proxy, return to Step 2. Done when the entry carries one of them.

4. **Write.** Create a new file with Create. For an existing file, read it, then Patch the entry in: insert it before the heading after the entry's category (`## Technical` for Impact, `## Growth` for Technical, `## Observations` for Growth), followed by a blank line. Done when the CLI prints `Created:` or `Overwrote:`.

5. **Report.** Report as Reporting the Note in note-conventions.md states. Done when the report carries the path and the entry's summary.

## Output format

The note opens with YAML frontmatter carrying `created` and `updated` as `YYYY-MM-DD`, and `tags`: `brag`, `career`, then tags derived from the content. Then the heading `# <YYYY or YYYY Qn>`, matching the filename, and these parts in order, every part after the first written as a `## <title>` section:

1. **Period paragraph:** what the period looked like — themes, milestones, shifts in focus — enough that a later reader can reconstruct what mattered and why these achievements stand out.
2. **Impact:** one entry per achievement, as a bold bullet naming the achievement with its metric, then the indented sub-bullets `- Context:` with the situation and `- Result:` with the quantified outcome.
3. **Technical:** bullets on technical achievements and architecture decisions.
4. **Growth:** bullets on new skills, mentoring, and feedback received.
5. **Observations:** `- #<category> <observation>` bullets, such as `#achievement`, `#growth`, and `#impact`.
6. **Relations:** `- [[<note>]]` bullets, one per related note.

An Impact entry in its final form:

```markdown
- **Reduced API latency by 40% through query optimization**
  - Context: Checkout refactor project
  - Result: Improved user experience, reduced server costs by $2k/month
```

## Rules

- Quantify every entry with a metric, a percentage, or a time saved: "reduced p99 latency from 800ms to 220ms", never "improved performance". When data is unavailable, state the proxy: "estimated 30% fewer support tickets in the affected flow".
