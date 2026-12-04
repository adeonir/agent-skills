# Registry

The registry schema and the note path a project entry resolves to.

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
- `obsidian.path`: the project's Obsidian folder, in Title Case, mirroring the filesystem; `--` skips project-folder writes
- `tags`: base tags applied to project notes, alongside tags derived from the content

## Resolved Path

Given this entry:

```yaml
/Users/alice/code/acme:
  name: Acme
  obsidian:
    path: Work/Acme
  tags:
    - acme
```

the project note lives at `Work/Acme/Acme Overview.md`.
