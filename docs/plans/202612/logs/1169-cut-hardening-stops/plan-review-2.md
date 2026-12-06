Verdict: CONCERNS
Failures: 6
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

No design artifact exists (`docs/plans/202612/1169*` matches nothing and the input references none), so step 7 (design coverage) does not apply.

- **Task 1:** `.bkit/core/engine/commands/launch.ts`. It deletes `BLOCKED_DOTENV_KEYS` (:30-68), `BLOCKED_DOTENV_PREFIXES` (:70) and `isBlockedDotenvKey` (:72-78). It changes `loadBkitEnv` (:86-103) and `launchApp` (:173-215), which today calls `resolveBinaryPath(app, process.env)` at :174, before `loadBkitEnv` runs at :181. Consumers: the per-host launch verbs; `launch.test.ts` (`spawn` and `existsSync` mocked; the hardening describe is at :571); `cli.test.ts:581`, which sets `BKIT_ANTIGRAVITY_BIN` in the shell and stays valid. Docs: `.bkit/core/.bkit/providers.md:105`, `docs/security.md:152`, `CHANGELOG.md`. No schema and no endpoint.
- **Task 2:** `.bkit/core/engine/checks/tips/detect.ts`: `hasLocalKind` :23-27, `resolveRepoRegularFile` :33-44, `readJsonObject` :56-62, `readText` :65-70, `isSafePluginDirName` :532-534, `antigravityPluginMcpServers` :537-562 (call at :546). Also `catalogue.ts` `isUnsafeTipCodePoint` :148-158. Consumers: tips detection (`listMcpServers`, `codexUnapprovedMcpServers`) and the tip text printed in preflight; `detect.test.ts`, `catalogue.test.ts`.
- **Task 3:** `junit.ts`: `reportFailures` :116-148, `resolveSegments` :230-259, `resolvePreservingLeaf` :262, `checkoutRelPath` :267-274, `listContainedXmlFiles` :289-330, plus a new shared export `publishTargetProblem`. `tests.ts`: `checkoutRelativeForContainment` :385-415, `publishTargetProblem` :417-471 (refusals at :462 and :467), `assertPublishTargetSafe` :473-476, and `assertStatusTargetSafe` :478-489, which checks the `bkit tests run --file` status file. `tests-base.ts`: `checkoutRelativeForOutContainment` :910-940 and `assertSafeWriteTarget` :942-1009 (callers :1012, :1016, :1019, :1203, :1204); `--file` is read at :1077-1078 with no write-target check. Consumers: `bkit tests run`, `bkit tests base` and the `tests red` / `tests green` report readers. High-risk: a shared utility moves between modules.
- **Task 4:** `branches.ts`: `sentinelSafeParent` :2471-2484; `resolveSentinelPath` :2486-2545 (a lexical inside-the-repository check at :2519-2522, then the link and non-folder walk at :2523-2543); `clearSentinel` :2547-2554; `writeSentinel` :2556-2600 (callers :2648, :2654, :2716, :2878, :2936, :2952; resolution at :2849). Not touched: `rebaseVerb` :896-947, which resolves its own path at :899 and writes it at :933-936. Also touched: the prompt `.bkit/core/prompts/bkit-ship-conflict-resolve.md:120-137`; the indexes `.bkit/core/.bkit/prompts.md:375` and `.bkit/core/.bkit/workflows.md:857`; and the `branches sync` JSON output (new `sentinelError`), which bkit-ship, build, plan, design and debug read. Tests: `branches.test.ts` (:3558 and :4139 deleted; :4161-4196, :4198-4230 and :4232 kept) and `ship-invariants.test.ts`. Word-ceiling record: `scripts/gate/bkit-text-ceiling.json` (prompts total) and `agent-text-ceiling.test.ts:863-868`.
- **Task 5:** `tests.ts`: the approval code, `lockBaselines`, `requireOpenPlanTestsStep`, and `green` with its describe entry `changed` at :4472-4473. `steps.ts`: `verifyRowLoosened`, `realpathNative`, `canonicalPath`, `requireUnprovenOrLoosenedPlanTests`, `requireCanonicalPlanPath` (renamed `requirePlanFile`), the build-plan-verify branch of `steps done`, and `fieldExtras`. Stores: the `changedTests` field of `docs/plans/**/status.jsonl` and the `CHANGED_TESTS` decisions in `docs/decisions.jsonl`; their readers are the planned-test lock, `tests green` and `steps finish`. The only consumer of the `tests green` `changed` field is `.bkit/core/.bkit/workflows.md:1833`; a text search of `.bkit/core/prompts` found no reader. High-risk: run-ledger readers.
- **Task 6:** `.bkit/core/hooks/guardrails-cmd.js` (`envSplitValue`, `envSplitScript`, `VALUE_OPTIONS`, `shellCommands`, `stripCommandPrefix`) and `.bkit/core/hooks/shell-lex.js` (the ANSI-C decoder and `scanParamExpansion`). Consumers: the shell guard in every host render (Claude, Cursor, OpenCode, Codex, Antigravity). High-risk: guard middleware.
- **Task 7:** `guardrails-cmd.js`: `VALUE_OPTIONS` `shred` row :93, `tmpdirValue` :496, `commandPlaces` :625-742 (`gitEnv` at :653 and :740; doc comments at :625 and :642), `tempFolder`, `freshFolder`. `guardrails-tiers.js`: `tierHits` :536 and `gitTarget` :559. `guardrails-shell.js`: `REMOVERS` :91. Consumers: the same host renders; doc `docs/security.md:276`.
- **Task 8:** `status.ts`: the invocation `--file` link refusal at :729-735 goes; the containment check at :736-750 stays. `lib.ts`: `resolvesInside` :684-703 (callers `rebuildInvocation` :720 and `resolveInvocation` :798). `runs.ts`: `validRun` and the MCP capstone job check. The MCP facts file is written by the ship agent in Step 10 (`.bkit/core/workflows/bkit-ship.md:706`) and read by `runs.ts`. Also touched: the `.bkit/core/.bkit/workflows.md` bkit-ship rows, and dead tests in `index.integration.test.ts` and `guardrails-cursor.integration.test.ts`. Word-ceiling record: the workflows total.
- **Task 9:** `tests-base.ts`: `manifestMatchesReceipt` :285-322, `verifyBoundCapture` :342-496, `readPriorDiagOutputs` :511-561, `recordDiagOutputReceipt` :563-606 (`0o111` at :579), `verifyProvenanceOutput` :609-633 (`0o111` at :624), `isSafeRegularCheckoutFile` :635-645 (`0o111` at :640; caller for the status file at :752-755). Also `tests.ts` `helperSnapshot` :3193 and the debug CI finish in `steps.ts:1912-1960`. Store: the sealed gate capture under `<git-common>/bkit-outbox/` and the `sha256` its receipt records. Docs: `docs/data-schema.md:43,62`, `docs/observability.md:57`, `docs/testing.md:68`, `.bkit/core/.bkit/workflows.md:423`. Tests: `tests-base.integration.test.ts` (:1676, :2141, :2292, :3038, :3163) and `steps.test.ts`.
- **Task 10:** the rendered copies under `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/` and `.bkit/`, plus `dist/` and `CHANGELOG.md`. It has no behaviour of its own.

