# Note Conventions

The vault access and the filename, body, wikilink, update, and report rules every note type follows.

## Vault Access

Every note path is relative to the Obsidian vault root.

Every read or write goes through the Obsidian CLI, which works only while the Obsidian app is open. Never write a note file directly.

When `command -v obsidian` finds nothing, stop and report that the CLI is missing. When a command fails because Obsidian is closed, ask the user whether to open it: on yes, run `open -a Obsidian` and retry; on no, stop and report it.

The CLI exits `0` even when a command fails, so read its output before counting a command as done: Create prints `Created:` or `Overwrote:`.

Every CLI command starts with `vault="<vault>"`, the vault's folder name.

| Operation | Command |
|---|---|
| Search | `obsidian vault="<vault>" search query="<query>" path="<folder>/" format=json` |
| Read | `obsidian vault="<vault>" read path="<path>"` |
| Create | `obsidian vault="<vault>" create path="<path>" content="$(cat "<temp-file>")"` |
| Patch | read the note, edit the text, then run Create with the `overwrite` flag |

## Filename Sanitization

When generating a filename from user input:

- Remove the characters the OS rejects or Obsidian links break on: `/ \ : * ? " < > | # ^ [ ] %`
- Preserve accented characters; Obsidian imposes no charset limit beyond the filesystem's
- Use Title Case
- Example: `What's Next?` becomes `Whats Next.md`

## Writing the Body

State each fact and decision as it stands, in present tense, never the deliberation that produced it; on a patch, write the new state, never the change. A section that records history keeps its history: a timeline, the reasoning behind a company decision, a challenge's approach and trade-offs, learnings, and a brag period.

Leave every trace of the exchange with the agent out of every note, history sections included — "as discussed", "the user confirmed", "we agreed", "you chose". A past event or a rejected option is a fact about the work.

A transcription body passes through verbatim; neither rule applies to it.

## Wikilinks

Creating `[[Some Note]]` to a file that does not exist makes Obsidian generate an empty file at the vault root. Before linking, verify the target exists with Search, run without `path`. If the target is missing, either create it first or omit the link.

## Updating an Existing Note

The note shape in a procedure's Output format applies to new notes only. When updating an existing note, read it first, then patch it. Re-applying the shape overwrites prior content and loses history.

Refresh `updated` in the frontmatter whenever an existing note is patched.

## Reporting the Note

After writing or patching a note, report its vault path, what the note holds in one to three sentences — what changed, on an update — and any open item it carries. Never paste the note. For a transcription, describe the note — the kind of session and its topic — and never quote its body.

## Gathering Context

Ask one question at a time when gathering context from the user.
