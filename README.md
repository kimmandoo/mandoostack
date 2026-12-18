<p align="center">
  <img src="plugins/mandoo/assets/logo.png" width="140" alt="mandoostack logo">
</p>

<h1 align="center">mandoostack</h1>

<p align="center"><em>Small, honest, fully cooked work.</em></p>

Agent skills that take a request all the way to a commit. One tree of skills, with manifests for
Claude Code, Codex, Cursor, Grok, Kimi Code, Hermes Agent, Antigravity, omp, and Devin.

## The mandoo way

| Rule | Meaning |
|---|---|
| **Wrap** | Seal the scope. Nothing leaks past the wrapper. |
| **Fill** | Real filling only. Facts from reading, claims from running. |
| **Pleat** | Small folds, each checked before the next. |
| **Steam** | Not served raw. Nothing is done until fresh output proves it. |
| **Serve** | Every skill ends with a receipt: Result, Evidence, Next. |

Full text: [PRINCIPLES.md](PRINCIPLES.md).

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

`verify` gives one of four grades: **COOKED**, **HALF**, **BURNT**, or **RAW**.

## Install

Installs were tested in Claude Code, Codex, Antigravity, and omp. The other manifests follow each
agent's format but have not been install-tested.

| Agent | Install |
|---|---|
| Claude Code | `claude plugin marketplace add kimmandoo/mandoostack` then `claude plugin install mandoo@mandoostack` |
| Codex | `codex plugin marketplace add kimmandoo/mandoostack` then `codex plugin add mandoo@mandoostack` |
| Cursor | `cursor-agent plugin marketplace add github.com/kimmandoo/mandoostack`, then install `mandoo` in the plugin UI |
| Grok | `grok plugin marketplace add kimmandoo/mandoostack` then `grok plugin install kimmandoo/mandoostack#plugins/mandoo` |
| Kimi Code | `git clone https://github.com/kimmandoo/mandoostack`, then `/plugins marketplace <abs-path>/mandoostack/.kimi-plugin/marketplace.json` and `/plugins install <abs-path>/mandoostack/plugins/mandoo` |
| Hermes Agent | `hermes plugins install kimmandoo/mandoostack/plugins/mandoo --enable` |
| Antigravity | `git clone https://github.com/kimmandoo/mandoostack` then `agy plugin install mandoostack/plugins/mandoo` |
| omp | `omp plugin marketplace add kimmandoo/mandoostack` then `omp plugin install mandoo@mandoostack` |
| Devin | `devin plugins install kimmandoo/mandoostack --yes` |

Agents that read the [Agent Skills](https://agentskills.io) format can also load the skills without a
plugin. Copy `plugins/mandoo/skills/*` into the agent's skills directory (such as `.agents/skills/`).

Agents without skill support can take the rules as plain instructions: append [PROMPT.md](PROMPT.md)
to the agent's instruction file (such as `CLAUDE.md`, `AGENTS.md`, or `GEMINI.md`).

## Uninstall

| Agent | Uninstall |
|---|---|
| Claude Code | `claude plugin uninstall mandoo@mandoostack` then `claude plugin marketplace remove mandoostack` |
| Codex | `codex plugin remove mandoo@mandoostack` then `codex plugin marketplace remove mandoostack` |
| Cursor | Uninstall `mandoo` in the plugin UI, then `cursor-agent plugin marketplace remove mandoostack` |
| Grok | `grok plugin uninstall mandoo` then `grok plugin marketplace remove mandoostack` |
| Kimi Code | `/plugins remove mandoo` (or press `D` on `mandoo` in the `/plugins` Installed tab) |
| Hermes Agent | `hermes plugins uninstall mandoo` |
| Antigravity | `agy plugin uninstall mandoo` (or `/plugin uninstall mandoo`) |
| omp | `omp plugin uninstall mandoo` then `omp plugin marketplace remove mandoostack` |
| Devin | `devin plugins remove mandoostack` |

For standalone skills copied without a plugin, remove those skill folders (`guide`, `clarify`, `plan`,
`grill-me`, `build`, `debug`, `tidy`, `verify`, `commit`, `handoff`) from the agent's skills directory.

## Invoke

| Agent | Form | Example |
|---|---|---|
| Claude Code, Antigravity, Devin | `/<plugin>:<skill>` | `/mandoo:guide` |
| Codex | `$<skill>` | `$guide` |
| Cursor (or standalone skills) | `/<skill>` | `/guide` |
| Hermes Agent | `<plugin>:<skill>` | `mandoo:guide` |
| omp | `/skill:<skill>` | `/skill:guide` |

In Antigravity, installing as a plugin namespaces skills as `/mandoo:<skill>`, keeping `/mandoo:plan`
and `/mandoo:grill-me` distinct from Antigravity's built-in `/plan` and `/grill-me` commands.

## Examples

Examples below use `/mandoo:<skill>`; swap in your agent's form from **Invoke** (`$<skill>`, `/<skill>`,
`mandoo:<skill>`, or `/skill:<skill>`).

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

## Write a skill

Every skill uses the same layout:

```
---
name: <folder name>
description: 'Use when ... : "trigger", "phrases". Don''t use for ... . What it never does.'
---
# <name>
> One-line motto.
Serves: **Rule** (gloss), ...
## <the work: Steps, Each fold, Order, ...>
## Done when
## Never
## Receipt   (Result / Evidence / Next)
```

1. Write `plugins/mandoo/skills/<skill>/SKILL.md`, and add the skill to the tables under **The course** and **Examples** (in both `README.md` and `plugins/mandoo/README.md`) and to `guide`.
2. Run `node scripts/render.mjs`. It checks every skill's frontmatter, verifies plugin assets and `plugins/mandoo/README.md`, and generates every agent manifest and `plugin.yaml`.
3. Run `node scripts/render.mjs --check` (and `agy plugin validate --strict plugins/mandoo` when `agy` is installed) in CI or a pre-commit hook.

Generated files carry no hand edits: the `.<agent>-plugin/` manifests and `plugins/mandoo/plugin.yaml`.
Change `mandoo.json` and rerender instead.
