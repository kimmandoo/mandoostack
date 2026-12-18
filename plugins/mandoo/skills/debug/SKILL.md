---
name: debug
description: 'Use when a bug, error, or failure has an unknown cause: "why does this fail", "traceback", "fix this bug". Finds and fixes the root cause instead of masking the symptom.'
---

# debug

> Find the tear in the wrapper, not just the puddle.

Serves: **Fill** (facts from reading, claims from running), **Steam** (nothing is done without fresh proof).

## Steps

1. **Reproduce.** The smallest command or input that shows the failure. For a flaky failure, measure how often it fails. Cannot reproduce: report that first.
2. **Suspect.** Two or three candidate causes, each with the observation that would rule it out.
3. **Narrow.** Run the cheapest observation first. Temporary logging or probes are fine; a fix on a guess is not. Remove the probes before the fix lands.
4. **Name it.** One sentence: "X makes Y become Z."
5. **Fix it.** Repair the cause. Search for the same tear elsewhere: fix it where it is part of the same failure, and list the rest for the user.
6. **Prove it.** Rerun the step 1 reproduction and the existing tests. When the project has tests, add the reproduction as one.

## Done when

The reproduction passes (for a flaky failure, over enough runs to beat the measured rate) and no existing test broke.

## Never

Swallow the error, route around it with a condition, edit a test's expectation to make it pass, or ship a "probably this" fix.

## Receipt

```
Result:   cause: <one sentence>; fixed at <file:line>
Evidence: reproduction before -> after
Next:     verify
```
