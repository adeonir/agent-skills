# Tracker Config

Configure the project's issue tracker.

## What It Does

```mermaid
flowchart TD
    A[Request] --> D[Select destination]
    D --> E[Persist tracker.* in local git config]
    E --> F[Verify with show]
```

| Job | Output |
|-----|--------|
| Configure | Validated destination, stored as repository-local `tracker.*` settings |

## Usage

```text
Configure Linear for this repository using the ENG team and Platform project.
Switch this repository to GitHub Issues.
Inspect the current tracker configuration without changing it.
```

## Output

Repository-local Git settings under `tracker.*`: `kind`, then `team` and `project` IDs for Linear, or `repository` with an optional `project` and `project-owner` for GitHub. Skills that work with issues read these settings to find the tracker. Configuration inputs may use a temporary JSON file outside the repository.

## Requirements

Git and Python 3 for the bundled configuration script. Linear MCP is required to configure Linear; GitHub needs nothing beyond git. No tracker is required merely to inspect stored settings.

## FAQ

**Q: Does configuring a tracker move existing issues?** A: No. Reconfiguration changes the destination for future work.

**Q: Does this create or update issues?** A: No. The skills that work with issues read `tracker.*` and reach the tracker themselves.
