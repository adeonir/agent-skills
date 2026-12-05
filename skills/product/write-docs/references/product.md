# PRODUCT

Creates or updates `PRODUCT.md`, the product's strategic positioning: what the product is and what it stands for, as prose.

## Workflow

Copy this checklist and tick it off:

```text
Progress:
- [ ] Step 1: Check the disk
- [ ] Step 2: Read the context
- [ ] Step 3: Discover
- [ ] Step 4: Draft
- [ ] Step 5: Write and reread
- [ ] Step 6: Report
```

1. **Check the disk.** Look for `PRODUCT.md` at the repository root. Absent, the run creates it; present, the run updates the requested parts. Done when the run is named a create or an update.

2. **Read the context.** Load [discovery.md](discovery.md) · the reading of project files, the upstream files, the interview, and the critical review. Read `docs/product/PRD.md` when it exists: its Problem and Audience supply the purpose and the users, as relationship and posture; carry none of its requirements into PRODUCT. Find the brief and the brainstorm, and read them through `## Upstream Files` below. On an update, load [reconcile.md](reconcile.md) · what an update reads, changes, and keeps, and read `PRODUCT.md`. Done when every file found is read and what it supplies is listed.

3. **Discover.** On a create, run the topics under `## Topics` for what the files read in Step 2 do not supply. On an update, scope and validate the change per reconcile.md. Done when the quality gate in discovery.md passes, or the change is scoped and validated.

4. **Draft.** Load [quality.md](quality.md) · the metadata and link forms, the review checklist, and the reread. Write PRODUCT in the form Output format states, checked against Rules and the review checklist. Done when every check passes; a failed check is fixed and run again.

5. **Write and reread.** Write `PRODUCT.md`, then reread it per quality.md. Done when the reread passes.

6. **Report.** Report the path and, in one to three sentences, the register and identity PRODUCT now states — on an update, the part that moved — with any question left open. Never paste the document. Done when the report carries the path and the summary.

## Upstream Files

| Upstream section | Supplies | Behavior |
|---|---|---|
| Brief: Audience | Users — the relationship, not the job to be done | confirm |
| Brief: References | Anti-references and Design Principles — what recurs across works, never the raw list | confirm |
| Brainstorm: Context | Product Purpose — identity, not metrics | confirm |
| Brainstorm: Alternatives Considered + Decision | Anti-references — differentiation and rejected styles | confirm |

Use the rejected directions and the reason the strongest one lost to write Anti-references.

## Topics

### Topic 1: Positioning

**Opening questions:**

- Is the experience itself the product (a landing page, a campaign), or does it serve a task (an app, a dashboard, a tool)? — the register
- Who is this for, and what relationship does it want with them — expert-to-expert, premium, approachable?
- In three words, what is the product's character, and what tone do those words imply?
- What does the product refuse to be — the aesthetics, clichés, or postures it rejects?
- What handful of principles drive its design and copy decisions?

**Ask follow-up when:**

- Register is unclear ("a bit of both") → "Which value is the default? Later design work can handle exceptions."
- Personality is generic ("clean, modern, simple") → "Those fit most products. What is specific to this one?"
- No anti-references → "Name a product in this space whose style is wrong for you. What exactly is wrong?"
- Principles restate features → "That is a requirement. What conviction sits behind it?"

**Complete when:**

- Register is a single dominant value (`brand` or `product`) with a reason
- The audience relationship is stated as posture, not a job to be done
- Personality has three adjectives and the tone they imply
- At least one anti-reference and one design principle are captured

### Topic 2: Market & Differentiation

**Opening questions:**

- How do people solve this today? (existing tools, workarounds, competitors)
- What makes your approach different or better?
- Why hasn't this been solved yet? (timing, technology, market gap)

**Ask follow-up when:**

- "Nothing like this exists" → "How do people cope today? Even manual workarounds count."
- Crowded market → "With X, Y, Z already out there, why would someone switch to this?"
- Weak differentiator → "If a competitor copied this feature tomorrow, what would you still have?"
- Unaware of alternatives → name known alternatives and ask how the proposal compares

**Complete when:**

- Clear picture of how the problem is currently solved
- Differentiator is articulated beyond feature comparison

## Output format

PRODUCT opens with the title `# Product: <Product Name>` and the metadata list, then these sections, each written as `## <title>` in this order and in prose, never as symbol lists. A section with no signal from discovery is removed rather than written as TBD.

1. **Register:** `brand` (the experience is the product: a landing page, a campaign) or `product` (the experience serves a task: an app, a dashboard, a tool), as one default value with the reason for it.
2. **Users:** one paragraph on who the product is for and the relationship it wants with them — posture, not jobs to be done.
3. **Product Purpose:** one paragraph on what the product is, what it stands for, and what sets it apart from how people solve the problem today — identity, not measurable targets.
4. **Brand Personality:** one paragraph with three adjectives and the tone they imply.
5. **Anti-references:** the aesthetics, clichés, and postures the product rejects.
6. **Design Principles:** the handful of commitments that drive design and copy decisions.
7. **Sources:** the files and URLs the user supplied, and the brief and brainstorm used.

## Rules

- PRODUCT never carries requirements, scope or feature lists, success metrics, user journeys, business rules, or accessibility targets — those belong to the PRD.
- Two products with an identical feature list have different PRODUCT files: content that survives the same feature list is positioning; content that does not is a requirement and stays out. A line that passes the test either way is positioning.
- The audience here is the relationship and posture, never the job to be done; the "nots" are the aesthetics and postures the product refuses, never features ruled out of scope; the "why" is differentiation, never the problem and its evidence.
- State one default register, and leave exceptions for specific surfaces to later design work.
- The list of rejected options and the Revision History from a brainstorm stay out.
