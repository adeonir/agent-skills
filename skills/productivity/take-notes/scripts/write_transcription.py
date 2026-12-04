#!/usr/bin/env python3
"""Compose a transcription note with its body read straight from the source file.

Usage:
  python3 write_transcription.py --source <file> --meta <json-file> --out <file>
  python3 write_transcription.py --source <file> --existing <file> --out <file>

The meta file is JSON:
  {"frontmatter": {"created": "...", "updated": "...",
                   "date": "...", "context": "...", "tags": ["..."]},
   "title": "...", "observations": ["#category text"],
   "relations": ["[[Note]]"], "source_link": "https://..." or null}

With --meta, composes a new note. With --existing, the file holding the
current note, inserts the source body at the end of that note's body, before
its Observations. Either way the full note text goes to --out, which is the
only file written; the vault is never touched. Exit 0 when --out is written,
2 when an input is missing or unreadable. Every message for a non-zero exit
goes to stderr.
"""

import argparse
import json
import re
import sys

# The heading that ends the verbatim body: the first section the note adds after it.
BODY_END = re.compile(r"^## (?:Observations|Relations)\b")
# The frontmatter key order the note shape sets; any other key follows in the meta file's order.
FRONTMATTER_ORDER = ["created", "updated", "date", "context", "tags"]


def scalar(value):
    text = str(value)
    # "1:1" quoted: YAML 1.1 readers parse digits joined by colons as a base-60 number.
    plain = (text and text[0] not in "[]{}&*!|>'\"%@`#-?:," and ": " not in text and " #" not in text
             and not re.fullmatch(r"[\d:]*:[\d:]*", text))
    return text if plain else json.dumps(text)


def frontmatter(fields):
    lines = ["---"]
    for key in FRONTMATTER_ORDER + [k for k in fields if k not in FRONTMATTER_ORDER]:
        if key not in fields:
            continue
        value = fields[key]
        if isinstance(value, list):
            lines.append(f"{key}:")
            lines += [f"  - {scalar(item)}" for item in value]
        else:
            lines.append(f"{key}: {scalar(value)}")
    lines.append("---")
    return lines


def compose(meta, body):
    lines = frontmatter(meta["frontmatter"]) + [f"# {meta['title']}", "", body.strip("\n"), ""]
    if meta.get("observations"):
        lines += ["## Observations", ""] + [f"- {item}" for item in meta["observations"]] + [""]
    if meta.get("relations"):
        lines += ["## Relations", ""] + [f"- {item}" for item in meta["relations"]] + [""]
    if meta.get("source_link"):
        lines += [f"Source: {meta['source_link']}", ""]
    return "\n".join(lines)


def append(existing, body):
    lines = existing.splitlines()
    end = next((i for i, line in enumerate(lines) if BODY_END.match(line)), len(lines))
    head = end
    while head > 0 and not lines[head - 1].strip():
        head -= 1
    return "\n".join(lines[:head] + ["", body.strip("\n"), ""] + lines[end:]) + "\n"


def read(path):
    with open(path, encoding="utf-8") as handle:
        return handle.read()


def main():
    parser = argparse.ArgumentParser(description="Compose a transcription note from its source file.")
    parser.add_argument("--source", required=True)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--meta")
    mode.add_argument("--existing")
    parser.add_argument("--out", required=True)
    args = parser.parse_args()

    try:
        body = read(args.source)
        meta = json.loads(read(args.meta)) if args.meta else None
        existing = read(args.existing) if args.existing else None
    except (OSError, ValueError) as error:
        print(f"cannot read an input: {error}. Fix the file and run again.", file=sys.stderr)
        return 2
    if not body.strip():
        print(f"{args.source} is empty. Write the transcription to it first.", file=sys.stderr)
        return 2

    if existing is not None:
        if not existing.startswith("---"):
            print(f"{args.existing} does not start with the note's frontmatter. Read the note again.", file=sys.stderr)
            return 2
        content = append(existing, body)
    else:
        try:
            content = compose(meta, body)
        except (KeyError, TypeError) as error:
            print(f"meta file is missing {error}. Add it and run again.", file=sys.stderr)
            return 2

    try:
        with open(args.out, "w", encoding="utf-8") as handle:
            handle.write(content)
    except OSError as error:
        print(f"cannot write {args.out}: {error.strerror}. Pass a writable path.", file=sys.stderr)
        return 2

    print(f"composed: {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
