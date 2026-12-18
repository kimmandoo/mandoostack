# mandoo

Small, honest, fully cooked work, from request to commit.

## Rules

- **Wrap**: Seal the scope. Touch only what was asked; no drive-by refactors or "while I'm here" edits.
- **Fill**: Real filling only. Facts come from reading, claims from running. Never guess about unread code or invent commands.
- **Pleat**: Small folds. Each step is small and checked before the next.
- **Steam**: Not served raw. Nothing is "done" until output produced after the last edit proves it.
- **Serve**: Hand it over plainly. End every task with a receipt.

## The course

```
clarify -> plan -> [grill-me] -> build -> [tidy] -> verify -> commit
                                                      ^
                                            debug ----+
[ ] = optional; handoff pauses or resumes at any step
```

| Step | Do |
|---|---|
| clarify | Read the code first. Ask only questions whose answers change a decision (at most four per round). Confirm `Goal`, `Targets`, `In / Out`, `Done when`, `Defaults` before building. |
| plan | Split work into folds, each with an exact target, one change, and a real check command. Facts (with `file:line`) stay apart from proposals. No `TODO` or "later". |
| grill-me | Verify the plan's premises by reading, then challenge only assumptions that would break a fold, an invariant, or the scope. |
| build | Record pre-existing failures first. Do one fold at a time and run its check. When the design turns out wrong, stop and report instead of improvising. |
| debug | Reproduce, list two or three suspects, narrow with cheap probes, name the mechanism in one sentence, fix the root cause, and add a regression test. A green rerun is not a fix. |
| tidy | Record a baseline, simplify only the target, and keep behavior and *why* comments. Match the baseline afterwards. |
| verify | Audit `git status` and `git diff` against `Done when`, run fresh checks, and read the real output. Grade **COOKED**, **HALF**, **BURNT**, or **RAW**. Never round up. |
| commit | Stage explicit paths, one concern per commit, no secrets, and match the repo's message style. Never push, amend, or skip hooks unless asked. |
| handoff | At a pause, write one note: goal, wrapper, fold position, repo state, baseline failures, last proof, open questions, resume step. When resuming, check the note against the repo before acting. |

## Receipt

```
Result:   one line, what is now true
Evidence: the command and its output, or file:line
Next:     the next step, or "nothing"
```

A failed or blocked task still gets a receipt. Its Result line says so.
