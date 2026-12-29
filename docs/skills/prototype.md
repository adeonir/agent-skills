# Prototype

Answer a question about logic or UI with throwaway code.

## What It Does

```mermaid
flowchart TD
    Q[State the question] --> B[Open prototype branch]
    B -->|logic| L[One HTML page with actions and scenarios]
    B -->|UI| U[Variants switched by a bar]
    L --> H[Try it and hand it over]
    U --> H
    H -->|requests| A[Adjust] --> H
    H -->|answer| C[Close and report]
```

| Path | Question | Output |
|------|----------|--------|
| Logic | Do the rules, the states, or the data behave as they should? | One HTML file that opens with a double click, with the current state, one button per action, and guided scenarios |
| UI | How should it look, or how should it respond? | 3 to 5 variants on the real page, on a throwaway route, or in one HTML file, with a table of when each one is right and what it costs |

## Usage

```text
prototype the order cancellation rules, I'm not sure a half-paid order can be canceled
show me a few options for the settings page
/prototype hold to delete or confirm in a modal?
```

## Output

```text
prototype/<name>              # git branch that keeps the prototype
.artifacts/prototypes/        # outside a repository
```

At the end, the skill returns to your branch and prints the question, the answer, the reason, and the branch, ready to paste into an issue.

## Requirements

- git, optional, to keep the prototype on its own branch
- The `commit` skill, to commit each round
- A browser, for the agent to try the prototype before the handover

## FAQ

**Q: Does it put the chosen variant in production?** A: No. The production code is written anew, with the branch as reference.

**Q: Does it replace a design skill?** A: No. It sets up the comparison. When a design skill is installed, the variants follow its craft rules.

**Q: Which variant does it recommend?** A: None, unless you ask. The table shows what each one costs.

**Q: How do I switch variants?** A: With the bar on the page, the arrow keys, or the numbers. `R` runs the animation again when there is one.
