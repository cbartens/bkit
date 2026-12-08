# Brief: group 3 — Migration, ledger, docs and final build

Plan: Shell Guard Asks On Every Git Reset, Git Stash And Plain Git Push Implementation Plan

## Why and what

### Context & Goals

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

### Narrative

An agent that runs `git reset`, `git stash` or a plain `git push` on any host is stopped for the human's approval (on Codex, stopped once), while `bkit branches push` runs untouched and a force push stays denied.

### Success Criteria

- Each of the five hosts asks (Codex: holds once) on every `git reset`, `git stash` and non-denied `git push`.
- Every command form the workflows use for `bkit branches push` stays allowed on all five hosts.
- The force-push deny is unchanged on all five hosts.
- The guard's message names `.agents/rules.md` § Git, CI & Merges.
- The pre-push hook never tells an agent to run a raw `git push`; an unedited old Codex driver is replaced and an edited one is warned about.

## Where it fits

- Group 1: Pre-push hints stop telling agents to push raw — done
  - TASK 1: Change the raw `git push` hints in the pre-push template and this repository's adopted copy — done
- Group 2: One ask tier, the message and Codex hold-once — done
  - TASK 2: Ask on every reset, stash and non-denied push on all five hosts, with the force deny unchanged — done
  - TASK 3: Make the guard's message name `.agents/rules.md` § Git, CI & Merges — done
  - TASK 4: Deliver the ask tier on Codex as hold-once — done
  - TASK 5: Regenerate the instruction index and re-render the host mirrors — done
- Group 3: Migration, ledger, docs and final build — this group
  - TASK 6: Migrate old installs: replace an unedited Codex driver, warn on an edited one, retire the lease allow row — open
  - TASK 7: Correct the decision row and bring the docs in line — open
  - TASK 8: Final build, mirror re-render and ceiling check — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Migrate old installs: replace an unedited Codex driver, warn on an edited one, retire the lease allow row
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

- [ ] **TASK 7:** Correct the decision row and bring the docs in line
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

- [ ] **TASK 8:** Final build, mirror re-render and ceiling check
  - **DEPENDS ON:** 5, 6, 7
  - **UPDATE:** `dist/`: rebuilt by `pnpm build` so `write.ts` lands with its output
  - **UPDATE:** `.bkit/providers.md`: re-rendered from `.bkit/core/.bkit/providers.md` by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DONE WHEN:** `pnpm bkit:check:dist`, `bkit check` and `pnpm bkit:text:ceiling check` pass (prompts 83,837, workflows 57,977, never `raise`)
  - **TEST FIRST:** n/a — build output and re-rendered mirrors, a regenerated baseline

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 4 (group 2, done): Deliver the ask tier on Codex as hold-once — `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/hooks/antigravity-hook.js`, `.bkit/core/hooks/gateguard-engine.js`, `.bkit/core/engine/install/modules/index.integration.test.ts`
- TASK 5 (group 2, done): Regenerate the instruction index and re-render the host mirrors — `.bkit/instructions.md`, `.codex/hooks/bkit-guardrails.cjs`, `dist/`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Retired driver and retired settings entry | `.bkit/core/engine/install/write.ts` | `grep -n 'RETIRED_DRIVER_HASHES\|EDITED_DRIVER_FIXES\|RETIRED_SETTINGS_ENTRIES' .bkit/core/engine/install/write.ts`; `docs/migrations.md` rows 21, 22 and 47 | `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts` — built by #985 and the Claude driver migration | EXTEND | One hash, one edited-driver fix and one retired entry added to the existing registers. |
| Fixture of the old Codex driver | `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt` | `ls tests/fixtures`; `git ls-files tests/fixtures`; `git show 7f6cdbdad:.codex/hooks/bkit-guardrails.cjs` | `tests/fixtures/claude-6.1.1/bkit-guardrails.cjs.txt` — the Claude driver's old shape, not Codex's | NEW | (a) No fixture holds the 6.2.0 Codex file; the migration test needs the exact old text. |

### Architecture entries

#### [new] `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt`

