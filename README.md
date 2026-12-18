<p align="center">
  <img src="plugins/mandoo/assets/logo.png" width="140" alt="mandoostack logo">
</p>

<h1 align="center">mandoostack</h1>

<p align="center"><em>Small, honest, fully cooked work, from first question to local commit.</em></p>

<p align="center">
  <a href="#the-course">The course</a> ·
  <a href="#install">Install</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#the-mandoo-way">Principles</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="README.ko.md">한국어</a>
</p>

Eleven agent skills that take a coding task step by step: clarify scope, plan small verifiable folds,
stress-test assumptions, build, debug, tidy, attack the diff, grade proof, and write atomic local commits.

Install-tested in **Claude Code**, **Codex**, **omp**, and **Antigravity**, with experimental manifests
for Cursor, Devin, Grok, Hermes Agent, and Kimi Code.

## The course

<!-- render:course -->
```
clarify -> plan -> [grill-me] -> build -> [tidy] -> [review] -> verify -> commit
                                                                  ^
                                                        debug ----+
[ ] = optional; handoff pauses or resumes at any step
```
<!-- /render:course -->

<!-- render:skills -->
| Skill | When to use | Motto |
|---|---|---|
| `guide` | You do not know where to start | *One route to the table, not the whole cookbook.* |
| `clarify` | The request is vague or its scope is unsettled | *Know the wrapper before you fill it.* |
| `plan` | A settled goal that takes several steps | *Fold it on paper before you fold it in code.* |
| `grill-me` | A plan you do not fully trust | *Squeeze the dumpling before steaming.* |
| `build` | An approved plan or a confirmed one-fold wrapper | *One fold at a time, each one pressed shut.* |
| `debug` | A failure with no known cause | *Find the tear in the wrapper, not just the puddle.* |
| `tidy` | Changes heavier than they need to be | *Less dough, same filling.* |
| `review` | A change that should be attacked before it is trusted | *Bite like a critic, not a guest.* |
| `verify` | A "done" claim that still needs proof | *Cut one open before you serve the plate.* |
| `commit` | Verified changes ready to keep | *One dumpling, one filling.* |
| `handoff` | Work pausing, or resuming after a gap | *Freeze it labeled, so the next cook can steam it.* |
<!-- /render:skills -->

## Install

**Claude Code**

```sh
claude plugin marketplace add kimmandoo/mandoostack
claude plugin install mandoo@mandoostack
```

**Codex**

```sh
codex plugin marketplace add kimmandoo/mandoostack
codex plugin add mandoo@mandoostack
```

**omp**

```sh
omp plugin marketplace add kimmandoo/mandoostack
omp plugin install mandoo@mandoostack
```

**Antigravity**

```sh
git clone https://github.com/kimmandoo/mandoostack
agy plugin install mandoostack/plugins/mandoo
```

### Without a plugin

