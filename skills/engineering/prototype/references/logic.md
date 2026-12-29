# Logic Prototype

A single HTML file where anyone can press buttons and see whether the rules, the states, or the data behave as they should.

## The file

Write plain HTML, CSS, and JavaScript in one file that opens with a double click: no framework, no build, no server. Name it `<name>.prototype.html` and put it next to the module it is about; when there is no module yet, use `prototypes/` at the root of the repository, or `.artifacts/prototypes/` in the current folder outside a repository.

Write it for a person who does not read code. Take the labels from `GLOSSARY.md` when the project has one, and otherwise from the words the user uses.

## The logic

Put the logic in its own `<script>` block, as pure functions or a state machine that never touch the page. The page calls the logic, never the other way around.

## The page

From top to bottom:

1. **Question:** the question the prototype answers.
2. **State:** every relevant value as a labelled field, never raw JSON, with what the last action changed highlighted.
3. **Actions:** one button per action, all of them always enabled. When a rule forbids an action, keep the state and show which rule blocked it.
4. **Scenarios:** one tab each, with what happens and what to watch for in plain words, then one button per step, in order. Opening a tab resets the state to the start of its scenario.
5. **Assumed rules:** each rule nobody decided and the choice made for the prototype. Left out when there is none.

Cover at least the normal path, one hard case, and one attempt that should be forbidden. Keep the page plain: readable type, one accent color, no animation.

## Trying it

Run every scenario to its last step and compare the state with the one the scenario expects.

## Handover

Say which scenarios to try first, and ask about each assumed rule.

## Requests

- **A new action or scenario:** add it to the page.
- **A rule to change:** change it in the logic, and update the scenarios it affects.
- **An assumed rule the user decides:** apply it, and remove it from the page.
