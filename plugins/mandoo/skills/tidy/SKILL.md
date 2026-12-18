---
name: tidy
description: 'Use when named code or the current diff should shrink and simplify without changing behavior: "clean this up", "simplify", "dead code", "tidy". Don''t use for bug hunting (use debug) or feature changes.'
---

# tidy

> Less dough, same filling.

## Target

The named files or module. When nothing is named, only the hunks changed in `git diff`, plus local helpers those hunks added or left unused. Untouched parts of a file stay untouched even when the diff edited a few lines in it.

## Baseline

Run the existing tests or build first and record the exact result, failures included. Success means matching that result afterwards, not fixing unrelated failures.

With no automated check, record a characterization baseline instead: a command that exercises the target, with its output saved. If nothing in the target can be run, stop and report, because preserved behavior cannot be shown.

## Order

1. **Dead dough**: uncalled code, unused config and imports, commented-out code inside the target. Delete.
2. **Extra layers**: pass-through wrappers and single-use indirections. Inline.
3. **Double filling**: code that duplicates an existing project utility. Use the utility.
4. **Names**: move *what* intent from redundant comments into clear names; keep *why* comments (invariants, subtle constraints, external workarounds).
5. **Hollow tests**: tests whose assertions would still pass if the code under test were broken. List them as removal candidates; do not delete them yourself.

## Rules

- Public interfaces stay as they are. If one should change, stop and ask.
- Go through the order category by category. After any category that edited files, rerun the baseline; skip the rerun for categories with no edits.
- Not sure a deletion is safe? List it instead.

## Done when

The baseline result matches the initial one after the last edit, and every candidate in the target was simplified or listed.

## Never

Change observable behavior, delete *why* comments, quietly fix bugs found along the way (list them instead), or touch code outside the target.

## Receipt

```markdown
> 🥟 **Result** -n/+m lines; removed <..>, inlined <..>; listed <..>\
> **Evidence** baseline vs final check output\
> **Next** verify
```
