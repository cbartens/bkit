Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Managed-run `workflows fail` skips `scrubFailureFiles` on exit 8, 17, and 3, leaving unscrubbed credentials and local paths in tracked `{workflow}-error.md` and `{workflow}-stderr.md` files that are committed and pushed under `[skip ci]` after unstick and close
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:591` · **Goal:** in
  - **DONE WHEN:** `failVerb` runs `scrubFailureFiles` on `--error-file` and `--stderr-file` before returning `EXIT_ESCALATE_HANDOFF` (8) or throwing `EXIT_MISSING_ESCALATE_SETTING` (17) / `EXIT_NO_STATUS` (3) in the managed-run hand-off gate (still preserving the lock file, session directory, `status.jsonl`, rebase state, and tracker state untouched, and keeping `EXIT_NEXT_STEP_REFUSED` exit 6 before any write), so raw tokens, credential env values, URL passwords, private keys, and local home/checkout paths written by Failure Path step 1 can never stay unscrubbed in `docs/plans/{month}/logs/{fid}/` and be swept into Git by `commitBookkeeping` (`docs/plans/${month}/logs/${fid}/*`) or `carryLogs` (`[skip ci]` onto `dev`, bypassing CI secret scanning per `docs/security.md` § Public repo content, § Supply-Chain, § Secrets, and § PII). Take over Task 4's `workflows.integration.test.ts` test (`managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation`) to assert that credentials and local paths in `--error-file`/`--stderr-file` are scrubbed in place on exit 8 and exit 17 while lock, session directory, and `status.jsonl` remain byte-for-byte unchanged, and replace its literal 40-char `ghp_` test string with a non-matching synthetic fixture value.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log` fails on managed `workflows fail` (exit 8 and exit 17) leaving a token-shaped credential and local checkout/home path unredacted in `build-error.md` and `build-stderr.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `bkit status row` accepts `--type=allowance-granted`, allowing any caller (or a prompt-injected or mistaken agent, even in headless CI) to append `allowance-granted` rows directly and bypass `bkit counters grant`'s owner-only `maxEscalate` authorization
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/status.ts:696` · **Goal:** in
  - **DONE WHEN:** `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts` includes `"allowance-granted"`, `bkit status row` in `.bkit/core/engine/commands/workflow/status.ts` refuses `--type=allowance-granted` with `EXIT.USAGE` (2) before writing anything and directs callers to `bkit counters grant` (or `bkit decisions route`), and `.bkit/core/.bkit/workflows.md` (plus mirrors) notes that `bkit status row` refuses `allowance-granted`, closing the guardrails-allowed CLI bypass of Plan § Security & Privacy (`Role-Gated Mutation`), Plan § Success Criteria #2, and `docs/security.md` § Input validation & § Untrusted Content & Prompt Injection.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `refuses engine-only allowance-granted row type via status row` fails on `bkit status row --file=... --workflow=build --type=allowance-granted --field=point=build.escalate --field=value=2` exiting 0 and appending `allowance-granted` to `status.jsonl` instead of exiting 2 with no write

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `grantCommandFilePath` and `workflows fail` leak full absolute local checkout paths (OS username and checkout directory name) into `grantCommand` and owner `question` across linked worktrees or when `.worktrees/{fid}` exists while `status.jsonl` lives in the main checkout
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:261` · **Goal:** in
  - **DONE WHEN:** `grantCommandFilePath` (`counters.ts`) checks containment against both `checkoutRoot(cwd)` and the repository's shared `mainCheckoutRoot(cwd)` (using path-segment boundary checks rather than `rel.startsWith("..")`), emitting a relative POSIX path from `cwd` whenever `file` lies inside the same repository (main checkout or any linked worktree) so neither the OS home directory nor the checkout directory name leaks into `grantCommand` or `question` while remaining directly runnable from `cwd`; and `failVerb` (`workflows.ts:601-614`) formats `grantCommand`'s `--file` relative to the caller's working directory (or `statusLocation`'s `bookRoot` when main-checkout `status.jsonl` is paired with an existing `.worktrees/{fid}`), satisfying `docs/security.md` § PII and `.agents/rules.md` § Consumer names.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate keeps --file relative without leaking checkout root across linked worktrees` fails on `counters escalate` run inside a linked worktree against a main-checkout `status.jsonl` emitting the full absolute checkout path in `grantCommand` and `question`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout` fails on managed `workflows fail` at the escalate cap emitting the full absolute repo path in `grantCommand` and `question`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `continuedByOwnerEscalate` authorizes escalate allowance grants from stale `owner-answer` rows after the owner chose Stop (`workflow-failed`) or after a later non-escalate `owner-pause` superseded the escalate wait
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:402` · **Goal:** in
  - **DONE WHEN:** `continuedByOwnerEscalate` refuses grants when the active run already has a terminal `workflow-failed` or `workflow-done` row for `workflow` (such as after the owner replies Stop and the workflow records `owner-answer --field=by=owner` then runs `workflows fail --escalate-declined`), and checks the latest `owner-pause` across the entire active `run` (`lastPause > lastGrant && run[lastPause]?.reason === "escalate" && lastOwnerAnswer > lastPause`) rather than slicing `run.slice(0, lastOwnerAnswer)` so any later non-escalate `owner-pause` (unanswered or manager-answered) invalidates an earlier ungranted escalate `owner-answer` (per Plan § Security & Privacy `Role-Gated Mutation`, Plan § Edge Cases, and `docs/security.md` § Authorization).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause` fails on `counters grant --point=build.escalate` returning `granted: true` (exit 0) when `workflow-failed` or a later non-escalate `owner-pause` (+ `by: "manager"` answer) follows an earlier `owner-pause` (`reason: "escalate"`) + `owner-answer` (`by: "owner"`)

<!-- bkit:task 4 end -->
