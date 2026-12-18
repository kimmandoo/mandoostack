---
name: guide
description: 'Use when the user does not know which mandoo skill fits or in what order: "where do I start", "which skill", "what next", "guide me". Recommends one route and runs none of it.'
---

# guide

> One route to the table, not the whole cookbook.

Serves: **Fill** (facts from reading, claims from running), **Serve** (end with a receipt).

## The course

```
clarify -> plan -> [grill-me] -> build -> [tidy] -> verify -> commit
                                                      ^
                                            debug ----+
[ ] = optional; handoff pauses or resumes at any step
```

| You have | Start with |
|---|---|
| A vague request | `clarify` |
| A clear goal that takes several steps | `plan` |
| A plan you do not fully trust | `grill-me` |
| An approved plan or confirmed one-fold wrapper | `build` |
| A failure with no known cause | `debug` |
| Working changes heavier than they need to be | `tidy` |
| A "done" claim or changes awaiting proof | `verify` |
| Verified changes ready to keep | `commit` |
| Work pausing, or resuming after a gap | `handoff` |

## Steps

1. Inspect state first: check `git status` (and active plan or failure context in chat) so the route starts from what actually exists.
2. Restate the situation in one sentence.
3. Give one route using the harness's invocation form (`/mandoo:<skill>` in Claude Code, Antigravity, Devin; `$<skill>` in Codex; `/<skill>` in Cursor or standalone skills; `mandoo:<skill>` in Hermes; `/skill:<skill>` in omp), with one clause on why each step comes next.
4. If two routes fit equally, ask the one question that separates them ("Is there an approved plan?").
5. Name what must exist first and what proves the route finished.

## Done when

The user has one route grounded in current state, its prerequisites, and its finish check.

## Never

Run any step or mutate files. Start only when the user says so.

## Receipt

```
Result:   route <skill> -> <skill> -> ...
Evidence: git status and situation as restated
Next:     <first skill>
```
