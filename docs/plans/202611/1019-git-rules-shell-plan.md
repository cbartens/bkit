# Shell Guard Asks On Every Git Reset, Git Stash And Plain Git Push Implementation Plan

## Context & Goals

The shell guard must agree with `.agents/rules.md` § Git, CI & Merges (`Destructive git`, `Other parallel agents`, `Pushes`). The owner's answers (issue comment of 2026-11-17, decision row `1019-shell-guard-asks-on-every-reset-stash-and-plain-push`) win over the issue body: the guard moves, not the rule. It asks on every `git reset`, every `git stash` and every `git push` that the deny tier does not refuse, on all five hosts. On Codex an ask blocks the command once, then the identical retry passes. The guard's message names `.agents/rules.md` § Git, CI & Merges instead of a "PROHIBITED list" that does not exist.

**Related Issues:**

- #1019 — Shell guard: git rules and the guard disagree (this plan)
- #1012 — Project Goals audit, findings C3 and C4 (source)
- #1006 — one source for the deny, ask and secret rules (out of scope: the lists are not moved or merged)
- #985 — settings merge cannot take back a permission bkit shipped (the retired list this plan extends)

**Decisions this plan makes (owner can overrule):**

- "Every `git push`" means every push the deny tier does not refuse, `--force-with-lease` included, because `.agents/rules.md` says ALWAYS ask before a push. The shipped Claude allow row `Bash(git push --force-with-lease:*)` is already inert (Claude evaluates deny, then ask, then allow), so it goes on the retired list. OpenCode's lease row cannot be retired (the list takes `permissions.allow` arrays only), and the settings merge appends consumer-only keys after every template key, so an old consumer file whose `"git push --force-with-lease*": "allow"` is no longer a template key would end up last and win. The template therefore keeps the key `"git push --force-with-lease*"` with the value `"ask"`, placed last: the merge lets the template's value replace the consumer's old `"allow"` and keeps the template's key order. OpenCode's order is then `git push*` ask, the `git push --force` / `-f` deny rows, `git push --force-with-lease*` ask, so a plain `git push --force` still ends on deny. The orchestrator accepted the lease decision on 2026-11-20 on one condition: the force-push deny gets no weaker on any host.
- "Every `git stash`" is literal (accepted by the orchestrator on 2026-11-20): `git stash list` and `git stash show` ask too, and the release-notes entry names it.
- Only the ask tier becomes hold-once on Codex. The secret tier (`.env` reads) stays advisory there; the issue names only the ask tier.
- Claude and OpenCode do not read the hook ask tier (their drivers never ask). They ask through the permission globs that already exist in `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json`; the new cases extend those two existing lists. Cursor and Antigravity ask natively from the same tier, so they need no per-host change.
- The Codex block returns a new verdict `hold` for the first call of an ask-tier command. The old Codex driver turns every non-deny verdict into advisory context, so it would let a held command run. That is why the owner-approved migration replaces an unedited old driver and warns about an edited one.
- The Codex template includes the existing `antigravity-hook.js` part for `adviseOnceDelivery`; no second copy of the hold-once code is written.

**`.bkit/instructions.md` (settled 2026-11-20):** the orchestrator lifted its ban for the generated copies only: the `## Hook Text` entry `guardrails-ask`, the `## Permissions` groups (`ask-destructive-git`, the OpenCode rows) and the rule carrier line for `ask-destructive-git`. TASK 5 runs the no-flag check first and runs `pnpm instructions:sync` only when the report lists exactly those copies. The sync must change no file under `.bkit/core/workflows/` or `.bkit/core/prompts/` and no hand-written line of `.bkit/instructions.md` (§ Clauses, rule carry lines, `- drift:` cites); another change edits four such lines, so the diff of that file stays inside the generated blocks.

**What the change removes:** the note-only delivery of an ask on Codex (`additionalContext` for the ask tier), the message text "It is on the PROHIBITED list in every bkit workflow", the narrower `reset --hard` and `stash drop` / `stash clear` ask cases, the Claude allow row `Bash(git push --force-with-lease:*)` and the OpenCode `git push --force-with-lease*` allow row, and the two raw-push hints in the pre-push hook.

