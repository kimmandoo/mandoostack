---
name: tidy
description: 'Use when named code or the current diff should shrink and simplify without changing behavior: "clean this up", "simplify", "dead code", "tidy". Don''t use for bug hunting (use debug) or feature changes.'
---

# tidy

> Less dough, same filling.

Serves: **Wrap** (touch only what was asked), **Pleat** (small steps, each checked).

## Target

The named files or module. When none is named, restrict changes strictly to the modified hunks in `git diff` and local helpers introduced or orphaned by them — never sweep untouched regions of a file just because the diff touched a few lines in it.

## Baseline

Run the existing tests or build first and record the exact result, pre-existing failures included. The bar is matching that baseline result afterwards, not fixing unrelated red tests. If no check exists to run, stop and report: without a baseline, preserved behavior cannot be proven.

## Order

1. **Dead dough**: uncalled code, unused config and imports, commented-out code inside the target. Delete.
2. **Extra layers**: pass-through wrappers and single-use indirections. Inline.
3. **Double filling**: code duplicating an existing project utility. Reuse the utility.
4. **Names**: put *what* intent into clear names instead of redundant comments; preserve *why* comments (invariants, subtle constraints, external workarounds).
5. **Hollow tests**: tests that cannot fail on a real fault. List them as removal candidates; do not delete them unilaterally.

## Rules

- Public interfaces stay untouched. If one should change, stop and ask.
- Apply one category at a time, rerunning the baseline checks after each category that actually edited files (skip reruns for categories with zero edits).
- Unsure a deletion is safe: list it instead of deleting it.

## Done when

The baseline checks match the initial result after the last edit, and every candidate inside the target was either simplified or listed.

## Never

Change observable behavior, delete *why* comments documenting invariants, silently fix bugs found along the way (list them instead), or touch code outside the target.

## Receipt

```
Result:   -n/+m lines; removed <..>, inlined <..>; listed <..>
Evidence: baseline vs final check output
Next:     verify
```