## CRITICAL

- **(plan edit) Task 1 DONE WHEN cannot pass.** `rg -n 'BLOCKED_DOTENV|isBlockedDotenvKey' .bkit/core docs CHANGELOG.md` finds 53 hits in 14 files under `docs` that no task changes and none may edit:
  - `docs/decisions.jsonl` (1 hit; an append-only ledger);
  - `docs/plans/202611/1120-add-bkit-antigravity-plan.md` (3 hits);
  - 11 files under `docs/plans/202611/logs/1120-add-bkit-antigravity/`;
  - this run's own `plan-input-1.md` (1 hit) and `plan-v1-draft.md` (7 hits).

  Fix: limit the search to `.bkit/core CHANGELOG.md docs/security.md`, or exclude `docs/plans/**` and `docs/*.jsonl`.
- **(plan edit) Task 4 contradicts the tests it keeps, and its write-failure case has no workable fixture.** In `resolveSentinelPath`, the inside-the-repository check is lexical only (`branches.ts:2519-2522`). Linked folders, leaf links and a file sitting where a folder should be are refused only by the walk at `branches.ts:2523-2543`, and Task 4 drops that walk ("drop the `.git` and link walk"). The consequences:
  - Kept test "sync rejects --sentinel resolving outside the repository root before deleting or writing" (`branches.test.ts:4161-4196`) expects exit 2 for `docs/plans/escape/keep.txt` (a linked folder pointing outside) and `docs/plans/leaf-link` (a link to a file outside). Both pass the lexical check after the cut, so the run no longer exits 2. On a conflict, the plain `writeFileSync` writes through `leaf-link` and empties the outside file the test expects to survive (`:4182-4183`).
  - Kept test "sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2" loses only its loop cases. It still expects usage exit 2 for `src.txt/.rebase-failed`, `src.txt/nested/.rebase-failed` and `docs/plans/file-link/.rebase-failed` (`branches.test.ts:4207-4210`), and only the walk's not-a-folder test at `branches.ts:2537` produces that.
  - The plan's Edge Case (plan line 115) says the same "a file sits where its folder should be" case keeps the refusal exit code and emits `sentinelError`. Both expectations cannot hold. If the not-a-folder refusal stays, the TEST FIRST "sync reports a failed --sentinel write as sentinelError and keeps its exit code" needs some other way to make the write fail.

  Fix:
  - State that the outside-the-repository refusal compares the resolved path: the real path of the nearest existing ancestor, with a leaf link followed.
  - Keep the not-a-folder-ancestor and not-a-file-leaf refusals at usage exit 2, as accident guards; drop only the refusal of in-repository linked folders and the `.git` segment check.
  - Name the write-failure fixture (for example a read-only parent folder, skipped when the test runs as root) in the TEST FIRST and in the Edge Case row.

  If the walk really goes, name both kept tests on Task 4's `UPDATE` line, with what changes in each.
