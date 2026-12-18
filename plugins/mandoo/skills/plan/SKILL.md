---
name: plan
description: 'Use when work spans several steps and should be laid out before any code changes: "plan this", "how should we build it". Don''t use for vague goals without settled scope (use clarify) or executing approved steps (use build). Writes the plan only; changes no repo files.'
---

# plan

> Fold it on paper before you fold it in code.

## Weigh it

- **One fold**: doable and checkable in one pass. One paragraph naming `file:line`, the change, and the exact check.
- **Few folds**: at most one decision, low risk. A numbered list of folds, each with its exact check.
- **Full plan**: anything else. Use the form below. When unsure, pick the heavier form.

## Full plan

```
## Goal / Done when
## Facts       verified from code or read-only probes, with file:line
## Decisions   options, choice, reason
## Folds       each = exact target + one change + the verified check command/output
## Risks       failure mode and how to undo
```

## Rules

- Facts and proposals live in separate sections. No claims about code you have not read.
- Every fold names a real check: a command, test filter, or observable output confirmed to exist (read-only probes such as `--help`, listing tests, or dry runs are encouraged). Never invent a command or write "run the tests". Without a test suite, the check is an observable run as described in **Proof without a test suite** in PRINCIPLES.md.
- Replace cleanly: when many internal callers exist, move them over in small checkable folds, and leave no shims or dead paths after the final fold. Public interfaces with outside callers change only by an explicit decision.
- When amending after `grill-me` or user feedback, rewrite the affected sections; do not append addenda.
- No `TODO` or "later". Anything blocked is marked `BLOCKED` with its reason.

## Done when

The plan is presented and the user approves it (or asks for `grill-me` or revisions).

## Never

Edit repository files, mutate state, or commit.

## Receipt

```markdown
> 🥟 **Result** plan approved | awaiting approval\
> **Evidence** the plan (inline or plan artifact) and verified check commands\
> **Next** grill-me if trust is low, otherwise build
```
