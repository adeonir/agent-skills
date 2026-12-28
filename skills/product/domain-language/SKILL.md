---
name: domain-language
description: "Builds and sharpens a project's domain vocabulary in GLOSSARY.md. Use when a domain term is ambiguous, renamed, merged, or newly named, when two words mean one concept, when one word means different things in different areas, when code and documents disagree on a term, or when writing or editing a glossary. Not for recording architecture decisions, writing requirements, or documenting code."
---

# Domain Language

Keep one canonical term per domain concept and write each resolution into the glossary the moment it is settled.

## Workflow

A context is an area of the project where each term has one meaning, such as sales or support. A project has one glossary, the root `GLOSSARY.md`, until the user splits it by context.

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Locate the glossary
- [ ] Step 2: Read it before answering
- [ ] Step 3: Work the term; repeat while the term stays open
- [ ] Step 4: Write inline
- [ ] Step 5: Report
```

1. **Locate the glossary.** Find it at the root as `GLOSSARY.md`. When it does not exist, create it at the first resolved term, in Output format. When it has a `## Contexts` section, also locate the glossary of the context the term belongs to, and ask which context when the conversation and the code do not tell. Done when each path is named.

2. **Read it.** Read each located glossary before answering anything about vocabulary. Done when the existing entries are read.

3. **Work the term.**

   - **Conflict.** Name the glossary definition next to the meaning the user is using, and ask which one holds.
   - **Fuzzy or overloaded.** Check whether the name still fits the current concept. When one word has distinct meanings across contexts, qualify each by context, such as "sales customer" and "support customer". When the contexts use the bare word in their own code or conversations, ask the user instead whether to give each context its own glossary. Propose one canonical term per concept and the words it replaces.
   - **Edge cases.** Test a relationship between concepts with a concrete scenario that probes the boundary. Before merging terms, try to find a case where their identities, lifecycles, or rules differ. Keep them separate when the distinction holds.
   - **Code.** When the user states how something works, check the code. Surface a contradiction as a question.

   Done when the term has one resolved meaning in each context that uses it, or stays open on a named question.

4. **Write inline.** Update the glossary that owns the term as each term resolves, never in a batch at the end. A rename updates the definition and the `_Avoid_` line. A merge keeps one entry. A retired term is removed. When the user splits the glossary, create one file per context, list each in the root's `## Contexts`, and move to it the terms whose meaning belongs to that context alone; the terms with one meaning everywhere stay in the root. Done when the file carries the resolution.

5. **Report.** Once the session's glossary work ends, never after each term, report the path of each glossary changed, the terms added, changed, or removed in one to three sentences, and any term still open. Never paste the glossary. Done when the paths, the summary, and the open terms are reported.

## Output format

The root glossary is `GLOSSARY.md`, and the glossary of a context is `docs/glossaries/<context>.md`, named in lowercase kebab-case. Each opens with the title `# <Name>`, the project's name in the root and the context's name in the glossary of a context, and one or two sentences on what it covers and why it exists. Only the root of a split glossary then carries the section `## Contexts`, with one line per context: `- [<Context>](docs/glossaries/<context>.md): <what the context covers>`. Then comes the section `## Language`. Each entry in it carries three lines:

1. **Term:** the term in bold, followed by a colon.
2. **Definition:** what the term is, in one or two sentences.
3. **Avoid:** `_Avoid_:` followed by the rejected words, separated by commas.

## Rules

- Pick one term per concept and list the rejected words under `_Avoid_`.
- Write each meaning in one glossary only: a term in the root holds in every context, and no context redefines it.
- Define what the term is, never what it does.
- Include only terms specific to this project's domain. A general programming concept (timeout, error type, utility pattern) stays out.
- Carry no implementation detail, requirements, or decisions. The glossary is not a spec, a scratch pad, or a record of decisions.
- State each entry as the standing definition, in present tense. A rename or merge rewrites the entry to its new state, never a note of the change, and nothing from the conversation enters it: no "as discussed", "the user confirmed", "we agreed".
- Group entries under subheadings when clusters form; keep a flat list otherwise.

## Guidelines

- Ask for the term's meaning in the user's words before proposing a canonical one.
- Leave a term unresolved rather than guessing; an open term stays out of the file.
