---
name: plan
description: 'Use when multi-step work needs an implementation plan: "plan this", "how should we build it". Don''t use for vague goals without settled scope (use clarify) or executing approved steps (use build). Writes the plan only; changes no repo files.'
---

# plan

> Fold it on paper before you fold it in code.

Serves: **Pleat** (small steps, each checked), **Fill** (facts from reading, claims from running).

## Weigh it

- **One fold**: doable and checkable in one pass. One paragraph naming `file:line`, the change, and the exact check.
- **Few folds**: at most one decision, low risk. A numbered list of folds, each with its exact check.
- **Full pleat**: anything else. The form below. When unsure, go heavier.

## Full pleat

```
## Goal / Done when
## Facts       verified from code or read-only probes, with file:line
## Decisions   options, choice, reason
## Folds       each = exact target + one change + the verified check command/output
## Risks       failure mode and how to undo
```

## Rules

- Facts and proposals live in different sections. No claims about unread code.
- Every fold names a real check: an actual command, test filter, or observable output verified to exist (read-only probes such as `--help`, test listing, or dry checks are encouraged; never invent commands or write "run the tests").
- Replace cleanly: when many internal callers exist, migrate them across small checkable folds if needed, leaving zero shims or dead paths by the final fold. Public interfaces with outside callers change only by explicit decision.
- When amending a plan after `grill-me` or user feedback, rewrite the affected sections cleanly instead of tacking on addenda.
- No `TODO` or "later". Anything blocked is marked `BLOCKED` with its reason.

## Done when

The plan is presented and the user approves it (or asks for `grill-me` / revisions).

## Never

Edit repository files, mutate state, or commit.

## Receipt

```
Result:   plan approved | awaiting approval
Evidence: the plan (inline or plan artifact) and verified check commands
Next:     grill-me if trust is low, otherwise build
```
