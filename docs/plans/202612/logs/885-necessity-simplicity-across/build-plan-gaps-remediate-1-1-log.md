Verdict: FAIL
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 2 adopted forms — `.bkit/core/engine/audits/templates/templates-content.test.ts` case `filing starters preserve all consumed headings and reference fields` now also parses `.github/ISSUE_TEMPLATE/bkit-idea.yml`, `bkit-change.yml` and `bkit-bug.yml` and asserts their input labels and required labels equal the shipped feature, task and bug forms. No existing expectation changed; the adopted forms matched the shipped ones in every heading, so nothing to report. Evidence: `pnpm bkit:test:file .bkit/core/engine/audits/templates/templates-content.test.ts` passed, 139 of 139 tests (load 3.7).
DONE — Gap 2a: TASK 5 fresh built-CLI consumer — `pnpm build` ran (`tsc && chmod +x dist/cli.js`), `dist/cli.js` rebuilt at 08:14, and `git status` shows no tracked `dist/` change. Scratch project `tmp/consumer885` (git init, minimal package.json) then ran `node dist/cli.js install --claude --codex --antigravity --cursor --opencode=openrouter --tracker=none`, exit 0 ("Wrote .bkit/advisories.md (16 items)"). A first try with `--opencode=anthropic` was refused ("unsupported provider"), and no files were written. Results in the scratch install, per host (`.claude/agents`, `.cursor/agents`, `.opencode/agents`, `.agents/plugins/bkit/agents`, `.codex/agents/*.toml`):
  - `bkit-build-challenge-1` and `bkit-build-challenge-2` each contain the LOW clause "no real path produces its input": 1 match in each of the five hosts (10 of 10).
  - `bkit-plan-generate` contains "Smallest alternative" in all five hosts.
  - `bkit-build-plan-convert` contains "Smallest fix" in all five hosts.
  The scratch project and its install output were removed afterwards (`tmp/consumer885`, `tmp/install885.out`); other files in `tmp/` were already there.
BLOCKED — Gap 2b: TASK 5 deepest local gate after the ceiling raise — `pnpm bkit:gate:static-unit-integration` (the deepest declared local gate; `bkit:gate:install-static-unit-build` runs a frozen install and `static-unit`, so it is not deeper for tests) ran once at load 3.8, exit 1, log `tmp/885-deep-gate.log` (git-ignored, 30 lines). It stopped at the first stage `pnpm lint` (oxlint), so unit, bats and integration stages never ran. Failures: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:130:30` and `:158:42`, both `vitest(no-conditional-in-test)`. That file is not in this group's diff (`build-diff-1-1.md` has no mention); it was last changed by commit 8d5e309b6 "feat(1135): keep next labels across workflow closes and failures", an ancestor of HEAD. The failure is therefore on the base, not caused by group 1, and I did not touch it (scope discipline) or rerun the gate. `typecheck` (tsc, including the test config) passed before lint. oxlint on `templates-content.test.ts` alone showed no error. A rerun needs the lint error in `workflow-shape.test.ts` fixed by its owner first.
DONE — Ceiling: `pnpm bkit:text:ceiling check` after my edits: ok, prompts 79656, workflows 56696 (unchanged; `scripts/gate/bkit-text-ceiling.json` not touched).

## Earlier round (manager-directed word-limit cuts)

Verdict: CONCERNS
Strategy: STANDARD
Fixed: 9

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Item 1: rule renamed `Smallest change`, tightened text — .bkit/core/.agents/rules.md:26, .bkit/core/prompts/bkit-design-review-1.md:42, bkit-plan-generate.md:70, bkit-plan-review-1.md:48, .bkit/instructions.md `### smallest-change` (:152)
DONE — Item 2: rule copy dropped from bkit-build-challenge-1, bkit-build-challenge-2, bkit-build-plan-convert; `- carry:` and `verbatim:` lines in .bkit/instructions.md:155-158 list only the three kept carriers
DONE — Item 3: shared clause `challenge-low-no-real-path` (.bkit/instructions.md:3978); used at .bkit/core/prompts/bkit-build-challenge-1.md:84 and bkit-build-challenge-2.md:88
DONE — Item 4: .bkit/core/prompts/bkit-design-review-1.md:77 (dropped `, keeping it is the owner's call`)
DONE — Item 5: .bkit/core/prompts/bkit-plan-review-1.md:77 (`→ CRITICAL: ask it in Open Questions & Assumptions`, no `(plan edit)`)
DONE — Item 6: .bkit/core/prompts/bkit-plan-generate.md:50; label row `Smallest alternative` added to .bkit/instructions.md § Template Instructions (:10629)
DONE — Item 7: .bkit/core/prompts/bkit-build-plan-convert.md:71-73 (line 71 restored, `## Alternative Approaches & Recommendations` added to the :72 list, new bullet :73)
DONE — Item 8: .bkit/core/workflows/bkit-design.md:277 (snapshot .bkit/core/engine/render/__snapshots__/bkit-design.none.txt refreshed via `pnpm exec vitest run .bkit/core/engine/render/trackers.test.ts -u`)
DONE — Item 9: .bkit/instructions.md `### smallest-change` records `applies:` for bkit-design-review-1, bkit-plan-generate, bkit-plan-review-1 (prompt) and bkit-design (workflow). The plan template is recorded as a `- refs:` line (`docs/templates/bkit-plan.md` § Alternative Approaches & Recommendations) because the instructions tool cannot track a bracketed placeholder line as a tagged local entry. Six restating sentences removed from .bkit/core/.bkit/prompts.md (file back to its pre-group text).

Steps run: instructions.ts report (clean after hand-edits to local entries), `pnpm instructions:sync` (exit 0), vitest -u on trackers.test.ts, `pnpm tsx .bkit/core/engine/cli.ts upgrade` (ran; docs/plans/202612/logs/885-necessity-simplicity-across/plan-related-issues.md not changed).

## Tests (load 1.66 at start)

PASS — 8 files, 997 tests, `pnpm bkit:test:file`:
- .bkit/core/engine/audits/templates/templates-content.test.ts (includes `shipped and adopted issue forms capture smallest fix and discovery evidence`, unedited)
- .bkit/core/engine/tools/instructions.test.ts
- .bkit/core/engine/tools/instructions-coverage.test.ts
- .bkit/core/engine/tools/instructions-sources.test.ts
- .bkit/core/engine/render/hosts.test.ts
- .bkit/core/engine/render/trackers.test.ts
- .bkit/core/engine/install/modules/core.integration.test.ts
- .bkit/core/engine/install/modules/index.integration.test.ts

## Ceiling check (`pnpm bkit:text:ceiling check`, exit 1)

prompts: 79656 words is above the ceiling of 79385, over the ceiling by 271 words. Files that grew most:
    .bkit/core/prompts/bkit-plan-generate.md (+70, 3910 words)
    .bkit/core/prompts/bkit-plan-review-1.md (+59, 2290 words)
    .bkit/core/prompts/bkit-design-review-1.md (+57, 1549 words)
    .bkit/core/prompts/bkit-build-plan-convert.md (+43, 2188 words)
    .bkit/core/prompts/bkit-build-challenge-1.md (+21, 1660 words)
workflows: 56696 words is above the ceiling of 56663, over the ceiling by 33 words. Files that grew most:
    .bkit/core/workflows/bkit-design.md (+33, 8111 words)