- **Reuse Check:** `Reuse Inventory` row "Fixture of the old Codex driver", reason (a).
- The rendered 6.2.0 Codex hook file, used by the migration test.

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** the file exists.
- Codex driver hash and fix, Claude lease allow row on the retired list.

## Deviations

Run instructions from the orchestrator brief (tmp/v63/briefs/1019.md, issue-specific lines, verbatim):

Issue-specific lines:

- Cut the worktree from local `dev`. Local `dev` is ahead of `origin/dev` by two commits (`724848c61`, `d38f0e06f`). Do not fetch or push.
- The issue's two open questions are answered. The owner's answers are the issue comment of 2026-11-17 and the decision row `1019-shell-guard-asks-on-every-reset-stash-and-plain-push` in `docs/decisions.jsonl`; they win over the issue body where the two differ:
  - The shell guard moves, not the rule: it asks on every `git reset` and every `git stash`.
  - A plain `git push` outside a workflow asks on every host. On Codex an ask blocks the command once.
  - The migration is approved: an unedited old hook driver file is replaced, an edited one is kept and warned about, and the retired permissions go on the retired list that the build of issue 985 added. It needs a test on the old shape and a row in `docs/migrations.md`.
  - The decision row `claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row` gets a correcting row with the same key, appended with `bkit ledgers append`.
