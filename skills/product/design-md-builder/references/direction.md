# Direction

Explore and lock a named visual direction without authoring tokens.

## Contents

- Workflow
- Output format
- Tiles
- Error handling

## Workflow

1. **Load the context.** Read [discovery.md](discovery.md) · the available context, the field, and the register this job must respect. Read [brand.md](brand.md) or [product.md](product.md) · the posture for that register. Load [aesthetics.md](aesthetics.md), [style-directions.md](style-directions.md), and [anti-slop.md](anti-slop.md) · the catalog and the visual discipline.

2. **Gather the inputs.** From product documents, use purpose, audience, usage conditions, stated register, taste, anti-references, and hard constraints. Strip document IDs, feature names, milestones, and roadmap language from the moodboard. Gather only the missing inputs that change the choice: what the product is, who uses it under what conditions, the decision this direction must unblock, the desired first-second feeling, light/dark needs, hard constraints, anti-references, and visual work the user already likes. When the user cannot name the feeling, propose two or three candidate feelings tied to the product and let the user pick one.

3. **Shortlist three named catalog directions.** Unless the user requests another count. Choose directions that fit the product, surfaces, and register; never present a random sample. Each direction differs from the others in organizing principle, never only in palette: a reader with no design background can tell them apart from the descriptions alone.

4. **Present each direction.** With its lineage, visual rules, fit, failure condition, explicit trade-off, one signature move, and a one-line `reads as` in plain language for a reader with no design background. Explain its Style Axes mapping without reducing the direction to the axes.

5. **Recommend one direction.** With the reason tied to the audience, the usage conditions, and the surface it must serve. Present the recommendation as a claim the user can reject.

6. **Choose the convergence mode.** The mode says how the lock happens, and the moodboard records it under `operation`:

   - **pick** — lock one direction.
   - **blend** — combine two directions while naming the dominant point of view and the trade-off that survives. Do not blend three directions.
   - **refine** — produce another focused round around one direction without changing its thesis silently.

7. **Pressure-test the leaning direction.** Against purpose, constraints, register, anti-references, and the anti-slop checklist. A legitimate exception records its reason.

8. **Mark the assumptions.** Every brand constraint the user did not state is an assumption. Assumptions land in `## Constraints` of the moodboard, labeled as such.

9. **Lock the direction.** Continue until the user locks it.

10. **Write the moodboard.** Write `docs/design/moodboard.md` in the format below. This record is additional context for design, not an intermediary gate. Direction ends without authoring tokens.

11. **Report.** Report the path, what the moodboard holds in one to three sentences, and any open item it carries, such as an assumed constraint. Never paste the file.

## Output format

Every moodboard opens with the frontmatter `direction` (the locked name), `operation` (pick, blend, or refine), and `sources` (the catalog directions it drew from), then the sections below, in this order, each written as `## <title>`:

1. **Point of View:** the visual thesis, the dominant direction, and the sacrifice it accepts.
2. **Reads As:** one or two sentences in plain language for a reader with no design background.
3. **Visual Rules:** one rule each for the structure, the texture and depth, the atmosphere, the color and contrast, the typography, the imagery, and the motion.
4. **Signature:** one memorable identity move.
5. **Fit and Failure:** what makes the direction fit, tied to purpose, conditions, surface, or register, and the condition that would invalidate it.
6. **Touchstones:** the real references behind it.
7. **Constraints:** the hard constraints, the assumptions the user did not state labeled `assumed:`, or None.
8. **Tiles:** one prompt per tile, or None.

Keep the moodboard text-only: no token maps, color values, or rendered HTML. Image tiles are an optional companion to the moodboard, never its content.

Keep out tokens, color values, rendered HTML, product copy, feature names, requirement IDs, milestones, roadmap language, page arrangement, conversation narrative ("as discussed", "the user picked", "we agreed"), and the history of the lock (the shortlist, the rounds, the directions not taken).

## Tiles

Tiles are optional generated images that show a direction before any token exists. Offer them when an image-generation tool is available in the session; detect the tool before offering and never name a specific tool or host in the moodboard.

When the user accepts:

1. Write four to six tile prompts per shortlisted direction into `## Tiles`. Vary the subject across tiles: one hero surface, one texture close-up, one product-in-context view, one type-in-situ view, one color study. Keep the prompt DNA of one direction consistent across its tiles so they read as one world, and distinct from every other direction.
2. Generate the tiles and save them to `docs/design/moodboard/<direction>/tile-<NN>.png`.
3. Present the tiles beside the text description of each direction. Tiles support the decision; the moodboard prose remains the locked record.
4. Keep only the locked direction's tiles when the direction is locked. Report the folders removed and ask before removing them.

Without an image-generation tool, write the prompts into `## Tiles` and tell the user where to generate them. Do not block the lock on missing tiles.

A tile is evidence of the direction, never a target for design: token values derive from the catalog anchors and the color and typography references, not from a generated image.

## Error handling

- If the user supplies a concrete visual reference, stop direction and route to design.
- If no choice survives pressure-testing, widen the shortlist across a different catalog lineage instead of producing small variations.
- If tile generation fails, keep the prompts in the moodboard and continue with the text descriptions.