**Release notes:** no file collects 6.3.0 notes (`CHANGELOG.md` has no `[6.3.0]` section), so the final message carries this exact entry: "The shell guard now asks before every `git reset`, every `git stash` and every plain `git push` outside a workflow, on every host (Claude Code, Cursor, OpenCode, Codex, Antigravity). Codex cannot prompt, so it blocks the command once and runs the identical retry. Workflow pushes go through `bkit branches push` and do not ask. This includes `git stash list` and `git stash show`, not only the destructive stash forms, and a `git push --force-with-lease` also asks; a plain `git push --force` stays denied. Run `bkit upgrade`: an unedited Codex `bkit-guardrails.cjs` driver is replaced, an edited one is kept with a printed fix, and the old Claude `git push --force-with-lease` allow row is removed."

## Acceptance Scenario

### Narrative

An agent that runs `git reset`, `git stash` or a plain `git push` on any host is stopped for the human's approval (on Codex, stopped once), while `bkit branches push` runs untouched and a force push stays denied.

### Success Criteria

- Each of the five hosts asks (Codex: holds once) on every `git reset`, `git stash` and non-denied `git push`.
- Every command form the workflows use for `bkit branches push` stays allowed on all five hosts.
- The force-push deny is unchanged on all five hosts.
- The guard's message names `.agents/rules.md` § Git, CI & Merges.
- The pre-push hook never tells an agent to run a raw `git push`; an unedited old Codex driver is replaced and an edited one is warned about.

### Process Sketch

- **WHEN** an agent runs `git push origin dev` outside a workflow **→ THEN** Claude, OpenCode, Cursor and Antigravity prompt the human; Codex denies the first call with the advice and lets the identical retry pass.
- **WHEN** a workflow runs `"{BKIT}" branches push --mode=feature` **→ THEN** no host asks.
- **IF** the command is `git push --force origin dev` **→ THEN** it is denied on every call on every host.

### Concrete Example

**Setup:** a consumer on Codex with an unedited 6.2.0 `.codex/hooks/bkit-guardrails.cjs`.

**Steps:**

1. Owner runs `bkit upgrade` → the driver file is replaced by the new template.
2. Agent runs `git stash` → Codex denies it with the advice and "Repeat the same call to proceed".
3. Agent repeats `git stash` → it runs.

**Outcome:** every reset, stash and push needed a human-visible stop; the engine's own pushes did not.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A commit message or `git log --grep` text containing the word `push` | No ask (the globs match the subcommand, not any word). |
| `"/abs/node_modules/.bin/bkit" branches push --mode=plain --set-upstream --ahead-of=origin/dev >/dev/null \|\| exit $?` | No ask on any host. |
| An edited old Codex driver | Kept byte for byte; install prints the fix. |
| A consumer's OpenCode config still holding `"git push --force-with-lease*": "allow"` | The merge takes the template's value, so the key becomes `"ask"` at the template's position; `git push --force` still ends on deny. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| the pre-push open-PR block names `bkit branches push`, not a raw `git push` | Integration | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` | 1 |
| the pre-push full-page PR lookup block names `bkit branches push` | Integration | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` | 1 |
| the pre-push dev-push block names `bkit branches push` | Integration | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` | 1 |
| a soft `git reset` asks on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `git stash push` and `git stash list` ask on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| a plain `git push origin dev` asks on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| a `git push --force-with-lease` asks on all five hosts | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| each workflow form of `bkit branches push` stays allowed on all five hosts while a raw push asks | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| the Cursor hook asks on reset, stash and push in global-option and wrapped forms, and allows a commit message naming push | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 2 |
| the rendered OpenCode config ends on ask for `git push`, deny for `git push --force` / `-f` and ask for `git push --force-with-lease` | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| an old consumer OpenCode config holding the lease `allow` value, merged with the template, gives the same three verdicts | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| a plain push and a lease push ask while a force push stays denied, on all five hosts (Claude deny row against the new ask rows, parsed-command hosts through the deny tier) | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| Cursor and Antigravity ask on reset, stash and push fed in their own payload forms (`{ command }` and `run_command`) | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| the Antigravity ask names `.agents/rules.md` § Git, CI & Merges and no PROHIBITED list | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 3 |
| the ask advice on Codex, Cursor and Antigravity names that section and no PROHIBITED list | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| after a retry passes, a different ask-tier command is held again on Codex | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook still denies a force push on every call | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the Codex hook keeps an `.env` read advisory | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 4 |
| the all-hosts table reads a Codex hold as an ask | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| an unedited 6.2.0 Codex driver is replaced by the new file | Integration | `.bkit/core/engine/install/write.test.ts` | 6 |
| an edited Codex driver is kept and gets a printed fix | Integration | `.bkit/core/engine/install/write.test.ts` | 6 |
| an edited Codex driver that already handles `hold` is kept with no warning | Integration | `.bkit/core/engine/install/write.test.ts` | 6 |
| the old Claude lease allow row is removed and the person's rows stay | Integration | `.bkit/core/engine/install/write.test.ts` | 6 |
| Take over an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command from TASK 6 | Unit | `.bkit/core/engine/install/write.test.ts` | 9 |
| force-push flags combined with --force-with-lease stay denied in permission.bash | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 10 |
| holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| Take over the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push from TASK 2 | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 12 |
| Take over an old consumer config holding the lease allow value gives the same three verdicts after the merge from TASK 2 | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 13 |
| blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 14 |
| env-wrapped git --attr-source force-push stays denied on all five hooks | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 14 |

