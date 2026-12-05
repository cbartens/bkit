Verdict: FAIL
Failures: 8
Fixable: true
Tasks: 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-6-1.md` (group diff) and the plan's Group 6 task blocks. `build-plan-current.md`: PASS, 0 affected tasks. Test-first audit `build-tests-green-6-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections. No earlier `build-plan-verify-6-*` or `build-plan-gaps-remediate-6-*` file exists.
- Decision records `build-decision-1-1.md` to `build-decision-1-5.md` (`bkit decisions answers`): every answered item is a `Verify` "Try again"; none accepts a Group 6 gap.
- TASK 18 satisfied: `host-permissions.ts` exports both detectors, every finding is `advisory`, `runPostInstallCheck` pushes both into `phase3`, `vitest.setup.ts` and `docs/testing.md` carry the five `BKIT_*_USER_CONFIG` overrides, `dist/checks/after/host-permissions.js` is built. Ran this step: `host-permissions.test.ts` + `checks/after/index.test.ts` 2 files, 61 tests passed.
- TASK 18 deviation for the owner: TASK 21 edited `host-permissions.ts` (Antigravity path to `~/.gemini/config/config.json`, key `userSettings.permissionPreset`) although TASK 21 says it changes no code and surfaces differing locations instead. The change is correct against the live machine and its tests pass, so it is not logged as a gap. Still open, recorded in providers.md and owed to the owner as a follow-up: the OpenCode user file on the checked machine is `~/.config/opencode/opencode.jsonc`, while `detectUserHostSettings` reads only `~/.config/opencode/opencode.json` with `JSON.parse` (a `.jsonc` file with comments would not parse).
- TASK 19 checks ran this step: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing; `pnpm bkit:text:ceiling check` printed `[bkit:text:ceiling] ok — prompts 79590, workflows 56689`; `instructions.test.ts` + `instructions-sources.test.ts` 2 files, 142 tests passed. The plan's literal totals (79598 / 56692) are stale: `scripts/gate/bkit-text-ceiling.json` now holds 79590 / 56689 from dev merges (last change `c57eabda0`), and the group diff does not touch it, so the exact-match part is met against the current ceiling. TASK 19 stays off `Tasks` only for the unchanged sections in its UPDATE field.
- TASK 20: the DONE WHEN grep `grep -n -i "ask tier"` over `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md` is empty (search proven live: `hard-deny tier` hits 4 and 1); the three `utility-new-release` copies carry the same production-tier sentence; `docs/security.md` row updated. Stale ask wording remains elsewhere in providers.md (gap logged).
- TASK 21: the four external blocks are host or credential limits, not code gaps, so they are `Fixable: false` and set `FAIL`; the owner has to supply desktop access, Cursor login, Antigravity quota and Codex hook trust. The OpenCode result is not proven to be a plugin defect: the most likely cause is the probe launch (process directory != `$PWD`). The plugin's reliance on `process.cwd()` instead of OpenCode's project directory is a latent weakness worth a separate proposal; it is not recorded in `docs/failures.jsonl` because it is unconfirmed and this step edits no docs. Stray branches `probe-opencode` and `probe-opencode-two` from the early OpenCode probe remain (not touched here).
- TASK 22: not run here on purpose: `pnpm bkit:check:dist` (a gate script) and `pnpm bkit:graph:refresh` (needs staging, which this step may not do); the fixture dogfood run was not run because this step does not install. `.bkit/providers.md` differs from its source only by the rendered managed marker.
- Error logging: the new detectors only read files and return advisories; `readText` / `parseObject` return null on an unreadable or malformed file, which matches the advisory-only contract. No `Documentation Updates` row for Group 6 is missing except the TASK 20 and TASK 21 providers.md parts logged above.

## Identified Gaps Log

