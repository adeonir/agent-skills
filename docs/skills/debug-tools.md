# Debug Tools

Evidence-led debugging, from investigation to verified fix.

## What It Does

```mermaid
flowchart TD
    A[Investigate] --> B{Mechanism named?}
    B -->|No, similar code works| C[Compare against working code]
    B -->|No, needs runtime data| D[Inject DEBUG logs and run]
    C --> A
    D --> A
    B -->|Yes| E{User approves fix?}
    E -->|Yes| F[Fix and verify]
    E -->|No| G[Clean up logs]
    F -->|Symptom remains, attempt < 3| A
    F -->|Third attempt fails| H[Architectural assessment]
    F -->|Symptom gone| G
    H --> G
    G --> I[Report]
```

| Phase | Output |
|---|---|
| Investigate | Symptom-specific feedback, optional minimized reproduction, and falsifiable hypotheses with confidence scores |
| Compare against working code | Diff of broken code against working examples, or the commit that introduced a regression |
| Gather runtime evidence | Targeted `[DEBUG]` logs and the reproduction output they produce |
| Gate the fix | Proposed fix with its confidence and root cause, applied only on user approval |
| Fix and verify | Regression test at a suitable boundary, minimized reproduction, and original-scenario results, with inaccessible checks stated; an architectural assessment after 3 failed attempts |
| Clean up logs | Recognized standalone logs removed automatically; shared lines and ambiguous markers reviewed before manual cleanup |
| Report | Root cause, files changed, verification result, and anything left for the user |

## Usage

```text
debug this issue
investigate why the login is failing
trace this error
this used to work last week, find what broke it
add debug logs to trace the data flow
inject logs to see what's happening
remove debug logs
cleanup debug statements
```

## Requirements

- Python 3 (for the log cleanup script)
- Git (for regression tracing)

## FAQ

**Q: When should I use debug-tools vs static code review?** A: Use debug-tools for runtime issues and unexpected behavior. Use code review for static analysis of code changes.

**Q: What if the first fix doesn't work?** A: The workflow loops back to investigation with new evidence. After 3 failed attempts, it stops fixing and gives an architectural assessment instead of retrying the same approach.

**Q: Are debug logs left in my code?** A: Cleanup runs after the fix is verified, or after the diagnosis when no fix is approved. Recognized standalone calls are removed automatically; other candidates are reviewed so surrounding code and non-log data remain intact.

**Q: Do I need specific tools for this to work?** A: Python 3 runs the log cleanup script and Git supports regression tracing. Runtime inspection and browser debugging tools help but are not required.

**Q: What does the confidence score decide?** A: Nothing on its own — it tells you how far the evidence reaches, so you can weigh a finding. A fix is proposed only when the evidence names the mechanism: the code that produces the symptom, and how. Short of that, the workflow gathers runtime data instead.
