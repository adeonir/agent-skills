# Load

Read the consolidated `.artifacts/HANDOFF.md` so the current session resumes with prior context. Never write `.artifacts/HANDOFF.md`.

## Workflow

1. **Check the file.** If `.artifacts/HANDOFF.md` is absent or empty, report that no handoff exists and stop. Done when the file holds content, or the absence is reported.

2. **Read.** Read the whole file into working context. Flag a topic block missing `Context` or `Current state`, then continue with the available context. Done when the whole file is read and every missing required section is flagged.

3. **Check claims.** Check load-bearing claims against current evidence before acting, starting with those marked `unverified`. Treat a claim you could not check as unverified. Done when each load-bearing claim is confirmed, corrected in the report, or treated as unverified.

4. **Report.** Report as Output format states. Never print the handoff in full unless asked — reading it already puts it in context. Done when the report carries all four labels.

## Output format

The report carries four labels in this order, each written as `**<Label>:**`:

1. **Topics:** one line per topic block, naming its heading and goal.
2. **Changed since save:** the claims Step 3 corrected or could not confirm, or `nothing`.
3. **Open threads:** the open threads, with the constraints that bear on them.
4. **Next:** the next action per topic, inferred from its context and current state. Never require a prescribed next step.
