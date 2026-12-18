---
name: commit
description: 'Use when verified working-tree changes should become atomic local git commits: "commit this", "make the commits". Never pushes.'
---

# commit

> One dumpling, one filling.

Serves: **Wrap** (touch only what was asked), **Steam** (nothing is done without fresh proof), **Serve** (end with a receipt).

## Steps

1. Read the change and repo convention: `git status`, `git diff`, and `git log -n 5 --oneline`.
2. Group by concern. Unrelated changes become separate commits; one concern spanning multiple files stays one commit.
3. Guard secrets. Never stage `.env`, keys, credentials, or tokens; flag them in the receipt if present.
4. Stage explicitly (`git add <path>`, including explicit deletions/renames, or hunk staging when two concerns share a file) — never blind `git add -A` or `git add .`.
5. Confirm checks pass after the last edit (allowing only pre-existing baseline failures already recorded and unchanged in this session). When splitting work into multiple commits, verify each staged commit's tree builds/passes before creating it so no intermediate commit is broken. If a new failure appears, stop and report; do not commit.
6. Create the commit. If a pre-commit hook auto-formats or flags a mechanical lint issue on staged lines, apply/restage once and make a fresh commit (never `--amend` an earlier commit or bypass hooks). If a hook fails on tests/logic or fails twice, stop and report.
7. Nothing to commit: state that in the receipt and stop.

## Message

Match the repository's own convention from `git log` (such as Conventional Commits) when present; otherwise use:

```
Capitalized imperative subject, 50 chars target, 72 max, no period

Body wrapped at 72. What changed and why; the diff shows how.
```

## Done when

`git status` shows no remaining changes intended for these commits, every commit holds one verified concern, and commit messages match the repository's style.

## Never

Push, `--amend`, rebase, `--no-verify`, or make unbounded code edits to force a failing hook green unless the user explicitly asks.

## Receipt

```
Result:   n commits | stopped: <reason>
Evidence: git log --oneline -<n> and git status -sb
Next:     nothing, or push when the user asks
```
