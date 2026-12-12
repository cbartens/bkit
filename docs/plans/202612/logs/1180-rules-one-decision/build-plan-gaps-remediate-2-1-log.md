Verdict: FAIL
Strategy: STANDARD
Fixed: 9

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 6 used-up limit with ask false recommended Try again — `decisions counts --loop` now recommends Decide (Stop with no own items) when the limit is used up; tests updated and a used-up case added (.bkit/core/engine/commands/workflow/decisions.ts, decisions.test.ts; dist rebuilt)
DONE — Gap 2: TASK 6 unattended Stop wrote an owner-pause row — Decision Pause step 8 records the wait only when PAUSE_ASK = true (.bkit/core/workflows/bkit-build.md)
DONE — Gap 3: TASK 8 prompts-index mirror stale — re-rendered with `bkit upgrade`; question-option-format.test.ts green
DONE — Gap 4: TASK 9 competing tie-break in the register — replaced the stale "picking the stronger side" entry with the new design-generate lines; agent-wording.test.ts green (.bkit/instructions.md)
DONE — Gap 5: TASK 9 register entries and clause drift — added entries, updated the shared `brainstorm-lead-recommended` clause, restored the end-state-over-diff-size sentence in ideate-1; `instructions.ts` reports nothing
DONE — Gap 6: TASK 10 competing tie-break — same as Gap 4, agent-wording.test.ts green
DONE — Gap 7: TASK 10 register entries — added plan-generate, plan-review-1 and plan-update entries; the `--step` sentence now follows the `ledger-append` clause as its own sentence
BLOCKED — Gap 8: TEXT CEILING prompts — tightened the added text (-38 words); prompts 83455 words, still 107 over the 83348 ceiling. The remaining additions are the lines the planned tests assert (design-generate step 7 and its two bullets, the "naming its `Decision order` step and goal" bullets, plan-review-1 departure lines, `--step` sentences, `by `Decision order`` swaps). Cutting more needs existing prompt wording outside this build to go, or the owner raising the ceiling
DONE — Gap 9: TEXT CEILING workflows — build step 8 edit brought workflows to exactly 56696, check passes; `lower` not run because prompts are still over
DONE — Gap 10: Gap 1 scoped to the unattended case — `decisions counts --loop` now reads the ask value itself (the run's frozen `limits` in status.jsonl, else package.json, false when headless) for point `build.{verify|holistic|tests}`; it recommends Decide/Stop at a used-up limit only when ask is false or headless, and Try again stays when ask is true. Chosen because `counts` has no `--point` flag and adding one needs a workflow .md edit; `frozenAskSetting` in counters.ts is exported for it. No .md edited. Tests for both sides added in decisions.test.ts; decisions, counters and counter-prose-audit tests pass; dist rebuilt and staged (.bkit/core/engine/commands/workflow/decisions.ts, counters.ts, decisions.test.ts)
