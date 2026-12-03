---
name: storytelling
description: "Creates or revises the story and experience direction of a site. Use when a site needs one idea tying content, visual, and interaction together, when pages feel generic or disconnected, or when storytelling, narrative direction, or scrollytelling comes up. Not for visual identity, wireframes, storyboards, page layout, final copy, building the experience, code review, or auditing a built UI."
---

# Storytelling

Create or revise the story and experience direction of a site in one document, `docs/design/storytelling.md`, from whatever materials the project already holds.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Load the context
- [ ] Step 2: Assess the current experience; skip without a project site
- [ ] Step 3: Define the concept
- [ ] Step 4: Shape the arc
- [ ] Step 5: Direct the experience; return to Step 3 when the arc or the experience cannot carry the concept
- [ ] Step 6: Recommend
- [ ] Step 7: Write the document
- [ ] Step 8: Report
```

1. **Load the context.** Load [context.md](references/context.md) · the materials, the site roles, and the starting state. Find the materials, settle the role of each site, and detect the state the work starts from. Done when each material found has a kind, each site has a role, the state is known, and, with a project site, the work is marked evolve or new vision from the request or the user's answer.

2. **Assess the current experience.** When a project site exists, describe what it delivers today: read the code in the repository, and when the user supplied an address for the site, also render that address. Page by page, and within each page from top to bottom, record for each section what it communicates and whether it connects to the previous section on the same page or stands apart. Observations only; no concept exists yet to judge against. Without a project site, skip this step. Done when every section has an observation, or the step was skipped.

3. **Define the concept.** Write the thesis, the tension, and the feeling from the materials, and from the assessment only when the work evolves the current site. Where a material already states the message, the audience, or the objectives, use them and add only what the materials lack. A prior document's concept is the starting point: confirm, adjust, or replace it. Done when all three entries are written.

   - Thesis: one sentence the experience asserts.
   - Tension: what the visitor believes or feels on arrival that the experience must change.
   - Feeling: what the visitor feels and understands on leaving.

4. **Shape the arc.** Order the moments from tension to resolution, across one page or several. Each moment names what the visitor should feel or understand and its pace: peak (the moment that carries the weight of the story) or breather (the room before or after a peak). Neighboring moments on the same page alternate their pace; two neighbors share a pace only when the intent of the second says why. Each moment also names what leads to the next: what it leaves in the visitor that pulls them on, such as a question left open or a promise the next moment keeps; the last moment names what it leaves the visitor to do. When the arc spans pages, group the moments under the page that carries them; for every page after the first, name what it carries from the arc, such as the tension restated, so the story holds for a visitor who lands there directly. The story sets the number of moments; merge two moments that carry the same intent. Done when every moment has an intent, a pace, and a lead to the next, neighbors alternate or the intent justifies the repeat, every moment sits under a page and every page after the first carries an entry when the arc spans pages, and no two moments share an intent.

5. **Direct the experience.** Name each place an interaction earns a role in the story: what the visitor does, in words of intent, and what it makes them feel or understand, such as "the visitor undoes a step and feels that nothing is lost"; never a control, a widget, or a feature. Name the visual mood the story needs, in words. Name the moments where movement (motion, video, or scroll) serves the story and the role at each, such as revealing in stages or holding the scroll; a story that needs none says so and gives the reason. If the arc or the experience cannot carry the concept, return to Step 3. Done when every Experience entry is written and the arc and the experience carry the concept.

6. **Recommend.** When a project site was assessed or a visual identity exists, record what to preserve, what to reinterpret, and any conflict between the visual identity and the concept or the current experience. Recommendations stay in the document; the skill edits no existing artifact, code, or identity. Done when each recommendation names its subject, or the section is None because neither exists.

7. **Write the document.** Write the document in Output format, following Rules; Rules never appears in the document. State each entry as it stands, in present tense. When a prior document exists, revise it in place: keep every section the new materials do not touch. Set `Created:` on the first write and `Updated:` on every write, in the list under the title. Then run `python3 <this-skill>/scripts/check_storytelling.py docs/design/storytelling.md`, with `<this-skill>` resolved to the directory this `SKILL.md` was read from. Fix every ERROR; for each WARN on neighbors that share a pace, make the intent of the second say why or alternate the pace. Re-run until it reports no ERROR. Then re-read the document against the rules the script cannot check: a layout, grid, or wireframe described in words, a named typeface or palette, final copy, requirements or features, sibling artifact names outside References, the same fact in two sections, and the history of a decision. When a fix changes the content of an entry, return to the step that produced it. Done when the script reports no ERROR and the re-read finds no rule violated.

8. **Report.** Report the path, what the document holds in one to three sentences — what changed, on a revision — and the open questions it carries. Never paste the document. Done when the report is sent.

## Output format

The document opens with the title `# Storytelling`, then the lines `- Created: <YYYY-MM-DD>` and `- Updated: <YYYY-MM-DD>`, then the line "Each entry states direction for whoever builds; realization is theirs. Contest a draft by revising the document — not by deviating silently." Then all seven sections, each written as `## <title>` in this order:

1. **Concept:** three lines: `- Thesis:` one sentence the experience asserts; `- Tension:` what the visitor believes or feels on arrival that the experience changes; `- Feeling:` what the visitor feels and understands on leaving.
2. **Arc:** one table per page, each under a `### <Page>` heading, when the arc spans pages; a single table with no page heading otherwise. Every page after the first opens with `Entry:` and what the page carries from the arc, so that a visitor who lands on it directly meets the story. The table has the columns Moment, Visitor should feel or understand, Pace, and Leads to next: a short name, the intent of the moment, `peak` or `breather`, and what the moment leaves in the visitor that pulls them on; on the last moment, what it leaves the visitor to do.
3. **Experience:** three lines: `- Interaction:` where an interaction earns a role in the story: what the visitor does, in words of intent, and what it makes them feel or understand; `- Movement:` the moments where motion, video, or scroll serves the story, and the role at each, or that the story needs none, and why; `- Visual mood:` the mood the story needs from the visual layer, in words.
4. **Current Experience:** the observations: what the experience communicates, where sections connect and where they stand apart; None when no project site exists.
5. **Recommendations:** `- Preserve:` what the current work keeps; `- Reinterpret:` what changes to carry the concept, including where the current site departs from the concept; `- Identity conflict:` where the visual identity pulls apart from the concept or the current experience, written only when a visual identity and a conflict exist. None when no project site and no visual identity exists.
6. **Open Questions:** a list of the items still unanswered and why each matters; None when nothing is open.
7. **References:** one line per material the document draws on, as `- <Kind>: [<repository path>](<path relative to this document>)`. The kind is work description, visual identity, project site, reference site, prior document, or other material. Write a URL bare, `supplied in the request` for a material with no address, and `- None` when no material exists.

## Rules

- A document never contains a page layout, grid, or wireframe.
- A document never contains a palette, typeface, token, or other visual identity value; an identity conflict names the aspect in dispute, never its value.
- A document never contains a timing, easing, frame rate, scroll length, renderer, library, or asset specification.
- A document never contains final copy beyond a short phrase naming a moment's intent.
- A document never contains requirements, features, or user stories.
- A document never contains sibling artifact names outside References, milestones, or roadmap references.
- A fact is never recorded in two sections.
- A document never contains a trace of the conversation ("as discussed", "the user accepted", "we agreed"), the history of a decision, or a note of what a revision changed.
- An Open Questions item is never an absence the user confirmed.

## Guidelines

- Ask one question per message, and only when discovery or the concept needs the answer. Record an unanswered item under Open Questions instead of guessing.
