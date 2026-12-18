---
name: guide
description: 'Use when the user is unsure which mandoo skill to use or in what order: "where do I start", "which skill", "what next", "guide me". Looks at the current state and names a skill sequence; executes none of it.'
---

# guide

> One route to the table, not the whole cookbook.

## The course

<!-- render:course -->
```
clarify -> plan -> [grill-me] -> build -> [tidy] -> [review] -> verify -> commit
                                                                  ^
                                                        debug ----+
[ ] = optional; handoff pauses or resumes at any step
```
<!-- /render:course -->

## Where to enter

<!-- render:situations -->
| Situation | Start with |
|---|---|
| The request is vague or its scope is unsettled | `clarify` |
| A settled goal that takes several steps | `plan` |
| A plan you do not fully trust | `grill-me` |
| An approved plan or a confirmed one-fold wrapper | `build` |
| A failure with no known cause | `debug` |
| Changes heavier than they need to be | `tidy` |
| A change that should be attacked before it is trusted | `review` |
| A "done" claim that still needs proof | `verify` |
| Verified changes ready to keep | `commit` |
| Work pausing, or resuming after a gap | `handoff` |
<!-- /render:situations -->

## Steps

1. **Look before routing.** Read `git status` (outside a git repository, list the files changed in this session instead) and any wrapper, plan, or failing output already in the conversation.
2. **Pick the entry.** Choose the first row of **Where to enter** that matches what you found, and cite the fact that matched it.
3. **Lay out the sequence.** Follow the course from that entry. Give every step as a ready-to-run command in the user's agent, with a short reason it comes after the previous one. Command forms:

<!-- render:invoke-list -->
- Claude Code, Antigravity, Devin: `/<plugin>:<skill>`
- omp: `/skill:<skill>`
- Codex: `$<skill>`
- Hermes Agent: `<plugin>:<skill>`
- Cursor, standalone skills: `/<skill>`
<!-- /render:invoke-list -->

4. **Break ties with a question.** When two entries fit equally, ask the user the single question that decides between them (for example, "Has a plan already been approved?") instead of presenting both sequences.
5. **Bound it.** Name the prerequisite for starting (an approved plan, a failing command) and the evidence that closes the sequence (tests passing, commits made).

## Done when

The user has one skill sequence tied to the state observed in step 1, with its entry condition and its finishing evidence.

## Never

Invoke any skill in the sequence or change files. The user starts the first step.

## Receipt

```markdown
> 🥟 **Result** route <skill> -> <skill> -> ...\
> **Evidence** what step 1 observed, in one line\
> **Next** <first skill>
```
