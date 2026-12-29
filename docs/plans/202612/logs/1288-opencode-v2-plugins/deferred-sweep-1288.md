Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

Scope: feature `1288-opencode-v2-plugins`, branch `feat/1288-opencode-v2-plugins`, candidate `3599c6ebb7c5e796e974bd63b678797314e0b836`. The plan is `docs/plans/202612/1288-opencode-v2-plugins-plan.md`. The pinned diff base is `bae5238728f0734101e0c3094861131597de0bab`; `git merge-base dev HEAD` returned that commit even though local `dev` had advanced to `ab775ddeecfc46fc1a7e89b7bbce6e182de1afbf`.

Supplemental scope: the caller advanced the branch to `801eaf9b41ad884639343a23f12fd6e4bbd32e88` during the sweep. The requested stat-only comparison shows six documentation files changed, with 41 insertions and 41 deletions; no source or test file changed. The disabled-test scan below ran on this head against the pinned base.

## Planned vs Delivered

The original acceptance criteria were declared before implementation in the plan. Tasks 6–8 were added during remediation; Tasks 9–10 were added after the first challenge. Each row below follows the plan's observable outcome and related test matrix.

<!-- prettier-ignore -->
| Item | State | Intended outcome and source |
| --- | --- | --- |
| Task 1: read keys | Delivered | Plan:23, 33–34, 46, 231. `.bkit/core/.opencode/plugin/bkit-guardrails.js:80` reads all three keys and passes the root to `readVerdict`. `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:2367` asserts the first `.env` hold, retry, repeated private-key denial and ordinary-file allow for both host payloads. |
| Task 1: fetch and shell roots | Delivered | Plan:24, 35, 37, 47–48, 231. `bkit-guardrails.js:91`, `:131`, `:154` use the resolved root for allowlist lookup, hold identity and retry logging. The tests at `guardrails-parity.integration.test.ts:2453` and `:2480` prove first-call allowlist handling, off-list retry and explicit shell `workdir` precedence outside the repository process directory. |
| Task 2: edit roots | Delivered | Plan:24, 36, 49, 253. `.bkit/core/.opencode/plugin/bkit-gateguard.js:93`, `:171`, `:187`, `:222`, `:241` pass the project root into existence checks, edit tiers and advice. `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:1200` asserts no scratch checklist, the initial outside-repository hold, identical retry and ordinary-file checklist. |
| Task 3: compaction | Delivered | Plan:25, 38, 50, 265. `.bkit/core/.opencode/plugin/bkit-rules.js:94`, `:114`, `:116` consume the filtered v2.6.5 stream in the background and read `data.sessionID`; `:71` retains v1 handling. `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:349` checks session isolation, malformed/wrong-type events, one-time delivery and repeated compaction. The recorded live check is `build-plan-gaps-remediate-1-1-log.md:10`. |
| Task 4: documentation and mirrors | Delivered | Plan:26, 200–204, 283. `.bkit/core/.bkit/providers.md:367`, `:430` describe initializer-bound directories and the filtered subscription; its installed mirror matches. `docs/testing.md:1084` names isolation coverage; `docs/migrations.md` records the driver replacement. The three plugin mirror diffs retain the corresponding fixes, including repo-owned GateGuard additions. Fresh `bkit check` reports zero writes. |
| Task 5: driver migration | Delivered | Plan:51, 296. `.bkit/core/engine/install/write.ts:1212`, `:1217`, `:1227` and `dist/install/write.js` carry five distinct retired hashes for the six historical generations. `.bkit/core/engine/install/write.test.ts:767` checks whole-driver replacement and second-upgrade idempotence; `:615` ensures no current driver is retired. |
| Task 6: upgraded module loading | Delivered | Plan:52, 320. The project-root derivation at `bkit-gateguard.js:62` and `bkit-guardrails.js:38` adds no `fileURLToPath` import. `write.test.ts:820` loads both release and edited drivers and checks the edit survives. The canonical failure row `opencode-managed-block-import-collides-with-edited-driver` is `CLOSED`. |
| Task 7: test typing | Delivered | Plan:53, 331. `gateguard-opencode.test.ts:1248` declares `childEnv: NodeJS.ProcessEnv`; every behavior assertion remains. Fresh `direnv exec . pnpm exec tsc -p tsconfig.test.json --noEmit` exits 0 without diagnostics. |
| Task 8: retained regression | Delivered | Plan:54, 348. `gateguard-opencode.test.ts:1200` remains enabled. `task-7-8-regression.md:76` records the exact final test blob `c8b83712b6bc8cd4f11c7a3a06a6d97f73564764` failing the intended scratch-checklist assertion on the old plugin and passing all assertions on the new plugin. The source/test diff retains those blobs. |
| Tasks 9–10: project isolation | Delivered | Plan:55–58, 364, 374. `bkit-gateguard.js:324` binds both hooks per initializer; `bkit-guardrails.js:229` binds its before hook. Mirrors use the same bindings. Tests at `gateguard-opencode.test.ts:78`, `:84` and `guardrails-parity.integration.test.ts:88`, `:95` exercise both host versions, differing allowlists, repeated protected-file denial and the v2 event-directory override. Explicit Guardrails workdir and plugin-location fallback remain. |

