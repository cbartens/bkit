# Open Review Findings (plan-review, round 1)

## Open Findings

- **P1-1** [CRITICAL] `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:296` — The standalone no-active-run test cannot establish the promised red. Task 2 says `does not append implicit spans without an active workflow` fails before implementation, but that behavior already exists and has a regression test.
  - **Status:** open
- **P1-2** [OPTIONAL] `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:301` — Make the shared splitter's first-group compatibility explicit. Task 3 changes the splitter before task 7 updates its harvest caller.
  - **Status:** open
- **P1-3** [OPTIONAL] `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:8` — Replace the remaining related-issue placeholders with resolved context. The supplied assignment establishes #1310 as open, but Context still says its state will be supplied later, and Suggested Scope Expansion has a generic placeholder instead of concrete candidates.
  - **Status:** open
- **P1-4** [CRITICAL] `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:293` — Task 2 includes tests that cannot establish its failing baseline. The runless no-op case already holds before any implementation, and the optional lock-timing round-trip case is fully owned by task 1's parser/serializer change.
  - **Status:** open
- **P1-5** [CRITICAL] `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:276` — The touched test-command modules lack acknowledgement of their known import-cycle regression. Carry the existing shared-helper dependency direction into tasks 1–2 and name the direct-module `tests-changed.test.ts` regression check alongside CLI verification.
  - **Status:** open
- **P1-6** [OPTIONAL] `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:225` — Forwarded durations need a defined timestamp origin. Strengthen the existing duplicate/forwarding cases with nonzero work before and after the hook and assert the resulting load interval and per-step attribution.
  - **Status:** open
- **P1-7** [OPTIONAL] `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:301` — Shared splitter and public type changes warrant an explicit intermediate-state check. Keep the old splitter call shape usable through the group boundary, or land the harvest call-site adjustment with task 3; preserve the existing source-only, zero-import contract.
  - **Status:** open
- **P1-8** [CRITICAL] ``docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, Derived Test Matrix and task 1.` — The matrix contradicts its owning task. The second matrix row requires subtracting load wait from measured held time while task 1 correctly preserves held time.
  - **Status:** open
- **P1-9** [CRITICAL] ``docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, tasks 2 and 7 TEST FIRST.` — Two planned red cases specify behavior that already holds. Task 2's runless case and task 7's historical-only case promise failures without specifying a new assertion that fails before implementation.
  - **Status:** open
- **P1-10** [CRITICAL] ``docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md`, Gate 4.` — Gate 4 weakens the mandated verification check. Restore the requirement that every Automated Tests item has recorded proof before Gate 4 is verified, rather than declaring these checks advisory.
  - **Status:** open
