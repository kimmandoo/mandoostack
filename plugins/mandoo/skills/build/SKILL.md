---
name: build
description: 'Use when an approved plan, or a request whose every item names a location and the expected change, should be carried to completion: "go", "approved", "do it". Without a plan, use plan first.'
---

# build

> One pleat at a time, each one pressed shut.

Serves: **Pleat** (small steps, each checked), **Wrap** (touch only what was asked), **Steam** (nothing is done without fresh proof).

## Start only with

An approved plan, or a request where every item names a location and the change. Otherwise stop and point to `plan`.

Before the first fold, run the plan's checks that already exist and record what already fails. A pre-existing failure is reported as such, never blamed on this change and never silently fixed.

## Each fold

1. Make the change. Nothing outside the plan.
2. Run the check the plan names.
3. Failed: fix the cause, check again. Same failure twice: stop and report.
4. The plan turns out wrong: stop and say so. Do not improvise around it.

## Done when

Every fold is made, and one final run of all fold checks after the last edit passes, apart from the recorded pre-existing failures.

## Never

Commit, push, or open a PR unless the user says so.

## Receipt

```
Result:   n/n folds done | stopped at fold k: <reason>
Evidence: each fold's check and output; pre-existing failures
Next:     tidy
```
