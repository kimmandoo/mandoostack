---
name: build
description: 'Use when carrying an approved plan or a confirmed one-fold wrapper to completion: "build the plan", "implement the approved plan". Don''t use without one of those (use plan or clarify first), or for tidying/committing.'
---

# build

> One fold at a time, each one pressed shut.

## Start only with

An approved plan from `plan`, or a wrapper from `clarify` that the user confirmed and whose `Targets` and `Done when` describe a single checkable change. Anything else, including a detailed request that never went through either skill, goes back to `plan` (or `clarify` when the scope is still open).

Before the first fold, run the plan's existing checks and record the exact names of tests or commands that already fail. Report them verbatim so `verify` and `commit` can tell them apart from regressions. Do not blame them on this change and do not quietly fix them. When the project has no automated checks, record the command each fold will use to observe its result (see **Proof without a test suite** in PRINCIPLES.md).

If a fold's change is already in the code, mark it done with its check output instead of rewriting it.

## Each fold

1. Make the fold's change and nothing outside the plan.
2. Run the exact check the fold names.
3. If it fails, fix the cause and rerun. The same failure twice: stop and report.
4. Small mechanical mismatches (an import path, a local symbol name) may be corrected inside the fold. A wrong design choice, interface, scope boundary, or check is a reason to halt and report; do not improvise a workaround.

## Done when

Every fold is complete, and one final run of all fold checks after the last edit passes, apart from the recorded pre-existing failures.

## Never

Commit, push, or open a pull request, and never widen the work past the plan, unless the user asks for it.

## Receipt

```markdown
> 🥟 **Result** n/n folds done | stopped at fold k: <reason>\
> **Evidence** each fold's check and output; recorded pre-existing failures (or "none")\
> **Next** tidy if the diff left dead code, duplicated logic, or single-use wrappers; review for a hostile pass on risky changes; otherwise verify
```
