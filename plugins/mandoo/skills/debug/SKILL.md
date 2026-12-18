---
name: debug
description: 'Use when a bug, error, test failure, or crash has an unknown cause: "why does this fail", "traceback", "fix this bug". Don''t use for refactoring working code without a failure (use tidy). Finds and fixes the root cause instead of masking symptoms.'
---

# debug

> Find the tear in the wrapper, not just the puddle.

Serves: **Fill** (facts from reading, claims from running), **Steam** (nothing is done without fresh proof).

## Steps

1. **Reproduce.** Find the smallest command or input that triggers the failure. For a flaky failure, measure its failure rate over repeated runs. Cannot reproduce: report that first and stop before guessing fixes.
2. **Suspect.** List two or three candidate causes, each paired with the observation that rules it in or out.
3. **Narrow.** Run the cheapest observation first. Temporary probes or logs are fine; guessing a fix is not. Remove every probe before the fix lands. If two full rounds of suspects are ruled out without isolating the cause, pause and report what was eliminated before widening the search.
4. **Name it.** State the mechanism in one sentence: "X makes Y become Z."
5. **Fix it.** Repair the root cause. Search for the same tear elsewhere: fix another site only if it is part of the same failure and covered by a check; list any remaining look-alikes for the user.
6. **Prove it.** Rerun the step 1 reproduction and the existing test suite. When the project has tests, capture the reproduction as a regression test.

## Done when

The reproduction passes (for a flaky failure, across enough runs to beat the measured failure rate), probes are removed, and no existing test regressed.

## Never

Swallow an error, route around symptoms with a guard that hides bad state, weaken a test's assertion to force green, ship a "probably this" fix, count a green rerun as a fix, or label a failure pre-existing or flaky without measured evidence.

## Receipt

```
Result:   cause: <one sentence>; fixed at <file:line>
Evidence: reproduction output before -> after, plus regression test run
Next:     verify
```