### 👤 ✅ Human Confirmation

- [ ] **Gate 1 — Verified:** the owner has read the decisions at the top of Context & Goals.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — hooks render from `.bkit/core/hooks/` parts into five hosts | `docs/architecture.md` § Install Lifecycle (Three Phases) | covered | None |
| technology | `docs/technology.md` | yes — conventions for engine TypeScript and hook JS | `docs/technology.md` § Conventions | covered | None |
| security | `docs/security.md` | yes — shell guard and GateGuard hooks | `docs/security.md` § Shell Injection, § Shell-Edit Inspection (GateGuard hooks) | covered | None |
| testing | `docs/testing.md` | yes — hook, permission-table and pre-push test rows | `docs/testing.md` rows for `guardrails-cursor`, `guardrails-parity`, `index.integration` | covered | Update the three rows in TASK 7 |
| deployments | `docs/deployments.md` | yes — pre-push CI-suppressor guard text | `docs/deployments.md` § Pre-push checklist, CI-suppressor HEAD guard | covered | Update the "push again" sentence in TASK 7 |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None |
| design | `docs/design.md` | no — no UI | none | none | None |
| observability | `docs/observability.md` | no — no logging change | none | none | None |
| noise | `docs/noise.md` | no — no signal downgrade | none | none | None |
| setup | `docs/setup.md` | no — no local setup change | none | none | None |

Hosts' behaviour notes live in `.bkit/core/.bkit/providers.md` (source of `.bkit/providers.md`) and the permission buckets in `.bkit/core/.bkit/workflows.md`; both are updated in TASK 7.

