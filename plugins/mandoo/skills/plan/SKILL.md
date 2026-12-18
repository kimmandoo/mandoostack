---
name: plan
description: 'Use when multi-step work needs an implementation plan: "plan this", "how should we build it". Writes the plan only; changes no code.'
---

# plan

> Fold it on paper before you fold it in code.

Serves: **Pleat** (small steps, each checked), **Fill** (facts from reading, claims from running).

## Weigh it

- **One fold**: doable and checkable in one pass. One paragraph.
- **Few folds**: at most one decision, no risk. A short list.
- **Full pleat**: anything else. The form below. When unsure, go heavier.

## Full pleat

```
## Goal / Done when
## Facts       read from the code, with file:line
## Decisions   options, choice, reason
## Folds       each = one change + the exact check that proves it
## Risks       and how to undo
```

## Rules

- Facts and proposals live in different sections. No claims about unread code.
- Every fold names a real check: an actual command, test name, or observable result. Never "run the tests".
- Replace cleanly: move every caller inside the repository in the same change and leave no shims. A public interface with outside callers changes only by an explicit decision.
- No TODO or "later". What cannot be done is marked blocked, with the reason.

## Done when

The user approved the plan.

## Never

Edit code, run tests, or commit.

## Receipt

```
Result:   plan approved | awaiting approval
Evidence: the plan (inline or path)
Next:     grill-me if trust is low, otherwise build
```
