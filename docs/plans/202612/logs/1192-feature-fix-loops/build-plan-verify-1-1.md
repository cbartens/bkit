Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Diff coverage:** `build-diff-1-1.md` had partial diff coverage (`330a4034864a88516d550d61b0dab21729b77e00...HEAD` includes merged `dev` commits); Group 1 commits (`330a40348..6d5046783` and `369d9a553`) were inspected directly in git alongside the working codebase.
- **Tasks 1, 2, 3 satisfied:**
  - Task 1: `### Raised subagent pins` and non-Claude raised override note landed in `.bkit/core/.bkit/prompts.md`; `RaisedSubagentSpec`, `parseRaisedSubagents`, `parseAnthropicModelLookup`, `parseAgentEffortLookup`, and `extendLookupsWithRaised` landed in `.bkit/core/engine/render/models.ts` with strict missing-pin errors, equal-pick effort step-up, and `ollama` no-variant handling; all 4 planned tests passed.
  - Task 2: multi-token `**Subagent:**` and exit-11 re-ask rewrites plus `rewritePromptFrontmatter` landed in `.bkit/core/engine/render/hosts.ts`; all 5 host install modules (`claude`, `codex`, `cursor`, `opencode`, `antigravity`) synthesize both raised twins and include them in orphan sets; `install.ts`, `upgrade.ts`, and `uninstall.ts` (`rerenderOpencodeMirrors`) wire raised lookups and `unknownModelOverrides`; 42-agent tests were swept; all 5 planned tests passed.
  - Task 3: `Step`, `DecisionCountsLoop`, and `ChallengeMergeRow` landed in `.bkit/core/engine/ledgers/status.ts`; `tierStep`, `fixAgent`, and `findLoopByCheckFix` landed in `loop-defs.ts` / `loops.ts`; `counters progress` `--loop`, `--gate`, and `loopTier` landed in `counters.ts` with strict missing-pin failure; all 7 planned tests passed.
- **Task 4 not satisfied (1 fixable gap):** Implementation in `plan-blocks.ts`, `challenge.ts`, `steps.ts` (zero `challenge.ts` import; `node dist/cli.js help` exited 0), `decisions.ts`, and `.bkit/core/.bkit/cli.md` (unit test `cli-doc.test.ts` passed 7/7) matches Task 4's `UPDATE` and `DONE WHEN`, and 5 of 6 planned tests passed. The 6th planned test (`decisions.test.ts:5802`) asserts `resumed.code` equals `EXIT_BAD_DECISION` (6) on a valid decision file while line 5803 asserts `resumed.json.show` equals `initial.json.show`; `decisions check` returns exit `0` with `pauseDisplay(file).show` when valid and exit `6` with `show: []` when invalid. Recorded as `Fixable: true` (resolvable via a takeover task changing line 5802 from `EXIT_BAD_DECISION` to `0`).
- **Already landed (`build-tests-green-1-1.md`):** Task 3 `.bkit/core/engine/ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort` — passed at red and accepted by the tests step because `toStep` in `ledgers/status.ts:476` already preserves additive payload fields (all 40 file tests passed).
- **Decision record:** `build-decision-1-1.md` (`bkit decisions answers`) records Q1 Plan review accepted by `owner` (`assumed: false`).
- **Text ceiling:** Checked `git diff 330a4034864a88516d550d61b0dab21729b77e00...HEAD -- ':(glob)**/bkit-text-ceiling.json'` — every raised ceiling (`rules`, `prompts`) carries a `reason` change from merged `dev` and `workflows` lowered (no gap); `node scripts/gate/bkit-text-ceiling.mjs check` passed (`rules 5844, prompts 86744, workflows 57629`).

## Identified Gaps Log

TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` — not-green — Fixable: true