## Documentation Warnings

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Hint that tells an agent to push after a trigger commit | `.bkit/templates/.husky/pre-push` | `grep -n 'git push' .bkit/templates/.husky/pre-push .husky/pre-push`; `grep -rn 'trigger CI' .bkit/core/engine --include='*.ts'` | `.bkit/templates/.husky/pre-push` lines 209, 214, 246 and the adopted copy `.husky/pre-push` lines 266, 271, 303 — hold the raw hint | EXTEND | Change the three hint lines in each file; every other line stays byte-identical. |
| Ask cases for every reset, stash and push | `.bkit/core/hooks/guardrails-tiers.js` | `grep -n 'gitAskRule' -r .bkit/core/hooks`; `grep -rn 'git stash drop' .bkit/core .bkit/shared` | `gitAskRule` in `.bkit/core/hooks/guardrails-tiers.js` — covers `reset --hard` and `stash drop` / `clear`, no `push` | EXTEND | Widen the `reset` and `stash` cases and add a `push` case in the one ask tier all script hosts read. |
| Claude permission ask rows | `.bkit/shared/.claude/settings.json` | `grep -n 'git reset\|git stash\|git push' .bkit/shared/.claude/settings.json`; `docs/capabilities.md` | `permissions.ask` in `.bkit/shared/.claude/settings.json` — has `reset --hard`, `stash drop` / `clear`, no plain push | EXTEND | Claude's driver never asks, so its existing glob list gets the new cases; it is the host's existing delivery, not a second list. |
| OpenCode permission ask rows | `.bkit/shared/.opencode/opencode.json` | `grep -n 'git reset\|git stash\|git push' .bkit/shared/.opencode/opencode.json` | `permission.bash` in `.bkit/shared/.opencode/opencode.json` — same narrow rows plus the lease `allow` row | EXTEND | Same reason as Claude; the lease key stays in the template with the value `ask`, last, so the merge turns an old consumer's `allow` into `ask` and the force deny keeps its place. |
| Guard message naming the rule | `.bkit/core/hooks/gateguard-engine.js` | `grep -rn 'PROHIBITED' .bkit/core/hooks .bkit/core/engine --include='*.js'`; `grep -n 'composeAdvice' .bkit/core/hooks/gateguard-engine.js` | `composeAdvice` in `.bkit/core/hooks/gateguard-engine.js` — the one function that writes every host's ask text | EXTEND | Reword the ask text there; every host picks it up. |
| Hold-once delivery on Codex | `.bkit/core/hooks/antigravity-hook.js` | `grep -rn 'adviseOnceDelivery' .bkit/core/hooks .bkit/core/.codex .bkit/core/.agents`; `grep -rn 'once' .bkit/core/hooks/session-rules-advisory.js` | `adviseOnceDelivery` and `agCallSignature` in `.bkit/core/hooks/antigravity-hook.js` — deny once, allow the identical retry, per-user temp store | EXTEND | The Codex template includes this part and calls the same functions; the part's header comment names Codex as a user. |
| Codex block and driver | `.bkit/core/.codex/hooks/bkit-guardrails.cjs` | `grep -n 'decideShell\|additionalContext' .bkit/core/.codex/hooks/bkit-guardrails.cjs` | `decideShell` and the driver in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` — advisory for every non-deny verdict | EXTEND | Add the `hold` verdict to the block and the driver; header comment rewritten. |
| Retired driver and retired settings entry | `.bkit/core/engine/install/write.ts` | `grep -n 'RETIRED_DRIVER_HASHES\|EDITED_DRIVER_FIXES\|RETIRED_SETTINGS_ENTRIES' .bkit/core/engine/install/write.ts`; `docs/migrations.md` rows 21, 22 and 47 | `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts` — built by #985 and the Claude driver migration | EXTEND | One hash, one edited-driver fix and one retired entry added to the existing registers. |
| Fixture of the old Codex driver | `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt` | `ls tests/fixtures`; `git ls-files tests/fixtures`; `git show 7f6cdbdad:.codex/hooks/bkit-guardrails.cjs` | `tests/fixtures/claude-6.1.1/bkit-guardrails.cjs.txt` — the Claude driver's old shape, not Codex's | NEW | (a) No fixture holds the 6.2.0 Codex file; the migration test needs the exact old text. |

## Architecture & Component Changes

**Ledger rows:** `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row`, `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables` (correcting rows, same keys)

### Hooks and permissions

#### [MODIFY] `.bkit/core/hooks/guardrails-tiers.js`

- **Existence Check:** the file exists.
- `gitAskRule` asks on every `reset`, every `stash`, and every `push` the deny tier does not refuse.

#### [MODIFY] `.bkit/core/hooks/gateguard-engine.js`

- **Existence Check:** the file exists.
- `composeAdvice` ask text names `.agents/rules.md` § Git, CI & Merges; Codex's "runs without confirmation" line applies to the secret tier only.

#### [MODIFY] `.bkit/core/.codex/hooks/bkit-guardrails.cjs`

- **Existence Check:** the file exists.
- Includes the `antigravity-hook.js` part; `decideShell` holds an ask-tier command once (`hold`), the driver turns `hold` and `deny` into `permissionDecision: "deny"`.

#### [MODIFY] `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json`

- **Existence Check:** both exist.
- Claude: ask globs for reset, stash and push; the lease allow row is dropped. OpenCode: a `git push*` ask row before the force deny rows, and the key `git push --force-with-lease*` set to `ask`, last.

### Migration

#### [new] `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt`

- **Reuse Check:** `Reuse Inventory` row "Fixture of the old Codex driver", reason (a).
- The rendered 6.2.0 Codex hook file, used by the migration test.

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** the file exists.
- Codex driver hash and fix, Claude lease allow row on the retired list.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Correcting rows, same keys, through `bkit ledgers append`: `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row` and `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables` (its ask list and its "Codex advises" line no longer match what ships). |
| `docs/migrations.md` | New Codex driver row; retired-settings row names the lease allow value. |
| `docs/testing.md` | Rows for `guardrails-cursor`, `guardrails-parity`, `index.integration` match the new tests. |
| `docs/deployments.md` | CI-suppressor guard: the fix is a trigger commit pushed with `bkit branches push`. |
| `.bkit/core/.bkit/providers.md` | Codex ask is hold-once; ask rows list reset, stash, push. |
| `.bkit/core/.bkit/workflows.md` | Permission buckets: allow row removed, ask rows widened. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | Not applicable | No database. |
| **Code** | `git revert {COMMIT}` | Reverts hooks, globs, migration and docs together. |
| **Risk window** | A consumer that ran `bkit upgrade` keeps the new Codex driver | Harmless: the previous block ignores `hold` only in the old driver; revert and re-run `bkit upgrade`. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Pre-push hints stop telling agents to push raw

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Change the raw `git push` hints in the pre-push template and this repository's adopted copy
  - **READ:** `docs/deployments.md`: § CI-suppressor HEAD guard, the contract the hint belongs to
  - **UPDATE:** `.bkit/templates/.husky/pre-push`: the three `Add a clean trigger commit and re-push` hint lines (209, 214, 246) end in `pnpm bkit branches push --mode=feature` instead of `git push`
  - **UPDATE:** `.husky/pre-push`: the same three hint lines (266, 271, 303); every other line unchanged
  - **UPDATE:** `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`: three new tests in the existing CI-suppressor and min-push describes, each run over both hook files
  - **DONE WHEN:** no `git push` command is left in a hint of either file, the three tests pass, and the diff of each hook file touches only those three lines
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` `the open-PR block names bkit branches push, not a raw git push` fails on the stderr hint still ending in "&& git push"
    - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` `the full-page PR lookup block names bkit branches push, not a raw git push` fails on the stderr hint still ending in "&& git push"
    - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` `the dev-push block names bkit branches push, not a raw git push` fails on the stderr hint still ending in "&& git push"

