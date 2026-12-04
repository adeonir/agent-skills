# Company Tracking

Creates or updates the note that tracks an application for a role at a company.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Gather the company info
- [ ] Step 2: Check for an existing note
- [ ] Step 3: Compose the note or the update
- [ ] Step 4: Write the note
- [ ] Step 5: Report
```

1. **Gather.** Load [note-conventions.md](note-conventions.md) · the vault access and the filename, body, link, update, and report rules. Gather the company name, the role title, the advertised stack, the status (applied, screening, interview, offer, rejected), and how the application started (referral, cold apply, recruiter outreach). Done when each is known.

2. **Check for an existing note.** The note lives at `Companies/<Company Name>/<Role> — <Company Name>.md`, for example `Companies/Stripe/Senior Frontend Engineer — Stripe.md`. Search for it:

   ```text
   obsidian vault="<vault>" search query="<Role> <Company Name>" path="Companies/" format=json
   ```

   When a note for the same role and company exists, ask whether to add a Timeline row or create a separate note, such as for a later re-application. Done when the path is free, or the user chose.

3. **Compose.** For a new note, compose it in the form Output format states. For an update, compose the Timeline row and its observation. Check it against Rules. Done when every status change carries its Timeline row and its observation.

4. **Write.** Create a new note with Create. For an update, read the note, then Patch the Timeline row and the observation in. Done when the CLI prints `Created:` or `Overwrote:`.

5. **Report.** Report as Reporting the Note in note-conventions.md states. Done when the report carries the path and what changed.

## Output format

The note opens with YAML frontmatter carrying `created` and `updated` as `YYYY-MM-DD`, `company`, `role`, `stack` as a list of technologies, and `tags`: `company`, `job-search`, then tags derived from the content. Then the heading `# <Role> — <Company Name>` and these parts in order, every part after the first written as a `## <title>` section. Decision is left out until the process ends.

1. **Context paragraph:** what the company does, what the role involves, and why the opportunity is interesting — the product, team, tech, or scope that drew attention — enough that a later reader still sees the full picture.
2. **Timeline:** a table with the columns `Date`, `Event`, and `Notes`, one row per event, starting with the application and how it started.
3. **Decision:** why the application was accepted, declined, ghosted, or paused, with the reasoning, not just the outcome.
4. **Observations:** `- #<category> <observation>` bullets, such as `#status` for the current status, `#impression` for an impression of the company or team, and `#lesson` for what the process taught.
5. **Relations:** `- [[<note>]]` bullets, one per related note.

## Rules

- Pair every status change with a Timeline row and an observation.
- Never overwrite or reorder an existing Timeline row.
