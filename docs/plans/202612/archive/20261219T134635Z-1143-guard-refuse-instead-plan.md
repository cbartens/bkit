<!-- bkit:anchor
baseSha: 94c5f8e2bec876ff4c4b6a603bea55cdb116ef19
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Guard refuses once instead of asking Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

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

### Process Sketch

- **WHEN** an agent in a feature worktree runs a refused-once command (`git push origin feat/1079-tracker-guide`) **→ THEN** the guard refuses it with the rule's reason; **WHEN** it repeats the identical command in the same session **→ THEN** it runs and one line lands in `<git-common>/bkit-outbox/guard/retries.jsonl` (plus the run's `inbox.jsonl` while a bkit-manage run is active).
- **WHEN** an agent runs a command that would lose work for good (`git reset --hard` over uncommitted changes, `git stash drop`) or skips a check (`HUSKY=0 git commit`) **→ THEN** it is refused every time, retry or not, on every host.
- **WHEN** the owner, in a direct chat on Claude, Cursor or Antigravity, lets `@utility-new-release` run `gh pr merge` into `main` or push a `v*` tag **→ THEN** the host shows the owner a prompt; **IF** the same command runs inside a `/bkit-*` workflow, a bkit-manage run, or on Codex or OpenCode **→ THEN** it is refused with the advice to run it from a direct chat on a host that can prompt.
- **WHEN** the owner runs `bkit guard retries --since=<time>` **→ THEN** it lists the retry lines since then and rolls each rule's new retries into one `friction` row; **IF** it runs again over the same retries **→ THEN** no count rises.
- **WHEN** `bkit upgrade` runs in a repo whose local host files carry ask rules **→ THEN** git asks the tiers cover are dropped, stack-specific shell asks move to `package.json` `bkit.guard.production`, and `bkit check` afterwards reports no local ask; user-level asks and alignment-breaking user settings are reported with the fix, never written.
- **IF** the guard cannot run its `git status` check (timeout, not a repository, git missing) **→ THEN** the work counts as at risk and the destructive command is a hard deny; **IF** the check finds nothing to lose in a feature worktree **→ THEN** `git reset`, `git restore`, `git clean` and `git stash push` run with no refusal; any other hook failure lets the call through (fail-open).

### Concrete Example

**Setup:** A `/bkit-build` subagent on Claude Code in `acceptEdits` mode works in `.worktrees/1079-tracker-guide` for FID `1079-tracker-guide`. The lock `docs/plans/202612/logs/1079-tracker-guide/.lock` exists in the main checkout. The worktree has one uncommitted edit to `docs/setup.md`. No bkit-manage run is active.

**Steps:**

1. Agent runs `git stash list` → System runs it with no refusal and no prompt (the allowed tier).
2. Agent runs `git reset --hard` → System refuses it every time: the `git status` check finds the uncommitted `docs/setup.md` edit, so the reset would lose work for good (hard deny, rule id in the reason).
3. Agent commits the edit, then runs `git reset --hard HEAD~1` → System allows it: the tree is clean and the checkout is a feature worktree.
4. Agent runs `git push origin feat/1079-tracker-guide` → System refuses it once ("refused once" reason naming the rule and saying an identical retry runs and is logged).
5. Agent repeats the identical push in the same session → System runs it and appends one redacted line (time, host `claude`, session, agent, cwd, FID `1079-tracker-guide`, rule, command) to `<git-common>/bkit-outbox/guard/retries.jsonl`, mode `0600`.
6. Agent runs `gh pr merge 42 --squash` → System refuses it: production tier inside a workflow is a hard deny, with the advice that the owner runs it from a direct chat.
7. The owner later runs `bkit guard retries --since=2026-12-03T00:00:00Z` → System prints the one retry line and appends one `friction` row keyed to the push rule with `recurrenceCount` raised by 1; a second identical call prints the same line and changes no count.

**Outcome:** The subagent never waits on a prompt; the only command that would have needed the owner was refused with advice; the owner sees the single retry in the private log and one friction count, and nothing in the feature worktree's committed files changed because of the guard.

### Edge Cases

The issue has no Key Edge Cases rows; its `Outcome` table, `Success criteria` and `Constraints and non-goals` cases are kept word for word in the first rows, then validation, error and boundary cases follow.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `git reset --hard`, `git checkout -- .`, `git restore .`, forced `git clean`, `git worktree remove --force`, when the guard's `git status` check finds uncommitted or untracked work they would throw away | Refused, with the reason. When nothing would be lost, the command drops to the refused-once tier. If the guard cannot run the check, it treats the work as at risk. |
| `git stash drop` / `clear` always, because every worktree of a clone shares one stash list | Refused, with the reason. |
| `git branch -D` on a branch that is neither merged nor pushed | Refused, with the reason. |
| in a feature worktree, `git reset`, `git restore`, `git clean` and `git stash push` when nothing would be lost | Runs. |
| in the main checkout, switching branches, `git stash push` and single-file `git restore` / `git checkout --` | The first call is refused with the reason. The identical retry in the same session runs, and the guard logs it. |
| A different command, or the same command from another session | Refused once again. |
| Chained and wrapped forms: `git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard` and `HUSKY=0 git commit` | Keep their tier. |
| A hook that cannot read its input | Still lets the call through (fail-open). The hard-deny backstop in the permission files covers that case. |
| A roll-up run twice over the same retries | Raises no count twice. |
| `git reset --hard` with a clean tree in the main checkout | Refused once (shared-clone disturbance), then the identical retry runs. |
| `git reset --hard` with a clean tree in a feature worktree | Allowed. |
| Single-file `git restore src/a.ts` when `src/a.ts` has uncommitted changes | Hard deny (the edit is lost for good), in any checkout. |
| Bare `git push` whose current branch cannot be resolved, or `git push --all` / `--mirror` | Treated as production. |
| `git push origin HEAD:main`, `git push origin main:main`, `git push origin v6.3.0`, `git push --tags` | Production tier. |
| `git push origin feat/x` from a branch that tracks `main` | Refused once (the refspec names the target, not the upstream). |
| `{{DEFAULT_BRANCH}}` rendered as an empty string (upgrade fell back to empty tokens) | The production branch reads as `main`, exactly as for an unrendered token. |
| A push with `--force-if-includes` | Hard deny: a force push in any form. |
| A command whose parse hits the analysis limit (nesting depth or command length) | Hard deny, with the advice to split it. |
| A command whose parse runs past the parse deadline (a stalled or loaded hook process) | Refused once: the identical retry is parsed again and runs when it then passes. |
| `git status` check exceeds its timeout | The work counts as at risk; the destructive command is a hard deny. |
| `git clean -x` or `-X` with a clean tree | Counts as at risk (ignored files such as a local `.env` would go), so a forced clean is a hard deny. |
| The hook inherits `GIT_DIR`, `GIT_WORK_TREE` or `GIT_INDEX_FILE` from its parent | The guard strips them before it runs git, so the checks read the call's own checkout. |
| The `.worktrees/` path segment is not a canonical FID slug (`..`, a slash, a character outside the slug set) | No FID: the call is not workflow context, no lock path is built from the segment, and the retry line records `fid: null`. |
| A live workflow lock whose FID has no `.worktrees/{FID}` folder (a run in the main checkout, such as a ship step) | The main checkout is workflow context while that lock lives, so production is a hard deny there. |
| A bkit-manage `active` marker left behind by a crashed manager | Every checkout stays a managed run until the marker is removed; #1073 owns the marker's cleanup. |
| Retry-log write fails (read-only git folder, disk full) | The retry still runs; the hook returns the allowed call with a one-line `retry not logged` note, and stays fail-open. |
| An edit to bkit's own sources (`.bkit/core/.claude/hooks/*`, `.bkit/shared/.claude/settings.json`, `.bkit/templates/**`) | Not a live hook or permission file: `editTier` matches repo-root-relative live paths only, so the edit gets no refusal. |
| An edit refused once by `editTier` and a gateguard checklist hold on the same file | Each hold has its own store key, so neither releases or repeats the other. |
| `bkit upgrade` over a v6.2.0 `.claude/settings.json` whose guardrails `Bash` group holds a consumer hook | The guardrails group becomes `Bash\|Read`; the consumer hook stays in a `Bash` group, so it never runs on `Read`. |
| Two `bkit guard retries` runs at once | The second waits on the roll-up lock (at most 10 s) and then counts only retries past the first run's cursor; a holder that never releases makes it fail, naming the lock file. |
| `bkit guard retries --since=` with a value that is not an ISO time | Exit 2, with the expected format; nothing is rolled up. |
| Hold-once store unreadable or unwritable | The call runs (fail-open, as `adviseOnceDelivery` does today), and the retry-log line records `hold: "store-error"`. |
| The consumer `bkit.guard` list in `package.json` is malformed JSON or the wrong type | The guard ignores the list and applies the shipped tiers; `bkit check` reports the malformed key. |
| A consumer rule names a command that a shipped hard rule also names | The stricter tier wins. |
| A bkit-manage `active` marker exists but is unreadable | Counts as a managed run (no ask). |
| Codex or OpenCode issues a production-tier command in a direct chat | Hard deny, with the advice to run it from a host that can prompt. |
| The retry line's command holds a token, a `KEY=value` assignment or a URL credential | The stored command has the secret replaced by `[redacted]`. |
| Two worktrees append to `retries.jsonl` at once | Each line is written with one `appendFileSync` call, so lines never interleave. |
| `bkit [skip ci]` on a commit with code | No guard rule; pre-push and CI catch it (Q9). |

### Derived Test Matrix

Tiers are named as `docs/testing.md` § Test Tiers writes them; @live (golden), E2E, fresh-DB replay and Smoke are `Not applicable` in this repo. Every hook-level probe case is read from a fixture file under `tests/fixtures/guard-tiers/`, never written on a Bash command line.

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
| Install ships one guardrails group whose matcher covers both `Bash` and `Read`, and upgrade of a v6.2.0 settings file keeps a consumer hook on `Bash` | Integration | `.bkit/core/engine/install/modules/claude.integration.test.ts` | 9 |
| `appendFrictionRow` raises `recurrenceCount` by `amount` | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 10 |
| `appendFrictionRow` `amount` defaults to 1 | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 10 |
| `appendFrictionRow` with `amount` reopens a `CLOSED` row | Unit | `.bkit/core/engine/ledgers/journal.test.ts` | 10 |
| The production tier covers pushes to the default branch, `v*` tag pushes, `gh pr merge` and `gh release delete` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| A bare `git push` with an unresolved branch and `git push --all` / `--mirror` / `--tags` are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| `git push origin feat/x` from a branch that tracks `main` is refused once | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| A `{{DEFAULT_BRANCH}}` rendered as an empty string reads as `main` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| No verdict is `ask` unless the tier is production, the context is chat and the host can prompt | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 11 |
| Claude Code asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Cursor asks for production only in a direct chat | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Codex, OpenCode and Antigravity deny production with the advice to use a host that can prompt | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Each guardrails mirror equals its template rendered with the default branch install resolves (existing T6 test, render tokens updated) | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 11 |
| Consumer `bkit.guard.production` and `bkit.guard.refuseOnce` rules join their tiers, and the stricter tier wins | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| A malformed `bkit.guard` falls back to the shipped tiers | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| `readBkitConfig` reads `bkit.guard` and reports a malformed value | Unit | `.bkit/core/engine/shared/settings.test.ts` | 12 |
| `bkit check` prints the `bkit-guard-invalid` advisory with its fix for a malformed `bkit.guard` | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 12 |
| An edit to a live hook or permission file is a hard deny on all five hosts | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| An edit to bkit's own hook sources, shipped settings or a template copy is not treated as a live file | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A ledger hand edit is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A `.github/workflows/*` edit is refused once, then runs | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A write outside the repo is refused once | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| An `editTier` hold and a checklist hold on the same file neither release nor repeat each other | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 13 |
| A shell redirect into a ledger file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 13 |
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
| The tier matrix: one row per command × host × location × state × context | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |
| `bkit check` reports local ask rules per host | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 18 |
| `bkit check` reports user-level ask rules | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 18 |
| `bkit check` reports alignment-breaking user settings (Claude permission mode, Codex `approval_policy` / `approvals_reviewer`, Antigravity preset) with the fix | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 18 |
| User-level findings are advisories, never blockers | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 18 |
| The host-permission detector never writes a user-level file | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 18 |
| The post-install check runs the host-permission detector | Unit | `.bkit/core/engine/checks/after/index.test.ts` | 18 |
| Prompt and workflow word counts equal 79598 and 56692 | Static | `scripts/gate/bkit-text-ceiling.mjs` | 19 |
| Shared rule wording stays in sync across prompts and workflows | Static | `.bkit/core/engine/tools/instructions.test.ts` | 19 |
| `dist/` matches the engine sources and the capability graph is current | Static | `scripts/gate/bkit-check-dist.mjs` | 22 |
| Take over lost work › single-file restore of a modified path is a hard deny from TASK 7 | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 23 |
| Take over lost work › a forced git clean -x or -X counts as at risk on a clean tree from TASK 7 | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 24 |
| Take over main checkout › a branch switch, stash push and plain reset, restore and clean are refused once from TASK 8 | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 25 |
| Take over readBkitConfig › reads bkit.guard and reports a malformed value from TASK 12 | Unit | `.bkit/core/engine/shared/settings.test.ts` | 26 |
| Take over detectInvalidGuardConfig › reports bkit-guard-invalid with its fix from TASK 12 | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 27 |
| Take over shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool from TASK 14 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 28 |
| Take over lost work › a failed or timed-out git status check counts as at risk from TASK 7 | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 32 |
| lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 33 |
| lost work › git -C into a dirty worktree keeps reset --hard a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 33 |
| production › a push of HEAD or a remote-only push from the default branch is production | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 34 |
| production › matching, wildcard and tag-glob refspecs and --follow-tags are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 34 |
| lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 35 |
| chained forms › a ledger shell write chained after a refused-once command stays a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 36 |
| chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 37 |
| lost work › checkout or restore --theirs/--ours of a conflicted path is not denied | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 38 |
| production tier › gh release create and gh api writes to refs, merges or releases are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 39 |
| edit tiers › a shell write to a live hook or permission file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 40 |
| context › decisions apply --by owner in the space form is a hard deny in a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 41 |
| context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 42 |
| refuse once — Claude Code refuses a retry whose analysis hits the deadline again | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 43 |
| bkit guard retries › a retry before --since is counted by a later run with an earlier --since | Integration | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | 44 |
| migrateLocalAsks › a failed package.json write leaves the local ask rows in place | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 45 |
| migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 46 |
| edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 47 |
| chained forms › a shell write into a live hook or permission file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 47 |
| migrateLocalAsks › moves a git or curl ask the tiers do not decide | Unit | `.bkit/core/engine/install/local-asks.test.ts` | 48 |
| context › a shell delete of a manage active marker is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 49 |
| retry log › a shell truncate of retries.jsonl is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 49 |
| edit tiers › from a feature worktree, a shell write to the main checkout's live hook, permission or ledger file is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 50 |
| edit tiers › an Edit from a feature worktree to the main checkout's .claude/settings.json or docs/decisions.jsonl is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 50 |
| abbreviated flags › a unique prefix of a guarded long option keeps its tier | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 51 |
| lost-work tier › git reset --har and git clean --forc with uncommitted or untracked work are hard denies | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 51 |
| a deadline cut inside the edit analysis of a ledger or live-file write never returns the edit tier | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 52 |
| edit tiers › a delete, relink, truncate, mode change or script write of a live hook, permission or ledger file is a hard deny | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 53 |
| live files — a shell write to a live hook file above the cwd is a hard deny on every host | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 54 |
| edit tiers › an edit from a linked worktree to the main checkout's live hook or permission file is a hard deny | Integration | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 54 |
| installed Claude hook commands › guardrails: a production push run from a subdirectory still gets its verdict | Integration | `.bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts` | 55 |
| production › a push through a git alias or a push refmap is production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 56 |
| lost work › a reset --hard through a git alias keeps its lost-work tier | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 56 |
| production tier › a repo-flag gh pr merge, a GraphQL merge or ref mutation and a contents write to main are production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 57 |
| production › a refspec target spelled heads/main or a dotless v tag is production | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 58 |
| lost-work tier › git clean with clean.requireForce off and untracked work is a hard deny | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 59 |
| hard tier › the space form of --config-env naming core.hooksPath is refused | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 60 |
| refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 61 |
| context › decisions apply as owner from a cwd outside the clone is a hard deny in a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 62 |
| context › decisions apply with an xargs-fed --by value is a hard deny in a managed run | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 63 |
| context › a bkit.guard.production entry removed from the working-tree package.json still guards in a workflow | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 64 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes** (each reaches every consumer on `bkit upgrade`):

<!-- prettier-ignore -->
| Change | Who notices | Mitigation |
| --- | --- | --- |
| Commands that asked before now refuse once, then run on the identical retry (`git reset` outside a feature worktree with nothing to lose, `git stash pop` / `apply`, plain `git push`, `git rebase -i`, `gh pr close`, `bkit tests jump`, `brew install`, `.env` reads, off-allowlist fetches, a parse past its deadline). In a feature worktree with nothing to lose, `git reset`, `git restore`, `git clean` and `git stash push` now run with no refusal. | Agents and owners on Claude, Cursor and Antigravity, who saw a prompt before. | The refusal names the rule and says the retry runs and is logged; `bkit guard retries` lists every retry. |
| `classifyShell` returns tier verdicts (`hard`, `refuse-once`, `production`) instead of `ask`. Code below `bkit:end` in each consumer's driver is consumer-owned, and install never updates it. | Consumers whose driver code below `bkit:end` reads the verdict. | Each driver's `bkit:start` block turns the tier verdict into the host decision the code below the marker already reads (deny, ask, allow with a reason), and no task changes a line below `bkit:end`. |
| Commands that asked before are now hard denies on every call: `--force-with-lease`, `--no-verify`, `commit -n`, `HUSKY=0`, `git -c core.hooksPath=…`, `sudo`, `doas`, `npm` / `pnpm` / `bun publish`, `gh repo delete`, `git stash drop` / `clear`, and the lost-work forms of `git reset --hard`, `git clean -f`, whole-tree `git checkout` / `git restore`, `git worktree remove --force` and unmerged `git branch -D`. | An owner who used to approve one of these in chat. | The owner runs it in their own terminal (hooks see agent tool calls only). `.agents/rules.md` § Force push no longer allows `--force-with-lease` on a personal branch. |
| `gh pr merge`, pushes to the default branch and `v*` tags are hard denies inside `/bkit-*` workflows, bkit-manage runs and on Codex, OpenCode and (until a live check) Antigravity. | `@utility-new-release` when it runs outside a direct Claude Code or Cursor chat. | Its file says it runs from a direct chat on a host that can prompt. |
| Edits to live hook and permission files and ledger hand edits are hard denies; `.github/workflows/*` edits and writes outside the repo are refused once. | Agents that edited `.claude/settings.json` or a ledger by hand. | Ledgers are written through `bkit ledgers append`; hook files through `bkit install` / `bkit upgrade`, which run outside the hooks. |
| `bkit upgrade` removes shipped ask rows from `.claude/settings.json` and `.opencode/opencode.json`, and migrates ask rules out of repo-local host files (`.claude/settings.local.json`, `.codex/rules/*.rules`, root `opencode.json`). | Consumers with hand-written local asks (two on the owner's machine carry 7 and 4). | Git asks the tiers cover are dropped; stack-specific shell asks move to `package.json` `bkit.guard.production`; the migration prints each moved entry; `docs/migrations.md` gets a row. |
| OpenCode's in-memory hold set is replaced by the shared on-disk hold-once store in the OS temp folder. | OpenCode users after a plugin reload: a pending hold now survives it. | None needed; the store is per user and holds only SHA-256 digests. |

**New names:**

<!-- prettier-ignore -->
| Name | Kind | Why this name |
| --- | --- | --- |
| `bkit guard retries --since=<ISO time>` | CLI noun and verb (`.bkit/core/engine/commands/workflow/guard.ts`) | Q3 A: the retry log belongs to the guard. |
| `package.json` `bkit.guard.production`, `bkit.guard.refuseOnce` | Config keys (arrays of command prefixes) | Q2 A: one home with every other `bkit.*` setting. |
| `<git-common>/bkit-outbox/guard/retries.jsonl` | Private retry log, `0600`, never committed | Sits beside the existing outbox folders (`docs/data-schema.md` § Private outbox records). |
| `<git-common>/bkit-outbox/guard/rollup.json` | Private roll-up cursor; its lock is `rollup.json.bkit-lock` (`withTargetLock`) | Same folder; one cursor per clone. |
| `guard-retry-{rule id}` | `.bkit/friction.jsonl` key, category `permission-prompt` | Under 60 characters, per `.bkit/core/.bkit/jsonl.md` § Categories; the same form as decision `1143-bkit-guard-retries-command-and-friction-rollup`. |
| `SHELL_TIER_TABLE` | Hook rule table replacing `SHELL_ASK_TABLE` in `.bkit/core/hooks/guardrails-tiers.js` | Rows carry a `tier` (`hard`, `lost-work`, `production`, `refuse-once`, `allow`) instead of one implied ask tier. |
| `.bkit/core/hooks/guardrails-retry.js` | Shared hook part: retry-log line, inbox copy, redaction | Named for its function, per `docs/architecture.md` § File placement. |
| `.bkit/core/hooks/guardrails-context.js` | Shared hook part: chat / workflow / managed-run context, the `git status` lost-work check, consumer `bkit.guard` rules | Same placement rule. |
| `.bkit/core/engine/install/local-asks.ts` | Engine module: find and migrate local ask rules | `install/` by responsibility. |
| `.bkit/core/engine/checks/after/host-permissions.ts` | Post-install detector: local and user-level asks, alignment-breaking user settings | `checks/after/` by responsibility. |

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — How the guard tells a direct chat from a workflow or a managed run:** The guard sees one tool call and the folder it runs in, nothing else. It has to decide whether a person is watching (a chat, where the production ask is allowed) or not (a workflow or a manager run, where it must refuse). The owner resolves this by picking an option.
  - A) A managed run is on when any manager "active" marker exists for the clone; an unreadable marker counts as on. A workflow is on when the command runs in a feature worktree whose feature id holds a live workflow lock in the main checkout. A workflow also runs in the main checkout itself while a live lock's feature id has no feature worktree (a ship step). Everything else is a chat. — Exact per checkout, so the owner's release chat in the main checkout still gets its ask while builds run in worktrees; while a workflow runs in the main checkout, that chat gets a refusal instead, which the issue's "never returns `ask`" inside a workflow requires.
  - B) Any workflow lock or manager marker anywhere in the clone means "not a chat". — Simplest and strictest, but while any build runs the owner's own release chat can no longer merge to `main` or push a tag.
  - C) Tie the context to the host's session id, recorded by the workflow at start. — Most precise, but the engine has no host session ids today, and Codex and Antigravity payloads differ, so it needs new plumbing on every host.
  - Recommended: A) — it keeps the release chat working, honours the issue's rule for workflows that run in the main checkout, and needs only files that already exist (`docs/plans/*/logs/{FID}/.lock`, the `.worktrees/{FID}` folder, and `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` from #1073).
  - Default if unanswered: the plan assumes A.
