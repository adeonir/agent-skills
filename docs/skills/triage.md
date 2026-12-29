# Triage

Size an input or locate the work, and name the next skill.

## What It Does

```mermaid
flowchart TD
    A{Input given?} -->|Idea, document, intent, or bug| B[Read the input and size it]
    A -->|None, or a spec or task issue| C[Read the branch, tracker, and pull request]
    B --> D[Name the next skill]
    C --> D
```

| Size | The input is | Next |
|------|--------------|------|
| S | One commit | `implement` |
| M | One task that takes several commits | `implement` |
| L | One deliverable that takes several tasks | `to-spec` |
| XL | More than one deliverable | `to-intents` |

An S, M, or L with an open decision goes to `grill-me` first. Each intent that `to-intents` writes can come back as an input and gets its own size. A bug with an unknown cause goes to `debug`.

## Usage

```text
/triage let customers check claim status in the portal
/triage .artifacts/intents/003-claim-status-portal.md
/triage ENG-42
/triage
```

## Output

Two lines in chat: the size and its reason, or where the work stands, then the next command. When only a person's work is left, it names that work instead of a command. It changes nothing and does not run the command.

```text
L · one deliverable across the portal and the claims API, with no open decision
Next: /to-spec let customers check claim status in the portal
```

## Requirements

Git. Issues and intents are read through the Linear MCP, and GitHub issues and pull requests through GitHub MCP or `gh`. When it locates the work, the reply names each source it could not read.

## FAQ

**Q: Does it know whether the review already ran?** A: Only when the review happened in the same conversation, because `code-review` leaves no record by default.