- Every line number in the issue is stale. Find each place by name (`bkit-guardrails.cjs`, `guardrails-tiers.js`, `gateguard-engine.js`, the hint in the pre-push template that tells an agent to run a raw push).
- One home: new cases go into the existing ask tier that every host's driver reads. Add no second list of commands, no per-host copy of the cases and no new sentence in a workflow or prompt. The rule text in `.agents/rules.md` does not change.
- Host parity is a hard rule (`.agents/rules.md` § Repo Authoring, `Provider parity`): Claude Code, Cursor, OpenCode, Codex and Antigravity each get the nearest equivalent. A host is left out only with a sourced "no equivalent", written where the other host notes live.
- Order inside the change: the hook hints that tell an agent to run a raw `git push` are changed before the `push` case is added (the template under `.bkit/templates/.husky/` and this repository's own adopted copy under `.husky/`, kept byte-identical where they are today). This is the one build that may edit `.husky/*`.
- Workflow pushes go through `bkit branches push` and must not start asking. Prove that with a test for each form the engine uses.
- The force-push deny, which already works on all five hosts, is not touched. No test weakens it.
- The guard's message names `.agents/rules.md` § Git, CI & Merges, and no list that does not exist.
- Tests feed command strings to the hook code in each host's delivery form. No test and no step of yours runs a real `git reset`, `git stash` or `git push` in the main checkout or in your worktree's real branch; use temporary repositories.
- While you build, the shell guard that checks your own commands is the main checkout's installed one, not your worktree's. Do not test your change by running commands "for real" in this session.
- Release notes: the owner wants the change in daily habit named in the 6.3.0 release notes. If the repository has a file where notes for the next release are collected, add the entry there; if it has none, put the exact entry text in your final message.
- Word counts: no workflow or prompt text changes, so `pnpm bkit:text:ceiling check` must still pass at prompts 83,837 and workflows 57,977. Never `raise`.
- Files you must not change: `.bkit/core/engine/commands/workflow/steps.ts`, `tests.ts`, `tasks.ts`, `summary.ts`, `workflows.ts`, `branches.ts`, `prs.ts`, `.bkit/core/engine/commands/land.ts` and their tests (the builds of issues 1051 and 1042 and a helper work on them now); every file under `.bkit/core/workflows/` and `.bkit/core/prompts/`; `.bkit/instructions.md`; `.github/workflows/*`. If the fix cannot be done without one of these, stop and message the orchestrator with what you found.
- Out of scope: issue 1006, "Shell guard: the hook code is the only source of the deny, ask and secret rules" (https://github.com/cbartens/bkit/issues/1006). Do not move or merge the deny, ask and secret lists; only add the cases this issue names.
- Removes: say in your final message what this change removes (expected: the note-only delivery of an ask on Codex, the message about a "PROHIBITED list", and the narrower `reset --hard` and `stash drop` / `stash clear` cases).
- Review leftovers: a low-priority leftover that a review finds and you do not fix is reported to the orchestrator, who files it under milestone v6.4 (owner's rule of 2026-11-19).
- Test slots: you hold one of three. A gate that is red only on timeouts, on the `pnpm pack` test in `release-workflow.integration.test.ts` or on "corepack could not fetch pnpm" in `test-file-script.integration.test.ts` is machine load, not your change: change no file, do not let a fix agent re-run the whole gate, answer the pause with Stop (held handover), release the lock, resume so only the gate runs again, and tell the orchestrator.
- If the host's permission check refuses one of the workflow's own commands, do not retry it and do not try another form of it: stop and tell the orchestrator what was refused. GitHub writes need `unset BKIT_GH_TOKEN` first.
- After each code group's verify passes, send the orchestrator one line: `Build 1019: group <n> done, <commit>`.


Orchestrator answer of 2026-11-20 (newer than the brief lines above; verbatim):

Build 1019 answer from the orchestrator: YES, TASK 5 may regenerate `.bkit/instructions.md`; go on to Step 5. The ban on that file was my own line in the brief (to keep clear of another change), so I lift it for the generated copies only. This is a teammate's answer, not the owner's approval of anything else.

Conditions for the regeneration:
- Run the no-flag check first: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`. It writes nothing. Run `pnpm instructions:sync` only when the report shows exactly the copies you named (`guardrails-ask`, `ask-destructive-git`, the OpenCode rows, the carrier line) and nothing else.
- The sync must change no file under `.bkit/core/workflows/` or `.bkit/core/prompts/`, and no hand-written line of `.bkit/instructions.md` (§ Clauses, the carry lines of rules, the `- drift:` cites). If it would, stop and tell me what it lists.
- Afterwards `pnpm -s bkit:text:ceiling check` must still print prompts 83837, workflows 57977. Run `instructions-sources.test.ts`, `instructions-coverage.test.ts` and `tools/instructions.test.ts` by file name.
- Another reviewed change waiting to land edits four hand-written lines near the top half of the same file (two rule carry lines and two cites). Keep your diff of that file to the generated blocks so the two merge cleanly.

Your plan decisions:
1. `git push --force-with-lease` also asks, and its allow row is retired: ACCEPTED as my assumption (I will tell the owner; his answer named a plain push, the rule says ALWAYS ask before a push, and no decision row says a lease push must run unasked). One hard condition: the force-push deny must not get weaker on any host. On OpenCode the table is last-match-wins. If the lease row is dropped and a `git push*` ask row is appended after the `git push --force*` deny row, a plain `git push --force` now ends on "ask" instead of "deny". The order has to give: `git push` -> ask, `git push --force` / `-f` / `--force origin dev` -> deny, `git push --force-with-lease` -> ask. Prove all three with a test on the rendered OpenCode config, and again on an old-shape consumer file that still holds `"git push --force-with-lease*": "allow"` (the merge keeps the template's key order, `write.ts` near line 170; show what happens to the consumer's old "allow" value). Do the same three-case test for Claude (deny row vs the new ask rows) and for the parsed-command hosts. The existing tests that expect "allow" for a lease push change to "ask"; no test of the force deny is deleted or loosened.
2. `git stash list` / `git stash show` ask too: ACCEPTED. The owner's words are "every `git stash`"; a simple rule beats a subcommand parser. Name it in the release-notes entry, because it is the part people will notice.
3. Codex hold-once through a `hold` verdict that reuses `adviseOnceDelivery`: ACCEPTED, it is the owner's answer. Test that the identical retry passes and a different command is held again. The Codex secret tier stays as it is.
4. Cursor and Antigravity with no per-host code: fine, but each still gets a test that feeds the three commands in that host's delivery form.

If the tier decision row `guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables` no longer describes what ships (it says the ask tier is parsed on the script hosts only, and what Codex does with an ask), append a correcting row with the same key through `bkit ledgers append`, as for the other row in the brief.

Everything else in the brief stands: no real `git reset`, `git stash` or `git push` in the main checkout or your branch, temp repositories only; on a permission refusal stop and tell me.