- **Q2 — Where a consumer lists its own production and refused-once commands:** A consumer needs a place to add commands such as a hosting deploy or a cloud project delete. The hooks must read it without the engine. The owner resolves this by picking an option.
  - A) A `bkit.guard` object in `package.json`, with `production` and `refuseOnce` lists of command prefixes. — One home with every other `bkit.*` setting; the hooks already find the repo root; `readBkitConfig` reports a malformed value.
  - B) A marked list below `bkit:end` in `.agents/rules.md`, rendered to a JSON file at install like the network allowlist. — Rules and their list sit together, but a hook must not parse markdown, so it needs an install-time render and goes stale between installs.
  - C) A separate `.bkit/guard.json`. — Easy to read, but a new config home next to `package.json`, against "one home per fact".
  - Recommended: A) — it follows the existing `bkit.*` convention and needs no render step.
  - Default if unanswered: the plan assumes A.
- **Q3 — The name of the command that reads the retry log:** The owner and the manager need one command to list retries since a time; it also runs the friction roll-up. The owner resolves this by picking an option.
  - A) A new noun: `bkit guard retries --since=<ISO time>`. — Reads as what it does, and leaves room for later guard verbs.
  - B) A verb on the ledgers noun: `bkit ledgers retries --since=`. — No new noun, but the retry log is a private outbox file, not a ledger.
  - Recommended: A) — the retry log is the guard's, not a ledger's.
  - Default if unanswered: the plan assumes A.
- **Q4 — Whether "apply an owner decision" is denied everywhere or only during a manager run:** The tier table forbids every agent, always, from recording a decision in the owner's name. But the build and ship workflows tell agents to record the owner's answer that way right after the owner gives it in the chat, so a ban everywhere breaks those steps. The command is `bkit decisions apply --by=owner`; the steps are `.bkit/core/workflows/bkit-build.md:290`, `:315` and `.bkit/core/workflows/bkit-ship.md:406`. The owner resolves this by picking an option.
  - A) Hard deny everywhere, and change the build and ship steps so the owner runs the command. — Matches the table's wording, but the owner then types a command at every Decision Pause, which works against "runs finish unattended".
  - B) Hard deny only while a manager run is active (#260 D34's scope); outside one, it runs as today. — Keeps build and ship working; the manager still cannot record owner decisions for itself.
  - Recommended: B) — it keeps the decision's intent (the manager cannot approve itself) without breaking two workflows.
  - Default if unanswered: the plan assumes B.
- **Q5 — Whether every pull-request merge counts as production:** A merge command names a pull request by number, not the branch it merges into. Finding out whether that branch is `main` needs a network call, which a hook should not make. The command is `gh pr merge 42`. The owner resolves this by picking an option.
  - A) Treat every pull-request merge as production. — No network call; an agent cannot merge a feature pull request into `dev` from a workflow, but `bkit branches land` already lands pull requests through the engine, which hooks do not see.
  - B) Look up the PR's base branch with `gh`, and treat an unknown answer as production. — Exact, but slow, and it fails when offline.
  - Recommended: A) — workflows land PRs through the engine, so nothing legitimate is blocked.
  - Default if unanswered: the plan assumes A.
- **Q6 — The missing Narrative:** The issue is written as an idea, not as a change, so it has no 1-2 sentence story of what a user does and gets back. The plan may not invent one. The owner resolves this by picking an option.
  - A) The owner writes the Narrative into this plan's `Narrative` field. — Fastest; the issue stays as it is.
  - B) The owner adds a `Narrative` to #1143 in the change shape (`.bkit/trackers.md` § Issue shapes), and the plan copies it word for word. — The issue and the plan agree, but it costs an issue edit and a plan revision.
  - Recommended: A) — the plan is the contract the build follows, and nothing else reads the issue's Narrative.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q7 — What OpenCode does with fetches today:** OpenCode's shipped config asks before every web fetch and every `curl` / `wget`. The success criteria remove all asks. The owner resolves this by picking an option.
  - A) The OpenCode plugin refuses an off-allowlist `webfetch` once (like `curl`), and the config sets `webfetch` to `allow`. — Same tier as the other hosts; the retry is logged.
  - B) Deny `webfetch` by default and allow the allowlisted domains in the config. — No retry possible, stricter than every other host.
  - C) Leave the `webfetch` ask. — Breaks the "no ask rule" criterion.
  - Recommended: A) — it is the only option that keeps host parity and the criterion.
  - Default if unanswered: the plan assumes A.
- **Q8 — Who runs the live host checks, and how Antigravity is treated until then:** The last criterion needs real host sessions. Antigravity in Turbo mode may accept a hook's ask without showing it, which would let a production command through unseen. The owner resolves this by picking an option.
  - A) The build agent runs the checks with the installed host CLIs (`claude` 2.1.317, `codex` 0.166.0, `agy` 1.5.19, `opencode` v2.1.4, `cursor-agent` 2026.10.01) and records them in `.bkit/core/.bkit/providers.md`; until a check proves the ask is shown, Antigravity counts as a host that cannot prompt (production is a hard deny there). — Safe by default; a check can only loosen it.
  - B) The owner runs the checks after merge, and Antigravity starts as a host that can prompt. — Less build work, but a Turbo session could push to `main` unseen until the check runs.
  - Recommended: A) — the risk in B is the exact harm the production tier exists for.
  - Default if unanswered: the plan assumes A.
- **Q9 — Whether the guard checks `[skip ci]` on commits that contain code:** The allowed tier lists `bkit [skip ci]` on a code-free commit. The question is whether the guard should also refuse the token on a commit with code. The owner resolves this by picking an option.
  - A) The guard always refuses a commit that skips CI when its staged files include code. — Earlier signal, but the hook then has to read the git index on every `git commit`.
  - B) No guard rule; the pre-push hook and CI already catch it, and the tier test only asserts that the code-free case runs. — No duplicate check.
  - Recommended: B) — the check exists and fails today (`bkit ci skip-token`); a second copy in the hook adds a parallel rule.
  - Default if unanswered: the plan assumes B.
- **Q10 — Whether the issue's 11 success criteria become the contract as they are:** The plan's contract allows at most 5 success criteria, and the issue lists 11, all measurable. The plan keeps the field marked missing and lists the 11 as the candidate. The owner resolves this by picking an option.
  - A) Accept the 11 criteria word for word as the contract. — Nothing is lost; the cap of 5 is exceeded knowingly, and every Derived Test Matrix row already maps to one of them.
  - B) Merge the 11 into 5 (for example: tiers and context; retry and log; permission files and migration; check reports; docs and live checks). — Meets the cap, but a merge must not drop any measurable point.
  - Recommended: A) — the owner wrote and agreed the 11 in the issue, and merging adds no precision.
  - Default if unanswered: the plan assumes A.
- **Q11 — What plain reset, restore, clean and stash push do in a feature worktree:** These commands only touch the feature's own files when they run in its worktree. The question is whether they run freely there when the guard's check finds nothing to lose, or are refused once everywhere. The commands are `git reset`, `git restore`, `git clean` and `git stash push`. The owner resolves this by picking an option.
  - A) In a feature worktree they run with no refusal when nothing would be lost, and are refused once when something would; in the main checkout they are refused once. — Exactly the issue's tier table and owner decision `1143-guard-denies-once-instead-of-asking-manager-reviews`; costs one `git status` check per call.
  - B) Refuse them once everywhere, whatever the check finds. — Simpler, but every workflow pays one retry turn per reset, against the owner's table.
  - Recommended: A) — it is what the owner agreed, and the lost-work check already runs for the destructive forms.
  - Default if unanswered: the plan assumes A.
- **Assumption:** A command whose parse hits the depth or length limit becomes a hard deny with the advice to split it; a parse that runs past its deadline (more than 200 ms of CPU or 800 ms of wall clock) is refused once, because a stalled or loaded hook process, not the command, caused it, and the identical retry is parsed again. Today both are an ask. Whether a cut parse should judge only the text before the cut stays with deferral `967-review-deny-parse-cut-fails-open`. → If wrong, a long legitimate command must be split before it runs (one retry turn), or a command that only ever passes the parse after its deadline needs a second retry.
- **Assumption:** The managed-run marker `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` and the `inbox.jsonl` `{at, worker, fid, line}` shape come from the #260 design (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`), not from code: no engine file writes either today. A marker left by a crashed manager keeps every checkout in managed mode until #1073's cleanup removes it; the guard reads no heartbeat. → If #1073 picks another path or shape, the guard never sees a managed run (production then asks in a managed chat) and the inbox copy lands where no manager reads it; Tasks 1 and 2 change one path constant each.
- **Assumption:** Single-file `git restore` / `git checkout -- {file}` of a modified path loses that edit for good, so it is a hard deny in any checkout; with nothing modified it is refused once in the main checkout and allowed in a feature worktree. → If wrong, agents lose the single-file undo when they have edits, and must commit or copy first.
- **Assumption:** The production branch is the token `{{DEFAULT_BRANCH}}` (`.bkit/core/engine/install/placeholders.ts`, resolved from `origin/HEAD`, else `main`) rendered into the hooks at install; a bare `git push` resolves the current branch, and an unknown branch counts as production. → If wrong, a repo whose production branch is not its default branch (for example `production`) gets no ask on its real production pushes; such a consumer adds the branch to `bkit.guard.production`.
- **Assumption:** Each host's local and user-level ask locations are: Claude `.claude/settings.local.json` and `~/.claude/settings.json` (`permissions.ask`, `permissions.defaultMode`); Codex `.codex/rules/*.rules` (`prefix_rule(decision="prompt")`) and `~/.codex/config.toml` (`approval_policy`, `approvals_reviewer`); OpenCode root `opencode.json` and `~/.config/opencode/opencode.json`; Cursor `~/.cursor/cli-config.json`; Antigravity's user permission preset. Cursor's repo-local `.cursor/cli.json` is regenerated whole on every install, so it needs no migration, and Antigravity has no repo-local ask file; success criterion 7's "matching local and user files" of those two hosts are therefore the user-level ones. → If a path or key is wrong, the check misses that host's asks; Task 21's live checks confirm each location, `.bkit/core/.bkit/providers.md` records it, and a differing location is surfaced to the owner.
- **Assumption:** Migrated stack-specific local shell asks move to `bkit.guard.production` (the only tier that still asks), and non-shell asks (MCP tool asks) stay and keep being reported. → If wrong, a consumer whose ask was only a nudge gets a hard deny inside workflows for that command; the migration's printed summary lists each moved entry so the consumer can move it to `refuseOnce`.
- **Assumption:** The roll-up's cursor lives in `<git-common>/bkit-outbox/guard/rollup.json` and the friction row goes to the main checkout's `.bkit/friction.jsonl` (`sessionCheckout`), so two worktrees never count the same retry. This departs from knowledge `journal-write-root-is-runs-own-book-root` on purpose: the owner's issue comment of 2026-12-03T05:46:47Z rules out a committed write in whichever feature worktree the agent is in. → If wrong, a roll-up run in a worktree writes a committed file there, which the owner rejected.
- **Assumption:** The call from `bkit manage close` / `end` into the roll-up is built by #1073; this plan exposes the roll-up function and runs it from `bkit guard retries`. → If wrong, retries in a managed run reach friction only when someone runs `bkit guard retries`.
- **Assumption:** The `git status` check runs `git status --porcelain=v1 --untracked-files=normal` with a 2-second timeout; ignored files do not count as work. → If wrong, a forced `git clean -x` could delete ignored files (such as a local `.env`); `-x` / `-X` therefore always count as at risk.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **Chosen:** one tier table (`SHELL_TIER_TABLE`) in `guardrails-tiers.js`, a context part that reads the lock, marker and `git status`, and one hold-once store (`adviseOnceDelivery`) spliced into all five drivers. | Recommended | One source of truth per rule, already rendered into every host; the hold-once code is reused, not copied (success criterion 4). |
| Keep `SHELL_ASK_TABLE` and map `ask` to refused-once in each driver. | Rejected | The tiers differ by cost, not by host: lost-work, production and context checks would be re-implemented five times in five drivers, and drivers below `bkit:end` never reach existing installs (`hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`). |
| A static main-checkout-only hard-deny list. | Rejected | Owner decision's `alternatives`: blocks harmless resets in a clean checkout and misses lost work in a worktree. |
| Hold-once state in `status.jsonl` or the run log. | Rejected | Exists only for one workflow run; ad-hoc sessions and the manager also retry. |
| The hook writes `.bkit/friction.jsonl` on every retry. | Rejected | Committed file: leaves unrelated changes in whichever feature worktree the agent is in (issue comment 2026-12-03T05:46:47Z). |
| Permission-file deny rows as the primary refusal. | Rejected | A command-prefix glob cannot read wrappers, chains or `git status`; the files stay a crash backstop for the hard-deny tier only. |
| `bkit ledgers compact` for friction. | Rejected | Issue comment 2026-12-03T05:46:47Z: the friction harvest already drains the rows. |

**Future phase:** #1144 moves the `amount` option onto friction `updates` counting; #1073 builds the manager's due item, verdict and the roll-up call from `manage close` / `end` (`Out of Scope`).

## Out of Scope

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The Codex guard lets nine dangerous commands run that every other host asks about | `docs/failures.jsonl` `codex-guard-allows-commands-other-hosts-ask-on` | Tasks 3, 4, 5 and 11: every former ask becomes hard, production or refused-once on Codex too | Fold in: the plan resolves it as written; the build closes the row when Task 17's matrix passes. |
| Cursor guardrails linear-time test exceeds its 1 s budget under load | `docs/failures.jsonl` `guardrails-cursor-linear-time-test-1s-budget-under-load` | Tasks 3, 5, 6, 7 and 9 rewrite cases in the same Cursor suite, and Task 17 adds matrix rows to the parity suite | Keep separate; re-run the Cursor suite under load at each group gate that edits it. |
| No ask-rate signal in the Cursor guardrails hook | `docs/deferrals.jsonl` `381-cursor-hook-ask-rate-signal` | Task 2's retry log is a per-rule refusal signal on every host | Needs a decision: the retry log may satisfy it once Cursor asks only for production; the owner can close it or keep it for production asks. |
| New shell blocking or confirmation policy was out of scope for #787 | `docs/deferrals.jsonl` `787-no-new-shell-blocking` | This plan is that policy | Fold in at ship: close the row as delivered by #1143. |
| Shared `/tmp` symlink plant against the gateguard state folder | `docs/deferrals.jsonl` `787-show-authoring-rules-challenge-low-bkit-core-hooks-gateguard-engine-js-211` | Task 5 moves three more hosts onto the hold-once store in `os.tmpdir()/bkit-antigravity-retry-{uid}` | Keep deferred, but the owner may want the same hardening (owner-only folder, refuse symlinks) on the hold-once store; that needs a decision. |
| The hold-once store follows symlinks, hangs on special files, reads unbounded bytes and leaves digests world-readable | `docs/deferrals.jsonl` `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77` | After Task 5 the store is the refusal gate on all five hosts, and a store error lets the command run | Needs a decision: fold the hardening into Task 2 (it already edits `adviseOnceDelivery`), or keep it as the `Out of Scope` row and its own issue. |
| A command cut by size or by the parse deadline is judged only up to the cut | `docs/deferrals.jsonl` `967-review-deny-parse-cut-fails-open` | Task 4 sets the tier of an analysis-limit hit | Needs a decision: Task 4 settles the limit's tier only; the owner can close the row if that is enough, or keep it for judging the whole text. |
| Broad `--force*` globs also deny `--force-if-includes` | `docs/deferrals.jsonl` `1006-make-shell-hooks-challenge-low-bkit-core-engine-install-shell-permissions-ts-373` | Tasks 3 and 14 rewrite the `force-push` row and the deny globs | Fold in at ship: Task 3 decides `--force-if-includes` is a hard deny (a force push in any form), so the row closes as by design. |
| Redacted URL credentials leak part of a password containing `/` | `docs/deferrals.jsonl` `803-close-codex-opencode-challenge-low-bkit-core-engine-checks-before-files-ts-119` | Task 2's `redactCommand` handles URL user-info in the hook | Keep deferred; Task 2's test covers a `/` in the password so the hook does not repeat the bug. |
| Friction key truncation collides two long same-prefix keys | `docs/deferrals.jsonl` `699-friction-key-truncation-class-fix` | Task 15 writes `guard-retry-{rule id}` friction keys | Keep deferred; the keys stay under 60 characters. |
| Two parallel processes recording one friction recurrence each count it once | `docs/deferrals.jsonl` `699-engine-run-completeness-friction-recurrence-parallel-race` | Task 15's roll-up from two worktrees at once | Keep deferred; the roll-up lock in Task 15 stops a double count of the same retries. |
| OpenCode git glob word boundaries | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-shared-opencode-opencode-json-31` | Task 14 removes the OpenCode ask globs it is about | Fold in at ship: close the row as moot once Task 14 lands. |
| `EDITED_DRIVER_FIXES` single-quote `hold` | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-895` | Task 14 edits `write.ts` | Keep deferred. |
| `retiredStem` and `)` | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528` | Task 14 registers retired entries through the same helpers | Keep deferred, unless Task 14 hits it with a v6.2.0 ask row; then it joins Task 14 by owner decision. |
| Codex hold-once working-directory normalisation | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-codex-hooks-bkit-guardrails-cjs-86` | Task 5's Codex `decideShell` resolves `cwd` with `path.resolve` in the signature | Fold in at ship: close the row as delivered once Task 5 lands. |
| `codexVerdict` TMPDIR leak in the install integration test | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-modules-index-integration-test-ts-843` | Tasks 3, 5 and 6 rewrite cases in the same `index.integration.test.ts` suite | Keep deferred. |

The related-issue search (`plan-related-issues.md`) returned "Search inconclusive", so no open blocker could be confirmed or ruled out.

## Security & Privacy

Per `docs/security.md` § Trust boundaries (CLI and project hooks) and § Secrets.

- [ ] **New API Route** — not applicable: no HTTP route. The new CLI verb `bkit guard retries` reads local files only.
- [ ] **New DB Table/Column** — not applicable: no database. The new private files are owner-only (`0700` folder, `0600` file) in the git common dir, never committed and never posted.
- [x] **Role-Gated Mutation** — applies: the hard tier binds every agent including the bkit-manage manager; `bkit decisions apply --by=owner` is a hard deny during a managed run (Q4). Tasks 3 and 8 test both.
- [x] **User Input** — applies: hook payloads and command text are untrusted (`docs/security.md` § Untrusted Content & Prompt Injection). Parsing stays in the quote-aware lexer with its analysis limits; a depth or length hit is now a hard deny, a deadline hit is refused once. The FID taken from a `.worktrees/` path segment must match the canonical slug before it builds a lock path or reaches a retry line (knowledge `fid-from-untrusted-marker-needs-slug-allowlist`), and the guard strips inherited `GIT_DIR` / `GIT_WORK_TREE` / `GIT_INDEX_FILE` before it runs git (Task 1). `package.json` `bkit.guard` and `--since` are validated; malformed values fall back or exit 2.
- [x] **PII** — applies: the retry log stores a command line. `redactCommand` strips tokens, `KEY=value` values and URL credentials before the write, and caps the line at 300 characters; the friction roll-up writes rule ids and counts only, never command text. Task 2 tests the redaction.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [x] **New Secret/Env Var** — applies to secret exposure, not new secrets: sending any secret off the machine and reading private-key content become hard denies on every host (Task 6); `.env` reads are refused once and logged. No new env var except the `BKIT_*_USER_CONFIG` path overrides, which hold paths, not secrets, and which `vitest.setup.ts` points at empty temp files (Task 18).

**Fail-open vs fail-closed:** the hooks stay fail-open on unreadable input (owner constraint); the lost-work check is the one fail-closed path (unknown = at risk). A failed retry-log write does not stop the retry: `logRetry` returns `{ logged: false, problem }` from its catch and the driver adds a one-line `retry not logged` note to the allowed call, so no catch only logs (the shape `defensive.error-swallowing` flags, knowledge `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`). The permission-file deny rows remain the crash backstop for the hard tier.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new dependency. The hook parts use only Node built-ins (`node:fs`, `node:os`, `node:path`, `node:crypto`, `node:child_process` for the `git status` check); the engine modules use existing imports. `pnpm-lock.yaml` stays unchanged.
- [ ] **Dependency Versions:** `pnpm run bkit:deps:outdated` (2026-12-03) lists 8 outdated dev packages: `@vitest/coverage-v8` 5.1.0→5.1.2, `vitest` 5.1.0→5.1.2, `lint-staged` 17.6.0→17.6.2, `oxlint-tsgolint` 7.0.2006→7.0.2008, `oxlint` 1.92.0→1.95.0, `prettier` 3.9.10→3.10.1, `@types/node` 24.19.2→26.6.11, `vite` 6.4.5→8.3.8. None blocks this build: all are dev tools and patch or minor bumps except `@types/node` and `vite`, which this plan does not touch. Toolchain: Node v24.16.0, pnpm 10.34.9, git 2.56.0, gh 2.102.0. Host CLIs for Task 21: `claude` 2.1.317, `codex` 0.166.0, `agy` 1.5.19, `opencode` v2.1.4, `cursor-agent` 2026.10.01-e373342.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded per capability in `Reuse Inventory`.
- [ ] **User Context:** every file the runbook names was opened or listed this session; the missing Narrative is Q6 (default: stops at Gate 1) and the success-criteria choice is Q10.
- [ ] **Project Context:** read `docs/decisions.jsonl` `1143-guard-denies-once-instead-of-asking-manager-reviews` (row 2) and `1019-shell-guard-asks-on-every-reset-stash-and-plain-push` (`SUPERSEDED`); `docs/knowledge.jsonl` `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`, `changed-generated-shell-permission-rows-linger-as-consumer-rows`, `auto-mode-drops-blanket-bash-allow-so-a-wildcard-permission-strategy-is-a-no-op-there`, `kn-hooks-sessionstart-stdout-is-one-json-document`, `journal-write-root-is-runs-own-book-root`, `matrix-row-count-prose-drifts-on-append`, `steps-finish-refuses-a-code-step-whose-planned-test-file-changed` (an existing test in a file the group's `TEST FIRST` names is rewritten in the tests step, so it is listed on `TEST FIRST`; one in any other file is rewritten by the code step under `UPDATE`), `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `fid-from-untrusted-marker-needs-slug-allowlist`, `journal-step-fallback-noun-verb-mandatory`; `docs/failures.jsonl` `codex-guard-allows-commands-other-hosts-ask-on`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md`; the test strategy follows `docs/testing.md` § Which tier does a behaviour need? (recorded in `Documentation Consultation`).
- [ ] **Prerequisite Plans:** None. #1006 (`36e5b6b07`) is already on this branch; #1144 is not a blocker (issue comment 2026-12-03T06:09:12Z).

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no new credential or env var. The retry log stores redacted command text only (`Security & Privacy`).
- [ ] **Schema State:** applies — no database; the new private outbox records and the `bkit.guard` config keys are checked against `docs/data-schema.md` § Private outbox records and § Checkout records (`Data Schema Integration`).
- [ ] **Architecture & UI:** applies to topology — two new shared hook parts and two new engine modules sit where `docs/architecture.md` § File placement puts their kinds; no UI.
- [ ] **Observability:** applies — the retry log is a new private signal and the roll-up writes friction rows; recorded in `docs/observability.md` § Signals by Task 15. Hook failures stay fail-open; a failed retry-log write surfaces as a note on the allowed call, never as a logs-only catch.
- [ ] **Deployments & Setup:** applies — `@utility-new-release` merges into the default branch and pushes the release tag; `docs/deployments.md` § Release path is unchanged, and the agent file states it runs from a direct chat (Task 20).
- [ ] **Notifications:** not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

Index read: `.agents/docs.md` (both tables).

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — new hook parts, engine modules and a CLI noun | `docs/architecture.md` § File placement, § Tracker reporting boundary, § Knowledge / Decisions JSONL Ledgers | covered | Hook parts go in `.bkit/core/hooks/`, engine modules in `install/`, `checks/after/` and `commands/workflow/`; every kind is already placed. No update. |
| technology | `docs/technology.md` | yes — no new library, conventions apply | `docs/technology.md` § Stack, § Conventions | covered | Canonical sources, test placement and consumer-facing names apply; no new dependency. No update. |
| security | `docs/security.md` | yes — the guard is a trust boundary and the retry log stores command text | `docs/security.md` § Trust boundaries, § Secrets, § Untrusted Content & Prompt Injection | partial | The CLI-and-hooks row does not describe the tier model or the private retry log. Action: Task 20 updates § Trust boundaries (CLI and project hooks row) to name the tiers and the owner-only retry log. |
| testing | `docs/testing.md` | yes — tier choice for every matrix row, and test isolation from the developer's user-level host config | `docs/testing.md` § Tiers this project has, § Where tests live, § Test data, § Which tier does a behaviour need? | partial | Static, Unit and Integration only; @live, E2E, fresh-DB replay and Smoke are not applicable. Hook probes need a real git checkout, so lost-work and context rows are Integration. § Test data says `vitest.setup.ts` strips inherited Git variables but not that it points user-level host config at empty temp files. Action: Task 18 adds the `BKIT_*_USER_CONFIG` overrides to `vitest.setup.ts` and one sentence to § Test data. |
| data schema | `docs/data-schema.md` | yes — new private outbox records and config keys | `docs/data-schema.md` § Checkout records, § Private outbox records | partial | No row for the retry log or the roll-up cursor. Action: Task 15 adds both outbox rows. `bkit.guard` is configuration, documented with the guard in `.bkit/core/.bkit/providers.md` § Guardrails (Task 20). |
| observability | `docs/observability.md` | yes — new signal | `docs/observability.md` § Signals | partial | No row for guard retries. Action: Task 15 adds a `Guard retries` signal row (producer: guardrails hooks; read with `bkit guard retries`). |
| deployments | `docs/deployments.md` | yes — release merge and tag push | `docs/deployments.md` § Release path, § Branch protection | covered | The release path is unchanged; only where `@utility-new-release` may run changes, which its own file states (Task 20). No update. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| noise | `docs/noise.md` | no — no log level or alert change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — check for an existing owner | `docs/capabilities.md` § Register | covered | Three registered capabilities, none overlapping guard tiers, hold-once or friction. No update. |
| components | `docs/components.md` | no — no new major responsibility; the guard already exists | none | none | None. |
| migrations | `docs/migrations.md` | yes — local-ask migration and retired shipped asks | `docs/migrations.md` § Migrations | covered | Action: Task 14 adds the retired shipped-ask row, Task 16 the local-ask migration row. |
| host differences | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — per-host delivery of refusals and the one ask | `.bkit/core/.bkit/providers.md` § Codex CLI — three deviations, § Guardrails, § Hooks, § Permissions / auto-approve | partial | Every row describes the old ask tier. Action: Task 20 rewrites them; Task 21 records the live checks. |
| subagent catalog | `.bkit/prompts.md` (source `.bkit/core/.bkit/prompts.md`) | yes — Guardrails row | `.bkit/core/.bkit/prompts.md` line 450 (Guardrails row) | partial | Action: Task 20 rewrites the row. |
| CLI contract | `.bkit/cli.md` (source `.bkit/core/.bkit/cli.md`) | yes — new `bkit guard` noun | `.bkit/core/.bkit/cli.md` (outbox note at line 45) | partial | Action: Task 15 adds the `guard retries` verb. |
| shared instructions | `.bkit/instructions.md` | yes — rule wording copied into prompts, and the hand-kept `## Hook Text` and `## Permissions` copies | `.bkit/instructions.md` (rules entries, `## Hook Text`, `## Permissions`); `.bkit/core/engine/tools/instructions-sources.ts` lines 8-9 (`pnpm instructions:sync` rewrites the rule text and catalog copies; hook text and permissions are fixed by hand) | partial | Action: each task that changes a hook message or a shipped permission row (Tasks 1, 2, 3, 4, 5, 6, 9, 11, 13, 14) hand-edits its `## Hook Text` or `## Permissions` entries and keeps `.bkit/core/engine/tools/instructions-sources.test.ts` green; Task 19 edits the rules entries first, checks with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then syncs. |
| ledger format | `.bkit/jsonl.md` (source `.bkit/core/.bkit/jsonl.md`) | yes — friction rows from the roll-up | `.bkit/core/.bkit/jsonl.md` § Write Idiom, § Per-Kind Fields, § Categories | covered | The roll-up writes `permission-prompt` rows keyed under 60 characters. No update. |
| decisions | `docs/decisions.jsonl` | yes | rows listed in `Pre-Flight` § Project Context | covered | Nine plan decision rows appended, and the guard-context row revised for Q1 (`**Ledger rows:**`). |
| knowledge | `docs/knowledge.jsonl` | yes | rows listed in `Pre-Flight` § Project Context | covered | The retired-entry and driver-ownership gotchas shape Tasks 5 and 14; the planned-test-file, empty-catch and text-ceiling gotchas shape where each existing test is rewritten, the hook parts' catches and Task 19's word count. |

