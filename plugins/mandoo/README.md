# mandoo

*Small, honest, fully cooked work, from request to commit.*

## The mandoo way

| Rule | Meaning | Breaks when |
|---|---|---|
| **Wrap** | Seal the scope. Touch only what was asked; nothing leaks past the wrapper. | Drive-by refactors, "while I'm here" edits, scope creep |
| **Fill** | Real filling only. Facts come from reading, claims from running. | Guessing about unread code, padding, invented commands |
| **Pleat** | Small folds. Each step is small and checked before the next. | Big-bang changes, unchecked chains of edits |
| **Steam** | Not served raw. Nothing is "done" until fresh output proves it. | "Should work", stale test runs, partial results called complete |
| **Serve** | Hand it over plainly. Every skill ends with a receipt. | Vague summaries, hidden failures, no next step |

## The course

```
clarify -> plan -> [grill-me] -> build -> [tidy] -> verify -> commit
                                                      ^
                                            debug ----+
[ ] = optional; handoff pauses or resumes at any step
```

| Skill | Motto | When |
|---|---|---|
| `guide` | One route to the table, not the whole cookbook. | You do not know where to start |
| `clarify` | Know the wrapper before you fill it. | The request is vague |
| `plan` | Fold it on paper before you fold it in code. | Multi-step work |
| `grill-me` | Squeeze the dumpling before steaming. | A plan you do not fully trust |
| `build` | One pleat at a time, each one pressed shut. | An approved plan or confirmed one-fold wrapper |
| `debug` | Find the tear in the wrapper, not just the puddle. | A failure with no known cause |
| `tidy` | Less dough, same filling. | Code heavier than it needs to be |
| `verify` | Cut one open before you serve the plate. | Right before "done" |
| `commit` | One dumpling, one filling. | Verified changes ready to keep |
| `handoff` | Freeze it labeled, so the next cook can steam it. | Work pauses, or resumes after a gap |

## Invoke

| Agent | Form | Example |
|---|---|---|
| Claude Code, Antigravity, Devin | `/<plugin>:<skill>` | `/mandoo:guide` |
| Codex | `$<skill>` | `$guide` |
| Cursor (or standalone skills) | `/<skill>` | `/guide` |
| Hermes Agent | `<plugin>:<skill>` | `mandoo:guide` |
| omp | `/skill:<skill>` | `/skill:guide` |

## Examples

Examples below use `/mandoo:<skill>`; swap in your agent's form from **Invoke**.

| Skill | Example prompt | What it does |
|---|---|---|
| `guide` | `/mandoo:guide We need webhook retries, and two payment tests are already red.` | Checks `git status`, separates the failing tests from the feature work, and recommends one route. |
| `clarify` | `/mandoo:clarify Add rate limiting to the public API.` | Reads existing code first, asks up to 4 decision-changing questions, and locks a confirmed wrapper (`Goal`, `Targets`, `In / Out`, `Done when`, `Defaults`). |
| `plan` | `/mandoo:plan Rate-limit /v1/* per API key with a sliding window.` | Writes small folds backed by `file:line` facts and verified check commands, modifying no repo files. |
| `grill-me` | `/mandoo:grill-me Stress-test the rate-limit plan before we build.` | Verifies code premises, challenges fragile assumptions (up to 4 forks per round), and records verdicts in a ledger. |
| `build` | `/mandoo:build Implement the approved rate-limit plan.` | Records pre-existing baseline failures, executes one fold at a time with its check, and stops if reality breaks the plan. |
| `debug` | `/mandoo:debug Checkout intermittently returns 409 on retry.` | Reproduces and measures the failure, narrows 2–3 suspects with probes, fixes the root cause, and adds a regression test. |
| `tidy` | `/mandoo:tidy` *(or `/mandoo:tidy src/billing/retry.ts`)* | Simplifies only the current `git diff` hunks (or named target), keeps *why* comments, and matches the test baseline. |
| `verify` | `/mandoo:verify Are the rate-limit changes ready to commit?` | Audits `git status`/`git diff` against the wrapper, runs fresh post-edit checks, and grades **COOKED**, **HALF**, **BURNT**, or **RAW**. |
| `commit` | `/mandoo:commit` | Matches `git log` style, guards secrets, stages explicit paths or hunks, checks each split commit, and writes atomic local commits. |
| `handoff` | `/mandoo:handoff We stop here; another agent continues tomorrow.` | Reads `git status`/`git diff --stat`, packs the wrapper, fold position, baseline failures, last proof, and open forks into one note, and names the resume step. |

A full course from vague request to commit:

```text
/mandoo:clarify Add per-tenant webhook signing
/mandoo:plan
/mandoo:grill-me
/mandoo:build
/mandoo:tidy
/mandoo:verify
# Result:   COOKED: per-tenant HMAC signing matches wrapper; 14/14 webhook tests and typecheck pass
# Evidence: git status clean of strays; `npm test -- webhook && npm run typecheck` (0 errors)
# Next:     commit
/mandoo:commit
```

## The receipt

Every skill ends its run with this block (intermediate question rounds in `clarify` and `grill-me` wait until the run closes or pauses):

```
Result:   one line, what is now true
Evidence: the command and its output, or file:line
Next:     the next skill, or "nothing"
```
