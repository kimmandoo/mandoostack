---
name: handoff
description: 'Use when a session ends with work unfinished, someone else will continue it, or work restarts after a break: "hand off", "wrap up for now", "where were we", "catch me up". Don''t use to judge readiness (use verify) or to pick a route from scratch (use guide). Writes the note in chat; changes no repo files.'
---

# handoff

> Freeze it labeled, so the next cook can steam it.

## Modes

- **Pack**: work is pausing. Write the note.
- **Unpack**: work is resuming. Check a note (pasted or earlier in chat) against the repo before acting on it.

## Pack

1. Read current state: `git status -sb`, `git diff --stat`, and `git log -n 5 --oneline`. Outside a git repository, list the files changed in this session with their paths instead.
2. Gather from the session: the confirmed wrapper, the approved plan and fold position, recorded baseline failures, the last check run, open `grill-me` forks, and decisions with the user's verbatim words.
3. Write the note:

```
Goal:        one sentence, from the wrapper
Wrapper:     confirmed wrapper verbatim | none confirmed
Plan:        folds done k/n; next fold: <target + check> | no plan
State:       branch, uncommitted files, last commit
Baseline:    pre-existing failures as recorded | none recorded
Last proof:  last check command and result; edits after it: yes | no
Open:        unanswered questions, open forks, blockers | none
Resume:      next skill and its first action
```

4. Fill every field with a value, `none`, or `unknown`. Mark values from step 1 as checked now; everything else is carried from the session.

## Unpack

1. Rerun the step 1 commands from **Pack** and check the results against the note's `State`. Report any drift before anything else.
2. Treat `Last proof` as stale: any "done" claim needs a fresh `verify`.
3. Name the `Resume` skill. Ask only if drift changes the route.

## Done when

Pack: every field holds a value, `none`, or `unknown`, and a reader without the chat history can run the `Resume` step. Unpack: drift between note and repo is reported and the next skill is named.

## Never

Write the note into a repo file unless the user asks (then name the path), commit, stash, invent values for unknown fields, or carry an old grade forward as current proof.

## Receipt

```markdown
> 🥟 **Result** packed | unpacked: in sync | unpacked: drift <what changed>\
> **Evidence** git status -sb and git diff --stat output, plus the note\
> **Next** the Resume skill
```
