# Tracker Configuration

Owned keys and the persistence interface.

## Owned keys

Use the repository-local `git config` keys listed below under `tracker.*`. Do not store credentials. Persist a complete settings object with the unprefixed keys below. Remove stale values for absent optional keys and preserve other keys such as `tracker.merge-method`.

| Key | Meaning |
|-----|---------|
| kind | Required: `linear` or `github` |
| team | Linear team ID; required for Linear |
| project | Linear project ID, required; GitHub Projects number, optional |
| repository | GitHub `owner/name`; required for GitHub |
| project-owner | GitHub project owner; required when project is set |

Resolve each Linear team and project name to its ID before persistence. GitHub settings contain no team; omit project-owner when project is absent.

## Persistence commands

Resolve `<this-skill>` to this skill's installed directory and `<repo>` to the repository whose tracker settings are read or written, and run the bundled script:

```bash
python3 <this-skill>/scripts/config.py show <repo>
python3 <this-skill>/scripts/config.py apply <repo> <settings.json>
```

`show` returns the owned settings and their validation error, or null when they are valid. It makes no changes. `apply` validates first and writes only local owned keys. On failure it restores the prior owned settings, reports any rollback error, and exits non-zero.
