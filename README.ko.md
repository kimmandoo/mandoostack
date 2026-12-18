<p align="center">
  <img src="plugins/mandoo/assets/logo.png" width="140" alt="mandoostack 로고">
</p>

<h1 align="center">mandoostack</h1>

<p align="center"><em>작고, 정직하고, 끝까지 잘 익힌 작업. 첫 질문부터 로컬 커밋까지.</em></p>

<p align="center">
  <a href="#코스">코스</a> ·
  <a href="#설치">설치</a> ·
  <a href="#사용법">사용법</a> ·
  <a href="#만두의-원칙">원칙</a> ·
  <a href="CHANGELOG.md">변경 기록</a> ·
  <a href="README.md">English</a>
</p>

코딩 작업을 단계별로 끌고 가는 에이전트 스킬 11개입니다. 범위를 명확히 하고, 검증 가능한 작은 fold로 계획하고,
가정을 털어 보고, 구현하고, 디버깅하고, 다듬고, diff를 공격하고, 증거로 채점하고, 원자적 로컬 커밋을 만듭니다.

**Claude Code**, **Codex**, **omp**, **Antigravity**에서 설치 테스트를 마쳤고,
Cursor, Devin, Grok, Hermes Agent, Kimi Code용 실험 매니페스트도 있습니다.

> 이 문서는 [README.md](README.md)의 번역입니다. 스킬 본문(SKILL.md)은 영어로 작성되어 있지만, 에이전트에게는 한국어로 요청해도 됩니다.

## 코스

<!-- render:course -->
```
clarify -> plan -> [grill-me] -> build -> [tidy] -> [review] -> verify -> commit
                                                                  ^
                                                        debug ----+
[ ] = optional; handoff pauses or resumes at any step
```
<!-- /render:course -->

<!-- render:skills-ko -->
| 스킬 | 언제 | 모토 |
|---|---|---|
| `guide` | 어디서 시작할지 모를 때 | *요리책 전체가 아니라, 식탁까지 가는 길 하나.* |
| `clarify` | 요청이 모호하거나 범위가 정해지지 않았을 때 | *소를 넣기 전에 피부터 알자.* |
| `plan` | 여러 단계가 필요한, 범위가 정해진 목표 | *코드로 빚기 전에 종이 위에서 먼저 빚는다.* |
| `grill-me` | 완전히 믿기 어려운 계획 | *찌기 전에 꾹 눌러 본다.* |
| `build` | 승인된 계획, 또는 확정된 단일 fold wrapper | *한 번에 한 주름씩, 하나하나 꼭 눌러 붙인다.* |
| `debug` | 원인을 모르는 실패 | *국물 웅덩이 말고, 피가 찢어진 곳을 찾는다.* |
| `tidy` | 필요 이상으로 무거운 변경 | *피는 줄이고, 소는 그대로.* |
| `review` | 믿기 전에 공격해 봐야 할 변경 | *손님 말고 비평가처럼 깨문다.* |
| `verify` | 아직 증명이 필요한 "완료" 주장 | *내놓기 전에 하나 갈라 본다.* |
| `commit` | 검증을 마치고 남길 변경 | *만두 하나에 소 하나.* |
| `handoff` | 작업을 멈추거나, 공백 후 다시 시작할 때 | *라벨 붙여 얼려 두면, 다음 요리사가 바로 찐다.* |
<!-- /render:skills-ko -->

## 설치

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

### 플러그인 없이 쓰기

