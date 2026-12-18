---
name: build
description: 'Use when carrying an approved plan, a confirmed one-fold wrapper, or an explicit file-and-change specification to completion: "build the plan", "implement the approved plan". Don''t use without an approved plan or named target locations (use plan first), or for tidying/committing.'
---

# build

> One pleat at a time, each one pressed shut.

Serves: **Pleat** (small steps, each checked), **Wrap** (touch only what was asked), **Steam** (nothing is done without fresh proof).

## Start only with

An approved plan, a confirmed one-fold wrapper from `clarify` (naming `Targets` and `Done when`), or a request where every item names its target location and expected change. Otherwise stop and point to `plan`.

Before the first fold, run the plan's existing checks and record exact pre-existing failing test or command names. Pre-existing failures are reported verbatim so `verify` and `commit` can distinguish them from regressions — never blamed on this change and never silently fixed.

A fold whose change already exists in the code is marked done with its check output, not rewritten.

## Each fold

1. Make the fold's change. Nothing outside the plan.
2. Run the exact check the fold names.
3. Failed: fix the cause and rerun. Same failure twice: stop and report.
4. Reality friction: minor mechanical details (such as an exact import path or local symbol name) may be adjusted within the fold's contract. If a design choice, interface, scope boundary, or check contract turns out wrong, stop and report instead of improvising around it.

## Done when

Every fold is complete, and one final run of all fold checks after the last edit passes apart from the recorded pre-existing baseline failures.

## Never

Commit, push, open a PR, or expand scope beyond the plan unless the user explicitly asks.

## Receipt

```
Result:   n/n folds done | stopped at fold k: <reason>
Evidence: each fold's check and output; recorded pre-existing failures (or "none")
Next:     tidy if code grew heavy, otherwise verify
```