- **(plan edit) Task 9 breaks two existing tests it does not name, and its executable-bit Edge Case has no Derived Test Matrix row.** Task 9 drops the `0o111` checks (`tests-base.ts:579`, `:624`, `:640`). After that, an output with the same bytes but the executable bit set reads as verified, so two existing assertions fail:
  - `tests-base.integration.test.ts:2217-2225`, in "rejects source edits and unsafe generated output claims" (line 2141): runs `chmodSync(logFull, 0o755)` and expects `verdict: "unknown", sourceStatus: "changed"`.
  - `tests-base.integration.test.ts:3103-3109`, in "keeps source verified after a prior checkout-relative diagnostic output is removed" (line 3038): runs `chmodSync(..., 0o755)` and expects `sourceStatus: "changed"`.

  Task 9's `UPDATE` line for that file names neither test, yet its DONE WHEN needs the whole file to pass. The Edge Case "A gate capture's files carry the executable bit → Read as recorded" (plan line 120) has no matrix row and no TEST FIRST.

  Fix: name both cases on Task 9's `UPDATE` line and flip them to the new behaviour. Add a matrix row and a TEST FIRST that set a capture file or prior output to 0o755 and assert it is read as recorded.
- **(plan edit) Task 3 changes `bkit tests run --file` with no test, and its `tests base --file` half checks a refusal that does not exist.** Task 3 routes `assertStatusTargetSafe` (`tests.ts:478-489`, which checks the `bkit tests run --file` status file) through the shared check. A status file under a linked folder goes from refused (`tests.ts:462`, `:467`) to accepted, and Success Criterion 3 (plan line 70) names `--file`. No matrix row and no TEST FIRST cover `tests run --file`: row 133 and the first TEST FIRST cover only `--log` and `--artifact`. Meanwhile, row 134 and the second TEST FIRST say `tests base` "accepts ... `--file` under a linked folder". But `tests base` never checks `--file` as a write target: it reads the file straight away at `tests-base.ts:1077-1078`. That half already passes today and cannot fail.

  Fix: move `--file` into the `tests run` row and test, which today fail with "refusing to traverse symlinked directory inside checkout". Drop `--file` from the `tests base` row.
- **(plan edit) Tasks 4 and 8 shrink agent-read text without updating the word-ceiling record, and the plan ignores the ACTIVE knowledge row on exactly this failure.**
  - Task 4 cuts the 14-line Step 11 block of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` (:120-137) to one line.
  - Task 8 removes four field names from `.bkit/core/workflows/bkit-ship.md:706`.

  How the check fails:
  - `scripts/gate/bkit-text-ceiling.mjs check` fails when a folder's word total is below its ceiling (`:354-356`).
  - The real-repo test `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:863-868` needs an exact match with `scripts/gate/bkit-text-ceiling.json` (prompts 79615, workflows 56709).
  - `scripts/gate/bkit-gate-changed.mjs:126` adds that test whenever a changed file is under those folders.
  - The knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` (`related-knowledge.md:3505-3522`) records this failure in build steps that leave edits unstaged: `lower` counts only staged files.

  No task's `UPDATE` or DONE WHEN names the record, `pnpm bkit:text:ceiling lower` or `agent-text-ceiling.test.ts`.

  Fix: add `scripts/gate/bkit-text-ceiling.json` to the task that lands the last prompt or workflow edit (or to Task 10), lowered against staged text, and put `agent-text-ceiling.test.ts` in that task's DONE WHEN. Say how `lower` runs, given that build steps leave edits unstaged.
