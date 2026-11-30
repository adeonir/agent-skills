# Update an Existing Document

Read an existing PRD, PRODUCT, or Design Doc and update only the requested parts.

## Procedure

```text
read → scope → validate changes → write → report
```

1. **Read.** Apply `discovery.md` `## Reading Project Files`, then read the existing documents. Identify the supported content already present. Do not ask for this information again.
2. **Set the scope.** Identify what the user wants to change and what the change directly affects. If the request is unclear, ask for the missing detail.
3. **Validate the changes.** Apply `discovery.md` `## Critical Review` only to the planned changes. Ask what evidence supports the change. Report conflicts with unchanged sections, such as a metric that conflicts with the scope or a requirement that contradicts an out-of-scope item.
4. **Write.** Preserve every section outside the scope. Use the matching template only to check the existing structure; never copy a template over unchanged content. In a PRD, never renumber or reuse an `FR-N` or `NFR-N` ID; a new requirement takes the next unused number. Write the document to its path.
5. **Report.** Report the path and, in one to three sentences, which values the reconcile moved, with any open question or TBD left. The document stays out of the reply.

## Reading the Sibling Artifact

If either PRD or PRODUCT is absent, read the existing document for context only. Do not copy its prose. Keep requirements in the PRD. Keep audience relationship, refused aesthetics, and differentiation in PRODUCT. Use confirmed facts from the existing document to avoid repeated questions. This rule applies only to the PRD and PRODUCT pair.

## Metadata List on Reconcile

Preserve the `Created:` item and the `## Sources` section. Set `Updated:` to the current date.