- **Agent Skills** ([agentskills.io](https://agentskills.io)): copy `plugins/mandoo/skills/*` into the agent's skills directory (such as `.agents/skills/`).
- **Plain instructions** (agents without skill support): append [PROMPT.md](PROMPT.md) to `CLAUDE.md`, `AGENTS.md`, or `GEMINI.md`.

<details>
<summary><strong>Experimental agents</strong> (Cursor, Devin, Grok, Hermes Agent, Kimi Code)</summary>

<br>

These manifests follow each agent's published format but have not been install-tested yet. Reports welcome.

- **Cursor**: `cursor-agent plugin marketplace add github.com/kimmandoo/mandoostack`, then install `mandoo` in the plugin UI.
- **Devin**: `devin plugins install kimmandoo/mandoostack --yes`
- **Grok**: `grok plugin marketplace add kimmandoo/mandoostack` then `grok plugin install kimmandoo/mandoostack#plugins/mandoo`
- **Hermes Agent**: `hermes plugins install kimmandoo/mandoostack/plugins/mandoo --enable`
- **Kimi Code**: `git clone https://github.com/kimmandoo/mandoostack`, then run `/plugins marketplace <abs-path>/mandoostack/.kimi-plugin/marketplace.json` and `/plugins install <abs-path>/mandoostack/plugins/mandoo`.

</details>

<details>
<summary><strong>Uninstall</strong></summary>

<br>

- **Claude Code**: `claude plugin uninstall mandoo@mandoostack` then `claude plugin marketplace remove mandoostack`
- **Codex**: `codex plugin remove mandoo@mandoostack` then `codex plugin marketplace remove mandoostack`
- **omp**: `omp plugin uninstall mandoo` then `omp plugin marketplace remove mandoostack`
- **Antigravity**: `agy plugin uninstall mandoo` (or `/plugin uninstall mandoo`)
- **Cursor**: uninstall `mandoo` in the plugin UI, then `cursor-agent plugin marketplace remove mandoostack`
- **Devin**: `devin plugins remove mandoostack`
- **Grok**: `grok plugin uninstall mandoo` then `grok plugin marketplace remove mandoostack`
- **Hermes Agent**: `hermes plugins uninstall mandoo`
- **Kimi Code**: `/plugins remove mandoo` (or press `D` on `mandoo` in the `/plugins` Installed tab)
- **Without a plugin**: delete the copied skill folders from the agent's skills directory.

</details>

## Usage

### Invoke

<!-- render:invoke -->
| Agent | Form | Example |
|---|---|---|
| Claude Code, Antigravity, Devin | `/<plugin>:<skill>` | `/mandoo:guide` |
| omp | `/skill:<skill>` | `/skill:guide` |
| Codex | `$<skill>` | `$guide` |
| Hermes Agent | `<plugin>:<skill>` | `mandoo:guide` |
| Cursor, standalone skills | `/<skill>` | `/guide` |
<!-- /render:invoke -->

In Antigravity, the plugin namespace keeps `/mandoo:plan` and `/mandoo:grill-me` separate from built-in `/plan` and `/grill-me` commands.

### End-to-end walkthrough

Examples below use `/mandoo:<skill>`; swap in your agent's form from **Invoke**.

```text
/mandoo:clarify Add per-tenant webhook signing
/mandoo:plan
/mandoo:grill-me
/mandoo:build
/mandoo:tidy
/mandoo:review
/mandoo:verify
/mandoo:commit
```

`verify` serves its receipt before `commit`:

> 🥟 **Result** COOKED: per-tenant HMAC signing matches wrapper; 14/14 webhook tests and typecheck pass\
> **Evidence** git status clean of strays; `npm test -- webhook && npm run typecheck` (0 errors)\
> **Next** commit

### Skill-by-skill prompts

<!-- render:examples -->
- **`guide`**: `/mandoo:guide We need webhook retries, and two payment tests are already red.`
  - Checks `git status`, separates the failing tests from the feature work, and names the skill sequence to run.
- **`clarify`**: `/mandoo:clarify Add rate limiting to the public API.`
  - Reads existing code first, asks up to 4 decision-changing questions, and locks a confirmed wrapper (`Goal`, `Targets`, `In / Out`, `Done when`, `Defaults`).
- **`plan`**: `/mandoo:plan Rate-limit /v1/* per API key with a sliding window.`
  - Writes small folds backed by `file:line` facts and verified check commands, modifying no repo files.
- **`grill-me`**: `/mandoo:grill-me Stress-test the rate-limit plan before we build.`
  - Verifies code premises, challenges fragile assumptions (up to 4 forks per round), and records verdicts in a ledger.
- **`build`**: `/mandoo:build Implement the approved rate-limit plan.`
  - Records pre-existing baseline failures, executes one fold at a time with its check, and stops if reality breaks the plan.
- **`debug`**: `/mandoo:debug Checkout intermittently returns 409 on retry.`
  - Reproduces and measures the failure, narrows 2–3 suspects with probes, fixes the root cause, and adds a regression test.
- **`tidy`**: `/mandoo:tidy src/billing/retry.ts`
  - Simplifies the named target (or only the current `git diff` hunks), keeps *why* comments, and matches the recorded baseline.
- **`review`**: `/mandoo:review Tear apart the rate-limit diff before we verify.`
  - Reads every changed hunk with its callers and tests, attacks it across eight vectors, proves each finding with a trigger, and rules **REJECT**, **REWORK**, or **PASS**.
- **`verify`**: `/mandoo:verify Are the rate-limit changes ready to commit?`
  - Audits `git status`/`git diff` against the wrapper, runs fresh post-edit checks, and grades **COOKED**, **HALF**, **BURNT**, or **RAW**.
- **`commit`**: `/mandoo:commit`
  - Matches `git log` style, guards secrets, stages explicit paths or hunks, checks each split commit, and writes atomic local commits.
- **`handoff`**: `/mandoo:handoff We stop here; another agent continues tomorrow.`
  - Reads `git status`/`git diff --stat`, packs the wrapper, fold position, baseline failures, last proof, and open forks into one note, and names the resume step.
<!-- /render:examples -->

`tidy` with no path simplifies only the current `git diff` hunks.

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

Full rules, including how proof works without a test suite or outside git: [PRINCIPLES.md](PRINCIPLES.md).

### Verification grades and receipts

`verify` checks grades top to bottom and stops at the first match — never rounding up:

- **BURNT** — a check failed or required behavior broke
- **RAW** — no check ran after the last edit
- **HALF** — only part of the checks ran, a layer went unexercised, or scope drifted
- **COOKED** — scope is clean and fresh post-edit output proves every claim

`review` rules **REJECT** (any TORN finding), **REWORK** (SOGGY only), or **PASS**. Every finding needs a `file:line`, a concrete trigger, and the damage it causes; a suspicion with no trigger is dropped.

Every skill ends its run with a three-line receipt, printed as Markdown:

<!-- render:receipt -->
```markdown
> 🥟 **Result** one line, what is now true\
> **Evidence** the command and its output, or file:line\
> **Next** the next skill, or "nothing"
```
<!-- /render:receipt -->

## Contributing

`mandoo.json` and `plugins/mandoo/skills/<skill>/SKILL.md` are the single source of truth. Never edit generated manifests or the inside of `<!-- render:... -->` blocks by hand; edit the source and rerun `node scripts/render.mjs`. Release notes live in [CHANGELOG.md](CHANGELOG.md).

<details>
<summary><strong>Adding or editing a skill</strong></summary>

<br>

Every skill uses the same layout:

```markdown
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

1. Write `plugins/mandoo/skills/<skill>/SKILL.md`. Keep frontmatter values on one line each; quote any value containing `: ` or ` #`.
2. Add the skill to `skills` in `mandoo.json` (`when`, `example`, `does`, plus `ko` with `when`, `motto`, `example`, `does` for README.ko.md) in course order.
3. Run `node scripts/render.mjs` to validate skills and update all manifests, `plugin.yaml`, `__init__.py`, `plugins/mandoo/README.md`, and `<!-- render:... -->` blocks (including those in README.ko.md).
4. CI checks `node scripts/render.mjs --check` and `python3 scripts/check_hermes.py`.

</details>
