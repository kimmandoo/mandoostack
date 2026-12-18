---
name: debug
description: 'Use when a bug, error, test failure, or crash has an unknown cause: "why does this fail", "traceback", "fix this bug". Don''t use for refactoring working code without a failure (use tidy). Finds and fixes the root cause instead of masking symptoms.'
---

# debug

> Find the tear in the wrapper, not just the puddle.

## Steps

1. **Reproduce.** Find the smallest command or input that triggers the failure. If it is intermittent, run it repeatedly and record the failure rate `p` (k failures in n runs). If it will not reproduce, report that and stop before guessing at fixes.
2. **Suspect.** List two or three candidate causes, each with the observation that would confirm or rule it out.
3. **Narrow.** Make the cheapest observation first. Temporary probes and logs are fine; guessed fixes are not. Remove every probe before the fix lands. If two full rounds of suspects are ruled out without isolating the cause, pause and report what was eliminated before widening the search.
4. **Name it.** State the mechanism in one sentence: "X makes Y become Z."
5. **Fix it.** Repair the root cause. Look for the same tear elsewhere: fix another site only when it belongs to this same failure and a check covers it; list other look-alikes for the user.
6. **Prove it.** Rerun the step 1 reproduction and the existing tests. If the project has a test suite, add the reproduction as a regression test; if it has none, the reproduction command itself is the proof and goes in the receipt.

## Done when

The reproduction passes, probes are removed, and no existing test regressed. For an intermittent failure with measured rate `p`, the reproduction passes at least `3/p` consecutive runs (rounded up); at that count a fault still present at rate `p` would show up with about 95% probability.

## Never

Swallow an error, hide bad state behind a guard, weaken an assertion to get green, ship a "probably this" fix, count a lucky green rerun as a fix, or call a failure pre-existing or flaky without measured evidence.

## Receipt

```markdown
> 🥟 **Result** cause: <one sentence>; fixed at <file:line>\
> **Evidence** reproduction output before -> after, plus the regression test or reproduction runs\
> **Next** verify
```