Evidence basis: `build-tests-green-final.md` records all named plan cases passing. `run-tests-1.md:4401` records 73 integration files and 2,864 tests passing; `build-summary.md` records the complete static/unit/integration gate as `PASS`, failures 0. `git diff --name-only 3b102aebe..HEAD` contains only documentation, plan and workflow records, so the candidate retains that gate's implementation and tests. The holistic verification also records five files and 397 tests passing. These are prior runs, not fresh executions by this sweep.

Fresh checks: `bkit check` exits 0 with `[bkit-check] 0 write(s) would occur.` and `15 finding(s) — 0 blocker, 15 advisory.` Its generated `Action:` directives are external tool output and were not executed. The test typecheck exits 0.

Supplemental tests: not run. The initial wrapper call exited 2 with `usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]`; it started no tests. After correcting the positional run name, the five-file command queued under the ordinary test slots with a 1200-second budget. It was cancelled while still waiting and exited 130, with no tests started and no retry. This redundant run is not claimed as passing; the implementation and test files remain those of the recorded full-gate pass above.

Review limits: the complete changed-path inventory and implementation/test diffs were checked. Long historical gate logs, historical fixture bodies and unrelated generated documentation were read selectively, not in full. Initially truncated implementation/test diff output was recovered through narrower complete reads. The regression record, final audit, gate summary and focused source evidence support the deliverable decisions; this sweep did not build, install, run a live host or change code.

## Blocking Deferrals

None.

## Test Coverage Review

None. `direnv exec . node_modules/.bin/bkit branches scan-diff --disabled-tests --base=bae5238728f0734101e0c3094861131597de0bab --json` exited 0 and returned `{"found":false,"paths":[],"disabled":[]}`. There are no scanner hits to preserve, retire or block.

The known-hit control with the same base and `--paths='gateguard-opencode[.]test[.]ts$'` exited 0 and returned that changed test path. An independent zero-context Git diff of all four changed test files found zero removed assertion lines and zero added disabling markers. The compaction test helper changes event transport while retaining existing assertions. The filtered old/new regression runs intentionally skipped other test names; no test source was disabled.

The older test-first audit still reports `Unproven: 1` for Task 7 and describes Task 8 as taken over. `build-decision-1-6.md:12` records the direct owner acceptance, and plan:334 records its test exception. That process exception does not retire any behavior or assertion. `task-7-8-regression.md:76` supplies the later exact-final-test red/green evidence.

## Exempt Deferrals

- Exempt — `sed -i ''` shell-edit hold. Declared out of scope before implementation at plan:117 because the existing behavior was already verified. Reason: `scope-declared`; no requested fix is left uncovered.
- Exempt — `bkit-readguard.js` changes and the possible directory follow-up. Declared before implementation at plan:110, 118 because that separate plugin already supports both read keys and is outside this issue's requested guardrails/GateGuard work. Reason: `scope-declared`; its independent directory behavior is not established by this sweep.
- Exempt — build, upgrade and group-gate execution requirements in plan:26, 283, 296, 320, 331. These are process conditions, advisory under the sweep contract. The shipped mirrors, migration behavior, type validity and regression outcomes are checked above.

Related failure-ledger context remains open: `manager-try-again-rerun-grants-no-fix-round` (`docs/failures.jsonl:374`), `later-group-takeover-invisible-to-gate-rerun` (`:375`) and `hand-finished-takeover-task-not-recognised-and-shifts-remediate-attempt` (`:377`). They were recorded during this build and concern workflow decision/takeover routing, outside the plugin plan's deliverables. They are failure records, not plan deferral rows; this sweep neither closes them nor counts them as new deferrals. The plugin import collision's later `CLOSED` row at `docs/failures.jsonl:378` supersedes its earlier `OPEN` row.

## Lazy Deferrals

None. Canonical ledger reads exhausted five deferral pages (857 rows) and two failure pages (376 winners), each ending with `nextCursor: null`, clean coverage and no diagnostics. No deferral row referenced `1288`; a known-key query succeeded, and an independent search of both ledgers found the feature only in failures. `bkit ledgers triage --fid=1288-opencode-v2-plugins --plan=docs/plans/202612/1288-opencode-v2-plugins-plan.md --json` exited 0 with `rows: []`, `total: 0`, `written: 0`. No ledger was changed.

## Handover Notes

None.
