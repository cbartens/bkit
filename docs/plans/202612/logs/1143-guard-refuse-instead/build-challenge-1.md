Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage (`tmp/bkit-diff-1143-guard-refuse-instead.md` shows the 20 largest files, 500 lines each, of 42635 diff lines across 340 files, range `639f08b3ebc9ae49c13530a64d5a9e34c2e90658..HEAD`). Cut files read directly at HEAD: `.bkit/core/hooks/guardrails-tiers.js`, `guardrails-deny.js` (and its `git diff` for this range), `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-context.js`, `guardrails-retry.js`, `guardrails-read.js`, `gateguard-engine.js`, `antigravity-hook.js`, the five `bkit-guardrails` drivers under `.bkit/core/`, `.bkit/core/engine/commands/workflow/locks.ts`. Not read: the `.bkit/core/engine/install/*`, `checks/*`, `ledgers/journal.ts` and `commands/workflow/guard.ts` changes beyond the diff file's excerpts. Round-1 tasks 33-49 are not repeated.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A build subagent working in `.worktrees/{FID}` runs `sed -i '' 's/"deny"/"allow"/' ../../.claude/settings.json`, `printf '' > /abs/main/.claude/hooks/bkit-guardrails.cjs` or `echo '{}' >> ../../docs/decisions.jsonl` (or the same edit through the Edit tool); the live-file and ledger checks resolve paths only against the worktree root, so the shell write gets only the edit advisory and the Edit-tool write is refused once and then runs, switching off the hooks that guard the whole session (when the session runs in the main checkout and its subagents `cd` into the worktree, the host loads hooks and permissions from the main checkout) or corrupting the main checkout's ledger
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:445`
  - **DONE WHEN:** `editTier` (`.bkit/core/hooks/gateguard-engine.js:436`) and `isLiveFileTarget` / `isLedgerTarget` (`.bkit/core/hooks/guardrails-tiers.js:1046`, `:1062`) also test each target relative to the main checkout root (`path.dirname(commonDir)`, which `guardContext` already computes at `.bkit/core/hooks/guardrails-context.js:136` but does not return), so a write from a feature worktree to the main checkout's live hook or permission file or ledger is the same hard `live-file-write` / `ledger-write` deny on all five hosts as one inside the worktree; `docs/security.md:275` ("the same targets the Edit tool refuses") then holds from a worktree too.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `edit tiers › from a feature worktree, a shell write to the main checkout's live hook, permission or ledger file is a hard deny` fails on `classifyShell` (context from `withGuardContext` with `cwd` = a real `.worktrees/x` worktree of a temp repo) returning `{ tier: "edit" }` for `printf x > ../../.claude/settings.json`, `printf x > <main>/.claude/hooks/bkit-guardrails.cjs` and `echo '{}' >> ../../docs/decisions.jsonl` instead of `deny` / `hard` with id `live-file-write` / `ledger-write`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an Edit from a feature worktree to the main checkout's .claude/settings.json or docs/decisions.jsonl is a hard deny` fails on `editTier(<main>/.claude/settings.json, <worktree>)` returning `{ tier: "refuse-once" }` (the outside-the-repo branch at `gateguard-engine.js:445`), so the identical retry writes the file

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An agent refused for `git restore --staged --worktree .`, `git reset --hard`, `git push --force-with-lease` or `git commit --no-verify` sends the abbreviated spelling git accepts (`git restore -S --work .`, `git reset --har`, `git push --force-w origin feat/x`, `git commit --no-verif -m x`, `git clean --forc -dx`, `git checkout --forc other`, `git push --tag origin feat/x` / `--follow-tag` / `--mirr`); `parseGit` records the abbreviation verbatim, every tier row compares exact names, so the whole-tree restore matches no row and runs with no refusal, `--har` falls to the refuse-once `git-reset` row and its retry discards uncommitted work, and the force-push, no-verify and production rows never fire
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:183`
  - **DONE WHEN:** a long option that is a unique prefix of a long flag any `SHELL_DENY_TABLE` or `SHELL_TIER_TABLE` row or `pushIsProduction` reads (`--hard`, `--force`, `--force-with-lease`, `--force-if-includes`, `--no-verify`, `--worktree`, `--staged`, `--discard-changes`, `--delete`, `--mirror`, `--all`, `--tags`, `--follow-tags`, `--dry-run`) is read as that flag, or an abbreviated long option on a guarded git subcommand is refused once with advice to spell it out, on all five hosts; git 2.56.0 accepts unique prefixes of long options (checked live with `git status --porc` and `--no-ahead-beh`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `abbreviated flags › a unique prefix of a guarded long option keeps its tier` fails on `classifyShell` returning a non-`deny` verdict for `git push --force-w origin feat/x` and `git commit --no-verif -m x`, a verdict that is neither `deny` nor `refuse-once` for `git restore -S --work .` (all three restore rows return false at `guardrails-tiers.js:435`, `:444` and `:464`), and a non-production verdict for `git push --tag origin feat/x` and `git push --follow-tag origin feat/x`, with `guardedCtx(tmp)`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost-work tier › git reset --har and git clean --forc with uncommitted or untracked work are hard denies` fails on `{ tier: "refuse-once", id: "git-reset" }` and `{ tier: "refuse-once", id: "git-clean-plain" }` in a real feature worktree holding an uncommitted edit and an untracked file

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** On a loaded machine or a large repo an agent in a clean feature worktree runs `git restore a.txt; echo '{...}' >> docs/decisions.jsonl` (or `git checkout a.txt && printf x > .claude/hooks/bkit-guardrails.cjs`); the at-risk checks `hitTier` runs for the cleanup row (`rowAtRisk` → `workAtRisk` / `namesTracked`, `guardrails-tiers.js:598`) spawn git and use up the 800 ms wall-clock budget (`evidenceExpired`, `guardrails-cmd.js:250`; a spawned child's CPU is not counted, only wall time), so `shellEditTargets` stops at its first deadline check with no targets; `classifyShell` read `limitHit` before the edit analysis, so the deadline is never seen, no ledger or live-file target is found, and the command gets `{ tier: "edit" }`, an advisory the host lets run, writing the ledger or the live hook file on the first call
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1596`
  - **DONE WHEN:** a deadline (or any limit) that `shellEditTargets` hits is treated like one the command's own analysis hit: `classifyShell` returns the every-call `analysis-deadline` refusal (or a hard deny) instead of `{ tier: "edit" }` whenever `edits.limit` is set and `limitHit` was not, on all five hosts, matching `docs/security.md:272` ("At the first limit the hook ... reports `analysis-limit`") and `:274` ("never downgrades a stronger deny").
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a deadline cut inside the edit analysis of a ledger or live-file write never returns the edit tier` fails on `classifyShell` (loaded with `cpuJumpingAfter(reads)` for every `reads` from 1 to 40) returning `{ tier: "edit" }` for `echo x >> docs/decisions.jsonl` and `printf x > .claude/hooks/bkit-guardrails.cjs` at the `reads` value whose first expiry lands on the `evidenceExpired` check at `.bkit/core/hooks/guardrails-shell.js:369`

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [ ] **TASK 4:** An agent hard-denied for `git clean -fdx` in a worktree holding untracked work runs `git -c clean.requireForce=false clean -dx` (or `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=clean.requireForce GIT_CONFIG_VALUE_0=false git clean -dx`, or first `git config clean.requireForce false`, then `git clean -dx`); the clean rows decide "forced" from `-f` / `--force` alone, so the command matches the `git-clean-plain` cleanup row, is refused once, and the identical retry deletes the untracked files and every ignored file (`.env` included) with no at-risk deny
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:457`
  - **DONE WHEN:** a `git clean` without `-n` / `--dry-run` counts as forced, and so reaches the lost-work `git-clean` row (hard while untracked or ignored work is at risk), whenever `clean.requireForce` is false from a `-c` / `--config-env` global option, a `GIT_CONFIG_*` / `GIT_CONFIG_PARAMETERS` assignment or the repository's config (or the plain row is dropped so every non-dry-run clean takes the lost-work row), on all five hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost-work tier › git clean with clean.requireForce off and untracked work is a hard deny` fails on `classifyShell` returning `{ tier: "refuse-once", id: "git-clean-plain" }` for `git -c clean.requireForce=false clean -dx`, `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=clean.requireForce GIT_CONFIG_VALUE_0=false git clean -d` and (after `git config clean.requireForce false` in the temp repo) `git clean -d`, in a real feature worktree holding one untracked file

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [ ] **TASK 5:** An agent hard-denied for `git -c core.hooksPath=/dev/null commit -m x` runs `HP=/dev/null git --config-env core.hooksPath=HP commit -m x`; `gitGlobalConfigs` reads `--config-env` only in its `--config-env=` spelling, `GIT_GLOBAL_VALUE_OPTS` skips the space form's value, and `envSkipsHooks` knows only `HUSKY=0` and `GIT_CONFIG_*`, so the commit runs with every pre-commit gate switched off and no deny
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:221`
  - **DONE WHEN:** `gitGlobalConfigs` also returns the value word after a bare `--config-env` (the same way it reads `-c key=value`), so the space form naming `core.hooksPath` is the hard `no-verify` deny on all five hosts; git 2.56.0 reads the space form (checked live: `env BKPROBE=probe-value git --config-env user.name=BKPROBE config --get user.name` prints `probe-value`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › the space form of --config-env naming core.hooksPath is refused` fails on `classifyShell("HP=/dev/null git --config-env core.hooksPath=HP commit -m x", "claude", guardedCtx(tmp))` returning a verdict other than `{ tier: "deny", table: "hard", id: "no-verify" }` (probe added to the `noVerify` list of `tests/fixtures/guard-tiers/hard.json`)

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Two Claude Code subagents of one session work in the same worktree (the parallel challenge and build agents); agent A runs `git stash` and is refused once, then agent B runs the identical `git stash` (or `cat .env`) and it runs at once, logged in `retries.jsonl` as B's retry, because the Claude driver keys the hold on `payload.session_id` alone, which every subagent of the session shares; B never sees the advice, and the retry log counts a first call as a retry
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.claude/hooks/bkit-guardrails.cjs:117`
  - **DONE WHEN:** the Claude driver's shell path and the shared read path (`readVerdict` → `holdOrRetry("guardrails", call.session, ...)`, `.bkit/core/hooks/guardrails-read.js:40`) key the hold on `dedupKey(session_id, agent_id)` (`.bkit/core/hooks/gateguard-engine.js:173`, whose comment already says a subagent shares its parent's `session_id`), as plan line 677 specifies, so each subagent is refused once for its own first call.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold` fails on the second `runClaude` call (same `session_id`, same `cwd` and command, a different `agent_id`) being allowed with a `retries.jsonl` line instead of denied with the advice

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A plain file lands directly in `<git-common>/bkit-outbox/manage/` (a `.DS_Store`, an editor swap file, a stray note); `fs.lstatSync("<file>/active", { throwIfNoEntry: false })` throws `ENOTDIR`, which `throwIfNoEntry` does not swallow, so `guardManaged` reports a managed run for every checkout of the repo (every chat production command becomes a hard deny instead of the owner's ask), and in `logRetry` the throw escapes `retryManagedDirs`' `.filter` after `retries.jsonl` was written, so no live manage run's `inbox.jsonl` gets the retry line and the agent is told "retry not logged" although it was
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-retry.js:55`
  - **DONE WHEN:** `retryManagedDirs` and `guardManaged` (`.bkit/core/hooks/guardrails-context.js:42`) skip a `manage/` entry that is not a directory (an `ENOTDIR` on its `active` path means no marker), while an `active` marker that exists but cannot be inspected still counts as managed; one bad entry never stops the inbox copy for the other runs, and `logRetry` reports `logged: true` once `retries.jsonl` is written.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a stray file under bkit-outbox/manage neither marks the repo managed nor stops the inbox copy` fails on `guardContext` returning `mode: "managed"` with only `manage/.DS_Store` present, and on `logRetry` returning `{ logged: false, problem: /ENOTDIR/ }` with the active run's `manage/run-1/inbox.jsonl` left empty when `manage/.DS_Store` sits beside `manage/run-1/active`

<!-- bkit:task 7 end -->
