#!/usr/bin/env python3
"""Is the as-is specification complete against the code? Text reading only, no AI.
Checks that every tracked file is named in a "Code paths" table, every named path and evidence file exists, and
every requirement has evidence. Usage: spec_coverage.py <zohelo-bi clone> [<out dir>]; exit 1 on a finding."""
import fnmatch, glob, os, re, subprocess, sys
os.chdir(sys.argv[1])
tracked = [f for f in subprocess.check_output(["git", "ls-files"], text=True).split("\n") if f and not f.startswith(".spec-engine/")]
def braces(p):
    m = re.search(r"\{([^{}]*)\}", p)
    return [y for x in m[1].split(",") for y in braces(p[:m.start()] + x.strip() + p[m.end():])] if m else [p]
def split(s): return [x.strip() for x in re.split(r",(?![^{]*\})", s) if x.strip()]
def match(p): return {f for f in tracked if f == p or f.startswith(p.rstrip("/") + "/") or fnmatch.fnmatch(f, p.replace("[", "[[]"))}
reqs, covered, dead, no_file = {}, set(), [], []
names = {os.path.basename(f) for f in tracked + glob.glob(".spec-engine/**/*", recursive=True)}
for f in sorted(glob.glob(".spec-engine/brownfield/*/requirements/*.md")):
    text = open(f, encoding="utf-8").read()
    for m in re.finditer(r"^## (\S+-\d+) .*? `(\w+)`\n(.*?)(?=^## |\Z)", text, re.M | re.S):
        reqs[m[1]] = m[2]
        ev = re.search(r"^Evidence: (.*)$", m[3], re.M)
        for part in split(ev[1]) if ev else [""]:
            for p in braces(part):
                n = re.match(r"[\w./\-]+\.(?:tsx?|ya?ml|md|sh|mjs|json|py|css)\b", p)
                if not ev or (n and os.path.basename(n[0]) not in names): no_file.append(f"{m[1]}: {p or 'no evidence'}")
    for row in re.findall(r"^\| (`.*?) \| .*? \|$", text, re.M):
        for p in [b for cell in re.findall(r"`([^`]+)`", row) for part in split(cell) for b in braces(part)]:
            hit = match(p)
            covered |= hit
            if not hit and not p.startswith(".spec-engine"): dead.append(f"{os.path.basename(f)}: {p}")
uncovered = sorted(set(tracked) - covered)
sha = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], text=True).strip()
L = ["# Specification coverage (generated, no AI)", "", f"By `.spec-engine/audit/spec_coverage.py` at commit `{sha}`.", "", "| Check | Result |", "|---|---|",
     f"| Requirements | {len(reqs)} ({sum(v == 'observed' for v in reqs.values())} observed, {sum(v == 'inferred' for v in reqs.values())} inferred) |",
     f"| Files named by the specification | {len(covered)} of {len(tracked)} |",
     f"| Named paths that do not exist | {len(dead)} |", f"| Evidence that does not exist | {len(no_file)} |"]
for title, items in (("Files not named", uncovered), ("Missing paths", dead), ("Missing evidence", no_file)):
    if items: L += ["", f"## {title}", ""] + [f"- `{x}`" for x in items]
print("\n".join(L))
if len(sys.argv) > 2: open(f"{sys.argv[2]}/coverage.md", "w", encoding="utf-8").write("\n".join(L) + "\n")
sys.exit(bool(uncovered or dead or no_file))
