# UI Prototype

Variants of one piece of UI, switched by a bar on the page, to decide how it should look or respond.

## Contents

- Place
- Variants
- Build
- The bar
- Trying it
- Handover
- Requests

## Place

Use the first that fits:

1. **The existing page,** when the project is a repository, also for a section, a card, or a step that would live inside it. Keep the page's data loading, parameters, and access checks above the switch; only what is rendered changes. When the question is about one element, the variants replace that element alone.
2. **A throwaway route,** when no page would hold the UI. Follow the project's routing, and put `prototype` in the path.
3. **A single HTML file,** when there is no app to run: `prototypes/<name>.html` at the root of the repository, or `.artifacts/prototypes/<name>.html` in the current folder outside a repository.

## Variants

Make 3 by default, and up to 5 when the user asks or the options are many. When the UI already exists, its current version is variant `A`, unchanged, and counts among them.

Before writing code, choose one axis for the comparison: layout, density, personality, motion, or interaction. Give each variant a letter, a name that describes it, and its own position on the axis, such as `B · Dense`. Two variants that differ only in color or wording are one variant; replace one of them.

## Build

- In an app, write each new variant in its own file, with `prototype` in its name; the current version stays in the existing code. Variants may share a small part, such as an icon, but never the layout.
- Use the project's components and tokens. When a design skill is installed, follow its craft rules for the look and the motion.
- Finish what the axis puts under judgment, and leave the rest plain: for motion, the animation has to be right; for layout, the arrangement has to be.
- Make everything that can be clicked respond. Send every change of data to a stub.
- Show the real data of the page, or realistic content when there is none. Never use filler text.

## The bar

Copy `<this-skill>/assets/picker.js` into the prototype and use it unchanged, where `<this-skill>` is the directory that holds this skill's `SKILL.md`. In a single HTML file, paste it into a `<script type="module">` and call it there.

Call `mountPicker` in the browser, once the page has loaded, from the switch that renders the variants; the comment at the top of the file describes its options. In an app, call it only outside the production build, and render the first variant when it is not called. Set `replay` when a variant has an animation to run again, and `position: "top"` when a variant occupies the bottom of the screen.

## Trying it

Start the app with the project's own command. Open every variant through the bar, and use in each one what is under judgment.

## Handover

Give the keys of the bar: the arrows, the numbers, and `R` when there is a replay. Then a table with one row per variant and these columns: the variant, its position on the axis, when it is the right choice, and what it costs.

## Requests

- **A change to one variant:** apply it inside that variant.
- **Parts of several variants together:** add a new variant that joins them, and adjust type, color, and density so it reads as one screen.
- **More options like one variant:** add new variants around its position.
- **None fits:** add variants at positions not used yet.

When a round would pass 5 variants, remove the ones the user discarded, and keep the current version and those still in contention. When nothing was discarded, ask which to remove.
