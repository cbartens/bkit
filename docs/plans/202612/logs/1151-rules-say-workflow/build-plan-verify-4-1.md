Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Checks run: `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts` passed (131 tests, the four group 4 tests included); `pnpm exec vitest run .bkit/core/engine/render/trackers.test.ts` passed (109, the changed `bkit-build.none.txt` snapshot); `pnpm bkit:text:ceiling check` printed `ok — prompts 79615, workflows 56709`; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no pending changes; `node dist/cli.js check` raised no drift advisory. `scripts/gate/bkit-text-ceiling.json` is not in the group diff, so no ceiling was raised.
- Test-first audit: `Enforced: true`, `Gaps: 0`, no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- TASK 10 satisfied: the three debug fix prompts now carry the new `gate-opt-out-refused` clause ("Refuse every opt-out: your Read holds no decision file ..."), `gate-opt-out-forbidden` keeps only the three build carriers, and no dispatch in `.bkit/core/workflows/bkit-debug.md` or `bkit-build.md:1274` gained a decision file.
- TASK 9 and TASK 11: the guard text is in place in the three build carriers and all mirrors. It names `bkit decisions answers` on a decision file in the Read, `Fix now` by `owner`, the step's own `fixTask` and a title naming the file and rule. Those fields exist in the `bkit decisions answers` output, which was checked live on `build-decision-1-1.md`. Both tests pass. The Step 7 Read lines miss the `glob` ... `(highest number, if present)` form both DONE WHEN lines name (see the gaps log). The `forbidden-step-blocked` clause dropped its copy of the opt-out sentence rather than rewording it. The sentence now lives only in `gate-opt-out-forbidden` / `gate-opt-out-refused`, the carriers still render the full line, and the sync dry run is clean, so I judged that part met.
- Decision records read: `build-decision-1-1.md` (owner `Fix now` on Task 6, group 1/3 scope) and `build-decision-2-1.md` (assumed accepts of the group 3 ceiling raise, `assumed, not the owner's acceptance`). Neither accepts a group 4 gap.
- No new bug or flaky test found; nothing appended to `docs/failures.jsonl`.

## Identified Gaps Log

TASK 9: the Step 7 `@bkit-build-plan-tests` and `@bkit-build-plan-tasks` Read lines (`.bkit/core/workflows/bkit-build.md:748`, `:776`) pass `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` with no `glob` prefix and no `(highest number, if present)`, so they do not "Read the highest `build-decision-{RUN}-*.md`, as the gaps-remediate dispatch at :956 already does"; the optional file is also not marked optional for runs with no decision yet — Fixable: true
TASK 11: same Read lines (`.bkit/core/workflows/bkit-build.md:748`, `:776`) and their rendered copies lack the `glob` ... `(highest number, if present)` form the DONE WHEN names; the workflows count sits at its ceiling (56709 = 56709), so the added words need a trim in this group's own text, not a raise — Fixable: true
