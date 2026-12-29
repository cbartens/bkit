Verdict: FAIL
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` — recorded TEST FIRST test cannot be edited in remediation; requires takeover rewrite to fix 3 fixture defects: (1) `status.jsonl` omits the unconsumed `step-done` `build-plan-tests` group 1 row required by `requireOpenPlanTestsStep`, causing `bkit tests red --group=1` to exit 2; (2) `.git/hooks/pre-push` invokes `ci push-gate` without required `--gate=${GATE}`; (3) untracked `docs/plans/202612/logs/952-span-test/status.jsonl` and `logs/*` dirty the working tree before `branches push`, preventing `runPushGate` (`tolerated=[]`) from writing the push receipt
DONE — Gap 2: TASK 10 `docs/capabilities.md` graph drift — rebuilt working-tree graph via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (exit 0, matches 15c181020), `prettier --check docs/capabilities.md DETAILS.md`, `pnpm format:tables:check`, and `pnpm bkit:lint:prose` (0 errors) all exit 0 (docs/capabilities.md, DETAILS.md)
