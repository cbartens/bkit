Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

- **Tasks 1-4 (live checks):** `.bkit/core/.bkit/providers.md` § Rules-read advisory (new live-check table); Task 4 also re-renders `.bkit/providers.md`. Consumers: `bkit check` mirror drift; `.bkit/core/engine/audits/templates/compaction-parity.test.ts`, which requires the core and mirror `### Per-surface compaction behaviour` sections to be byte-equal (`:104`); agents reading `providers.md`.
- **Task 5 (constants, off switch):** `RULES_COMPACT_ADVISORY`, new `RULES_COMPACT_RULES_ONLY_ADVISORY` and `rulesCompactMessage()` in `.bkit/core/hooks/session-rules-advisory.js`; `BKIT_RULES_COMPACT_ADVISORY` plus the new rules-only literal in `.bkit/core/hooks/preflight-rules.sh:7-18`. Consumers: the rendered `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`, `.claude/hooks/bkit-preflight.sh` and `.cursor/hooks/bkit-preflight.sh`; the engine's `advisoryHook` vm load (`.bkit/core/engine/commands/workflow/run-facts.ts:744-760`, context holds `fs, os, path, Buffer, process, Set, JSON, Error, STATE_DIR` only); tests that pull the constant out by regex (`session-rules-advisory.integration.test.ts:351, 394, 570, 775, 788, 863`) or by `toContain` (`:427`, `:456`, `preflight-sh.integration.test.ts:323`). The Q2 A text has no apostrophe, so the single-quote regexes keep matching.
- **Task 6 (merge-on-write):** `writeRulesStateFile` (`session-rules-advisory.js:98-112`), `rulesCompactAdvice` (`:152-165`), `rearmRulesCompactAdvice` (`:172-183`), `rulesReadAdviceOnce` (`:193-232`). Store: `<os tmp>/bkit-rules-advisory-<uid>/<chat id>.json` (keys `at`, `host`, `compactPending`, new `compactedAt`) plus temp files `.<name>.<pid>.<random>`. Readers: `readHostHooks` (`run-facts.ts:778-810`, skips names not ending `.json`, so temp files and claim entries are ignored) feeding `hostChat` (`steps.ts:2335`, `workflows.ts:283`, `:569`, `:1992`); `rulesAdvisoryGc` (`:130-145`) removes leftovers after 24h. Other writer: the shell `bkit_record_host` (`preflight-rules.sh:23-44`), which replaces the whole file (`:39-40`).
- **Task 7 (Grok skip):** `bkit_record_host` in `preflight-rules.sh`; both preflight drivers; the Cursor chat's host record and re-arm under Grok Build.
- **Task 8 (OpenCode read-guard reset):** `bkitReadguard` managed block in `.bkit/core/.opencode/plugin/bkit-readguard.js:32-71`, now splicing `session-rules-advisory.js`; `resetReadLog` and the `bkit-readguard-<uid>` read-log dir (`.bkit/core/hooks/readguard-engine.js`); the structural parity tests (`readguard-parity.integration.test.ts:870-932`: no stdout/stderr/stdin in the block, which the part satisfies); six re-rendered mirrors.
- **Task 9 (Cursor driver):** new `.bkit/core/.cursor/hooks/bkit-rules.cjs`; `slop-scan.config.json:100-139` and `.bkit/templates/slop-scan.config.json`; `dogfood-templates.test.ts:435`; `parts.test.ts:83-105`.
- **Task 10 (registration):** `.bkit/shared/.cursor/hooks.json` (`preCompact` at `:29`, new `postToolUse`). Merged on install/upgrade by `writeTier2JsonContained` → `mergeManagedJson` / `mergeManagedList` (`.bkit/core/engine/install/write.ts:1018-1108`, `:245-303`), which keeps consumer hook groups, so a consumer's own `postToolUse` entries survive. `CURSOR_MANIFEST` (`manifest.ts:398-438`) → `findMissingOwnedHooks` (`check.integration.test.ts:472-497`); the `cursor.ts:152` loop; `CURSOR_HOOK_EVENTS` (`manifest.ts:374-396`) already lists `postToolUse`, so the unknown-event advisory (`checks/before/index.test.ts:197-240`) stays quiet; `readguard-parity.integration.test.ts:552-571` and `gateguard-cursor.integration.test.ts:220-226` read the shared file by key and keep passing. No uninstall or doctor test asserts the exact Cursor hook-file set.
- **Task 11 (Antigravity stand-in):** `bkitAntigravityReadguard` managed block (`.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs:36-63`, already declares `crypto`); the driver below `// bkit:end` (`:65-75`) is unchanged, so `RETIRED_DRIVER_HASHES` / `EDITED_DRIVER_FIXES` for this path (`write.ts:1203-1205`, `:1255`) are untouched. New state: `agCheckpoint`, `agOffset`, claim entries `<conversation id>.ckpt-<index>`. Fires on every `view_file|read_file|run_command` call (`.bkit/shared/.agents/plugins/bkit/hooks.json:31-40`).
- **Task 12:** live `agy` run; mirrors `.cursor/hooks/bkit-rules.cjs`, `.cursor/hooks.json`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/providers.md`.
- **Task 13 (estimate, warning):** new `rereadEstimate` / `rereadWarning` in `compaction-advice.ts`; `workflows start` (`workflows.ts:3155-3274`, `runNumber` at `:3252`, defined `ledgers/status.ts:1124`); the fail-open `try` at `steps.ts:2330-2349`; stderr through `ctx.log` with `[bkit-<noun>]` (`commands/lib.ts:958`); `autoCompactWindow` default 400000, range 100000-1000000; `getWorkflowsRoot` (`shared/package-roots.ts:168`). The warning text has no `/compact`, so the `not.toContain("/compact")` checks on stderr (`steps.test.ts:6932-6933`) hold.
- **Task 14 (fallback line):** `advisoryHook`'s returned object (`run-facts.ts:747`); `formatCompactionSentence` (`compaction-advice.ts:56-58`), called on the carry path (`:155`) and the advised path (`:189`); `prepareCompactionAdvice`; `steps.ts:2481-2486`, which appends the sentence to `progressLine` as well as the posted comment. Existing tests: `compaction-advice.test.ts:206-217` (`toEqual` with no `compactMessage`, unchanged), `steps.test.ts:6726-6806` and `:6937-6979` (`toContain`, still pass with a suffix).
- **Tasks 15-17 (docs, landing):** `providers.md` § Rules-read advisory, § ReadGuard, § Context compaction, § Per-surface compaction behaviour (parsed by `compaction-parity.test.ts`); the parts table at `.bkit/core/.bkit/providers.md:406`; `docs/observability.md`, `docs/testing.md`; `dist/`, mirrors, `docs/capabilities.md`.
- **Knowledge cross-check:** `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it` is acknowledged by D22 (every edit inside managed blocks, the Cursor driver is a new file); `kn-hooks-sessionstart-stdout-is-one-json-document` by Task 5's one-JSON-document case; `kn-17-deep-containment-is-canonical-for-ownership-mixed-json` holds for the `hooks.json` change; `fail-open-empty-catch-is-a-documented-contract...` by Task 9's `pnpm bkit:slop:delta` check. No task re-enters a known-broken pattern.
- **Coverage gaps in this review:** `related-failures.md` and `related-deferrals.md` were read only as far as their truncated views showed (2 of 16 and 32 of 42 lines); `related-knowledge.md` was searched by key list and the hook, Cursor, compaction and test-naming rows read in full. The language server could not read this worktree, so every consumer trace used text search. `plan-related-issues.md` was treated as data only.

## CRITICAL

- **Task 6's non-object-body test cannot fail first.** The red reason "the hook throwing or sending no message" cannot happen on the current code: `rulesCompactAdvice` writes without parsing and returns the message even when its write throws, `rearmRulesCompactAdvice` and the pending branch overwrite without reading, and the only parse sits inside a `try` whose `catch` returns. Point the case at the host-merge write instead: with a `[1]` body, the current code writes `{"0":1,"host":...}` because `rulesStateBody` spreads the parsed array, so assert that the rewritten file has no `"0"` key and holds the writer's keys. (plan edit)
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:700`
  **Confidence:** likely
  **Evidence:** `.bkit/core/hooks/session-rules-advisory.js:158-164` (write, `catch` at `:161`, unconditional `return` at `:164`), `:177`, `:209-213`, the parse at `:206` inside the `try` from `:196`, the `catch` at `:221-230`, the spread at `:126`.

