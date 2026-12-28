#!/usr/bin/env python3
"""Validate, dedup, sort, and number review findings, and compute the verdict.

Usage:
  python3 merge_findings.py <annotated_diff_path> < findings.md

stdin holds findings grouped under `## Findings`, `## Guidelines Compliance`,
and `## Issue Compliance`. Each item starts with
`- **[severity] [file:line]** title` and carries a `- confidence: N` sub-line.
An issue gap may omit `[file:line]`. A finding about removed content may cite
`[file]` alone, when the diff removes lines from that file.

An item is dropped when its severity is unknown, its confidence is missing or
below the report gate, or its `file:line` has no `[L<n>]` marker in the
annotated diff. A critical item below the report gate but at or above the
confirm gate moves to `## To Confirm` instead. Surviving items are deduplicated
per section on location plus a similar title (the highest severity wins),
sorted by severity, numbered `#1`, `#2`, ... across the sections, and printed
without the confidence line. After the sections, prints `COUNTS:`, which leaves
the items to confirm out, `VERDICT:`, and one `DROPPED:` line per rejected item.

Exit 0 on success, including when no item survives or stdin holds none; 1 when
the annotated diff or stdin cannot be read.
"""

import difflib
import re
import sys

# Report headings the agents write under, mapped to their COUNTS: keys.
SECTIONS = {
    "Findings": "findings",
    "Guidelines Compliance": "guideline_violations",
    "Issue Compliance": "issue_gaps",
}
# Sort order from the severity levels in common.md: critical first, nit last.
SEVERITY_RANK = {"critical": 0, "warning": 1, "suggestion": 2, "nit": 3}
BLOCKING = {"critical", "warning"}  # severities that make the verdict `Changes needed`
CONFIDENCE_GATE = 80  # 80: report gate from the confidence rubric; below it a finding is a maybe
CONFIRM_GATE = 60  # 60: a critical maybe is still shown to confirm; below it is speculation
TITLE_SIMILARITY = 0.8  # 0.8: ratio above which two titles on one line read as the same finding

# Item header from the Finding Format: `- **[severity] [file:line]** title`; the location, or its line, is optional.
ITEM = re.compile(r"^- \*\*\[(\w+)\](?: \[([^\]]+?)(?::(\d+))?\])?\*\* (.+)$")
# The `- confidence: N` sub-line every item ends with.
CONFIDENCE = re.compile(r"^\s*-\s*confidence:\s*(\d+)\s*$", re.IGNORECASE)
# Pre-image and post-image file headers in the annotated diff.
OLD_HEADER = re.compile(r"^--- (?:a/)?(.+)$")
FILE_HEADER = re.compile(r"^\+\+\+ (?:b/)?(.+)$")
# An added line rewritten by annotate_diff.py as `+[L<n>] code`.
MARKER = re.compile(r"^\+\[L(\d+)\] ")
# A section heading in the findings on stdin.
HEADING = re.compile(r"^## (.+?)\s*$")


def load_diff(path):
    """Return the marked line numbers per file, and the files the diff removes lines from."""
    markers, removed, current, old_path = {}, set(), None, None
    with open(path, encoding="utf-8") as handle:
        for raw in handle:
            text = raw.rstrip("\n")
            if text.startswith("diff --git "):
                current = None  # until the next file header, "--- " is a header and not a removed line
                continue
            if current is not None and text.startswith("-"):
                removed.add(current)
                continue
            header = FILE_HEADER.match(text)
            if header:
                current = old_path if header.group(1) == "/dev/null" else header.group(1)
                markers.setdefault(current, set())
                continue
            old_header = OLD_HEADER.match(text)
            if old_header:
                old_path = old_header.group(1)
                continue
            marker = MARKER.match(text)
            if marker and current is not None:
                markers[current].add(int(marker.group(1)))
    return markers, removed


def parse_items(lines):
    """Split stdin into items, each a header match plus its section and body."""
    items, section, current = [], None, None
    for raw in lines:
        text = raw.rstrip("\n")
        heading = HEADING.match(text)
        if heading:
            section = SECTIONS.get(heading.group(1))
            current = None
            continue
        match = ITEM.match(text)
        if match:
            current = {
                "section": section,
                "severity": match.group(1).lower(),
                "file": match.group(2),
                "line": int(match.group(3)) if match.group(3) else None,
                "title": match.group(4),
                "confidence": None,
                "body": [],
            }
            items.append(current)
            continue
        if current is not None:
            confidence = CONFIDENCE.match(text)
            if confidence:
                current["confidence"] = int(confidence.group(1))
            else:
                current["body"].append(text)
    return items


