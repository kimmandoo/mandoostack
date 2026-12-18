---
name: grill-me
description: 'Use when an existing plan, design, or requirements set should be stress-tested before building: "grill me", "poke holes", "stress-test this", "what am I missing". Don''t use when no direction exists yet (use clarify). Evidence-backed questioning in chat; modifies nothing.'
---

# grill-me

> Squeeze the dumpling before steaming. Find the leaks now.

Serves: **Fill** (facts from reading, claims from running), **Wrap** (touch only what was asked).

`clarify` settles what to build. `grill-me` assumes a plan or direction exists and tries to break it.

## Steps

1. **Pick the target.** Name what is under examination and read it. Too big for one sitting: split it and grill the highest-risk part first.
2. **Check facts first.** Verify every claim about files, APIs, callers, and config by reading. Refute false premises directly with `file:line` and drop questions built on them. Never ask what the code answers.
3. **Filter for real leaks.** Open a fork only when a wrong assumption would invalidate a fold, break an invariant, or breach the wrapper. Drop nitpicks that do not alter the plan.
4. **Keep a ledger.** Each fork gets an id, any prerequisite id, and a state (`open`, `answered`, `dropped`). Keep verified facts, your recommendation, and the user's verbatim words in separate slots.
5. **Squeeze each fork.** State the assumption, give one concrete failure scenario (labeled hypothetical when it is), name what breaks, and put a recommended verdict first.
6. **Ask at most four ready forks per round.** Order settled-prerequisite forks by blast radius and ask up to four through the harness's question tool (or plain chat when there is none). Hold extra ready forks as `open` in the ledger for the next round — never spill extra text questions outside the widget in the same turn, and emit no receipt mid-interview.
7. **Fold in answers.** Settle only what was answered. Skipping keeps a fork `open`; only an explicit drop with its reason closes it.

## Ledger

```
G1 [answered] Retry on timeout?    rec: retry once     user: "no retries, fail fast"
G2 [open]     Cache invalidation   rec: 60 s TTL       needs: G1
G3 [dropped]  Multi-region         reason: single region for v1
F1 [fact]     JWT, 15 min expiry   src/auth/token.ts:42
```

## Done when

Every fork is `answered` or `dropped` and no required fact is missing (or the user explicitly pauses the session). Close on state, never on question count.

## Never

Write files or code, pad the ledger with low-impact nitpicks, spill more than four questions in one turn, count a recommendation as user approval, or print a receipt before the session closes.

## Receipt

```
Result:   n answered, n dropped, 0 open | paused: blocked on <ids>
Evidence: the final ledger
Next:     plan (to amend decisions) or build (if plan held as-is)
```
