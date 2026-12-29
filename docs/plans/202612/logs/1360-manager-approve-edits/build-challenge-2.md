Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `whoMayAnswer` still unlocks `--by=manager` `Fix now` on untasked `CHALLENGE` overflow items titled with `Sensitive files` and on `Sensitive files`-titled hard blockers using alternate markdown `Fixable` or `Class` markers
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1299` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/open-decision.ts:1299` gates unresolved `CHALLENGE` refusal on `(isUnresolvedChallenge && task !== null)` instead of `isUnresolvedChallenge`, letting untasked `CHALLENGE` overflow items titled `{id} [{loc}] — Sensitive files` (`task === null`, `block === undefined`, per `.bkit/core/workflows/bkit-build.md:243`) reach `{ by: "manager", point: "workflow:build.sensitive-file" }` at line 1304; `.bkit/core/engine/commands/workflow/open-decision.ts:1241` (`OTHER_HARD_BLOCKER`) matches `\bFixable:(?:\*\*)?\s*false\b|\bClass:(?:\*\*)?\s*architectural\b`, missing `**Fixable**: false`, ``Fixable: `false` ``, `**Class**: architectural`, and ``Class: `architectural` `` (cross-checked against `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority `workflow:build.hard-blocker-accept` and `docs/security.md` § Input validation) · **Prior:** C1-7
  - **DONE WHEN:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts` treats every `isUnresolvedChallenge` item as `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` regardless of `task` (removing `&& task !== null`), and `OTHER_HARD_BLOCKER` matches colon-outside-bold and backticked `Fixable: false` and `Class: architectural` forms, so both `whoMayAnswer` and `decisions apply --by=manager` refuse them with exit 7 (`EXIT_OWNER_ONLY`) and write nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only` fails on `whoMayAnswer` returning `{ by: "manager", point: "workflow:build.sensitive-file" }` instead of `{ by: "owner", point: "workflow:build.hard-blocker-accept" }`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `validateEvidence` with `ownerOnly = true` accepts `--evidence=docs/decisions.jsonl:{line}` pointing to `decided.by: "agent"` or `SUPERSEDED` rows, bypassing `hasOwnerDecisionKey` enforcement in `decisions apply --by=manager` and `decisions record --by=manager`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:914` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:914-944` handles the `{path}:{line}` branch before `if (ownerOnly)` at line 945 without checking the target ledger row when `realRel` resolves to `docs/decisions.jsonl`, so citing a line number in the append-only decision ledger accepts `ACTIVE` `decided.by: "agent"` rows (verified on `docs/decisions.jsonl:915`) and `SUPERSEDED` or non-owner rows (verified on `docs/decisions.jsonl:4`) where `hasOwnerDecisionKey` at line 801 returns `false` (cross-checked against `docs/security.md` § Input validation and `.bkit/core/.bkit/jsonl.md` § Read Idiom) · **Prior:** C1-10
  - **DONE WHEN:** When `ownerOnly` is `true` and `realRel` normalizes to `docs/decisions.jsonl`, `validateEvidence` parses the referenced line and verifies it is a `kind: "decision"` row with `decided.by === "owner"` whose `key` folds in `docs/decisions.jsonl` to an `ACTIVE` `decided.by === "owner"` winner matching that row's `ts`, refusing agent-decided, malformed, legacy non-owner, and superseded or outdated ledger lines with exit 2 and nothing written in both `decisions apply --by=manager` and `decisions record --by=manager`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows` fails on `decisions apply --by=manager` and `decisions record --workflow=debug --by=manager` exiting `0` instead of exit `2` when `--evidence` cites an agent-decided or superseded line of `docs/decisions.jsonl`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `decisions apply --by=manager` reads outside-checkout files via `pauseOf(file)` before `assertInsideCheckout` and never checks the sibling `status.jsonl` written by `appendRow` for symlink escape (and `decisions answers` resolves `managedRunFor` on the unresolved symlink directory)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1882` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:1745` calls `pauseOf(file)` (reading `file` and its sibling `status.jsonl`) before `assertInsideCheckout(file, targetDir)` runs at line 1882; line 1882 checks only `file` (`build-decision-*.md`) and not the sibling `status.jsonl` actually written by `appendRow` at line 523 (`appendStatusRows(path.join(path.dirname(abs), "status.jsonl"), ...)`); and `decisions answers` at lines 2180-2191 calls `managedRunFor(targetDir, fid)` on the unresolved `path.dirname(file)` instead of the realpath checkout (cross-checked against `docs/security.md` § Input validation, requiring rejection of outside-checkout paths and symbolic link escapes with exit 2 before input reads or effects) · **Prior:** C2-9
  - **DONE WHEN:** `decisions apply --by=manager` runs `assertInsideCheckout` on both `file` and its sibling `status.jsonl` before `pauseOf(file)` reads either file (exiting 2 with nothing written on any outside-checkout path or symlink escape), and `decisions answers` resolves `fs.realpathSync` on `file` and its sibling `status.jsonl` before checking `managedRunFor` against the resolved target checkout (flagging any manager row whose resolved file escapes the bound checkout)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf` fails on `decisions apply --by=manager` exiting `0` and appending to an external symlinked `status.jsonl` and exiting `3` instead of `2` on an outside-checkout file beside a malformed `status.jsonl`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `findGroup4DelegationViolations` still scrubs a flat global 9-phrase `PERMITTED_CARRIED_OUT_DECISION_PHRASES` list — including an unqualified phrase and an orphaned Round 1 debug phrase omitting secrets and engine enforcement — across all five points in `CARRIED_OUT_DECISION_POINTS`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143-153` and `:693-697` scrub all nine phrases in `PERMITTED_CARRIED_OUT_DECISION_PHRASES` against every point in `CARRIED_OUT_DECISION_POINTS`, including the orphaned Round 1 debug phrase at line 149 (confirmed absent from `.bkit/core/workflows/` and `.bkit/core/prompts/` via `git grep -n -F`) and the unqualified phrase `"recorded owner or manager carried-out-decision answer"` at line 147, letting orphaned or cross-point delegation wording pass the Group 4 authority audit (cross-checked against `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority) · **Prior:** C2-12
  - **DONE WHEN:** `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) in `CARRIED_OUT_DECISION_POINTS` that own it and removes the orphaned Round 1 debug phrase at line 149, so orphaned or cross-point delegation phrases fail `findGroup4DelegationViolations`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `findGroup4DelegationViolations rejects orphaned debug phrasing and cross-point carried-out-decision phrases on other sensitive-file surfaces` fails on `findGroup4DelegationViolations` returning `[]` for the orphaned Round 1 debug phrase on `workflow:debug.sensitive-file` and for `"recorded owner or manager carried-out-decision answer"` on `rule:sensitive-files`

<!-- bkit:task 4 end -->
