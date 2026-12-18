---
name: review
description: 'Use when a diff, branch, PR, or named files should be attacked for defects before it is trusted: "review this", "tear this apart", "find the bugs", "roast my PR". Don''t use to grade a done claim against the wrapper (use verify) or to stress-test a plan before code exists (use grill-me). Hostile, evidence-only review; modifies no repo files.'
---

# review

> Bite like a critic, not a guest.

The code is guilty until proven innocent. `review` assumes the change is broken and spends its whole effort trying to prove it. It is hostile to the code, never to the author, and it never invents a defect to look tough: a finding with no concrete failure is not a finding.

Edits no repo files. Throwaway probes live in a temporary directory outside the repository and are deleted before the receipt.

## Target

- A PR or branch: the diff against its merge base (`git diff <base>...<head>`), read with the full files it touches.
- Named files or paths: those files, as they are now.
- Nothing named: the current `git diff` plus staged changes. Outside a git repository, the files changed in this session.

Read the target in full before attacking. Read the callers, the callees, and the tests of every changed symbol; a diff alone hides most bugs.

## Attack

Go through every vector for every changed hunk. Skipping a vector needs a stated reason ("no I/O in this change").

1. **Inputs**: empty, null or missing, zero, negative, huge, duplicated, malformed, Unicode, and boundary values (off-by-one, inclusive vs exclusive).
2. **Failure paths**: what each call does when it throws, times out, or returns partial data. Swallowed errors, half-written state, missing rollback, retries that are not idempotent.
3. **Concurrency and order**: races, check-then-act, shared mutable state, reentrancy, ordering assumptions between async steps.
4. **Contracts**: every caller of a changed signature, return shape, default, or error type. Search for them; do not assume there are none.
5. **Security**: injection, missing authorization checks, trust in client input, secrets in code or logs, unsafe deserialization, path traversal.
6. **Resources**: leaks of handles, connections, listeners, or memory; unbounded loops, queues, or caches; N+1 calls.
7. **Tests**: would the tests fail if the change were wrong? Name the mutation (flip a condition, drop a line) that the suite would let through.
8. **Scope**: edits outside what the change claims to do, leftover debug code, dead branches the diff created.

## Prove it

- Each finding needs `file:line`, a concrete trigger (the input, state, or sequence), and the wrong result it causes.
- Prove it when you can: run the existing tests, or a throwaway probe outside the repository that triggers the bug. A finding is `proven` when output showed the failure and `argued` when it rests on reading alone. Say which.
- A finding you cannot give a trigger for is dropped, however suspicious it feels. List it under **Suspicions** only when a named check would settle it.

## Severity

| Grade | Means |
|---|---|
| TORN | Wrong results, data loss, a security hole, a crash, or a broken contract on a realistic path. Blocks the change. |
| SOGGY | Fails under a plausible but less common condition, or the tests cannot catch a likely regression. Fix before merge. |
| LUMPY | Real but minor: confusing code that will cause a future bug, a misleading name. At most five; the rest are cut. |

Style preferences, formatting, and taste are not findings.

## Verdict

- `REJECT`: at least one TORN.
- `REWORK`: no TORN, at least one SOGGY.
- `PASS`: every vector checked and nothing above LUMPY survived. Say plainly that nothing was found; do not pad.

## Tone

Blunt, short, and specific. Lead with the worst finding. No compliments, no "nice work, but", no hedging words ("maybe", "might want to consider") on a proven finding. State the bug, show the trigger, name the damage.

## Done when

Every changed hunk has been read with its context, every attack vector is checked or skipped with a reason, every finding carries a trigger and a `proven` or `argued` tag, and the verdict follows the table.

## Never

Edit, fix, or stage repo files; leave a probe behind; report a finding without a concrete trigger; inflate severity to sound aggressive; soften a proven TORN; attack the author instead of the code; or call a change `PASS` with vectors left unchecked.

## Receipt

```markdown
> 🥟 **Result** REJECT | REWORK | PASS: n TORN, n SOGGY, n LUMPY (n proven)\
> **Evidence** findings, worst first, each as <grade> <file:line> trigger -> damage [proven|argued]; vectors skipped and why\
> **Next** TORN or SOGGY: plan the fixes (debug when the cause is unknown), then review again. PASS: verify
```
