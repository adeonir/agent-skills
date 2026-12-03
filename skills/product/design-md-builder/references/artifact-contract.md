# Artifact Contract

The normative shape of the root `DESIGN.md`: the frontmatter it may carry, the canonical body sections, and the rules that govern both.

## Frontmatter

The frontmatter carries only the official schema keys.

- `colors`: flat token names to CSS color strings. Prefer `oklch()` for new colors, with hex as the fallback. Keep the source's format when it is another CSS color string.
- `typography`: role objects using the official properties.
- `rounded`: named dimensions.
- `spacing`: named dimensions or numbers.
- `components`: entries composed from official component properties and token references.

Keep borders, elevation, shadows, and light/dark behavior in prose. Write every value the schema cannot carry exactly, in parentheses after its description: shadows, border widths, focus rings, `backdrop-filter`, durations, and easing curves.

Use `omitted` with a reason when an official token group or canonical section is deliberately absent. Never use it to hide an incomplete system or silence an unrelated warning.

## Canonical sections

The body carries these sections in this order. Sections 1 to 8 are the official spec sections. Sections 9 and 10 are skill extensions the CLI preserves as unknown headings, so they never produce a finding. Write `## Imagery` and `## Motion` when the source shows them and leave them out otherwise; `omitted` covers official groups only.

1. `## Overview` — the identity thesis worked outward from the named direction, with the register, density, signature, and the explicit trade-off.
2. `## Colors` — the palette argument and the real referent. Open each color with a descriptive name, then its token and job. Describe light and dark behavior in prose, without structured skin tokens.
3. `## Typography` — the typeface classification, pairing, scale and its ratio, optical adjustments, weight discipline, numerals, variable axes, delivery, and fallbacks.
4. `## Layout` — the spacing base, density, grid posture, measure, alignment, and structural rhythm.
5. `## Elevation & Depth` — borders, tonal layers, shadows, light direction, and depth tiers, in prose.
6. `## Shapes` — the corner hierarchy, border widths, stroke posture, and shape language, in prose.
7. `## Components` — the usage, states, sizing, and relationships for the component tokens. One line per component for what the properties cannot carry: border width, tracking, stroke, and the hover, active, and focus states.
8. `## Do's and Don'ts` — one specific enforceable identity rule to follow, and one specific failure this identity is prone to.
9. `## Imagery` — the photographic genre, color grade, framing and corner treatment, share of the page, and illustration style with stroke weight. The treatment, never the subject.
10. `## Motion` — the animated properties, durations, easing, stagger, and what never animates.

Write every heading in its official form. Read these aliases as the same section when a source file uses one:

| Official | Alias |
|---|---|
| `## Overview` | `## Brand & Style` |
| `## Layout` | `## Layout & Spacing` |
| `## Elevation & Depth` | `## Elevation` |
