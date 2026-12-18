---
name: verify
description: 'Use right before calling work done, fixed, finished, or passing, and before a commit or PR. Checks the claim against fresh output. Modifies no files.'
---

# verify

> Cut one open before you serve the plate.

Serves: **Steam** (nothing is done without fresh proof). Read only.

## Steps

1. Write the exact claim ("the login tests pass").
2. Pick **one action** that proves it: a command, a test, a run.
3. Run it **after the last edit**. Earlier output does not count.
4. Read all of it. Trust the producer's status, not a pipe's exit code. Confirm the intended tests ran; zero tests is not a pass.

## Grade

| Grade | Meaning |
|---|---|
| COOKED | The output supports the claim as worded |
| HALF | Only part was checked; say what is missing |
| BURNT | It failed; quote the real output |
| RAW | Not run, or only pre-edit output exists |

## Done when

The claim has one grade backed by output from after the last edit.

## Never

Edit files to make the check pass, round HALF up to COOKED, or dress RAW as "should work".

## Receipt

```
Result:   COOKED | HALF | BURNT | RAW: <claim>
Evidence: the command and the relevant output
Next:     COOKED: commit. BURNT: debug. HALF or RAW: run the missing check, then verify again
```
