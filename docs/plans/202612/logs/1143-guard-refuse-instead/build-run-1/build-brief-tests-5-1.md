# Brief: group 5 — Permission files, the guard command, the migration and the tier matrix (tests)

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
- Group 2: The tier table, the refusal on all five hosts and shell secrets — done
  - TASK 4: Replace the ask table with the tier table — done
  - TASK 5: Refuse once through the shared hold-once store on all five hosts — done
  - TASK 6: Put secret reads and off-allowlist fetches into the tiers — done
- Group 3: Lost work, feature-worktree cleanups, the Read tool and friction counts — done
  - TASK 7: Check for work that a destructive git command would lose — done
  - TASK 8: Let feature-worktree cleanups run, and refuse main-checkout changes once — done
  - TASK 9: Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools — done
  - TASK 10: Let one friction row count several recurrences — done
- Group 4: Production, consumer rules and edit tiers — done
  - TASK 11: Keep the one ask for production, and only in a chat on a prompting host — done
  - TASK 12: Read the consumer's own production and refused-once lists — done
  - TASK 13: Guard edits to live hook and permission files, ledgers and workflows — done
- Group 5: Permission files, the guard command, the migration and the tier matrix — this group
  - TASK 14: Ship permission files with no ask rule, and prune the old asks from existing installs — open
  - TASK 15: Add `bkit guard retries` and the friction roll-up — open
  - TASK 16: Migrate ask rules out of repo-local host files on `bkit upgrade` — open
  - TASK 17: Add the cross-host tier matrix — done
- Group 6: `bkit check`, rule wording, docs, live checks and the rebuild — next
  - TASK 18: Report local and user-level asks and alignment-breaking user settings in `bkit check` — open
  - TASK 19: Rewrite the git rules for the tiers and sync the shared wording — open
  - TASK 20: Describe the tiers in the host, catalog, security and release docs — open
  - TASK 21: Run the live host checks and record them — open
  - TASK 22: Rebuild `dist/`, re-render the mirrors and refresh the graph — open
- Group 7: Planned tests the build took over — later
  - TASK 23: Take over `lost work › single-file restore of a modified path is a hard deny` from TASK 7 — open
  - TASK 24: Take over `lost work › a forced git clean -x or -X counts as at risk on a clean tree` from TASK 7 — open
  - TASK 25: Take over `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` from TASK 8 — open