<!-- bkit:task 1 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: One ask tier, the message and Codex hold-once

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Ask on every reset, stash and non-denied push on all five hosts, with the force deny unchanged
  - **READ:** `docs/security.md`: § Shell Injection, the guard's trust limits
  - **READ:** `docs/testing.md`: the `index.integration.test.ts` and `guardrails-cursor` rows
  - **UPDATE:** `gitAskRule` in `.bkit/core/hooks/guardrails-tiers.js`: `reset` and `stash` ask in every form, a `push` case asks, labels `git reset`, `git stash`, `git push`; the deny tier still runs first
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: `permissions.ask` gets reset, stash and push globs (also after a git global option, never matching a word inside a commit message); the lease allow row is removed from `permissions.allow`; the `git push --force` deny rows stay
  - **UPDATE:** `.bkit/shared/.opencode/opencode.json`: `permission.bash` gets a `git push*` ask row before the force deny rows, reset and stash ask rows, and the key `git push --force-with-lease*` becomes `ask`, placed last (last match wins)
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: rows for soft reset, stash, plain push, lease push and the workflow forms; the old `allow` rows for them change to `ask`; the force-push deny rows are kept as they are
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: the all-hosts table rows `git push origin dev` and `git push --force-with-lease origin feat/x` become prompted
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: the assertions on the lease `allow` value and on key order match the new rows (`ask`, still after the force deny)
  - **READ:** `deepMergeJson` in `.bkit/core/engine/install/write.ts`: template keys keep template order and replace consumer values; consumer-only keys land after them
  - **DONE WHEN:** the tests below pass, no test of the force deny is deleted or loosened, and on every host `git push --force origin dev` is deny, `git push origin dev` is ask and `git push --force-with-lease origin dev` is ask
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git reset HEAD~1 --soft\` (a soft reset moves another agent's work) — all five hosts` fails on the soft reset still being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git stash list\` (every stash form asks) — all five hosts` fails on the stash being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git push origin dev\` (a plain push needs the human's approval) — all five hosts` fails on the push being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git push --force-with-lease origin feat\` (a lease push is still a push) — all five hosts` fails on the lease push being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `a force push stays denied while a plain push and a lease push ask — all five hosts` fails on the plain and lease pushes being allowed
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Cursor and Antigravity ask on reset, stash and push in their own payload forms` fails on both hosts allowing the three commands
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks` fails on the raw push in the same table being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `asks on git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push` fails on the Cursor hook returning allow for the reset
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` fails on the lease push ending on allow
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `an old consumer config holding the lease allow value gives the same three verdicts after the merge` fails on the lease push still ending on "allow"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Make the guard's message name `.agents/rules.md` § Git, CI & Merges
  - **DEPENDS ON:** 2
  - **READ:** `.agents/rules.md`: § Git, CI & Merges, the section the message must name
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/gateguard-engine.js`: the `ask` text drops "It is on the PROHIBITED list in every bkit workflow." and names the rule section
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: the two assertions on "PROHIBITED list" (lines 108 and 131) now assert the section name
  - **DONE WHEN:** no hook source contains "PROHIBITED list" and the two tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `hands the ask tier to Antigravity's own approval prompt` fails on the reason lacking "Git, CI & Merges" — an existing test, changed here
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity` fails on the advice still holding "PROHIBITED list"

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Deliver the ask tier on Codex as hold-once
  - **DEPENDS ON:** 3
  - **READ:** `docs/security.md`: § Shell-Edit Inspection (GateGuard hooks), the fail-open contract
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: the block includes the `antigravity-hook.js` part and `crypto`, `decideShell` returns `hold` for the first ask-tier call and nothing for the identical retry, the driver emits `permissionDecision: "deny"` for `hold` and `deny`, secret stays `additionalContext`, the header comment drops "NO ask"
  - **UPDATE:** `.bkit/core/hooks/antigravity-hook.js`: the header comment names Codex as a user of the hold-once functions; no function changes
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/gateguard-engine.js`: the Codex "runs without confirmation" line is kept for the secret tier only
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: `codexVerdict` reads a first-call `hold` as `ask`
  - **DONE WHEN:** the tests below pass and the force-push deny on Codex is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass` fails on the first call printing "additionalContext" and the command running
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `after a retry passes, a different ask-tier command is held again on Codex` fails on the second command being let through without a hold
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook still denies a force push on every call` fails on the second force push being let through
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook keeps an .env read advisory` fails on the read being denied
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `ASK on \`git push origin dev\` (a plain push needs the human's approval) — all five hosts` fails on the Codex adapter reading the held first call as "deny" — TASK 2's test, taken over because this task changes what the Codex adapter returns

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Regenerate the instruction index and re-render the host mirrors
  - **DEPENDS ON:** 2, 3, 4
  - **READ:** `.agents/rules.md`: § Repo Authoring, `Shared instructions` and `Engine builds`
  - **READ:** `.bkit/instructions.md`: run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` first; it writes nothing, and its report must list exactly the generated copies named below
  - **UPDATE:** `.bkit/instructions.md`: only the `## Hook Text` entry `guardrails-ask`, the `## Permissions` groups (`ask-destructive-git`, the OpenCode rows) and the `ask-destructive-git` carrier line, regenerated by `pnpm instructions:sync`; run it only when the report lists exactly those, else stop and tell the orchestrator what it lists (the orchestrator lifted the ban for these generated copies on 2026-11-20)
  - **UPDATE:** `.codex/hooks/bkit-guardrails.cjs`: re-rendered from the source by `pnpm tsx .bkit/core/engine/cli.ts upgrade`; the other host mirrors of the changed hook parts and settings re-render too
  - **UPDATE:** `dist/`: rebuilt by `pnpm build`
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no drift, no file under `.bkit/core/workflows/` or `.bkit/core/prompts/` and no hand-written line of `.bkit/instructions.md` changed, `pnpm -s bkit:text:ceiling check` prints prompts 83837 and workflows 57977, `instructions-sources.test.ts`, `instructions-coverage.test.ts` and `tools/instructions.test.ts` pass by file name, and `bkit check` reports no mirror drift
  - **TEST FIRST:** n/a — a regenerated baseline (instruction index, rendered mirrors, `dist/`); regenerating it makes it pass

