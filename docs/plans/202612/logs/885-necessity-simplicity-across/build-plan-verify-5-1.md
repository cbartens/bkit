Verdict: PASS
Failures: 0
Fixable: false
Tasks: 16, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 16: `.bkit/core/prompts/bkit-design-review-1.md:77` now ends the necessity caveat with `Default if unanswered: the design as written`; `.bkit/core/prompts/bkit-plan-generate.md:50` asks with `Default if unanswered: the plan as written`. Store lines `.bkit/instructions.md:12252` and `:12344` match, and all four `[smallest-change]` lines that ask the owner (`:11304`, `:12252`, `:12344`, `:12397`) name the work as written. The test derives its lines from every `[smallest-change]` store line containing "ask in", as the task requires.
- Task 17: the convert line (`bkit-build-plan-convert.md:73`) records `Smallest fix` "as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part"; the plan-generate bullet adds "no alternative may drop a safeguard, test or observability part" plus the default. Store line `.bkit/instructions.md:11784` matches. A text search for the old "with whether the plan takes it" wording finds it only in `docs/deferrals.jsonl` (a ledger quote), not in any prompt or mirror.
- Task 18: the shared `challenge-low-no-real-path` clause (`.bkit/instructions.md:3984`) and both challenger prompts add "a shipped public export is an entry point, callers outside the repo included". The new words name only a public export; routes, CLI flags, and message or webhook handlers are covered by the clause's existing "attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`" half (task 10), so the DONE WHEN end state (every shipped entry point counts as a real path) holds for the clause as a whole. The existing test `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` still passes.
- Host mirrors: each new phrase is carried by the source, the store and the `.agents/plugins`, `.claude`, `.codex`, `.cursor` and `.opencode` copies (13 files for the LOW clause, 7 each for convert and plan-generate, 7 for design-review outside plan logs). The stale-wording searches came back empty; the empty LOW search was corroborated by the new-wording search (13 hits). `pnpm exec tsx .bkit/core/engine/cli.ts check` reported no drift and left `git status` unchanged.
- Checks run by this verifier: `pnpm exec vitest run .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` passed 407 of 407; `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passed 45 of 45.
- Test-first audit (`build-tests-green-5-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections.
- For the holistic pass: commit 53a94e000 raises the prompts ceiling in `scripts/gate/bkit-text-ceiling.json` from 79713 to 79782 with a group 5 reason. The tasks log calls it an owner raise, but no group 5 decision record confirms that. No group 5 task's DONE WHEN covers the ceiling, so it is not a gap here. Decision `build-decision-2-1.md` accepted only the earlier raise to 79713.
- The tasks log recorded the flaky `guardrails-parity-lexer-hard-deny-flaky-under-load` row in `docs/failures.jsonl`. It belongs to no task here.

## Identified Gaps Log

None