- Group 8: Planned tests the build took over — later
  - TASK 26: Take over `readBkitConfig › reads bkit.guard and reports a malformed value` from TASK 12 — open
  - TASK 27: Take over `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` from TASK 12 — open

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Ship permission files with no ask rule, and prune the old asks from existing installs
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: `permissions.ask` removed, the five `Read(./.env…)` rows included
  - **UPDATE:** `.bkit/shared/.opencode/opencode.json`: `permission.read` loses the `*.env` / `*.env.*` asks; `permission.webfetch` becomes `"allow"`; `permission.bash` loses the `curl *` / `wget *` asks
  - **UPDATE:** `buildClaudeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: deny rows from the hard tier only, plus the permission-mode tool deny; no ask rows
  - **UPDATE:** `renderClaudeSettingsJson` in `.bkit/core/engine/install/shell-permissions.ts`: writes no `permissions.ask`
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: deny globs only
  - **UPDATE:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts`: exposes no ask table
  - **UPDATE:** `verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts`: `refuse-once` and `production` → no row
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts`: no representative expects ask
  - **DELETE:** `appendOpencodeAskEntries` in `.bkit/core/engine/install/shell-permissions.ts`: no ask rows are generated
  - **DELETE:** `claudePatternsForAskRule` in `.bkit/core/engine/install/shell-permissions.ts`: no ask rows are generated
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: every v6.2.0 shipped Claude ask value
  - **UPDATE:** `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts`: widens to `"deny" | "ask"` and gains the v6.2.0 ask keys; a new sibling `RETIRED_OPENCODE_PERMISSION_ENTRIES` covers `read` and `webfetch`
  - **UPDATE:** `reconcileOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: prunes retired `ask` entries from `bash`, `read` and `webfetch` unless the template still ships the key
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: `sharedOpencodeBashKeys()` (:877) expects `["*"]`, and the remaining `SHELL_GATES` ask rows expect no ask
  - **UPDATE:** `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`: the shipped-settings check (:31-39) asserts that `permissions.ask` is absent and the key-file `Read` rows sit under `deny`
  - **UPDATE:** `.bkit/instructions.md`: `## Permissions` drops every ask row
  - **UPDATE:** `docs/migrations.md`: § Migrations gains a row for the retired v6.2.0 shipped asks
  - **READ:** `assertRetirableEntry` in `.bkit/core/engine/install/write.ts`: the retirement contract
  - **READ:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve
  - **DEPENDS ON:** 3, 4, 6, 7, 8, 9, 11, 12
  - **DONE WHEN:** the nine tests below pass; the permission-mode deny row names the tool the installed `claude` 2.1.317 exposes, checked against its documented tool list, or the row is left out and the build surfaces that to the owner; `.bkit/core/engine/install/write.test.ts` `retired settings list — docs/migrations.md` passes with the new row; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (its T6 mirror tests included) and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the shipped Claude settings carry no ask rule` fails on the five `Read(./.env…)` asks still being present
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the shipped OpenCode config carries no ask entry` fails on `webfetch` still being "ask"
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` fails on refused-once commands appearing as deny or ask rows
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs` fails on `claude.ask` being non-empty or the OpenCode keys still holding "curl *" (rewrites the existing ask assertions)
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › upgrade prunes the v6.2.0 Claude ask entries` fails on a v6.2.0 ask row surviving the prune
    - `.bkit/core/engine/install/write.test.ts` `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask` fails on the list length staying 12 (rewrites the existing `toHaveLength(12)` test)
    - `.bkit/core/engine/install/write.test.ts` `no retired value is in the shipped .bkit/shared/.claude/settings.json at its path` fails on a retired `permissions.ask` value failing the check once the key is gone, instead of counting as absent (rewrites the existing test)
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired permission.bash keys › prunes the retired OpenCode ask entries` fails on the `curl *` ask surviving reconcile
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask` fails on a reconciled config still holding `"webfetch": { "*": "ask" }` (rewrites the existing ask expectations at :496-510, :785-786 and :1009-1010)

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Add `bkit guard retries` and the friction roll-up
  - **CREATE:** `.bkit/core/engine/commands/workflow/guard.ts`: `guardCommand` with verb `retries --since=<ISO time>`, and the exported `rollupGuardRetries`, which counts inside `withTargetLock` on `rollup.json`, advances the cursor with `replaceFile`, and writes friction rows keyed `guard-retry-{rule id}` with `by.step` `guard-retries` (`Reuse Inventory` reason (a))
  - **CREATE:** `.bkit/core/engine/commands/workflow/guard.integration.test.ts`: real temp git repo with a linked worktree; no ledger or filesystem mocks
  - **UPDATE:** `replaceFile` in `.bkit/core/engine/commands/workflow/context.ts`: exported unchanged
  - **UPDATE:** `.bkit/core/engine/commands/registry.ts`: registers `guardCommand`
  - **UPDATE:** `docs/data-schema.md`: § Private outbox records gains rows for `guard/retries.jsonl` and `guard/rollup.json`
  - **UPDATE:** `docs/observability.md`: § Signals gains a `Guard retries` row
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: a `### guard` section with the `retries` verb and its flag
  - **READ:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: the outbox folder
  - **READ:** `sessionCheckout` in `.bkit/core/engine/commands/lib.ts`: the main checkout the friction row goes to (owner comment of 2026-12-03T05:46:47Z on #1143)
  - **READ:** `withTargetLock` in `.bkit/core/engine/ledgers/status.ts`: the bounded, never-reclaimed lock
  - **READ:** `appendFrictionRow` in `.bkit/core/engine/ledgers/journal.ts`: the `amount` option from Task 10 and the `writerProblem` check
  - **DEPENDS ON:** 2, 10
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts guard retries --since=<ISO time>` runs; a bad `--since` exits 2; the roll-up holds `rollup.json.bkit-lock` while it counts; the six tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › lists the retry lines since the given time` fails on the command being unknown to the registry
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › appends one friction row per rule with the count of new retries` fails on two retries of one rule writing two rows instead of one with `recurrenceCount` 2
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a second roll-up over the same retries raises no count` fails on the second run raising the count
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › two roll-ups at once count each retry once` fails on two parallel runs raising one rule's count by twice its retries
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a bad --since exits 2 and rolls nothing up` fails on the exit code not being 2 or the friction ledger changing
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › never writes command text into .bkit/friction.jsonl` fails on the friction row carrying the command

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Migrate ask rules out of repo-local host files on `bkit upgrade`
  - **CREATE:** `.bkit/core/engine/install/local-asks.ts`: `findLocalAsks`, `migrateLocalAsks` (`Reuse Inventory` reason (b))
  - **CREATE:** `.bkit/core/engine/install/local-asks.test.ts`: Unit suite over temp folders
  - **CREATE:** `tests/fixtures/local-asks-6.2.0/`: a 6.2.0 consumer shape with local Claude, Codex and OpenCode asks; it names no consumer
  - **UPDATE:** `runUpgradeCommand` in `.bkit/core/engine/commands/install/upgrade.ts`: calls `migrateLocalAsks` after the payload walk and prints each moved and kept entry; `--dry-run` writes nothing
  - **UPDATE:** `docs/migrations.md`: § Migrations gains the local-ask migration row
  - **READ:** `readJsonFile` in `.bkit/core/engine/shared/json.ts`: JSON host files
  - **READ:** `readTextFile` in `.bkit/core/engine/shared/json.ts`: Codex `.rules` files
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: the `bkit.guard` shape Task 12 added
  - **DEPENDS ON:** 12, 14
  - **DONE WHEN:** the seven tests below pass; the migration is idempotent and listed in `docs/migrations.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › drops git asks the tiers cover from .claude/settings.local.json` fails on a `Bash(git reset:*)` ask staying in the file
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › moves stack-specific shell asks to bkit.guard.production` fails on `package.json` gaining no `bkit.guard.production` entry
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › rewrites Codex prompt rules and OpenCode local asks` fails on a `prefix_rule(decision="prompt")` line surviving
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a second run changes nothing` fails on the second run rewriting a file
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a dry run writes nothing and returns every moved and kept entry` fails on a file changing under `dryRun`, or on the result missing a moved entry
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1143 — upgrade migrates a 6.2.0 local-ask shape` fails on `.claude/settings.local.json` still holding asks after upgrade, or on the summary not printing each moved entry
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` fails on `generatedBashEntries(claudeAfter.permissions.ask)` still holding rows (rewrites its ask-row assertion at :3673)

<!-- bkit:task 16 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Make the hold-once store report a retry, and log each retry privately — `.bkit/core/hooks/guardrails-retry.js`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `tests/fixtures/guard-tiers/refuse-once.json`, `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/engine/tools/instructions-sources.ts`, `.bkit/instructions.md`, `slop-scan.config.json`
- TASK 3 (group 1, done): Move the always-refused commands into the hard-deny tier — `tests/fixtures/guard-tiers/hard.json`, `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`, `.bkit/instructions.md`
- TASK 4 (group 2, done): Replace the ask table with the tier table — `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/instructions.md`, `tests/fixtures/guard-tiers/refuse-once.json`
- TASK 6 (group 2, done): Put secret reads and off-allowlist fetches into the tiers — `tests/fixtures/guard-tiers/secret.json`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/instructions.md`
- TASK 7 (group 3, done): Check for work that a destructive git command would lose — `tests/fixtures/guard-tiers/lost-work.json`, `.bkit/core/hooks/guardrails-context.js`, `.bkit/core/hooks/guardrails-tiers.js`
- TASK 8 (group 3, done): Let feature-worktree cleanups run, and refuse main-checkout changes once — `.bkit/core/hooks/guardrails-tiers.js`, `tests/fixtures/guard-tiers/lost-work.json`
- TASK 9 (group 3, done): Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools — `.bkit/core/hooks/guardrails-read.js`, `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/shared/.claude/settings.json`, `.bkit/core/engine/install/write.ts`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/instructions.md`
- TASK 10 (group 3, done): Let one friction row count several recurrences — `.bkit/core/engine/ledgers/journal.ts`
- TASK 11 (group 4, done): Keep the one ask for production, and only in a chat on a prompting host — `tests/fixtures/guard-tiers/production.json`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/instructions.md`
- TASK 12 (group 4, done): Read the consumer's own production and refused-once lists — `.bkit/core/hooks/guardrails-context.js`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/engine/shared/settings.ts`, `.bkit/core/engine/checks/before/repo.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `.bkit/shared/.claude/settings.json` carries no ask rule | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| `.bkit/shared/.opencode/opencode.json` carries no ask entry | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| The generated Claude deny list holds only hard-tier commands plus the permission-mode tool | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| The generated permissions carry no ask row and OpenCode bash keys hold only deny globs (existing assertions, rewritten) | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| Upgrade prunes the v6.2.0 Claude ask entries | Unit | `.bkit/core/engine/install/write.test.ts` | 14 |
| The retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask (existing length test, rewritten) | Unit | `.bkit/core/engine/install/write.test.ts` | 14 |
| No retired value is in the shipped settings, and a retired `permissions.ask` value counts as absent once the key is gone (existing test, rewritten) | Unit | `.bkit/core/engine/install/write.test.ts` | 14 |
| Reconcile prunes the retired OpenCode ask entries | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 14 |
| The OpenCode reconcile tests expect no `sudo *` / `curl *` / `wget *` / `webfetch` ask (existing tests, rewritten) | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 14 |
| `bkit guard retries --since=` lists the retry lines since that time | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| The roll-up appends one friction row per rule with the count of new retries | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| A second roll-up over the same retries raises no count | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| Two roll-ups run at once count each retry once | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| A bad `--since` exits 2 and rolls nothing up | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| The roll-up never writes command text into `.bkit/friction.jsonl` | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 15 |
| The migration drops git asks the tiers cover from `.claude/settings.local.json` | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| The migration moves stack-specific shell asks to `package.json` `bkit.guard.production` | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| The migration rewrites Codex `prefix_rule(decision="prompt")` rules and OpenCode local asks | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| A second migration run changes nothing | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| A dry run writes nothing and returns every moved and kept entry | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 16 |
| `bkit upgrade` migrates a 6.2.0 local-ask shape (fixture `tests/fixtures/local-asks-6.2.0/`) and prints each moved entry | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 16 |
| The #1006 upgrade test expects no generated ask rows once Task 14 lands (existing test, rewritten; its lease and env-wrapped `git reset --hard` lines move in Tasks 3 and 4) | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 16 |

### Planned tests that already exist

- TASK 14 `.bkit/core/engine/install/write.test.ts` `no retired value is in the shipped .bkit/shared/.claude/settings.json at its path` — exists at `.bkit/core/engine/install/write.test.ts:1840`; update that test in place: add expectations, never remove or loosen one
- TASK 16 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` — exists at `.bkit/core/engine/commands/install/upgrade.integration.test.ts:3502`; update that test in place: add expectations, never remove or loosen one
