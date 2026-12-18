---
name: commit
description: 'Use when working-tree changes should become atomic local commits: "commit this". Never pushes.'
---

# commit

> One dumpling, one filling.

Serves: **Wrap** (touch only what was asked), **Serve** (end with a receipt).

## Steps

1. Read the whole change: `git status`, `git diff`.
2. Group by concern. Unrelated changes are separate commits; one concern across many files is one commit.
3. Secrets (.env, keys, tokens) never go in. Flag them.
4. Stage by path (`git add <path>`), never `git add -A`.
5. Confirm the relevant tests and lint pass. They fail: stop and report; do not commit.
6. Commit. A hook fails: fix the cause, restage, and make the commit again. Never amend to get past it.
7. Nothing to commit: say so in the receipt and stop.

## Message

```
Capitalized imperative subject, 50 chars target, 72 max, no period

Body wrapped at 72. What changed and why; the diff shows how.
```

The repository's own convention wins.

## Done when

`git status` shows no change left that belongs in these commits, and each commit holds one concern.

## Never

Push, amend, rebase, or skip hooks unless the user says so.

## Receipt

```
Result:   n commits
Evidence: git log --oneline -<n>
Next:     nothing, or push when the user asks
```
