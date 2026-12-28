# To Intents

Turn an input into concrete intents with the user.

## What It Does

```mermaid
flowchart TD
    A[Resolve destination and receive input] --> B[List existing intents and cut the input]
    B --> V[User confirms a cut of more than one]
    V --> C[Make concrete]
    C -->|Cut changes| B
    C --> D[Write intents]
    D --> E[User review]
    E -->|Cut corrections| B
    E -->|Content corrections| D
```

| Phase | Output |
|-------|--------|
| Receive | Destination resolved and input understood |
| Calibrate | One intent per deliverable, checked against the existing intents, and confirmed by the user when there is more than one |
| Make concrete | Template fields filled per intent; unknowns kept explicit |
| Write | One Linear document or local file per intent |
| Review | Intents corrected with the user |

## Usage

```text
/to-intents Customers call to ask for claim status; let them check it in the portal using their existing login.
/to-intents Turn this incident into an intent and keep unknowns as open questions.
/to-intents Cut this PRD into deliverables, one intent each, for review.
```

## Output

One document per intent, titled `Intent <id>: <Outcome>`, for example `Intent 003: Show claim status in the portal`. Each one is a page of the `Intents` document in the Linear project configured with `tracker-config`, and that document is created when it does not exist.

When the tracker is GitHub, no tracker is configured, or you ask for files, each intent is a local file instead, kept out of git: `.artifacts/intents/<id>-<slug>.md`, for example `.artifacts/intents/003-show-claim-status-in-the-portal.md`.

The three-digit `id` is one above the highest among the existing intents, and an existing intent is never renumbered.

## Requirements

A connected Linear MCP, when intents are saved in Linear.
