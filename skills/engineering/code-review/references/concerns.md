# Concern Checklist

What the agent that reviews the diff looks for, in one pass. It also receives the content of the issue, when there is one, and the commit messages of the range, as context for the reason behind a change.

- **security** — injection, XSS, auth bypass, credential/secret exposure, PII in logs, missing signature/CORS checks, sensitive fields in response DTOs
- **bugs** — logic errors, runtime failures, weakened error handling, dead code, type assertions hiding real errors
- **data-loss** — destructive migrations, wrong update/delete predicates, missing transactions on multi-write paths, irreversible ops behind weak guards
- **performance** — N+1 queries, unbounded `find()` without pagination, sequential `await` for independent operations
- **bypassed rules** — a new or changed path that skips a business rule the code enforces on another path, such as one that changes the amount of a paid order without the check the edit form runs. Name in the finding the place that enforces the rule.
- **leaked external terms** — names, codes, or formats of an external system used outside the module that talks to it, where the project has a term of its own. It is a `suggestion`, and its fix says where the translation goes.
- **weakened checks** — a test skipped or deleted, an assertion removed or loosened, a lint or type rule disabled, a coverage or size threshold loosened, an error swallowed, a stub left in place. Report it as a `warning`, unless the diff, a commit message, or the issue gives the reason, such as a test deleted with the behavior it covered. When the check was removed and no added line shows it, cite `[<file>]` alone.
- **tests** — changed behavior that no test would catch if it broke, and a test that would still pass with the behavior removed. Name the missing case. It is a `warning` when the issue requires the behavior, and a `suggestion` otherwise. Report nothing for a change with no new behavior, in a project with no tests, or for a test that the issue's testing decisions, or its parent spec's, leave out.
- **structure** — the smells in `smells.md`, extractable helpers, and simpler control flow in the changed lines, each with its behavior-preserving rewrite
