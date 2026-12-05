# Reconcile

The rules for updating an existing document: what to read, what the update may change, and what it keeps.

## Read

Read the existing document as a project file and identify the supported content it already holds. Never ask for that information again.

## Scope

Identify what the user wants to change and what the change directly affects. Ask for the missing detail when the request is unclear.

## Validate

Apply the critical review only to the planned changes, and ask what evidence supports each one. Never replace a supported decision without evidence that its basis changed. Report a conflict between the change and an unchanged section, such as a metric that conflicts with the scope or a requirement that contradicts an Out of Scope item.

## Keep

Preserve every section outside the scope, the `Created:` item, and every `## Sources` entry; add a new source to the list. Set `Updated:` to the current date. Check the existing structure against the document's Output format, and never rewrite unchanged content to match it.

## IDs

Never renumber or reuse an `FR-N` or `NFR-N` ID. A new requirement takes the next unused number, even when numbers run out of order.
