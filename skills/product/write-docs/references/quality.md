# Quality

The metadata and link forms every document shares, the checks a document passes before it is written, and the reread after writing.

## Contents

- Metadata and Links
- Requirements Quality
- Declare, Don't Narrate
- Review Checklist
- Reread

## Metadata and Links

Every document opens with its title, then a metadata list holding `- Created: <YYYY-MM-DD>` and `- Updated: <YYYY-MM-DD>`, one item each, after any item the document's Output format places first. A new document sets both dates to the current date.

`## References` lists related documents that exist. `## Sources` lists the input the document's Output format names for it. Write one entry per line as `- [<repository path>](<path relative to this document>)`, and a URL bare. Write `- None` when the section has nothing to list.

## Requirements Quality

State the observable behavior or quality, never a vague adjective. Put a number in only when the user supplied it or the project already has it; otherwise state the requirement in words, or mark it TBD when the decision is open. Never invent a figure to fill a field.

| Bad | Good |
|-----|------|
| "Search should be fast" | "Search results appear without a visible wait on mobile networks" |
| "Easy to use" | "A new user completes onboarding without help text" |
| "Intuitive interface" | "The main action is reachable from the first screen" |

## Declare, Don't Narrate

The conversation is input; the document states standing facts in present tense.

A resolved decision enters as fact (`Reset links expire in 15 minutes`), never as its history (`we discussed 24 hours but the user preferred 15 minutes`). Strip conversation narrative — "as discussed", "the user confirmed", "we agreed", "you chose" — and decision history. An updated document states the new state, never the change. An ADR Decision keeps its "We will..." form.

A section that keeps alternatives records each rejected option and why it fails, never the exchange that rejected it.

## Review Checklist

Before writing a document to disk, verify:

- [ ] No contradictions: read each statement that excludes or limits (an Out of Scope item) against each statement that requires (a requirement). A pair that cannot both hold is a contradiction — resolve it with the user.
- [ ] No unresolved TBD blocks the document's purpose
- [ ] The document has one purpose
- [ ] When the project has a glossary, each domain concept in the text this run wrote carries its glossary term
- [ ] Every claim that another document says something was checked against that document: read the passage and cite it as file:line
- [ ] Requirements are concrete and carry no invented numbers
- [ ] In a document with requirements, every requirement serves the stated problem; resolve one that does not with the user, by cutting it or moving it to Later or Out of Scope
- [ ] Nothing the Rules of the running procedure exclude appears in any section
- [ ] The metadata list and every link follow `## Metadata and Links`
- [ ] The document declares and does not narrate

When a check fails, fix the document, run that check again, and write only after it passes.

## Reread

After writing, read the written file whole and run the Review Checklist and the Rules of the running procedure over it. When a check finds a contradiction or a gap the document cannot settle on its own, interview the user about it, one question at a time, and fix the file from the answer. Read the file again until every check passes; report only after that.
