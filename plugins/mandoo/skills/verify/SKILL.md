---
name: verify
description: 'Use right before calling work done, fixed, finished, or passing, and before committing or opening a PR: "verify", "are we done", "check before commit". Audits scope and checks every completion claim against fresh post-edit output. Edits nothing itself; only the checks it runs may write build output.'
---

# verify

> Cut one open before you serve the plate.

Edits no files itself. Build or test output written by the checks it runs is listed in the receipt.

## Steps

1. **Audit the wrapper.** Compare `git status` and `git diff --stat` (and `git diff` where needed) with the agreed `Done when` or plan folds. Outside a git repository, audit the list of files changed in this session instead. Flag stray files, leftover debug probes, out-of-scope edits, and skipped requirements before running anything.
2. **Write down the whole claim.** The readiness claim covers every `Done when` condition. Never shrink it to the one test that is easy to pass.
3. **Run checks now.** Run the proving commands (tests, type check, lint, or build, whichever fit the change). Only output produced after the last edit counts. With no automated checks, use the observable run described in **Proof without a test suite** in PRINCIPLES.md.
4. **Read the actual output.** Trust the runner's own summary, not the exit code of a truncated pipe. Confirm the intended tests ran; zero tests run is not a pass. Compare failures with the pre-existing failures recorded earlier in the session.
5. **Match the proof to the claim.** An absence claim ("no callers left") counts only when the search completed over the intended scope; a capped or truncated result is a lower bound. Reading source shows what the code says, not what the running build does: when the layer the claim is about was never exercised, the grade is `HALF` and the missing layer is named.

## Grade

Check the grades top to bottom; the first one that applies is the grade.

| Grade | Applies when |
|---|---|
| BURNT | A check failed or regressed, or required behavior is broken. Quote the failing output. |
| RAW | No check ran after the last edit. |
| HALF | Some checks ran but not all, nothing executable exists for part of the claim, or the wrapper shows unreviewed drift. Name exactly what is missing. |
| COOKED | The wrapper is clean and fresh output proves every part of the claim. Any pre-existing failures are unchanged and named. |

## Done when

The full claim has one grade, backed by the wrapper audit and by output produced after the last edit.

## Never

Edit files to make a check pass, narrow the claim to avoid a failing check, round `HALF` up to `COOKED`, or present `RAW` as "should work".

## Receipt

```markdown
> 🥟 **Result** COOKED | HALF | BURNT | RAW: <full claim>\
> **Evidence** wrapper audit, command(s) run, and the relevant fresh output (with any unchanged pre-existing failures)\
> **Next** COOKED: commit. BURNT: debug. HALF or RAW: run or finish what is missing, then verify again
```
