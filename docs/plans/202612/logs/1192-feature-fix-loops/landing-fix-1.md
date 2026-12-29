Verdict: PASS
Fixed: 5

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: verify limit ignores restore-only rounds — one shared `usedFixRounds` in `counters.ts` feeds `loops next`, the verify `owed.value` and the raised-tier grant check (`.bkit/core/engine/commands/workflow/`). Red: `loops next counts verify rounds that only restored loosened tests` got six `fix`; `counts a restore round and a gap fix round once each` got the wrong `pauseAttempt`; `counters progress counts restore rounds` got no `tier: raised`; `decisions route grants a verify allowance` got `fix` where `pause` was expected. Green after the fix.
DONE — Gap 2: rejected model override dropped silently — the `model-override-unknown-agent` advisory also names rejected rows (`render/models.ts`, `commands/install/install.ts`). Red: `rejected override reported` output held no such text. Green after the fix.
DONE — Gap 3: raised-pins table effort for deepseek — `medium` to `max` in the OpenRouter, OpenCode Zen and OpenCode Go rows (`.bkit/core/.bkit/prompts.md`), confirmed by the effort ladder in that file and `.opencode/agents/bkit-build-plan-gaps-remediate.md` `variant: max`. Doc fact, no test.
DONE — Gap 4: non-ASCII operator — `!=` in `bkit-debug.md`, its `instructions.md` entry, the rendered copies and `bkit-debug.none.txt`. Text only, no test.
DONE — Gap 5: tests question promises a raised round that runs at normal — `testsRaised` also requires `loopTier(...).tier` = `raised` (`decisions.ts`). Red: `does not promise a raised round` output held `raised tier`. Green after the fix.
