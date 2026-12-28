# Epic Tracker

Manages the delivery lifecycle from roadmap and epic planning to stories, spikes, and bugs, in an external tracker.

## What It Does

```mermaid
flowchart TD
    USER[User request] --> CR[create:<br>epic, story, spike, or bug mode]
    USER --> ED[edit-artifact]
    USER --> ST[sync-state]
    PRD[docs/product/PRD.md] -->|project planning| PE[plan-epics:<br>ICE framework, order, partition, deps]
    FPRD[feature PRD/design doc] -->|feature source| FT[create-from-feature:<br>size into epic, story, spike, or bug]
    EPIC[Existing epic] --> BD[break-down-epic]
    PE -->|when asked| RM[(docs/product/ROADMAP.md)]
    RM -.reads its entry.-> MODES
    CR -->|loads one| MODES[mode files:<br>epic, story, spike, bug]
    FT -->|loads the sized type| MODES
    PE -->|loads the epic mode| MODES
    BD -->|loads story and spike| MODES
    CR --> SY[Tracker operations]
    FT --> SY
    PE --> SY
    BD --> SY
    ED --> SY
    ST --> SY
    SY --> LN[(Linear)]
    SY --> GH[(GitHub)]
```

| Phase | Output |
| ----- | ------ |
| Plan | Project PRD only, through `plan-epics`: the epic set, cut by user outcome and grouped into milestones, shown as a draft in the chat for your approval, then each epic sent to Draft; the optional `docs/product/ROADMAP.md` is written after that approval when you ask for it |
| Break down | An existing epic, through `break-down-epic`: its stories, each with its user stories, and its spikes, shown as a draft in the chat for your approval, then each child sent to Draft |
| Size | Feature PRD or feature design doc only, through `create-from-feature`: the document cut along the epic seams into an epic (two or more units), or a standalone story, spike, or bug (one unit); no roadmap is written |
| Discover | Through `create`, or a planning, breakdown, or sizing run, the mode of the artifact's type: an epic reads the feature source or the project PRD, PRODUCT, and roadmap entry; a story, spike, or bug settles its parent; a bug also parses pasted signals |
| Draft | Epic, story, spike, or bug body composed to its canonical template under its mode's rules, plus dispatch inputs; the acceptance criteria of a story or bug and the exit criteria of a spike are validated before anything reaches the tracker |
| Edit | An existing artifact, through `edit-artifact`: the body or metadata conformed to the same template and validated when a condition changed |
| Sync | Tracker artifact and URL, created and updated in the tracker that `tracker.*` names; the tracker is the single source of truth for state |

## Usage

```text
create a roadmap of epics from the PRD
break this epic into stories
create issues from this feature design doc
create an epic for the billing redesign
add a story to the billing epic
edit the story and update its acceptance criteria
report a bug with reproduction steps and severity
create a spike to compare queue providers
list epics and what is in progress
mark this story done
cancel this task because it will not be delivered
move this story to the onboarding epic
block this story on ENG-42
```

## Output

Artifacts live in the tracker; the skill writes no local files for them. `docs/product/ROADMAP.md` is written only when you ask for a roadmap. Tracker configuration is outside this skill; tracker-config owns it.

## Requirements

- **Required:** the tracker settings under `tracker.*` in the repository's local git config, written by tracker-config. Without them, no tracker artifact can be created.
- **Required:** Linear MCP for Linear; for GitHub, GitHub MCP or the authenticated `gh` CLI.
- **Required:** `python3` for the bundled condition and requirement checks. Standard library only.

## Integration

`plan-epics` names the `write-docs` skill when `docs/product/PRD.md` is missing.

## FAQ

**Q: Do I have to use a tracker?** A: Yes. The tracker is the single source of truth; the skill keeps no local artifact copy. Missing configuration or access is reported without starting setup.

**Q: Am I asked before every push?** A: No. Operations use the existing configured destination; `plan-epics`, `break-down-epic`, and `create-from-feature` wait for your approval of the draft. An explicit destination applies to one artifact without changing saved settings; a child must remain in the same tracker as its parent epic.

**Q: Does every feature design doc or PRD become an epic?** A: No. `create-from-feature` cuts the document along the same seams `plan-epics` uses on the project PRD and counts what falls out. Two or more units make it an epic; one unit is a standalone story, spike, or bug. Document length is not a seam, and the sized result is settled with you before anything is created. The project PRD is the exception — it describes the whole product, so it always yields epics.

**Q: Can I create an epic, story, spike, or bug without running `plan-epics`?** A: Yes. The `create` job drafts your request to the canonical template and pushes to the tracker. It runs no derivation, partition, coverage, or ICE — those belong to `plan-epics` and `break-down-epic`. Creating directly works whether or not a PRD exists.

**Q: Can I plan without creating anything in the tracker?** A: Yes. `plan-epics` shows the plan as a draft and creates nothing until you approve it. To keep the plan, ask in the chat for only the roadmap: the plan stays in `docs/product/ROADMAP.md` with nothing created. Ask later to create the epics from the roadmap; that request is the authorization, so no second draft is shown.

**Q: What happens when I push and the tracker is unavailable?** A: The draft stays in the session and the failure is reported. Any partial write is reported with its ID and URL. An uncertain write is checked before retrying.

**Q: What if someone edits the issue while I'm editing it here?** A: Every write to an existing artifact refetches immediately before it lands. When the tracker moved underneath, the skill surfaces the divergence and asks before overwriting — a teammate's edit is never silently destroyed.

**Q: Can a story, spike, or bug exist outside an epic?** A: Yes. Standalone means no parent epic — the artifact is created without an `epic_id`. A standalone story carries no requirement link, since no epic declares the requirements it would link to.

**Q: What is the difference between done and cancelled?** A: Both close the artifact. `done` means delivered and `cancelled` means dropped, so work abandoned rather than finished is `cancelled` and the tracker never reports it as shipped. Blocked is not a status; waiting on another artifact is carried by `blocked_by`.

**Q: What happens when I close an epic or a story that still has open children?** A: The skill says how many issues beneath it are still open and asks before closing. It never closes a child to make the parent's status true.

**Q: Does the skill write tasks?** A: No. It lists, moves, blocks, and closes tasks that exist in the tracker, and never creates one or edits its body.

**Q: Does the skill set priority or estimates for me?** A: No. Priority and estimates travel only when stated, independently of severity, dependencies, scope, and roadmap position. An epic carries no estimate. Unsupported metadata is reported.

**Q: Can I change dependencies after an artifact is created?** A: Yes. "block this on ENG-42" and "unblock this" work for the life of the artifact. Only `blocked_by` is stored, in the tracker's native relation, and no artifact body carries a copy of it, so the tracker's relations panel is what is live.

**Q: How are milestones assigned?** A: When `plan-epics` groups the epics into milestones, each epic takes its settled milestone, reusing an existing one or creating it with no date, and every story, spike, and bug under the epic mirrors it. An ungrouped set and a standalone artifact carry none, and a milestone changed by hand is confirmed before it is overwritten.