Gap count: 8 (4 external host or credential blocks on TASK 21, 4 code or doc gaps).
TASK 21: Claude Code desktop `auto` mode is not proven: only headless `--permission-mode auto` / `acceptEdits` runs were made, and `.bkit/core/.bkit/providers.md` § Guardrails live checks says so; a desktop `auto` session needs the owner at the desktop app — external block — Fixable: false
TASK 21: Antigravity in Turbo mode did not get the refusal or run the retry: `agy` 1.5.19 returned `RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 93h55m17s.`; production-ask handling not proven — host quota block — Fixable: false
TASK 21: Cursor refusal, retry and production ask not proven: `cursor-agent` returned `Authentication required. Please run 'agent login' first, or set CURSOR_API_KEY environment variable.` — credential block — Fixable: false
TASK 21: Codex 0.166.0 refusal, retry and production ask not proven: the scratch `.codex/` layer is untrusted, so the hook never fired and the command ran on the first call; closing it needs the owner to grant persisted hook trust (a user-level Codex setting) or to approve the host's hook-trust bypass flag — host trust block — Fixable: false
TASK 21: OpenCode 2.1.4 ran the probe's main-checkout `git switch -c` on the first call with no refusal. Code reading points at the probe launch, not a proven plugin defect: `bkitGuardrails` in `.bkit/core/.opencode/plugin/bkit-guardrails.js:120-122` takes its checkout from `input.workdir`, else `process.cwd()` (`hookContext` in `.bkit/core/hooks/guardrails-cmd.js:213-219`), never from OpenCode's own project directory, and the providers.md row records that OpenCode takes its working directory from `$PWD`, not the process directory. A probe started from the bkit feature worktree with `PWD` pointing at the scratch repo makes `guardContext` (`.bkit/core/hooks/guardrails-context.js:122-151`) read `location: feature`, where the `git-switch` row (`onlyIn: "main"`, `.bkit/core/hooks/guardrails-tiers.js:169-177`) does not apply, so the command is allowed by design; the earlier probe that switched the real worktree's branch fits the same cause. Re-run the probe with the process directory set to the scratch consumer, and record the result — Fixable: true
TASK 19: § Pushes, § Other parallel agents and § Production merge in `.bkit/core/.agents/rules.md` (lines 104, 112 and the Other parallel agents bullet) are unchanged, while the task's UPDATE field says all six named sections describe the tiers; only § Destructive git, § Pre-push and § Force push were rewritten. Reword the three remaining sections word-neutrally (or record the owner's acceptance that they are already consistent) — Fixable: true
TASK 20: `.bkit/core/.bkit/providers.md` still describes asks outside the production tier in sections the task names: lines 361-363 (`deny`, `ask` and `secret` command tables; the Claude hook prints `permissionDecision: "ask"`; OpenCode holds once on `ask` and `secret`), line 541 (Claude shell secret read emits `permissionDecision: "ask"`, Antigravity's own `ask`, Cursor `beforeShellExecution` ask on `.env`), line 543 (Cursor `curl`/`wget` ask; OpenCode `webfetch` `"*": ask` and shell `curl *`/`wget *` ask), line 544 (hook script for `deny`, `ask`, `secret`) and line 565 (OpenCode `webfetch` `"*": "ask"`, shell fetches ask), while `.opencode/opencode.json` holds no `"ask"` entry and the § Guardrails Secret files row (line 289) says shell secret reads are refused once. The DONE WHEN grep for `ask tier` is clean, but the § Hooks and § Permissions / auto-approve updates are incomplete — Fixable: true
TASK 22: DONE WHEN is not met: `pnpm bkit:graph:refresh` (needs the engine edits staged), `pnpm bkit:check:dist` and the scratch-copy check of `tests/fixtures/local-asks-6.2.0/` (`node dist/cli.js upgrade` then `node dist/cli.js check`) were not run, and the task depends on TASK 21, which is blocked. `pnpm build` succeeded and `bkit upgrade` re-rendered the mirrors per the code-step log; `guardrails-cursor.integration.test.ts` and `gateguard-dogfood.integration.test.ts` pass (verified this step, 167 tests) — Fixable: true