- **Agent Skills** ([agentskills.io](https://agentskills.io)): `plugins/mandoo/skills/*`를 에이전트의 스킬 디렉터리(예: `.agents/skills/`)에 복사합니다.
- **일반 지침** (스킬을 지원하지 않는 에이전트): [PROMPT.md](PROMPT.md)를 `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` 끝에 붙여 넣습니다.

<details>
<summary><strong>실험 단계 에이전트</strong> (Cursor, Devin, Grok, Hermes Agent, Kimi Code)</summary>

<br>

각 에이전트가 공개한 형식을 따랐지만 아직 설치 테스트는 하지 않았습니다. 사용 후기를 환영합니다.

- **Cursor**: `cursor-agent plugin marketplace add github.com/kimmandoo/mandoostack` 후 플러그인 UI에서 `mandoo` 설치
- **Devin**: `devin plugins install kimmandoo/mandoostack --yes`
- **Grok**: `grok plugin marketplace add kimmandoo/mandoostack` 후 `grok plugin install kimmandoo/mandoostack#plugins/mandoo`
- **Hermes Agent**: `hermes plugins install kimmandoo/mandoostack/plugins/mandoo --enable`
- **Kimi Code**: `git clone https://github.com/kimmandoo/mandoostack` 후 `/plugins marketplace <절대경로>/mandoostack/.kimi-plugin/marketplace.json`, `/plugins install <절대경로>/mandoostack/plugins/mandoo` 실행

</details>

<details>
<summary><strong>제거</strong></summary>

<br>

- **Claude Code**: `claude plugin uninstall mandoo@mandoostack` 후 `claude plugin marketplace remove mandoostack`
- **Codex**: `codex plugin remove mandoo@mandoostack` 후 `codex plugin marketplace remove mandoostack`
- **omp**: `omp plugin uninstall mandoo` 후 `omp plugin marketplace remove mandoostack`
- **Antigravity**: `agy plugin uninstall mandoo` (또는 `/plugin uninstall mandoo`)
- **Cursor**: 플러그인 UI에서 `mandoo` 제거 후 `cursor-agent plugin marketplace remove mandoostack`
- **Devin**: `devin plugins remove mandoostack`
- **Grok**: `grok plugin uninstall mandoo` 후 `grok plugin marketplace remove mandoostack`
- **Hermes Agent**: `hermes plugins uninstall mandoo`
- **Kimi Code**: `/plugins remove mandoo` (또는 `/plugins`의 Installed 탭에서 `mandoo`에 `D`)
- **플러그인 없이 쓴 경우**: 에이전트 스킬 디렉터리에 복사한 스킬 폴더를 지웁니다.

</details>

## 사용법

### 호출 방법

<!-- render:invoke -->
| Agent | Form | Example |
|---|---|---|
| Claude Code, Antigravity, Devin | `/<plugin>:<skill>` | `/mandoo:guide` |
| omp | `/skill:<skill>` | `/skill:guide` |
| Codex | `$<skill>` | `$guide` |
| Hermes Agent | `<plugin>:<skill>` | `mandoo:guide` |
| Cursor, standalone skills | `/<skill>` | `/guide` |
<!-- /render:invoke -->

Antigravity에서는 플러그인 네임스페이스 덕분에 `/mandoo:plan`, `/mandoo:grill-me`가 내장 `/plan`, `/grill-me`와 구분됩니다.

### 처음부터 끝까지

아래 예시는 `/mandoo:<skill>` 형식입니다. 쓰는 에이전트에 맞게 **호출 방법**의 형식으로 바꾸세요.

```text
/mandoo:clarify 테넌트별 웹훅 서명 추가해줘
/mandoo:plan
/mandoo:grill-me
/mandoo:build
/mandoo:tidy
/mandoo:review
/mandoo:verify
/mandoo:commit
```

`commit` 전에 `verify`가 내놓는 영수증:

> 🥟 **Result** COOKED: per-tenant HMAC signing matches wrapper; 14/14 webhook tests and typecheck pass\
> **Evidence** git status clean of strays; `npm test -- webhook && npm run typecheck` (0 errors)\
> **Next** commit

### 스킬별 예시

<!-- render:examples-ko -->
- **`guide`**: `/mandoo:guide 웹훅 재시도를 넣어야 하는데 결제 테스트 두 개가 이미 빨간불이야.`
  - `git status`를 확인하고, 실패 중인 테스트와 기능 작업을 분리해, 실행할 스킬 순서를 정해 줍니다.
- **`clarify`**: `/mandoo:clarify 공개 API에 rate limiting 추가해줘.`
  - 기존 코드를 먼저 읽고, 결정을 바꾸는 질문만 최대 4개 던진 뒤, 확정된 wrapper(`Goal`, `Targets`, `In / Out`, `Done when`, `Defaults`)를 고정합니다.
- **`plan`**: `/mandoo:plan API 키별로 /v1/* 에 슬라이딩 윈도우 rate limit 적용.`
  - `file:line` 근거와 검증된 체크 명령이 붙은 작은 fold들로 계획을 쓰며, 레포 파일은 건드리지 않습니다.
- **`grill-me`**: `/mandoo:grill-me 빌드 전에 rate-limit 계획 좀 털어줘.`
  - 코드상의 전제를 검증하고, 깨지기 쉬운 가정을 라운드당 최대 4개 분기로 따져 묻고, 판정을 원장(ledger)에 기록합니다.
- **`build`**: `/mandoo:build 승인된 rate-limit 계획 구현해줘.`
  - 기존 실패를 베이스라인으로 기록하고, fold를 하나씩 체크와 함께 실행하며, 현실이 계획과 어긋나면 멈춥니다.
- **`debug`**: `/mandoo:debug 결제 재시도 때 가끔 409가 떠.`
  - 실패를 재현하고 측정한 뒤, 용의자 2~3개를 프로브로 좁히고, 근본 원인을 고쳐 회귀 테스트를 추가합니다.
- **`tidy`**: `/mandoo:tidy src/billing/retry.ts`
  - 지정한 대상(또는 현재 `git diff` 헝크만)을 단순화하고, *왜* 주석은 남기며, 기록한 베이스라인과 결과를 맞춥니다.
- **`review`**: `/mandoo:review verify 전에 rate-limit diff 박살내 봐.`
  - 변경된 헝크를 호출부·테스트와 함께 모두 읽고, 8가지 공격 벡터로 두드린 뒤, 발견마다 트리거로 증명해 **REJECT**, **REWORK**, **PASS**로 판정합니다.
- **`verify`**: `/mandoo:verify rate-limit 변경, 커밋해도 돼?`
  - `git status`/`git diff`를 wrapper와 대조하고, 마지막 수정 이후의 새 체크를 돌려 **COOKED**, **HALF**, **BURNT**, **RAW**로 등급을 매깁니다.
- **`commit`**: `/mandoo:commit`
  - `git log` 스타일을 따르고, 시크릿을 막고, 경로나 헝크를 명시적으로 스테이징하고, 분할 커밋마다 따로 확인해 원자적 로컬 커밋을 만듭니다.
- **`handoff`**: `/mandoo:handoff 여기까지 하고, 내일은 다른 에이전트가 이어서 할 거야.`
  - `git status`/`git diff --stat`을 읽고 wrapper, fold 위치, 베이스라인 실패, 마지막 증거, 열린 분기를 노트 하나에 담아 재개 지점을 정합니다.
<!-- /render:examples-ko -->

경로 없이 `tidy`를 부르면 현재 `git diff`의 헝크만 다듬습니다.

## 만두의 원칙

<!-- render:rules-short-ko -->
| 규칙 | 뜻 |
|---|---|
| **Wrap** | 범위를 봉한다. 피 밖으로 새는 것은 없다. |
| **Fill** | 진짜 소만 넣는다. 사실은 읽어서, 주장은 실행해서. |
| **Pleat** | 작은 주름. 한 단계씩 확인하고 다음으로. |
| **Steam** | 날것으로 내지 않는다. 새 출력이 증명하기 전엔 끝이 아니다. |
| **Serve** | 모든 스킬은 영수증으로 끝난다: Result, Evidence, Next. |
<!-- /render:rules-short-ko -->

테스트 스위트가 없을 때나 git 밖에서 증명하는 방법까지 포함한 전체 규칙: [PRINCIPLES.md](PRINCIPLES.md)

### 검증 등급, 리뷰 판정, 영수증

`verify`는 위에서부터 차례로 확인해 처음 맞는 등급에서 멈추고, 절대 반올림하지 않습니다.

- **BURNT**: 체크가 실패했거나 필요한 동작이 깨졌음
- **RAW**: 마지막 수정 이후 실행한 체크가 없음
- **HALF**: 체크를 일부만 돌렸거나, 검증하지 않은 층이 있거나, 범위가 샜음
- **COOKED**: 범위가 깨끗하고, 수정 이후의 새 출력이 모든 주장을 증명함

`review`는 변경이 깨져 있다고 가정하고 공격합니다. 발견마다 `file:line`, 구체적인 트리거, 그로 인한 피해가 있어야 하고, 트리거를 못 대는 의심은 버립니다.

- **REJECT**: TORN(잘못된 결과, 데이터 손실, 보안 구멍, 크래시, 계약 파손)이 하나라도 있음
- **REWORK**: TORN은 없고 SOGGY(덜 흔하지만 그럴듯한 조건에서 실패, 테스트가 회귀를 못 잡음)가 있음
- **PASS**: 모든 공격 벡터를 확인했고 LUMPY보다 심각한 것이 남지 않음

모든 스킬은 세 줄짜리 영수증으로 끝나며, 마크다운으로 출력합니다.

<!-- render:receipt -->
```markdown
> 🥟 **Result** one line, what is now true\
> **Evidence** the command and its output, or file:line\
> **Next** the next skill, or "nothing"
```
<!-- /render:receipt -->

## 기여하기

`mandoo.json`과 `plugins/mandoo/skills/<skill>/SKILL.md`가 유일한 원천입니다. 생성된 매니페스트나 `<!-- render:... -->` 블록 내부는 손으로 고치지 말고, 원천을 고친 뒤 `node scripts/render.mjs`를 다시 실행하세요. 이 문서의 표와 예시도 `mandoo.json`의 `ko` 필드에서 생성됩니다. 릴리스 노트는 [CHANGELOG.md](CHANGELOG.md)에 있습니다.

<details>
<summary><strong>스킬 추가·수정하기</strong></summary>

<br>

모든 스킬은 같은 구조를 따릅니다.

```markdown
---
name: <폴더 이름>
description: 'Use when ... : "trigger", "phrases". Don''t use for ... . What it never does.'
---
# <name>
> 한 줄 모토
## <작업 본문: Steps, Each fold, Order, ...>
## Done when
## Never
## Receipt   (Result / Evidence / Next)
```

1. `plugins/mandoo/skills/<skill>/SKILL.md`를 작성합니다. frontmatter 값은 한 줄씩 쓰고, `: `나 ` #`가 들어간 값은 따옴표로 감쌉니다.
2. `mandoo.json`의 `skills`에 코스 순서대로 추가합니다(`when`, `example`, `does`, 그리고 `when`, `motto`, `example`, `does`를 담은 `ko`).
3. `node scripts/render.mjs`를 실행해 스킬을 검증하고 매니페스트, `plugin.yaml`, `__init__.py`, `plugins/mandoo/README.md`, 각 문서의 `<!-- render:... -->` 블록을 갱신합니다.
4. CI는 `node scripts/render.mjs --check`와 `python3 scripts/check_hermes.py`를 실행합니다.

</details>