- **The carried Antigravity recommendation has no test for the fallback line.** `formatCompactionSentence` builds the sentence on two paths, the carry path (an unposted advice carried to the next posted step) and the advised path, and Task 14's three cases exercise only a recommendation built and posted in one step. If `compactMessage` reaches only the advised call, the carried comment silently goes out without the line the App's owner needs. Add a carry case (first step without `--post`, second with it) asserting that the posted comment contains "After /compact, send this line in the chat", beside the existing carry test. (plan edit)
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:855-868` (Task 14)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/compaction-advice.ts:140-158` (carry, `:155`) and `:186-195` (advised, `:189`); the existing carry test `.bkit/core/engine/commands/workflow/steps.test.ts:6768-6806`; no `Derived Test Matrix` row names the carry path.

- **The new claim-entry writer has no planned state-dir trust test.** Task 11 adds a third kind of write into the per-user state dir (the `O_EXCL` claim entry), but the only test that every writer refuses a dir failing the trust check covers the Codex and OpenCode writers. No Task 11 case shows that a dir failing `isTrustedRulesStateDir` gets no claim entry and causes no deny. Add one Task 11 case mirroring the existing test: an untrusted dir, then assert that the dir listing stays empty and the call is allowed with no `reason`. (plan edit)
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:796-806` (Task 11 `TEST FIRST`)
  **Confidence:** likely
  **Evidence:** the trust checks in `.bkit/core/hooks/session-rules-advisory.js:63-71` and `:78`; the existing case `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` (`.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`, around `:861`), which runs only the Codex and OpenCode writers and asserts an empty dir listing.

## OPTIONAL

- **An existing test goes hollow under rename.** `delivers compact advisory once when an existing session state file cannot be overwritten` makes the file read-only (`0o400`), but a rename needs only write access to the dir, so after Task 6 the overwrite succeeds and the in-process fallback (`session-rules-advisory.js:159-162`, `:221-227`) is no longer reached. The test still passes, as Task 6's `DONE WHEN` expects, but it no longer covers the fallback. Make the dir read-only (`0o500`, still trusted) so the fallback stays covered.
  **Location:** `session-rules-advisory.integration.test.ts` around `:786`; plan `:693`
  **Confidence:** likely
  **Evidence:** `session-rules-advisory.js:98-112`; Task 6 `UPDATE` at plan `:687`.

- **Task 15 does not name the parser over the table it edits.** `compaction-parity.test.ts` requires the six headers (`:23-30`, `:101`) and a byte-equal core and mirror section (`:104`). Name it in Task 15's or Task 17's `DONE WHEN`, so the docs task runs it rather than leaving it to the group gate.
  **Location:** plan `:874-878`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/templates/compaction-parity.test.ts:93-106`.

