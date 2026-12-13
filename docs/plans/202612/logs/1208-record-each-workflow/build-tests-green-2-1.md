Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `scripts/harvest/bkit-harvest.test.mjs` "harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes" | red | passed |
| 11 | `scripts/harvest/bkit-harvest.test.mjs` "the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 11 `scripts/harvest/bkit-harvest.test.mjs` "the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent" — passed at the group's red, and the tests step accepted it: listCodex in .bkit/core/engine/shared/chats.ts:889 already keys each rollout by session_meta.payload.id and keeps only the biggest copy across sessions/, the .jsonl.zst copy and archived_sessions/, and groupByRoot (chats.ts:596) folds the subagent under its parent, so on this synthetic home no chat or call is counted twice; the real-home Codex jump the task investigates is not reproduced by copies alone; no red is due
