# Craft UI

Decide how the interface is arranged, how it looks, or both, by building it.

## What It Does

```mermaid
flowchart TD
    I[brief / inputs] --> W[wireframes]
    P[PRODUCT.md — posture] --> W
    W --> A[chosen arrangement]
    W -.->|when mockups follow| S[structure.yaml — intermediate handoff]
    S -.-> M[mockups]
    I --> M
    D[DESIGN.md — tokens] --> M
    M --> Pick[User picks one]
    Pick --> F[docs/design/mockup.html]
    Pick --> C[copy]
    I --> E[experiments — existing codebase]
    E --> V[variants in the app, live overlay]
    V --> R[throwaway branch — primary source]
```

| Phase | Output |
|-------|--------|
| wireframes | An interview and N greyscale arrangements per surface, drawn with real components and placeholder text, judged with no palette, font pick, or tokens; the chosen arrangement becomes the intermediate `structure.yaml` handoff when mockups follow |
| mockups | N directions rendered from `structure.yaml` when present, or with an arrangement chosen per direction when absent, using brief inputs and neutral placeholders since final copy comes after the mockup; the chosen one lands in `docs/design/` |
| experiments | On a project with UI, N variants of a page, a section, or one element built inside the running app and switched by `?variant=`; an overlay loaded on the branch cycles them, picks an element to comment on or branch into new variants, and records the choice; the code stays committed on a throwaway branch |

## Usage

```text
plan the layout for these screens
map the screen flow and stop at the plan
generate 4 mockup directions from the structure.yaml
generate mockups in an editorial direction
render a mockup of this page before there is a DESIGN.md
make the chosen mockup denser
combine the header from direction B with the hero from direction C into a new direction
move the pricing above the features in the active direction
try three layouts for the settings page in the running app
compare a sidebar and a top navigation on the existing dashboard
try three takes on the pricing card in the running app
```

## Output

```text
.artifacts/design/
├── structure.yaml       # intermediate handoff when wireframes and mockups both run
├── wireframes/          # lo-fi arrangement HTML + .events session log
├── mockups/             # full-page HTML per direction + .events session log; every file counts as a spent direction
└── experiments/         # .events session log from the in-app overlay

docs/design/
└── mockup.html          # the chosen mockup (mockup-{surface}.html with more than one surface)

experiment/{surface}     # throwaway branch holding the in-app variants and the overlay tag, never merged
```

When present, `structure.yaml` is the intermediate handoff from wireframes to mockups. Without it, each mockup direction may choose its own arrangement. The mockups already in `mockups/` and the existing `experiment/*` branches are the directions a later round does not repeat.

The delivered `docs/design/mockup.html` is self-contained — it opens in a browser with no build step, so anything downstream reads it as it is.

## Requirements

- Bun (for the render server)
- Python 3 (for the structure linter; PyYAML is used when installed, and a bundled reader covers the template's own format when it is not)
- The `commit` skill (for in-app experiments)

## FAQ

**Q: What does it write?** A: Its own artifacts only — wireframes, mockups, the `structure.yaml` handoff when both run, under `.artifacts/design/`, plus the chosen mockup at `docs/design/mockup.html`. An in-app experiment also writes variant code and the overlay script tag, on a throwaway branch only. It never writes `DESIGN.md`, `copy.yaml`, `PRODUCT.md`, or production code. Final wording is authored after the mockup; this phase only uses neutral placeholders.

**Q: When does it run an experiment instead of a mockup?** A: When the project already has UI and the idea is a change to it. With no codebase, or no UI to host the idea, it renders a wireframe or a mockup.

**Q: Does the winning variant reach main?** A: No. The variant code stays committed on the experiment branch as the primary source. The report names the question it settled, the chosen variant, the reason, and the branch, ready to paste into the implementing issue; the production implementation rewrites it.

**Q: Do wireframes and mockups depend on each other?** A: No. Each runs on its own. When a wireframe round wrote `structure.yaml`, every mockup direction renders that arrangement; without it, each direction chooses its own arrangement and look.

**Q: What if I don't have a brief, PRODUCT.md, or DESIGN.md yet?** A: It still works. The wireframe interviews for what the inputs do not answer, and the mockup phase falls back to inferred direction and neutral placeholders. Missing inputs are flagged as illustrative. On a project that already carries a font stack, a palette, and components in code, the mockup phase reads them and offers what the product wears today as one of the directions — rendering the components it already ships rather than inventing new ones — so extending it and redesigning it are the same comparison.

**Q: Does it critique or audit the result?** A: No. craft-ui decides an arrangement and a direction, and stops. Judging a built page — usability scores, accessibility and performance passes, slop verdicts — is a separate job; point a review tool at `docs/design/mockup.html`, which needs no build step to read.