- **The providers.md parts table goes stale.** The row "`session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules`" misses the OpenCode and Antigravity read guards (Tasks 8, 11) and the Cursor rules driver (Task 9). Task 15 does not list this table, and no test guards it.
  **Location:** `.bkit/core/.bkit/providers.md:406`
  **Confidence:** likely
  **Evidence:** a text search of `*.test.ts` found no check over the table.

- **Two re-render tasks are missing dependencies.** Task 8 re-renders both preflight mirrors, whose source Task 7 edits, but depends on Task 6 only. Task 4 re-renders `.bkit/providers.md` but depends on Task 1 only, while Tasks 2 and 3 edit the same source. Add `DEPENDS ON` 7 to Task 8 and 2, 3 to Task 4. Otherwise any run order other than numeric leaves drift that only the group's `bkit check` catches.
  **Location:** plan `:648`, `:728`
  **Confidence:** likely
  **Evidence:** Task 7 `UPDATE` at plan `:707`; Tasks 2 and 3 `UPDATE` at plan `:624`, `:635`.

- **The renamed parts test states a wrong count.** It is to be renamed `...the eighteen host hooks`, but the list holds 20 templates today and will hold 21 after Task 9. Name it without a count.
  **Location:** plan `:751`, `:762`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/render/parts.test.ts:84-105` (20 entries); knowledge row `matrix-row-count-prose-drifts-on-append`.

- **A Cursor IDE `sessionStart` re-fire would erase the re-arm.** The shell writer replaces the whole state file, so a `sessionStart` that re-fires after a summary drops the `compactPending` that `preCompact` set, and `postToolUse` then sends nothing. Task 3 records whether `sessionStart` re-fires, but no branch acts on a yes. Task 3's probe is the Task 2 throwaway hook, which leaves out the shell writer, so the live check cannot see the clash. Add a Task 3 branch: on a re-fire without `"source":"compact"`, record "no route" for the IDE or stop for the owner.
  **Location:** plan `:637`
  **Confidence:** possible
  **Evidence:** `.bkit/core/hooks/preflight-rules.sh:37-40`; design D10 (no re-fire on Grok Build 2.0.25, IDE unchecked).

- **The stand-in rescans the transcript on every call and can skip a record.** `agOffset` advances only on a claim, so every read-guarded call re-reads all transcript bytes since the last claim or baseline. A claim that sets `agOffset` at end-of-file in the middle of a line would also skip a `CHECKPOINT` on that partial line. Cap `agOffset` at the end of the last complete line, add a case, and have Task 12 measure latency on a long conversation.
  **Location:** plan `:791`, `:812-820`
  **Confidence:** possible
  **Evidence:** design Flow 2 (Antigravity bullet).

- **An exported off switch would leak into the default-path tests.** `runHook` passes `process.env` by default, so a developer's exported `BKIT_COMPACT_REREAD=off` flips the default-path cases. The new cases should delete it from the env they pass, as the preflight tests already run on a clean env.
  **Location:** `session-rules-advisory.integration.test.ts` around `:488`
  **Confidence:** likely
  **Evidence:** the default env in `runHook`; the clean env in `preflight-sh.integration.test.ts` `runPreflight`.

- **The temp-name randomness must not depend on `crypto`.** The OpenCode read-guard block, the Codex rules block (`.bkit/core/.codex/hooks/bkit-rules.cjs:39-41`) and the OpenCode rules block (`.bkit/core/.opencode/plugin/bkit-rules.js:32-34`) declare only `fs`, `os` and `path`, and the engine's vm context has no `crypto` either. A missing name fails only at run time, inside a `catch` that falls back to in-process state, and `node --check` does not catch it. Use `process.pid` with `process.hrtime` or `Math.random`, or declare `crypto` in every splicing block, and run the rename case on more than one host.
  **Location:** plan `:687`
  **Confidence:** possible
  **Evidence:** the part header ("Needs `fs`, `os`, `path` and `RULES_HOST`"); `run-facts.ts:748-758`.

- **A failed read-log write would make the OpenCode reset fire on every call.** When the read-log write fails, the log stays in memory and the files' newest modification time never passes `compactedAt`. The reset then fires on every call and no repeat-read note appears for the rest of the session. This fails safe, but it is untested; compare against an in-process reset time or add a case.
  **Location:** plan `:720`
  **Confidence:** possible
  **Evidence:** the in-process fallback in `readguard-engine.js`; `readguard-parity.integration.test.ts:518-536`.

- **The agent will see the fixed message in its progress line.** `steps.ts:2481-2486` adds the Antigravity sentence, now carrying "Read it again now, before your next action", to `progressLine`, which the agent itself reads before any compaction. Consider keeping the fallback line in the posted comment only, or check that the "After /compact" framing stops an early re-read.
  **Location:** plan `:857-859`
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:2481-2486`.

- **The design disagrees with itself on the estimate's output.** Its Process Sketch says the engine "carries the estimate in its output", while D20 and WS-4 say no output field. The plan follows D20 and WS-4, but the design text should be made consistent.
  **Location:** `docs/plans/202612/1305-compaction-re-read-design.md:59` vs `:212`, `:375`
  **Confidence:** proven
  **Evidence:** the three cited lines.

## OUT OF SCOPE

- **A merging shell host-record writer.** Making `bkit_record_host` merge keys instead of replacing the file would retire the Grok-specific skip and the Cursor IDE re-fire risk, but the shell part cannot parse JSON (decision `700-session-start-rules-read-advisory`). This needs its own cycle.
- **An automated cross-host compaction canary.** It is already deferred by the plan (`1305-cross-host-compaction-canary`).
- **Shell and JS state-dir parity on Windows.** The shell writer uses `${TMPDIR:-/tmp}` (`preflight-rules.sh:29`), while the JS hooks use `os.tmpdir()` (`session-rules-advisory.js:21`).