<!-- bkit:task 5 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Migration, ledger, docs and final build

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Migrate old installs: replace an unedited Codex driver, warn on an edited one, retire the lease allow row
  - **DEPENDS ON:** 4
  - **READ:** `docs/migrations.md`: rows 21, 22 and 47, the format of a migration row
  - **CREATE:** `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt`: the rendered 6.2.0 Codex file, taken from `git show 7f6cdbdad:.codex/hooks/bkit-guardrails.cjs`
  - **UPDATE:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: `.codex/hooks/bkit-guardrails.cjs` gets the sha256 of the fixture's driver text
  - **UPDATE:** `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`: a Codex entry whose `isStale` is a driver with no `hold` handling, and a printed fix that says to emit `permissionDecision: "deny"` for `hold`
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: adds `Bash(git push --force-with-lease:*)` for `.claude/settings.json` `permissions.allow`
  - **UPDATE:** `docs/migrations.md`: a Codex driver row, and the retired-settings row names the new value with its source tags (`v` tags of the releases that shipped it)
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the retired-list length test counts 12; the old-shape tests below are added
  - **DONE WHEN:** the tests below pass, the existing "no retired hash matches the driver of the template bkit ships today" test passes, and each migration is idempotent on a second run
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command` fails on the old driver text being kept
    - `.bkit/core/engine/install/write.test.ts` `an edited Codex driver is kept and gets a printed fix` fails on the warning being empty
    - `.bkit/core/engine/install/write.test.ts` `an edited Codex driver that already handles hold is kept with no warning` fails on a warning being printed
    - `.bkit/core/engine/install/write.test.ts` `removes the retired force-with-lease allow row and keeps the person's entries` fails on the allow row still being present
    - `.bkit/core/engine/install/write.test.ts` `shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow` fails on the list length being 11 where 12 is expected — an existing test, changed here

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Correct the decision row and bring the docs in line
  - **DEPENDS ON:** 6
  - **READ:** `docs/decisions.jsonl`: the row with key `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row` and the row `1019-shell-guard-asks-on-every-reset-stash-and-plain-push`
  - **READ:** `.bkit/core/.bkit/jsonl.md`: the update-a-row rule and `bkit ledgers append` flags
  - **UPDATE:** `docs/decisions.jsonl`: one row appended with `bkit ledgers append`, same key `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row`, whose text no longer says every destructive-git command is on a PROHIBITED list in all five workflow headers
  - **UPDATE:** `docs/decisions.jsonl`: a second row appended the same way, same key `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables`, with the ask list (every reset, stash and non-denied push) and Codex's hold-once delivery in place of "Codex advises"
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Codex deviation note, the destructive-commands row and the shell row list reset, stash and push as asks, and Codex ask as hold-once
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Claude permission buckets (allow row removed, ask rows widened)
  - **UPDATE:** `docs/testing.md`: the rows for `guardrails-cursor`, `guardrails-parity` and `index.integration`
  - **UPDATE:** `docs/deployments.md`: the CI-suppressor guard sentence "Add a clean trigger commit and push again" names `bkit branches push`
  - **DONE WHEN:** the last `docs/decisions.jsonl` row for the first key has no "PROHIBITED list" text, the last row for the second key names hold-once on Codex, and no listed doc still calls the Codex ask an advisory
  - **TEST FIRST:** n/a — docs and one ledger row, no behaviour change

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Final build, mirror re-render and ceiling check
  - **DEPENDS ON:** 5, 6, 7
  - **UPDATE:** `dist/`: rebuilt by `pnpm build` so `write.ts` lands with its output
  - **UPDATE:** `.bkit/providers.md`: re-rendered from `.bkit/core/.bkit/providers.md` by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DONE WHEN:** `pnpm bkit:check:dist`, `bkit check` and `pnpm bkit:text:ceiling check` pass (prompts 83,837, workflows 57,977, never `raise`)
  - **TEST FIRST:** n/a — build output and re-rendered mirrors, a regenerated baseline

