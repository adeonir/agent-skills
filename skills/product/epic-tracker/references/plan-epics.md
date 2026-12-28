# Plan Epics

Derive the epic set from the project PRD, settle it, write the roadmap when the user asks for it, and create the epics in the tracker.

## Rules for every run

1. Decide derivation, ICE, ordering, partition, and dependencies here, and never re-decide them while writing the roadmap or drafting an epic.
2. Create epics only, never their children.
3. Draft every epic through the Epic mode file: canonical shape and gates are non-negotiable.
4. Write the roadmap only when the user asks for it. Show the draft in the chat and wait for approval before any write, unless the request is to materialize an existing roadmap as written.
5. Settle boundaries with the set: every epic states what it owns and what it does not before any epic is created.
6. Own the milestones: the settled milestone name travels as the `milestone` dispatch input on the epic's create. A set with no milestones passes none. This is the only origin of a milestone name, never hand-typed. On a re-run, reconcile each existing epic's milestone with its settled milestone: `fetch_artifact` reads what it carries now, and when that differs, confirm before dispatching `set_milestone` on the epic and cascading it to each existing child. A manual milestone that disagrees with an adopted epic's settled milestone is a divergence to confirm, never a silent overwrite.

## Roadmap as memory

`docs/product/ROADMAP.md`, when it exists, is this job's persisted memory of the settled plan; without it, the epics in the tracker are that memory. A later run reads the decisions back instead of re-deriving them, and the Epic mode reads the entry for the epic it is drafting. Do the heavy derivation only when there is nothing to read back:

- **No roadmap, no epics in the tracker** (`list_artifacts` filtered to epics): derive fresh, from Step 2.
- **No roadmap, epics in the tracker**: `fetch_artifact` each epic for its requirements and milestone as data, keep them as the settled set, derive only the delta against the PRD, and show it at Step 7.
- **A roadmap, and the request is to materialize**: read it, skip the derivation and the draft, and materialize from it at Step 9. The request is the authorization.
- **A roadmap, and the request is to change the plan** (an epic added or dropped, a reorder, a PRD that moved): read the roadmap plus the PRD, compute only the delta (epics added or dropped, reordered, requirements or dependencies moved), show it at Step 7, then re-write and materialize. A changed PRD earns the delta, never a fresh derivation: deriving again discards the set the user settled.

With a roadmap, the request picks the branch. Which one applies is in what was asked, not in a state to be inferred: nothing on disk records the PRD the roadmap was derived from.

Drift is surfaced, not detected. Before materializing from an existing roadmap, compare its `Updated` line with the PRD's last commit:

```bash
git log -1 --format=%ad --date=short -- docs/product/PRD.md
```

When the PRD is the newer of the two, say so and ask whether to replan or materialize the roadmap as written. This is a nudge, not a gate: an uncommitted PRD edit does not show up here, and nothing blocks on it.

