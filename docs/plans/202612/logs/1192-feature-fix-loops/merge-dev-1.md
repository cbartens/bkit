Verdict: PASS

<!-- verdict:end -->

# Ship Conflict

## Resolution Log

STEP 5 — branch head 9c92fef9be6cec5b7c819d86a2af6cd66ca983a2; MERGE_HEAD equals target 24e3c6348b441312d80c45c228a67a33c70d95e5 — merge in progress
STEP 6 — bkit branches sync skipped on the manager instruction (it commits); merge left open and staged for the caller — skipped
STEP 7 — conflicts include same-function and same-line edits; hand resolution authorised by the manager where plan and landing diffs settle it — 45 files
STEP 8 — resolved 10 sources by hand (see Hand-Resolved Sources), by Edit and a scratchpad hunk-picking script — done
STEP 8 — instructions report found one stale local entry after resolution; removed it; report then clean — exit 0
STEP 8 — first pnpm build failed: counters.ts(1022) TS2322 build.plan not assignable to LoopAskPoint (merged without textual conflict); cast changed to LoopAskPoint — second build exit 0
STEP 8 — generated files took dev side, then pnpm build, cli upgrade (exit 0), trackers.test.ts -u (110 passed, 2 snapshots updated; diff against dev holds only #1192 workflow text), bkit:graph:refresh (exit 0) — staged
STEP 8 — scripts/gate/bkit-text-ceiling.json took dev side verbatim (identical to MERGE_HEAD) — done
STEP 8 — text ceiling check exit 1: workflows 59159 over 58973 by 186; rules 5945 of 5945; prompts 89819 of 89819 — caller sets the approved number
STEP 8 — .bkit/friction.jsonl base 504, ours 513, dev 662, merged 671; missing ours 0, missing dev 0, duplicated by merge 0 — ok
STEP 8 — docs/deferrals.jsonl base 982, ours 987, dev 1065, merged 1070; missing ours 0, missing dev 0, duplicated by merge 0 — ok
STEP 8 — docs/knowledge.jsonl base 178, ours 179, dev 180, merged 181; missing ours 0, missing dev 0, duplicated by merge 0 — ok
STEP 8 — marker grep hits only two old manager-diagnose logs (1127, 1236), both identical to dev; no unmerged paths — ok
STEP 9 — gate skipped on the manager instruction; pnpm typecheck — exit 0
STEP 9 — pnpm lint — exit 0
STEP 9 — pnpm bkit:check:dist — exit 0
STEP 9 — first covering test run (46 files): exit 1, 3 failed, 2628 passed, 3 skipped — three merge breaks, none a timeout
STEP 9 — removed the ship Confirm Assumed Items echo test that the resolution had brought back; it is unchanged by #1192 and dev (8c5051e09) deleted it with its step — done
STEP 9 — dev pendingCandidateFullReviews read a symlinked, outside-checkout plan during steps finish (2 #1192 tests in steps.test.ts); it now locates the plan with runPlanFile without reading it — fixed
STEP 9 — a temporary stack trace in steps.test.ts was removed with Edit (git checkout was refused by the guard); file matches the index — done
STEP 9 — test titles in all 70 changed test files equal both sides minus each side's own deletions — no missing, no unexpected
STEP 9 — second covering test run (182 files): exit 1, 1 failed, 9711 passed, 3 skipped; the failure is agent-text-ceiling "exactly at the committed ceilings" (workflows 59159 over 58973) — left for the caller
STEP 9 — final tree: pnpm build 0, typecheck 0, lint 0, bkit:check:dist 0, instructions report 0, graph refresh 0 — ok
STEP 10 — every conflict resolved and staged, merge left open and uncommitted per the manager instruction; open item: the workflows word ceiling — PASS

## Hand-Resolved Sources

- `.bkit/core/engine/commands/workflow/decisions.ts`
  - #1192 wanted a raised `Try again` recommendation in the debug loop question; dev replaced literal step numbers with `DECISION_STEP` under the new Decision order.
  - Both kept. The raised recommendation named step 2 (earlier decisions) in the old order, which is step 7 now, so `DECISION_STEP.earlier = 7` was added to `shared/decision-order.ts`, with a matching assertion in `tools/instructions.test.ts`. The `build.tests` loop row uses it too, and the four `step 2:` expectations in `decisions.test.ts` now read `step 7:`.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`
  - #1192 added the `fix-loop tier raising and trend recording` block; dev deleted the ship echo test just above it.
  - Both kept: the block stays, the deletion stands.
- `.bkit/core/engine/commands/install/check.integration.test.ts` and `.bkit/core/engine/install/modules/claude.test.ts`
  - #1192 expected 42 agents (two raised twins), dev 41 (the test-proof agent). Merged count is 43, confirmed by the rendered files.
- `.bkit/core/workflows/bkit-build.md`
  - #1192 wanted fix-round counting and the raised fixer dispatch; dev wanted hard blockers asked in a session and `Use only text search there.` in dispatch contexts. Both kept in Limits, Step 9 and Step 13.
- `.bkit/core/workflows/bkit-debug.md`
  - #1192 wanted the raised auto-continue arm and dispatch; dev wanted the new headless resume wording and `Use only text search there.`. Both kept.
- `.bkit/core/.bkit/workflows.md`
  - Dev's `build.plan` row (ask only, no limit) with #1192's `build.verify` row (fix rounds per group).
- `.bkit/core/.bkit/cli.md`
  - Dev's `steps finish` description with #1192's `--tier`, `--trend` and `--host` flags.
- `.bkit/instructions.md`
  - #1192's raised-variant `exit 11` line with dev's Step 15 proof-review lines; one stale duplicate entry removed.
- `docs/data-schema.md`
  - Rows from both sides concatenated.

## Sources Changed Without A Textual Conflict

- `counters.ts`: the loop point is cast to `LoopAskPoint`, because dev removed `build.plan` from that type.
- `open-decision.ts` and `context.ts`: `runPlanFile` locates the run's plan without reading it, so the pending full review check keeps working and `steps finish` no longer follows a plan symlink out of the checkout.

## Out Of Scope Finds

- `.bkit/core/workflows/bkit-debug.md` § Loop Question records `LOOP_STEP` = 5 for an automatic `Stop`, while the engine's recommendation says step 6. The line is the same on dev.
- `steps.ts` still calls `readRunPlan` for takeover groups when a full review is pending; that path does not check that the plan stays inside the checkout.
