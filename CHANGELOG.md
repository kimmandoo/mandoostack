# Changelog

## Unreleased

- New `review` skill: a hostile, evidence-only review of a diff, branch, PR, or named files. Attacks eight vectors, requires a `file:line`, trigger, and damage for every finding (TORN, SOGGY, LUMPY), and rules REJECT, REWORK, or PASS. Optional course step between `tidy` and `verify`.
- Receipts are now printed as a Markdown blockquote (`> 🥟 **Result** ...`) with hard line breaks instead of a plain three-line block. The template lives in one `receipt` render block.
- README.ko.md: Korean README. Its tables and examples render from new `ko` fields in `mandoo.json`; a missing translation fails the render.

## 0.3.0

- `build` starts only from an approved plan or a confirmed one-fold wrapper; other requests go back to `plan` or `clarify`.
- `verify` grades in a fixed order (BURNT, RAW, HALF, COOKED) and no longer claims the checks it runs write nothing.
- `commit` checks each split commit's staged tree in a temporary worktree instead of the working tree, and stops outside a git repository.
- `debug` sets a concrete bar for intermittent failures: about `3/p` clean runs for a measured failure rate `p`.
- `tidy` accepts a characterization baseline when the project has no automated checks.
- PRINCIPLES.md defines proof without a test suite and behavior outside a git repository.
- `guide` rewritten.
- Skills drop the `Serves:` line; `plan` calls its heaviest form "Full plan".
- `scripts/render.mjs` rewritten: one source (`mandoo.json` plus skill folders) now also generates the plugin README, the Hermes entry point, and the shared tables in README.md, PRINCIPLES.md, PROMPT.md, and `guide`. `--check` also reports leftover manifest files.
- CI loads the Hermes entry point with a stub context (`scripts/check_hermes.py`).
- README separates install-tested agents from experimental manifests.

## 0.2.1 and earlier

See the git history.
