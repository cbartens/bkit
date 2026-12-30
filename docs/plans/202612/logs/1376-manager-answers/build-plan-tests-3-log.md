Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 14: owner-only pattern from .bkit/core/engine/commands/workflow/open-decision.ts:1423
SOURCE — TASK 14: {by: owner|manager} for Fix now and plan-review Accept from .bkit/core/engine/commands/workflow/open-decision.ts:1997
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the owner keeps named env files, key files and the other CI and deployment files`
SOURCE — TASK 16: installed and shared host permission and hook file names from git ls-files and the TASK 16 UPDATE field in docs/plans/202612/logs/1376-manager-answers/build-brief-tests-3-1.md:1
SOURCE — TASK 16: debug record refusal exit EXIT_OWNER_ONLY from .bkit/core/engine/commands/workflow/decisions.ts:1836
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `host permission and hook registration files stay with the owner`
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses a host permission or hook registration file`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `CI, deployment and secret files of other common hosts stay with the owner`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the owner keeps the CI, secret and script files that the landing review of group 2 listed`
SOURCE — TASK 19: authority rows prompt:sensitive-file-blocked and prompt:sensitive-file-fix-now from .bkit/core/.bkit/workflows.md:1179
WROTE — TASK 19: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise`
SOURCE — TASK 19: RAISE text and MANAGER_CAP 250 from scripts/gate/bkit-text-ceiling.mjs:69
SOURCE — TASK 19: manager's share wording of the update refusal from scripts/gate/bkit-text-ceiling.mjs:604
WROTE — TASK 19: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `a failed word check names the manager's share of a raise`
