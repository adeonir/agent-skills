## Output format

The file opens with the title `# FLOWS — <product name>`, then the lines `- Platform: <the platform in the product's own words>`, `- Created: <YYYY-MM-DD>`, and `- Updated: <YYYY-MM-DD>`, then the line `One flow per task. Priority flows carry full branch coverage; the rest are happy-path-only until promoted.` Then come the sections below, in this order. A section with nothing to record reads `None.`

1. **Priority:** headed `## Priority`, a numbered list of the 1–2 priority flows, each `<flow name> — <the value it carries>`.
2. **Flows:** one section per task, in priority order, headed `## Flow: <name>`, with these fields in order:
   - `**Goal:**` what the flow completes, such as `complete checkout from the product screen`. A flow not drafted yet reads `**Goal:** TBD` with the reason, so the file maps the whole app while it is partially planned.
   - `**Entry:**` the trigger that starts the flow, such as `first-open`, `notification`, or `deep link`, or `from Flow: <name>`.
   - `**Type:**` `onboarding/auth`, `task`, `conversion`, or `settings`.
   - The wireflow: one mermaid `flowchart`, labeled per the notation rules.
   - `**Dead ends:**` the dead-end register as a table with the columns `State | Exit to`, one row per state; a category that does not apply is the row `<category> | n/a`, and a state dropped on purpose is the row `<state> | dropped: <reason>`. A happy-path-only flow reads `Happy path only.`
   - `**Rules:**` the business rules the flow enforces, one per line, such as `the cart holds items for 30 minutes`, or `none`. A rule dropped on purpose reads `dropped: <rule> — <reason>`.
   - `**Connects:**` `starts from <flow>` or `starts on <entry>`, then `hands off on <terminal node> to <flow>`, `ends on its success exit`, or `ends on <terminal node> with no receiver (gap)`.
3. **Connect Map:** headed `## Connect Map`, a diagram or a list of every hand-off in both directions: which flow ends where, and which flow receives it.
4. **Unset:** headed `## Unset`, the TBD items discovery left open.

## Rules

- No merged or shared flow section: one `## Flow:` section per task.