Adjusting the roadmap means running this job again, never editing the roadmap directly.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Load the content rules and resolve the tracker
- [ ] Step 2: Derive the candidate epics
- [ ] Step 3: Score and order them
- [ ] Step 4: Partition the requirements
- [ ] Step 5: Set each epic's blocked_by
- [ ] Step 6: Group into milestones
- [ ] Step 7: Settle with the user. If the user changes the set, return to the step it affects
- [ ] Step 8: Write the roadmap when asked
- [ ] Step 9: Materialize the missing epics. If an epic fails a gate, return to sub-step 2 for that epic
- [ ] Step 10: Report
```

1. **Load the content rules and resolve the tracker.** Read [artifact-content.md](artifact-content.md) · what the conversation and the upstream sources may contribute to a body, and the title rule. Read [tracker.md](tracker.md) · the trust boundary, the metadata and milestone rules, and the create operation, and run its Resolve the Tracker section without changing the configuration. Done when the destination is resolved, or the missing prerequisite is reported.

2. **Derive the candidates.** Read [derivation.md](derivation.md) · the seams and the boundary rule, and cluster the PRD into epics by its seams: user outcomes as the primary seams, non-functional requirements that serve several outcomes as foundation epics. PRD tokens (section numbers, doc framing) never cross into an entry. Done when every candidate carries its one-line boundary.

3. **Evaluate and order.** Read [ice-scoring.md](ice-scoring.md) · the three axes and the ordering rule, and score the candidates. Order the set: **flow-dependency is primary and bounds the sequence** (an epic never precedes one it depends on), and **ICE decides within that bound**, breaking ties among unblocked peers. Where the ICE order differs from the PRD's priorities or its order of requirements, keep the ICE order and state the difference and its reason at Step 7. Done when the set has one order.

4. **Partition the requirements.** Assign every in-scope PRD requirement (each line under the Scope priorities and under Non-Functional Requirements) to **exactly one** epic: no orphans (every requirement lands on an epic, or its omission is confirmed), no duplicates (a requirement on two epics means the boundary is wrong). Later and Out of Scope items are not requirements and are not assigned. An epic with no requirements is legitimate: validation or enabling work derives from no PRD line.

   Check the partition by walking the PRD's requirements in order against the assignment: name each one that lands on no epic, and each one that lands on two. Resolve every hit with the user, by moving a boundary or confirming the omission, and walk again. Done when every requirement sits on one epic or its omission is confirmed.

5. **Decide the dependencies.** Set each epic's `blocked_by`: the epics that must finish before it can start. These are the hard edges the ordering respects; they are recorded per entry so a re-run reads them back instead of re-deriving. Done when each epic has its `blocked_by`, or none.

6. **Group into milestones.** The first milestone is the smallest run of the ordered set, foundation epics included, that resolves the problem the PRD states and carries every P0 requirement. The remaining epics form later milestones, or the set stays flat when it needs no grouping. When the user asked for a roadmap file, also state the ordering criteria, each epic's tags, and the Definition of Done: the conditions the release must meet, each with the check that proves it. Done when each epic has its milestone, or the set is flat.

7. **Settle with the user.** Show the proposed set as a draft in the chat: each epic with its one-line boundary (the outcome it owns and the adjacent one it does not), the requirements it owns, its dependencies, its position, and its milestone, plus the tags, ordering criteria, and Definition of Done when Step 6 set them. The user adds, drops, merges, splits, renames, or reorders. **Wait for explicit approval before writing anything**: approval authorizes creating the epics, unless the user asked in the chat for only the roadmap. Without approval, stop and report that nothing was written. Done when the user approved the set.

8. **Write the roadmap when asked.** When the user did not ask for a roadmap file, skip to Step 9. When the user asked for one, write the settled set to `docs/product/ROADMAP.md` in the format below. When the user asked for only the roadmap, skip to Step 10: the roadmap is written, nothing is materialized. Done when the roadmap holds the settled set, or none was asked for.

9. **Materialize.** Read [create-epic.md](create-epic.md) · the epic's discovery, requirement statements, dispatch inputs, and gates, and [epic.md](../assets/epic.md) · the template. Run `list_artifacts` filtered to epics, and create only the **missing** ones, in **dependency order**: a blocker before its dependents. The settled set records `Blocked by` as epic **titles**, the only stable reference before any epic has a tracker id; creating in dependency order means each epic's blockers already exist when it is created, so their titles resolve to tracker ids from the epic's roadmap link, the epics created earlier this run, or `list_artifacts`. For each missing epic:

   1. Take the resolved `blocked_by` ids, its milestone, and the requirements it owns as the dispatch inputs; the Epic mode's discovery runs on them as a planning run.
   2. Fill the template as written: each section its Output format lists, under its Rules.
   3. Pass the mode file's gates. A failed gate names the missing piece and returns to sub-step 2 for that epic.
   4. Dispatch it through the Create section of `tracker.md`.

   When `docs/product/ROADMAP.md` exists, write the tracker link of each epic created in this run into its entry. The partition is not re-validated here: Step 4 settled it with the PRD in hand, and a roadmap read back from a previous run carries a partition already settled with the user.

   On a re-run, `list_artifacts` also surfaces epics that no longer fit the current plan: offer to cancel (`update_status` `cancelled`), reparent (`set_parent`), or keep them; never auto-delete. A title that conflicts with an existing artifact follows the conflict handling in the Create section of `tracker.md`. Done when every settled epic exists in the tracker.

10. **Report.** End the run with one report for the whole set, never one per artifact: `docs/product/ROADMAP.md` when written and the epics' URLs, the set written in one to three sentences (what changed, on a re-run), and any open item the run leaves. Never paste the roadmap or an issue body. Done when the report carries the URLs and the set.

## Output format

`docs/product/ROADMAP.md` is committed alongside `PRD.md`. It serializes the settled set: this format owns the roadmap's form, never its content, so never reorder, re-partition, or re-derive an entry while writing it. It is one living document: update it in place on a re-run, never duplicate the file, and preserve untouched entries as settled.

The file opens with `# Roadmap: <project name>`, then two lines, `- Created: YYYY-MM-DD` and `- Updated: YYYY-MM-DD`. Set `Created` on the first write; bump `Updated` and refresh `## Sources` on every write. These are the only dates in the file. A paragraph follows that states what the roadmap sequences and the criteria that set its order, that each title links to its tracker issue, and that an entry without a link is not materialized yet.

Each milestone is a phase heading, `## Phase N — <phase name>`, numbered from 0, over its epics. A roadmap with no milestones omits the phase headings; a flat roadmap is as valid as a phased one.

Each epic is an entry, numbered continuously across phases and rendered in the settled order. Its heading is `### N. <epic-title-in-kebab-case> · [<TRACKER-ID>](<tracker URL>)`; until the epic exists, the heading ends at the title, with no separator and no link. Under the heading, one to three sentences state the outcome the epic delivers and its boundary. Then the fields, in this order, each omitted when empty:

- `- **Driven by:**` the outcome or requirement that motivates the epic.
- `- **Requirements:**` the PRD requirements the epic owns, each in a few words, separated by semicolons.
- `- **Blocked by:**` the kebab-case titles of the epics it depends on.
- `- **Tags:**` comma-separated short signals from `foundation`, `high-risk`, `external-dependency`, and `validation`. Tags never replace the outcome description or introduce scheduling.

`## Definition of Done` follows the entries: a table with the header `| Criterion | How verified |`, one row per condition the release must meet, with the check that proves it. It may name requirements.

`## Sources` closes the file: a link to `docs/product/PRD.md` with the link text `docs/product/PRD.md` and the target `PRD.md`, and a link to `PRODUCT.md` with its repository path as the link text, only when `PRODUCT.md` exists.

Write the prose, headings, and field labels in the PRD's language, and keep the Definition of Done table header as stated above. Never put deadlines or dates, per-story detail, section numbers, `ADR-NNN`, or implementation specifics in an entry or in the Definition of Done. Inside an entry, requirements appear only in `Requirements` and dependencies only in `Blocked by`. The roadmap references its epics; epics never point back at it.