- **(plan edit) Task 8 accepts a linked status file with no test.** Task 8 drops the "is a symbolic link" refusal in `status.ts:729-735` and switches `resolvesInside` (`lib.ts:684-703`; callers `:720` and `:798`) from `realpathSync` to `path.resolve`. After that, a `status.jsonl` that is a link inside the checkout gets an invocation, and `resolveInvocation` accepts it. The only Task 8 matrix row on this surface (plan line 149) is a kept check that already passes today. No row and no TEST FIRST assert the new acceptance, and `status.test.ts` only loses its refusal test.

  Fix: add a matrix row and a TEST FIRST, for example `status.test.ts` "issues an invocation for a status file that is a link inside the checkout, and the invocation resolves". Today it fails with "is a symbolic link; issue the invocation for the status file itself".

## OPTIONAL

- **High-risk surfaces with adequate coverage (flagged):**
  - The shell-guard hooks shared by every host render (Tasks 6 and 7): matrix rows 137, 138, 146 and 147.
  - `publishTargetProblem` becoming a shared export of `junit.ts` (Task 3).
  - The run-ledger and decision-ledger readers `lockBaselines`, `tests green` and `steps finish` (Task 5): rows 136 and 143-145.
  - The `tests green` JSON losing `changed`, a public CLI output. Its only consumer is `.bkit/core/.bkit/workflows.md:1833`, which Task 5 updates. Also remove the `changed` entry of the verb's describe output at `tests.ts:4472-4473`, and re-sync `.bkit/core/.bkit/cli.md` if it is generated from that output.
- **Task 2:** dropping `0x2028-0x202e` in `isUnsafeTipCodePoint` (`catalogue.ts:155`) also drops U+2028 and U+2029, the line and paragraph separators. They break lines; they are not right-to-left marks. Keep them as `code === 0x2028 || code === 0x2029`, which still passes the DONE WHEN search for `0x202e`.
- **Task 4:** the Breaking Changes row (plan line 170) and the Data I/O line (plan line 331) say `bkit branches rebase` emits `sentinelError`. But `rebaseVerb` writes its own marker (`branches.ts:899`, `:933-936`) and does not call `writeSentinel`, so no task gives it that field. Reword both lines, or route `rebaseVerb` through `writeSentinel` and add a test.
- **Task 9:** the plan says `readPriorDiagOutputs` loses "the executable-bit test". That function has `realpathSync` checks only, with no executable-bit or size check (`tests-base.ts:511-561`). Correct the wording so the build does not hunt for code that is not there.
- **Task 9:** check whether the `artifactMutated` and `captureMutated` cases of "invalidates passing observations when source or capture changes during comparison" (near `tests-base.integration.test.ts:2354` and `:2401`) change the file size. If they do, they still pass under the kept size check and need not be deleted.
- **Task 1:** `launch.test.ts` mocks `spawn` and `existsSync`, so the `BKIT_CURSOR_BIN` test proves only the argument handed to the mock. Actually spawning a stub script in a temporary folder would prove the program starts. Today only Manual Step 1 checks that, by hand.
- **Task 10:** name `pnpm bkit:generate` or the graph refresh. Task 3 moves engine symbols, and Tasks 3, 5 and 9 delete some. `bkit-graphify.sh check-at` runs in `.husky/pre-push:485` and `.github/workflows/bkit-ci.yml:572`. The knowledge row on `bkit:generate` reading the git index (staged files) rather than the working tree applies to unstaged build steps.
- **Task 7:** the DONE WHEN search `rg -n 'gitEnv|tmpdirValue|shred' .bkit/core/hooks` also matches the doc comments at `guardrails-cmd.js:625` and `:642`. Say that those comments get rewritten.

Not verified (evidence gaps, disclosed):
- Coverage of the managed-run verify refusal in Task 5 after the loosened calls go.
- Whether the `›` in the Task 7 `lost work ›` test names behaves like the ` > ` the knowledge row warns about (it is a different character).
- Whether the guardrails parity tests run the source hooks or the rendered hooks.
- Whether `resolvesInside` with `path.resolve` misjudges a checkout reached through a linked alias, such as `/tmp` versus `/private/tmp` on macOS.
- Whether `.bkit/core/.bkit/cli.md` is generated from the describe output.

The Task 10 search over `.bkit` currently matches only seven source and test files, and Tasks 1-9 change all of them.

## OUT OF SCOPE

- `rebaseVerb` (`branches.ts:933-936`) writes its marker with no `try`/`catch`, so a failed write throws after the rebase has already been refused. A follow-up could route it through `writeSentinel`.
- The open deferral `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434` (`runTestFile` crashes with EISDIR) stays deferred, as the plan records at line 256.
