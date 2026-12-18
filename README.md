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
clarify -> plan -> [grill-me] -> build -> tidy -> verify -> commit
                                                      ^
                                            debug ----+
[ ] = optional
```

| Skill | Motto | When |
|---|---|---|
| `guide` | One route to the table, not the whole cookbook. | You do not know where to start |
| `clarify` | Know the wrapper before you fill it. | The request is vague |
| `plan` | Fold it on paper before you fold it in code. | Multi-step work |
| `grill-me` | Squeeze the dumpling before steaming. | A plan you do not fully trust |
| `build` | One pleat at a time, each one pressed shut. | An approved plan |
| `debug` | Find the tear in the wrapper, not just the puddle. | A failure with no known cause |
| `tidy` | Less dough, same filling. | Code heavier than it needs to be |
| `verify` | Cut one open before you serve the plate. | Right before "done" |
| `commit` | One dumpling, one filling. | Changes ready to keep |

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
plugin. Copy `plugins/mandoo/skills/*` into the agent's skills directory.

## Invoke

| Agent | Form | Example |
|---|---|---|
| Claude Code, Devin | `/<plugin>:<skill>` | `/mandoo:guide` |
| Codex | `$<skill>` | `$guide` |
| Cursor, Antigravity | `/` then pick by name | `/guide` |
| Hermes Agent | `<plugin>:<skill>` | `mandoo:guide` |
| omp | `/skill:<skill>` | `/skill:guide` |

## Write a skill

Every skill uses the same layout:

```
---
name: <folder name>
description: 'Use when ... : "trigger", "phrases". What it never does.'
---
# <name>
> One-line motto.
Serves: **Rule** (gloss), ...
## <the work: Steps, Each fold, Order, ...>
## Done when
## Never
## Receipt   (Result / Evidence / Next)
```

1. Write `plugins/mandoo/skills/<skill>/SKILL.md`, and add the skill to the table under The course and to `guide`.
2. Run `node scripts/render.mjs`. It checks every skill's frontmatter and generates every agent manifest and `plugin.yaml`.
3. Run `node scripts/render.mjs --check` in CI or a pre-commit hook. It fails when a generated file is stale.

Generated files carry no hand edits: the `.<agent>-plugin/` manifests and `plugins/mandoo/plugin.yaml`.
Change `mandoo.json` and rerender instead.
