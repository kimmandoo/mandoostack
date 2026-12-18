---
name: clarify
description: 'Use when a request is vague or its scope, target, or acceptance criteria are unsettled: "clarify", "what do you need from me". Don''t use to stress-test an existing plan (use grill-me). Changes no code.'
---

# clarify

> Know the wrapper before you fill it.

Serves: **Wrap** (touch only what was asked), **Fill** (facts from reading, claims from running).

## Steps

1. Read first. Locate candidate files and existing behavior; never ask what the code or docs already answer. If the code already does what was asked, show the evidence and stop instead of inventing work.
2. Filter ambiguity. Keep only questions whose answer changes a decision; settle minor details as stated defaults.
3. Ask what remains, at most four per round through the harness's question tool (or plain chat when there is none), each with concrete options and a `(Recommended)` choice first. Emit no receipt on intermediate question rounds.
4. Write the wrapper (with concrete target paths from reading) and get explicit confirmation:

```
Goal:        one sentence
Targets:     files or modules in play (file:line when known)
In / Out:    what is inside the wrapper, what is not
Done when:   checkable conditions
Defaults:    what you assumed
```

## Done when

No remaining question would change a decision, and the user explicitly confirmed the wrapper (or the request was shown to be already met).

## Never

Edit code, treat silence as confirmation, or print a receipt mid-interview before the run closes or pauses.

## Receipt

```
Result:   wrapper confirmed | already met | paused with open: <questions>
Evidence: target files read and the user's confirmation (or file:line showing it is already met)
Next:     plan, or build when Targets + Done when define one checkable change; nothing when already met
```
