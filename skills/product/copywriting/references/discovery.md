# Discovery

The content context both jobs work from: what exists, what is already decided, and the terms that frame the copy.

## Check Existing Context

Look for:

- `docs/product/copy.yaml`: existing content payload (signals brownfield)
- Source on hand: URL, brief (PDF/DOCX), codebase, screenshot, or raw paste
- `docs/product/PRD.md`, `PRODUCT.md`, `docs/product/brainstorm-*.md`: intent, positioning, and requirements when writing fresh

If found, read and extract purpose, audience, tone, surface function, register (brand or product), brand personality, copy anti-references, and surfaces: copy-relevant facts only. An `intent` or `voice` block with `status: confirmed` is a decision already made: hold it, never re-derive it from the copy or ask for it again. A block with `status: inferred` is provisional.

## Intent, Register, and Surface

Set the intent before choosing patterns or the register. Once confirmed, it is the first gate every pattern, edit, and verdict passes.

`intent.function` is the reader's job for that surface; never infer conversion from a page name alone. Use one function per surface when possible; a mixed surface may override the root intent per surface or part.

**Register** is the posture, either **brand** (the words are the product) or **product** (the words serve the task). It sets the voice. **Surface** is the granular type the copy serves, named by context: landing, dashboard, form, empty-state. A surface sits under a register, and the content tree is named by context rather than forced into a fixed list. A storefront straddles both registers: the catalog copy is brand, the checkout and account microcopy is product.

`voice` carries tone and style.

## The Artifact

The skill owns `docs/product/copy.yaml`: a context-named content tree whose surfaces and parts mirror the source. It carries `intent` (purpose, reader goal, function, and functional constraints) and `voice` (the stylistic direction). Both jobs read both blocks before drafting or judging.