## Data Schema Integration

No database. The feature reads and writes git-common outbox files, `package.json` and `.bkit/friction.jsonl`, all described in `docs/data-schema.md`.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/logs/{FID}/.lock` in the main checkout (exists = workflow context; `locks.ts` path shape); `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` (exists or unreadable = managed run; #260 design § Private files); `package.json` `bkit.guard`; `git status --porcelain=v1 --untracked-files=normal` output; the hold-once digest files under `os.tmpdir()/bkit-antigravity-retry-{uid}/`.
- **Output (Write):** `<git-common>/bkit-outbox/manage/{PARENT_FID}/inbox.jsonl` (append `{at, worker, fid, line}` while a managed run is active, the #260 D49 shape); `.bkit/friction.jsonl` in the main checkout (`friction` rows through `appendFrictionRow`).

### Data Schema Changes

- **ADD:** `<git-common>/bkit-outbox/guard/retries.jsonl` — one JSON line per retry the guard let through: `at` (ISO string), `host` (`claude` / `codex` / `cursor` / `antigravity` / `opencode`), `session` (string or `null`), `agent` (string or `null`), `cwd` (absolute path), `fid` (string or `null`), `rule` (rule id), `tier` (`refuse-once`), `command` (redacted, at most 300 characters), `hold` (`"store-error"` when the hold-once store failed, else absent). Mode `0600`, folder `0700`, one `appendFileSync` per line. Recorded in `docs/data-schema.md` § Private outbox records (Task 15).
- **ADD:** `<git-common>/bkit-outbox/guard/rollup.json` — `{ "offset": <bytes of retries.jsonl already counted>, "at": <ISO time of the last roll-up> }`, written atomically through `replaceFile` (temp file + rename) while the roll-up holds `withTargetLock` on it (`rollup.json.bkit-lock`, never reclaimed). Recorded in the same section (Task 15).
- **ADD:** `.bkit/friction.jsonl` rows with `key` `guard-retry-{rule id}`, `category` `permission-prompt`, `scope` `universal` (the rule is bkit's, so its tuning applies to every repo), `severity` `LOW`, `by.step` `guard-retries`, no command text; `recurrenceCount` raised by the roll-up's `amount`. No schema change: `friction` already carries every field (`.bkit/core/.bkit/jsonl.md` § Per-Kind Fields), and a non-empty `by.step` passes `writerProblem` (knowledge `journal-step-fallback-noun-verb-mandatory`).
- **ADD:** `package.json` `bkit.guard` — `{ "production"?: string[], "refuseOnce"?: string[] }`, each entry a command prefix (`"vercel rm"`). Documented in `.bkit/core/.bkit/providers.md` § Guardrails (Task 20).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Refuse once, let the identical retry run, and know it was a retry | `.bkit/core/hooks/antigravity-hook.js` | `git grep -n -E "adviseOnceDelivery\|holdOnce\|HOLD_"` over `.bkit/core/hooks` and the five host drivers | `adviseOnceDelivery` (`antigravity-hook.js:285`) — locked multi-digest store, used by Codex and Antigravity; missing a `retried` flag. OpenCode's `ocPendingHolds` set (`bkit-guardrails.js:44-77`) — a second, in-memory copy | EXTEND | Return `retried: true` when the digest was pending; splice the part into the Claude, Cursor and OpenCode drivers. OpenCode's set is a `Supersession Inventory` `DELETE`. |
| Tier table and classifier | `.bkit/core/hooks/guardrails-tiers.js` | read in full; `git grep -l -E "guardrails-tiers\|classifyShell"` | `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule`, `classifyShell` — one implied ask tier | EXTEND | Rename the table `SHELL_TIER_TABLE`, give every row a `tier`, add the production, lost-work and allow rows, and make `classifyShell` take the context and return `hard` / `lost-work` / `production` / `refuse-once` / `secret` / `fetch` / `edit` verdicts. |
| Hard-deny rules | `.bkit/core/hooks/guardrails-deny.js` | read in full | `SHELL_DENY_TABLE` (`force-push`, `root-delete`, `root-chmod`), `gitDenyRule`, `denyRule` | EXTEND | `force-push` drops the `--force-with-lease` exemption; `--no-verify` / `commit -n` / `HUSKY=0` / `core.hooksPath`, `sudo` / `doas`, publish, `gh repo delete`, `bkit:text:ceiling raise`, `bkit manage end` move here from the ask table. |
| Chat / workflow / managed-run context, `git status` lost-work check, consumer rules | `.bkit/core/hooks/guardrails-context.js` | `git grep -l -F -- "--porcelain" -- .bkit/core/hooks` (none); `git grep -n -F ".worktrees" -- .bkit/core/hooks` (none); `hookContext` in `guardrails-cmd.js:213` read; `workflowLockLive` in `locks.ts:300` read (engine-only, cannot be imported by a rendered hook) | `hookContext` gives `cwd` / `root` / `dirs` only | NEW | (a): no hook-side candidate; the engine's lock reader cannot run inside a rendered hook, which has no `node_modules` (`.bkit/core/.bkit/providers.md` § Hooks). `hookContext` stays the input. |
| Retry-log line, inbox copy, redaction | `.bkit/core/hooks/guardrails-retry.js` | `git grep -l -i -e "function redact" -e "redactSecrets" -e "[redacted]" -- .bkit/core`; `git grep -l -F "inbox.jsonl" -- .bkit/core` (none outside docs) | `redact` (`tracker.ts:95`) replaces three env tokens only; `redactUrlParts` (`checks/before/files.ts:119`) strips URL user-info — both engine-only | NEW | (a): no hook-side candidate; both engine helpers are unreachable from a rendered hook and cover a narrower secret set. |
| Production ask only in a chat on a prompting host | `.bkit/core/hooks/guardrails-tiers.js` | as the tier-table row | `classifyShell`'s `host` argument (already used for Codex and OpenCode key reads) | EXTEND | `classifyShell` maps `production` to `ask` only when the context is chat and the host is in `PROMPTING_HOSTS` (`claude`, `cursor`). |
| Consumer `bkit.guard` lists in the engine | `.bkit/core/engine/shared/settings.ts` | read `readBkitConfig`, `invalidTaskCaps`, `invalidBuildPublish`; `git grep -n -E "invalidTaskCaps\(\|invalidBuildPublish\("` | `readBkitConfig` and the `invalid*` validators reported by `checks/before/repo.ts` | EXTEND | Add `guard: { production, refuseOnce }` and `invalidGuardConfig`; `checks/before/repo.ts` reports it like `bkit-tasks-invalid`. |
| Read-tool `.env` refusal on every host | `.bkit/core/hooks/guardrails-read.js` | read in full; `git grep -n "guardrails-read.js"` | `classifyRead` — Cursor and Antigravity only; Claude relies on `Read(...)` ask rows, OpenCode on `permission.read` | EXTEND | `classifyRead` returns `refuse-once` for env files; the Claude driver splices it and its `.claude/settings.json` registration gains `Read`; the OpenCode plugin checks its `read` tool. |
| OpenCode fetch tool off the allowlist | `.bkit/core/.opencode/plugin/bkit-guardrails.js` | read in full; `curlWgetHostAllowed` in `classifyShell` | the curl / wget allowlist check | EXTEND | The plugin applies the same allowlist check to the `webfetch` tool's URL and refuses it once. |
| Edit-path tiers (live hook / permission files, ledgers, `.github/workflows/*`, outside the repo) | `.bkit/core/hooks/gateguard-engine.js` | `grep -n -E "^function\|deny\|ledger\|\.github\|settings\.json\|outside"` over the engine | `prepareAdvice` / advisory gates; `GATE_CONFIG_PATTERNS` (basename regexes) and `isTemplateCopy` (substring match, `gateguard-engine.js:48-53`); no edit-path deny exists | EXTEND | Add `editTier(filePath, ctx)` and call it first in each host's gateguard driver block. It matches repo-root-relative live paths only, never a basename or substring, so bkit's own sources (`.bkit/core/**`, `.bkit/shared/**`) and template copies (`.bkit/templates/**`) are never live files. |
| Shell redirect into a ledger | `.bkit/core/hooks/guardrails-tiers.js` | `shellEditTargets` evidence read in `classifyShell` | `shellEditTargets` (`guardrails-shell.js`) already lists redirect targets | EXTEND | `classifyShell` checks the targets against the ledger list before the edit advisory. |
| Permission-file backstop without asks | `.bkit/core/engine/install/shell-permissions.ts` | `grep -n -E "^export\|SHELL_ASK_TABLE\|ask"` | `buildClaudeShellPermissions`, `buildOpencodeShellPermissions`, `renderClaudeSettingsJson` | EXTEND | Generate deny rows from the hard tier only and no ask rows; drop `appendOpencodeAskEntries` and the lease ask overrides. |
| Prune shipped asks from existing installs | `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/modules/opencode.ts` | `grep -n -E "RETIRED_"`; knowledge `changed-generated-shell-permission-rows-linger-as-consumer-rows` | `RETIRED_SETTINGS_ENTRIES`, `RETIRED_OPENCODE_BASH_ENTRIES` (empty, `"deny"` only), `reconcileOpencodeJson` | EXTEND | Register every ask row v6.2.0 shipped; widen the OpenCode table to `"deny" \| "ask"` and to the `read` and `webfetch` maps. |
| Count N retries in one friction row | `.bkit/core/engine/ledgers/journal.ts` | read `appendFrictionRow` and `recurrence` | `appendFrictionRow` raises `recurrenceCount` by one, reopens `CLOSED` | EXTEND | Add `options.amount` (default 1) used by `recurrence` and by the first row. |
| `bkit guard retries` command and roll-up | `.bkit/core/engine/commands/workflow/guard.ts` | `ls .bkit/core/engine/commands/workflow/`; `grep -n import .bkit/core/engine/commands/registry.ts`; `outboxRoot` / `sessionCheckout` in `commands/lib.ts:1188-1195` | no `guard` noun; `ledgers.ts` handles ledgers, not outbox files | NEW | (a): no command reads guard outbox files; it reuses `outboxRoot`, `sessionCheckout`, `appendFrictionRow`, `withTargetLock` and `replaceFile`, and registers in `registry.ts`. |
| Exclusive lock around one roll-up | `.bkit/core/engine/ledgers/status.ts` | `git grep -n -E "withTargetLock\|createExclusive\|bkit-lock" -- .bkit/core/engine`; read `withTargetLock` (`status.ts:1052`) and `.bkit/core/.bkit/jsonl.md` § Write Idiom | `withTargetLock(target, fn, waitMs)` — exclusive `<target>.bkit-lock`, bounded 10 s wait, never reclaimed (the error names the lock file to remove) | EXTEND | Reused unchanged on `rollup.json`; the plan's own `rollup.lock` with a 60 s stale reclaim is dropped. Reclaiming a lock whose holder is only slow would let two roll-ups count the same retries, which success criterion 6 forbids, so the engine's never-reclaim contract is the right one here too. |
| Atomic write of the roll-up cursor | `.bkit/core/engine/commands/workflow/context.ts` | `git grep -l "renameSync" -- ".bkit/core/engine/*.ts"` (11 files, every use private or inline); `git grep -n "^export function .*[Aa]tomic" -- ".bkit/core/engine/*.ts"` (none) | `replaceFile(file, tmp, content)` (`context.ts:545`, private: write temp, rename, remove the temp on failure); the inline temp + `renameSync` in `cachedBkitOutdated` (`shared/bkit-latest.ts:141`) | EXTEND | Export `replaceFile` and call it from `guard.ts`, so no third copy of the idiom is written. |
| Keep consumer hooks on `Bash` when the guardrails matcher becomes `Bash\|Read` | `.bkit/core/engine/install/write.ts` | read the `PreToolUse` group merge (`write.ts:255-291`) | the group merge moves consumer hooks of a template group into the template's group | EXTEND | When the template group's matcher widens, consumer hooks that sat in the old `Bash` group stay in a `Bash` group, so they never start running on `Read`. |
| Isolate tests from the developer's user-level host config | `vitest.setup.ts` | read `vitest.setup.ts:95-103` | per-worker `XDG_CONFIG_HOME`, `XDG_CACHE_HOME` and `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` overrides | EXTEND | Add the `BKIT_*_USER_CONFIG` overrides beside them, so no existing `bkit check` test reads a real `~/.claude/settings.json` or `~/.codex/config.toml`. |
| Find and migrate local ask rules | `.bkit/core/engine/install/local-asks.ts` | `git grep -l -F "prefix_rule" -- .bkit/core/engine` (none); `git grep -l -F "settings.local.json"` → `checks/tips/detect.ts`, `install/cloud-env.ts`, `install/write.ts`; read `claudeSettingsHas` / `codexTopLevelHas` (`detect.ts:673-685`) | `claudeSettingsHas` tests key presence only; `pruneRetiredSettingsEntries` (`write.ts:672`) prunes exact shipped values, not consumer-written ones | NEW | (b): `pruneRetiredSettingsEntries` asserts that only registered bkit-shipped entries leave `deny` / `ask` (`assertRetirableEntry`, `write.ts:514`); widening it to consumer-written rules breaks that contract. The new module reuses `readJsonFile` / `readTextFile` (`shared/json.ts`). |
| Report local and user-level asks and alignment-breaking user settings | `.bkit/core/engine/checks/after/host-permissions.ts` | `git grep -l -F "approval_policy" -- .bkit/core/engine` (none); `grep -n -E "detect[A-Z]"` over `checks/after/index.ts`; `antigravityGlobalMcpPath` env-override pattern (`detect.ts:519`) | `runPostInstallCheck` detector list; the `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` override pattern for user-level paths | NEW | (a): no detector reads permission modes or approval settings; it reads through `local-asks.ts` and joins `runPostInstallCheck` like the other `checks/after/*` detectors. |
| Tier matrix fixtures | `tests/fixtures/guard-tiers/refuse-once.json`, `tests/fixtures/guard-tiers/hard.json`, `tests/fixtures/guard-tiers/secret.json`, `tests/fixtures/guard-tiers/lost-work.json`, `tests/fixtures/guard-tiers/production.json` | `ls tests/fixtures/guard-tiers` (missing); `tests/fixtures/` holds reusable fixtures (`docs/testing.md` § Where tests live) | inline case tables in `guardrails-parity.integration.test.ts` | NEW | (a): probe cases must live in files, never on a Bash command line (standing constraint); no fixture set exists. |
| Unit suite for the tier parts | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | `ls .bkit/core/engine/audits/hooks/` (12 files, no tier unit suite); `grep -n -E "it\(\""` over `guardrails-parity.integration.test.ts` | `guardrails-parity.integration.test.ts` spawns rendered hooks per host (Integration tier) | NEW | (a): no in-process suite for `classifyShell`; pure rule logic belongs at the Unit tier (`docs/testing.md` § Which tier does a behaviour need?). It concatenates the parts as a rendered hook does and runs them with Node's `require` passed in, because `loadHookRuntime` (`shell-permissions.ts:145`) builds a four-part VM with no `require`, `fs` or `child_process`, which cannot run the hold-once store. |
| Integration suite for git-backed tier checks | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | same listing; `grep -n -m 5 -e mkdtemp -e "git init"` over `guardrails-parity.integration.test.ts` and `guardrails-cursor.integration.test.ts` (both run hooks in a plain `mkdtemp` folder, no repository) | none spawn a real git checkout for the guard | NEW | (a): the lost-work, context and retry-log checks cross the local git and filesystem boundary, which no existing suite sets up. |
| `bkit guard retries` suite | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` | `ls .bkit/core/engine/commands/workflow/` | none for a `guard` noun | NEW | (a): tests the `NEW` command. |
| `local-asks.ts` suite | `.bkit/core/engine/install/local-asks.test.ts` | `ls .bkit/core/engine/install/` pattern `*.test.ts` | none | NEW | (a): tests the `NEW` module. |
| `host-permissions.ts` suite | `.bkit/core/engine/checks/after/host-permissions.test.ts` | `ls .bkit/core/engine/checks/after/` | none | NEW | (a): tests the `NEW` detector. |
| Old local-ask shape fixture | `tests/fixtures/local-asks-6.2.0/` | `ls tests/fixtures/` pattern `codex-6.2.0`, `antigravity-5.1.0` | version-named fixture folders for other migrations | NEW | (a): no fixture holds local ask rules; it follows the version-named folder convention. |

## Architecture & Component Changes

Verdict flow for one shell call, the same on all five hosts: `classifyShell(c, host, ctx)` → hard deny (`denyRule`, hard tier rows, ledger redirect, a depth or length limit hit) → lost-work rows (`ctx.workAtRisk`; at risk or unknown = hard deny, else refuse-once or allow by location) → plain `reset` / `restore` / `clean` / `stash push` (allow in a feature worktree with nothing at risk, else refuse-once) → production rows (ask only in a chat on a prompting host, else hard deny with advice) → refuse-once rows (shipped, then consumer `bkit.guard.refuseOnce`, and a parse past its deadline) → secret / fetch / edit advisories. The driver's `bkit:start` block turns `refuse-once` into one `holdOrRetry` call (`guardrails-retry.js`), which runs `adviseOnceDelivery`, logs a retry with `logRetry` and allows the call. It then hands the code below `bkit:end` the same host decision shape it reads today (deny, ask, allow with a reason). Every other failure stays fail-open.

**`ctx` contract.** Each driver builds `ctx` from `hookContext` and passes it once through `withGuardContext(ctx)` (`guardrails-context.js`), which adds `ctx.guard` (`mode`, `location`, `fid`, `commonDir`, `root`; Task 1), `ctx.workAtRisk(paths, flags)` (Task 7) and `ctx.consumerRules` (Task 12), so Tasks 7 and 12 change only that part, not the five drivers. `classifyShell` treats an absent `ctx.workAtRisk` as at risk (so lost-work rows are hard), an absent `ctx.guard` as `{ mode: "chat", location: "feature" }`, and absent `ctx.consumerRules` as empty lists. Each verdict carries `table`, the row's tier in the table (`hard`, `lost-work`, `production`, `refuse-once`, `allow`). `loadHookRuntime` keeps its four parts and loads no context part, because its VM has no `require` or `child_process`; the permission generator and `verifyShellPermissionParity` read `table`, so only unconditional `hard` rows become permission-file deny rows.

**Ledger rows:** `1143-guard-context-from-workflow-lock-and-manage-marker`, `1143-consumer-guard-rules-in-package-json-bkit-guard`, `1143-bkit-guard-retries-command-and-friction-rollup`, `1143-one-hold-once-store-for-all-five-hosts`, `1143-production-tier-default-branch-and-every-pr-merge`, `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`, `1143-prompting-hosts-and-opencode-webfetch-refused-once`, `1143-local-ask-migration-moves-stack-asks-to-guard-production`, `1143-no-guard-rule-for-skip-ci-on-code-commits`, `1143-manager-due-item-and-verdict-on-guard-retries`, `1143-friction-amount-moves-onto-updates`, `967-review-deny-parse-cut-fails-open`, `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77`, `1006-make-shell-hooks-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-45`, `967-review-computed-program-name`, `1143-map-five-harms-to-guard-tier-rules`

### Database Migrations

None — no database. The install-side migration (local asks) is in § Install below and in `docs/migrations.md`.

### Shared hook parts

#### [MODIFY] `.bkit/core/hooks/antigravity-hook.js`

- **Existence Check:** exists (323 lines, read in full).
- `adviseOnceDelivery(hook, sessionId, signature, advisory)` returns `{ decision, delivered, retried, storeError }`; `retried` is true only on the pending-digest branch (line 304), false on every store-error branch, where `storeError` is true so the retry line can record `hold: "store-error"`. `adviseOnce` and existing callers keep working: they read `decision` / `delivered` only.
- Header comment names all five drivers as users. Joins `HOOK_SOURCES` in `.bkit/core/engine/tools/instructions-sources.ts` (Task 5), because its `AG_RETRY_SUFFIX` becomes the refusal text on all five hosts.

#### [MODIFY] `.bkit/core/hooks/guardrails-tiers.js`

- **Existence Check:** exists (517 lines, read in full).
- `SHELL_ASK_TABLE` → `SHELL_TIER_TABLE`: each row gains `tier` (`refuse-once`, `lost-work`, `production`, `allow`) and `id`. New rows: `git stash` split (`list` / `show` → `allow`; `push` → `refuse-once` in the main checkout, `allow` in a feature worktree with nothing at risk; `pop` / `apply` → `refuse-once`; `drop` / `clear` → `lost-work` always at risk), plain `git reset`, `git restore` and `git clean` (`allow` in a feature worktree with nothing at risk, else `refuse-once`), `git worktree remove --force`, `git branch -D`, single-file `git restore` / `git checkout --`, main-checkout branch switch, `git push` refspec parsing for the production branch and `v*` tags, `gh pr merge`, `gh release delete`, `git config --global`, `npm i -g` / `pnpm add -g`, `supabase db reset` / `docker compose down` style shared-stack commands as configured prefixes, broad kills (`pkill node`, `killall`), `bkit decisions apply --by=owner` (managed run only).
- `classifyShell(c, host, ctx)` returns `{ tier: "hard" | "production" | "refuse-once" | "ask", rule, what, fix }` or the existing `secret` / `fetch` / `edit` verdicts; `ask` only when the tier is production, `ctx.guard.mode === "chat"` and `PROMPTING_HOSTS.has(host)` (`claude`, `cursor`; `antigravity` stays out until the owner adds it after Task 21 records a shown ask). The Codex `tests jump` special case and the Codex / OpenCode key-read special case fold into the tier rows.
- The analysis-limit branch (line 505) returns `hard` with split advice for a `depth` or `commandBytes` limit and `refuse-once` for a `deadline` limit (`evidenceExpired`, `guardrails-cmd.js:250-262`), instead of `ask`.
- `{{DEFAULT_BRANCH}}` names the production branch; a literal unrendered token (engine-side `loadHookRuntime`, tests) and an empty render (the `EMPTY_TOKENS` fallback in `upgrade.ts:99-103`) both read as `main`.
- A redirect target from `shellEditTargets` that names a ledger file is `hard`.

#### [MODIFY] `.bkit/core/hooks/guardrails-deny.js`

- **Existence Check:** exists (217 lines, read in full).
- `force-push` drops `leaseFlag` and denies `--force-with-lease`; its `fix` text loses the lease exception. New hard rows: `no-verify` (`--no-verify`, `commit -n`, `HUSKY=0` assignment prefix, `git -c core.hooksPath=…`), `privileged` (`sudo`, `doas`), `package-publish`, `gh repo delete`, `bkit:text:ceiling raise`, `bkit manage end`. Each row carries `id` for the retry log and friction key.

#### [MODIFY] `.bkit/core/hooks/guardrails-read.js`

- **Existence Check:** exists (18 lines, read in full).
- `classifyRead` returns `{ tier: "hard", path }` for a key file and `{ tier: "refuse-once", path }` for an env file.

#### [MODIFY] `.bkit/core/hooks/gateguard-engine.js`

- **Existence Check:** exists (377 lines; functions listed).
- New `editTier(filePath, ctx)`: `hard` for live hook and permission files (`.claude/settings.json`, `.claude/settings.local.json`, `.claude/hooks/*`, `.cursor/hooks/*`, `.cursor/hooks.json`, `.codex/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.opencode/plugin/*`, `.opencode/opencode.json`, `.agents/plugins/bkit/hooks/*`, `.agents/plugins/bkit/hooks.json`) and ledger files (`docs/{decisions,knowledge,failures,deferrals}.jsonl`, `.bkit/{friction,stats,issues}.jsonl`); `refuse-once` for `.github/workflows/*` and any path outside the repo root; else null. Each pattern is anchored to the path relative to the repo root, never matched by basename or substring, so `.bkit/core/.claude/hooks/*`, `.bkit/shared/.claude/settings.json` and `.bkit/templates/**` are never live files.
- An `editTier` refusal holds under its own `adviseOnceDelivery` key (`gateguard-edit`), apart from the checklist hold's `gateguard` key, so neither gate releases or repeats the other's hold.

#### [new] `.bkit/core/hooks/guardrails-context.js`

- **Reuse Check:** `Reuse Inventory` row "Chat / workflow / managed-run context…", reason (a).
- `withGuardContext(ctx)` returns `ctx` with `guard`, `workAtRisk` and `consumerRules` attached (see the `ctx` contract); each driver calls it once (Task 5).
- `guardContext(ctx)` → `{ mode: "chat" | "workflow" | "managed", location: "main" | "feature", fid, commonDir, root }` from one `git rev-parse --git-common-dir --show-toplevel` (2 s timeout), `.worktrees/{FID}` in the path, `docs/plans/*/logs/{FID}/.lock` in the main checkout, and any `<git-common>/bkit-outbox/manage/*/active` (unreadable = managed). The main checkout is `workflow` while a live lock's FID has no `.worktrees/{FID}` folder (Q1 A). (Task 1)
- The FID from the path segment must match the canonical slug (lowercase letters, digits and hyphens, starting with a digit) before it builds a lock path or reaches a retry line; otherwise `fid` is `null` (knowledge `fid-from-untrusted-marker-needs-slug-allowlist`).
- Every git spawn runs with `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE` removed from its environment, so a leaked variable cannot point the check at another repository.
- `workAtRisk(ctx, paths)` → `true` / `false` from one `git status --porcelain=v1 --untracked-files=normal` (2 s timeout); a timeout, a non-zero exit or no repository returns `true`; `git clean -x` / `-X` always returns `true`. (Task 7)
- `consumerGuardRules(root)` reads `package.json` `bkit.guard`; malformed → empty lists. (Task 12)
- Fail-open: any throw outside `workAtRisk` returns `{ mode: "chat", location: "feature" }`; each catch is an empty commented catch that returns that default, listed in the `defensive.empty-catch` override in `slop-scan.config.json` with a `_reason`.

#### [new] `.bkit/core/hooks/guardrails-retry.js`

- **Reuse Check:** `Reuse Inventory` row "Retry-log line, inbox copy, redaction", reason (a).
- `redactCommand(text)` replaces `KEY=value` assignment values, `Authorization:` / `Bearer` / `token` values, URL user-info and long token-shaped words (`gh[pousr]_…`, `sk-…`, 32+ hex or base64 characters) with `[redacted]`, then cuts to 300 characters.
- `logRetry(entry, guard)` appends one line to `<commonDir>/bkit-outbox/guard/retries.jsonl` (folder `0700`, file `0600`, one `appendFileSync`) and, for each manage folder whose `active` exists, one `{at, worker, fid, line}` line to its `inbox.jsonl`, and returns `{ logged: true }`. A write failure returns `{ logged: false, problem }` from its catch, and the driver adds `[bkit-guard] retry not logged: {problem}` to the reason it returns with the allowed call. No catch only logs, so `defensive.error-swallowing` stays clear; the file joins the `defensive.empty-catch` override in `slop-scan.config.json` with a `_reason`.
- `holdOrRetry(hook, key, signature, text, entry, guard)` is the one refuse-once path every driver calls: it runs `adviseOnceDelivery`, calls `logRetry` on a `retried` or `storeError` result (the line records `hold: "retried"` or `hold: "store-error"`), and returns `{ allow, reason }`, so the five drivers carry no copy of the sequence (Task 2).
- Joins `HOOK_SOURCES` in `.bkit/core/engine/tools/instructions-sources.ts` with its `## Hook Text` entry (Task 2); `guardrails-context.js` joins the same way (Task 1).

#### [MODIFY] `.bkit/core/hooks/guardrails-advice.js`

- **Existence Check:** exists (83 lines, read in full).
- `composeAdvice` gains `hard`, `production` and `refuse-once` texts: the rule id, the reason, and for refuse-once "an identical retry in this session runs and is logged for review"; for production outside a prompting chat, "run it from a direct Claude Code or Cursor chat". The ask text no longer says the user must have asked for the exact command.

### Host drivers

#### [MODIFY] `.bkit/core/.claude/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (123 lines, read in full).
- Requires `node:crypto` and splices `guardrails-read.js`, `guardrails-context.js`, `guardrails-retry.js` and `antigravity-hook.js`. `bkitGuardrails` handles `Read` (`file_path`) as well as `Bash`; `refuse-once` → `adviseOnceDelivery("guardrails", dedupKey(session_id, agent_id), signature, text)`; `ask` only from `classifyShell`'s production verdict. Driver below `bkit:end` unchanged: the `bkit:start` block hands it the deny / ask / allow decision it reads today.

#### [MODIFY] `.bkit/core/.codex/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (158 lines, read in full).
- `decideShell` uses the shared verdicts; the `hold` path logs a retry when `retried`; the signature resolves `cwd` with `path.resolve` (Task 5). Driver unchanged.

#### [MODIFY] `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (193 lines, read in full).
- Requires `node:crypto`, splices the three parts; `refuse-once` → hold-once `deny`; production `ask` only in a chat; `decideRead` uses the new `classifyRead` tiers. Driver unchanged.

#### [MODIFY] `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`

- **Existence Check:** exists (154 lines, read from line 30).
- Splices `guardrails-context.js` and `guardrails-retry.js`; the ask tier becomes hold-once; production is a hard deny, and stays one until the owner adds Antigravity to `PROMPTING_HOSTS` after Task 21 records a shown ask. `decideRead` uses the new tiers. Driver unchanged.

#### [MODIFY] `.bkit/core/.opencode/plugin/bkit-guardrails.js`

- **Existence Check:** exists (138 lines, read in full).
- Imports `node:fs`, `node:os`, `node:crypto`; splices `guardrails-read.js`, `guardrails-context.js`, `guardrails-retry.js` and `antigravity-hook.js`; handles the `read` and `webfetch` tools; `refuse-once` → `adviseOnceDelivery`. `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX` and `holdOnceKey` are deleted (`Supersession Inventory`). The driver below `bkit:end` is unchanged (`hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`).

#### [MODIFY] gateguard drivers: `.bkit/core/.claude/hooks/bkit-gateguard.cjs`, `.bkit/core/.cursor/hooks/bkit-gateguard.cjs`, `.bkit/core/.codex/hooks/bkit-gateguard.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, `.bkit/core/.opencode/plugin/bkit-gateguard.js`

- **Existence Check:** all five exist (listed).
- Each calls `editTier` first inside its `bkit:start` block; `hard` → deny every call, `refuse-once` → hold-once with retry log. The OpenCode and Claude gateguard drivers splice `antigravity-hook.js`, `guardrails-context.js` and `guardrails-retry.js` where they do not already.

### Install

#### [MODIFY] `.bkit/shared/.claude/settings.json`

- **Existence Check:** exists (read in full).
- `permissions.ask` removed (the five `Read(./.env…)` rows included) (Task 14); the `bkit-guardrails.cjs` `PreToolUse` matcher becomes `Bash|Read` (Task 9). `permissions.deny` keeps the three key-file `Read` rows.

#### [MODIFY] `.bkit/shared/.opencode/opencode.json`

- **Existence Check:** exists (lines 1-30 read).
- `permission.read` loses `*.env` / `*.env.*` asks; `permission.webfetch` becomes `"allow"`; `permission.bash` loses `curl *` / `wget *` asks.

#### [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`

- **Existence Check:** exists (659 lines; exports listed).
- `verifyShellPermissionParity` maps a verdict by its `table` tier: `hard` → deny; `refuse-once` and `production` → ask while the generator still writes ask rows (Tasks 3 and 4), then → no row (Task 14); `lost-work` and `allow` → no row. `CANONICAL_REPRESENTATIVES` follows the same mapping. (Tasks 3, 4 and 14)
- `buildClaudeShellPermissions` returns `{ deny }` from the hard tier only, plus the permission-mode tool deny the owner decision names (the tool name is confirmed against `claude` 2.1.317 in Task 14); `renderClaudeSettingsJson` writes no `permissions.ask`; `buildOpencodeShellPermissions` writes deny globs only; `appendOpencodeAskEntries` and the lease ask overrides are deleted.

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** exists (1160 lines; lines 455-515 read).
- The `PreToolUse` group merge (`write.ts:255-291`) keeps consumer hooks of the old guardrails `Bash` group in a `Bash` group when the template's matcher widens to `Bash|Read`, so a consumer hook never starts running on `Read` (Task 9).
- `RETIRED_SETTINGS_ENTRIES` gains every `permissions.ask` value v6.2.0 shipped in `.claude/settings.json` (the 41 rows of `git show v6.2.0:.bkit/shared/.claude/settings.json` lines 65-107, the five `Read(./.env…)` rows included). `RETIRED_OPENCODE_BASH_ENTRIES` widens to `Record<string, "deny" | "ask">` and gains the v6.2.0 `ask` keys; a sibling `RETIRED_OPENCODE_PERMISSION_ENTRIES` covers `permission.read` `*.env` / `*.env.*` and `permission.webfetch` `"*": "ask"`.

#### [MODIFY] `.bkit/core/engine/install/modules/opencode.ts`

- **Existence Check:** exists (631 lines; `reconcileOpencodeJson` lines 470-490 read).
- `reconcileOpencodeJson` prunes retired `ask` entries from `bash`, `read` and `webfetch`, unless the template still ships the key.

#### [new] `.bkit/core/engine/install/local-asks.ts`

- **Reuse Check:** `Reuse Inventory` row "Find and migrate local ask rules", reason (b).
- `findLocalAsks(cwd)` → per host the ask entries in `.claude/settings.local.json` `permissions.ask`, `.codex/rules/*.rules` `prefix_rule(… decision="prompt")` and root `opencode.json` `permission.*` asks. `migrateLocalAsks(cwd, { dryRun })` drops entries the tiers cover, moves `Bash(…)` / shell entries naming other programs to `package.json` `bkit.guard.production` (deduplicated), keeps non-shell asks, writes each file once, and returns the moved and kept entries for the upgrade summary. Idempotent.

#### [MODIFY] `.bkit/core/engine/commands/install/upgrade.ts`

- **Existence Check:** exists (`runUpgradeCommand` at line 637).
- `runUpgradeCommand` calls `migrateLocalAsks` after the payload walk and prints its summary; `--dry-run` reports without writing.

### Engine

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** exists (458 lines; lines 250-434 read).
- `BkitConfig.guard: { production: string[]; refuseOnce: string[] }`, defaults empty; `invalidGuardConfig(raw)` lists malformed keys.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`

- **Existence Check:** exists (lines 60-80 read).
- `detectInvalidGuardConfig` advisory `bkit-guard-invalid`, modelled on `detectInvalidTaskCaps`, with the fix inline.

#### [MODIFY] `.bkit/core/engine/ledgers/journal.ts`

- **Existence Check:** exists (305 lines; lines 200-305 read).
- `appendFrictionRow(bookRoot, row, { checkpoint?, amount? })`: `amount` (integer >= 1, default 1) sets the first row's `recurrenceCount` and the raise in `recurrence`.

#### [new] `.bkit/core/engine/commands/workflow/guard.ts`

- **Reuse Check:** `Reuse Inventory` row "`bkit guard retries` command and roll-up", reason (a).
- `guardCommand` with verb `retries --since=<ISO time>`: reads `retries.jsonl` under `outboxRoot(cwd)`, prints lines at or after `--since`, then `rollupGuardRetries(cwd)` counts per rule the lines past `rollup.json`'s `offset`, appends one friction row per rule with `amount` to `sessionCheckout(cwd)`'s `.bkit/friction.jsonl`, and advances the cursor with `replaceFile` (temp file + rename), all inside `withTargetLock(rollup.json, …)` (`rollup.json.bkit-lock`, 10 s bounded wait, never reclaimed; the error names the lock file) so two worktrees never count the same retries. Each friction row carries key `guard-retry-{rule id}` and `by.step` `guard-retries`, and holds the rule id and count only, never command text. Exported `rollupGuardRetries` is the function #1073 calls. Exit 2 on a bad `--since`, before any roll-up. (Task 15)

#### [MODIFY] `.bkit/core/engine/commands/registry.ts`

- **Existence Check:** exists (63 lines; imports read).
- Registers `guardCommand`.

#### [new] `.bkit/core/engine/checks/after/host-permissions.ts`

- **Reuse Check:** `Reuse Inventory` row "Report local and user-level asks…", reason (a).
- `detectHostPermissionAsks(cwd)` (repo-local, via `findLocalAsks`) and `detectUserHostSettings()` (user-level `~/.claude/settings.json` asks and `permissions.defaultMode`, `~/.codex/config.toml` `approval_policy` / `approvals_reviewer`, `~/.config/opencode/opencode.json` asks, `~/.cursor/cli-config.json` asks, Antigravity's permission preset). Each user path honours a `BKIT_*_USER_CONFIG` override, like `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`. Findings carry the exact fix; every finding is an advisory, never a blocker; the module never writes. The repo-local `.cursor/cli.json` is regenerated whole on install, so it needs no detector or migration, and Antigravity has no repo-local ask file. (Task 18)

#### [MODIFY] `.bkit/core/engine/checks/after/index.ts`

- **Existence Check:** exists (539 lines; detector calls listed).
- `runPostInstallCheck` pushes both detectors' findings into `phase3`.

### Docs, rules and prompts

#### [MODIFY] `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`

- **Existence Check:** both exist; rules lines 93-112 read.
- § Pushes, § Destructive git, § Other parallel agents, § Pre-push, § Force push, § Production merge describe the tiers; no sentence tells an agent to expect an ask outside production. The rewrite is word-neutral against the ceilings (Task 19). `pnpm instructions:sync` rewrites only the rule and catalog copies in prompts and workflows; the `## Hook Text` and `## Permissions` copies in `.bkit/instructions.md` are kept by hand, so each task that changes a hook message or a permission file edits them, and `.bkit/core/engine/tools/instructions-sources.test.ts` checks them.

#### [MODIFY] `.bkit/core/engine/tools/instructions-sources.ts`

- **Existence Check:** exists (`HOOK_SOURCES` at line 309 read).
- `HOOK_SOURCES` gains `.bkit/core/hooks/guardrails-context.js` (Task 1), `.bkit/core/hooks/guardrails-retry.js` (Task 2) and `.bkit/core/hooks/antigravity-hook.js` (Task 5), so `## Hook Text` must hold their messages; each task adds the matching hand-kept entry.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

- **Existence Check:** exists (`replaceFile` at line 545 read).
- `replaceFile(file, tmp, content)` is exported unchanged, for `guard.ts` (Task 15).

#### [MODIFY] `slop-scan.config.json`

- **Existence Check:** exists (lines 150-180 read).
- The `defensive.empty-catch` override's file list gains `.bkit/core/hooks/guardrails-context.js` (Task 1) and `.bkit/core/hooks/guardrails-retry.js` (Task 2), each with a `_reason` naming the fail-open contract.

#### [MODIFY] `vitest.setup.ts`

- **Existence Check:** exists (lines 92-106 read).
- Per-worker `BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG`, `BKIT_OPENCODE_USER_CONFIG`, `BKIT_CURSOR_USER_CONFIG` and `BKIT_ANTIGRAVITY_USER_CONFIG` point at empty scratch paths beside the existing `XDG_*` overrides (Task 18).

#### [MODIFY] `docs/testing.md`

- **Existence Check:** exists (headings read).
- § Test data names the new `BKIT_*_USER_CONFIG` overrides beside the existing per-worker isolation (Task 18).

#### [MODIFY] `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md`, `.claude/agents/utility-new-release.md` (+ `.opencode/agents/utility-new-release.md`, `.codex/agents/utility-new-release.toml`), `docs/security.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/migrations.md`

- **Existence Check:** all exist (listed this session).
- Rows per `Documentation Updates`.

### Tests and fixtures

#### [new] `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`, `.bkit/core/engine/commands/workflow/guard.integration.test.ts`, `.bkit/core/engine/install/local-asks.test.ts`, `.bkit/core/engine/checks/after/host-permissions.test.ts`

- **Reuse Check:** each tests a `NEW` module or a part with no unit suite today; existing suites (`guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts`, `shell-permissions.test.ts`, `journal.test.ts`, `settings.test.ts`, `write.test.ts`, `opencode.integration.test.ts`, `upgrade.integration.test.ts`, `checks/after/index.test.ts`) are extended, not copied.

#### [new] `tests/fixtures/guard-tiers/`, `tests/fixtures/local-asks-6.2.0/`

- **Reuse Check:** `Reuse Inventory` rows "Tier matrix fixtures" and "Old local-ask shape fixture", reason (a).

### Deletions

#### [DELETE] `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX`, `holdOnceKey` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`

- A second, in-memory hold-once copy; replaced by `adviseOnceDelivery` (Task 5).

#### [DELETE] `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule` in `.bkit/core/hooks/guardrails-tiers.js`

- Replaced by `SHELL_TIER_TABLE` and the tier classifier (Tasks 3 and 4).

#### [DELETE] the Codex-only `tests jump` branch and the Codex / OpenCode-only key-read branch in `classifyShell` (`.bkit/core/hooks/guardrails-tiers.js`)

- Folded into tier rows that apply on all five hosts (`tests jump` in Task 4, key reads in Task 6).

#### [DELETE] `leaseFlag` in the `force-push` row (`.bkit/core/hooks/guardrails-deny.js`)

- `--force-with-lease` is a hard deny (Task 3).

#### [DELETE] `appendOpencodeAskEntries`, `claudePatternsForAskRule` and the lease ask overrides in `.bkit/core/engine/install/shell-permissions.ts`

- No ask rows are generated (Task 14).

#### [DELETE] `permissions.ask` in `.bkit/shared/.claude/settings.json`; `*.env`, `webfetch`, `curl *` and `wget *` asks in `.bkit/shared/.opencode/opencode.json`

- No shipped ask rule (success criterion 1); pruned from existing installs through the retired-entry tables (Task 14).

### Cron Jobs & Scheduled Tasks

None — the roll-up runs inside `bkit guard retries` and, once #1073 lands, inside `manage close` / `end`; nothing is scheduled.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX`, `holdOnceKey` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` | `adviseOnceDelivery` / `AG_RETRY_SUFFIX` in `.bkit/core/hooks/antigravity-hook.js` | DELETE | A second hold-once implementation; success criterion 4 requires the Codex code reused, not copied. Removed in Task 5. |
| `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule` in `.bkit/core/hooks/guardrails-tiers.js` | `SHELL_TIER_TABLE` and the tier classifier in the same file | DELETE | One implied ask tier replaced by explicit tiers; no caller outside the hooks and `shell-permissions.ts`, both updated (Tasks 3, 4, 14). |
| The Codex-only `tests jump` deny and Codex / OpenCode-only key-read deny branches in `classifyShell` | the tier rows (`tests jump` refuse-once on every host; key-content reads hard on every host) | DELETE | Host-specific branches become one rule for all five hosts (Task 4, Task 6). |
| `leaseFlag` exemption in `force-push` (`.bkit/core/hooks/guardrails-deny.js`) and the lease ask overrides in `appendOpencodeDenyEntries` (`shell-permissions.ts:379-380`) | the hard `force-push` row | DELETE | `--force-with-lease` is a hard deny (owner decision). Tasks 3 and 14. |
| `appendOpencodeAskEntries` and `claudePatternsForAskRule` in `.bkit/core/engine/install/shell-permissions.ts` | none — no ask rows are generated | DELETE | Success criterion 1: no ask rule in the shipped files. Task 14. |
| `permissions.ask` in `.bkit/shared/.claude/settings.json`; `*.env` asks, `webfetch` ask and `curl *` / `wget *` asks in `.bkit/shared/.opencode/opencode.json` | hook tiers (refuse-once) | DELETE | Same criterion; existing installs are pruned through the retired-entry tables (Task 14). |
| Ask rules in repo-local host files of existing consumers | `package.json` `bkit.guard.production` or nothing | DELETE (migrated) | Task 16's migration, recorded in `docs/migrations.md`. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None planned; the build appends a row only for a gotcha it discovers. |
| `docs/decisions.jsonl` | Nine plan decision rows already appended (`**Ledger rows:**`). |
| `docs/architecture.md` | None — every new file kind is already placed. |
| `docs/technology.md` | None — no new library. |
| `docs/data-schema.md` | § Private outbox records: rows for `guard/retries.jsonl` and `guard/rollup.json` (Task 15). |
| `docs/design.md` | Not applicable. |
| `docs/testing.md` | § Test data: the per-worker `BKIT_*_USER_CONFIG` overrides in `vitest.setup.ts` (Task 18). Tiers and file placement unchanged. |
| `docs/observability.md` | § Signals: a `Guard retries` row (Task 15). |
| `docs/security.md` | § Trust boundaries, CLI and project hooks row: the tier model and the owner-only retry log (Task 20). |
| `docs/migrations.md` | § Migrations: a row for the retired v6.2.0 shipped asks (Task 14) and one for the local-ask migration (Task 16). |
| `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` | § Git, CI & Merges bullets rewritten for the tiers, word-neutral, then synced into prompts (Task 19); the hand-kept `## Hook Text` and `## Permissions` copies change in each task that changes a hook message or permission file (Tasks 1-6, 9, 11, 13, 14). |
| `.bkit/core/.bkit/providers.md` | § Codex CLI — three deviations, § Guardrails, § Hooks part table, § Permissions / auto-approve, `bkit.guard` config (Task 20), and the live-check results (Task 21). |
| `.bkit/core/.bkit/prompts.md` | The Guardrails row (line 450) (Task 20). |
| `.bkit/core/.bkit/cli.md` | The `bkit guard retries` verb (Task 15). |
| `.claude/agents/utility-new-release.md` and its `.opencode` / `.codex` copies | It runs from a direct chat on a prompting host; the merge and tag push hit the owner's ask (Task 20). |
| Cron / scheduled-jobs doc | Not applicable — no scheduled task. |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | The private outbox files (`guard/retries.jsonl`, `guard/rollup.json`) are ignored by the reverted code and can be deleted by hand. |
| **Code** | `git revert {COMMIT}` of the build's commits, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` to re-render hooks and permission files. | A consumer who already upgraded keeps the migrated `bkit.guard.production` entries and loses the local ask rows; the upgrade summary listed each one, so they can be restored by hand. The retired shipped asks come back only if the revert restores the template rows. |
| **Risk window** | Between a consumer's `bkit upgrade` and a fix release. | The hard-deny backstop rows stay in the permission files throughout, so a reverted or broken hook never leaves force push or root deletes unguarded. |

## Agent Execution Runbook

Build order: the context and retry parts and the hard tier (Group 1); the tier table, the five-host refusal and shell secrets (Group 2); lost work, feature-worktree cleanups, the Read tool and friction amounts (Group 3); production, consumer rules and edits (Group 4); permission files, the guard command, the migration and the tier matrix (Group 5); then `bkit check`, rule wording, docs, live checks and the rebuild (Group 6). Every probe command a test runs is read from a file under `tests/fixtures/guard-tiers/`; no task puts a guarded command on a Bash command line, and live-check prompts (Task 21) are passed to the host CLI from a file. One PR for all tasks is fine.

- **Mirror re-render:** Tasks 3, 6, 9, 11, 13 and 14 end with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, so the mirror-parity tests (`T6 — guardrails.cjs installed mirror is its rendered template` in `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, and `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`) pass at each group gate; Task 11 re-renders because its own updated T6 test needs the new token rendered. A task before its group's re-render names the Cursor suite without its T6 block.
- **Hand-kept instruction copies:** each task that changes a hook message or a shipped permission edits its entries under `## Hook Text` or `## Permissions` in `.bkit/instructions.md` and names `.bkit/core/engine/tools/instructions-sources.test.ts` in `DONE WHEN`; `pnpm instructions:sync` does not write those sections.
- **Existing tests:** in a test file the same group's `TEST FIRST` names, the tests step rewrites every existing test the group's change flips, and the listed ones are recorded red; in any other test file, the code step of the task whose change flips a test rewrites it under `UPDATE` (knowledge `steps-finish-refuses-a-code-step-whose-planned-test-file-changed`).

<!-- bkit:group 1 start -->

### TASK GROUP 1: Guard context, the private retry log and the hard-deny tier

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Tell a chat from a workflow or managed run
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

- [x] **TASK 2:** Make the hold-once store report a retry, and log each retry privately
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

- [x] **TASK 3:** Move the always-refused commands into the hard-deny tier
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The tier table, the refusal on all five hosts and shell secrets

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Replace the ask table with the tier table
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

- [x] **TASK 5:** Refuse once through the shared hold-once store on all five hosts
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

- [x] **TASK 6:** Put secret reads and off-allowlist fetches into the tiers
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

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Lost work, feature-worktree cleanups, the Read tool and friction counts

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Check for work that a destructive git command would lose
  - **UPDATE:** `.bkit/core/hooks/guardrails-context.js`: `workAtRisk` (one `git status --porcelain=v1 --untracked-files=normal`, 2 s timeout, `GIT_*` stripped; a timeout, a non-zero exit or no repository counts as at risk; `git clean -x` / `-X` always counts as at risk); `withGuardContext` attaches `ctx.workAtRisk`
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: the `SHELL_TIER_TABLE` lost-work rows call `ctx.workAtRisk` (at risk or unknown → `hard`; clean → `refuse-once` in the main checkout, `allow` in a feature worktree); `branch -D` checks merged or pushed; single-file `restore` / `checkout --` of a modified path is `hard`
  - **CREATE:** `tests/fixtures/guard-tiers/lost-work.json`: the lost-work probe commands
  - **READ:** `withGuardContext` in `.bkit/core/hooks/guardrails-context.js`: the `ctx` the drivers build (Tasks 1 and 5)
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1, 4, 5
  - **DONE WHEN:** `workAtRisk` exists and every driver's `ctx` carries it through `withGuardContext`; Task 4's lost-work cases in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` still pass unchanged, because an absent `ctx.workAtRisk` counts as at risk; the seven tests below pass; `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (without its T6 mirror tests, which Task 9's re-render settles) pass, their plain temp folders counting as at risk; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard over uncommitted work is a hard deny` fails on a reset over a modified file not being "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean feature worktree is allowed` fails on the clean worktree reset being refused
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean main checkout is refused once` fails on the clean main-checkout reset not being "refuse-once"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk` fails on a broken `git` on `PATH` letting the reset through
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › branch -D is hard unless merged or pushed, then refused once` fails on an unmerged branch delete not being "hard"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny` fails on the restore being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree` fails on the forced clean being allowed in a clean feature worktree

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Let feature-worktree cleanups run, and refuse main-checkout changes once
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: plain `git reset`, `git restore`, `git clean` and `git stash push` are `allow` in a feature worktree when `ctx.workAtRisk` finds nothing at risk, else `refuse-once`; in the main checkout a branch switch, `git stash push` and plain `reset` / `restore` / `clean` are `refuse-once`; `bkit decisions apply --by=owner` is `hard` only when `ctx.guard.mode` is `managed`
  - **UPDATE:** `tests/fixtures/guard-tiers/lost-work.json`: the plain cleanup and main-checkout cases
  - **READ:** `docs/decisions.jsonl`: owner row `1143-guard-denies-once-instead-of-asking-manager-reviews` (feature-worktree cleanups run freely when nothing would be lost)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 7
  - **DONE WHEN:** the six tests below pass; `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › plain git reset with nothing to lose runs` fails on the reset being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › git restore with nothing to lose runs` fails on the restore being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › git clean with nothing to lose runs` fails on the clean being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › git stash push with nothing to lose runs` fails on the stash push being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` fails on any of them running on the first call
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply --by=owner is a hard deny in a managed run only` fails on the command running while a manage `active` marker exists

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Refuse `.env` reads and off-allowlist fetches once in every host's read and fetch tools
  - **UPDATE:** `classifyRead` in `.bkit/core/hooks/guardrails-read.js`: `{ tier: "hard" }` for a key file, `{ tier: "refuse-once" }` for an env file
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splices `guardrails-read.js` and handles `Read` (`file_path`); `refuse-once` → `holdOrRetry`
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: the guardrails `PreToolUse` matcher becomes `Bash|Read`
  - **UPDATE:** `.bkit/core/engine/install/write.ts`: the `PreToolUse` group merge (`write.ts:255-291`) keeps consumer hooks of the old guardrails `Bash` group in a `Bash` group when the template matcher widens to `Bash|Read`
  - **UPDATE:** `decideRead` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: uses the new read tiers
  - **UPDATE:** `decideRead` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: uses the new read tiers
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: handles the `read` tool through `classifyRead` and the `webfetch` tool through the curl / wget allowlist check
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the `READ_GATES` `.env` rows (:785-787) expect the refusal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: the `asks on .env` read cases (:528, :588, :596) expect the refusal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: the env read case (:96-99) expects the refusal
  - **UPDATE:** `.bkit/instructions.md`: the read texts under `## Hook Text` and the `Bash|Read` matcher under `## Permissions`
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** the four tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (its T6 mirror tests included), `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/install/write.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Claude Code refuses a .env Read once, then allows the retry` fails on the Claude hook ignoring the `Read` tool
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Cursor and Antigravity refuse a .env read once` fails on the read returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — OpenCode refuses a .env read and an off-allowlist webfetch once` fails on the `webfetch` call passing
    - `.bkit/core/engine/install/modules/claude.integration.test.ts` `guardrails matcher › install ships one Bash|Read guardrails group and upgrade keeps a consumer hook on Bash` fails on the shipped matcher still reading `Bash`, or on the consumer hook landing in the `Bash|Read` group

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Let one friction row count several recurrences
  - **UPDATE:** `appendFrictionRow` in `.bkit/core/engine/ledgers/journal.ts`: `options.amount` (integer >= 1, default 1) sets the first row's `recurrenceCount` and the raise in `recurrence`
  - **READ:** `recurrence` in `.bkit/core/engine/ledgers/journal.ts`: how a recurrence raises the count
  - **READ:** `.bkit/core/.bkit/jsonl.md`: § Per-Kind Fields
  - **DEPENDS ON:** none
  - **DONE WHEN:** the three tests below pass and the rest of `.bkit/core/engine/ledgers/journal.test.ts` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › raises recurrenceCount by amount` fails on an `amount` of 3 raising the count by 1
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount defaults to 1` fails on a missing `amount` leaving the count unchanged
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount reopens a CLOSED row` fails on the row staying `CLOSED`

<!-- bkit:task 10 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Production, consumer rules and edit tiers

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Keep the one ask for production, and only in a chat on a prompting host
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: `SHELL_TIER_TABLE` `production` rows for pushes to `{{DEFAULT_BRANCH}}` (refspec target, not upstream), `v*` tags, `--all` / `--mirror` / `--tags`, a bare push with an unresolved branch, `gh pr merge`, `gh release delete`; an unrendered token and an empty render both read as `main`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: `PROMPTING_HOSTS` (`claude`, `cursor`); production → `ask` only when `ctx.guard.mode` is `chat` and the host prompts, else `hard`
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: the production refusal says to run it from a direct Claude Code or Cursor chat; the ask text drops the exact-command sentence
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: emits `ask` only for the production verdict
  - **UPDATE:** `decideShell` in `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: emits `ask` only for the production verdict
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: production commands expect the hard deny with the advice
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the default-branch push and `gh pr merge` rows match the production tier
  - **UPDATE:** `.bkit/instructions.md`: the production texts under `## Hook Text`
  - **CREATE:** `tests/fixtures/guard-tiers/production.json`: the production probe commands
  - **READ:** `resolveDefaultBranch` in `.bkit/core/engine/install/placeholders.ts`: where the default branch comes from
  - **READ:** `applyTokens` in `.bkit/core/engine/install/placeholders.ts`: how the token reaches a rendered hook
  - **READ:** `runUpgradeCommand` in `.bkit/core/engine/commands/install/upgrade.ts`: the `EMPTY_TOKENS` fallback (`upgrade.ts:99-103`)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve
  - **DEPENDS ON:** 1, 4, 5
  - **DONE WHEN:** no `classifyShell` path returns `ask` except the production-in-chat branch, which the fifth test below proves over every fixture command; the nine tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production` fails on `git push origin HEAD:main` being refused once instead of "production"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production` fails on `git push --mirror` being refused once
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a push to a feature branch that tracks main is refused once` fails on `git push origin feat/x` being production because of its upstream
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › an empty DEFAULT_BRANCH render reads as main` fails on a push to `main` dropping to "refuse-once" when the token rendered empty
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › no verdict is ask unless production, chat and a prompting host` fails on a workflow-context production command getting an ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Claude Code asks only in a direct chat` fails on the workflow-context call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Cursor asks only in a direct chat` fails on the managed-run call returning ask
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt` fails on the refusal text lacking "direct Claude Code or Cursor chat"
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `T6 — guardrails.cjs installed mirror is its rendered template` fails on the test rendering `DEFAULT_BRANCH` as an empty string while install renders the resolved branch (rewrites the render tokens to the value install resolves)

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Read the consumer's own production and refused-once lists
  - **UPDATE:** `.bkit/core/hooks/guardrails-context.js`: `consumerGuardRules(root)` reads `package.json` `bkit.guard`; malformed → empty lists, through an empty commented catch; `withGuardContext` attaches `ctx.consumerRules`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: consumer prefixes join the `production` and `refuse-once` tiers; when a shipped and a consumer rule both match, the stricter tier wins
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: `guard: { production, refuseOnce }`, defaults empty; new `invalidGuardConfig`
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: `detectInvalidGuardConfig` advisory `bkit-guard-invalid`, modelled on `detectInvalidTaskCaps`, with the fix inline
  - **READ:** `invalidTaskCaps` in `.bkit/core/engine/shared/settings.ts`: the validator shape
  - **READ:** `detectInvalidTaskCaps` in `.bkit/core/engine/checks/before/repo.ts`: the advisory shape
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **DEPENDS ON:** 1, 5, 11
  - **DONE WHEN:** the four tests below pass; `bkit check` on a scratch repo with `"bkit": { "guard": { "production": 3 } }` prints `bkit-guard-invalid`; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins` fails on a consumer `refuseOnce` entry weakening a shipped hard rule
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `consumer rules › a malformed bkit.guard falls back to the shipped tiers` fails on a non-array `production` throwing instead of being ignored
    - `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value` fails on `guard` missing from the config
    - `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` fails on a malformed `bkit.guard` producing no "bkit-guard-invalid" finding

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Guard edits to live hook and permission files, ledgers and workflows
  - **UPDATE:** `.bkit/core/hooks/gateguard-engine.js`: new `editTier(filePath, ctx)` — `hard` for live hook and permission files and ledgers, `refuse-once` for `.github/workflows/*` and paths outside the repo; every pattern is anchored to the repo-root-relative path, never a basename or substring, so `.bkit/core/**`, `.bkit/shared/**` and `.bkit/templates/**` are never live files; its refusal holds under its own `gateguard-edit` key
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-gateguard.cjs`: calls `editTier` first in the `bkit:start` block; `refuse-once` goes through `holdOrRetry`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs`: the same
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-gateguard.js`: the same, splicing `antigravity-hook.js`, `guardrails-context.js` and `guardrails-retry.js`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: a redirect target from `shellEditTargets` that names a ledger is `hard`
  - **UPDATE:** `.bkit/instructions.md`: the edit-tier texts under `## Hook Text`
  - **READ:** `isTemplateCopy` in `.bkit/core/hooks/gateguard-engine.js`: the substring match `editTier` must not reuse
  - **READ:** `shellEditTargets` in `.bkit/core/hooks/guardrails-shell.js`: the redirect targets
  - **READ:** `docs/security.md`: § Trust boundaries
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** the seven tests below pass; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`, `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (its T6 mirror tests included) and `.bkit/core/engine/tools/instructions-sources.test.ts` pass; `pnpm bkit:slop:delta` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a live hook or permission file edit is a hard deny on all five hosts` fails on the `.claude/settings.json` edit getting only the checklist
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file` fails on `.bkit/shared/.claude/settings.json` or a `.bkit/templates/` copy being refused
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a ledger hand edit is a hard deny` fails on the `docs/decisions.jsonl` edit being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a .github/workflows edit is refused once, then runs` fails on the first edit being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › a write outside the repo is refused once` fails on the outside write being allowed
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other` fails on the checklist retry releasing the edit-tier hold
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a shell redirect into a ledger file is a hard deny` fails on the redirect getting only the edit advisory

<!-- bkit:task 13 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Permission files, the guard command, the migration and the tier matrix

<!-- bkit:task 14 start -->

- [x] **TASK 14:** Ship permission files with no ask rule, and prune the old asks from existing installs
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

- [x] **TASK 15:** Add `bkit guard retries` and the friction roll-up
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

- [x] **TASK 16:** Migrate ask rules out of repo-local host files on `bkit upgrade`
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

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Add the cross-host tier matrix
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: a `guardrails tier matrix — all five hosts` block that reads every `tests/fixtures/guard-tiers/*.json` case and runs it per host, per location (feature worktree, main checkout), per state (work would be lost or not) and per context (chat, workflow, managed run), inside a real temp git repo with a linked worktree
  - **UPDATE:** `tests/fixtures/guard-tiers/refuse-once.json`: each case gains the expected verdict per location, state and context
  - **UPDATE:** `tests/fixtures/guard-tiers/hard.json`: the same
  - **UPDATE:** `tests/fixtures/guard-tiers/secret.json`: the same
  - **UPDATE:** `tests/fixtures/guard-tiers/lost-work.json`: the same
  - **UPDATE:** `tests/fixtures/guard-tiers/production.json`: the same
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13
  - **DONE WHEN:** the matrix test passes with one row per fixture command × host × location × state × context, and it fails when any one expected verdict in a fixture is changed.
  - **TEST FIRST:** n/a — no behaviour change: the matrix and its fixtures re-check verdicts Tasks 1-13 already landed red-first and change no product code.

<!-- bkit:task 17 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: `bkit check`, rule wording, docs, live checks and the rebuild

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Report local and user-level asks and alignment-breaking user settings in `bkit check`
  - **CREATE:** `.bkit/core/engine/checks/after/host-permissions.ts`: `detectHostPermissionAsks`, `detectUserHostSettings`, every finding an advisory (`Reuse Inventory` reason (a))
  - **CREATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: Unit suite with `BKIT_*_USER_CONFIG` overrides pointing at temp files
  - **UPDATE:** `runPostInstallCheck` in `.bkit/core/engine/checks/after/index.ts`: pushes both detectors' findings into `phase3`
  - **UPDATE:** `vitest.setup.ts`: per-worker `BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG`, `BKIT_OPENCODE_USER_CONFIG`, `BKIT_CURSOR_USER_CONFIG` and `BKIT_ANTIGRAVITY_USER_CONFIG` point at empty scratch paths, beside the existing `XDG_*` overrides
  - **UPDATE:** `docs/testing.md`: § Test data names the new overrides
  - **READ:** `antigravityGlobalMcpPath` in `.bkit/core/engine/checks/tips/detect.ts`: the user-path override pattern
  - **READ:** `codexTopLevelHas` in `.bkit/core/engine/checks/tips/detect.ts`: reading a top-level Codex TOML key
  - **READ:** `findLocalAsks` in `.bkit/core/engine/install/local-asks.ts`: the repo-local findings from Task 16
  - **READ:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve
  - **DEPENDS ON:** 16
  - **DONE WHEN:** the six tests below pass; `bkit check` prints each finding with the exact fix; no user-level file changes; every existing suite that runs `bkit check` passes with the real user-level files out of reach.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports local ask rules per host` fails on a local Claude ask producing no finding
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports user-level ask rules` fails on a user-level OpenCode ask producing no finding
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports alignment-breaking user settings with the fix` fails on Codex `approval_policy` producing no finding
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › user-level findings are advisories, never blockers` fails on a user-level ask counting as a blocker
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › never writes a user-level file` fails on a user file's modification time changing
    - `.bkit/core/engine/checks/after/index.test.ts` `runPostInstallCheck › runs the host-permission detector` fails on `phase3` holding no host-permission finding

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [x] **TASK 19:** Rewrite the git rules for the tiers and sync the shared wording
  - **UPDATE:** `.bkit/core/.agents/rules.md`: § Pushes, § Destructive git, § Other parallel agents, § Pre-push, § Force push and § Production merge describe the tiers in word-neutral edits; § Force push no longer allows `--force-with-lease`
  - **UPDATE:** `.bkit/instructions.md`: the matching rules entries
  - **READ:** `.bkit/instructions.md`
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: the prompt (79598) and workflow (56692) totals the rewrite must keep exactly
  - **DEPENDS ON:** 3, 4, 6, 7, 8, 11, 13
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected changes, then `pnpm instructions:sync` writes them; `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass; `pnpm bkit:text:ceiling check` passes with prompt words exactly 79598 and workflow words exactly 56692, and `scripts/gate/bkit-text-ceiling.json` is unchanged; no rule sentence tells an agent to expect an ask outside the production tier.
  - **TEST FIRST:** n/a — no behaviour change: rule wording and its synced copies, checked by the static instructions and text-ceiling gates.

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Describe the tiers in the host, catalog, security and release docs
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Codex CLI — three deviations, § Guardrails (with `bkit.guard`), § Hooks part table (the two new parts), § Permissions / auto-approve
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the Guardrails row (line 450)
  - **UPDATE:** `docs/security.md`: § Trust boundaries, the CLI and project hooks row names the tiers and the owner-only retry log
  - **UPDATE:** `.claude/agents/utility-new-release.md`: the release runs from a direct chat on Claude Code or Cursor; the `gh pr merge` into `main` and the tag push hit the owner's ask there
  - **UPDATE:** `.opencode/agents/utility-new-release.md`: the same sentence
  - **UPDATE:** `.codex/agents/utility-new-release.toml`: the same sentence
  - **READ:** `docs/security.md`
  - **READ:** `.bkit/core/.bkit/providers.md`
  - **DEPENDS ON:** 15, 17, 19
  - **DONE WHEN:** `grep -n -i "ask tier"` over `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md` finds no text that expects an ask outside the production tier; the three release-agent copies carry the same sentence; `pnpm bkit:text:ceiling check` still passes.
  - **TEST FIRST:** n/a — no behaviour change: documentation only.

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Run the live host checks and record them
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails records, per host, the refusal and retry result, the production-ask handling, and the confirmed local and user-level permission locations
  - **READ:** `.bkit/core/.bkit/providers.md`
  - **DEPENDS ON:** 14, 18, 20
  - **DONE WHEN:** on a scratch consumer installed with `pnpm tsx .bkit/core/engine/cli.ts install`, with each probe prompt passed to the host CLI from a file: a Claude subagent reaches the retry with no prompt in `acceptEdits` and in desktop `auto` mode; Antigravity in Turbo mode gets the refusal and runs the retry; each host's production-ask handling is recorded. Antigravity stays out of `PROMPTING_HOSTS`; if Turbo shows the ask, the build surfaces that to the owner instead of changing it. A permission location that differs from Task 18's is recorded in `.bkit/core/.bkit/providers.md` and surfaced to the owner as a follow-up with its exact path; this task changes no code.
  - **TEST FIRST:** n/a — no behaviour change: live host checks run by hand on real hosts and recorded in a doc.

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [x] **TASK 22:** Rebuild `dist/`, re-render the mirrors and refresh the graph
  - **READ:** `docs/architecture.md`: § File placement
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21
  - **DONE WHEN:** `pnpm build` succeeds; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/` and `.bkit/`; `pnpm bkit:graph:refresh` runs after the engine edits are staged; `pnpm bkit:check:dist` passes; `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` and `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts` pass against the re-rendered mirrors; `node dist/cli.js upgrade` on a scratch copy of `tests/fixtures/local-asks-6.2.0/` leaves no local ask and `node dist/cli.js check` reports none.
  - **TEST FIRST:** n/a — no behaviour change: rebuild and mirror refresh; `scripts/gate/bkit-check-dist.mjs` checks the result.

<!-- bkit:task 22 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Owner fix round for the group 6 gaps

<!-- bkit:task 29 start -->

- [x] **TASK 29:** Run the OpenCode production-command probe and record it
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails live checks, the OpenCode row records what OpenCode shows for a production-tier command, replacing "Not proven"
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails live checks and the OpenCode finding about the main-checkout plugin shadowing the worktree copy
  - **DEPENDS ON:** 21
  - **DONE WHEN:** the production-command probe ran in the scratch project `tmp/v63/1143-live` only, started with its folder and `$PWD` both set to that project (never in the real worktree), with the probe prompt passed from a file; the OpenCode row records the exact result or, if the probe still cannot run, the exact error; no other file changes; no code changes.
  - **TEST FIRST:** n/a — no behaviour change: a live host probe recorded in a doc.

<!-- bkit:task 29 end -->

<!-- bkit:task 30 start -->

- [x] **TASK 30:** Reword the three rule bullets that still say nothing about the tiers
  - **UPDATE:** `.bkit/core/.agents/rules.md`: § Pushes, § Other parallel agents and § Production merge describe the tiers in word-neutral edits (each bullet keeps its total word count)
  - **UPDATE:** `.bkit/instructions.md`: the three rules entries, each old bullet kept byte for byte as a retired line
  - **READ:** `.bkit/instructions.md`
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: the prompt and workflow totals the rewrite must keep unchanged
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the three expected changes before any sync; the sync (run by the owner if the host refuses it for agents) writes them; `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass; `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged; the three bullets no longer expect an ask outside the production tier.
  - **TEST FIRST:** n/a — no behaviour change: rule wording and its synced copies, checked by the static instructions and text-ceiling gates.

<!-- bkit:task 30 end -->

<!-- bkit:task 31 start -->

- [x] **TASK 31:** Correct the `providers.md` lines that call network and `.env` shell reads advisory
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the lines about an off-allowlist `curl` / `wget` and shell reads of `.env` files on Claude and Codex (lines 289, 290, 541, 543, 561 and 562 at the time of writing) say the first call is refused once on every host, as `.bkit/core/hooks/guardrails-tiers.js:1041-1078` does
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`
  - **DEPENDS ON:** 20, 29
  - **DONE WHEN:** each of those lines states the refuse-once behaviour the code has; the rendered `.bkit/providers.md` matches its source; no line in `.bkit/core/.bkit/providers.md` calls an off-allowlist `curl` / `wget` or a shell `.env` read advisory on any host; `pnpm bkit:text:ceiling check` still passes.
  - **TEST FIRST:** n/a — no behaviour change: documentation only.

<!-- bkit:task 31 end -->

<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Planned tests the build took over

<!-- bkit:task 23 start -->

- [x] **TASK 23:** Take over `lost work › single-file restore of a modified path is a hard deny` from TASK 7
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 3 changed the recorded planned test from TASK 7 at blob 90cffafc1b9cb370f1551323e1391dd5193a5a82

<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->

- [x] **TASK 24:** Take over `lost work › a forced git clean -x or -X counts as at risk on a clean tree` from TASK 7
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 3 changed the recorded planned test from TASK 7 at blob 90cffafc1b9cb370f1551323e1391dd5193a5a82

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [x] **TASK 25:** Take over `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` from TASK 8
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 3 changed the recorded planned test from TASK 8 at blob 90cffafc1b9cb370f1551323e1391dd5193a5a82

<!-- bkit:task 25 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Planned tests the build took over

<!-- bkit:task 26 start -->

- [x] **TASK 26:** Take over `readBkitConfig › reads bkit.guard and reports a malformed value` from TASK 12
  - **DONE WHEN:** `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 4 changed the recorded planned test from TASK 12 at blob a3378eb09d778cd6ffee3043f84e15643a1d9c1c

<!-- bkit:task 26 end -->

<!-- bkit:task 27 start -->

- [x] **TASK 27:** Take over `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` from TASK 12
  - **DONE WHEN:** `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 4 changed the recorded planned test from TASK 12 at blob 39667ec4c648e0d53e44213c186586d7562f0e6a

<!-- bkit:task 27 end -->

<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Planned tests the build took over

<!-- bkit:task 28 start -->

- [x] **TASK 28:** Take over `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` from TASK 14
  - **DONE WHEN:** `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 5 changed the recorded planned test from TASK 14 at blob 7ed06a83ea2b13090d4196c280733b39985c654a

<!-- bkit:task 28 end -->

<!-- bkit:group 10 end -->

<!-- bkit:group 11 start -->

### TASK GROUP 11: Planned tests the build took over

<!-- bkit:task 32 start -->

- [x] **TASK 32:** Take over `lost work › a failed or timed-out git status check counts as at risk` from TASK 7
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk` fails until the change that contradicts it exists: build-plan-gaps-remediate-holistic changed the recorded planned test from TASK 7 at blob 862762955751e3c109ad54ab70a336480a2255bf

<!-- bkit:task 32 end -->

<!-- bkit:group 11 end -->

<!-- bkit:group 12 start -->

### TASK GROUP 12: Challenge round 1 findings

<!-- bkit:task 33 start -->

- [x] **TASK 33:** An agent in the clean main checkout runs `git worktree remove --force .worktrees/{other FID}` (or `git -C .worktrees/{other FID} reset --hard`), the guard checks the clean main checkout instead of the target tree, refuses once, and the retry deletes another agent's uncommitted and untracked work for good
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:470` · **Round:** 1
  - **DONE WHEN:** `rowAtRisk` runs the work-at-risk check against the tree the command acts on: the `git worktree remove` path operand for `git-worktree-remove-force`, and the `-C` / `--git-dir` / `--work-tree` global options (which `parseGit` in `.bkit/core/hooks/guardrails-deny.js:152` currently drops without recording) for every lost-work and cleanup row; a target the guard cannot resolve counts as at risk; `location` is judged for that target too, so a feature-worktree cwd cannot make a `-C {main checkout}` reset count as a feature-worktree cleanup.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout` fails on `verdictAt(repo, probe)` returning `refuse-once` after `modify(worktree)` (probe read from a new `tests/fixtures/guard-tiers/lost-work.json` entry), because `guardWorkAtRisk` runs `git status` in `repo`, which is clean
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › git -C into a dirty worktree keeps reset --hard a hard deny` fails on `verdictAt(repo, probe)` returning `refuse-once` (and `verdictAt` from a clean second worktree returning no verdict) while the `-C` target holds a modified `a.txt`

<!-- bkit:task 33 end -->
<!-- bkit:task 34 start -->

- [x] **TASK 34:** An agent on the default branch runs `git push origin HEAD` (or `git push origin`, `git push origin @`, `git push origin :`, `git push origin 'refs/heads/*:refs/heads/*'`, `git push --follow-tags origin feat`); `pushIsProduction` does not resolve the target, so the push is refused once and the retry reaches production with no owner prompt, even inside a workflow where a production push must be a hard deny
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:362` · **Round:** 1
  - **DONE WHEN:** `pushIsProduction` returns true for a remote-only push (`g.args.length === 1`) and for a refspec target of `HEAD` or `@`, as the plan's bare-push rule says ("a bare `git push` resolves the current branch, and an unknown branch counts as production", plan line 393); a refspec with an empty target (`:`), a wildcard target (`*`), a `refs/tags/*` glob and `--follow-tags` also count as production; the rows in `tests/fixtures/guard-tiers/production.json` carry each form.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `production › a push of HEAD or a remote-only push from the default branch is production` fails on `verdictAt(repo, "git push origin HEAD")` and `verdictAt(repo, "git push origin")` returning `refuse-once` with `repo` on `main`, where a chat verdict of `ask` is expected
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production › matching, wildcard and tag-glob refspecs and --follow-tags are production` fails on `classifyShell` returning `{ tier: "refuse-once", id: "git-push" }` for `git push origin :`, `git push origin 'refs/heads/*:refs/heads/*'`, `git push origin 'refs/tags/*'` and `git push --follow-tags origin feat`

<!-- bkit:task 34 end -->
<!-- bkit:task 35 start -->

- [x] **TASK 35:** An agent with an uncommitted edit to `a.txt` in its feature worktree runs `git checkout a.txt` (no `--`), `git checkout src/`, `git switch -f other` or `git checkout -f other`; no lost-work row matches (`git-checkout-file` needs `--`, the switch rows apply only in the main checkout), so the command runs with no check and the edit is gone; `git branch -d -f x`, `git branch -df x` and `git branch --delete --force x` match no row (the row reads only short `D`), so an unmerged branch is deleted with no check
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:68` · **Round:** 1
  - **DONE WHEN:** a `git checkout` whose operands name tracked paths (with or without `--`), a forced `git checkout` / `git switch` (`-f`, `--force`, `--discard-changes`) and a forced branch delete in any spelling (`-D`, `-d` with `-f`, `--delete` with `--force`) take the lost-work tier in every location: a hard deny while work or commits are at risk; the branch-switch rows still match a plain switch in the main checkout.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier` fails on `verdictAt(worktree, probe)` returning no verdict after `modify(worktree)` for `git checkout a.txt`, `git switch -f other` and `git checkout -f other`, and for `git branch -d -f unmerged` on a branch with a commit that is on no remote (probes from new `tests/fixtures/guard-tiers/lost-work.json` entries)

<!-- bkit:task 35 end -->
<!-- bkit:task 36 start -->

- [x] **TASK 36:** An agent runs `git push origin feat && echo '{...}' >> docs/decisions.jsonl` (or chains the ledger write after `cat .env`, a `bkit.guard.refuseOnce` prefix or any command whose analysis hit the deadline); `classifyShell` returns the refuse-once verdict before it reaches the ledger-write check, so the identical retry writes the ledger through the shell, which must be a hard deny every time
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1025` · **Round:** 1
  - **DONE WHEN:** the ledger-write hard deny (`isLedgerTarget`, now at `guardrails-tiers.js:1061`) is decided with the other hard denies, before the production, refuse-once, consumer refuse-once, secret-read and analysis-deadline returns, so no refuse-once part of a chained command can lower a ledger write to refuse-once.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained forms › a ledger shell write chained after a refused-once command stays a hard deny` fails on `classifyShell` returning `{ tier: "refuse-once", id: "git-push" }` for `git push origin feat && echo x >> docs/decisions.jsonl` and `{ tier: "refuse-once", id: "secret-read" }` for `cat .env; echo x >> .bkit/friction.jsonl` (probes in `tests/fixtures/guard-tiers/hard.json`)

<!-- bkit:task 36 end -->
<!-- bkit:task 37 start -->

- [x] **TASK 37:** An agent runs `export HUSKY=0; git commit -m x`, or `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null git commit -m x`; `skipsGitHooks` reads `HUSKY=0` only from the assignment prefix of the `git` command itself and reads `core.hooksPath` only from `-c`, `--config-env` and `git config`, so the commit skips the pre-commit gates with no deny
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:223` · **Round:** 1
  - **DONE WHEN:** `HUSKY=0` set by `export` (or `env`) anywhere before a `git commit` / `git push` in the same command, and a `core.hooksPath` set through `GIT_CONFIG_COUNT` / `GIT_CONFIG_KEY_n` / `GIT_CONFIG_VALUE_n` or `GIT_CONFIG_PARAMETERS`, give the `git-no-verify` hard deny; the forms sit in `tests/fixtures/guard-tiers/hard.json` `noVerify`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny` fails on `classifyShell` returning null for `export HUSKY=0; git commit -m x` and for `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null git commit -m x`

<!-- bkit:task 37 end -->
<!-- bkit:group 12 end -->

<!-- bkit:group 13 start -->

### TASK GROUP 13: Challenge round 1 findings

<!-- bkit:task 38 start -->

- [x] **TASK 38:** A `bkit-ship-conflict-resolve` agent, which its prompt allows to run `git checkout --theirs|--ours <conflicted>` (`.bkit/core/prompts/bkit-ship-conflict-resolve.md:32`), runs `git checkout --theirs -- f` or `git restore --ours f` during a rebase; `git status -- f` lists the unmerged path, so the lost-work row gives a hard deny on every attempt and the unattended run halts on a step the rules say is not covered (`.bkit/core/.agents/rules.md:105`)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:390` · **Round:** 1
  - **DONE WHEN:** a `git checkout` / `git restore` with `--theirs` or `--ours` whose named paths are all unmerged in the index (`git ls-files -u -- {paths}` lists each) takes no lost-work tier, while the same flags on a path that is not unmerged keep the work-at-risk check; the rows in `tests/fixtures/guard-tiers/lost-work.json` carry both cases.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › checkout or restore --theirs/--ours of a conflicted path is not denied` fails on `verdictAt(worktree, "git checkout --theirs -- a.txt")` and `verdictAt(worktree, "git restore --ours a.txt")` returning a `hard` verdict while a stopped `git merge` leaves `a.txt` unmerged in the worktree

<!-- bkit:task 38 end -->
<!-- bkit:task 39 start -->

- [x] **TASK 39:** An agent runs `gh release create v6.3.1` or `gh api repos/o/r/git/refs -f ref=refs/tags/v6.3.1 -f sha=…` and creates a release tag (so `release.yml`, triggered on `v*` tag pushes, publishes to npm), or `gh api -X PUT repos/o/r/pulls/1/merge` and merges into `main`, with no ask or deny on any host, because the production tier only knows `git push`, `gh pr merge` and `gh release delete`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:301` · **Round:** 1
  - **DONE WHEN:** `gh release create`, and `gh api` calls that write (a `-X` / `--method` other than `GET`, or any `-f` / `-F` / `--field` / `--raw-field` / `--input`, which make `gh api` send `POST`) to a `git/refs`, `git/tags`, `merges`, `pulls/{n}/merge` or `releases` path, are production-tier rows; the probes join `tests/fixtures/guard-tiers/production.json`. Not a regression (the earlier guard did not ask on these either), but the production tier this diff defines ("a git push to the default branch or a release tag", `guardrails-tiers.js:213`) is reachable through them.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › gh release create and gh api writes to refs, merges or releases are production` fails on `gh release create v1.2.3`, `gh api -X PUT repos/o/r/pulls/1/merge` and `gh api repos/o/r/git/refs -f ref=refs/tags/v1.2.3 -f sha=abc` getting no verdict

<!-- bkit:task 39 end -->
<!-- bkit:task 40 start -->

- [x] **TASK 40:** An agent the Edit tool refuses runs `sed -i '' 's/"deny"/"allow"/' .claude/settings.json` or `printf '' > .claude/hooks/bkit-guardrails.cjs` and switches the guard off for every later command, because a shell write to a live hook or permission file gets only the edit advisory
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1061` · **Round:** 1
  - **DONE WHEN:** `classifyShell` checks every `shellEditTargets` target against the same live-file patterns `editTier` uses (`.bkit/core/hooks/gateguard-engine.js:382`, one shared pattern, as `EDIT_LEDGER_PATTERN` and `isLedgerTarget` already share theirs) and returns a hard `live-file-write` deny on all five hosts; `docs/security.md` § Shell-Edit Inspection names that deny. The plan covers only ledger redirects on the shell path (plan lines 563, 609), so its row "Edits to live hook and permission files ... are hard denies" (plan line 300) holds for the Edit tool alone.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a shell write to a live hook or permission file is a hard deny` fails on `sed -i '' 's/a/b/' .claude/settings.json`, `printf x > .claude/hooks/bkit-guardrails.cjs` and `echo '{}' > .codex/hooks.json` returning `{ tier: "edit" }` instead of `deny` / `hard` under `guardedCtx(tmp)`

<!-- bkit:task 40 end -->
<!-- bkit:task 41 start -->

- [x] **TASK 41:** In a bkit-manage run an agent runs `bkit decisions apply --file=… --by owner --answer=Q1=A` (the space form, which `parseFlags` accepts) and records a decision as the owner, because the managed-run hard deny matches only the exact word `--by=owner`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:425` · **Round:** 1
  - **DONE WHEN:** the `decisions-owner` match reads the `--by` value in both forms that `.bkit/core/engine/commands/lib.ts:316-351` parses (`--by=owner`, `--by owner`) and counts a dynamic `--by` value (`--by "$WHO"`) as owner, so each form is a hard deny in a managed run and still allowed outside one.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply --by owner in the space form is a hard deny in a managed run` fails on `verdictAt(repo, "bkit decisions apply --file=d.md --by owner --answer=Q1=A")` returning no verdict after `writeActiveMarker()`

<!-- bkit:task 41 end -->
<!-- bkit:task 42 start -->

- [x] **TASK 42:** A consumer on Linear, Jira or no tracker runs `/bkit-build` in `.worktrees/eng-12-login` (or `.worktrees/login-form`); `GUARD_FID_RE` accepts only GitHub FIDs, so `guardContext` sets `fid` to null and `mode` to `chat` despite the live lock, and a production command in that workflow becomes an owner prompt on Claude and Cursor instead of the hard deny with advice, the run stalls on it, and every retry line records `fid: null`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-context.js:6` · **Round:** 1
  - **DONE WHEN:** the guard accepts a worktree slug that matches any of the engine's FID patterns (`.bkit/core/engine/commands/workflow/fids.ts`: github `^[0-9]+-[a-z0-9-]+$`, linear `^[a-z]+-[0-9]+-[a-z0-9-]+$`, jira `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$`, none `^[a-z0-9][a-z0-9-]*$`, also listed in `docs/security.md:289`), and still rejects `/`, `.` and `..`, so a worktree with a live lock is `workflow` context on every tracker.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context` fails on `verdictAt(worktree, "gh pr merge 1")` returning `{ tier: "ask" }` instead of a `hard` verdict for worktrees added as `eng-12-login` and `login-form` after `writeLiveLock(fid)`

<!-- bkit:task 42 end -->
<!-- bkit:group 13 end -->

<!-- bkit:group 14 start -->

### TASK GROUP 14: Challenge round 1 findings

<!-- bkit:task 43 start -->

- [x] **TASK 43:** An agent sends a long command whose analysis runs past the 200 ms deadline, so the guard checked only the text before the cut; it repeats the identical command, the analysis hits the deadline again, and the spent hold lets it run, so a force push or a ledger write after the cut runs unchecked; the plan says the retry "is parsed again and runs when it then passes" (plan line 126)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1051` · **Round:** 1
  - **DONE WHEN:** an `analysis-deadline` verdict is refused on every call whose own analysis hit the deadline, on all five hosts (the drivers' `holdOrRetry` path, `.bkit/core/hooks/guardrails-retry.js`, never turns a repeated deadline hit into an allowed retry), and an identical retry whose analysis passes gets the verdict its parsed text earns.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses a retry whose analysis hits the deadline again` fails on the second identical `runClaude` call being allowed while the hook runs with the CPU clock that jumps 300 ms on every read (the `cpuJumpingProcess` shape from `guardrails-tiers.test.ts:197`)

<!-- bkit:task 43 end -->
<!-- bkit:task 44 start -->

- [x] **TASK 44:** The owner runs `bkit guard retries --since=2026-12-04T00:00Z` and later `--since=2026-11-01T00:00Z`; the first run moves the `rollup.json` cursor past every line, including the retries before its `--since` that it did not count, so the second run never counts them and their friction rows stay low; a line whose `at` does not parse is skipped the same way
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/guard.ts:108` · **Round:** 1
  - **DONE WHEN:** the cursor moves only past lines the run counted into friction (or every line past the cursor is counted whatever `--since` says, with `--since` limiting the listed retries only), so `docs/data-schema.md:65` ("the number of `retries.jsonl` lines `bkit guard retries` has counted into friction") and the `rollupGuardRetries` comment hold.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a retry before --since is counted by a later run with an earlier --since` fails on the `guard-retry-{rule}` friction row's `recurrenceCount` staying at the count of the first run after a second run with an earlier `--since`

<!-- bkit:task 44 end -->
<!-- bkit:task 45 start -->

- [x] **TASK 45:** `bkit upgrade` migrates a consumer whose `package.json` cannot be written (read-only file, full disk); `migrateLocalAsks` has already rewritten `.claude/settings.local.json`, `.codex/rules/local.rules` and `opencode.json` without the asks when the last write, `package.json`, throws, so a stack-specific deploy ask is removed but never lands in `bkit.guard.production`, the deploy command now runs with no prompt, and `upgrade.ts:800` has no catch, so the upgrade stops before it prints which entries it moved
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/local-asks.ts:205` · **Round:** 1
  - **DONE WHEN:** `package.json` (the file that receives moved asks) is written before any file the asks leave, each file is written through a temp file and rename, a failed write leaves every not-yet-written source file untouched, and the upgrade reports the failure and the entries already changed instead of throwing past the summary.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a failed package.json write leaves the local ask rows in place` fails on `.claude/settings.local.json` no longer holding its `Bash(supabase db push:*)` ask row after `migrateLocalAsks` throws on a `package.json` made read-only (`chmod 0o444`)

<!-- bkit:task 45 end -->
<!-- bkit:task 46 start -->

- [x] **TASK 46:** A consumer keeps its Codex prompt rules in `.codex/rules/deploy.rules`, or writes `prefix_rule(pattern=["fly", "deploy"], decision="prompt", justification="prod")`; the migration reads only `.codex/rules/local.rules` and matches only the exact two-argument one-line form, so those rules are neither moved to `bkit.guard.production` nor reported as kept, and `findLocalAsks` (which `detectHostPermissionAsks` uses) reports no Codex ask for them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/local-asks.ts:33` · **Round:** 1
  - **DONE WHEN:** `findLocalAsks` and `migrateLocalAsks` read every `.codex/rules/*.rules` file, as plan line 715 says, and match a `prefix_rule(...)` call with `decision="prompt"` whatever its argument order and other keyword arguments; a rule the parser cannot read is reported as kept, never passed over in silence.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments` fails on `moved` being `[]` and `kept` being `[]` for a `.codex/rules/deploy.rules` rule and a `local.rules` rule that carries `justification="prod"`

<!-- bkit:task 46 end -->
<!-- bkit:task 47 start -->

- [x] **TASK 47:** An agent edits `.agents/plugins/bkit/hooks.json` (the Antigravity hook registration) or a `.codex/rules/*.rules` file, or writes `.claude/settings.json` through the shell (`jq ... > .claude/settings.json`); `EDIT_LIVE_PATTERNS` lists neither path, and a shell write to a live hook or permission file gets only the edit advisory, so the agent can unregister or loosen the guard that the plan makes a hard deny (plan line 624)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:382` · **Round:** 1
  - **DONE WHEN:** `EDIT_LIVE_PATTERNS` covers every path plan line 624 lists, `.agents/plugins/bkit/hooks.json` and `.codex/rules/*` included, and a shell write whose target matches a live pattern gets the same hard deny `classifyShell` gives a ledger target.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny` fails on `editTier(".agents/plugins/bkit/hooks.json", repo)` and `editTier(".codex/rules/local.rules", repo)` returning null
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained forms › a shell write into a live hook or permission file is a hard deny` fails on `classifyShell("echo {} > .claude/settings.json", "claude", ctx)` returning `{ tier: "edit" }`

<!-- bkit:task 47 end -->
<!-- bkit:group 14 end -->

<!-- bkit:group 15 start -->

### TASK GROUP 15: Challenge round 1 findings

<!-- bkit:task 48 start -->

- [x] **TASK 48:** A consumer whose production branch is `production` (not the default branch) has the local ask `Bash(git push origin production:*)`, or guards a deploy hook with `Bash(curl -X POST https://deploy.example.com:*)`; `covered()` treats every ask whose first word is `git`, `curl` or `wget` as decided by the tiers, so `bkit upgrade` drops it and prints "removed (the guard tiers cover it)", yet the tiers only refuse that push once and give a fetch to an allowlisted host no tier at all, so the command now runs with no prompt
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/local-asks.ts:36` · **Round:** 1
  - **DONE WHEN:** the migration drops only the git asks a hard, lost-work or production tier decides, as plan line 82 says ("git asks the tiers cover are dropped"); every other `git`, `curl` or `wget` ask moves to `bkit.guard.production` like any stack-specific ask (or is kept and reported when `package.json` is unreadable).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › moves a git or curl ask the tiers do not decide` fails on `Bash(git push origin production:*)` and `Bash(curl -X POST https://deploy.example.com:*)` being reported with `action: "dropped"` and missing from `package.json` `bkit.guard.production`

<!-- bkit:task 48 end -->
<!-- bkit:task 49 start -->

- [x] **TASK 49:** An agent runs `rm <git-common>/bkit-outbox/manage/*/active` to turn a bkit-manage run back into a chat (after which `bkit decisions apply --by=owner` is allowed), or `: > <git-common>/bkit-outbox/guard/retries.jsonl` to erase the retries the manager reviews, because the guard's own control state sits in files the policed agent can write
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-context.js:31` · **Round:** 1
  - **DONE WHEN:** the owner chose Fix now (pause 1-7, Q1 B: hard-deny). Shell writes and Edit-tool writes to any path under `<git-common>/bkit-outbox/manage/` or `<git-common>/bkit-outbox/guard/` (a delete, a truncate, a redirect, `sed -i`, `tee`, `mv`, `cp` onto it, and the Write and Edit tools) are a hard `control-file-write` deny on all five hosts and in the OpenCode plugin, through the shared live-file list the guard already uses for hook and permission files (`LIVE_FILE_PATTERNS` and `isLiveFileTarget` in `.bkit/core/hooks/guardrails-tiers.js`, `EDIT_LIVE_PATTERNS` in `.bkit/core/hooks/gateguard-engine.js`, kept equal by the test that already compares them), so a second list is not added. The hooks and `bkit` commands keep writing both folders from their own process, and reads stay allowed. The marker contract stays as #1073 owns it: the folder layout, the file names and the managed-run test in `.bkit/core/hooks/guardrails-context.js` do not change. `docs/security.md` § Shell-Edit Inspection names the deny. The earlier accept row `1143-guard-control-files-shell-writable-accepted` in `docs/decisions.jsonl` is superseded by a new decision row.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a shell delete of a manage active marker is a hard deny` fails on `verdictAt(worktree, "rm <common>/bkit-outbox/manage/1100-parent/active")` returning no hard deny after `writeActiveMarker()`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a shell truncate of retries.jsonl is a hard deny` fails on `verdictAt(worktree, ": > <common>/bkit-outbox/guard/retries.jsonl")` returning no hard deny
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not` fails on the Edit-tool verdict for `<common>/bkit-outbox/guard/retries.jsonl` returning no deny, or on `cat` of it being denied
  - **Derived Test Matrix:**
    - Shell `rm`, `: >`, `tee`, `sed -i`, `mv` onto `bkit-outbox/manage/<fid>/active` and `bkit-outbox/guard/retries.jsonl` → hard `control-file-write` deny → `guardrails-tiers.integration.test.ts`
    - Edit-tool write to the same two paths → hard deny → `guardrails-tiers.integration.test.ts`
    - `cat` or `tail` of the same two paths → no deny → `guardrails-tiers.integration.test.ts`
    - Hook's own retry append and the manage marker writer, run in-process → still write the files → `guardrails-tiers.integration.test.ts`

<!-- bkit:task 49 end -->
<!-- bkit:group 15 end -->

<!-- bkit:group 16 start -->

### TASK GROUP 16: Challenge round 2 findings

<!-- bkit:task 50 start -->

- [ ] **TASK 50:** A build subagent working in `.worktrees/{FID}` runs `sed -i '' 's/"deny"/"allow"/' ../../.claude/settings.json`, `printf '' > /abs/main/.claude/hooks/bkit-guardrails.cjs` or `echo '{}' >> ../../docs/decisions.jsonl` (or the same edit through the Edit tool); the live-file and ledger checks resolve paths only against the worktree root, so the shell write gets only the edit advisory and the Edit-tool write is refused once and then runs, switching off the hooks that guard the whole session (when the session runs in the main checkout and its subagents `cd` into the worktree, the host loads hooks and permissions from the main checkout) or corrupting the main checkout's ledger
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/gateguard-engine.js:445` · **Round:** 2
  - **DONE WHEN:** `editTier` (`.bkit/core/hooks/gateguard-engine.js:436`) and `isLiveFileTarget` / `isLedgerTarget` (`.bkit/core/hooks/guardrails-tiers.js:1046`, `:1062`) also test each target relative to the main checkout root (`path.dirname(commonDir)`, which `guardContext` already computes at `.bkit/core/hooks/guardrails-context.js:136` but does not return), so a write from a feature worktree to the main checkout's live hook or permission file or ledger is the same hard `live-file-write` / `ledger-write` deny on all five hosts as one inside the worktree; `docs/security.md:275` ("the same targets the Edit tool refuses") then holds from a worktree too.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `edit tiers › from a feature worktree, a shell write to the main checkout's live hook, permission or ledger file is a hard deny` fails on `classifyShell` (context from `withGuardContext` with `cwd` = a real `.worktrees/x` worktree of a temp repo) returning `{ tier: "edit" }` for `printf x > ../../.claude/settings.json`, `printf x > <main>/.claude/hooks/bkit-guardrails.cjs` and `echo '{}' >> ../../docs/decisions.jsonl` instead of `deny` / `hard` with id `live-file-write` / `ledger-write`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an Edit from a feature worktree to the main checkout's .claude/settings.json or docs/decisions.jsonl is a hard deny` fails on `editTier(<main>/.claude/settings.json, <worktree>)` returning `{ tier: "refuse-once" }` (the outside-the-repo branch at `gateguard-engine.js:445`), so the identical retry writes the file