<!-- bkit:task 8 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Planned tests the build took over

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Take over `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command` from TASK 6
  - **DONE WHEN:** `.bkit/core/engine/install/write.test.ts` `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 3 changed the recorded planned test from TASK 6 at blob c217d5a6ea75e508b8e3754d84707f003bc2adc4

<!-- bkit:task 9 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Placing `"git push --force-with-lease*": "ask"` last in OpenCode `permission.bash` downgrades force-push combinations (`--force`, `-f`, `+refspec`) from `deny` to `ask`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/shared/.opencode/opencode.json:108` · **Round:** 1
  - **DONE WHEN:** `"git push --force-with-lease*": "ask"` sits immediately after `"git push --force*"` / `"git push -f*"` and before the anywhere-force deny rows (`"git push --force *"`, `"git push * --force"`, `"git push * -f*"`, `"git push * +*"`, short-cluster `-*f*`) in `.bkit/shared/.opencode/opencode.json` (and mirrors / `.bkit/instructions.md`), so plain and lease pushes end on `"ask"` while `git push --force-with-lease --force origin main`, `git push --force-with-lease -f origin main`, `git push --force-with-lease origin +main`, `git push --force-with-lease -vf origin main`, and `git push --force-with-lease origin dev --force` all end on `"deny"` both before and after merging an old consumer config; the two key-order assertions in `opencode.integration.test.ts` match that placement
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `force-push flags combined with --force-with-lease stay denied in permission.bash` fails on `git push --force-with-lease --force origin main`, `git push --force-with-lease -f origin main`, and `git push --force-with-lease origin +main` ending on `"ask"` instead of `"deny"` because `"git push --force-with-lease*"` sits after the anywhere-force deny rows

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Codex hold-once retry key omits `cwd`, so an abandoned hold in one repo or worktree lets the first call of the same command run unheld in a different directory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs:85` · **Round:** 1
  - **DONE WHEN:** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (and its `.codex/hooks/bkit-guardrails.cjs` mirror) includes `ctx?.cwd || ""` in the `adviseOnceDelivery` signature (e.g. `JSON.stringify([v.tier, ctx && ctx.cwd ? ctx.cwd : "", c])`), so holding an ask-tier command in one `cwd` only authorizes an identical retry in that same `cwd` and holds the first call in any other `cwd`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex` fails on the first `git reset --hard` call in a second `cwd` returning empty stdout (allow) after an abandoned hold of `git reset --hard` in the first `cwd` in the same session

