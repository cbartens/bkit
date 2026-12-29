Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Sensitive files rule — rule reworded in rules master, entry renamed, 8 carriers hold it, instructions test passes (.bkit/core/.agents/rules.md)
DONE — TASK 2: Sensitive-file changes list — template list and box text, plan-generate/plan-update/build-plan-convert lines added (.bkit/core/docs/templates/bkit-plan.md)
BLOCKED — TASK 2: test `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` — its last assertion expects exactly one `**Breaking Changes confirmed:**` in the template, but the template already holds two (the human box at line 95 and the Gate 1 prerequisite line 180), so it fails before and after this change; every other assertion in it passes
DONE — TASK 3: build blocks an unnamed sensitive file and asks at the Decision Pause — both build prompts, Decision Pause line, docs/testing.md row; sensitive-files.test.ts build test passes (.bkit/core/workflows/bkit-build.md)
DONE — TASK 4: debug asks before a sensitive-file remediation — Q1 — Sensitive file between Steps 6 and 7, diagnose/remediate/soak lines; sensitive-files and owner-wait-rows tests pass (.bkit/core/workflows/bkit-debug.md)
DONE — TASK 5: route documented and rendered copies refreshed — workflows.md ask-points paragraph, docs/testing.md row, `bkit upgrade` re-rendered all host mirrors; also added 8 per-file allowances in template-path-refs.test.ts for the rule's `.github/workflows/*` text and refreshed the build and debug none-render baselines (.bkit/core/.bkit/workflows.md)
BLOCKED — Group gate: `bkit tests changed` fails on the word ceiling (prompts 85244 vs 84113, +1131; workflows 56632 vs 56337, +295; only the owner raises it) and on 2 `templates-content.test.ts` issue-form tests that fail on missing `.github/ISSUE_TEMPLATE/bkit-idea.yml` and `bkit-change.yml` (not touched by this build)
