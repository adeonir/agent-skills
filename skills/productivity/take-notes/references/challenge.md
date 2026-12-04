# Challenge Note

Creates or updates the note for a technical challenge from an interview process.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Gather the challenge info
- [ ] Step 2: Set the path
- [ ] Step 3: Check for an existing note
- [ ] Step 4: Compose the note
- [ ] Step 5: Write the note
- [ ] Step 6: Report
```

1. **Gather.** Load [note-conventions.md](note-conventions.md) · the vault access and the filename, body, link, update, and report rules. Gather the company, when the challenge is part of an interview process, a brief description, the tech stack, and the time constraints. Done when each is known or stated as absent.

2. **Set the path.** The note lives at `Challenges/<Company>/<Type Topic>.md`, in Title Case; use a context name such as `Algo` when no company applies. Examples: `Challenges/Stripe/System Design URL Shortener.md`, `Challenges/Algo/Binary Tree Traversal.md`. Done when the path is set.

3. **Check for an existing note.** Search for it:

   ```text
   obsidian vault="<vault>" search query="<Type Topic>" path="Challenges/" format=json
   ```

   When a note exists, update it as Updating an Existing Note in note-conventions.md states. Done when the path is free, or the update is chosen.

4. **Compose.** Compose the note in the form Output format states, or the update, then check it against Rules; rewrite every line that fails. Done when every section carries its content.

5. **Write.** Create the note with Create, or Patch it for an update. Done when the CLI prints `Created:` or `Overwrote:`.

6. **Report.** Report as Reporting the Note in note-conventions.md states. Done when the report carries the path and the summary.

## Output format

The note opens with YAML frontmatter carrying `created` and `updated` as `YYYY-MM-DD`, `company`, `stack` as a list of technologies, and `tags`: `challenge`, `interview`, then tags derived from the content. Then the heading `# <Challenge Description>` and these parts in order, every part after the first written as a `## <title>` section:

1. **Context paragraph:** what the challenge was about, its constraints (time, tools, scope), the environment, the initial reaction, and how the problem was framed before diving in.
2. **Approach:** the thought process and the trade-offs considered.
3. **Solution:** the code or the architecture, a mermaid diagram for a system design, and the time and space complexity for an algorithm.
4. **Learnings:** bullets on what was learned, what could be done differently, and the feedback received, when any.
5. **Observations:** `- #<category> <observation>` bullets, such as `#technique` for the approach or pattern used and `#lesson` for a key takeaway.
6. **Relations:** `- [[<note>]]` bullets, one per related note.

## Rules

- Paraphrase the challenge text; never copy it verbatim.
- Record a failed attempt as fully as a success.
