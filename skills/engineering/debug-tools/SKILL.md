---
name: debug-tools
description: "Evidence-led debugging for unexpected, silent, intermittent, or regressed behavior, including slowdowns and leaks. Use when tracing a bug to its root cause, finding what broke something that used to work, adding or removing targeted debug logs, or verifying a fix. Not for known one-line fixes, code review of a diff, runtime review of deployed services, or PM bug triage."
compatibility: Requires python3 and git.
---

# Debug Tools

Find a bug's root cause from evidence, fix it once the user approves, and verify the fix.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Investigate
- [ ] Step 2: Compare against working code, when needed; return to Step 1
- [ ] Step 3: Gather runtime evidence, when needed; return to Step 1
- [ ] Step 4: Gate the fix. Without approval, skip to Step 6
- [ ] Step 5: Fix and verify. If the symptom remains, return to Step 1
- [ ] Step 6: Clean up logs
- [ ] Step 7: Report
```

Never put a sensitive value in an injected log, a command, a reported output, or the report: passwords, tokens, API keys, personal data, session identifiers, auth cookies, and full card numbers. Redact one that a source already carries.

1. **Investigate.** Load [investigation.md](references/investigation.md) · understanding the bug, the feedback loop, and the hypothesis ranking, and work it from Understand the Bug through Rank Hypotheses. Done when the symptom-specific feedback and any reproduction limits are recorded, every hypothesis carries a score, an evidence type, an experiment, and a prediction, and the leading one either has evidence or names the runtime data it needs.

2. **Compare against working code.** When the user reports that something used to work, or analysis stalls while similar code in the project works, load [debugging-patterns.md](references/debugging-patterns.md) · comparison and regression tracing. Done when the comparison or the regression trace is in hand; then return to Step 1 to re-rank.

3. **Gather runtime evidence.** When reading the code cannot show the mechanism, inject logs only at the points that distinguish the open hypotheses. Never inject into a generated or read-only file, where the next build drops the log; log the source that produces it, or the nearest caller. Write each log as a standalone call with parentheses and nothing else on its lines, in a form the cleanup script removes: `console.log`, `console.debug`, `console.info`, `console.warn`, `console.error`, or `console.trace` in JavaScript and TypeScript; `print(` in Python; `fmt.Print`, `fmt.Printf`, or `fmt.Println` in Go; `println!` or `eprintln!` in Rust; `puts(` in Ruby. Open each message with `[DEBUG]` and a description no other log shares, so the reproduction's output filters to the injected lines and Step 6 finds every one. For a slowdown or a leak, log a before-and-after pair around the suspect flow, so the delta shows in the output. Run the reproduction and read the output; ask the user for it only when the reproduction needs their credentials, their device, a manual interaction, or an environment this session cannot enter, and name the steps to run. Done when the output is read; then return to Step 1 to re-rank.

4. **Gate the fix.** Pass only a hypothesis whose evidence type is `stack trace`, `diff`, or `runtime reading`: you can point at the code that produces the symptom and say how it produces it. Identify the assumption the failure disproves and check other callers that rely on it. Report other affected callers without expanding the proposed fix. A hypothesis at `none` is a story that fits the symptom; return to Step 3, however high its score. Present the proposed fix in the form Output format states and wait for the user's approval; never apply a fix without it. Done when the user approved the fix; without approval, skip to Step 6 and report the diagnosis.

5. **Fix and verify.** Before applying the approved fix, add a regression test when an available test boundary can exercise the actual failure pattern, including the interacting callers or sequence that triggers it, and confirm the test fails for the reported symptom. Where possible, make the test exercise the condition that disproved the assumption. When no suitable boundary or environment exists, record the limitation and use the reproduction; never substitute a shallow test that cannot catch the bug. Apply the fix, then run the regression test, any minimized reproduction, and the original scenario, and confirm the same symptom is gone under comparable conditions. For an intermittent bug, compare repeated runs with the pre-fix failure frequency; a single passing run is not enough. Hand a check to the user only when it is out of reach from here, with the exact steps and what to look for. When the symptom remains, record `Attempt N of 3` and return to Step 1 with what the run showed. After the third attempt, stop fixing and give the user an architectural assessment: what was tried and why it failed, whether the issue is systemic (a wrong abstraction, a missing layer, a flawed assumption), and the change that would resolve it. Done when every available check passes and each check that could not run is named, or the assessment is given.

6. **Clean up logs.** When any log was injected, load [log-cleanup.md](references/log-cleanup.md) · the cleanup script and the review of what it holds back, and remove every `[DEBUG]` log before changes reach version control. Done when `find` exits `0`, or every remaining marker is reviewed and reported, and the project's syntax or type check passes; when no log was injected, the step is skipped.

7. **Report.** Print the report in the form Output format states. Done when the report is printed.

## Output format

The proposed fix in Step 4 opens with the line `**Confidence: <score>**`, then one sentence naming the root cause and how the code produces the symptom, then a `diff` block of the fix headed by its file and line.

The report in Step 7 states, in one to three sentences, the root cause, the files changed and what the fix changes, and the verification result, with the run count for an intermittent bug. It then lists each check that could not run and why, each held-back or near-miss marker left for the user, and any open item the run leaves. Without an approved fix, it carries the leading hypotheses with their scores and evidence instead. It never pastes the diff or the removed log lines.

## Anti-Pattern: Symptom Whack-a-Mole

Fixing the same symptom in several places signals an architectural issue, not a localized bug. Reassess before the third attempt when the root cause keeps changing, the changes grow with each attempt, or the confidence score drops between attempts.