<!-- bkit:task 11 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Planned tests the build took over

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Take over `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` from TASK 2
  - **DEPENDS ON:** 11
  - **DONE WHEN:** `.bkit/core/engine/install/modules/opencode.integration.test.ts` `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` fails until TASK 11's code exists: build-plan-tasks in group 5 changed the recorded planned test from TASK 2 at blob aff74d78f2f612867ef4be1276f2614f6b449955

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Take over `an old consumer config holding the lease allow value gives the same three verdicts after the merge` from TASK 2
  - **DEPENDS ON:** 11
  - **DONE WHEN:** `.bkit/core/engine/install/modules/opencode.integration.test.ts` `an old consumer config holding the lease allow value gives the same three verdicts after the merge` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `an old consumer config holding the lease allow value gives the same three verdicts after the merge` fails until TASK 11's code exists: build-plan-tasks in group 5 changed the recorded planned test from TASK 2 at blob aff74d78f2f612867ef4be1276f2614f6b449955

<!-- bkit:task 13 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 14 start -->

- [x] **TASK 14:** `git --attr-source <tree-ish>` bypasses `parseGit`, letting force-pushes and every newly guarded `git reset`, `git stash` and `git push` run unblocked (`allow`) across all parsed guardrails hooks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:11` · **Round:** 2
  - **DONE WHEN:** `GIT_GLOBAL_VALUE_OPTS` in `.bkit/core/hooks/guardrails-deny.js` includes `"--attr-source"` (the documented Git global option that consumes the following `<tree-ish>` word, verified on Git 2.56.0) and all five rendered guardrails mirrors (`.cursor/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.claude/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) are regenerated via `bkit upgrade`, so `git --attr-source HEAD push --force origin dev` (including behind `env -u FOO`) returns `deny` on all five hooks and `git --attr-source HEAD push origin dev`, `git --attr-source HEAD reset --soft HEAD~1`, and `git --attr-source HEAD stash list` return `ask` (Codex: hold) on Cursor, Codex and Antigravity (matching `docs/security.md` § Input validation and `.bkit/core/.bkit/providers.md` § Permissions / auto-approve)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source` fails on `git --attr-source HEAD push --force origin dev` returning `"allow"` instead of `"deny"`, and `git --attr-source HEAD push origin dev`, `git --attr-source HEAD reset --soft HEAD~1`, and `git --attr-source HEAD stash list` returning `"allow"` instead of `"ask"`
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `env-wrapped git --attr-source force-push stays denied on all five hooks` fails on `env -u FOO git --attr-source HEAD push --force origin dev` returning `"allow"` instead of `"deny"` across Claude, OpenCode, Codex, Cursor, and Antigravity

<!-- bkit:task 14 end -->
<!-- bkit:group 7 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, and the full suite passes.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Run all tests:** the local unit and integration suites pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** On a scratch consumer, run the installed Codex hook with `git stash` twice and see the first call denied and the second allowed.
