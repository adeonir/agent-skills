# Registry

The registry schema and the note paths an entry resolves to.

## Vault

Every note path is relative to the Obsidian vault root, whatever channel writes it. The registry lives outside the vault and holds no vault path.

## Schema

`~/.config/wrap-up/projects.yml` holds one registry per machine, shared across every repo:

```yaml
projects:
  /absolute/path/to/repo:
    name: Project Name
    obsidian:
      path: Prefix/Project
    tags:
      - base-tag-1
      - base-tag-2
```

- `name`: Title Case project name, used in headers and wikilinks
- `obsidian.path`: the project's Obsidian folder, in Title Case, mirroring the filesystem; `--` skips the session note
- `tags`: base tags applied to every note, session and daily; each note appends its own context tags

## Resolved Paths

Given this entry:

```yaml
/Users/alice/code/acme:
  name: Acme
  obsidian:
    path: Work/Acme
  tags:
    - acme
```

- **Session note**: `Work/Acme/Sessions/YYYY-MM-DD — Description.md`
- **Daily note**: `Daily/YYYY-MM-DD.md`, for every project
