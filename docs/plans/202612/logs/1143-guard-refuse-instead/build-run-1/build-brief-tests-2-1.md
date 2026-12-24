# Brief: group 2 — The tier table, the refusal on all five hosts and shell secrets (tests)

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

- Group 1: Guard context, the private retry log and the hard-deny tier — done
  - TASK 1: Tell a chat from a workflow or managed run — done
  - TASK 2: Make the hold-once store report a retry, and log each retry privately — done
  - TASK 3: Move the always-refused commands into the hard-deny tier — done
- Group 2: The tier table, the refusal on all five hosts and shell secrets — this group
  - TASK 4: Replace the ask table with the tier table — open
  - TASK 5: Refuse once through the shared hold-once store on all five hosts — open
  - TASK 6: Put secret reads and off-allowlist fetches into the tiers — open
- Group 3: Lost work, feature-worktree cleanups, the Read tool and friction counts — next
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

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Replace the ask table with the tier table
  - **UPDATE:** `SHELL_ASK_TABLE` in `.bkit/core/hooks/guardrails-tiers.js`: renamed `SHELL_TIER_TABLE`; each row gains `id` and `tier`; `git stash list` / `show` rows are `allow`; lost-work rows (`reset --hard`, `checkout -- .`, `restore .`, forced `clean`, `worktree remove --force`, `branch -D`, `stash drop` / `clear`) read `ctx.workAtRisk`, and an absent one counts as at risk, so they are `hard` until Task 7 adds the `git status` check; plain `reset` / `restore` / `clean` / `stash push` rows are `refuse-once` while work counts as at risk (Task 8 adds the feature-worktree case)
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: takes `ctx` per the `ctx` contract and returns `hard` / `refuse-once` verdicts with `table`; the analysis-limit branch returns `hard` with split advice for a `depth` or `commandBytes` limit and `refuse-once` for a `deadline` limit; a commit carrying `bkit [skip ci]` gets no rule; the Codex-only `tests jump` branch is deleted
  - **DELETE:** `gitAskRule` in `.bkit/core/hooks/guardrails-tiers.js`: replaced by the tier lookup
  - **DELETE:** `shellAskRule` in `.bkit/core/hooks/guardrails-tiers.js`: replaced by the tier lookup
  - **DELETE:** `askRule` in `.bkit/core/hooks/guardrails-tiers.js`: replaced by the tier lookup
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: the refuse-once text says an identical retry in this session runs and is logged for review
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: a `refuse-once` verdict takes the path today's `ask` verdict takes, until Task 5
  - **UPDATE:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: a `refuse-once` verdict takes today's hold path, until Task 5
  - **UPDATE:** `decideShell` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: a `refuse-once` verdict takes today's `ask` path, until Task 5
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: a `refuse-once` verdict takes today's hold path, until Task 5
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: a `refuse-once` verdict takes today's `ocPendingHolds` path, until Task 5
  - **UPDATE:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts`: reads `SHELL_TIER_TABLE`
  - **UPDATE:** `verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts`: `refuse-once` → ask while the generator still writes ask rows (until Task 14); `lost-work` and `allow` → no row
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts`: lost-work representatives expect no row; `git stash list` expects allow
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: the generated ask rows for lost-work and allowed commands are gone
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: `ASK on git stash list` (:1010) expects allow; the `bkit tests jump asks … denied on codex` test (:1089) expects the same verdict on every host; the lost-work `SHELL_GATES` rows expect deny
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: `git reset --hard HEAD~1` (:88-90) expects deny; `bkit tests jump asks` (:429) keeps the ask path until Task 5
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: the `git reset --hard` case (:133-135) expects deny
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the `#1006` test's env-wrapped `git reset --hard` lines (:3682-3683) expect no ask row
  - **UPDATE:** `.bkit/instructions.md`: the refuse-once text under `## Hook Text` and the changed rows under `## Permissions`
  - **UPDATE:** `tests/fixtures/guard-tiers/refuse-once.json`: the recoverable git and shell commands, with no default-branch push
  - **READ:** `evidenceExpired` in `.bkit/core/hooks/guardrails-cmd.js`: the `deadline` limit
  - **READ:** `.bkit/core/.bkit/providers.md`: § Hooks, § Codex CLI — three deviations
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `SHELL_ASK_TABLE`, `askRule`, `gitAskRule` and `shellAskRule` no longer appear under `.bkit/core/` (`git grep` finds none); the seven tests below pass; `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (without its T6 mirror tests, which Task 6's re-render settles) pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuse-once tier › recoverable git commands are refused once` fails on `git rebase -i HEAD~2` getting an ask instead of "refuse-once"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once` fails on `git config --global` being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `allow tier › git stash list and show are allowed anywhere` fails on `git stash list` getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `allow tier › a bkit [skip ci] commit is not refused` fails on the code-free `bkit [skip ci]` commit getting a refusal
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained and wrapped forms keep their tier` fails on `git stash list; git stash drop` taking the first command's tier
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a command past the analysis limit is a hard deny with split advice` fails on a depth or length limit hit being an ask instead of "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a command past the parse deadline is refused once` fails on a deadline hit being "hard" or an ask instead of "refuse-once"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Refuse once through the shared hold-once store on all five hosts
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: requires `node:crypto`; splices `guardrails-context.js`, `guardrails-retry.js` and `antigravity-hook.js`; calls `withGuardContext` once; `refuse-once` → `holdOrRetry`
  - **UPDATE:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: splices `guardrails-context.js` and `guardrails-retry.js`; calls `withGuardContext`; the hold path goes through `holdOrRetry`; the signature resolves `cwd` with `path.resolve`
  - **UPDATE:** `decideShell` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: requires `node:crypto`; splices the three parts; calls `withGuardContext`; `refuse-once` → `holdOrRetry` deny
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: splices `guardrails-context.js` and `guardrails-retry.js`; calls `withGuardContext`; the ask tier becomes `holdOrRetry`
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: imports `node:fs`, `node:os` and `node:crypto`; splices the three parts; calls `withGuardContext`; `refuse-once` → `holdOrRetry`
  - **DELETE:** `ocPendingHolds` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: the in-memory copy of the hold-once store
  - **DELETE:** `OC_HOLD_MAX` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: its size cap
  - **DELETE:** `OC_RETRY_SUFFIX` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: its retry line, replaced by `AG_RETRY_SUFFIX`
  - **DELETE:** `holdOnceKey` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: its key builder
  - **UPDATE:** `.bkit/core/hooks/antigravity-hook.js`: the header comment names all five drivers as users
  - **UPDATE:** `HOOK_SOURCES` in `.bkit/core/engine/tools/instructions-sources.ts`: adds `.bkit/core/hooks/antigravity-hook.js`
  - **UPDATE:** `.bkit/instructions.md`: `## Hook Text` drops the `OC_RETRY_SUFFIX` entry and holds the `AG_RETRY_SUFFIX` text
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: the ask-tier cases, `bkit tests jump asks` (:429) included, expect the refusal and the allowed identical retry
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: `hands the ask tier to Antigravity's own approval prompt` (:124-126) expects the refusal and the allowed identical retry
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the ask-tier command tests (:1198-1213) and `undeclared host: Cursor/opencode ask` (:1514) expect the refusal
  - **READ:** `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js`: the hold-once store and its lock wait
  - **READ:** `.bkit/core/.bkit/providers.md`: § Hooks, § Codex CLI — three deviations
  - **DEPENDS ON:** 1, 2, 4
  - **DONE WHEN:** `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX` and `holdOnceKey` no longer appear under `.bkit/core/` (`git grep` finds none); every guardrails driver splices `guardrails-context.js` and `guardrails-retry.js`; the seven tests below pass; `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (without its T6 mirror tests, which Task 6's re-render settles) pass; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses, then runs the identical retry` fails on the first call returning `permissionDecision` ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry` fails on the retry writing no retry-log line (rewrites the existing `guardrails ask tier on Codex — held once, then the identical retry passes` block)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Cursor refuses, then runs the identical retry` fails on the first call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Antigravity refuses, then runs the identical retry` fails on the first call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — OpenCode refuses through the shared store, then runs the identical retry` fails on the hold living in process memory, so a reloaded plugin refuses the retry (rewrites the existing `holds env-wrapped git reset --hard and cat .env once` test)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `bkit tests jump is refused once on every host` fails on Codex denying it while other hosts ask (rewrites the existing `is deny for codex and ask elsewhere` test)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `a command the lexer cannot fully analyse is a hard deny on every host` fails on any host returning ask (rewrites the existing `… returns ask on every host instead of passing` test)

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Put secret reads and off-allowlist fetches into the tiers
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: unlisted `curl` / `wget` → `refuse-once`; a shell read of a `.env` file → `refuse-once`; a command that sends a `.env` file or its values off the machine → `hard`; a private-key content read → `hard` on every host (the Codex / OpenCode-only branch is deleted)
  - **UPDATE:** `secretFileKind` in `.bkit/core/hooks/guardrails-tiers.js`: env versus key file, for the tier choice
  - **UPDATE:** `shellSecretRead` in `.bkit/core/hooks/guardrails-tiers.js`: returns the tier the verdict uses
  - **UPDATE:** `privateKeyContentRead` in `.bkit/core/hooks/guardrails-tiers.js`: applies on every host
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the `SHELL_GATES` `.env` read rows (:747-751) and `an OpenCode shell fetch asks` (:1716) expect the refusal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: the `cat .env` cases and their redirect forms (:453-464) expect the refusal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: the secret read cases (:148-156) expect the refusal
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: the private-key and `.env` shell rows match the new tiers
  - **UPDATE:** `.bkit/instructions.md`: the secret and fetch texts under `## Hook Text`
  - **CREATE:** `tests/fixtures/guard-tiers/secret.json`: the secret and fetch probe commands
  - **READ:** `docs/security.md`: § Secrets, § Untrusted Content & Prompt Injection
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the ten tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (its T6 mirror tests included), `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/install/shell-permissions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `fetch tier › curl to an off-allowlist host is refused once` fails on the verdict being an advisory instead of "refuse-once"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › sending a .env file off the machine is a hard deny` fails on the upload being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › a shell read of a .env file is refused once` fails on the read getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › a private-key content read is a hard deny on every host` fails on the Claude host getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once` fails on the hook still returning ask for either command (rewrites the existing `returns ask permissionDecision for env-wrapped git reset --hard and cat .env` test)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` fails on a wrapped `git reset --hard` or key read still expecting ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` fails on a wrapped `.env` read still expecting ask, or allow on Codex
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts` fails on a wrapped key read expecting ask outside Codex and OpenCode
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `private-key shell reads are a hard deny on all five hosts` fails on Claude, Cursor or Antigravity returning ask (rewrites the existing `private-key shell reads — Codex and OpenCode deny a content read, other hosts ask` block)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook refuses an .env read once` fails on the read passing with only an advisory (rewrites the existing `the Codex hook keeps an .env read advisory` test)

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Tell a chat from a workflow or managed run — `.bkit/core/hooks/guardrails-context.js`, `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `slop-scan.config.json`
- TASK 2 (group 1, done): Make the hold-once store report a retry, and log each retry privately — `.bkit/core/hooks/guardrails-retry.js`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `tests/fixtures/guard-tiers/refuse-once.json`, `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `slop-scan.config.json`
- TASK 3 (group 1, done): Move the always-refused commands into the hard-deny tier — `tests/fixtures/guard-tiers/hard.json`, `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`, `.bkit/instructions.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A retry of the identical command in the same session is allowed and marked `retried` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| A different command, or the same command from another session, is refused again | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| Redaction removes tokens, `KEY=value` assignments and URL credentials from the logged command | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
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

- TASK 6 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:969`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:989`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1011`; update that test in place: add expectations, never remove or loosen one
