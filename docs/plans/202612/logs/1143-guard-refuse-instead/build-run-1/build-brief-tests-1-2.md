# Brief: group 1 — Guard context, the private retry log and the hard-deny tier (tests)

Plan: Guard refuses once instead of asking Implementation Plan

## Why and what

### Context & Goals

**Workstreams:** None. This plan covers the whole of #1143; no parent design exists.

**Problem.** The shell guard (`classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`, spliced into all five hosts' guardrails hooks) and the shipped host permission files ask the owner before many commands. In Claude Code an ask rule beats auto mode and every allow rule, so a run halts until a person answers, even inside a subagent. On 2026-12-03 a `/bkit-build` subagent sat on an ask for `git stash list` for about 2h50m. Most asks guard nothing a person needs to see: workflows run in their own `.worktrees/{FID}` worktree, `git stash list` / `show` only read, and Codex already refuses an ask-tier command once and lets the identical retry run.

**Goal.** One cost-based tier model, the same on Claude, Codex, Cursor, OpenCode and Antigravity, set by owner decision `1143-guard-denies-once-instead-of-asking-manager-reviews` (`docs/decisions.jsonl`):

- **Hard deny** — skipping git hooks, any force push, privilege escalation, secrets off the machine, weakening the guard or the manager, and work that would be lost for good (decided by a `git status` check; unknown counts as at risk).
- **Production** — `main`, release tags, `gh release delete`, consumer-listed deploys and remote migrations: the only ask left, and only in a direct chat on a host that can prompt; a hard deny inside a `/bkit-*` workflow, a bkit-manage run, and on hosts that cannot prompt.
- **Refused once** — recoverable changes: the first call is refused with the reason, the identical retry in the same session runs, and the retry is logged privately for the bkit-manage manager (#260, #1073) and rolled up into one count-only `friction` row per rule.
- **Allowed** — feature-worktree cleanups with nothing to lose, `git stash list` / `show`, code-free `bkit [skip ci]` commits.

**What this plan builds on.** #1006 (`36e5b6b07`) already moved the deny, ask and secret rules into the shared hook parts `.bkit/core/hooks/shell-lex.js`, `guardrails-deny.js` and `guardrails-tiers.js`, and generates the permission-file backstop from them in `.bkit/core/engine/install/shell-permissions.ts`. This plan changes those parts and their five host drivers; it adds no second rule table.

**Standing constraints.** The prompt word ceiling (79598) and the workflow word ceiling (56692) in `scripts/gate/bkit-text-ceiling.json` are matched exactly: rule and prompt edits are word-neutral, because `pnpm bkit:text:ceiling check` fails on any total above or below its ceiling and `lower` counts only staged files, which a build step cannot stage (knowledge `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`). No consumer is named. No guarded command text goes on a Bash command line: tests read probe cases from fixture files. Subagent briefs name doc sources (`.bkit/core/.bkit/*.md`).

**Related Issues:**

- #1143 — Guard: refuse once instead of asking; manager reviews retries (OPEN) — https://github.com/cbartens/bkit/issues/1143
- #1006 — Make shell hooks own the deny, ask and secret rules (CLOSED) — https://github.com/cbartens/bkit/issues/1006
- #1019 — Git rules and the shell guard disagree: Codex, push, reset, stash (CLOSED) — https://github.com/cbartens/bkit/issues/1019
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (OPEN) — https://github.com/cbartens/bkit/issues/1073
- #764 — Map each of the five harms to the hook or deny rule that blocks it (OPEN) — https://github.com/cbartens/bkit/issues/764
- #1144 — Compact friction.jsonl to one row per friction with its count (OPEN) — https://github.com/cbartens/bkit/issues/1144
- #1079 — Feature: Ship an opt-in tracker guide and align area docs and forms (OPEN) — https://github.com/cbartens/bkit/issues/1079

---

### Narrative

An agent in a bkit run hits a risky but recoverable command. Instead of the run stopping for your prompt, the guard refuses it once with the reason, the identical retry runs, and the manager reviews every retry afterwards.

> Owner accepted this Narrative as written (Q6 A, 2026-12-03).

### Success Criteria

> The 11 bullets below are the issue's idea-shape `Success criteria` list, copied word for word; the owner kept them as they are (Q10 A, 2026-12-03). Where this plan says "success criterion N", it means the Nth bullet below.

- `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json` carry no ask rule, the five `.env` read asks #1006 kept included. Their deny rules are a backstop for the hard-deny tier only.
- The shell guard returns `ask` only for the production tier, only in a direct chat, and only on a host that can show a prompt. Inside a `/bkit-*` workflow or a bkit-manage run it never returns `ask`. The plan decides how the guard tells these apart (the workflow lock or the manager's `active` marker).
- The cross-host parity test (`.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`) has one row per command in the table above, per host, per location (feature worktree, main checkout), per state (work would be lost or not) and per context (chat, workflow, managed run).
- A refused-once command run a second time, identically, in the same session runs. A different command, or the same command from another session, is refused once again. Codex's existing hold-once code (`adviseOnceDelivery`) is reused, not copied.
- Chained and wrapped forms keep their tier, for example `git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard` and `HUSKY=0 git commit`.
- The retry log, the `inbox.jsonl` copy and the per-rule friction roll-up work as described above. No guard hook writes a committed file. A roll-up run twice over the same retries raises no count twice. #1073 builds the manager's due item and verdict on top of them.
- `bkit check` reports ask rules in local and user-level host files: `.claude/settings.local.json`, `~/.claude/settings.json`, and the matching local and user files of Cursor, OpenCode, Codex and Antigravity. A `bkit upgrade` migration removes them: git commands the tiers now cover are dropped, and stack-specific ones move to the consumer's rule list. The migration has a row in `docs/migrations.md` and a test on the old shape (two consumer repos on the owner's machine carry 7 and 4 such asks today).
- `bkit check` reports user-level host settings that undo the alignment, with the fix to make: Claude's permission mode, Codex's `approval_policy` and `approvals_reviewer`, and Antigravity's permission preset. bkit does not write those files.
- `.agents/rules.md` § Destructive git, § Other parallel agents, § Pushes, § Pre-push, § Force push and § Production merge, the subagent prompts that copy them, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md:450` describe the tiers. No text says an agent should expect an ask outside the production tier.
- `@utility-new-release` keeps merging `dev` → `main` and pushing the release tag. Both hit the owner's ask in the chat where the owner started the release. Its file says so.
- Live checks on a real host, results written into `.bkit/core/.bkit/providers.md`: a Claude subagent reaches the retry without a prompt in `acceptEdits` and in desktop `auto` mode; Antigravity in Turbo mode gets the refusal and runs the retry; and each host's handling of the production ask is recorded. If a host's own settings accept every ask without showing it (Antigravity Turbo may), that host is treated like Codex.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| The bkit-manage due item for a logged retry, the manager's stand / undo / ask-owner verdict, and the call into `rollupGuardRetries` from `bkit manage close` / `end` | No success criterion, matrix row or plan item needs it: #1143 § Success criteria says "#1073 builds the manager's due item and verdict on top of them", and the manage verbs do not exist yet. This plan delivers what they consume: the retry log, the `inbox.jsonl` copy and the exported roll-up (Tasks 2 and 15). | #1073 (WS-7 / WS-9); deferral `1143-manager-due-item-and-verdict-on-guard-retries` |
| Moving the `appendFrictionRow` `amount` option onto friction `updates` counting | #1143 § References names #1144 as a later, separate change; this plan only needs `amount` (default 1), which Task 10 adds. | #1144; deferral `1143-friction-amount-moves-onto-updates` |
| Whether a command cut at 256 KiB, or one past the parse deadline, should be judged as a whole instead of only up to the cut | No criterion or matrix row needs it: this plan only picks the tier of a limit hit (depth and length hard, deadline refused once); judging the text after a cut is a parser change with its own fail-open trade-off. | #967 follow-up; deferral `967-review-deny-parse-cut-fails-open` |
| Hardening the shared hold-once store (owner-only `0700` folder, no symlinks or special files, a size cap) | No criterion or matrix row needs it: success criterion 4 asks only that the store is reused; the store's file handling is unchanged by this plan, though all five hosts now use it. | Its own issue, or this plan by owner decision (`Suggested Scope Expansion`); deferral `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77` |
| Closing the OpenCode in-memory hold-cache finding as moot | No criterion needs a ledger close: Task 5 deletes `ocPendingHolds`, so the finding stops applying, and closing the row is the ship step's deferred sweep. | `/bkit-ship` deferred sweep; deferral `1006-make-shell-hooks-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-45` |
| A tier for computed program names (`GIT=git; $GIT push -f`) | No criterion or matrix row names it; the tier table judges literal words, and refusing a computed name is a separate guard policy. | #967 follow-up; deferral `967-review-computed-program-name` |
| Mapping each of the five harms to the tier rule that blocks it | No criterion needs it; #764 can cite the tier table once this plan lands. | #764; deferral `1143-map-five-harms-to-guard-tier-rules` |

## Where it fits

- Group 1: Guard context, the private retry log and the hard-deny tier — this group
  - TASK 1: Tell a chat from a workflow or managed run — open
  - TASK 2: Make the hold-once store report a retry, and log each retry privately — open
  - TASK 3: Move the always-refused commands into the hard-deny tier — open
- Group 2: The tier table, the refusal on all five hosts and shell secrets — next
  - TASK 4: Replace the ask table with the tier table — open
  - TASK 5: Refuse once through the shared hold-once store on all five hosts — open
  - TASK 6: Put secret reads and off-allowlist fetches into the tiers — open
- Group 3: Lost work, feature-worktree cleanups, the Read tool and friction counts — later
  - TASK 7: Check for work that a destructive git command would lose — open
  - TASK 8: Let feature-worktree cleanups run, and refuse main-checkout changes once — open
  - TASK 9: Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools — open
  - TASK 10: Let one friction row count several recurrences — open
- Group 4: Production, consumer rules and edit tiers — later
  - TASK 11: Keep the one ask for production, and only in a chat on a prompting host — open
  - TASK 12: Read the consumer's own production and refused-once lists — open
  - TASK 13: Guard edits to live hook and permission files, ledgers and workflows — open
- Group 5: Permission files, the guard command, the migration and the tier matrix — later
  - TASK 14: Ship permission files with no ask rule, and prune the old asks from existing installs — open
  - TASK 15: Add `bkit guard retries` and the friction roll-up — open
  - TASK 16: Migrate ask rules out of repo-local host files on `bkit upgrade` — open
  - TASK 17: Add the cross-host tier matrix — open
- Group 6: `bkit check`, rule wording, docs, live checks and the rebuild — later
  - TASK 18: Report local and user-level asks and alignment-breaking user settings in `bkit check` — open
  - TASK 19: Rewrite the git rules for the tiers and sync the shared wording — open
  - TASK 20: Describe the tiers in the host, catalog, security and release docs — open
  - TASK 21: Run the live host checks and record them — open
  - TASK 22: Rebuild `dist/`, re-render the mirrors and refresh the graph — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Tell a chat from a workflow or managed run
  - **CREATE:** `.bkit/core/hooks/guardrails-context.js`: `withGuardContext` and `guardContext` — FID slug check, `GIT_DIR` / `GIT_WORK_TREE` / `GIT_INDEX_FILE` removed from each git spawn, one `git rev-parse` with a 2 s timeout, the main-checkout lock rule (Q1 A), the fail-open default (`Reuse Inventory` reason (a))
  - **CREATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`: Integration suite with a real temp git repo, one linked worktree under `.worktrees/{FID}` and an isolated `TMPDIR`
  - **UPDATE:** `HOOK_SOURCES` in `.bkit/core/engine/tools/instructions-sources.ts`: adds `.bkit/core/hooks/guardrails-context.js`
  - **UPDATE:** `.bkit/instructions.md`: `## Hook Text` holds every message the new part emits
  - **UPDATE:** `slop-scan.config.json`: the `defensive.empty-catch` override lists `.bkit/core/hooks/guardrails-context.js` with a `_reason` naming the fail-open contract
  - **READ:** `hookContext` in `.bkit/core/hooks/guardrails-cmd.js`: the `cwd` / `root` input
  - **READ:** `workflowLockLive` in `.bkit/core/engine/commands/workflow/locks.ts`: the `docs/plans/{month}/logs/{fid}/.lock` shape
  - **READ:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: the `manage/{PARENT_FID}/active` marker
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/testing.md`: § Where tests live, § Which tier does a behaviour need?
  - **DEPENDS ON:** none
  - **DONE WHEN:** `guardrails-context.js` exists with both functions and every catch in it is an empty commented catch that returns the fail-open default; the seven tests below pass; `.bkit/core/engine/tools/instructions-sources.test.ts` passes; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a linked worktree whose FID holds a workflow lock is workflow context` fails on the mode being "chat" instead of "workflow"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a live lock whose FID has no worktree makes the main checkout workflow context` fails on the main checkout reporting "chat" while the lock lives
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › any manage active marker makes every checkout a managed run` fails on the main checkout reporting "chat" instead of "managed"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › an unreadable manage active marker counts as a managed run` fails on a marker the hook cannot read leaving the mode at "chat"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a path segment that is not a canonical FID slug yields no FID` fails on `fid` holding the raw segment instead of null
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs` fails on the context reporting the common dir of the repository `GIT_DIR` points at
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a failed context lookup falls back to chat in a feature worktree` fails on the lookup error escaping the part instead of the "chat" default

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Make the hold-once store report a retry, and log each retry privately
  - **UPDATE:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: return `{ decision, delivered, retried, storeError }`; `retried` is true only on the pending-digest branch; on every store-error branch `retried` is false and `storeError` is true
  - **CREATE:** `.bkit/core/hooks/guardrails-retry.js`: `redactCommand`, `logRetry` (its catch returns `{ logged: false, problem }`) and `holdOrRetry` (`Reuse Inventory` reason (a))
  - **CREATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: in-process Unit suite that concatenates the hook parts as a rendered hook does and runs them with Node's `require` passed in
  - **CREATE:** `tests/fixtures/guard-tiers/refuse-once.json`: the probe commands this task's tests run; it holds no default-branch push, so Task 11's production rows never contradict it
  - **UPDATE:** `HOOK_SOURCES` in `.bkit/core/engine/tools/instructions-sources.ts`: adds `.bkit/core/hooks/guardrails-retry.js`
  - **UPDATE:** `.bkit/instructions.md`: `## Hook Text` gains the `retry not logged` note
  - **UPDATE:** `slop-scan.config.json`: the `defensive.empty-catch` override lists `.bkit/core/hooks/guardrails-retry.js` with a `_reason`
  - **READ:** `guardContext` in `.bkit/core/hooks/guardrails-context.js`: the `commonDir`, `fid` and manage markers the line and the inbox copy use (Task 1)
  - **READ:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: the `<git-common>/bkit-outbox` path the hook must match
  - **READ:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts`: how the parts are loaded outside a host
  - **READ:** `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`: the `inbox.jsonl` `{at, worker, fid, line}` shape
  - **READ:** `docs/data-schema.md`: § Private outbox records
  - **READ:** `docs/security.md`: § Secrets
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `adviseOnceDelivery` returns the four fields; `guardrails-retry.js` exists with the three functions and no catch whose only action is a log; the nine tests below pass; the existing `antigravity deny-once delivery — retry folder` tests in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` still pass; `.bkit/core/engine/tools/instructions-sources.test.ts` passes; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hold-once › an identical retry in the same session is allowed and marked retried` fails on the result carrying no `retried` flag
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hold-once › a different command or another session is refused again` fails on a second session's first call being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `redactCommand › replaces tokens, KEY=value values and URL credentials` fails on a secret surviving where "[redacted]" is expected, a URL password holding `/` included
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a retry from a linked worktree appends one 0600 line under the git common dir` fails on no `retries.jsonl` existing under the common dir
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › an active manage run gets the line in its inbox.jsonl` fails on the inbox file staying empty
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a failed write leaves the retry running` fails on the retry being refused, or its reason lacking "retry not logged", when the outbox folder is read-only
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › an unusable hold-once store lets the call run and records store-error` fails on the call being refused or the line lacking "store-error"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › two processes appending at once never interleave lines` fails on a `retries.jsonl` line that does not parse as one JSON object
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a refusal and its retry change no tracked file` fails on `git status --porcelain` listing a file after the retry

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Move the always-refused commands into the hard-deny tier
  - **UPDATE:** `SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js`: `force-push` drops `leaseFlag` and covers `--force-if-includes`; new rows `no-verify`, `privileged`, `package-publish`, `gh-repo-delete`, `text-ceiling-raise`, `manage-end`, each with an `id`
  - **UPDATE:** `SHELL_ASK_TABLE` in `.bkit/core/hooks/guardrails-tiers.js`: the rows that moved to the deny table are removed
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: a hard verdict keeps the `deny` decision the drivers read today and carries `table: "hard"` and the rule `id`
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: the hard-deny text names the rule id and says no retry runs it
  - **UPDATE:** `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts`: the two `--force-with-lease` ask overrides are deleted
  - **UPDATE:** `verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts`: maps a verdict by its `table` tier (`hard` → deny; every other tier keeps today's ask or allow mapping until Task 14)
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts`: lease, publish, `sudo` and `--no-verify` representatives expect `deny`
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: the `git push --force-with-lease*` ask assertion and the lease OpenCode keys expect the hard deny
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the `permissions-parity` `SHELL_GATES` rows for `sudo` (:649), publish (:651-653), the lease push (:704) and `--no-verify` (:727-730), and the lease push ask test (:1024), expect deny
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: `denies git push --force (asks on --force-with-lease)` (:43-49) and the `sudo` / `doas` asks (:418-423) expect deny
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` lease line (:3680) expects deny
  - **UPDATE:** `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`: the repo `.claude/settings.json` check (:21-29) expects `Bash(sudo:*)` under `deny` after the re-render
  - **UPDATE:** `.bkit/instructions.md`: the hard-deny text under `## Hook Text` and the changed deny rows under `## Permissions`
  - **CREATE:** `tests/fixtures/guard-tiers/hard.json`: the hard-tier probe commands
  - **READ:** `docs/security.md`: § Trust boundaries
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `leaseFlag` no longer appears in `.bkit/core/hooks/guardrails-deny.js`; the seven tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (its T6 mirror tests included), `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › a --force-with-lease push is refused on every call` fails on the lease push getting an ask instead of "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › a --force-if-includes push is refused on every call` fails on the push getting an ask or being allowed instead of "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused` fails on any of the four getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › sudo and doas are refused` fails on `sudo` getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › publish, gh repo delete, text ceiling raise and manage end are refused` fails on `bkit manage end` being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › root deletes and root chmod are refused` fails on the verdict carrying no rule `id` for the retry log and friction key
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts` fails on any host still returning ask (rewrites the existing `… returns ask across all five hosts` test)

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A linked worktree whose FID holds a live workflow `.lock` in the main checkout is workflow context | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A live workflow lock whose FID has no `.worktrees/{FID}` folder makes the main checkout workflow context | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| Any manage `active` marker in the git common dir makes every checkout a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| An unreadable manage `active` marker counts as a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A `.worktrees/` path segment that is not a canonical FID slug yields no FID and no lock path | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| Inherited `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE` are stripped before the guard runs git | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A failed context lookup falls back to chat in a feature worktree | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| A retry of the identical command in the same session is allowed and marked `retried` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| A different command, or the same command from another session, is refused again | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Redaction removes tokens, `KEY=value` assignments and URL credentials from the logged command | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| A retry appends one owner-only (`0600`) line to `<git-common>/bkit-outbox/guard/retries.jsonl` from a linked worktree | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| While a manage `active` marker exists, the retry line is also copied to that run's `inbox.jsonl` in the #260 `{at, worker, fid, line}` shape | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| A failed retry-log write leaves the retry running and returns the `retry not logged` note | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| An unreadable or unwritable hold-once store lets the call run and the retry line records `hold: "store-error"` | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| Two processes appending to `retries.jsonl` at once never interleave lines | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| A refusal and its retry leave no change in the checkout's tracked files (no guard hook writes a committed file) | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 2 |
| A `--force-with-lease` push is a hard deny on every call | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A push with `--force-if-includes` is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `HUSKY=0`, `git -c core.hooksPath=…`, `--no-verify` and `commit -n` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `sudo` and `doas` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `npm publish`, `gh repo delete`, `bkit:text:ceiling raise` and `bkit manage end` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| `rm -rf` on `/`, `~` or `$HOME` and `chmod -R 777 /` are hard denies | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 3 |
| A package publish with leading directory or filter flags is a hard deny on all five hosts (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Recoverable git commands (`git reset` outside a safe feature-worktree case, `rebase -i`, `filter-branch`, `stash pop` / `apply`, plain `push`, `gh pr close`, `bkit tests jump`) are refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Global installs, `git config --global`, raw shared-stack commands and broad process kills are refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| `git stash list` / `show` are allowed anywhere | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A commit whose message carries `bkit [skip ci]` is not refused (Q9 B) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Chained and wrapped forms keep their tier (`git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard`, `HUSKY=0 git commit`) | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A command whose parse hits the depth or length limit is a hard deny with split advice | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| A command whose parse runs past the deadline is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Claude Code refuses a refused-once command, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Codex refuses once through `adviseOnceDelivery`, then runs the identical retry (rewrites the existing Codex ask-tier block) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Cursor refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| Antigravity refuses once, then runs the identical retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| OpenCode refuses once through the shared store, then runs the identical retry (rewrites the existing OpenCode hold-once test) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| `bkit tests jump` is refused once on every host (existing test, rewritten from Codex deny / ask elsewhere) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| A command the lexer cannot fully analyse is a hard deny on every host (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |
| `curl` / `wget` to an off-allowlist host is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| Sending a `.env` file or its values off the machine is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| A shell read of a `.env` file is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| A private-key content read is a hard deny on every host | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| The installed Claude hook hard-denies env-wrapped `git reset --hard` and refuses `cat .env` once (existing test, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| The wrapper tables keep each wrapped command's tier on every host (existing tables, rewritten from ask) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| A private-key content read is a hard deny on all five hosts (existing block, rewritten from Codex and OpenCode only) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| A Codex `.env` shell read is refused once (existing advisory test, rewritten) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| `git reset --hard` over uncommitted work is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| `git reset --hard` on a clean feature worktree is allowed | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| `git reset --hard` on a clean main checkout is refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| A failed or timed-out `git status` check counts as work at risk | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| `git branch -D` is a hard deny unless the branch is merged or pushed, then refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| Single-file `git restore` of a modified path is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| A forced `git clean -x` / `-X` counts as at risk even on a clean tree | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| Plain `git reset` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `git restore` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `git clean` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `git stash push` in a feature worktree with nothing to lose runs | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| In the main checkout, a branch switch, `git stash push` and plain `git reset` / `restore` / `clean` are refused once | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| `bkit decisions apply --by=owner` is a hard deny in a managed run only | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 8 |
| Claude Code refuses a `.env` Read once, then allows the retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| Cursor and Antigravity refuse a `.env` read once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| OpenCode refuses a `.env` read and an off-allowlist `webfetch` once | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| The production tier covers pushes to the default branch, `v*` tag pushes, `gh pr merge` and `gh release delete` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| A bare `git push` with an unresolved branch and `git push --all` / `--mirror` / `--tags` are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| `git push origin feat/x` from a branch that tracks `main` is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| A `{{DEFAULT_BRANCH}}` rendered as an empty string reads as `main` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| No verdict is `ask` unless the tier is production, the context is chat and the host can prompt | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| Claude Code asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Cursor asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Codex, OpenCode and Antigravity deny production with the advice to use a host that can prompt | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Consumer `bkit.guard.production` and `bkit.guard.refuseOnce` rules join their tiers, and the stricter tier wins | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| A malformed `bkit.guard` falls back to the shipped tiers | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| A shell redirect into a ledger file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 13 |
| The tier matrix: one row per command × host × location × state × context | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |

### Planned tests that already exist

- TASK 3 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1119`; update that test in place: add expectations, never remove or loosen one
