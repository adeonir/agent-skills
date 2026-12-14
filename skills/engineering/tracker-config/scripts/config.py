#!/usr/bin/env python3
"""Inspect or apply tracker settings in a repository's local Git config."""

import json
from pathlib import Path
import re
import subprocess
import sys

PREFIX = "tracker."
KEYS = {"kind", "team", "project", "repository", "project-owner"}


def git(root, *args, allowed=(0,)):
    result = subprocess.run(["git", "-C", str(root), *args], text=True, capture_output=True)
    if result.returncode not in allowed:
        raise ValueError(result.stderr.strip() or "Git command failed: " + " ".join(args))
    return result.stdout


def read_settings(root):
    raw = git(root, "config", "--local", "--null", "--get-regexp", r"^tracker\.", allowed=(0, 1))
    settings = {}
    for item in raw.split("\0"):
        if item:
            key, value = item.split("\n", 1)
            key = key[len(PREFIX):]
            if key not in KEYS:
                continue
            if key in settings:
                raise ValueError("Duplicate owned key: " + key)
            settings[key] = value
    return settings


def validate(settings):
    if not isinstance(settings, dict):
        raise ValueError("Settings must be a JSON object.")
    if set(settings) - KEYS:
        raise ValueError("Unknown settings: " + ", ".join(sorted(set(settings) - KEYS)))
    for key, value in settings.items():
        if not isinstance(value, str) or not value.strip() or any(c in value for c in "\r\n\0"):
            raise ValueError(key + " must be a nonempty single-line string.")
    kind = settings.get("kind")
    if kind == "linear":
        if set(settings) != {"kind", "team", "project"}:
            raise ValueError("Linear requires kind, team, and project, and nothing else.")
    elif kind == "github":
        if "repository" not in settings or "team" in settings:
            raise ValueError("GitHub requires kind and repository, without a team.")
        if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", settings["repository"]):
            raise ValueError("repository must be owner/name.")
        if ("project" in settings) != ("project-owner" in settings):
            raise ValueError("GitHub project and project-owner must be supplied together.")
        if "project" in settings and (not settings["project"].isdigit() or int(settings["project"]) <= 0):
            raise ValueError("GitHub project must be a positive project number.")
    else:
        raise ValueError("kind must be linear or github.")


def write_settings(root, settings):
    current = read_settings(root)
    for key in current:
        if key not in settings:
            git(root, "config", "--local", "--unset-all", PREFIX + key)
    for key, value in settings.items():
        git(root, "config", "--local", "--replace-all", PREFIX + key, value)


def main():
    if len(sys.argv) not in (3, 4) or sys.argv[1] not in {"show", "apply"}:
        raise ValueError("Usage: config.py show <repo> | apply <repo> <settings.json>")
    if len(sys.argv) != (4 if sys.argv[1] == "apply" else 3):
        raise ValueError("apply requires a repository and one settings file; show takes only a repository.")
    root = Path(git(Path(sys.argv[2]), "rev-parse", "--show-toplevel").strip()).resolve()
    previous = read_settings(root)
    if sys.argv[1] == "show":
        error = None
        try:
            validate(previous)
        except ValueError as problem:
            error = str(problem)
        print(json.dumps(dict(settings=previous, error=error)))
        return
    settings = json.loads(Path(sys.argv[3]).read_text())
    validate(settings)
    try:
        write_settings(root, settings)
        if read_settings(root) != settings:
            raise ValueError("Saved settings did not match selected settings.")
    except (OSError, ValueError) as error:
        try:
            write_settings(root, previous)
        except (OSError, ValueError) as rollback:
            raise ValueError(str(error) + "; rollback: " + str(rollback)) from error
        raise ValueError(str(error) + "; rollback: prior settings restored") from error
    print(json.dumps(dict(settings=settings, error=None)))


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, subprocess.SubprocessError) as error:
        print("tracker-config: " + str(error), file=sys.stderr)
        sys.exit(1)
