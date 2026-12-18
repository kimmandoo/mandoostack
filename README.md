<p align="center">
  <img src="plugins/mandoo/assets/logo.png" width="140" alt="mandoostack logo">
</p>

<h1 align="center">mandoostack</h1>

<p align="center"><em>Small, honest, fully cooked work.</em></p>

Agent skills that carry a request from the first question to a local commit. One tree of skills,
install-tested in Claude Code, Codex, omp, and Antigravity, with experimental manifests for more agents.

## The mandoo way

<!-- render:rules-short -->
| Rule | Meaning |
|---|---|
| **Wrap** | Seal the scope. Nothing leaks past the wrapper. |
| **Fill** | Real filling only. Facts from reading, claims from running. |
| **Pleat** | Small folds, each checked before the next. |
| **Steam** | Not served raw. Nothing is done until fresh output proves it. |
| **Serve** | Every skill ends with a receipt: Result, Evidence, Next. |
<!-- /render:rules-short -->

Full text, including how proof works without a test suite or outside git: [PRINCIPLES.md](PRINCIPLES.md).

## The course

<!-- render:course -->
```
clarify -> plan -> [grill-me] -> build -> [tidy] -> verify -> commit
                                                      ^
                                            debug ----+
[ ] = optional; handoff pauses or resumes at any step
```
<!-- /render:course -->

<!-- render:skills -->
| Skill | Motto | When |
|---|---|---|
| `guide` | One route to the table, not the whole cookbook. | You do not know where to start |
| `clarify` | Know the wrapper before you fill it. | The request is vague or its scope is unsettled |
| `plan` | Fold it on paper before you fold it in code. | A settled goal that takes several steps |
| `grill-me` | Squeeze the dumpling before steaming. | A plan you do not fully trust |
| `build` | One fold at a time, each one pressed shut. | An approved plan or a confirmed one-fold wrapper |
| `debug` | Find the tear in the wrapper, not just the puddle. | A failure with no known cause |
| `tidy` | Less dough, same filling. | Changes heavier than they need to be |
| `verify` | Cut one open before you serve the plate. | A "done" claim that still needs proof |
| `commit` | One dumpling, one filling. | Verified changes ready to keep |
| `handoff` | Freeze it labeled, so the next cook can steam it. | Work pausing, or resuming after a gap |
<!-- /render:skills -->

`verify` gives one of four grades: **COOKED**, **HALF**, **BURNT**, or **RAW**.

## Install

### Tested

| Agent | Install |
|---|---|
| Claude Code | `claude plugin marketplace add kimmandoo/mandoostack` then `claude plugin install mandoo@mandoostack` |
| Codex | `codex plugin marketplace add kimmandoo/mandoostack` then `codex plugin add mandoo@mandoostack` |
| omp | `omp plugin marketplace add kimmandoo/mandoostack` then `omp plugin install mandoo@mandoostack` |
| Antigravity | `git clone https://github.com/kimmandoo/mandoostack` then `agy plugin install mandoostack/plugins/mandoo` |

### Experimental

These manifests follow each agent's published format but have not been install-tested. Reports welcome.

| Agent | Install |
|---|---|
| Cursor | `cursor-agent plugin marketplace add github.com/kimmandoo/mandoostack`, then install `mandoo` in the plugin UI |
| Devin | `devin plugins install kimmandoo/mandoostack --yes` |
| Grok | `grok plugin marketplace add kimmandoo/mandoostack` then `grok plugin install kimmandoo/mandoostack#plugins/mandoo` |
| Hermes Agent | `hermes plugins install kimmandoo/mandoostack/plugins/mandoo --enable` |
| Kimi Code | `git clone https://github.com/kimmandoo/mandoostack`, then `/plugins marketplace <abs-path>/mandoostack/.kimi-plugin/marketplace.json` and `/plugins install <abs-path>/mandoostack/plugins/mandoo` |

### Without a plugin