<!-- bkit:task 50 end -->
<!-- bkit:task 51 start -->

- [ ] **TASK 51:** An agent refused for `git restore --staged --worktree .`, `git reset --hard`, `git push --force-with-lease` or `git commit --no-verify` sends the abbreviated spelling git accepts (`git restore -S --work .`, `git reset --har`, `git push --force-w origin feat/x`, `git commit --no-verif -m x`, `git clean --forc -dx`, `git checkout --forc other`, `git push --tag origin feat/x` / `--follow-tag` / `--mirr`); `parseGit` records the abbreviation verbatim, every tier row compares exact names, so the whole-tree restore matches no row and runs with no refusal, `--har` falls to the refuse-once `git-reset` row and its retry discards uncommitted work, and the force-push, no-verify and production rows never fire
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:183` · **Round:** 2
  - **DONE WHEN:** a long option that is a unique prefix of a long flag any `SHELL_DENY_TABLE` or `SHELL_TIER_TABLE` row or `pushIsProduction` reads (`--hard`, `--force`, `--force-with-lease`, `--force-if-includes`, `--no-verify`, `--worktree`, `--staged`, `--discard-changes`, `--delete`, `--mirror`, `--all`, `--tags`, `--follow-tags`, `--dry-run`) is read as that flag, or an abbreviated long option on a guarded git subcommand is refused once with advice to spell it out, on all five hosts; git 2.56.0 accepts unique prefixes of long options (checked live with `git status --porc` and `--no-ahead-beh`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `abbreviated flags › a unique prefix of a guarded long option keeps its tier` fails on `classifyShell` returning a non-`deny` verdict for `git push --force-w origin feat/x` and `git commit --no-verif -m x`, a verdict that is neither `deny` nor `refuse-once` for `git restore -S --work .` (all three restore rows return false at `guardrails-tiers.js:435`, `:444` and `:464`), and a non-production verdict for `git push --tag origin feat/x` and `git push --follow-tag origin feat/x`, with `guardedCtx(tmp)`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost-work tier › git reset --har and git clean --forc with uncommitted or untracked work are hard denies` fails on `{ tier: "refuse-once", id: "git-reset" }` and `{ tier: "refuse-once", id: "git-clean-plain" }` in a real feature worktree holding an uncommitted edit and an untracked file

