---
name: verify
description: 'Use right before calling work done, fixed, finished, or passing, and before committing or opening a PR: "verify", "are we done", "check before commit". Audits scope and checks every completion claim against fresh post-edit output. Modifies no files.'
---

# verify

> Cut one open before you serve the plate.

Serves: **Steam** (nothing is done without fresh proof), **Wrap** (nothing leaks past the wrapper). Read only.

## Steps

1. **Audit the wrapper.** Run `git status` and `git diff --stat` (plus `git diff` where needed) against the agreed `Done when` or plan folds. Flag stray files, leftover debug probes, out-of-scope edits, or skipped requirements before running checks.
2. **State the full claim.** Write the complete readiness claim covering every `Done when` condition — never narrow the claim to a single easy test to score a pass.
3. **Run fresh checks after the last edit.** Execute the proving commands (tests, typecheck/lint, or build as applicable to the change). Output from before the last edit never counts.
4. **Read the real output.** Trust the runner's summary, not a truncated pipe's exit code. Confirm the intended tests actually executed (0 tests run is not a pass). Compare failures against any pre-existing baseline failures recorded earlier in the session: zero new regressions with unchanged, explicitly named baseline failures can grade `COOKED`; any new failure grades `BURNT`.
5. **Match proof to the claim.** An absence claim ("no callers left", "nothing else uses it") counts only when the search finished without error over the intended scope; capped or truncated results are a lower bound, not a total. Reading source proves what the code says, not what the running build does: when the claimed layer was never exercised, grade `HALF` and name the missing layer.

## Grade

| Grade | Meaning |
|---|---|
| COOKED | Wrapper is clean and fresh post-edit output proves every part of the claim (any pre-existing baseline failures are unchanged and named) |
| HALF | Only part of the claim or checks ran, or wrapper scope has unreviewed drift; state exactly what is missing |
| BURNT | A check failed or regressed, or a required behavior is broken; quote the failing output |
| RAW | Checks were not run after the last edit |

## Done when

The full completion claim has one honest grade backed by diff audit and output generated after the last edit.

## Never

Edit files to make a check pass, narrow the claim to dodge failing checks, round `HALF` up to `COOKED`, or dress `RAW` as "should work".

## Receipt

```
Result:   COOKED | HALF | BURNT | RAW: <full claim>
Evidence: git status/diff check + command(s) and relevant fresh output (noting any unchanged baseline failures)
Next:     COOKED: commit. BURNT: debug. HALF or RAW: run or finish what is missing, then verify again
```
