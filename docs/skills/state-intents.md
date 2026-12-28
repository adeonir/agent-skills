# State Intents

Turn an input into concrete intents with the user.

## What It Does

```mermaid
flowchart TD
    A[Resolve destination and receive input] --> B[Calibrate deliverables]
    B --> C[Make concrete]
    C -->|Cut changes| B
    C --> D[Write intents]
    D --> E[User review]
    E -->|Cut corrections| B
    E -->|Content corrections| D
```

| Phase | Output |
|-------|--------|
| Receive | Destination resolved and input understood |
| Calibrate | One intent per deliverable |
| Make concrete | Template fields filled per intent; unknowns kept explicit |
| Write | One Linear document or local file per intent |
| Review | Intents corrected with the user |

## Usage

```text
/state-intents Customers call to ask for claim status; let them check it in the portal using their existing login.
/state-intents Turn this incident into an intent and keep unknowns as open questions.
/state-intents Cut this PRD into deliverables, one intent each, for review.
```

## Output

One document per intent, titled `Intent: <Outcome>`, in the Linear project configured with `tracker-config`.

When the tracker is GitHub, no tracker is configured, or you ask for files, each intent is a local file instead, kept out of git: `.artifacts/intents/<id>-<slug>.md`, for example `.artifacts/intents/003-claim-status-portal.md`. The three-digit `id` grows with each new intent, and is never reused or renumbered.

## Requirements

A connected Linear MCP, when intents are saved in Linear.