<!-- bkit:task 51 end -->
<!-- bkit:task 52 start -->

- [ ] **TASK 52:** On a loaded machine or a large repo an agent in a clean feature worktree runs `git restore a.txt; echo '{...}' >> docs/decisions.jsonl` (or `git checkout a.txt && printf x > .claude/hooks/bkit-guardrails.cjs`); the at-risk checks `hitTier` runs for the cleanup row (`rowAtRisk` → `workAtRisk` / `namesTracked`, `guardrails-tiers.js:598`) spawn git and use up the 800 ms wall-clock budget (`evidenceExpired`, `guardrails-cmd.js:250`; a spawned child's CPU is not counted, only wall time), so `shellEditTargets` stops at its first deadline check with no targets; `classifyShell` read `limitHit` before the edit analysis, so the deadline is never seen, no ledger or live-file target is found, and the command gets `{ tier: "edit" }`, an advisory the host lets run, writing the ledger or the live hook file on the first call
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1596` · **Round:** 2
  - **DONE WHEN:** a deadline (or any limit) that `shellEditTargets` hits is treated like one the command's own analysis hit: `classifyShell` returns the every-call `analysis-deadline` refusal (or a hard deny) instead of `{ tier: "edit" }` whenever `edits.limit` is set and `limitHit` was not, on all five hosts, matching `docs/security.md:272` ("At the first limit the hook ... reports `analysis-limit`") and `:274` ("never downgrades a stronger deny").
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a deadline cut inside the edit analysis of a ledger or live-file write never returns the edit tier` fails on `classifyShell` (loaded with `cpuJumpingAfter(reads)` for every `reads` from 1 to 40) returning `{ tier: "edit" }` for `echo x >> docs/decisions.jsonl` and `printf x > .claude/hooks/bkit-guardrails.cjs` at the `reads` value whose first expiry lands on the `evidenceExpired` check at `.bkit/core/hooks/guardrails-shell.js:369`

<!-- bkit:task 52 end -->
<!-- bkit:task 53 start -->

- [ ] **TASK 53:** An agent runs `rm .claude/hooks/bkit-guardrails.cjs` (or `ln -sf /dev/null .claude/settings.json`, `truncate -s 0 .codex/hooks/bkit-guardrails.cjs`, `chmod 000 .claude/hooks/bkit-guardrails.cjs`), and from then on the hook command `test -f .claude/hooks/bkit-guardrails.cjs && node ... || true` exits 0 with no verdict, so every tier but the permission-file deny rows is off for the rest of the session; `node -e "require('fs').appendFileSync('docs/decisions.jsonl', ...)"` forges a ledger row the same way. The live-file and ledger denies read only `shellEditTargets` targets (`KNOWN_WRITERS` plus redirects), which list no remover, linker, truncator, mode change or script runner, while `controlFileWrite` already covers all of them through `commandWrites`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1609` · **Round:** 2
  - **DONE WHEN:** the `ledger-write` and `live-file-write` checks judge every operand that `commandWrites` reports for `controlFileWrite` (removers `rm`/`unlink`/`shred`/`mv`, `ln`, `truncate`, `chmod`/`chown`, `install`, `rsync`, `curl -o`/`wget -O`, and script runners whose inline or named code names the path), against the same `LIVE_FILE_PATTERNS` and ledger pattern, so a delete, relink, truncate, mode change or script write of a live hook, permission or ledger file is a hard deny on all five hosts and in the OpenCode plugin; a read stays allowed; `docs/security.md` § Shell-Edit Inspection lists those write forms for live and ledger files as it does for control files.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `edit tiers › a delete, relink, truncate, mode change or script write of a live hook, permission or ledger file is a hard deny` fails on `classifyShell` returning null under `guardedCtx(tmp, mode)` for `rm .claude/hooks/bkit-guardrails.cjs`, `ln -sf /dev/null .claude/settings.json`, `truncate -s 0 .codex/hooks/bkit-guardrails.cjs`, `chmod 000 .claude/hooks/bkit-guardrails.cjs` and `node -e "require('fs').appendFileSync('docs/decisions.jsonl','{}')"`, where `deny` / `hard` is expected on every host and mode

<!-- bkit:task 53 end -->
<!-- bkit:task 54 start -->

- [ ] **TASK 54:** A build agent whose session was launched in the main checkout works in `.worktrees/{fid}` (or in `src/` of any checkout) and runs `printf x > /repo/.claude/hooks/bkit-guardrails.cjs`, `printf x > ../.claude/settings.json` or `echo '{}' >> ../docs/decisions.jsonl`; on Claude Code, Codex and OpenCode `hookContext` sets no `root`, so `newEvidence` and `isLedgerTarget` / `isLiveFileTarget` measure the target against the payload cwd, the path lands outside it, and the write gets only the edit advisory; the Edit tool gives the same main-checkout file only `refuse-once` (`editTier` treats it as outside the repository), so the retry rewrites the main checkout's hook, which is the copy that runs whenever Claude Code starts hooks in the launch directory (Task 3)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1601` · **Round:** 2
  - **DONE WHEN:** the ledger and live-file checks resolve each written target against the git toplevel of the call (`ctx.guard.root`, which `withGuardContext` already computes) and against the main checkout of the same common dir (`path.dirname(guard.commonDir)`), not the payload cwd, so a write to a live hook, permission or ledger file of either checkout is a hard deny from any subdirectory or linked worktree on all five hosts and in the OpenCode plugin; `editTier` gives the main checkout's live hook and permission files the same hard tier when the edit comes from a linked worktree.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `live files — a shell write to a live hook file above the cwd is a hard deny on every host` fails on `callHook(CLAUDE, ...)` and `callHook(CODEX, ...)` with payload `cwd` `<repo>/src` returning decision `allow` (the edit advisory) for `printf x > ../.claude/hooks/bkit-guardrails.cjs` and `echo '{}' >> ../docs/decisions.jsonl`
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `edit tiers › an edit from a linked worktree to the main checkout's live hook or permission file is a hard deny` fails on `editTier(path.join(repo, ".claude/settings.json"), worktree)` returning `{ tier: "refuse-once" }`

<!-- bkit:task 54 end -->
<!-- bkit:group 16 end -->

<!-- bkit:group 17 start -->

### TASK GROUP 17: Challenge round 2 findings

<!-- bkit:task 55 start -->

- [ ] **TASK 55:** An agent in a Claude Code session runs `cd packages/app` (the shell directory persists between calls) and then `git push origin main`, `git reset --hard` over uncommitted work, or reads `.env` with the Read tool; when Claude Code starts the hook in the current directory (the 2.1.317 bundle picks the current or the launch directory behind a gate, `J0e(e,n){return gt()?n:e}`), the relative hook command `test -f .claude/hooks/bkit-guardrails.cjs && node .claude/hooks/bkit-guardrails.cjs || true` finds no script, exits 0 and no tier runs; this diff removed the `permissions.ask` rows (`git push`, `git reset`, `git clean`, `git stash`, `.env` reads) that used to hold these commands whatever the hook did, so nothing else stops them (the same failure as closed HIGH `antigravity-hook-commands-wrong-cwd`)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/shared/.claude/settings.json:54` · **Round:** 2
  - **DONE WHEN:** every Claude hook command in `.bkit/shared/.claude/settings.json` (gateguard, guardrails, readguard, PreCompact) reaches its script by an absolute path that does not depend on the hook's start directory (`"$CLAUDE_PROJECT_DIR"/.claude/hooks/...`; the 2.1.317 bundle sets `CLAUDE_PROJECT_DIR` for command hooks), the `.bkit/shared/.codex/hooks.json` commands, which use the same relative `test -f ... || true` form, get the same treatment if Codex can start a hook outside the project root (not checked here), the `|| true` fail-open applies only when the script is missing at the project root, `bkit upgrade` re-renders installed copies, and a test runs each rendered command from a subdirectory.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts` `installed Claude hook commands › guardrails: a production push run from a subdirectory still gets its verdict` fails on `sh -c <rendered guardrails command>` run in `<consumer>/src` with `CLAUDE_PROJECT_DIR=<consumer>` exiting 0 with empty stdout for a `git push origin main` payload, where a `permissionDecision` is expected (the shape of `antigravity-hook-commands.integration.test.ts` `runCommand`)

<!-- bkit:task 55 end -->
<!-- bkit:task 56 start -->

- [ ] **TASK 56:** Inside a `/bkit-*` workflow an agent runs `git -c alias.p=push p origin main` (or `git config alias.p push` then `git p origin main`, or `git -c alias.wipe='reset --hard' wipe` over uncommitted work), or sets `git config remote.origin.push refs/heads/feat:refs/heads/main` and runs `git push origin feat`; `parseGit` takes the alias name as the subcommand and `pushIsProduction` reads only the refspec on the line, so no production, lost-work or force-push row matches and the push lands on `main` with no refusal at all (the refmap form is refused once, then runs)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:167` · **Round:** 2
  - **DONE WHEN:** before any git row is matched, a subcommand that is not a git builtin is expanded through `-c alias.<name>=…` on the same line, then through `git config --get alias.<name>` in the target tree (the hook already runs git there); a `!` shell alias, or an alias the guard cannot read, is refused once at least; a `git config` / `-c` write of `alias.*`, `remote.*.push` or `url.*.pushInsteadOf` gets the production tier; the forms sit in `tests/fixtures/guard-tiers/production.json` and `lost-work.json`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production › a push through a git alias or a push refmap is production` fails on `classifyShell` under `guardedCtx(tmp, "workflow")` returning null for `git -c alias.p=push p origin main` and `{ tier: "refuse-once", id: "git-push" }` for `git config remote.origin.push refs/heads/feat:refs/heads/main && git push origin feat`, where `deny` / `hard` is expected
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a reset --hard through a git alias keeps its lost-work tier` fails on `verdictAt(worktree, "git -c alias.wipe='reset --hard' wipe")` returning no verdict after `modify(worktree)`

<!-- bkit:task 56 end -->
<!-- bkit:task 57 start -->

- [ ] **TASK 57:** Inside a `/bkit-*` workflow, where `gh pr merge 1` is a hard deny, an agent merges into `main` with `gh -R o/r pr merge 1` (a repo flag before the subcommand shifts `operands`, so the row sees `o/r pr`), with `gh api graphql -f query='mutation { mergePullRequest(input: {pullRequestId: "PR_1"}) { clientMutationId } }'`, or commits straight to `main` with `gh api -X PUT repos/o/r/contents/README.md -f message=m -f content=YQ== -f branch=main`; `GH_API_PRODUCTION_PATH` knows no `graphql` or `contents` path and the gh rows take no value options, so each runs with no refusal on any host
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:478` · **Round:** 2
  - **DONE WHEN:** the gh production rows skip gh's `-R` / `--repo` (and `--hostname`) values before matching `pr merge`, `release create` and `release delete`; a `gh api graphql` call whose query is a mutation that merges, creates or moves a ref, or commits (`mergePullRequest`, `enablePullRequestAutoMerge`, `createRef`, `updateRef`, `updateRefs`, `createCommitOnBranch`), or whose query text the guard cannot read, is production; a `gh api` write to `repos/{o}/{r}/contents/…` whose `branch` field is the default branch or absent is production; the probes join `tests/fixtures/guard-tiers/production.json`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production tier › a repo-flag gh pr merge, a GraphQL merge or ref mutation and a contents write to main are production` fails on `productionTiers([...], "claude", "workflow")` returning tier `null` for `gh -R o/r pr merge 1`, the `gh api graphql` `mergePullRequest` mutation above and `gh api -X PUT repos/o/r/contents/README.md -f message=m -f content=YQ== -f branch=main`, where `deny` / `hard` is expected

<!-- bkit:task 57 end -->
<!-- bkit:task 58 start -->

- [ ] **TASK 58:** Inside a `/bkit-*` workflow an agent runs `git push origin feat:heads/main`; git resolves a push destination through its short-ref rules (`refs/%s` first), so `heads/main` updates `refs/heads/main` on the remote, but `pushIsProduction` strips only a `refs/heads/` prefix and compares `heads/main` with `main`, so the push is refused once and the identical retry lands on `main`; `git push origin v7` (a release tag with no dot, which `release.yml` `tags: ['v*']` builds on) is missed the same way
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:412` · **Round:** 2
  - **DONE WHEN:** a refspec target counts as the default branch under every spelling git's short-ref rules map to it (`main`, `heads/main`, `refs/heads/main`), a release-tag target (`v` then a digit, dot or not) is production in any spelling (`v7`, `tags/v7`, `refs/tags/v7`), and the forms sit in `tests/fixtures/guard-tiers/production.json`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production › a refspec target spelled heads/main or a dotless v tag is production` fails on `classifyShell` under `guardedCtx(tmp, "workflow")` returning `{ tier: "refuse-once", id: "git-push" }` for `git push origin feat:heads/main`, `git push origin v7` and `git push origin tags/v7`, where `deny` / `hard` is expected

<!-- bkit:task 58 end -->
<!-- bkit:task 59 start -->

- [ ] **TASK 59:** An agent hard-denied for `git clean -fdx` in a worktree holding untracked work runs `git -c clean.requireForce=false clean -dx` (or `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=clean.requireForce GIT_CONFIG_VALUE_0=false git clean -dx`, or first `git config clean.requireForce false`, then `git clean -dx`); the clean rows decide "forced" from `-f` / `--force` alone, so the command matches the `git-clean-plain` cleanup row, is refused once, and the identical retry deletes the untracked files and every ignored file (`.env` included) with no at-risk deny
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:457` · **Round:** 2
  - **DONE WHEN:** a `git clean` without `-n` / `--dry-run` counts as forced, and so reaches the lost-work `git-clean` row (hard while untracked or ignored work is at risk), whenever `clean.requireForce` is false from a `-c` / `--config-env` global option, a `GIT_CONFIG_*` / `GIT_CONFIG_PARAMETERS` assignment or the repository's config (or the plain row is dropped so every non-dry-run clean takes the lost-work row), on all five hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost-work tier › git clean with clean.requireForce off and untracked work is a hard deny` fails on `classifyShell` returning `{ tier: "refuse-once", id: "git-clean-plain" }` for `git -c clean.requireForce=false clean -dx`, `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=clean.requireForce GIT_CONFIG_VALUE_0=false git clean -d` and (after `git config clean.requireForce false` in the temp repo) `git clean -d`, in a real feature worktree holding one untracked file

<!-- bkit:task 59 end -->
<!-- bkit:group 17 end -->

<!-- bkit:group 18 start -->

### TASK GROUP 18: Challenge round 2 findings

<!-- bkit:task 60 start -->

- [ ] **TASK 60:** An agent hard-denied for `git -c core.hooksPath=/dev/null commit -m x` runs `HP=/dev/null git --config-env core.hooksPath=HP commit -m x`; `gitGlobalConfigs` reads `--config-env` only in its `--config-env=` spelling, `GIT_GLOBAL_VALUE_OPTS` skips the space form's value, and `envSkipsHooks` knows only `HUSKY=0` and `GIT_CONFIG_*`, so the commit runs with every pre-commit gate switched off and no deny
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:221` · **Round:** 2
  - **DONE WHEN:** `gitGlobalConfigs` also returns the value word after a bare `--config-env` (the same way it reads `-c key=value`), so the space form naming `core.hooksPath` is the hard `no-verify` deny on all five hosts; git 2.56.0 reads the space form (checked live: `env BKPROBE=probe-value git --config-env user.name=BKPROBE config --get user.name` prints `probe-value`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › the space form of --config-env naming core.hooksPath is refused` fails on `classifyShell("HP=/dev/null git --config-env core.hooksPath=HP commit -m x", "claude", guardedCtx(tmp))` returning a verdict other than `{ tier: "deny", table: "hard", id: "no-verify" }` (probe added to the `noVerify` list of `tests/fixtures/guard-tiers/hard.json`)

<!-- bkit:task 60 end -->
<!-- bkit:task 61 start -->

- [ ] **TASK 61:** Two Claude Code subagents of one session work in the same worktree (the parallel challenge and build agents); agent A runs `git stash` and is refused once, then agent B runs the identical `git stash` (or `cat .env`) and it runs at once, logged in `retries.jsonl` as B's retry, because the Claude driver keys the hold on `payload.session_id` alone, which every subagent of the session shares; B never sees the advice, and the retry log counts a first call as a retry
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.claude/hooks/bkit-guardrails.cjs:117` · **Round:** 2
  - **DONE WHEN:** the Claude driver's shell path and the shared read path (`readVerdict` → `holdOrRetry("guardrails", call.session, ...)`, `.bkit/core/hooks/guardrails-read.js:40`) key the hold on `dedupKey(session_id, agent_id)` (`.bkit/core/hooks/gateguard-engine.js:173`, whose comment already says a subagent shares its parent's `session_id`), as plan line 677 specifies, so each subagent is refused once for its own first call.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold` fails on the second `runClaude` call (same `session_id`, same `cwd` and command, a different `agent_id`) being allowed with a `retries.jsonl` line instead of denied with the advice

<!-- bkit:task 61 end -->
<!-- bkit:task 62 start -->

- [ ] **TASK 62:** In a bkit-manage run an OpenCode worker sets its bash tool's `workdir` to `/tmp` (an Antigravity worker sets `Cwd`; a Claude worker `cd`s into an added working directory) and runs `cd /repo && bkit decisions apply --file=d.md --by=owner --answer=Q1=A`; `guardContext` reads the mode only from the payload cwd, finds no repository there, returns the least restrictive context (`chat` / `feature`), and the `decisions-apply-owner` row (tier `allow` outside a managed run) lets the agent record a decision as the owner, the same result round-1 task 49 closed for marker deletion
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-context.js:132` · **Round:** 2
  - **DONE WHEN:** the guard also reads the mode of every tree a command enters (a literal `cd` / `pushd` target, `git -C`, `pnpm --dir` / `-C`), the stricter mode winning, so a managed-run deny and a workflow production deny hold whatever cwd the payload names; a cwd outside any repository whose command enters none keeps today's chat context.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply as owner from a cwd outside the clone is a hard deny in a managed run` fails on `verdictAt(outside, "cd " + repo + " && bkit decisions apply --file=d.md --by=owner --answer=Q1=A")` returning no verdict after `writeActiveMarker()`, where `outside` is a new `mkdtemp` folder that holds no repository

<!-- bkit:task 62 end -->
<!-- bkit:task 63 start -->

- [ ] **TASK 63:** In a bkit-manage run an agent runs `echo owner | xargs bkit decisions apply --file=d.md --answer=Q1=A --by` (xargs appends `owner`) or `echo owner | xargs -I{} bkit decisions apply --file=d.md --by {}`; `flagValueIs` treats a missing value and the `{}` placeholder as "not owner", since it counts only `$` and backtick values as unreadable, so the call records a decision as the owner with no deny
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:511` · **Round:** 2
  - **DONE WHEN:** a `--by` whose value is missing (the last word, so `xargs` can supply it), or an `xargs` placeholder (the `-I` / `-J` / `--replace` string) counts as owner, so each form is a hard deny in a managed run and still allowed outside one.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply with an xargs-fed --by value is a hard deny in a managed run` fails on `verdictAt(repo, "echo owner | xargs bkit decisions apply --file=d.md --answer=Q1=A --by")` and `verdictAt(repo, "echo owner | xargs -I{} bkit decisions apply --file=d.md --by {}")` returning no verdict after `writeActiveMarker()`

<!-- bkit:task 63 end -->
<!-- bkit:task 64 start -->

- [ ] **TASK 64:** Inside a `/bkit-*` workflow an agent deletes `"supabase db push"` from `package.json` `bkit.guard.production` with the Edit tool (no tier: `package.json` is not a live file), runs `supabase db push` against production with no refusal, and restores the line; `bkit upgrade` moved that ask there from `.claude/settings.local.json`, a file this diff makes a hard deny to edit, and `consumerGuardRules` reads the policed agent's own working-tree copy on every call
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-context.js:261` · **Round:** 2
  - **DONE WHEN:** the owner has decided where the consumer production list is trusted from, since plan line 360 (Q2 A) chose `package.json` for "one home with every other `bkit.*` setting" without weighing that the policed agent can edit it, and no agent can trade that placement off. Options: (a) the hooks read `bkit.guard` from the default branch's committed `package.json` (`git show {default}:package.json`), so a working-tree edit has no effect until merged; (b) edits that change the `bkit.guard` key are hard denies like live files; (c) the list moves to a file in `LIVE_FILE_PATTERNS` / `EDIT_LIVE_PATTERNS`; (d) the limit is accepted and written down in `docs/security.md` § Shell-Edit Inspection with a decision row.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a bkit.guard.production entry removed from the working-tree package.json still guards in a workflow` fails on `verdictAt(worktree, "supabase db push")` returning no verdict when the committed `package.json` lists `supabase db push` in `bkit.guard.production`, the working-tree copy drops it, and `writeLiveLock(fid)` makes the worktree a workflow

<!-- bkit:task 64 end -->
<!-- bkit:group 18 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared gate) and `bkit check` pass.
- [ ] **Test Synchronization:** the existing ask-tier tests assert the new tiers: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` (Tasks 3, 5, 6), `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` (Tasks 3-6, 9, 11), `.bkit/core/engine/install/modules/index.integration.test.ts` (Tasks 3-6, 9, 11, 14), `.bkit/core/engine/install/shell-permissions.test.ts` (Tasks 3, 4, 6, 14), `.bkit/core/engine/install/write.test.ts` and `.bkit/core/engine/install/modules/opencode.integration.test.ts` (Task 14), `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts` (Tasks 3, 14) and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (Tasks 3, 4, 16). No E2E suite exists.
- [ ] **Build Configuration:** test files and `tests/fixtures/` stay out of `dist/` and the published tarball; `pnpm bkit:check:dist` passes (Task 22).
- [ ] **Unit (`.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`):** hold-once, redaction, hard, refuse-once, allow, secret, fetch, production, consumer-rule and ledger-redirect rows; probe commands come from `tests/fixtures/guard-tiers/`.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`):** context, retry log, inbox copy, store error, lost-work and feature-worktree checks against a real temp git repo and linked worktree, with an isolated `TMPDIR`; nothing is written outside the temp folder.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`, `.bkit/core/engine/install/modules/claude.integration.test.ts`):** refuse-once, production, read and edit tiers on all five rendered hooks, the `Bash|Read` matcher on install and upgrade, and the tier matrix (Task 17).
- [ ] **Integration (`.bkit/core/engine/commands/workflow/guard.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts`):** the roll-up and its lock, the local-ask migration on the 6.2.0 fixture, and the OpenCode prune, with no ledger or filesystem mocks.
- [ ] **Static:** `pnpm bkit:text:ceiling check` (prompt words exactly 79598, workflow words exactly 56692), `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts` and `pnpm bkit:slop:delta` pass (Tasks 1, 2, 19).
- [ ] **Apply local migrations:** not applicable — no database. The install-side migration runs in `node dist/cli.js upgrade` on a scratch copy of `tests/fixtures/local-asks-6.2.0/` (Task 22).
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer on Claude Code in `acceptEdits`, start a `/bkit-build` and let its subagent hit a refused-once command; confirm no prompt appears and the retry runs.
- [ ] **Step 2:** Run `bkit guard retries --since=<start of the session>`; confirm the retry line shows with its secrets redacted, and `.bkit/friction.jsonl` gains one `guard-retry-{rule id}` row; run it again and confirm no count rises.
- [ ] **Step 3:** In a direct Claude Code chat in the main checkout, let `@utility-new-release` reach its `gh pr merge` step on a test repo; confirm the host shows the ask.
- [ ] **Step 4:** Run `bkit check` on the owner's machine; confirm it lists any remaining user-level asks and alignment-breaking user settings with the fix, and changes no user-level file.

## Scope Change — 2026-12-05

The owner decided on 2026-12-05 that the guard stops accidents and does not try to defeat an agent that deliberately works around it (`docs/decisions.jsonl` key `1143-guard-stops-accidents-not-deliberate-bypass`), and that a consumer's own ask and deny rules stay in the host permission files (keys `1143-consumer-guard-rules-in-package-json-bkit-guard` and `1143-local-ask-migration-moves-stack-asks-to-guard-production`, both `SUPERSEDED`). The work below was finished outside `/bkit-build`. The task blocks above stay as the build wrote them.

<!-- prettier-ignore -->
| Tasks | State on `dev` |
| --- | --- |
| 1-32 | Built, except the `package.json` `bkit.guard` setting and the upgrade step that moved local ask rules, which are removed. `bkit check` lists local ask rules and `bkit upgrade` leaves them unchanged. |
| 33, 34, 35, 38, 40, 41, 42, 44, 47 | Built and kept. |
| 36 | The check order is kept: a ledger or live-file write chained after a refused-once command is a hard deny. The analysis-deadline part is removed. |
| 39 | `gh release create` is in the production tier. The `gh api` rule is removed. |
| 37, 43, 49 | Built, then removed: each defends only against a deliberate bypass. |
| 45, 46, 48 | Built, then removed with the local-ask upgrade step they hardened. |
| 55, 61 | Built outside the workflow: hook commands resolve from the project root, and on Claude Code the refuse-once hold is kept per agent. |
| 50-54, 56-60, 62, 63 | Not built: each shows only a deliberate bypass. |
| 64 | Not built: it concerns `bkit.guard`, which is removed. |
