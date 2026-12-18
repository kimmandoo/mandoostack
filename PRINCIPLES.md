# The mandoo way

A good mandoo is sealed, honestly filled, neatly pleated, fully steamed, and served hot.
Every skill in this stack serves at least one of these five rules.

| Rule | Meaning | Breaks when |
|---|---|---|
| **Wrap** | Seal the scope. Touch only what was asked; nothing leaks past the wrapper. | Drive-by refactors, "while I'm here" edits, scope creep |
| **Fill** | Real filling only. Facts come from reading, claims from running. | Guessing about unread code, padding, invented commands |
| **Pleat** | Small folds. Each step is small and checked before the next. | Big-bang changes, unchecked chains of edits |
| **Steam** | Not served raw. Nothing is "done" until fresh output proves it. | "Should work", stale test runs, partial results called complete |
| **Serve** | Hand it over plainly. Every skill ends with a receipt. | Vague summaries, hidden failures, no next step |

## The receipt

Every skill ends its run with this block, and nothing replaces it. A question round in the middle of a run (in `clarify` or `grill-me`) is not the end and needs no receipt.

```
Result:   one line, what is now true
Evidence: the command and its output, or file:line
Next:     the next skill, or "nothing"
```

A failed or blocked run still gets a receipt. Its Result line says so.