def to_confirm(item):
    return item["severity"] == "critical" and CONFIRM_GATE <= item["confidence"] < CONFIDENCE_GATE


def reject_reason(item, markers, removed):
    if item["section"] is None:
        return "outside a known section"
    if item["severity"] not in SEVERITY_RANK:
        return f"unknown severity '{item['severity']}'"
    if item["confidence"] is None:
        return "missing confidence"
    if item["confidence"] < CONFIDENCE_GATE and not to_confirm(item):
        return f"confidence {item['confidence']} below {CONFIDENCE_GATE}"
    if item["file"] is None:
        if item["section"] != "issue_gaps":
            return "missing file:line"
        return None
    if item["line"] is None:
        if item["file"] not in removed:
            return "no line cited, and the diff removes nothing from the file"
        return None
    if item["line"] not in markers.get(item["file"], set()):
        return "line has no [L<n>] marker"
    return None


def location(item):
    if item["file"] is None:
        return ""
    return item["file"] if item["line"] is None else f"{item['file']}:{item['line']}"


def same_finding(a, b):
    if location(a) != location(b):
        return False
    ratio = difflib.SequenceMatcher(None, a["title"].lower(), b["title"].lower()).ratio()
    return ratio >= TITLE_SIMILARITY


def dedup(items):
    kept = []
    for item in items:
        twin = next((k for k in kept if same_finding(k, item)), None)
        if twin is None:
            kept.append(item)
        elif SEVERITY_RANK[item["severity"]] < SEVERITY_RANK[twin["severity"]]:
            kept[kept.index(twin)] = item
    return kept


def render(item, number):
    where = f" [{location(item)}]" if item["file"] else ""
    lines = [f"- **#{number} [{item['severity']}]{where}** {item['title']}"]
    lines.extend(item["body"])
    return "\n".join(lines).rstrip()


def print_section(heading, items, first_number):
    print(f"## {heading}\n")
    print("\n".join(render(i, n) for n, i in enumerate(items, first_number)) if items else "(none)")
    print()


def main():
    if len(sys.argv) != 2:
        print("Usage: merge_findings.py <annotated_diff_path> < findings.md", file=sys.stderr)
        return 1
    try:
        markers, removed = load_diff(sys.argv[1])
    except (OSError, UnicodeDecodeError) as error:
        print(f"Could not read the annotated diff: {error}", file=sys.stderr)
        return 1
    try:
        items = parse_items(sys.stdin.readlines())
    except (OSError, UnicodeDecodeError) as error:
        print(f"Could not read the findings from stdin: {error}", file=sys.stderr)
        return 1

    dropped, valid, unconfirmed = [], [], []
    for item in items:
        reason = reject_reason(item, markers, removed)
        if reason:
            where = location(item) or "no line"
            dropped.append(f"DROPPED: [{item['severity']}] {where} {item['title']} ({reason})")
        elif to_confirm(item):
            unconfirmed.append(item)
        else:
            valid.append(item)

    counts, reported = {}, []
    for heading, key in SECTIONS.items():
        merged = dedup([i for i in valid if i["section"] == key])
        merged.sort(key=lambda i: SEVERITY_RANK[i["severity"]])  # stable: ties keep arrival order
        counts[key] = len(merged)
        print_section(heading, merged, len(reported) + 1)
        reported.extend(merged)
    unconfirmed = [i for i in dedup(unconfirmed) if not any(same_finding(i, r) for r in reported)]
    print_section("To Confirm", unconfirmed, len(reported) + 1)

    print("COUNTS: " + " ".join(f"{key}={count}" for key, count in counts.items()))
    verdict = "Changes needed" if any(i["severity"] in BLOCKING for i in reported) else "Ready"
    if unconfirmed:
        verdict += f", with {len(unconfirmed)} item{'s' if len(unconfirmed) > 1 else ''} to confirm"
    print(f"VERDICT: {verdict}")
    if dropped:
        print("\n".join(dropped))
    return 0


if __name__ == "__main__":
    sys.exit(main())
