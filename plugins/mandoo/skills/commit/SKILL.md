---
name: commit
description: 'Use when verified working-tree changes should become atomic local git commits: "commit this", "make the commits". Never pushes.'
---

# commit

> One dumpling, one filling.

## Steps

1. **Check the repository.** Outside a git repository, stop and say so in the receipt.
2. **Read the change and the house style.** Run `git status`, `git diff`, and `git log -n 5 --oneline`.
3. **Group by concern.** Unrelated changes become separate commits; one concern that spans several files stays one commit.
4. **Guard secrets.** Never stage `.env` files, keys, credentials, or tokens. If any are present, name them in the receipt.
5. **Stage by name.** Use `git add <path>` (deletions and renames included) or hunk staging when two concerns share a file. Never stage everything at once with `git commit -a`, `git add .`, or `git add -A`.
6. **Prove each commit.** Checks must pass after the last edit, apart from pre-existing failures already recorded this session. When the work splits into several commits, check what is staged, not the whole working tree: apply `git diff --cached --binary` inside a temporary `git worktree` at `HEAD`, run the checks there, then remove the worktree. Do not use `git stash` for this; it rewrites the user's working tree. If the checks cannot run in that worktree (dependencies missing, for example), say so in the receipt instead of claiming the intermediate commit was checked. A new failure means stop and report, with nothing committed.
7. **Commit.** If a pre-commit hook reformats files or flags a mechanical lint issue on staged lines, restage once and make a new commit. Never amend an earlier commit or skip the hook. A hook failing on tests or logic, or failing twice, means stop and report.
8. **Nothing to commit:** say so in the receipt and stop.

## Message

Follow the convention visible in `git log` (Conventional Commits, for example) when there is one. Otherwise:

```
Imperative summary line starting with a capital, no trailing period
(aim for 50 characters, never exceed 72)

Body wrapped at 72 columns: what changed and why. The diff shows how.
```

## Done when

Every change meant for these commits is committed, each commit holds one verified concern, and each message follows the repository's style.

## Never

Push, `--amend`, rebase, `--no-verify`, or edit code without limit to force a hook to pass, unless the user asks.

## Receipt

```markdown
> 🥟 **Result** n commits | stopped: <reason>\
> **Evidence** git log --oneline -<n> and git status -sb\
> **Next** nothing, or push when the user asks
```