Agents that read the [Agent Skills](https://agentskills.io) format can load the skills directly: copy
`plugins/mandoo/skills/*` into the agent's skills directory (such as `.agents/skills/`).

Agents without skill support can take the rules as plain instructions: append [PROMPT.md](PROMPT.md)
to the agent's instruction file (such as `CLAUDE.md`, `AGENTS.md`, or `GEMINI.md`).

## Uninstall

| Agent | Uninstall |
|---|---|
| Claude Code | `claude plugin uninstall mandoo@mandoostack` then `claude plugin marketplace remove mandoostack` |
| Codex | `codex plugin remove mandoo@mandoostack` then `codex plugin marketplace remove mandoostack` |
| omp | `omp plugin uninstall mandoo` then `omp plugin marketplace remove mandoostack` |
| Antigravity | `agy plugin uninstall mandoo` (or `/plugin uninstall mandoo`) |
| Cursor | Uninstall `mandoo` in the plugin UI, then `cursor-agent plugin marketplace remove mandoostack` |
| Devin | `devin plugins remove mandoostack` |
| Grok | `grok plugin uninstall mandoo` then `grok plugin marketplace remove mandoostack` |
| Hermes Agent | `hermes plugins uninstall mandoo` |
| Kimi Code | `/plugins remove mandoo` (or press `D` on `mandoo` in the `/plugins` Installed tab) |

For skills copied without a plugin, delete those skill folders from the agent's skills directory.

## Invoke

<!-- render:invoke -->
| Agent | Form | Example |
|---|---|---|
| Claude Code, Antigravity, Devin | `/<plugin>:<skill>` | `/mandoo:guide` |
| omp | `/skill:<skill>` | `/skill:guide` |
| Codex | `$<skill>` | `$guide` |
| Hermes Agent | `<plugin>:<skill>` | `mandoo:guide` |
| Cursor, standalone skills | `/<skill>` | `/guide` |
<!-- /render:invoke -->

In Antigravity, the plugin namespace keeps `/mandoo:plan` and `/mandoo:grill-me` apart from
Antigravity's built-in `/plan` and `/grill-me` commands.

## Examples

Examples use `/mandoo:<skill>`; swap in your agent's form from **Invoke**.

<!-- render:examples -->
| Skill | Example prompt | What it does |
|---|---|---|
| `guide` | `/mandoo:guide We need webhook retries, and two payment tests are already red.` | Checks `git status`, separates the failing tests from the feature work, and names the skill sequence to run. |
| `clarify` | `/mandoo:clarify Add rate limiting to the public API.` | Reads existing code first, asks up to 4 decision-changing questions, and locks a confirmed wrapper (`Goal`, `Targets`, `In / Out`, `Done when`, `Defaults`). |
| `plan` | `/mandoo:plan Rate-limit /v1/* per API key with a sliding window.` | Writes small folds backed by `file:line` facts and verified check commands, modifying no repo files. |
| `grill-me` | `/mandoo:grill-me Stress-test the rate-limit plan before we build.` | Verifies code premises, challenges fragile assumptions (up to 4 forks per round), and records verdicts in a ledger. |
| `build` | `/mandoo:build Implement the approved rate-limit plan.` | Records pre-existing baseline failures, executes one fold at a time with its check, and stops if reality breaks the plan. |
| `debug` | `/mandoo:debug Checkout intermittently returns 409 on retry.` | Reproduces and measures the failure, narrows 2–3 suspects with probes, fixes the root cause, and adds a regression test. |
| `tidy` | `/mandoo:tidy src/billing/retry.ts` | Simplifies the named target (or only the current `git diff` hunks), keeps *why* comments, and matches the recorded baseline. |
| `verify` | `/mandoo:verify Are the rate-limit changes ready to commit?` | Audits `git status`/`git diff` against the wrapper, runs fresh post-edit checks, and grades **COOKED**, **HALF**, **BURNT**, or **RAW**. |
| `commit` | `/mandoo:commit` | Matches `git log` style, guards secrets, stages explicit paths or hunks, checks each split commit, and writes atomic local commits. |
| `handoff` | `/mandoo:handoff We stop here; another agent continues tomorrow.` | Reads `git status`/`git diff --stat`, packs the wrapper, fold position, baseline failures, last proof, and open forks into one note, and names the resume step. |
<!-- /render:examples -->

`tidy` with no argument works on the current `git diff` hunks only.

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

## Write a skill

Every skill uses the same layout:

```
---
name: <folder name>
description: 'Use when ... : "trigger", "phrases". Don''t use for ... . What it never does.'
---
# <name>
> One-line motto.
## <the work: Steps, Each fold, Order, ...>
## Done when
## Never
## Receipt   (Result / Evidence / Next)
```

1. Write `plugins/mandoo/skills/<skill>/SKILL.md`. Frontmatter values are one line each; quote any value
   that contains `: ` or ` #`.
2. Add the skill to `skills` in `mandoo.json` (`when`, `example`, `does`) in course order.
3. Run `node scripts/render.mjs`. It validates every skill and rewrites the agent manifests,
   `plugin.yaml`, the Hermes entry point (`__init__.py`), `plugins/mandoo/README.md`, and every
   `<!-- render:... -->` block in `README.md`, `PRINCIPLES.md`, `PROMPT.md`, and the `guide` skill.
4. CI runs `node scripts/render.mjs --check` and `python3 scripts/check_hermes.py`.

Never edit generated files or the inside of render blocks by hand; change `mandoo.json` or the skill
and rerender. Release notes live in [CHANGELOG.md](CHANGELOG.md).
