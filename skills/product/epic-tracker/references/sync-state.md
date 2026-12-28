# Sync State

Change status, read delivery state, reparent an artifact, or edit its dependencies. A task in the tracker is an artifact here like any other.

## Rules for every run

1. Apply these delivery-state rules even when no artifact body is being drafted.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Resolve the tracker
- [ ] Step 2: Name the operation: list, status change, reparent, or dependency change
- [ ] Step 3: Run that operation. If the tracker moved underneath, confirm before writing
- [ ] Step 4: Report
```

1. **Resolve the tracker.** Read [tracker.md](tracker.md) · the trust boundary, the parent-epic resolution, the dependency and milestone rules, and the generic operations, and run its Resolve the Tracker section without changing the configuration. Done when the destination is resolved, or the missing prerequisite is reported.

2. **Name the operation.** Take it from the request: a list, a status change, a reparent, or a dependency change. Done when one operation is named.

3. **Run the operation.**

   **List** ("list epics", "what's in progress", "show the stories in this epic"). Reading delivery state is a tracker query, not a stored report: `list_artifacts` with the matching filter. Present the results; write nothing.

   **Status change** ("mark done", "cancel this", "won't fix", "move to in-progress"). A bare status change is an update like any other, and takes the same guard:

   1. `fetch_artifact` to read the current status, and the artifact's type.
   2. When the tracker's status already differs from what the user expects, surface it and confirm before proceeding: someone moved it.
   3. Closing an **epic** or a **story** (`done` or `cancelled`) is a claim about its whole subtree, so read the subtree first: `list_artifacts` filtered to that parent. When any child is not closed, surface how many and in which status, and confirm before proceeding. Never close or cancel a child to make the parent's status true; each child is its own decision, taken on its own artifact. Every other artifact closes without this read.
   4. Call `update_status` with the new value.

   **Reparent** ("move this to epic X", "reparent this story"). Settle the milestone guard **before** moving: `set_parent` replaces the parent link, so once it runs the artifact no longer points at the parent the guard compares against.

   1. `fetch_artifact` on the artifact: its current parent and its current milestone. This is the refetch every write already owes.
   2. When it has a parent, `fetch_artifact` on that parent for the milestone the artifact should be carrying. A match is ordinary inheritance. Anything else (a different milestone, or one on an artifact that was standalone) is state the skill did not put there, so confirm it before replacing it.
   3. `set_parent` with the target `parent_id`: the id or URL the user names, or an epic resolved through the parent-epic resolution when the request names an epic by title or names none.
   4. `fetch_artifact` on the target parent and dispatch `set_milestone` with the milestone it carries (none clears the artifact's milestone), so the artifact follows its parent under the milestone grouping.

   **Dependency change** ("block this on ENG-42", "unblock this", "this depends on X"). `set_dependencies` with the artifact's full `blocked_by` list, under the Dependencies rules and the same refetch guard as any other write. The relation is the record, and no body is written.

   Done when the listing is presented, or the tracker confirms the write.

4. **Report.** Report every status change, reparent, and dependency change as the Report section of `tracker.md` states. Done when the report carries the URL and what changed, or the listing is presented.
