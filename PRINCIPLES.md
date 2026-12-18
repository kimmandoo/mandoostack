# The mandoo way

A good mandoo is sealed, honestly filled, neatly pleated, fully steamed, and served hot.
Every skill in this stack serves at least one of these five rules.

<!-- render:rules -->
| Rule | Meaning | Breaks when |
|---|---|---|
| **Wrap** | Seal the scope. Touch only what was asked; nothing leaks past the wrapper. | Drive-by refactors, "while I'm here" edits, scope creep |
| **Fill** | Real filling only. Facts come from reading, claims from running. | Guessing about unread code, padding, invented commands |
| **Pleat** | Small folds. Each step is small and checked before the next. | Big-bang changes, unchecked chains of edits |
| **Steam** | Not served raw. Nothing is "done" until output produced after the last edit proves it. | "Should work", stale test runs, partial results called complete |
| **Serve** | Hand it over plainly. Every skill ends with a receipt. | Vague summaries, hidden failures, no next step |
<!-- /render:rules -->

A *fold* is one small step of work; **Pleat** is the rule that work moves one fold at a time.

## The receipt

Every skill ends its run with this block, and nothing replaces it. A question round in the middle of a run (in `clarify` or `grill-me`) is not the end and needs no receipt.

<!-- render:receipt -->
```markdown
> 🥟 **Result** one line, what is now true\
> **Evidence** the command and its output, or file:line\
> **Next** the next skill, or "nothing"
```
<!-- /render:receipt -->

Print it as Markdown, not inside a code block, and keep the `\` at the end of the first two lines so they stay on separate lines. Commands and paths inside it go in `inline code`.

A failed or blocked run still gets a receipt. Its Result line says so.

## Proof without a test suite

**Steam** still applies when a project has no automated tests. The proof is the narrowest thing that can be run and observed: a build, a type check, a script that exercises the changed path, or the program's output for a known input. Name that command and its output in the receipt.

When nothing about a change can be executed (prose-only edits, for example), say so. `verify` grades such a claim `HALF` at best and names the missing layer.

## Outside a git repository

Skills that read `git status` or `git diff` use the list of files changed in the session, with their paths, instead. `commit` stops and reports that the directory is not a repository.
