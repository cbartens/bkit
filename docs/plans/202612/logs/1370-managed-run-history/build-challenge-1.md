Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Unchecked `Object.prototype` lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` crash attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function` and grant manager authority or leak prototype functions in `whoMayAnswer`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1676` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:1675-1677`, `.bkit/core/engine/commands/workflow/open-decision.ts:1433`, `.bkit/core/engine/commands/workflow/open-decision.ts:1445-1448` (probed against `dist/cli.js` and `dist/commands/workflow/open-decision.js`: attended `decisions apply --by=worker --point=build.verify` on a `Question: toString` pause exited `1` with `[bkit-install] Unhandled error: ownerPoint.startsWith is not a function`; `whoMayAnswer` returned `{ by: "owner", point: [Function: toString] }` for `Question: toString` and `{ by: "manager", point: "ask:function toString() { [native code] }" }` for `Question: VERIFY_GAPS` + `From: toString`; cross-referenced against `docs/security.md` § Input validation and § Trust boundaries) · **Prior:** C1-5
  - **DONE WHEN:** `decisions.ts:1676` and `open-decision.ts:1433,1445-1448` guard dynamic property lookups on `OWNER_ONLY_QUESTIONS`, `MANAGER_ANSWER_POINTS`, and nested `From` maps with `Object.hasOwn(...)` so prototype keys resolve as `undefined` / `{ by: "owner", point: "unclassified" }` instead of throwing `TypeError`, returning functions, or granting manager authority
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker handles Object.prototype Question headers without throwing TypeError` fails on `OWNER_ONLY_QUESTIONS[questionHeader]` resolving `Object.prototype.toString` and throwing `TypeError: ownerPoint.startsWith is not a function`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer returns unclassified for Object.prototype Question and From headers` fails on `whoMayAnswer` returning `Object.prototype.toString` as `point` for `Question: toString` and `{ by: "manager", point: "ask:function toString() { [native code] }" }` for `Question: VERIFY_GAPS` + `From: toString`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `decisions apply --by=manager` and `decisions answers` check active managed-run binding against `ctx.cwd` instead of `path.dirname(file)`, allowing a bound managed run in one repo to authorize permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1795` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:386-387`, `.bkit/core/engine/commands/workflow/decisions.ts:1795-1796`, `.bkit/core/engine/commands/workflow/decisions.ts:1861`, `.bkit/core/engine/commands/workflow/decisions.ts:2117`, `.bkit/core/engine/commands/lib.ts:1258-1280` (probed against `dist/cli.js`: invoking `decisions apply --by=manager --file=<repoB>/docs/plans/202612/logs/7-x/build-decision-1-1.md --answer=Q1=A --step=3 --reason="cross repo"` from separate bound `repoA` exited `0` and wrote `status: DECIDED` with `verified: true, assumed: false` into unbound standalone `repoB`, and `decisions answers --file=<repoB>/...` from `repoA` emitted no `flag` while running from `repoB` flagged `manager answer outside an active managed run for 7-x`, whereas `whoMayAnswerParts` at `:386-387` and `top` resolution at `:1861` already anchor on `path.dirname(file)`; cross-referenced against `docs/security.md` § Trust boundaries and `docs/architecture.md` § Environments) · **Prior:** C1-8
  - **DONE WHEN:** `decisions apply --by=manager` (`:1795`) and `decisions answers` (`:2117`) call `managedRunFor(path.dirname(file), fid)` matching `whoMayAnswerParts`, preserving linked-worktree invocations sharing one Git common directory while rejecting `--file` targets in a separate unbound standalone repository with exit `2` and zero rows written (and flagging stray cross-repo manager rows in `decisions answers`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager rejects UNPROVEN closure in an unbound standalone repo and decisions answers flags cross-repo manager rows when invoked from a separate bound managed repo sharing the same FID` fails on `managedRunFor(ctx.cwd, fid)` authorizing the write from the caller's outbox and omitting the `flag` in `decisions answers` instead of exiting `2` with zero rows written

<!-- bkit:task 2 end -->
