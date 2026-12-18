---
name: tidy
description: 'Use when named code or the current diff should shrink and simplify without changing behavior: "clean this up", "simplify", "dead code". Not for bug hunting.'
---

# tidy

> Less dough, same filling.

Serves: **Wrap** (touch only what was asked), **Pleat** (small steps, each checked).

## Target

The named files or module, or the current diff when none is named. Nothing outside it.

## Baseline

Run the existing tests or build first and record the result, failures included. The bar is the same result afterwards, not an all-green run. If nothing can be run, stop and report: without a baseline, "same behavior" cannot be shown.

## Order

1. **Dead dough**: uncalled code, unused config and imports, commented-out code. Delete.
2. **Extra layers**: pass-through wrappers, single-use abstractions. Inline.
3. **Double filling**: code that redoes an existing utility. Use the existing one.
4. **Names**: intent in names, not in explanatory comments.
5. **Hollow tests**: tests that cannot catch a real fault. List them as removal candidates; do not delete them.

## Rules

- Public interfaces stay. If one must change, stop and ask.
- One kind of change at a time, rerunning the baseline checks after each.
- Unsure a deletion is safe: list it, do not delete it.

## Done when

The baseline checks give the same result as before, and every candidate found was either changed or listed.

## Never

Change behavior, fix bugs you find along the way (list them instead), or touch code outside the target.

## Receipt

```
Result:   -n lines; removed <..>, inlined <..>; listed <..>
Evidence: baseline and final check output
Next:     verify
```
