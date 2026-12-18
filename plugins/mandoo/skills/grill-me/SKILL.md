---
name: grill-me
description: 'Use when a plan, requirements set, design, or assumptions should be challenged before committing: "grill me", "poke holes", "stress-test this", "what am I missing". Evidence-backed questioning in chat; writes and implements nothing.'
---

# grill-me

> Squeeze the dumpling before steaming. Find the leaks now.

Serves: **Fill** (facts from reading, claims from running), **Wrap** (touch only what was asked).

`clarify` finds out what the user wants. `grill-me` assumes a direction exists and tries to break it.

## Steps

1. **Pick the target.** Name what is under examination and read it. Too big for one sitting: split it and grill the first part.
2. **Check facts first.** Verify claims about files, APIs, callers, and config by reading. Correct false premises with file:line and drop questions built on them. Never ask what the code answers.
3. **Keep a ledger.** Each fork gets an id, its prerequisites, and a state: `open`, `answered`, or `dropped`. Facts, your recommendations, and the user's words (verbatim) stay in separate slots.
4. **Squeeze each fork.** Name the assumption, give a concrete failure scenario (marked hypothetical when it is), name what it threatens, and recommend a verdict ("Keep it, but limit it to signed-in users").
5. **Ask the ready forks together.** Every open fork whose prerequisites are settled, in one round: at most four through the harness's question tool (plain chat when there is none), the rest in the same message. No child before its parent.
6. **Fold in answers.** Settle only what was answered. "Skip" keeps a fork open; only an explicit drop, with its reason, closes it.

## Ledger

```
G1 [answered] Retry on timeout?    rec: retry once     user: "no retries, fail fast"
G2 [open]     Cache invalidation   rec: 60 s TTL       needs: G1
G3 [dropped]  Multi-region         reason: single region for v1
F1 [fact]     JWT, 15 min expiry   src/auth/token.ts:42
```

## Done when

Every fork is answered or dropped and no required fact is missing. Close on state, never on question count.

## Never

Write files or code, give severity scores instead of verdicts, or count a recommendation as the user's approval.

## Receipt

```
Result:   n answered, n dropped, n open | blocked on <ids>
Evidence: the final ledger
Next:     plan (to amend) or build
```
