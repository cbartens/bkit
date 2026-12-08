## Session Prompt — this run's, newer than everything below

Run `/bkit-build 1169 publish=false` for [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169), starting from local `dev` at `8b2fe46ae`. The plan is `docs/plans/202612/1169-cut-hardening-stops-plan.md` (landed on `dev` as `5df390b89`).

## Issue description — oldest

### Narrative

bkit's guards exist to stop accidents: an agent or a person doing the ordinary wrong thing by habit, a crash, a lost response. They are not there to stop an agent that is deliberately trying to get around them. This is the `Agents mean well` goal in `.agents/rules.md` § Project Goals (commit `78511122e`): build guards and gates for honest mistakes, not for an agent trying to get around them, with untrusted input still in scope. On 6 December 2026 the owner cut this issue down to that goal: a guard against an outside party (another person's fork, third-party code the gate runs, another user of the machine) is not on the list.

Between v6.1 and v6.3 the build workflow's challenge step (two reviewers attack the finished diff, and every finding becomes a plan task) added a layer of code that only defends against an agent working around a check: a forged record, a planted symbolic link, a hostile copy of the user's own gitignored file. Some of that code now breaks honest setups without saying so. The rest is weight: more lines for every agent to read, more tests to run, more places to go wrong.

This issue removes that layer. It is the work item for the cut list first proposed on [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883), which stays the home for the challenge step itself, including telling its security reviewer who is trusted. The lists below were made by reading each task against the code on `dev` at `26183973b`. The additions of 6 December 2026 (the last row of wave 4, wave 6 and "Not to be built") were read at `af3df5daa`. No test was run and no cut was tried, so every line count is an estimate from reading.

One crude measure of the trend, counted with `git grep` on engine and hook sources without tests: lines that check for symbolic links (`isSymbolicLink`, `lstatSync`, `O_NOFOLLOW`, `realpathSync`) number 15 at `v5.5.1`, 19 at `v6.0.0`, 44 at `v6.1.0`, 74 at `v6.2.0` and 226 on `dev` at `26183973b`.

### Success Criteria

- A proxy, certificate, `GIT_*` or `NPM_CONFIG_*` key in `.bkit/.env` reaches the program that `bkit cursor`, `bkit opencode` or `bkit antigravity` starts, and `BKIT_CURSOR_BIN`, `BKIT_OPENCODE_BIN` and `BKIT_ANTIGRAVITY_BIN` set in that file choose the program again.
- `bkit tips` and `bkit check` read a config file that is a symbolic link, or sits under a linked folder, exactly as they read a regular file.
- `bkit tests run` and `bkit tests base` accept a `--log`, `--artifact`, `--out` or `--file` path under a linked folder inside the checkout, and still refuse a folder where a file is expected, a file used as a folder and the checkout root.
- A complete local gate capture is read as recorded, with no hash, resolved-path, extra-file or executable-bit refusal; a capture cut short by a crash is still read as `unknown`.
- Every row under `Tasks` is removed or trimmed as written, the tests that only exercised removed code are deleted with it, and every check listed under "Keep" still passes its tests.
- `docs/decisions.jsonl` holds one row for the principle, and `CHANGELOG.md` and the docs named under `Tasks` describe the new behaviour.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `.bkit/.env` sets a key that the shell also sets | The shell value wins, as before. |
| A tips-check config file is a link whose target is missing | Treated as absent, with no crash. |
| A report folder holds a dangling link | The `lstat` skip stays, so the reader skips it and does not crash. |
| `--log` points at the checkout root or at an existing folder | Still refused. |
| `git commit -m $'don\'t' && git push --force` | The shell guard still sees the push: `$'...'` is read as one quoted word. |
| `bash -c "git push --force origin $BRANCH"` | Still refused (kept check). |
| `cd /path/to/main && git reset --hard`, or the same with `pushd` or `git -C` | Still judged by the checkout the command acts on (kept). |
| `rm -rf .claude/hooks` or `truncate -s 0 docs/decisions.jsonl` from the repo root | Still denied as a write to a live hook file or a ledger (kept). |
| `export GIT_DIR=<repo>/.git; git reset --hard` | No longer followed: the step is judged by the folder the command starts in. |
| A run started before 1 December 2026 carries a `changedTests` record | The record counts as unapproved: the run stops with exit 11 and plans a takeover task. |
| A marker path for `.rebase-failed` resolves outside the repo | Still refused; inside the repo it is a plain `mkdir -p` and write. |
| A gate capture file is shorter than its manifest says | Still read as `unknown`. |

### Derived Test Matrix

These rows cover behaviour that is restored or changed. Removed code loses its tests with it; planning adds one row per kept check whose test moves.

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `loadBkitEnv` passes `HTTPS_PROXY`, `NODE_EXTRA_CA_CERTS`, `GIT_AUTHOR_NAME` and `NPM_CONFIG_REGISTRY` from `.bkit/.env` | unit | `.bkit/core/engine/commands/launch.test.ts` |
| `launchApp` starts the program named by `BKIT_CURSOR_BIN` in `.bkit/.env`; a shell value still wins | unit | `.bkit/core/engine/commands/launch.test.ts` |
| Tips detection reads a symlinked `.mcp.json` and a config under a symlinked folder | unit | `.bkit/core/engine/checks/tips/detect.test.ts` |
| A plugin folder whose name has a space or a leading dot is still listed | unit | `.bkit/core/engine/checks/tips/detect.test.ts` |
| `bkit tests run` accepts `--log` and `--artifact` under a linked folder and keeps its three accident refusals | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| `bkit tests base` accepts `--out` and `--file` under a linked folder and keeps its accident refusals | unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` |
| The `.rebase-failed` marker is written inside the repo and refused outside it, and a failed write is reported as a failure | unit | `.bkit/core/engine/commands/workflow/branches.test.ts` |
| A legacy `changedTests` record is unapproved: exit 11 and a takeover task | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| The shell guard still refuses the kept cases (`$'...'` before a force push, `bash -c "... $VAR"`, `pnpm --filter ... publish`) on every host | integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` |
| The shell guard still follows `cd`, `pushd`, `popd` and `-C` to the checkout a lost-work command acts on, and still denies `rm`, `unlink` and `truncate` of a ledger or live hook file | integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` |
| A complete gate capture is read as recorded; one with a file shorter than its manifest size is `unknown` | integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` |

### Tasks

More than ten tasks, so this issue goes through `/bkit-plan`, which writes the task blocks. Each wave below fits one commit and is independent of the others unless it says otherwise. "Size" is production lines / test lines, estimated.

**What every wave needs besides the deletion**

- `pnpm build` and `dist/` in the same commit. A cut in `.bkit/core/hooks/` re-renders the five host copies of the guard, and a cut in `shell-lex.js` also the five ReadGuard copies.
- The docs named in the wave, in the same change, and a `CHANGELOG.md` line for each behaviour a consumer can see.
- No migration: nothing on disk changes shape.
- Find each cut by symbol name. `dev` moved from `26183973b` to `af3df5daa` after most rows were written, and lines shifted in `steps.ts`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-tiers.js` and `CHANGELOG.md`. Every symbol named below still exists at `af3df5daa`.

#### Wave 1: hardening that breaks honest setups today

<!-- prettier-ignore -->
| Source task | What it does today | What to do | Where | Size |
| --- | --- | --- | --- | --- |
| [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120), tasks 4, 6, 7 | `bkit cursor`, `bkit opencode` and `bkit antigravity` drop keys found in `.bkit/.env` without a word: proxy and certificate variables (`HTTPS_PROXY`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE` and six more), every `GIT_*`, `NPM_CONFIG_*`, `ELECTRON_*`, `DYLD_*`, `LD_*` key, about 25 named ones, and the three `BKIT_*_BIN` keys. The launcher still prints `Launched ... with environment from .bkit/.env`. | Remove the filter (`BLOCKED_DOTENV_KEYS`, `BLOCKED_DOTENV_PREFIXES`, `isBlockedDotenvKey`) so `loadBkitEnv` passes every key, with the shell value winning. Resolve the program from the merged environment again (`resolveBinaryPath(app, env)`). The file is gitignored (`.gitignore:105`) and the user's own. Keep task 5 (the documented command keeps the token out of the process arguments). | `.bkit/core/engine/commands/launch.ts:29-78`, `:120-125`; tests `launch.test.ts:571-801`; docs `CHANGELOG.md:15`, `:55`, `.bkit/core/.bkit/providers.md:105`, `cli.test.ts:581` | ~60 / ~200 |
| [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123), task 12 | Every file the tips check reads counts as absent when it, or any folder above it inside the repo, is a symbolic link. The helper serves 23 call sites: `.mcp.json`, `.agents/rules.md`, `.claude/settings*.json`, `.codex/config.toml`, lint configs, workflow files, hook scripts. A linked `.mcp.json` makes the "Serena is missing" tip fire wrongly. | Go back to plain reads that tolerate a missing or unreadable file. Keep the crash guards from task 9 (unreadable file, loop, folder at a file path). | `.bkit/core/engine/checks/tips/detect.ts:23-70` | ~45 / ~75 |
| #1123, tasks 11 (part), 13 (part), 15 | Plugin folder names and Codex server names are scrubbed of Markdown, terminal escapes and right-to-left override characters, and a strict allowlist silently skips a plugin folder with a space or a leading dot. | Keep the ~15 lines that strip control characters and quote odd keys (a quote or backtick in a server name does break the tip text) and the root-user test guard (`detect.test.ts:31-34`). Cut the right-to-left layer and the allowlist. | `.bkit/core/engine/checks/tips/catalogue.ts:149-181`, `detect.ts:532-534` | ~20 / ~60 |
| [#1052 — Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052), tasks 6, 13, 15, 17 (the link part) | `bkit tests run` and `bkit tests base` refuse a `--log`, `--artifact`, `--out` or `--file` path under a linked folder inside the checkout, so a consumer who links a logs folder to another disk gets a refusal on a gate that worked before. | Cut the walk that refuses linked ancestors. Keep the accident refusals: a folder where a file is expected, a file used as a folder, the checkout root, a `--file` that does not exist. The walk exists as two near-copies (`publishTargetProblem`, `assertSafeWriteTarget`), and so does the helper under it (`checkoutRelativeForContainment`, `checkoutRelativeForOutContainment`); leave one of each. | `.bkit/core/engine/commands/workflow/tests.ts:385-489`, `tests-base.ts:910-1022` | ~60 / up to ~700 |
| #1052, tasks 11 and 16 (the `realpath` comparisons) | Report readers compare resolved paths on top of skipping links. | Keep the `lstat` skip, which already ignores links and prevents the dangling-link crash. Cut the comparisons. Keep tasks 9, 10 and 12 (a checkout reached through a linked path such as macOS `/tmp`). | `.bkit/core/engine/commands/workflow/junit.ts:116-143`, `:232-330` | ~26 / ~100 |

#### Wave 2: the marker file

<!-- prettier-ignore -->
| Source task | What it does today | What to do | Where | Size |
| --- | --- | --- | --- | --- |
| [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104), tasks 7, 8, 9, 10 | Writing the one-byte marker `.rebase-failed` walks every path segment for links, opens with no-follow flags and checks link counts. The conflict-resolve prompt carries a 14-line shell block for the same purpose. The path is gitignored (`.gitignore:60`), so a branch cannot ship a link there without a forced add; tasks 8 and 9 only repair a crash and a false refusal that task 7 introduced. | Keep an "inside the repo" check, then a plain `mkdir -p` and write (about 130 lines become about 25). The plain write must report a failed write as a failure: today `writeSentinel` returns `false` and the caller prints only `sentinel: null`, while `bkit-ship.md` relies on the file being there. Replace the prompt block with a plain `mkdir -p ... && touch ...` and update the prompt index. Close the low deferral `branches-ts-2507` with the cut; it covers code the cut removes. | `.bkit/core/engine/commands/workflow/branches.ts:2471-2605`, callers `:2723`, `:2966`; `.bkit/core/prompts/bkit-ship-conflict-resolve.md:123-137`; test `ship-invariants.test.ts:1207-1302` | ~105 / ~225 |

#### Wave 3: records a code step could only forge on purpose

<!-- prettier-ignore -->
| Source task | What it does today | What to do | Where | Size |
| --- | --- | --- | --- | --- |
| [#1062 — A code step can re-record its own rewritten test with bkit tests red](https://github.com/cbartens/bkit/issues/1062), task 7 | `bkit steps finish --step=build-plan-tests` is refused once the failing tests are recorded, with checks that `--plan` is the real path, not a link, and inside the logs folder. The refusal exits 2, which `bkit-build.md:755-756` does not route, so a misjudged refusal fails the whole run. The issue's own text says "No build is known to have done this." | Cut `verifyRowLoosened`, `canonicalPath`, `requireCanonicalPlanPath`, `requireUnprovenOrLoosenedPlanTests` and the verify refusal. | `.bkit/core/engine/commands/workflow/steps.ts` (at `af3df5daa`: `verifyRowLoosened` `:1512`, `canonicalPath` `:1533`, `requireCanonicalPlanPath` `:1547`, `requireUnprovenOrLoosenedPlanTests` `:1615`) | ~180 / ~800 |
| #1062, tasks 2 and 9 | `bkit tests red` ignores a tests-step row marked `uncommitted`. Only a row forged with `--commit=none` reaches it; task 9 exists only to carry task 2's test. | Cut the line and its tests. | `tests.ts:1336` | 1 / ~227 |
| #1062, task 6 (the forged-row tests only) | `bkit steps done` refuses the tests step and the code steps. | Keep the 6-line refusal in `steps.ts`: an orchestrator using `steps done` where `steps finish` belongs is an ordinary slip. Cut the two integration tests that forge rows. | `steps.test.ts` | 0 / ~300 |
| [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002), tasks 15, 16, 19 to 23 | About 190 lines decide whether the owner approved each `changedTests` record from a run started before 1 December 2026, read approvals only from committed decision files and reject a record written after a decision. Nothing writes `changedTests` any more (`steps.ts` refuses it: "--field cannot set changedTests"). | Owner decision: treat every such record as unapproved, so the run stops with exit 11 and plans a takeover task. Cut `changedTestItemMatches`, `decisionCommitAllowed`, `decisionApprovalRowIndex`, `buildChangedTestApprovals` and what only they use. Keep task 12 (takeover sizing order) and leave task 11 (blob id shape, about 8 lines). Update `docs/testing.md:514`. | `tests.ts:834-1147`, `:1423-1426` | ~190 or more / ~360 or more |

Keep in #1062: tasks 1, 3, 4, 5, 8 (about 90 lines). They catch the orchestrator calling `bkit tests red` again after a resume or a wrong route, and duplicate rows from a `merge=union` ledger merge.

#### Wave 4: the shell guard (own commit, live check on each host)

<!-- prettier-ignore -->
| Source task | What it does today | What to do | Where | Size |
| --- | --- | --- | --- | --- |
| [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006), tasks 19, 23 (and takeover 25) | The guard understands long wrapper options and unusual `env` forms: `timeout --signal KILL`, `sudo --user root`, `env -iS '...'`, `env --split-string=...`, `env -`, `eval --`. Agents type the short forms, which worked before this build. | Restore the earlier two-line `env -S` lookup. Keep the `pnpm` / `npm` / `bun` rows of `VALUE_OPTIONS` (task 24). | `.bkit/core/hooks/guardrails-cmd.js`: the long-option entries of `VALUE_OPTIONS` (`:64-88`), `envSplitValue` (`:392`), `envSplitScript` (`:402`), and the `eval --` branch in `shellCommands` | ~55 / ~48 |
| #1006, task 20 | `${...}` is scanned for nested `$(...)` and quoted `}`. It catches `echo ${X:-$(git reset --hard)}`, which nobody types by accident. | Cut `scanParamExpansion`. One rare misread returns: a `}` inside a default value (an `awk '{...}'` there) can hide the next command. | `.bkit/core/hooks/shell-lex.js:230-296`, `:311` | ~75 / ~17 |
| #1006, task 22 (the decoding part) | `$'...'` quoting is decoded, including `\xHH`, octal and `\c` escapes, and `$"..."`. | Keep about 10 lines that read `$'...'` as one quoted word and skip `\'`. Cut `ANSI_C_SIMPLE`, `decodeAnsiCEscape` and `decodeAnsiCQuote`. Commit `330aa7a3e` fixed a hole this task opened; check it still holds. | `shell-lex.js:60-127`, `:410-421` | ~80 / ~22 |
| The pre-release fixes of 5 December 2026 (commit `d790a31e5`, no task number), three parts | The fix makes the guard judge a work-losing git command by the checkout it acts on, which stops a real accident (`cd <main checkout> && git reset --hard`). Three parts of it only stop forms nobody types by habit: it remembers that a command set `GIT_DIR` or `GIT_WORK_TREE` with `export` or a bare assignment and then counts every later git step as "cannot tell" (`export GIT_DIR=<repo>/.git; git reset --hard`); it follows a `TMPDIR` that the command itself sets, to work out where a later `mktemp -d` folder lands (`export TMPDIR=<repo>/tmp; cd "$(mktemp -d)" && git reset --hard`); and `shred` counts as deleting the file it names (`shred -u docs/knowledge.jsonl`). | Cut the `gitEnv` state, the `tmpdir` state (`tmpdirValue`, the `TMPDIR` branches of `commandPlaces`, the parameter of `tempFolder`; a `mktemp -d` folder then always counts as made in the session's own temp folder) and the two `shred` entries. Keep the rest of that commit: following `cd`, `pushd`, `popd`, `cd -` and `-C`, the fresh-folder rule for `mktemp -d`, the existing check for `GIT_DIR=... git ...` on the command itself, and `rm`, `unlink` and `truncate` of a ledger or live hook file. One path returns: a command that points `TMPDIR` into a checkout and then runs a work-losing git step in a new `mktemp -d` folder there is allowed. The known `GIT_DIR` accident in this repo was a variable leaked from a git hook's environment, which this code never saw. | `guardrails-cmd.js`: `commandPlaces` (`gitEnv`, `tmpdir`), `tmpdirValue`, `tempFolder`, `VALUE_OPTIONS.shred`; `guardrails-tiers.js`: `gitTarget` (`at.gitEnv`); `guardrails-shell.js`: `REMOVERS`; tests `guardrails-tiers.integration.test.ts:775-786`, `guardrails-tiers.test.ts:831` | ~55 / ~40 |

Keep in #1006: task 11 (`bash -c "git push --force origin $BRANCH"`, one line), task 21 (a mistyped glob such as `ls src/[z-a]*` crashed the guard and the host then let the command through), task 24 (`pnpm --filter @scope/pkg publish`).

#### Wave 5: older builds (v6.1 and v6.2)

The older builds leave little to cut. Of 46 tasks picked by title and read against the code, 18 were already removed by later rewrites (the shell-guard parser rewrite `bf5e0a51e`, the single private-key rule `754af96f9`, agents writing their own reports `724848c61`, and #1002 `615aa9131`), 12 turned out to be accident fixes, and 10 are too small to touch. Of the other six, two are cut in the table below, which also clears what the removed tasks left behind, and four stay because they guard against an outside party (see "Kept: guards against an outside party"):

<!-- prettier-ignore -->
| Source task | What it does today | What to do | Where | Size |
| --- | --- | --- | --- | --- |
| [#860 — Move deterministic bookkeeping and safe recovery into the engine](https://github.com/cbartens/bkit/issues/860), task 31 | `bkit status invocation` refuses a run's `status.jsonl` that is itself a symbolic link, and a helper resolves links before its "inside this checkout" test. Nobody commits a linked status file by accident. | Cut the link refusal and the link-resolving part of `resolvesInside`. Keep the check that rejects a path outside the checkout or inside a nested worktree (the original task 11). | `.bkit/core/engine/commands/workflow/status.ts:729-735`; `.bkit/core/engine/commands/lib.ts:684-703`, callers `:719-720`, `:798-799`; test `status.test.ts:1825-1841` | up to ~31 / ~17 |
| [#842 — Ship fails when the local feature branch differs from GitHub's](https://github.com/cbartens/bkit/issues/842), task 10 (part) | When ship reads CI results through the tracker MCP instead of `gh`, the facts file must repeat the repository name twice and carry exact run and job URLs, and a missing one of these fields fails the check. Real GitHub output never disagrees on them. | Keep the matches that catch a stale or wrong run pasted in: `head_sha`, the workflow path or id, and the job's `run_id` and `head_sha`. Cut the repository-name matches, the exact URL matches and the fail-on-missing rule. Reword `.bkit/core/workflows/bkit-ship.md:706` and update the workflow index. | `.bkit/core/engine/commands/workflow/runs.ts:2461-2509`; test `runs.test.ts:1248-1294` | ~8 / ~10 |
| [#914 — Build: test lock fires late across groups, BLOCKED escape unread](https://github.com/cbartens/bkit/issues/914), what is left of tasks 14, 16, 17 | #1002 removed the `BLOCKED` escape these tasks guarded. Left behind: a `changed` list built only from approved legacy records, and the refusal of `--field changedTests=`. | Build with wave 3: once every legacy record is unapproved the list is always empty and the refusal guards nothing. | `tests.ts:1210-1238`, `:1251-1257`, `:4518-4535`; `steps.ts` ("--field cannot set changedTests", `:869` at `af3df5daa`) | ~45 / several tests |
| [#916 — Tests lock: waiting runs win at random, so one can wait out its limit](https://github.com/cbartens/bkit/issues/916), task 13, and [#787 — Feature: Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787), task 27 (tests only) | Two tests outlived the code they were written for: a "`.codex` is a linked folder" test that now checks only the ordinary refuse-once rule, and a timing test for script analysers that no longer exist. | Delete both tests and the `adviseCpu` helper. | `.bkit/core/engine/install/modules/index.integration.test.ts:1249-1279`; `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (`adviseCpu`) | 0 / ~54 |

Keep in the older builds (the title pointed at an attacker, the code catches an ordinary case): #787 tasks 16 and 23 (`timeout 5 sed -i`, `find -exec sed -i`, and the default `git commit -m "$(cat <<'EOF' ...)"` form hiding the commands after it); [#803 — Close the Codex and OpenCode guard gaps (key reads, curl/wget, grants)](https://github.com/cbartens/bkit/issues/803) task 17 (it made the guard less strict: `git rm --cached id_rsa` and `ssh-keygen` had been denied outright); #860 tasks 18 and 28 (a retried append with reordered JSON keys, a stuck agent reusing one operation id); [#864 — Feature: Move project docs to templates with adoption warnings](https://github.com/cbartens/bkit/issues/864) task 10 (raw tracker text never becomes a bkit "Action:" line); [#748 — Feature: Apply bkit naming to shipped scripts, checks and styles](https://github.com/cbartens/bkit/issues/748) task 19 (a linked shared `.vale/styles` folder is an ordinary setup); [#826 — Feature: Append routine workflow step updates to one comment per run](https://github.com/cbartens/bkit/issues/826) task 15 (a token pasted with a stray newline printed in diagnostics). Also kept after reading: #787 tasks 17 and 21, #803 task 14 and #719 task 21.

#### Wave 6: the sealed gate evidence

Finding A1 of #1012. Earlier versions of this issue listed these checks as "seen, not judged".

<!-- prettier-ignore -->
| Source | What it does today | What to do | Where | Size |
| --- | --- | --- | --- | --- |
| #1012 finding A1 (code from the local gate evidence work, decision `1052-local-gate-evidence-bound-at-completion`) | When a local gate finishes, the engine copies its reports into its own private folder, `<git-common-dir>/bkit-outbox/gate-evidence/<id>`. That copy is honest work: it keeps two overlapping runs apart. Every later read then treats the copy as hostile. It hashes the manifest and each file again, compares resolved paths, scans for extra XML files, matches the ledger row to the manifest field by field and refuses any output file with the executable bit set. No agent writes these files. Only a hand edit inside `.git/bkit-outbox` trips the checks, and `docs/security.md:276` already puts an agent editing that folder out of scope. A failed check turns a real pass or fail into `verdict: "unknown"`, so a debug run loses the result, and the resolved-path checks already broke an honest linked-checkout setup once (`tests-base.integration.test.ts:3163`). No decision row covers the read-side checks. | Keep the capture, its manifest and a size check (a write cut short by a crash). Cut the hash re-check, the resolved-path comparisons, the extra-XML scan, the executable-bit refusals and the field-by-field receipt match. In `helperSnapshot`, keep the file-kind check (a wrong path) and drop the link and link-count test. In the debug CI step, keep the match of verdict, failures and scope against the row (a miscopy) and drop the 11-line re-read. One thing changes: a person who hand-edits the private folder can change what a diagnosis reports. | `.bkit/core/engine/commands/workflow/tests-base.ts`: `manifestMatchesReceipt` (`:285`), `verifyBoundCapture` (`:342`, the scan at `:449`), `readPriorDiagOutputs` (`:511`, `:579`), `verifyProvenanceOutput` (`:609`, `:624`), `isSafeRegularCheckoutFile` (`:635`, `:640`); `tests.ts`: `helperSnapshot` (`:3193-3201`) and the artifact re-read in the `tests run` handler; `steps.ts:1952` ("CI evidence artifact identity mismatch"); tests `tests-base.integration.test.ts:2123`, `:2311`, `:2354`, `:2401` | ~150 to 250 / the four tamper tests (the audit's estimate) |

#### Leave alone: deliberate-bypass only, but too small to be worth a change

<!-- prettier-ignore -->
| Source task | What it is | Size |
| --- | --- | --- |
| #1006, task 10 (and takeover 17) | `/usr/bin/env` and `/usr/bin/sudo` are recognised as `env` and `sudo` | Two expressions in `stripCommandPrefix` (`guardrails-cmd.js`) |
| [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019), task 14 | `--attr-source` in the list of git options that take a value | One list entry (`guardrails-deny.js:115`) |
| #1002, task 11 | A recorded blob id must look like a git object id | About 8 lines |
| [#1036 — A build resume commits the failed run's record, not its refused edits](https://github.com/cbartens/bkit/issues/1036), task 11 | One clause refusing a linked worktree folder | One line (`worktrees.ts:2061`) |
| [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117), task 4 | Own-property writes when merging hook settings | About 25 lines across 8 spots, shared with `deepMergeJson` |
| #1052, task 14 | The status lock refuses a link, folder or pipe | 6 lines, not separable from the crash fixes beside them |
| #787, task 19 | A shell-edit target with control characters, a backtick or over 160 characters is shown as "uncertain" | About 4 lines (`addEvidenceTarget` in `guardrails-shell.js`) |
| #864, tasks 17 and 18 | The untrusted-text fence closes at the last closing line, not the first (task 18), and a control-character check on the same text (task 17) | Task 18 is about 6 lines (`summary.ts:224-229`) and matches the fence rule in `.bkit/core/.bkit/workflows.md:425`; task 17's lines were not measured |
| [#951 — Build: repeat whole-feature checks re-check everything, costing hours](https://github.com/cbartens/bkit/issues/951), task 14 | `--no-renames` in the push gate's status read | One flag (`push-gate.ts:49`) |
| [#830 — Debug: diagnose a named red CI run before rerunning local tests](https://github.com/cbartens/bkit/issues/830), task 14 (the fork half) | A fork's run cannot stand in for the repository's own | About 4 lines (`runs.ts:2761-2768`); the event match beside it is an accident fix |
| [#719 — Feature: Cloud variants: add --auto=codex and allow any tracker](https://github.com/cbartens/bkit/issues/719), tasks 23 and 24 | The cloud workflow runs `bkit` from the `dev` checkout, and a router-only key stays out of generated cloud env blocks | Task 26, an accident fix, now depends on task 23's layout; task 24 is about 15 lines |
| #748, task 23 | A regular expression that cannot backtrack badly | One line (`core.ts:972`) |
| #923, tasks 9 and 13 | The pull-request lookup ignores other people's forks | About 9 lines per hook copy; also covers the honest same-branch-name case |

#### Kept: guards against an outside party

These were on this list until 6 December 2026. Each stops someone other than the agent who acts on purpose, which the `Agents mean well` goal does not cover, so none is cut.

<!-- prettier-ignore -->
| Source task | What it does | Who it stops |
| --- | --- | --- |
| [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947), tasks 9 and 13 | Before using its state folder, the rules-advisory hook checks that the folder is not a link, is owned by the user and is not writable by the group or others, and tightens an older group-writable folder (`.bkit/core/hooks/session-rules-advisory.js:39-70`, `:97-117`). | Another user of the same machine who prepares the folder first. |
| [#923 — Pre-push: block in seconds when the PR conflicts](https://github.com/cbartens/bkit/issues/923), task 14 | The pre-push hook asks GitHub for up to 1000 pull requests and treats a full page with no match as "unknown" (`.bkit/templates/.husky/pre-push:165-172`, `:212-215`). | Someone who opens 30 or more fork pull requests under one branch name to push the repository's own pull request off the list. |
| [#922 — Pre-push: load direnv itself; block in seconds if untrusted](https://github.com/cbartens/bkit/issues/922), tasks 5, 7 and 8 | Before it runs the gate, the pre-push hook unsets nine named bkit tooling keys and every key `.bkit/.env` names (`.bkit/templates/.husky/pre-push:65-79`). | Third-party code the gate runs (a lint plugin, a dependency) reading a write token. It also stops an accident: a test that prints its whole environment when it fails would write those keys into `tmp/pre-push.log`, which agents read. The owner's build-pause decision `922-pre-push-gate-env-unsets-bkit-env-keys` stands. One cost stays: a key in that file that is not a bkit key is unset for the gate without a message. |

#### Not to be built: proposed work that fits the same pattern

These are proposals on open issues, judged against the `Agents mean well` goal. None is code today, so nothing is cut; the point is that no later build adds them.

<!-- prettier-ignore -->
| Where it is proposed | What is proposed | Why not |
| --- | --- | --- |
| [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077), review item R7 | Shell-guard cover for `. /dev/stdin <<< "git push -f"`, `caffeinate git push -f` and shortened flags such as `--no-verif` and `--force-w` | Not typed by habit. The other R7 forms (`pnpm exec`, `npx -y`, `direnv exec .`, `bash -c "$CMD"`) are habit forms and stay worth covering, outside this issue. |
| #1077, review item R9 | Closing a hand edit of `scripts/gate/bkit-text-ceiling.json` and the `raiseCeilings` export that skips the terminal check | Only an agent getting round the hook reaches either. |
| #1077, pre-release finding 7 | Tightening the refused-once store so a corrupt or locked store blocks the command | Failing open is right for an honest agent. |
| [#1044 — Word ceiling: the LOW leftovers from the 1028 review](https://github.com/cbartens/bkit/issues/1044), Task 6 and its owner question | A `docs/security.md` list of five ways past the raise check, and options (a) host deny rules for the raise and (b) a signed-commit or owner-only commit check | One sentence saying the raise check is not a boundary does the job of the list. (a) and (b) only stop an agent getting round the check. Options (c), (d) and (e) stay with #1044: they are about honest cases (a stale branch merged again, a clean revert). |

Kept on purpose: the word ceiling's terminal check (`scripts/gate/bkit-text-ceiling.mjs:470`). The hook's hard deny stops an agent pasting the printed raise line, but the hook allows the command whenever it errors (#1077 review item R1), so the terminal check is still the stop for that honest paste.

#### Last task: record the principle

The principle itself is already written down as the `Agents mean well` goal. Append one row to `docs/decisions.jsonl` with `bkit ledgers append` for the part the goal does not say: code that only stops an agent getting around a check on purpose goes even where an earlier decision chose it, and a guard against an outside party stays.

### Open Questions & Assumptions

- **Assumption, launcher:** the owner decided that the `BKIT_*_BIN` keys work from `.bkit/.env` again and that the silent dropping of keys is fixed. This issue reads that as removing the whole filter, including the rest of task 4's list (`NODE_OPTIONS`, `DYLD_*`, `LD_*`, `BASH_ENV`, `ENV`). If any part of the filter is kept instead, it must print one line per ignored key.
- **Assumption, legacy records:** in this repo one finished run holds a `changedTests` record ([#1042 — Ship's PR fallback lands a record when its branch is left on origin](https://github.com/cbartens/bkit/issues/1042)) and no open run does. Other installs were not checked; a consumer with an open pre-December run gets exit 11 and a takeover task. Nothing in the takeover itself asks a person, and it carries the earlier failing result over to the rewritten lines even when that result was `vacuous` or `missing` (#1077 review item R11), so this is not a human check.
- **Assumption, wave 6:** the line counts and the keep list come from the #1012 audit's reading; the cited functions and strings were confirmed to exist at `af3df5daa`, and the bodies were not re-read for this issue.
- **Open:** this issue's own build is reviewed by the security reviewer as it is today, which is told to attack "as an attacker would" (`.bkit/core/prompts/bkit-build-challenge-2.md:68`) and is not told the agent is trusted. Telling it belongs to #883, which is in v6.4. Unless #883 lands first, expect review rounds to file these cuts as security findings; the manager's watch rule on [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) is the check until then.
- **Open:** the "about 43 places" count for the #1052 link walk could not be reproduced (84 link-related lines today, many unrelated), so the plan must size that trim from the code.
- **Open:** whether the #842 fail-on-missing rule refuses an honest green pull request today depends on whether the tracker MCP returns `repository`, `head_repository`, `html_url` and `run_url` in full. The payload shape was not checked.
- **Open:** for the tasks in wave 5, which lines of each squash commit belong to which challenge task was matched from the task's `DONE WHEN` text, not from a per-task diff.

### Breaking Changes & Naming

No file, command, flag or setting is renamed, and nothing on disk changes shape. Visible behaviour changes, each needing a `CHANGELOG.md` line:

- The launcher passes every `.bkit/.env` key again and honours `BKIT_*_BIN` from that file (`CHANGELOG.md:55` currently tells people to move them to the shell).
- `bkit tests run` and `bkit tests base` stop refusing paths under linked folders.
- A legacy `changedTests` record is now always unapproved.
- On the tracker MCP path, ship accepts CI facts without the repeated repository name and exact URLs.
- A read of a local gate capture no longer turns a result into `unknown` on a hash, resolved-path, extra-file or file-mode mismatch.
- The shell guard no longer follows `export GIT_DIR=...`, `export GIT_WORK_TREE=...` or a `TMPDIR` set inside the command, and `shred` is no longer counted as a delete.

### Out of Scope

- The challenge step itself (validating findings, making review rounds converge, and telling the security reviewer who is trusted, finding A2 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012)): that is #883.
- Guards against an outside party: the three under "Kept: guards against an outside party" stay as they are.
- The borderline tasks 21 and 27 of [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079) and 5, 10 and 11 of [#1151 — Rules: say what to do in a workflow when a rule asks a person](https://github.com/cbartens/bkit/issues/1151): the owner decided they stay.
- The other findings of the #1012 audit under the two new goals: wording that frames the agent as a cheat (A4), the edit advisory firing on writes outside the repository (A5), and everything under `Build on the host` (B2 to B5 and its judgement calls). They are fixes and design choices, not cuts of bypass-only code, and stay on #1012 for the owner to triage.
- The open follow-ups in the [pre-release fix comment on #1077](https://github.com/cbartens/bkit/issues/1077#issuecomment-7436698686) (deletes the guard does not follow yet, R4 to R12): each needs the "typed by habit?" test when someone picks it up.
- Host permission files: consumer ask and deny rules stay where each host keeps them.
- Hardening written outside a build's review round, apart from the last row of wave 4 and wave 6. The older check covered the 32 builds in the v6.1 and v6.2 milestones whose plans carry review-added tasks (166 tasks). The v6 milestone has no such build: one of its 35 closed issues has a plan, with no added tasks, and the rest landed by hand in the `6.0.0` release commit. In all, 157 of the 200 closed issues in the three milestones have no plan file and were not read, beyond the link-check count in the narrative.
- Already gone, so nothing to do: #787 tasks 14, 15, 20, 24 to 27 (code), #803 tasks 12 and 13, #916 tasks 13 and 15 (code), #860 task 24, [#891 — Build: gate stuck on tests already red on dev, owner accept ignored](https://github.com/cbartens/bkit/issues/891) task 19, #914 tasks 11 and 18.

### References

- #883 — Validate findings and make review converge: the v6.3 list as first proposed is [this comment](https://github.com/cbartens/bkit/issues/883#issuecomment-7434175563); the per-issue drift table and the evidence are the two comments before it.
- #1012 — Project goals audit: the two new goals are [this comment](https://github.com/cbartens/bkit/issues/1012#issuecomment-7435655313), and the audit under `Agents mean well` (findings A1 to A5) is [this comment](https://github.com/cbartens/bkit/issues/1012#issuecomment-7435842135).
- #1077 — Manage: v6.3 milestone: the [review of every commit since v6.2.0](https://github.com/cbartens/bkit/issues/1077#issuecomment-7434680425) (R1 to R12) and the [pre-release fixes](https://github.com/cbartens/bkit/issues/1077#issuecomment-7436698686) that landed as `b439d9799`, `c94a54c9c` and `d790a31e5`.
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143): the build where the drift was noticed and undone by hand (commit `09736d04d`).
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage: the manager's watch rule for a build that grows past its plan.
- Source commits of the v6.3 tasks: #1120 `ca485e88b`, #1123 `5e48901c6`, #947 `b57081df7`, #1117 `87e8a38d7`, #1052 `838948cdc`, #1104 `bb393e85f`, #1036 `5afaea66a`, #1062 `bb88ed85a`, #1002 `615aa9131`, #1006 `36e5b6b07`, #1019 `6a667ba92`.
- Line numbers are at commit `26183973b` on `dev` unless a row says `af3df5daa`.

## Issue comment — posted 2026-12-05T09:25:36.000Z

**Changes to this issue on 5 December 2026, and a cross-check against the v6.3 reviews**

Two owner instructions were applied to the body: the #922 key-unsetting is now a cut in wave 5 (it had been left as an owner call), and the milestone is v6.3.

The list was then checked against all 31 comments on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077), mainly the two reviews of 5 December: the [pre-release check](https://github.com/cbartens/bkit/issues/1077#issuecomment-7434078088) and the [review of every commit since v6.2.0](https://github.com/cbartens/bkit/issues/1077#issuecomment-7434680425).

**Result: no row of this issue is already fixed, being fixed or assigned there.** What the plan needs to know:

<!-- prettier-ignore -->
| Row here | What the review says | What it means for the plan |
| --- | --- | --- |
| Wave 3, #1002 legacy `changedTests` code, and wave 5, #914 | Section 4 lists it as leftover code (`tests.ts:834-1139`, `:1210-1238`, `:1423-1426`, `steps.ts:805-810`). | Agrees with the cut. The review's range starts 25 lines earlier and adds `tests.ts:1423-1426`; size the cut from the code. |
| Wave 1, #1052 link walk | Section 4 lists two identical pairs: `checkoutRelativeForContainment` (`tests.ts:385-415`) with `checkoutRelativeForOutContainment` (`tests-base.ts:910-940`), and `publishTargetProblem` (`tests.ts:417`) with `assertSafeWriteTarget` (`tests-base.ts:942`). | Agrees with "leave one helper". The first pair is not named in the row and belongs to the same trim. |
| Wave 2, #1104 marker | R12: `writeSentinel` (`branches.ts:2556`) returns `false` when the write fails, the caller reports only `sentinel: null`, and `bkit-ship.md` relies on the file being there. | The plain rewrite must report a failed write as a failure, not as `null`. The open low deferral `branches-ts-2507` (a nested `.git` segment) covers code the cut removes; close it with the cut. |
| Wave 3, legacy records count as unapproved | R11: a takeover needs no person, and it carries the earlier failing result over to the rewritten lines even when that result was `vacuous` or `missing`. | "The safe direction" in `Open Questions & Assumptions` is too strong. The run stops with exit 11 and plans a takeover task, but nothing in the takeover itself asks a person. |
| Wave 4, the shell guard | R7 asks for more wrapper coverage in the same file (`pnpm exec`, `npx -y`, `direnv exec .`, `caffeinate`, `bash -c "$CMD"`, `. /dev/stdin <<<`, shortened flags such as `--no-verif`). "What held up" counts `env` handling among the forms the hard deny list held against. | This pulls the opposite way to wave 4. Under the owner's principle, each R7 form needs the same test before it is built: would an agent type it by habit? After wave 4, long `env` forms such as `env --split-string=...` are no longer read. |
| Leave alone, #787 task 19 (`guardrails-shell.js:50-58`) | R1: the folder check at `guardrails-shell.js:53` throws `EACCES` on an unreadable folder, and the hook then allows the whole command. | A real accident bug at the same lines. It is not part of this issue. |

**Work in flight in the same files.** The working tree on `dev` holds another session's uncommitted edits to 17 files. Read as a diff, they match the fixes the reviews recommend before tagging (findings 1, 2 and 16, and R1, R2 and R3); no tracker comment names the session, so that match is an inference. Four of the files are also cut here: `steps.ts` (about 190 changed lines), `guardrails-cmd.js` (about 54 added), `guardrails-shell.js` and `CHANGELOG.md`. Every line number in this issue is at `26183973b` and will shift when that work lands, so the plan must find each cut by symbol name.

No overlap was found for the rest: the launcher, the tips check, the rules-advisory state folder, the `junit.ts` comparisons, the `steps finish --step=build-plan-tests` refusal, the `status.jsonl` link refusal, the pre-push hook rows and ship's CI facts on the MCP path.

No code, doc or ledger was changed; nothing was committed or pushed.

## Issue comment — posted 2026-12-06T00:12:04.000Z

2026-12-06 · Body updated after the pre-release fixes landed

Checked the list against `dev` at `af3df5daa` (CI green) and against the two new goals in `.agents/rules.md` § Project Goals (`Agents mean well`, `Build on the host`), using the audit on [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012) and the final comments on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077). Nothing was built or cut. #1012 now names this issue as the lead issue for the `Agents mean well` goal.

**Added**

- **First task:** the security reviewer's prompt says who is trusted (finding A2 of the audit). It goes first because this issue's own build runs that reviewer against the cuts, and without the statement it files each cut as a security hole.
- **Wave 4, last row:** three parts of the lost-work fix `d790a31e5` that only stop forms nobody types by habit: following `export GIT_DIR=...`, following a `TMPDIR` the command sets itself, and counting `shred` as a delete. The rest of that fix stays.
- **Wave 6:** the tamper checks on the engine's own copy of a local gate result (finding A1). This was under "Out of Scope" as "seen, not judged".
- **Not to be built:** four proposals on open issues that fit the same pattern, so that no later build adds them.

**Corrected**

- Every symbol named in the body still exists at `af3df5daa`, but lines moved in `steps.ts`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-tiers.js` and `CHANGELOG.md`. Cuts are now found by symbol name; rows read at the new commit say so.
- Wave 1, #1052 row: names the second pair of near-copies (`checkoutRelativeForContainment`, `checkoutRelativeForOutContainment`).
- Wave 2: the plain marker write must report a failed write as a failure (review item R12 on #1077), and the deferral `branches-ts-2507` closes with the cut.
- Legacy `changedTests` records: dropped the claim that the takeover is a human check; nothing in it asks a person (review item R11).
- "Last task": the principle is already the `Agents mean well` goal, so the decision row records only the part the goal does not say.

**Settled from the goals, not by the owner** (each is this session's reading and open to overrule)

- The word ceiling's terminal check stays: it still stops an honest paste when the hook errors and lets the command through.
- On [#1044 — Word ceiling: the LOW leftovers from the 1028 review](https://github.com/cbartens/bkit/issues/1044), the five-ways list and options (a) and (b) are not built; options (c), (d) and (e) are about honest cases and stay with that issue.

**Two problems found in the body after it was saved, not yet fixed in it**

- **The first task cannot protect this issue's own build.** A build edits the prompt source in its worktree, but the reviewer the host starts is loaded from `.claude/agents/bkit-build-challenge-2.md` in the main checkout, which changes only after the work lands and `bkit upgrade` runs. So the trust statement has to land on `dev` before this issue's build starts. Proposal, waiting for the owner: file it as its own small v6.3 issue that this one is blocked by. (Read from how the workflow starts the agent, `bkit-build.md:1133-1138`; not tested.)
- **The first task's wording contradicts wave 1.** It names "other local users" as part of the threat model, taken from the audit's suggested wording. The #947 row in wave 1 cuts the one check built for another local user, and the goal names only untrusted input. The trust statement should leave local users out; if the owner wants them in, the #947 row comes off the list instead.

**Wider than the goal, by the owner's rule of 5 December 2026:** three rows cut a guard against an outside party acting on purpose, not against an agent: the fork pull-request flood (#923 task 14), gate code reading a token (#922 tasks 5, 7, 8) and another local user (#947 tasks 9, 13). **Not about the goal at all, riding along because they are tiny:** the two dead tests in the last row of wave 5.

**Left on #1012 for triage, not added here:** findings A4 and A5 and everything under `Build on the host`. They are wording fixes and design choices, not cuts of bypass-only code.

## Issue comment — posted 2026-12-06T02:48:24.000Z

2026-12-06 · Cut down to the `Agents mean well` goal

The owner asked for two changes on 6 December 2026, and the description now carries both. This comment replaces what the earlier comment of today says about the first task, the "other local users" wording and the rows wider than the goal.

**1. The reviewer's trust statement is gone from this issue.** It is part of [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883), recorded [there](https://github.com/cbartens/bkit/issues/883#issuecomment-7448173078). The "First task" section and its success criterion are removed. A new line under Open Questions says what follows: #883 is in v6.4, so this issue's own build is reviewed by the security reviewer as it is today and can get its cuts back as security findings.

**2. Three rows are off the cut list.** Each guards against someone other than the agent acting on purpose, which the goal does not cover. They are now listed under "Kept: guards against an outside party":

<!-- prettier-ignore -->
| Row | What stays | Who it stops |
| --- | --- | --- |
| [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947), tasks 9 and 13 | The state-folder check in the rules-advisory hook | Another user of the same machine |
| [#923 — Pre-push: block in seconds when the PR conflicts](https://github.com/cbartens/bkit/issues/923), task 14 | The 1000-row pull-request lookup and its "unknown" on a full page | Someone flooding a branch name with fork pull requests |
| [#922 — Pre-push: load direnv itself; block in seconds if untrusted](https://github.com/cbartens/bkit/issues/922), tasks 5, 7 and 8 | The pre-push hook unsetting the bkit tooling keys before the gate | Third-party code the gate runs reading a write token |

For #922 this reverses the instruction of 5 December 2026 that put the row on the list. The decision row `922-pre-push-gate-env-unsets-bkit-env-keys` stands, and no superseding row is written. One cost stays with it: a key in `.bkit/.env` that is not a bkit key is unset for the gate without a message.

All three rows came off whole. In each, the guard is one piece of code aimed at the outside party, so there was no agent-only part to leave on the list.

**Edits that follow from these two:** the narrative, one success criterion, one edge case, two test-matrix rows, two breaking-change lines, the wave 5 count (two of the six tasks are cut, four stay), the wording of the last task (the decision row now says a guard against an outside party stays) and Out of Scope. The estimate drops by about 116 production lines and 318 test lines.

The two dead tests in wave 5 stay in this issue (owner: ok).

## Issue comment — posted 2026-12-06T03:03:12.000Z

## 2026-12-06 · #883 is now in v6.3

The owner moved [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883) to v6.3 on 6 December 2026. This replaces the words "which is in v6.4" under "Open Questions" in the description.

The rest of that open question still holds: both issues are now in the same release, and nothing sets their order. If this issue is built first, its review rounds are run by the security reviewer as it is today and may file the cuts as security findings.

The owner also decided that the shipped reviewer keeps assuming a hostile outsider, and that the "agent is trusted" exception is written for the bkit repository only. Where it is written is still open; see [the comment on #883](https://github.com/cbartens/bkit/issues/883#issuecomment-7448173078) and the one after it.

## Issue comment — posted 2026-12-06T03:19:07.000Z

## 2026-12-06 · The reviewer is now told who is trusted in this repository

This answers the open question in the description about this issue's build being reviewed by the security reviewer "as it is today". Where the description and this comment differ, this comment wins.

Commit `d437ec4c5` on `dev` (not pushed yet) adds a bkit-only project rule, **Threat model**, to `.agents/rules.md`. Every reviewer reads that part of the file and is told to follow its rules. The rule has a reviewer rate a finding at the review's lowest severity when it needs the agent running under bkit to get around a guard or gate on purpose. In a build challenge that is `LOW`, which becomes a row in `docs/deferrals.jsonl` and not a plan task. A finding that an honest mistake, untrusted input or an outside party also triggers keeps its severity.

So the build of this issue no longer depends on the order of [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883) for this point. The shipped security reviewer is unchanged.

Not proven yet: no review has run with the rule. If the review rounds of this issue's build still file the cuts as `HIGH` or `MEDIUM` security findings, the rule is not working as intended and that belongs on #883. The wording and the checks run are in [this comment on #883](https://github.com/cbartens/bkit/issues/883#issuecomment-7450599459).

## Issue comment — posted 2026-12-06T04:15:52.000Z

**Size L check before planning (v6.3 manager, 6 December 2026).** In three sentences:

1. Afterwards, bkit's guards no longer carry code whose only job is to stop an agent deliberately getting around them, such as remembering an exported `GIT_DIR`, tracking a `TMPDIR` the command sets itself, or counting `shred` as a delete. Every guard against honest mistakes, untrusted input and outside parties stays.
2. A plan worker (Opus 5.5) writes the plan now. A build worker writes the code only after [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177) lands, and the manager reviews it and lands it on local `dev`.
3. The cut list is this issue's body plus [the #1077 comment of 6 December](https://github.com/cbartens/bkit/issues/1077#issuecomment-7448175104), so nothing outside that list is removed without asking the owner.

The plan starts on the owner's yes.

## Issue comment — posted 2026-12-06T04:24:24.000Z

**Plan approved to start (owner, 6 December 2026).** This is the owner's yes to the size-L summary above. `/bkit-plan #1169` runs under [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077) once the `dev` push lands, and the board Status is In progress. The build starts only after [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177) lands, per the run order on #1077.

## Issue comment — posted 2026-12-06T05:37:18.000Z

**Plan landed on local `dev` (6 December 2026).** The reviewed plan is `docs/plans/202612/1169-cut-hardening-stops-plan.md`: 2 groups, 10 tasks, with 11 decision rows and 7 deferral rows. It was squashed onto local `dev` as `5df390b89` by the v6.3 manager, without `bkit branches land`, so nothing is pushed yet. The plan lock is released; the worktree stays for the build.

**Plan questions for Gate 1.** Q1-Q3 loosen no check, so the manager takes each recommendation; the launcher assumption loosens a filter, so it went to the owner:

<!-- prettier-ignore -->
| Question | Answer | Who |
| --- | --- | --- |
| Q1: an orchestrator recording the verify step with `steps done` during a managed build | B: keep the managed-run refusal (about 4 lines); cut only the `Loosened` half with `verifyRowLoosened` | Manager, recommended |
| Q2: a `--plan` path with a typo in `steps finish` | B: keep the 6-line "does not exist / must be a file" check; cut the comparisons that only stop a crafted plan file | Manager, recommended |
| Q3: the `.rebase-failed` marker cannot be written | A: keep each exit code; add `sentinelError` to the output and one log line | Manager, recommended |
| Assumption: word-ceiling record edited by hand | Accepted only for lowering: each folder's `ceiling` becomes exactly the total that `pnpm bkit:text:ceiling check` prints, and `reason` stays | Manager |
| Assumption: the launcher drops the whole `.bkit/.env` filter, including `NODE_OPTIONS`, `DYLD_*`, `LD_*`, `BASH_ENV` and `ENV` | **Confirmed: remove the whole filter.** What goes in `.bkit/.env` is up to the user; a non-empty shell value still wins (decision `1169-launcher-passes-every-bkit-env-key-shell-wins`) | **Owner** |

Owner's words (6 December 2026): "Yes keep it simple up to user what is added in that env".

The build starts after [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177) lands, per the run order on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077). Board: Ready.

## Plan — docs/plans/202612/1169-cut-hardening-stops-plan.md — last committed 2026-12-06T05:37:02.000Z

<!-- bkit:anchor
baseSha: d117ae4f54d351a6a497e70a4c10c98804bfbf04
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Cut deliberate-bypass-only hardening (#1169) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstreams:** None. Issue #1169 names no workstream, so this plan covers the whole cut list and has no workstream dependencies.

Between v6.1 and v6.3 the build workflow's challenge step added code whose only job is to stop an agent that works around a check on purpose: a forged record, a planted symbolic link, a hand edit of a private file. The `Agents mean well` goal (`.agents/rules.md` § Project Goals) says guards exist for honest mistakes and untrusted input, not for that. The `Threat model` project rule (commit `d437ec4c5`) makes such findings `LOW` in a build challenge, so the cuts in this plan do not come back as security tasks.

Some of that code breaks honest setups today without saying so:

- The GUI launchers drop proxy, certificate, `GIT_*` and `NPM_CONFIG_*` keys from `.bkit/.env` and ignore `BKIT_*_BIN` set there, while still printing `Launched ... with environment from .bkit/.env`.
- `bkit tips` and `bkit check` treat a linked config file as absent, so the "Serena is missing" tip fires wrongly.
- `bkit tests run` and `bkit tests base` refuse a log or report path under a linked folder inside the checkout.
- A local gate capture whose files carry the executable bit (a file system that marks every file executable) reads as `unknown`.

The rest is weight that every agent reads and every gate runs. This plan removes the cut list in the #1169 body and in [the #1077 comment of 6 December 2026](https://github.com/cbartens/bkit/issues/1077#issuecomment-7448175104), and nothing else.

**Kept by decision, not cut:** the guards against an outside party (#947 tasks 9 and 13, #923 task 14, #922 tasks 5, 7 and 8, with decision `922-pre-push-gate-env-unsets-bkit-env-keys` standing), the "Leave alone" rows, the #1079 and #1151 tasks the owner kept, and the word ceiling's terminal check. The "Not to be built" proposals stay unbuilt. Decision row `1169-bypass-only-hardening-goes-outside-party-guards-stay` records the rule, which is the issue's "Last task" (no runbook task writes a ledger row).

**Related Issues:**

- #1169 — Cut hardening that only stops deliberate bypass (OPEN) — https://github.com/cbartens/bkit/issues/1169
- #883 — Validate findings and make review converge (OPEN) — https://github.com/cbartens/bkit/issues/883
- #1012 — Project goals audit (OPEN) — https://github.com/cbartens/bkit/issues/1012
- #1077 — Manage: v6.3 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1077
- #1177 — Build challenge: judge each finding against the plan's goal (OPEN) — https://github.com/cbartens/bkit/issues/1177
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1044 — Word ceiling: the LOW leftovers from the 1028 review (OPEN) — https://github.com/cbartens/bkit/issues/1044
- #1143 — Guard: refuse once instead of asking; manager reviews retries (CLOSED) — https://github.com/cbartens/bkit/issues/1143
- #1120 — Add bkit antigravity GUI launcher and document MCP config path (CLOSED) — https://github.com/cbartens/bkit/issues/1120
- #1123 — Align MCP tool templates and host configs across all four hosts (CLOSED) — https://github.com/cbartens/bkit/issues/1123
- #1052 — Helper timers and build gates fail under machine load (CLOSED) — https://github.com/cbartens/bkit/issues/1052
- #1104 — Ship conflict failure writes no handover: marker file never exists (CLOSED) — https://github.com/cbartens/bkit/issues/1104
- #1062 — A code step can re-record its own rewritten test with bkit tests red (CLOSED) — https://github.com/cbartens/bkit/issues/1062
- #1002 — Build: one planned-test lock instead of four mechanisms (CLOSED) — https://github.com/cbartens/bkit/issues/1002
- #1006 — Make shell hooks own the deny, ask and secret rules (CLOSED) — https://github.com/cbartens/bkit/issues/1006
- #860 — Move deterministic bookkeeping and safe recovery into the engine (CLOSED) — https://github.com/cbartens/bkit/issues/860
- #842 — Ship fails when the local feature branch differs from GitHub's (CLOSED) — https://github.com/cbartens/bkit/issues/842
- #914 — Build: test lock fires late across groups, BLOCKED escape unread (CLOSED) — https://github.com/cbartens/bkit/issues/914
- #916 — Tests lock: waiting runs win at random, so one can wait out its limit (CLOSED) — https://github.com/cbartens/bkit/issues/916
- #787 — Feature: Show authoring rules before every edit, including shell edits (CLOSED) — https://github.com/cbartens/bkit/issues/787
- #947 — After compaction, agents skip re-reading the rules file (CLOSED) — https://github.com/cbartens/bkit/issues/947
- #923 — Pre-push: block in seconds when the PR conflicts (CLOSED) — https://github.com/cbartens/bkit/issues/923
- #922 — Pre-push: load direnv itself; block in seconds if untrusted (CLOSED) — https://github.com/cbartens/bkit/issues/922
- #1079 — Feature: Ship an opt-in tracker guide and align area docs and forms (CLOSED) — https://github.com/cbartens/bkit/issues/1079
- #1151 — Rules: say what to do in a workflow when a rule asks a person (CLOSED) — https://github.com/cbartens/bkit/issues/1151
- #1042 — Ship's PR fallback lands a record when its branch is left on origin (CLOSED) — https://github.com/cbartens/bkit/issues/1042

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

bkit's guards exist to stop accidents: an agent or a person doing the ordinary wrong thing by habit, a crash, a lost response. They are not there to stop an agent that is deliberately trying to get around them.

### Success Criteria

- A proxy, certificate, `GIT_*` or `NPM_CONFIG_*` key in `.bkit/.env` reaches the program that `bkit cursor`, `bkit opencode` or `bkit antigravity` starts, and `BKIT_CURSOR_BIN`, `BKIT_OPENCODE_BIN` and `BKIT_ANTIGRAVITY_BIN` set in that file choose the program again.
- `bkit tips` and `bkit check` read a config file that is a symbolic link, or sits under a linked folder, exactly as they read a regular file.
- `bkit tests run` and `bkit tests base` accept a `--log`, `--artifact`, `--out` or `--file` path under a linked folder inside the checkout, and still refuse a folder where a file is expected, a file used as a folder and the checkout root.
- A complete local gate capture is read as recorded, with no hash, resolved-path, extra-file or executable-bit refusal; a capture cut short by a crash is still read as `unknown`.
- Every row under `Tasks` is removed or trimmed as written, the tests that only exercised removed code are deleted with it, and every check listed under "Keep" still passes its tests. `docs/decisions.jsonl` holds one row for the principle, and `CHANGELOG.md` and the docs named under `Tasks` describe the new behaviour.

### Process Sketch

- **WHEN** a consumer keeps `HTTPS_PROXY` and `BKIT_CURSOR_BIN` in `.bkit/.env` and runs `bkit cursor` **→ THEN** the program that key names starts with the proxy key in its environment, and a value the shell sets still wins.
- **WHEN** the consumer's report folder is a link to another disk and the build runs `bkit tests run --log=...` under it **→ THEN** the gate runs and writes its log there; **IF** the path is the checkout root, an existing folder or runs through a file **→ THEN** it is still refused.
- **WHEN** a later `tests base` or debug step reads a complete local gate capture **→ THEN** it reports the recorded verdict; **IF** a captured file is shorter than its manifest says **→ THEN** the verdict is `unknown`.
- **WHEN** ship's conflict resolver or `bkit branches sync` must leave the `.rebase-failed` marker inside the repository **→ THEN** it creates the folder and writes the file; **IF** the path resolves outside the repository **→ THEN** it is refused, and **IF** the write fails **→ THEN** the output reports the failure instead of `sentinel: null` alone.
- **WHEN** a build resumes a run started before 1 December 2026 that carries a `changedTests` record **→ THEN** the record counts as unapproved, the step stops with exit 11 and plans a takeover task.
- **WHEN** an agent runs `cd <main checkout> && git reset --hard` or `git commit -m $'don\'t' && git push --force` **→ THEN** the shell guard still refuses it; **IF** the command only exports `GIT_DIR` first **→ THEN** the guard judges the folder the command starts in.

### Concrete Example

**Setup:** A consumer's developer keeps test reports on a second disk: `reports/` in the checkout is a link to `/Volumes/scratch/reports`. Their company network needs `HTTPS_PROXY` and `NODE_EXTRA_CA_CERTS`, which they keep in the gitignored `.bkit/.env` together with `BKIT_CURSOR_BIN=/Applications/Cursor Nightly.app/Contents/MacOS/Cursor`.

**Steps:**

1. The developer runs `bkit cursor` → bkit starts Cursor Nightly, the program `BKIT_CURSOR_BIN` names, and the editor's agent reaches the network through the proxy.
2. A build runs `bkit tests run --log=reports/build-tests-1.md --artifact=reports/junit` → the gate runs, writes the log and the JUnit reports under the linked folder and records the result in `status.jsonl`.
3. The debug workflow later runs `bkit tests base --diagnose` on the same capture → it reads the capture as recorded and reports the real pass or fail, not `unknown`.
4. `bkit tips` runs while `.mcp.json` is a link into the developer's dotfiles → the Serena tip stays quiet because the linked file lists Serena.

**Outcome:** The developer sees every command work on their linked setup with no refusal and no silent drop. Each accident the guards were built for (the checkout root as a log path, a force push hidden after an ANSI-C quoted message, `cd` into the main checkout before `git reset --hard`) is still refused.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `.bkit/.env` sets a key that the shell also sets | The shell value wins, as before. |
| A tips-check config file is a link whose target is missing | Treated as absent, with no crash. |
| A report folder holds a dangling link | The `lstat` skip stays, so the reader skips it and does not crash. |
| `--log` points at the checkout root or at an existing folder | Still refused. |
| `git commit -m $'don\'t' && git push --force` | The shell guard still sees the push: `$'...'` is read as one quoted word. |
| `bash -c "git push --force origin $BRANCH"` | Still refused (kept check). |
| `cd /path/to/main && git reset --hard`, or the same with `pushd` or `git -C` | Still judged by the checkout the command acts on (kept). |
| `rm -rf .claude/hooks` or `truncate -s 0 docs/decisions.jsonl` from the repo root | Still denied as a write to a live hook file or a ledger (kept). |
| `export GIT_DIR=<repo>/.git; git reset --hard` | No longer followed: the step is judged by the folder the command starts in. |
| A run started before 1 December 2026 carries a `changedTests` record | The record counts as unapproved: the run stops with exit 11 and plans a takeover task. |
| A marker path for `.rebase-failed` resolves outside the repo, through a linked folder or a leaf link included | Still refused with usage exit 2: the check compares the real path of the nearest existing ancestor, with a leaf link followed. Inside the repo it is a plain `mkdir -p` and write. |
| A file sits where a folder of the `.rebase-failed` marker path should be, or the leaf is not a regular file | Still refused with usage exit 2 (kept accident guard). |
| A gate capture file is shorter than its manifest says | Still read as `unknown`. |
| The shell sets a key to an empty string that `.bkit/.env` also sets | The file value applies, as `loadBkitEnv` does today for an empty shell value. |
| `.bkit/.env` sets `BKIT_CURSOR_BIN` to a path that does not exist | The launcher fails with its existing "binary not found" message, naming the path. |
| The `.rebase-failed` marker cannot be written (its parent folder is read-only) | The command keeps its refusal exit code, logs one line naming the path and the error, and emits `sentinelError` (Q3). |
| `bkit steps finish --step=build-plan-tests --plan=<typo>` names a missing file | Still refused with `--plan (...) does not exist` (Q2). |
| `bkit steps done --step=build-plan-verify` inside a managed build run | Still refused: verify is recorded through `bkit steps finish` (Q1). |
| A `changedTests` field that is not a list (written with `--field changedTests=x`) | Read as no recorded change: the lock neither crashes nor treats it as approved. |
| MCP CI facts name another `head_sha`, another workflow, or jobs from another run | Still refused with `scoped gate CI provenance is missing or mismatched`. |
| A gate capture's files carry the executable bit (a file system that marks every file executable) | Read as recorded. |
| `bkit status invocation --file` names a `status.jsonl` that is a link to a file inside the checkout | An invocation is issued, and it resolves. |
| `bkit status invocation --file` names the status file through a linked alias of the checkout (`/tmp` and `/private/tmp` on macOS) | Still accepted. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. This project has Static, Unit and Integration only. `Task` is the one runbook task that lands the row's test. The first 11 rows are the issue's, with the tier written as `docs/testing.md` names it.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loadBkitEnv` passes `HTTPS_PROXY`, `NODE_EXTRA_CA_CERTS`, `GIT_AUTHOR_NAME` and `NPM_CONFIG_REGISTRY` from `.bkit/.env` | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| `launchApp` starts the program named by `BKIT_CURSOR_BIN` in `.bkit/.env`; a shell value still wins | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| Tips detection reads a symlinked `.mcp.json` and a config under a symlinked folder | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| A plugin folder whose name has a space or a leading dot is still listed | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `bkit tests run` accepts `--log` and `--artifact` under a linked folder and keeps its three accident refusals | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit tests base` accepts `--out` and `--file` under a linked folder and keeps its accident refusals | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| The `.rebase-failed` marker is written inside the repo and refused outside it, and a failed write is reported as a failure | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| A legacy `changedTests` record is unapproved: exit 11 and a takeover task | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| The shell guard still refuses the kept cases (`$'...'` before a force push, `bash -c "... $VAR"`, `pnpm --filter ... publish`) on every host | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| The shell guard still follows `cd`, `pushd`, `popd` and `-C` to the checkout a lost-work command acts on, and still denies `rm`, `unlink` and `truncate` of a ledger or live hook file | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| A complete gate capture is read as recorded; one with a file shorter than its manifest size is `unknown` | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 9 |
| Tip text still strips control characters and quotes an odd Codex server name (kept check whose bidi-only test is deleted) | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 2 |
| The report reader still skips live and dangling linked XML files after the resolved-path comparisons go (kept check) | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| Step 11 of `bkit-ship-conflict-resolve` writes the marker with one `mkdir -p ... && touch ...` line | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| `bkit steps finish --step=build-plan-tests` accepts a rerun after the group's reds are recorded, and still refuses a `--plan` that does not exist | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `bkit steps done` still refuses the tests step and the code steps (kept refusal; forged verify rows dropped from its test) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| A persisted legacy cross-group code change with an answered `CHANGED_TESTS` decision stops `tests green` and the next code step at exit 11 against a real git checkout | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 5 |
| The shell lexer reads `$'...'` as one quoted word and does not decode its escapes | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 6 |
| An exported `GIT_DIR` into a dirty main checkout is no longer followed: `git reset --hard` is judged by the clean folder the command starts in | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 7 |
| MCP CI facts without repository names or URLs are accepted; a run at another head or workflow, or a job of another run, is still refused | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 8 |
| `bkit status invocation` still refuses a status file outside the checkout or inside a nested worktree (kept check) | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 8 |
| `launchApp` reports "binary not found" naming the missing path that `BKIT_CURSOR_BIN` in `.bkit/.env` sets | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| `loadBkitEnv` applies the `.bkit/.env` value of a key the shell sets to an empty string | Unit | `.bkit/core/engine/commands/launch.test.ts` | 1 |
| Tips detection treats a linked config file whose target is missing as absent, with no crash | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `bkit tests run` accepts a `--file` status file under a linked folder inside the checkout | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit branches sync` still refuses, with usage exit 2, a `--sentinel` that resolves outside the repository through a linked folder or a leaf link, and one whose ancestor is a file (kept checks) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| `bkit steps done --step=build-plan-verify` is still refused inside a managed build run (kept refusal, Q1) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `lockBaselines` reads a `changedTests` value that is not a list as no recorded change | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| The `$$` special parameter before a quote still does not open an ANSI-C quote that hides later commands, on every host (the case commit `330aa7a3e` fixed, kept) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 6 |
| `bkit status invocation` issues an invocation for a `status.jsonl` that is a link to a file inside the checkout, and the invocation resolves | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 8 |
| `bkit status invocation` still accepts a status file named through a linked alias of the checkout | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 8 |
| A generated gate log or prior diagnostic output that carries the executable bit, with unchanged bytes, is read as recorded | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 9 |

The issue row "`bkit tests base` accepts `--out` and `--file` under a linked folder ..." stays word for word. Its `--file` half already holds today: `bkit tests base` reads `--file` and never checks it as a write target (`tests-base.ts:1077-1078`). Task 3's `tests base` test therefore covers `--out`, and the `--file` change (the status file of `bkit tests run`) has its own row and test.

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No file, command, flag, exit code or setting is renamed, and no stored record changes shape. These visible behaviours change, each with a `CHANGELOG.md` line:

<!-- prettier-ignore -->
| Change | Who sees it | Task |
| --- | --- | --- |
| The launchers pass every `.bkit/.env` key again and honour `BKIT_*_BIN` from that file (`CHANGELOG.md:55` currently tells people to move them to the shell). | Anyone running `bkit cursor`, `bkit opencode` or `bkit antigravity` | 1 |
| `bkit tips` and `bkit check` read linked config files; tip text keeps right-to-left characters; a plugin folder with a space or a leading dot is listed. | Consumers with linked dotfiles | 2 |
| `bkit tests run` and `bkit tests base` stop refusing paths under linked folders. | Consumers with linked report or log folders | 3 |
| `bkit branches sync` writes the marker under a linked folder inside the repository, and emits a new `sentinelError` field when the write fails (additive output field). `bkit branches rebase` writes its own marker and is unchanged (`Out of Scope`). | Workflows reading the command's JSON | 4 |
| A legacy `changedTests` record is now always unapproved; `tests green` no longer prints a `changed` list or field; `bkit steps finish` no longer refuses `--field changedTests=`, a tests-step rerun after proven reds, or a `--plan` inside the logs folder. | Builds resumed from runs started before 1 December 2026 | 5 |
| The shell guard no longer follows `export GIT_DIR=...`, `export GIT_WORK_TREE=...` or a `TMPDIR` set inside the command, `shred` is no longer counted as a delete, and long wrapper options, `env --split-string`, `env -`, `eval --`, nested `${...}` scans and decoded `$'...'` escapes are no longer read. | Every host's shell guard | 6, 7 |
| `bkit status invocation` accepts a linked `status.jsonl` inside the checkout. | Workflows | 8 |
| On the tracker MCP path, ship accepts CI facts without the repeated repository name and exact URLs. | `/bkit-ship` without `gh` | 8 |
| A read of a local gate capture no longer turns a result into `unknown` on a hash, resolved-path, extra-file or file-mode mismatch. | `/bkit-debug`, `bkit tests base --diagnose` | 9 |

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — When an orchestrator records the build's verify step the wrong way during a managed build, is it still stopped?** The issue cuts "the verify refusal" of `bkit steps done`. That refusal has two halves. One refuses a verify row whose `Loosened` field is filled, which only matters to the forged-row defence being cut. The other refuses `steps done` for verify whenever a managed build run is active, which is the same ordinary slip as the 6-line refusal the issue keeps for the tests and code steps (an orchestrator using `steps done` where `steps finish` belongs). → The owner decides at Gate 1.
  - A) Cut the whole refusal, as the issue words it — fewer lines, but an orchestrator that records verify with `steps done` in a managed run goes unnoticed, while the same slip on the tests and code steps is refused.
  - B) Keep the half that stops the slip during a managed run (the `managedActiveWorkflowRows(...) !== null` test in the `build-plan-verify` branch of `steps done` in `.bkit/core/engine/commands/workflow/steps.ts`) and cut the `Loosened` half with `verifyRowLoosened` — about 4 lines stay, and the three build steps that must go through `steps finish` are refused alike.
  - Recommended: B) — it is an honest-mistake guard by the issue's own test, and it keeps the three refusals consistent.
  - Default if unanswered: the plan assumes B. If the owner wanted A, about 4 lines stay that should have gone; Task 5 removes them on request.
- **Q2 — When a step is given a plan path with a typo, is it still stopped?** The issue cuts `requireCanonicalPlanPath` in `bkit steps finish` whole. Its first lines refuse a `--plan` that does not exist or is not a file, which catches a typo. Without them a mistyped plan path reads as "no plan", and the tests step's and code steps' plan checks quietly check nothing. The rest of the function (resolved-path comparisons, "not inside the logs folder", "not a step artifact", "must match the run's plan") only defends against a crafted plan file. → The owner decides at Gate 1.
  - A) Cut the whole function — fewest lines; a typo in `--plan` goes through silently.
  - B) Keep a 6-line "does not exist / must be a file" check on `--plan` in `steps finish` and cut the resolved-path, logs-folder, artifact and run-plan comparisons with `canonicalPath` and `realpathNative`.
  - Recommended: B) — a mistyped path is the honest mistake the `Agents mean well` goal asks guards for.
  - Default if unanswered: the plan assumes B. If the owner wanted A, Task 5 drops the 6 lines and its test's "does not exist" half.
- **Q3 — When the handover marker for a failed rebase cannot be written, how does the run say so?** Today `writeSentinel` returns `false` and the command prints `sentinel: null` with no `.rebase-failed` file, which reads like "no marker needed" (#1077 review item R12). The marker is written only on paths that already exit non-zero (a refused or conflicted rebase or merge), so the run already takes its failure path; what is missing is the reason the handover file is absent. → The owner decides at Gate 1.
  - A) Keep each path's exit code, and add the reason to the output and the log: emit `sentinelError: "<path>: <error>"` next to `sentinel: null` and log one line naming the path and the error — no workflow routing changes, and the failure is visible in the step's output and log.
  - B) Exit with a new code when the marker write fails — the failure becomes a route, but `bkit-ship.md`, `bkit-build.md`, `bkit-plan.md`, `bkit-design.md`, `bkit-debug.md` and the conflict-resolve prompt all need a new route for a failure that already leads to their failure path.
  - Recommended: A) — the run already fails; the missing marker needs a reason on record, not a new route.
  - Default if unanswered: the plan assumes A. If B is wanted, Task 4 grows by the routes in five workflows.
- **Assumption — launcher:** the owner's decision ("`BKIT_*_BIN` works from `.bkit/.env` again and the silent dropping is fixed") means removing the whole filter, including `NODE_OPTIONS`, `DYLD_*`, `LD_*`, `BASH_ENV` and `ENV`. → If part of the filter must stay, it must print one line per ignored key, and Task 1 changes shape.
- **Assumption — legacy records:** in this repository one finished run holds a `changedTests` record (#1042) and no open run does; other installs were not checked. A consumer with an open run started before 1 December 2026 gets exit 11 and a takeover task. Nothing in the takeover asks a person, and it carries the earlier failing result over even when that result was `vacuous` or `missing` (#1077 review item R11). → If a consumer has such an open run, its build stops once more than it would have.
- **Assumption — wave 6 sizing:** the line counts and the keep list come from the #1012 audit. This plan re-read `verifyBoundCapture`, `readPriorDiagOutputs`, `recordDiagOutputReceipt`, `verifyProvenanceOutput`, `helperSnapshot` and the debug CI re-read in `steps.ts`. The issue's "artifact re-read in the `tests run` handler" was not found: the CI round handler in `tests.ts` only writes, and the only re-read is the 11-line `CI evidence artifact identity mismatch` block in `steps.ts`. → If a second re-read exists, Task 9's removed-string search finds it and Task 9 cuts it too.
- **Assumption — #1052 link walk size:** the issue's "about 43 places" was not reproduced. Sized from the code: two pairs of near-copies (`publishTargetProblem` / `assertSafeWriteTarget`, `checkoutRelativeForContainment` / `checkoutRelativeForOutContainment`), each with an in-checkout linked-ancestor walk of about 20 lines. → If more callers depend on the walk, the `rg` in Task 3's `DONE WHEN` finds them.
- **Assumption — the leaf check stays:** the write-target check keeps its existing leaf test "refusing to overwrite symlink or non-regular file", because the same `lstat` test is what refuses a folder where a file is expected. Only the linked-ancestor walk goes. → If the owner also wants a linked leaf file accepted, Task 3 splits the leaf test into a folder test and drops the link half.
- **Assumption — #842 payload shape:** whether the tracker MCP returns `repository`, `head_repository`, `html_url` and `run_url` in full was not checked. After Task 8 the gate no longer reads them, so the answer stops mattering. The fork check on the `gh` path (`runs.ts`, "Leave alone" row for #830 task 14) is untouched. → If the MCP payload also lacks a field the gate still reads (`id`, `head_sha`, `head_branch`, workflow path or id, job `run_id`), the MCP ship path still fails with "scoped gate CI provenance is missing or mismatched", as it does today.
- **Assumption — wave 5 line mapping:** which lines of each squash commit belong to which challenge task was matched from each task's `DONE WHEN` text, not from a per-task diff. Each cut is found by symbol name. → A line that belongs to a kept task could be cut; the kept checks' tests catch that.
- **Assumption — `loosened` row field stays:** `steps finish` keeps writing `loosened` on the verify row. It is a recorded fact, not a check, and `bkit-build.md` reads the verify output's `fields.Loosened`. Only its reader `verifyRowLoosened` goes. → If the field stopped being written, `bkit-build.md`'s read of `fields.Loosened` would go empty and the build would lose the record of a loosened verify.
- **Assumption — Success Criteria cap:** the issue has six criteria and the plan template allows five, so the issue's fifth and sixth criteria are joined word for word into the fifth bullet. → If the join were read as one criterion, the `CHANGELOG.md` and docs half could pass unchecked; Gate 3's `Docs updated` box checks it separately.
- **Assumption — word ceiling record:** Tasks 4 and 8 shrink `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md`, so `scripts/gate/bkit-text-ceiling.mjs check` fails below the ceiling until `scripts/gate/bkit-text-ceiling.json` is lowered. `pnpm bkit:text:ceiling lower` counts only staged text, and a build code step does not run `git add`, so the code step writes the record by `Edit`: each changed folder's `ceiling` becomes the on-disk total that `pnpm bkit:text:ceiling check` names in its "is below the ceiling" line, and `reason` stays as it is. That is the record `lower` writes once the same edits are staged. → If a hand-written record is not acceptable, the build orchestrator must stage the text edits and run `pnpm bkit:text:ceiling lower` before each group gate, which no build workflow step does today.
- **Assumption — review rounds:** the `Threat model` project rule (`d437ec4c5`) rates these cuts `LOW` in this build's challenge, and the build waits for #1177 to land. Not proven yet: no review has run with the rule. → If review rounds still file the cuts as `HIGH` or `MEDIUM`, that belongs on #883, and the manager's watch rule on #260 applies.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Path | Verdict | Why |
| --- | --- | --- |
| Cut the list in the issue, finding each cut by symbol name, with each kept check's test left passing (this plan) | Chosen | It matches the owner-approved cut list and leaves every accident guard tested. |
| Keep the launcher filter but print one line per dropped key | Rejected | The owner decided the keys work again; a printed drop still breaks proxy and `GIT_*` setups. Kept as the fallback in the launcher assumption. |
| Make the tips check follow links only for the four MCP config files | Rejected | The same helper serves 23 call sites; a partial rule keeps the wrong "missing" tip for linked lint and hook files. |
| Keep the two write-target near-copies and only delete their walks | Rejected | `End-state over diff-size` and `Improve over duplicate`: the walk was the only difference worth two copies. Decision `1169-one-write-target-check-lives-in-junit-ts`. |
| Report a failed marker write with a new exit code | Rejected for now (Q3 B) | The marker is written only on paths that already fail; a new route in five workflows adds lines for no new outcome. |
| Keep hashing the sealed capture but stop reporting `unknown` on a mismatch | Rejected | A check that cannot change the outcome is weight; decision `1169-gate-capture-read-checks-shape-and-size-only`. |
| Replace the cut shell-guard forms with host permission rules | Rejected | Host permission files stay with each host and the consumer; the forms are not typed by habit, so nothing needs to stop them. |

**Recommendations for a future phase:** apply the "typed by habit?" test to the open #1077 follow-ups (R4 to R12) and to the R7 wrapper forms before anyone builds them; read the 157 closed v6.0 to v6.2 issues with no plan file for hardening outside review rounds only if a later audit finds bypass-only code there.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| The challenge step itself: validating findings, converging review rounds, telling the security reviewer who is trusted (#1012 finding A2) | No success criterion or matrix row needs it; this repository's reviewers already read the `Threat model` rule. Deferral `1169-challenge-step-and-reviewer-trust-belong-to-883`. | #883, declared in #1169 § Out of Scope |
| #1012 findings A4 and A5 and the `Build on the host` findings | Wording fixes and design choices, not cuts of bypass-only code. Deferral `1169-goals-audit-a4-a5-and-build-on-host-stay-on-1012`. | #1012 owner triage, declared in #1169 § Out of Scope |
| The open #1077 follow-ups R4 to R12 | Proposed new guard work, not existing code to cut. Deferral `1169-1077-follow-ups-r4-r12-need-typed-by-habit-test`. | #1077, declared in #1169 § Out of Scope |
| The 13 "Leave alone" rows (bypass-only, too small) | No criterion names them; each is one to about 25 lines or tied to an accident fix. Deferral `1169-leave-alone-bypass-only-rows-too-small`. | #1169 § Leave alone |
| Hardening written outside a build's review round (157 plan-less closed issues) | Not read; the criteria cover the listed rows only. Deferral `1169-hardening-outside-review-rounds-not-read`. | A later audit, declared in #1169 § Out of Scope |
| `bkit branches rebase` writes its `.rebase-failed` marker with no `try` / `catch` (`rebaseVerb`, `branches.ts:933-936`), so a failed write throws after the rebase was already refused | No success criterion, scenario line or matrix row names `bkit branches rebase`; Task 4 changes `writeSentinel`, which `rebaseVerb` does not call. Deferral `1169-rebase-verb-marker-write-throws-after-refusal`. | A follow-up that routes `rebaseVerb` through `writeSentinel` |
| `runTestFile` crashes with `EISDIR` when `$BKIT_TEST_REPORT` is a folder or link (`junit.ts:434`) | An accident crash in a function Task 3 does not touch; no criterion or matrix row needs it. Existing deferral `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434`. | Its existing deferral |

Not cut and not deferred, by decision `1169-bypass-only-hardening-goes-outside-party-guards-stay`: the outside-party guards (#947, #923, #922), #1079 tasks 21 and 27 and #1151 tasks 5, 10 and 11 (owner kept), host permission files, the "Not to be built" proposals, the word ceiling's terminal check, and the tasks the issue lists as already gone.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `tests base --out` symlink-swap and hard-link overwrite | `docs/deferrals.jsonl` `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-1081` | Task 3's write-target check | Close as obsolete under decision `1169-bypass-only-hardening-goes-outside-party-guards-stay`: only a planted link reaches it. |
| `verifyBoundCapture` checks `reports/` before normalising the path | `docs/deferrals.jsonl` `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-428` | Task 9 | Close as obsolete: only a hand-edited manifest reaches it (decision `1169-gate-capture-read-checks-shape-and-size-only`). |
| `readPriorDiagOutputs` crashes with `ENOTDIR` when an outbox parent is a file | `docs/deferrals.jsonl` `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-521` | Task 9 touches the same function | Keep deferred unless Task 9 moves the `lstat` inside the `try`; it is a crash, not hardening. |
| `__proto__`, `toString` or `constructor` keys in `.bkit/.env` crash `loadBkitEnv` | `docs/deferrals.jsonl` `1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-45` | Task 1's `loadBkitEnv` | Keep deferred: a crash on an odd key, unchanged by the cut. |
| A `.app` folder or non-executable file as `BKIT_ANTIGRAVITY_BIN` logs false success | `docs/deferrals.jsonl` `1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-67` | Task 1 makes `.bkit/.env` values reach `resolveBinaryPath` | Keep deferred; more likely to show now that the file's value is honoured, so a later small fix is worth it. |
| `runTestFile` crashes with `EISDIR` when `$BKIT_TEST_REPORT` is a folder or link | `docs/deferrals.jsonl` `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434` | Task 3 edits `junit.ts`, a different function | Keep deferred (`Out of Scope` row) unless the human folds it in: an accident crash, not hardening. |
| Empty `"url"` shadows `serverUrl` in an Antigravity MCP entry | `docs/deferrals.jsonl` `1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-detect-ts-146` | Task 2 edits `detect.ts` | Keep deferred: unrelated to links. |
| The folder check in `guardrails-shell.js` throws `EACCES` and the hook then allows the command (#1077 review item R1) | #1077 | Wave 4 files | Keep on #1077: an accident bug, not part of this cut (issue comment of 5 December 2026). |
| #1172 — Word agent instructions as what to do, not how a cheat would act (open) | `plan-related-issues.md` | `bkit-ship-conflict-resolve.md`, `.bkit/core/.bkit/workflows.md:45` and both word-ceiling numbers | Keep separate; whichever change lands second rebases and lowers the ceiling again. |
| #1173 — Skip GateGuard checklists on scratch files in tmp/ and outside the repo (open) | `plan-related-issues.md` | `guardrails-shell.js`, `guardrails-cmd.js`, `guardrails-tiers.js` (Tasks 6 and 7) and `.bkit/core/.bkit/providers.md` | Keep separate; order it before or after this change to avoid conflicts in the hook files. |
| #1171 — Use each host's own hard deny, with bkit's guard filling the gaps (open) | `plan-related-issues.md` | The guardrails parity tests and the deny table near Tasks 6 and 7 | Keep separate and order it. |
| #1067 — Engine writes the fix strategy and checks that code steps changed code (open) | `plan-related-issues.md` | `steps.ts`, `steps.test.ts`, `planned-test-lock.integration.test.ts` (Task 5) and the word ceiling | Keep separate; whichever change lands second rebases Task 5's test deletions. |
| #1012 — Project goals audit (open), findings other than A1 | `plan-related-issues.md` | Task 9 fixes finding A1 only | No change; its other findings stay with the audit. |
| #100, #1154, #1164, #1134, #964 (open) | `plan-related-issues.md` | None found at task level | None. |
| Outside-party guard in `gateguard-engine.js` | `docs/deferrals.jsonl` `787-show-authoring-rules-challenge-low-bkit-core-hooks-gateguard-engine-js-211` | Same hook family as Tasks 6 and 7, no shared file | None: decision `1169-bypass-only-hardening-goes-outside-party-guards-stay` keeps outside-party guards. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — applies. Untrusted input stays in scope under `Agents mean well`: the shell guard still parses every command an injected instruction could produce for the habit forms (Task 6, Task 7 keep their tests), and tip text still strips control characters and quotes odd server names from repository files (Task 2). The cut forms need an agent respelling a command on purpose, which `docs/security.md:276` already places out of scope.
- [ ] **PII** — not applicable: no new log field carries user data; Task 4's `sentinelError` names a repository path and an `errno` message.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — no new secret. Task 1 lets `.bkit/.env` keys (the user's own gitignored file) reach the launched editor again; the pre-push gate's unset of bkit tooling keys (#922, an outside-party guard) is unchanged.

Per `docs/security.md` and the `Threat model` rule: each removed check needed the agent to get around a guard on purpose or a hand edit of a private file; every check that an honest mistake, untrusted input or an outside party also triggers stays (decision `1169-bypass-only-hardening-goes-outside-party-guards-stay`).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` stay as they are.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-06) lists only patch and minor updates of dev tools (`vitest` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.95.0, `prettier` 3.9.10 → 3.10.1, `@types/node`, `vite`) and `cross-spawn` 7.0.6 → 7.1.2; none blocks the build. Toolchain: Node `v24.16.0` (engines `>=24`), pnpm `10.34.9` (matches `packageManager`).
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`. The plan adds no capability; each row keeps or merges an existing helper.
- [ ] **User Context:** every file the runbook names was opened in this session. No user information is missing; the three owner decisions are Q1 to Q3.
- [ ] **Project Context:** read `docs/decisions.jsonl` rows `1052-local-gate-evidence-bound-at-completion`, `1143-guard-stops-accidents-not-deliberate-bypass` and `922-pre-push-gate-env-unsets-bkit-env-keys`, and `docs/knowledge.jsonl` row `mcp-ci-envelope-does-not-bind-nested-provenance` (superseded for the MCP path by Task 8, see `Documentation Updates`).
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed in `Documentation Consultation`; the test strategy follows `docs/testing.md` (Unit and Integration tiers, colocated `*.test.ts` and `*.integration.test.ts`).
- [ ] **Prerequisite Plans:** #1177 — Build challenge: judge each finding against the plan's goal — must land before this plan's build starts (owner's run order on #1077). Commit `d437ec4c5` (the `Threat model` rule) is on `dev` and in this worktree's base.

### Conditional

- [ ] **Secrets & Env Vars:** no new secret. Task 1 changes which `.bkit/.env` keys reach a launched program; the file stays gitignored (`.gitignore:105`) and the user's own.
- [ ] **Schema State:** not a database. The run ledger fields in `docs/data-schema.md` (`localEvidence`, the gate-evidence manifest) keep their shape; Task 9 changes only how they are read.
- [ ] **Architecture & UI:** no new file and no UI. Topology is unchanged against `docs/architecture.md`.
- [ ] **Observability:** the marker change of Task 4 adds one log line and one output field for a failed marker write; Task 9 changes the diagnostics text `docs/observability.md:57` describes.
- [ ] **Deployments & Setup:** not applicable — no release, CI lane or branch behaviour changes.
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

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine and hook files change | `docs/architecture.md`, whole file (engine in `.bkit/core/engine/`, hooks in `.bkit/core/hooks/`, colocated tests) | covered | None; no new file, so no placement change. |
| technology | `docs/technology.md` | yes — TypeScript engine, CommonJS hooks, Vitest | `docs/technology.md`, whole file | covered | None. |
| security | `docs/security.md` | yes — the plan removes guard code | `docs/security.md` § secrets (line 152, the launcher denylist; line 154, the pre-push unset that stays) and § shell guard (line 276, "Accidents, not deliberate bypass") | partial | Line 152 describes the filter Task 1 removes; line 276 does not yet name an exported `GIT_DIR` / `GIT_WORK_TREE`, a command-set `TMPDIR` or `shred`. Tasks 1 and 7 update them. |
| testing | `docs/testing.md` | yes — tests are deleted, trimmed and added | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, line 68 (tampered capture wording), line 514 (`changedTests` approval), lines 724 and 726 (the changed-file gate runs the text ceiling test when a workflow or prompt changes; `lower` counts staged text only) | partial | Line 514 describes the approval Task 5 removes; line 68 the tamper checks Task 9 removes. Tasks 5 and 9 update them. Tasks 4 and 8 shrink the prompt and workflow word totals, so each lowers `scripts/gate/bkit-text-ceiling.json` and names `agent-text-ceiling.test.ts` in its `DONE WHEN`. |
| shipped instructions | `.bkit/instructions.md` | yes — Task 8 rewords a line it holds as a Local Instructions entry | `.bkit/instructions.md` `#### bkit-ship` (line 11310, the MCP facts line of `bkit-ship.md:706`) and the `bkit-ship-conflict-resolve` entries (line 12302, the Step 11 lead line) | partial | Task 8 updates the line 11310 entry and names `instructions-coverage.test.ts`; Task 4 changes only Step 11's fenced block, so the line 12302 entry stays. |
| data schema | `docs/data-schema.md` | yes — run ledger fields are read differently | `docs/data-schema.md` lines 43 (`localEvidence`), 52 (diagnostics), 62 (manifest "binds the formal row identity") | partial | Task 9 rewrites the read-side wording; the stored shape does not change. |
| observability | `docs/observability.md` | yes — diagnostics text and one new log line | `docs/observability.md:57` ("Missing, truncated, tampered or legacy captures ...") | partial | Task 9 updates line 57; Task 4's log line follows the existing `ctx.log` convention. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md`, searched for link, `.bkit/.env`, `rebase-failed` and gate-evidence entries | covered | No capability is added or renamed. Task 3 moves `publishTargetProblem` and Tasks 3, 5 and 9 delete engine symbols, so Task 10 refreshes the register with `pnpm bkit:graph:refresh`, which `bkit-graphify.sh check-at` checks in `.husky/pre-push` and CI. |
| decisions and knowledge | `docs/decisions.jsonl`, `docs/knowledge.jsonl` | yes — prior decisions on these checks | rows named under Pre-Flight § Project Context | covered | Knowledge row `mcp-ci-envelope-does-not-bind-nested-provenance` contradicts Task 8; see `Documentation Updates`. |
| workflow and prompt indexes | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md` | yes — a workflow and a prompt change | `.bkit/core/.bkit/workflows.md` lines 45 (§ Helper fallback accounting, the diagnostic's read of its bound `localEvidence` capture), 423 (gate log seal), 857 (`.rebase-failed`), 1833 (`tests green` row); `.bkit/core/.bkit/prompts.md:375` | partial | Tasks 4, 5, 8 and 9 update the rows they touch, per the `Index updates` rule. |
| providers | `.bkit/core/.bkit/providers.md` | yes — launcher | `.bkit/core/.bkit/providers.md:105` (binary override from `process.env` only) | partial | Task 1 rewrites it. |
| deployments | `docs/deployments.md` | no — no release, CI or branch change | none | none | None. |
| setup | `docs/setup.md` | no — `docs/setup.md:43` (create `.bkit/.env`) stays true | `docs/setup.md:43` | covered | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |

## Data Schema Integration

bkit has no database. Its stored records are the JSONL ledgers, the run's `status.jsonl` and the private outbox files `docs/data-schema.md` lists. No record changes shape: every field written today is still written, and the plan only stops some reads and one refusal.

### Data Schema Usage

- **Input (Read):** status `test-run` `localEvidence` (`id`, `manifest`; `sha256` is still written but no longer compared), the gate capture manifest `gate-evidence/{id}/manifest.json` (`id`, `rawLog`, `reports[].sealedRel`, `reports[].bytes`, `reports[].failures`, `reportsComplete`), diagnostic receipts `gate-diagnostics/{id}/receipts/*.json` (`output.repoRel`, `output.bytes`), status `step-done` `changedTests` (read as unapproved), the debug CI round row (`scope`, `failures`, verdict, `artifact`), and `.bkit/.env` keys.
- **Output (Write):** status `step-done` rows as today (`loosened` kept); the `.rebase-failed` marker file; the new `sentinelError` field in `bkit branches sync` JSON output (command output, not a stored record; `bkit branches rebase` writes its own marker and is unchanged).

### Data Schema Changes

- **MODIFY (wording only):** `docs/data-schema.md` row "Status `test-run` `localEvidence`" and row "Gate capture ..." — the manifest records the capture and its sizes; a later read checks the manifest's shape, the row's `id` and each file's kind and size, not a hash, resolved path or the row's fields. Task 9.
- **None** for stored fields: no field is added, removed or retyped.

## Reuse Inventory

The plan introduces no new capability and creates no file. Each row is an existing capability the plan keeps, trims or merges.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Merge `.bkit/.env` into a launched program's environment | `.bkit/core/engine/commands/launch.ts` | read `launch.ts` in full; `rg -n 'loadBkitEnv\|resolveBinaryPath' .bkit/core/engine` | `loadBkitEnv` and `resolveBinaryPath` in `launch.ts` — cover the merge and the lookup | EXTEND | Drop the filter; pass the merged env to `resolveBinaryPath` in `launchApp`. |
| Read a tips-check config file | `.bkit/core/engine/checks/tips/detect.ts` | read `detect.ts:1-70`, `:520-560`; `rg -n 'readJsonObject\|readText\|hasLocalKind' .bkit/core/engine/checks` | `readJsonObjectAt` in `detect.ts` (follows links, checks `isFile`); `statPath`, `readTextFile` in `.bkit/core/engine/shared/json.ts` | EXTEND | `readJsonObject` and `readText` read through `readJsonObjectAt` / `readTextFile` with a following `stat`; `resolveRepoRegularFile` and `hasLocalKind`'s link refusal go. |
| Clean tip text of control characters and quote odd keys | `.bkit/core/engine/checks/tips/catalogue.ts` | read `catalogue.ts:140-210`; `rg -n 'isUnsafeTipCodePoint\|stripUnsafeTipChars' .bkit/core/engine` | `stripUnsafeTipChars`, `formatCodexMcpTableRef` | EXTEND | Keep both; `isUnsafeTipCodePoint` keeps `< 0x20`, `0x7f-0x9f` and the line and paragraph separators `0x2028` and `0x2029` only. |
| Check a write target for `bkit tests run` and `bkit tests base` | `.bkit/core/engine/commands/workflow/junit.ts` | read `tests.ts:372-490`, `tests-base.ts:905-1025`, `junit.ts:225-330`; `rg -n 'publishTargetProblem\|assertSafeWriteTarget\|checkoutRelativeFor' .bkit/core/engine` | `publishTargetProblem` (`tests.ts`), `assertSafeWriteTarget` (`tests-base.ts`), `checkoutRelPath` / `resolveSegments` / `resolvePreservingLeaf` (`junit.ts`) | EXTEND | Move `publishTargetProblem` into `junit.ts` and export it; both files call it; `assertSafeWriteTarget` and both containment helpers are deleted (decision `1169-one-write-target-check-lives-in-junit-ts`). |
| Read JUnit reports from a folder | `.bkit/core/engine/commands/workflow/junit.ts` | read `junit.ts:110-145`, `:285-330` | `reportFailures`, `listContainedXmlFiles` | EXTEND | Keep the `lstat` skips; drop the `realpathSync` comparisons. |
| Write the `.rebase-failed` marker | `.bkit/core/engine/commands/workflow/branches.ts` | read `branches.ts:2466-2600`; `rg -n 'writeSentinel\|resolveSentinelPath\|clearSentinel\|sentinelSafeParent' .bkit/core/engine` | `resolveSentinelPath`, `writeSentinel`, `clearSentinel`, `sentinelSafeParent` | EXTEND | Keep `resolveSentinelPath`'s inside-the-repository check on the resolved path and its not-a-folder-ancestor and not-a-file-leaf refusals; `writeSentinel` becomes `mkdirSync({ recursive: true })` plus `writeFileSync` and returns the error text; `sentinelSafeParent` goes. |
| Decide whether a planned test's recorded change is approved | `.bkit/core/engine/commands/workflow/tests.ts` | read `tests.ts:800-1260`, `:1320-1430`, `:4430-4760`; `rg -n 'changedTestItemMatches\|decisionCommitAllowed\|decisionApprovalRowIndex\|buildChangedTestApprovals\|LockApprovalContext' .bkit/core/engine` | `lockBaselines` and the four approval helpers | EXTEND | `lockBaselines` treats every `changedTests` record as unapproved; the approval helpers and what only they use go. |
| Refuse misuse of `bkit steps done` / `bkit steps finish` | `.bkit/core/engine/commands/workflow/steps.ts` | read `steps.ts:860-875`, `:1505-1680`, `:1870-1885`, `:1925-1960`, `:2070-2235`, `:2545-2600` | the 6-line `steps done` refusal, `requireCanonicalPlanPath`, `requireUnprovenOrLoosenedPlanTests`, `verifyRowLoosened`, `fieldExtras` | EXTEND | Keep the 6-line refusal, the managed-run verify refusal (Q1) and a `--plan` exists check (Q2); cut the rest. |
| Judge a shell command's place and wrappers | `.bkit/core/hooks/guardrails-cmd.js` | read `guardrails-cmd.js:20-100`, `:365-520`, `:640-840`; `git show 91547217b:.bkit/core/hooks/guardrails-shell.js` lines 231-232 | `stripCommandPrefix`, `commandPlaces`, `shellCommands`, the earlier two-line `env -S` lookup | EXTEND | Restore the two-line lookup in `shellCommands`; cut `envSplitValue`, `envSplitScript`, `tmpdirValue`, the `gitEnv` / `tmpdir` state and the long-option and `shred` entries. |
| Split a shell command into words | `.bkit/core/hooks/shell-lex.js` | read `shell-lex.js:40-130`, `:225-320`, `:400-425` | the `$'...'` branch of the lexer | EXTEND | Keep reading `$'...'` as one word that skips `\'`; cut `ANSI_C_SIMPLE`, `decodeAnsiCEscape`, `decodeAnsiCQuote`, `scanParamExpansion` and the `$"..."` decode. |
| Check a status file is inside the checkout | `.bkit/core/engine/commands/lib.ts` | read `lib.ts:675-730`, `status.ts:715-745`; `rg -n 'resolvesInside' .bkit/core/engine` | `resolvesInside` (callers `lib.ts:720`, `:798`) | EXTEND | Stop following a leaf link, and resolve the checkout top and the status file's folder the same way so a linked checkout alias still matches; keep the outside-checkout and nested-worktree rejection; `status.ts` drops its link refusal. |
| Validate MCP CI facts at the merge gate | `.bkit/core/engine/commands/workflow/runs.ts` | read `runs.ts:2455-2515`, `bkit-ship.md:706` | `validRun` and the job check | EXTEND | Drop the repository, `html_url` and `run_url` comparisons; keep id, `head_sha`, `head_branch`, workflow, job `run_id` and `head_sha`. |
| Read a sealed local gate capture | `.bkit/core/engine/commands/workflow/tests-base.ts` | read `tests-base.ts:200-300`, `:340-480`, `:505-660` | `verifyBoundCapture`, `readPriorDiagOutputs`, `recordDiagOutputReceipt`, `verifyProvenanceOutput`, `isSafeRegularCheckoutFile` | EXTEND | Keep shape, `id` and size checks; cut the hash, resolved-path, extra-XML, executable-bit and `manifestMatchesReceipt` checks. |

No `NEW` row: every search found the capability already in the named file.

## Architecture & Component Changes

Every change is a removal or a trim inside an existing file. No file is created or deleted, and no command, flag or exit code is renamed. Each `Supersession Inventory` `DELETE` row is a symbol inside a file that stays, so it is listed inside that file's `[MODIFY]` entry and in the task's `DELETE:` fields; there is no `[DELETE]` entry. Each engine edit lands with `pnpm build` and `dist/` in the same commit; each hook, prompt, workflow and `.bkit/core/.bkit/*` edit is re-rendered into the host copies by `pnpm tsx .bkit/core/engine/cli.ts upgrade` once, in Task 10.
**Ledger rows:** `1169-bypass-only-hardening-goes-outside-party-guards-stay`, `1169-legacy-changedtests-records-always-unapproved`, `1169-launcher-passes-every-bkit-env-key-shell-wins`, `1169-gate-capture-read-checks-shape-and-size-only`, `1169-shell-guard-drops-exported-git-env-command-tmpdir-and-shred`, `1169-mcp-ci-facts-match-head-workflow-and-jobs-only`, `1169-marker-write-failure-reported-in-output`, `1169-steps-keeps-plan-exists-and-managed-verify-refusal`, `1169-one-write-target-check-lives-in-junit-ts`, `1169-challenge-step-and-reviewer-trust-belong-to-883`, `1169-goals-audit-a4-a5-and-build-on-host-stay-on-1012`, `1169-1077-follow-ups-r4-r12-need-typed-by-habit-test`, `1169-leave-alone-bypass-only-rows-too-small`, `1169-hardening-outside-review-rounds-not-read`, `1169-rebase-verb-marker-write-throws-after-refusal`, `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434`

### Database Migrations

None — bkit has no database, and no stored record changes shape (`Data Schema Integration`).

### Launcher (wave 1, #1120)

#### [MODIFY] `.bkit/core/engine/commands/launch.ts`

- **Existence Check:** the file exists (215 lines, read in full).
- Delete `BLOCKED_DOTENV_KEYS`, `BLOCKED_DOTENV_PREFIXES` and `isBlockedDotenvKey`; `loadBkitEnv` keeps "a non-empty shell value wins".
- `launchApp` loads the merged environment first and calls `resolveBinaryPath(app, env)` with it.
- Rewrite the doc comment that names the filter. Decision `1169-launcher-passes-every-bkit-env-key-shell-wins`.

### Tips check (wave 1, #1123)

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.ts`

- **Existence Check:** the file exists (844 lines).
- `readJsonObject` and `readText` read the file with a following `stat` (as `readJsonObjectAt` does); delete `resolveRepoRegularFile`. `hasLocalKind` follows links and keeps the kind test. Delete `isSafePluginDirName` and its use in `antigravityPluginMcpServers`. Keep the crash guards (unreadable file, link loop, folder at a file path).

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

- **Existence Check:** the file exists.
- `isUnsafeTipCodePoint` keeps `< 0x20`, `0x7f-0x9f` and the line and paragraph separators (`code === 0x2028 || code === 0x2029`), and drops the right-to-left code points (`0x061c`, `0x200e`, `0x200f`, `0x202a-0x202e`, `0x2066-0x2069`). `stripUnsafeTipChars`, `stripUnsafeTipPath` and `formatCodexMcpTableRef` stay.

### Test-gate write targets and report readers (wave 1, #1052)

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts`

- **Existence Check:** the file exists.
- Receives `publishTargetProblem` from `tests.ts`, exported, without the in-checkout linked-ancestor walk; the checkout-root test compares `resolvePreservingLeaf(target)` with `resolveSegments(top, false)`. `reportFailures` and `listContainedXmlFiles` drop their `realpathSync` comparisons and keep the `lstat` skips. `resolveSegments`, `resolvePreservingLeaf` and `checkoutRelPath` stay (#1052 tasks 9, 10 and 12). Decision `1169-one-write-target-check-lives-in-junit-ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** the file exists (4910 lines).
- Delete `checkoutRelativeForContainment` and `publishTargetProblem` (moved); `assertPublishTargetSafe` and `assertStatusTargetSafe` call the `junit.ts` export. Wave 3 and wave 6 changes to this file are listed below.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- **Existence Check:** the file exists (1264 lines).
- Delete `checkoutRelativeForOutContainment` and `assertSafeWriteTarget`; its five callers throw `CommandError(EXIT.USAGE, problem)` from the shared `publishTargetProblem`. Wave 6 changes are listed below.

### Rebase marker (wave 2, #1104)

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** the file exists.
- `resolveSentinelPath` keeps the empty, NUL, checkout-root and outside-the-repository refusals and its absolute-path mapping through a linked checkout root. The outside-the-repository refusal compares the resolved path: the real path of the nearest existing ancestor, with a leaf link followed. The not-a-folder-ancestor and not-a-file-leaf refusals stay at usage exit 2 as accident guards; only the refusal of in-repository linked folders and the `.git` segment check go. Delete `sentinelSafeParent`. `clearSentinel` removes a regular file inside the repository. `writeSentinel` becomes `mkdirSync(dirname, { recursive: true })` plus `writeFileSync(path, "")` and returns `null` or the error text; each caller emits `sentinelError` and logs one line when it is not `null` (Q3). Decision `1169-marker-write-failure-reported-in-output`.

#### [MODIFY] `.bkit/core/prompts/bkit-ship-conflict-resolve.md`

- **Existence Check:** the file exists.
- Step 11's 14-line fenced shell block becomes `mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"`. The lead line "Write the `.rebase-failed` sentinel file:" stays word for word, because `.bkit/instructions.md:12302` holds it as a Local Instructions entry. Index row `.bkit/core/.bkit/prompts.md:375` is re-read and updated in the same change.

#### [MODIFY] `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** the file exists (`prompts` 79615, `workflows` 56709).
- Task 4 lowers `prompts.ceiling` and Task 8 lowers `workflows.ceiling` to the on-disk totals `pnpm bkit:text:ceiling check` names; each `reason` stays (the record `pnpm bkit:text:ceiling lower` writes once the edits are staged; see the word ceiling assumption).

### Planned-test lock and step records (wave 3 and #914)

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- Delete `changedTestItemMatches`, `decisionCommitAllowed`, `decisionApprovalRowIndex`, `buildChangedTestApprovals`, `LockApprovalContext` and the constants only they use (`ACCEPTED_DECISION`, `ITEM_BODY_STOP`, `TEST_FILE_SPAN` if nothing else reads them). `lockBaselines` drops its `approval` parameter and treats every `changedTests` record as unapproved; a non-list value is read as no record. Delete the `uncommitted` skip in `requireOpenPlanTestsStep` (#1062 tasks 2 and 9). Delete the `changed` list and output field of `tests green`, the `changed` entry of the verb's describe output (`tests.ts:4472-4473`), and reword the detail text that names "CHANGED_TESTS decision". `.bkit/core/.bkit/cli.md` names no `changed` field, so `pnpm cli:sync` has nothing to change for it. Decision `1169-legacy-changedtests-records-always-unapproved`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists (3071 lines).
- Delete `verifyRowLoosened`, `realpathNative`, `canonicalPath`, `requireUnprovenOrLoosenedPlanTests` and the comparisons of `requireCanonicalPlanPath`, keeping a "does not exist / must be a file" check on `--plan` (Q2). The `build-plan-verify` branch of `steps done` keeps only its managed-run refusal (Q1). The code-step finish takes `runPlanPath(statusAbs)` without `canonicalPath`. `fieldExtras` drops its `changedTests=` refusal (#914). The 6-line `steps done` refusal for the tests and code steps stays. Decision `1169-steps-keeps-plan-exists-and-managed-verify-refusal`.

### Shell guard (wave 4, #1006 and `d790a31e5`)

#### [MODIFY] `.bkit/core/hooks/guardrails-cmd.js`

- **Existence Check:** the file exists (888 lines).
- `VALUE_OPTIONS`: delete the long-option entries of the wrappers (`sudo`, `env`, `timeout` and the like) and the `shred` row; keep the `pnpm`, `npm` and `bun` rows. Delete `envSplitValue`, `envSplitScript` and the `eval --` branch; `shellCommands` gets back the two-line `env -S` lookup from `91547217b:.bkit/core/hooks/guardrails-shell.js:231-232`. Delete `tmpdirValue`, the `tmpdir` parameter of `tempFolder` and `freshFolder`, and the `gitEnv` and `tmpdir` state in `commandPlaces`. Decision `1169-shell-guard-drops-exported-git-env-command-tmpdir-and-shred`.

#### [MODIFY] `.bkit/core/hooks/shell-lex.js`

- **Existence Check:** the file exists (548 lines).
- Keep about 10 lines that read `$'...'` as one quoted word and skip `\'`; delete `ANSI_C_SIMPLE`, `decodeAnsiCEscape`, `decodeAnsiCQuote`, the `$"..."` decode and `scanParamExpansion` with its call.

#### [MODIFY] `.bkit/core/hooks/guardrails-tiers.js`

- **Existence Check:** the file exists.
- `tierHits` stops passing `gitEnv`; `gitTarget` drops `at.gitEnv` and keeps the `GIT_PLACE_ASSIGN` prefix check on the command itself.

#### [MODIFY] `.bkit/core/hooks/guardrails-shell.js`

- **Existence Check:** the file exists.
- `REMOVERS` loses `shred`.

### Older builds (wave 5, #860, #842, #914, #916, #787)

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists.
- `bkit status invocation` drops the "is a symbolic link" refusal for `--file`; the `realFile` / `ownerTop` containment stays.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** the file exists.
- `resolvesInside` stops following a leaf link: it resolves the checkout top and the status file's folder the same way and keeps the file name as given, so a linked `status.jsonl` inside the checkout is accepted and a checkout named through a linked alias (`/tmp` and `/private/tmp` on macOS) still matches. Its outside-checkout and nested-worktree rejection stays (callers `lib.ts:720`, `:798`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/runs.ts`

- **Existence Check:** the file exists.
- `validRun` drops the `repository.full_name`, `head_repository.full_name` and `html_url` comparisons; the job check drops `run_url`. Decision `1169-mcp-ci-facts-match-head-workflow-and-jobs-only`.

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** the file exists.
- Step 10 sub-step 1 (line 706) stops requiring `repository.full_name`, `head_repository.full_name`, `html_url` and `run_url` in the facts file. The `.bkit/core/.bkit/workflows.md` row for that step is re-read and updated in the same change. `.bkit/instructions.md:11310` holds line 706 as a Local Instructions entry, so it follows the new wording in the same change.

#### [MODIFY] `.bkit/core/engine/install/modules/index.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

- Delete the "bkit tests jump through a symlinked .codex folder" describe (lines 1249-1279), the "judges a dense 250 KiB command in linear time" test and the `adviseCpu` helper (#916 task 13, #787 task 27).

### Sealed gate evidence (wave 6, #1012 finding A1)

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- `verifyBoundCapture` keeps the outbox and evidence folder kind checks, the manifest shape, `manifest.id === ref.id`, each sealed file's kind and recorded size, the `reports/` prefix and the per-report failure match; it drops the `realpathSync` comparisons, the manifest `sha256` check, the file hash check in `verifySealedFile`, the extra-XML scan and the `manifestMatchesReceipt` call. Delete `manifestMatchesReceipt` and what only it uses. `readPriorDiagOutputs` drops its `realpathSync` comparisons (it has no executable-bit or size check); `recordDiagOutputReceipt` drops its `realpathSync` comparisons and executable-bit test; `verifyProvenanceOutput` keeps the size check and drops the executable-bit, resolved-path and hash checks; `isSafeRegularCheckoutFile` keeps "a regular file". The write side (capture, manifest, receipt `sha256`) is unchanged. Decision `1169-gate-capture-read-checks-shape-and-size-only`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- `helperSnapshot` keeps `!stat.isFile()` and drops the `isSymbolicLink()` and `nlink !== 1` tests.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- The debug CI round finish keeps its verdict, failures, scope and artifact match against the row and drops the 11-line re-read that ends in "CI evidence artifact identity mismatch".

### Docs (every wave)

#### [MODIFY] `CHANGELOG.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`

- Rows in `Documentation Updates`; each task updates the docs its cut touches.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

Each row is a symbol or block the runbook deletes from a file that stays. Most are cuts with no replacement, and `Replaced by` names what still runs; the merged near-copies leave one survivor each. Nothing is `RETAIN-WITH-REASON`.

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `BLOCKED_DOTENV_KEYS`, `BLOCKED_DOTENV_PREFIXES` and `isBlockedDotenvKey` in `.bkit/core/engine/commands/launch.ts` | nothing: `loadBkitEnv` merges every key and a non-empty shell value wins | DELETE | The filter only stopped a repository's own `.bkit/.env` from reaching its own launched program (Task 1, decision `1169-launcher-passes-every-bkit-env-key-shell-wins`). |
| `resolveRepoRegularFile` and `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts` | a following `stat` read in `readJsonObject` and `readText`, as `readJsonObjectAt` does; every plugin folder is listed | DELETE | The link walk and the name allowlist hid honest linked configs and plugin folders (Task 2). |
| `assertSafeWriteTarget` in `.bkit/core/engine/commands/workflow/tests-base.ts` | `publishTargetProblem` exported from `.bkit/core/engine/commands/workflow/junit.ts` | DELETE | Near-copy; one write-target check serves both commands (Task 3). |
| `publishTargetProblem` in `.bkit/core/engine/commands/workflow/tests.ts` | the same check exported from `.bkit/core/engine/commands/workflow/junit.ts`, without the in-checkout walk | DELETE | Moved, so both commands call one copy (Task 3, decision `1169-one-write-target-check-lives-in-junit-ts`). |
| `checkoutRelativeForContainment` in `.bkit/core/engine/commands/workflow/tests.ts` and `checkoutRelativeForOutContainment` in `.bkit/core/engine/commands/workflow/tests-base.ts` | the checkout-root test inside `publishTargetProblem`, using `resolveSegments` and `resolvePreservingLeaf` in `.bkit/core/engine/commands/workflow/junit.ts` | DELETE | After the walk goes, they only serve the root test (Task 3). |
| `sentinelSafeParent` in `.bkit/core/engine/commands/workflow/branches.ts` | `mkdirSync(dirname, { recursive: true })` plus `writeFileSync` in `writeSentinel` | DELETE | The per-segment walk defended a gitignored path inside the repository (Task 4, decision `1169-marker-write-failure-reported-in-output`). |
| `changedTestItemMatches`, `decisionCommitAllowed`, `decisionApprovalRowIndex`, `buildChangedTestApprovals` and `LockApprovalContext` in `.bkit/core/engine/commands/workflow/tests.ts` | nothing: `lockBaselines` treats every `changedTests` record as unapproved | DELETE | The approval matching only defended against forged decision rows (Task 5, decision `1169-legacy-changedtests-records-always-unapproved`). |
| `verifyRowLoosened`, `realpathNative`, `canonicalPath` and `requireUnprovenOrLoosenedPlanTests` in `.bkit/core/engine/commands/workflow/steps.ts` | `requirePlanFile`, the "does not exist / must be a file" check on `--plan`, and the managed-run refusal of `steps done` | DELETE | They only defended against forged step rows and crafted plan paths (Task 5, decision `1169-steps-keeps-plan-exists-and-managed-verify-refusal`). |
| The 14-line marker shell block in `.bkit/core/prompts/bkit-ship-conflict-resolve.md` Step 11 | one `mkdir -p ... && touch ...` line | DELETE | Same outcome; the walk defended a gitignored path (Task 4). |
| The long `env -S` handling (`envSplitValue`, `envSplitScript`) in `.bkit/core/hooks/guardrails-cmd.js` | the earlier two-line `env -S` lookup | DELETE | Agents type the short form (Task 6). |
| `ANSI_C_SIMPLE`, `decodeAnsiCEscape`, `decodeAnsiCQuote` and `scanParamExpansion` in `.bkit/core/hooks/shell-lex.js` | the `$'` branch that reads one quoted word and skips `\'` | DELETE | Decoding escapes and scanning nested `${...}` only caught deliberate disguises (Task 6). |
| `tmpdirValue` in `.bkit/core/hooks/guardrails-cmd.js` | nothing: a `mktemp -d` folder always counts as made in the session's own temp folder | DELETE | A command-set `TMPDIR` is a deliberate bypass, not an accident (Task 7, decision `1169-shell-guard-drops-exported-git-env-command-tmpdir-and-shred`). |
| `manifestMatchesReceipt` in `.bkit/core/engine/commands/workflow/tests-base.ts` | the shape, `id`, kind and size checks `verifyBoundCapture` keeps | DELETE | The field-by-field receipt match only detected tampering with the sealed capture (Task 9, decision `1169-gate-capture-read-checks-shape-and-size-only`). |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | Row `mcp-ci-envelope-does-not-bind-nested-provenance` says each MCP run's repository and every job's `run_url` must be validated; decision `1169-mcp-ci-facts-match-head-workflow-and-jobs-only` narrows it. No runbook task writes a ledger row: after Task 8 lands, `@bkit-utility-update-knowledge` (or the owner) appends the same-key corrected or `SUPERSEDED` row against Task 8's code. Gate 4's `Ledger follow-up` box tracks it. |
| `docs/deferrals.jsonl` | The issue closes `1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2507` with the cut. No runbook task writes a ledger row: after Task 4 lands, `@bkit-utility-update-deferrals` (or the owner) appends the same-key `CLOSED` row with Task 4's commit in `references`. Gate 4's `Ledger follow-up` box tracks it. |
| `docs/decisions.jsonl` | Nine decision keys written at plan time (eleven rows: `1169-one-write-target-check-lives-in-junit-ts` and `1169-marker-write-failure-reported-in-output` each have a same-key update), including the principle row the issue's "Last task" asks for. `docs/deferrals.jsonl` holds the `Exempt` rows of `Out of Scope`. All keys are on the `**Ledger rows:**` line. |
| `.bkit/instructions.md` | Line 11310, the `bkit-ship` Local Instructions entry for `bkit-ship.md:706`, follows Task 8's wording. |
| `docs/capabilities.md` | Refreshed by `pnpm bkit:graph:refresh` in Task 10 after the engine symbol moves and deletions. |
| `docs/architecture.md` | None — no topology change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | Rows "Status `test-run` `localEvidence`" (line 43) and "Gate capture ..." (line 62): a later read checks shape, `id`, kind and size only (Task 9). |
| `docs/design.md` | None — no UI. |
| `docs/testing.md` | Line 514: persisted `changedTests` records are never approved (Task 5). Line 68 and the diagnose paragraph: the capture is checked for shape and size, not tamper (Task 9). |
| `docs/observability.md` | Line 57: "Missing, truncated, tampered or legacy captures ..." loses "tampered" and the executable-file exemption wording (Task 9). |
| `docs/security.md` | Line 152: the launchers pass every `.bkit/.env` key with the shell winning (Task 1). Line 276 "Accidents, not deliberate bypass": add an exported `GIT_DIR` or `GIT_WORK_TREE`, a `TMPDIR` the command sets, `shred`, long wrapper options and ANSI-C escapes (Task 7). Line 154 (pre-push unset) stays. |
| `.bkit/core/.bkit/providers.md` | Line 105: binary override read from the merged environment; no filter (Task 1). |
| `.bkit/core/.bkit/prompts.md` | Row `bkit-ship-conflict-resolve` (line 375), re-read and kept accurate (Task 4). |
| `.bkit/core/.bkit/workflows.md` | Line 857 (`.rebase-failed` sentinel, Task 4), line 1833 (`tests green` "unapproved baseline change", Task 5), line 45 (§ Helper fallback accounting: the diagnostic's read of its bound `localEvidence` capture and "missing or tampered captures", Task 9; line 423, the seal side, is re-read only), and the ship Step 10 row (Task 8). |
| `CHANGELOG.md` | `[Unreleased]`: rewrite line 15 (launchers) and line 40 (`.rebase-failed`) and remove the line 55 upgrade note (Task 1, Task 4); one `Changed` line each for Tasks 2, 3, 5, 6 and 7, 8 and 9 where the behaviour shipped in 6.1 or 6.2, and a rewrite of the existing `[Unreleased]` line where it never shipped. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | No stored record changes shape, so an older bkit reads every record this build writes. |
| **Code** | `git revert {COMMIT}` per wave commit (Task 6 and Task 7 share the wave 4 commit). | Revert re-adds the guard code and its tests; re-run `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` so `dist/` and the host copies follow. |
| **Risk window** | None — local CLI and hooks; a consumer gets the change on `bkit upgrade`. | Hook copies change only when `bkit upgrade` runs. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Two groups of five tasks, in build order: engine cuts first (waves 1 to 3 and #914), then the shell guard, the older builds, the sealed evidence and the re-render. Each task finds its cuts by symbol name, deletes the tests that only exercised removed code, keeps every kept check's test passing, runs `pnpm build` and stages `dist/` with its engine edits, and adds its `CHANGELOG.md` line. Integration shape (advice, not a gate): one commit per wave, with Tasks 6 and 7 in one wave 4 commit; one PR for all tasks is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine cuts that restore honest setups and drop forged-record checks

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Pass every `.bkit/.env` key to the launched program and resolve `BKIT_*_BIN` from the merged environment (wave 1, #1120 tasks 4, 6, 7)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: line 152, the launcher paragraph
  - **READ:** `.bkit/core/engine/cli.test.ts`: the test near line 581 that stubs `BKIT_ANTIGRAVITY_BIN` in the shell and expects "antigravity binary not found" (stays valid: the shell wins)
  - **DELETE:** `BLOCKED_DOTENV_KEYS` in `.bkit/core/engine/commands/launch.ts`: the blocked key list of the filter
  - **DELETE:** `BLOCKED_DOTENV_PREFIXES` in `.bkit/core/engine/commands/launch.ts`: the blocked prefix list of the filter
  - **DELETE:** `isBlockedDotenvKey` in `.bkit/core/engine/commands/launch.ts`: the filter function
  - **UPDATE:** `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts`: merge every key, a non-empty shell value wins; doc comment names no filter
  - **UPDATE:** `launchApp` in `.bkit/core/engine/commands/launch.ts`: load the merged environment, then call `resolveBinaryPath(app, env)` with it
  - **UPDATE:** `.bkit/core/engine/commands/launch.test.ts`: delete the describe "launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening" (line 571, five tests); add the three tests below and the empty-shell-value test named in `DONE WHEN`; keep "process.env (baseEnv) wins over file value for same key"
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: line 105, binary override read from the merged environment, no filter
  - **UPDATE:** `docs/security.md`: line 152, the launchers pass every `.bkit/.env` key with the shell winning
  - **UPDATE:** `CHANGELOG.md`: rewrite `[Unreleased]` line 15 (launchers) and remove the line 55 upgrade note
  - **DONE WHEN:** `rg -n 'BLOCKED_DOTENV|isBlockedDotenvKey' .bkit/core CHANGELOG.md docs/security.md` prints nothing; `launchApp` passes the merged environment to `resolveBinaryPath`; `launch.test.ts` (the three tests below, "process.env (baseEnv) wins over file value for same key" and a `loadBkitEnv applies the .bkit/.env value of a key the shell sets to an empty string` test included) and `cli.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env` fails on "HTTPS_PROXY", `NODE_EXTRA_CA_CERTS`, `GIT_AUTHOR_NAME` and `NPM_CONFIG_REGISTRY` being dropped from the merged environment
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins` fails on the launcher ignoring the file's value and reporting "binary not found" at the default path
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env` fails on the message naming the default program path instead of the "/missing/Cursor" path the file sets

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Read linked tips-check configs like regular files, list every plugin folder, and drop the right-to-left scrub (wave 1, #1123 tasks 11 part, 12, 13 part, 15)
  - **READ:** `docs/architecture.md`: checks placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: untrusted repository text in tips
  - **READ:** `readJsonObjectAt` in `.bkit/core/engine/checks/tips/detect.ts`: the model for a following read
  - **DELETE:** `resolveRepoRegularFile` in `.bkit/core/engine/checks/tips/detect.ts`: the in-repository link walk
  - **DELETE:** `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts`: the plugin-name allowlist
  - **UPDATE:** `readJsonObject` in `.bkit/core/engine/checks/tips/detect.ts`: read with a following `stat` and tolerate a missing or unreadable file
  - **UPDATE:** `readText` in `.bkit/core/engine/checks/tips/detect.ts`: read with a following `stat` and tolerate a missing or unreadable file
  - **UPDATE:** `hasLocalKind` in `.bkit/core/engine/checks/tips/detect.ts`: follow links; keep the kind test and the crash guards
  - **UPDATE:** `antigravityPluginMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: follow links and drop the `isSafePluginDirName` call; keep the crash guards
  - **UPDATE:** `isUnsafeTipCodePoint` in `.bkit/core/engine/checks/tips/catalogue.ts`: keep `< 0x20`, `0x7f-0x9f` and the line and paragraph separators (`code === 0x2028 || code === 0x2029`), drop the right-to-left code points
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: drop the symlink case of "skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink"; delete "listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd"; keep "fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml" and the root-user guard (lines 31-34); add the two tests below and the dangling-link test named in `DONE WHEN`
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: delete "codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names"; keep "mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes"
  - **UPDATE:** `CHANGELOG.md`: one line for linked configs and plugin folder names
  - **DONE WHEN:** `rg -n 'resolveRepoRegularFile|isSafePluginDirName|0x202e|0x2066' .bkit/core/engine/checks` prints nothing; `detect.test.ts` (a `treats a linked config file whose target is missing as absent without crashing` test included, which holds before and after the cut) and `catalogue.test.ts` pass, the kept sanitising and crash-guard tests included; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `reads a symlinked .mcp.json and a config under a symlinked folder` fails on the linked `.mcp.json` counting as absent, so its "serena" server is missing from the listed servers
    - `.bkit/core/engine/checks/tips/detect.test.ts` `lists a plugin folder whose name has a space or a leading dot` fails on the name allowlist skipping the folder

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** One write-target check for `bkit tests run` and `bkit tests base` with no linked-ancestor walk, and report readers without resolved-path comparisons (wave 1, #1052 tasks 6, 11, 13, 15, 16, 17)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: § shell guard, "Accidents, not deliberate bypass"
  - **READ:** `resolveSegments` in `.bkit/core/engine/commands/workflow/junit.ts`: a kept linked-checkout helper (#1052 task 9)
  - **READ:** `resolvePreservingLeaf` in `.bkit/core/engine/commands/workflow/junit.ts`: a kept linked-checkout helper (#1052 task 10)
  - **READ:** `checkoutRelPath` in `.bkit/core/engine/commands/workflow/junit.ts`: a kept linked-checkout helper (#1052 task 12)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: export `publishTargetProblem` moved from `tests.ts`, without the in-checkout walk; its checkout-root test compares `resolvePreservingLeaf(target)` with `resolveSegments(top, false)`
  - **UPDATE:** `reportFailures` in `.bkit/core/engine/commands/workflow/junit.ts`: drop the `realpathSync` comparisons, keep the `lstat` skips
  - **UPDATE:** `listContainedXmlFiles` in `.bkit/core/engine/commands/workflow/junit.ts`: drop the `realpathSync` comparisons, keep the `lstat` skips
  - **DELETE:** `checkoutRelativeForContainment` in `.bkit/core/engine/commands/workflow/tests.ts`: replaced by the checkout-root test of the `junit.ts` export
  - **DELETE:** `publishTargetProblem` in `.bkit/core/engine/commands/workflow/tests.ts`: replaced by the `junit.ts` export
  - **UPDATE:** `assertPublishTargetSafe` in `.bkit/core/engine/commands/workflow/tests.ts`: call the `junit.ts` export; keep "does not exist (a test-run row never starts a log)"
  - **UPDATE:** `assertStatusTargetSafe` in `.bkit/core/engine/commands/workflow/tests.ts`: call the `junit.ts` export
  - **DELETE:** `checkoutRelativeForOutContainment` in `.bkit/core/engine/commands/workflow/tests-base.ts`: a near-copy
  - **DELETE:** `assertSafeWriteTarget` in `.bkit/core/engine/commands/workflow/tests-base.ts`: a near-copy
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: the five former `assertSafeWriteTarget` callers throw `CommandError(EXIT.USAGE, problem)` from the shared check
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: remove the linked-ancestor refusal cases from "refuses to overwrite symlink targets at log or artifact paths during tests run", "refuses to overwrite a symlink target at --out", "refuses to append to symlinked status file targets during tests run" and "refuses to overwrite symlink targets under the base rerun log directory"; keep their leaf, folder and root cases and "verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias"
  - **UPDATE:** `CHANGELOG.md`: one line for paths under linked folders
  - **DONE WHEN:** `rg -n 'refusing to traverse symlinked|checkoutRelativeFor|assertSafeWriteTarget' .bkit/core/engine` prints nothing; `publishTargetProblem` exists once, exported from `junit.ts`; `reportFailures` and `listContainedXmlFiles` call no `realpathSync`; `junit.test.ts` ("inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories", "reportFailures skips live and dangling symlinked xml files while preserving recursive order", "checkoutRelPath resolves symlinked directories before checking checkout containment"), `tests.test.ts`, `tests-base.test.ts` and `tests-base.integration.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals` fails on the run being refused with "refusing to traverse symlinked directory inside checkout"
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base accepts --out under a linked folder and keeps its accident refusals` fails on the path being refused with "refusing to traverse symlinked"

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Write the `.rebase-failed` marker with a plain inside-the-repository write and report a failed write (wave 2, #1104 tasks 7 to 10)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: private outbox and gitignored paths
  - **READ:** `docs/observability.md`: logging convention for the new line
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: lines 275, 432, 466 and 473 (the `--sentinel` routes stay as they are)
  - **READ:** `.bkit/core/workflows/bkit-build.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **READ:** `.bkit/core/workflows/bkit-design.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: its `branches rebase --sentinel` lines (no route changes; `Contract changes` rule)
  - **DELETE:** `sentinelSafeParent` in `.bkit/core/engine/commands/workflow/branches.ts`: the per-segment walk
  - **UPDATE:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts`: keep the empty, NUL, checkout-root and outside-the-repository refusals and the linked-root mapping; the outside-the-repository refusal compares the real path of the nearest existing ancestor, with a leaf link followed; keep the not-a-folder-ancestor and not-a-file-leaf refusals at usage exit 2; drop only the refusal of in-repository linked folders and the `.git` segment check
  - **UPDATE:** `writeSentinel` in `.bkit/core/engine/commands/workflow/branches.ts`: `mkdirSync(dirname, { recursive: true })` plus `writeFileSync`, returning `null` or the error text
  - **UPDATE:** `clearSentinel` in `.bkit/core/engine/commands/workflow/branches.ts`: remove a regular file inside the repository
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: each `writeSentinel` caller emits `sentinelError` and logs one line naming the path and the error when the write fails, keeping its exit code (Q3)
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: only Step 11's fenced shell block changes, to `mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"`; the lead line "Write the `.rebase-failed` sentinel file:" stays word for word (`.bkit/instructions.md:12302` holds it)
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: line 375, the `bkit-ship-conflict-resolve` row, re-read and kept accurate
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: line 857, the `.rebase-failed` sentinel wording
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: set `prompts.ceiling` to the on-disk total that `pnpm bkit:text:ceiling check` names in its "is below the ceiling" line, `reason` unchanged — the record `pnpm bkit:text:ceiling lower` writes once the prompt edit is staged; this code step does not run `git add`, so it writes the record by `Edit` (word ceiling assumption)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: delete "--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict" and "--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict"; drop the symlink-loop case of "sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2" and keep its `src.txt/.rebase-failed`, `src.txt/nested/.rebase-failed` and `docs/plans/file-link/.rebase-failed` cases at usage exit 2; keep "sync rejects --sentinel resolving outside the repository root before deleting or writing" unchanged (its `docs/plans/escape/keep.txt` linked-folder and `docs/plans/leaf-link` leaf-link cases still exit 2 through the resolved-path comparison, and the outside file survives) and "sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root"
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: delete "bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository"; keep "bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure"
  - **UPDATE:** `CHANGELOG.md`: rewrite `[Unreleased]` line 40 (`.rebase-failed`)
  - **DONE WHEN:** `rg -n 'sentinelSafeParent|O_NOFOLLOW' .bkit/core/engine/commands/workflow/branches.ts` prints nothing; Step 11 of the prompt holds one marker line under the unchanged lead line; `branches.test.ts` (the kept "sync rejects --sentinel resolving outside the repository root before deleting or writing" and the trimmed "sync rejects --sentinel traversing a regular-file ancestor ..." included), `ship-invariants.test.ts`, `workflows.test.ts`, `workflow-fence-syntax.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` ("bkit's own workflow and prompt folders sit exactly at the committed ceilings") pass; `pnpm bkit:text:ceiling check` exits 0; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync writes --sentinel under a linked folder inside the repository` fails on the path being refused with "must not traverse a symlink or non-file target"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync reports a failed --sentinel write as sentinelError and keeps its exit code` fails on the output carrying `sentinel: null` with no "sentinelError" field; the fixture makes the write fail with a read-only parent folder (`chmod 0o555`), and the test is skipped when it runs as root, where the folder mode does not stop the write
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line` fails on the block still walking each path segment before the `touch`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Treat legacy `changedTests` records as unapproved and cut the forged-row checks of `steps finish`, `steps done` and `tests red` (wave 3, #1062 tasks 2, 6, 7, 9, #1002 tasks 15, 16, 19 to 23, #914 tasks 14, 16, 17)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: line 514 and § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: § threat model for local records
  - **READ:** `.bkit/core/workflows/bkit-build.md`: lines 755-756, 819, 838, 921 and 1297 (`steps finish` and `tests green` routes and the `Loosened` field stay)
  - **DELETE:** `changedTestItemMatches` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `decisionCommitAllowed` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `decisionApprovalRowIndex` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `buildChangedTestApprovals` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code
  - **DELETE:** `LockApprovalContext` in `.bkit/core/engine/commands/workflow/tests.ts`: approval code, with `ACCEPTED_DECISION`, `ITEM_BODY_STOP` and `TEST_FILE_SPAN` when nothing else reads them
  - **UPDATE:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts`: no `approval` parameter; every `changedTests` record is unapproved; a non-list value is no record
  - **UPDATE:** `requireOpenPlanTestsStep` in `.bkit/core/engine/commands/workflow/tests.ts`: delete the `uncommitted` skip
  - **UPDATE:** `green` in `.bkit/core/engine/commands/workflow/tests.ts`: the `tests green` verb; delete the `changed` list and output field, and reword the detail text that names "CHANGED_TESTS decision"
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: delete the `changed` entry of the `tests green` describe output (lines 4472-4473)
  - **DELETE:** `verifyRowLoosened` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **DELETE:** `realpathNative` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **DELETE:** `canonicalPath` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **DELETE:** `requireUnprovenOrLoosenedPlanTests` in `.bkit/core/engine/commands/workflow/steps.ts`: the forged-row defence
  - **UPDATE:** `requireCanonicalPlanPath` in `.bkit/core/engine/commands/workflow/steps.ts`: reduce to the "does not exist / must be a file" check on `--plan` and rename it `requirePlanFile` (Q2)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: the `build-plan-verify` branch of `steps done` keeps only its managed-run refusal (Q1); the code-step finish uses `runPlanPath(statusAbs)`; `fieldExtras` drops its `changedTests=` refusal; the 6-line `steps done` refusal stays
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: delete "refuses tests red when the only open build-plan-tests row is uncommitted", "lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts" and the describe "changedTests approval matching and ordering"; rewrite or delete the `tests green` tests that assert a `changed` list; add the test below and the non-list test named in `DONE WHEN`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in "refuses steps done for build-plan-tests in the build workflow" drop the two `--field=loosened=yes` verify calls, keep the tests-step and code-step refusals, and keep or add one plain `steps done --step=build-plan-verify` call (no `loosened` field) inside the managed build run that is still refused (Q1); delete "refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore", "refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan" and "refuses a --field changedTests on a step finish"; add the test below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: delete "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row", "... with a committed steps done build-plan-tests row", "... via steps finish build-plan-tests after group reds are proven", "... by forging a build-plan-verify loosened row before a committed code step", "... with a crafted --plan file under logs/", "a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline", "an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green" and "rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11"; rewrite "a persisted cross-group code change remains readable by later steps and green" as the test below; keep "blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish" and "an unapproved legacy changedTests row cannot silently clear a weakened planned test through green"
  - **UPDATE:** `docs/testing.md`: line 514, persisted `changedTests` records are never approved
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: line 1833, the `tests green` row's "unapproved baseline change" wording
  - **UPDATE:** `CHANGELOG.md`: rewrite the `[Unreleased]` lines for #1062 and #1002; one `Changed` line for the #914 refusal that shipped in 6.2
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `rg -n 'changedTestItemMatches|decisionCommitAllowed|decisionApprovalRowIndex|buildChangedTestApprovals|verifyRowLoosened|requireUnprovenOrLoosenedPlanTests|cannot set changedTests' .bkit/core/engine` prints nothing; `rg -n 'canonicalPath|realpathNative' .bkit/core/engine/commands/workflow/steps.ts` prints nothing (`tracker.ts` keeps its own `canonicalPath`); `tests green` output and its describe output have no `changed` field; `steps.test.ts` ("refuses steps done for build-plan-tests in the build workflow" with its plain managed-run verify refusal included), `tests.test.ts` (a `lockBaselines reads a changedTests value that is not a list as no recorded change` test included, which holds before and after the cut through the `Array.isArray` read at `tests.ts:1210`), `planned-test-lock.integration.test.ts`, `decisions.test.ts` and `open-decision.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task` fails on the answered decision approving the record, so the code step finishes with exit 0 and plans no takeover
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist` fails on the rerun being refused with exit 2
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11` fails on `tests green` accepting the approved legacy record as the test's baseline

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Shell guard, older builds, sealed gate evidence and re-render

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Read short wrapper forms and `$'...'` as one word only: cut long wrapper options, `env` split-string variants, `eval --`, nested `${...}` scans and ANSI-C decoding (wave 4, #1006 tasks 19, 20, 22, 23)
  - **READ:** `docs/architecture.md`: hooks placement and host renders
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: line 276, "Accidents, not deliberate bypass"
  - **READ:** `.bkit/core/hooks/guardrails-shell.js`: lines 231-232 at commit `91547217b`, the earlier two-line `env -S` lookup (`git show 91547217b:.bkit/core/hooks/guardrails-shell.js`)
  - **DELETE:** `envSplitValue` in `.bkit/core/hooks/guardrails-cmd.js`: a split-string variant
  - **DELETE:** `envSplitScript` in `.bkit/core/hooks/guardrails-cmd.js`: a split-string variant
  - **UPDATE:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js`: delete the wrappers' long-option entries; keep the `pnpm`, `npm` and `bun` rows
  - **UPDATE:** `shellCommands` in `.bkit/core/hooks/guardrails-cmd.js`: restore the two-line `env -S` lookup in place of the `envSplitScript` call; delete the `eval --` branch, so `eval` reads `words.slice(1)`
  - **UPDATE:** `stripCommandPrefix` in `.bkit/core/hooks/guardrails-cmd.js`: keep `-S` and its value in the `prefix` it returns, which the restored `env -S` lookup reads
  - **DELETE:** `ANSI_C_SIMPLE` in `.bkit/core/hooks/shell-lex.js`: the decoder's escape table
  - **DELETE:** `decodeAnsiCEscape` in `.bkit/core/hooks/shell-lex.js`: the decoder, with the `$"..."` decode
  - **DELETE:** `decodeAnsiCQuote` in `.bkit/core/hooks/shell-lex.js`: the decoder
  - **DELETE:** `scanParamExpansion` in `.bkit/core/hooks/shell-lex.js`: the nested scan, with its call
  - **UPDATE:** `.bkit/core/hooks/shell-lex.js`: the `$'` branch reads one quoted word and skips `\'` (about 10 lines)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: trim the long-form rows of "wrapper long options, env -S variants, bare env -, and eval -- enforce ..." and "env split-string variants and long wrapper options ..."; delete "parameter expansions with nested command substitutions or quoted braces ..."; keep the plain cases of "ANSI-C quoted commands and operands like bash -c $'...' ..." and drop its decoded-escape and `$"..."` cases; keep the `env -S 'git push -f origin dev'`, `/usr/bin/env -S` and `bash -c "... $VAR"` cases; add a kept case: `git commit -m $'don\'t' && git push --force` is refused on every host
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add the lexer test below
  - **UPDATE:** `CHANGELOG.md`: one line for the forms the shell guard no longer reads (with Task 7's line, in the wave 4 commit)
  - **DONE WHEN:** `rg -n 'envSplitValue|envSplitScript|ANSI_C_SIMPLE|decodeAnsiC|scanParamExpansion' .bkit/core/hooks .bkit/core/engine` prints nothing; `guardrails-parity.integration.test.ts` passes on every host (it renders the Claude, Codex, Cursor, Antigravity and OpenCode hooks from source into a temporary folder as install does, so it is the per-host check), the new `$'don\'t'` case, the `pnpm --filter ... publish` case and the unchanged "the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands" (the hole commit `330aa7a3e` fixed in the `$'...'` reader) included; `guardrails-tiers.test.ts`, `readguard-parity.integration.test.ts` and `guardrails-cursor.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `shell-lex reads $'...' as one quoted word and does not decode its escapes` fails on `$'\x67it'` decoding to "git" instead of staying one raw quoted word

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Stop following an exported `GIT_DIR` or `GIT_WORK_TREE` and a command-set `TMPDIR`, and stop counting `shred` as a delete (wave 4, three parts of `d790a31e5`)
  - **READ:** `docs/architecture.md`: hooks placement and host renders
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit, Integration)
  - **READ:** `docs/security.md`: line 276
  - **DELETE:** `tmpdirValue` in `.bkit/core/hooks/guardrails-cmd.js`: the command-set `TMPDIR` reader
  - **UPDATE:** `commandPlaces` in `.bkit/core/hooks/guardrails-cmd.js`: drop the `gitEnv` and `tmpdir` state; keep `cd`, `pushd`, `popd`, `cd -` and `-C` following; rewrite the doc comments at lines 625 and 642, which the `DONE WHEN` search also matches, so they describe the kept following only
  - **UPDATE:** `tempFolder` in `.bkit/core/hooks/guardrails-cmd.js`: drop the `tmpdir` parameter; a `mktemp -d` folder always counts as made in the session's own temp folder
  - **UPDATE:** `freshFolder` in `.bkit/core/hooks/guardrails-cmd.js`: drop the `tmpdir` parameter
  - **UPDATE:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js`: delete the `shred` row
  - **UPDATE:** `tierHits` in `.bkit/core/hooks/guardrails-tiers.js`: stop passing `gitEnv`
  - **UPDATE:** `gitTarget` in `.bkit/core/hooks/guardrails-tiers.js`: drop `at.gitEnv`; keep the `GIT_PLACE_ASSIGN` check on the command's own prefix
  - **UPDATE:** `REMOVERS` in `.bkit/core/hooks/guardrails-shell.js`: drop `shred`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`: remove the three `export` and bare-assignment entries from `MOVED_INTO_MAIN` (keep the `GIT_DIR=... git` and `GIT_WORK_TREE=... git` ones); delete "lost work › a TMPDIR the command sets decides where mktemp makes its folder"; add the test below
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: remove the `shred -u docs/knowledge.jsonl` row and rename "edit tiers › rm, unlink, truncate, shred, mv, cp, tee and dd of a ledger or live file are hard denies" without `shred`
  - **UPDATE:** `docs/security.md`: line 276, add an exported `GIT_DIR` or `GIT_WORK_TREE`, a `TMPDIR` the command sets, `shred`, long wrapper options and ANSI-C escapes to "Accidents, not deliberate bypass"
  - **UPDATE:** `CHANGELOG.md`: the wave 4 line names the three parts
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `rg -n 'gitEnv|tmpdirValue|shred' .bkit/core/hooks` prints nothing; "lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny" (renamed if its title names `export`) and the `rm` / `unlink` / `truncate` hard-deny tests pass; `guardrails-tiers.integration.test.ts`, `guardrails-tiers.test.ts` and `guardrails-parity.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in` fails on the reset being a hard deny because the exported `GIT_DIR` still points the guard at the dirty main checkout

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Accept a linked status file, accept MCP CI facts without repository names and URLs, and delete two dead tests (wave 5, #860 task 31, #842 task 10 part, #916 task 13, #787 task 27)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: § Tiers this project has (Unit)
  - **READ:** `docs/security.md`: outside-party guards that stay (the `gh` path fork check, #830)
  - **READ:** `.bkit/instructions.md`: the `bkit-ship` Local Instructions entry for line 706 (line 11310), through `pnpm instructions:show --file bkit-ship.md` before the edit (`Shared instructions` rule)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: `bkit status invocation` drops the "is a symbolic link" refusal for `--file`; the `realFile` / `ownerTop` containment stays
  - **UPDATE:** `resolvesInside` in `.bkit/core/engine/commands/lib.ts`: stop following a leaf link; resolve the checkout top and the status file's folder the same way, so a checkout named through a linked alias still matches; keep the outside-checkout and nested-worktree rejection
  - **UPDATE:** `validRun` in `.bkit/core/engine/commands/workflow/runs.ts`: drop the `repository.full_name`, `head_repository.full_name` and `html_url` comparisons; keep id, `head_sha`, `head_branch`, and workflow path or id
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.ts`: the MCP capstone job check drops its `run_url` comparison; keep job `run_id` and `head_sha`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: line 706, the facts file stops requiring `repository.full_name`, `head_repository.full_name`, `html_url` and `run_url`
  - **UPDATE:** `.bkit/instructions.md`: line 11310, the `bkit-ship` Local Instructions entry, follows the new line 706 wording; run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` first (it writes nothing), then `pnpm instructions:sync` only when its report shows this one entry, else edit the entry by hand
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `bkit-ship` rows, re-read for MCP facts wording and updated where they name it (`Index updates` rule)
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: set `workflows.ceiling` to the on-disk total that `pnpm bkit:text:ceiling check` names in its "is below the ceiling" line, `reason` unchanged — the record `pnpm bkit:text:ceiling lower` writes once the workflow edit is staged; this code step does not run `git add`, so it writes the record by `Edit` (word ceiling assumption)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: delete "refuses to issue an invocation through a status file symlinked out of the checkout"; keep the outside-checkout and nested-worktree tests; add the test below and the linked-alias test named in `DONE WHEN`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: "rejects MCP green runs from another repository or workflow at the same head" keeps its workflow case and drops its repository case; "rejects MCP capstone jobs belonging to another run" keeps its `run_id` case; add the test below
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: delete the describe "bkit tests jump through a symlinked .codex folder", a dead test (#916 task 13)
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: delete `adviseCpu` and "judges a dense 250 KiB command in linear time", a dead test (#787 task 27)
  - **UPDATE:** `CHANGELOG.md`: one `Changed` line each for the linked status file and the MCP facts
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `rg -n 'is a symbolic link; issue the invocation|adviseCpu|symlinked .codex folder' .bkit/core/engine` prints nothing; `resolvesInside` no longer calls `realpathSync` on the status file itself (a leaf link is not followed); `validRun` names no `full_name` or `html_url`; `bkit-ship.md` Step 10 and its `.bkit/instructions.md` entry name none of the four fields; `status.test.ts` (a `still accepts a status file named through a linked alias of the checkout` test included, which holds before and after the cut), `runs.test.ts`, `index.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` ("bkit's own workflow and prompt folders sit exactly at the committed ceilings") pass; `pnpm bkit:text:ceiling check` exits 0; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow` fails on the facts being refused with "scoped gate CI provenance is missing or mismatched"
    - `.bkit/core/engine/commands/workflow/status.test.ts` `issues an invocation for a status file that is a link inside the checkout, and the invocation resolves` fails on the invocation being refused with "is a symbolic link; issue the invocation for the status file itself"

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Read the sealed local gate capture by shape and size only (wave 6, #1012 finding A1)
  - **READ:** `docs/architecture.md`: engine command placement
  - **READ:** `docs/testing.md`: line 68, the diagnose paragraph and § Tiers this project has (Integration)
  - **READ:** `docs/security.md`: line 276 (an agent editing `<git-common>/bkit-outbox/` is out of scope)
  - **READ:** `docs/data-schema.md`: lines 43 and 62
  - **READ:** `docs/observability.md`: line 57
  - **DELETE:** `manifestMatchesReceipt` in `.bkit/core/engine/commands/workflow/tests-base.ts`: the field-by-field receipt match, with what only it uses
  - **UPDATE:** `verifyBoundCapture` in `.bkit/core/engine/commands/workflow/tests-base.ts`: keep the folder kind checks, manifest shape, `manifest.id === ref.id`, each sealed file's kind and recorded size, the `reports/` prefix, the per-report failure match and `labelsMatch`; drop the `realpathSync` comparisons, the manifest `sha256` check, the hash in `verifySealedFile` and the extra-XML scan
  - **UPDATE:** `readPriorDiagOutputs` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the `realpathSync` comparisons, which are its only checks (it has no executable-bit or size check)
  - **UPDATE:** `recordDiagOutputReceipt` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the `realpathSync` comparisons and the executable-bit test; the receipt still records `sha256`
  - **UPDATE:** `verifyProvenanceOutput` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the executable-bit, resolved-path and hash checks; keep the size check
  - **UPDATE:** `isSafeRegularCheckoutFile` in `.bkit/core/engine/commands/workflow/tests-base.ts`: drop the `realpathSync` comparison and the executable-bit test; keep "a regular file"
  - **UPDATE:** `helperSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts`: keep `!stat.isFile()`, drop `isSymbolicLink()` and `nlink !== 1`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: the debug CI round finish keeps its verdict, failures, scope and artifact match and drops the 11-line re-read ending in "CI evidence artifact identity mismatch"
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: delete the forged prior-receipt part of "recognizes an unchanged prior diagnostic output on the next invocation" (near line 2123); in "invalidates passing observations when source or capture changes during comparison" keep the `sourceMutated` case and keep the `artifactMutated` (near line 2354) and `captureMutated` (near line 2401) cases while their mid-run rewrite changes the recorded size (`captureMutated` does: `TamperedSuite` is longer than `SuiteA`), and delete only a case that then reads as recorded; in "rejects source edits and unsafe generated output claims" (line 2141) rewrite sub-case 4 (lines 2217-2225, `chmodSync(logFull, 0o755)`) to expect the verified result of the test's first diagnose and keep sub-cases 1 to 3 (appended bytes change the size) and 5 (a link at the output path, which the kept `lstat` regular-file test refuses); in "keeps source verified after a prior checkout-relative diagnostic output is removed" (line 3038) rewrite the `chmodSync(..., 0o755)` part (lines 3103-3109) to expect `sourceStatus: "verified"`; add the test below
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: drop the forged-artifact part of "finishes validated CI evidence rounds without local clamp records"; keep its wrong-attempt refusal
  - **UPDATE:** `docs/data-schema.md`: lines 43 and 62, a later read checks shape, `id`, kind and size
  - **UPDATE:** `docs/observability.md`: line 57, drop "tampered" and the executable-file exemption wording
  - **UPDATE:** `docs/testing.md`: line 68 and the diagnose paragraph, the same wording
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: line 45 (§ Helper fallback accounting), the diagnostic's read of its bound `localEvidence` capture and "missing or tampered captures"; line 423 (the seal side, unchanged by this task) is re-read only
  - **UPDATE:** `CHANGELOG.md`: rewrite the `[Unreleased]` line for the local gate evidence capture
  - **DEPENDS ON:** 3, 5
  - **DONE WHEN:** `rg -n 'manifestMatchesReceipt|artifact identity mismatch' .bkit/core/engine` prints nothing; `rg -n '0o111' .bkit/core/engine/commands/workflow/tests-base.ts` prints nothing (`worktrees.ts` and `install/write.ts` keep theirs); `helperSnapshot` tests neither `isSymbolicLink()` nor `nlink`; `verifyBoundCapture`, `readPriorDiagOutputs`, `verifyProvenanceOutput` and `isSafeRegularCheckoutFile` call no `realpathSync`; "keeps formal counts when original evidence is incomplete or legacy" and the `sourceMutated` case pass; `steps.test.ts` "finishes validated CI evidence rounds without local clamp records", with its forged-artifact part removed, passes and shows the debug CI finish accepts a round whose artifact matches the row without re-reading it; `tests-base.integration.test.ts`, `tests.test.ts` and `steps.test.ts` pass; `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown` fails on a capture whose report bytes changed at the same size reading as verdict "unknown"
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `rejects source edits and unsafe generated output claims` (an update to the existing test: sub-case 4 now expects verified) fails on the unchanged log with the executable bit set reading as `sourceStatus` "changed" instead of verified
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps source verified after a prior checkout-relative diagnostic output is removed` (an update to the existing test: its executable-bit part now expects verified) fails on the unchanged prior output with the executable bit set reading as `sourceStatus` "changed" instead of verified

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Re-render the installed copies and sweep the whole change
  - **READ:** `docs/architecture.md`: installed copies and host renders
  - **READ:** `docs/testing.md`: § local gate commands
  - **READ:** `docs/security.md`: the launcher and shell-guard paragraphs as edited by Tasks 1 and 7
  - **UPDATE:** `.bkit/prompts.md`: re-rendered from `.bkit/core/.bkit/prompts.md` by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never edited by hand
  - **UPDATE:** `.bkit/providers.md`: re-rendered from `.bkit/core/.bkit/providers.md` by the upgrade, never edited by hand
  - **UPDATE:** `.bkit/workflows.md`: re-rendered from `.bkit/core/.bkit/workflows.md` by the upgrade, never edited by hand
  - **UPDATE:** `.claude/agents/bkit-ship-conflict-resolve.md`: re-rendered from `.bkit/core/prompts/bkit-ship-conflict-resolve.md` by the upgrade
  - **UPDATE:** `.cursor/agents/bkit-ship-conflict-resolve.md`: re-rendered by the upgrade
  - **UPDATE:** `.opencode/agents/bkit-ship-conflict-resolve.md`: re-rendered by the upgrade
  - **UPDATE:** `.codex/agents/bkit-ship-conflict-resolve.toml`: re-rendered by the upgrade
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md`: re-rendered by the upgrade
  - **UPDATE:** `.claude/commands/bkit-ship.md`: re-rendered from `.bkit/core/workflows/bkit-ship.md` by the upgrade
  - **UPDATE:** `.cursor/commands/bkit-ship.md`: re-rendered by the upgrade
  - **UPDATE:** `.opencode/commands/bkit-ship.md`: re-rendered by the upgrade
  - **UPDATE:** `.agents/skills/bkit-ship/SKILL.md`: re-rendered by the upgrade
  - **UPDATE:** `.agents/plugins/bkit/skills/bkit-ship/SKILL.md`: re-rendered by the upgrade; any other host copy the upgrade rewrites (hooks included) is staged as it renders it
  - **UPDATE:** `docs/capabilities.md`: refreshed by `pnpm bkit:graph:refresh` after the symbol moves and deletions of Tasks 3, 5 and 9; it reads the staged files (the git index), so it runs after the earlier tasks' edits are committed, and when graphify is not installed it prints its skip warning and the register is left to CI's check
  - **UPDATE:** `CHANGELOG.md`: one pass so the `[Unreleased]` lines read as current state, with no line describing a removed check as present
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7, 8, 9
  - **DONE WHEN:** `pnpm build` and the upgrade leave `git status` showing only rendered copies, `dist/` and `docs/capabilities.md`; `rg -n 'BLOCKED_DOTENV|decodeAnsiCQuote|envSplitScript|tmpdirValue|sentinelSafeParent|manifestMatchesReceipt|changedTestItemMatches' .claude .cursor .opencode .codex .agents .bkit dist` prints nothing; `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift; `pnpm bkit:text:ceiling check` exits 0; `pnpm bkit:graph:check` passes where graphify is installed; `pnpm bkit:gate:static` passes
  - **TEST FIRST:** n/a — a re-render of installed copies and a docs sweep, with no behaviour change of its own

<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row (there are none).
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate outside the cut list was weakened; every "Keep" check still has a passing test.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN` or `TEST FIRST`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** the failed-marker line and the `sentinelError` field of Task 4 follow the existing `ctx.log` / `ctx.emit` convention; Task 9's diagnostics wording matches `docs/observability.md`.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (static, unit with coverage, bats, awake and integration) and `pnpm tsx .bkit/core/engine/cli.ts check` pass.
- [ ] **Test Synchronization:** no E2E tier exists; the tests each task deletes or trims (listed on its `UPDATE` lines) are gone, and every "Keep" test named in the tasks still passes unchanged.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts` (which also covers `*.integration.test.ts`), so `pnpm build` writes no test file to `dist/`; `ls dist | rg 'test'` prints nothing new.
- [ ] **Unit (`launch.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `tests.test.ts`, `tests-base.test.ts`, `branches.test.ts`, `ship-invariants.test.ts`, `steps.test.ts`, `guardrails-tiers.test.ts`, `runs.test.ts`, `status.test.ts`, `junit.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`):** the `Derived Test Matrix` Unit rows pass, and the shipped-instructions and word-ceiling checks pass on the changed prompt and workflow; fixtures are temporary folders and Git repositories made per test and removed afterwards.
- [ ] **Integration (`planned-test-lock.integration.test.ts`, `tests-base.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `readguard-parity.integration.test.ts`, `index.integration.test.ts`):** the `Derived Test Matrix` Integration rows pass against real Git repositories and hooks rendered into a fresh temporary folder, with no mocked file system or Git.
- [ ] **Apply local migrations:** None — no database and no bkit install migration.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Ledger follow-up:** after Task 4 lands, `@bkit-utility-update-deferrals` (or the owner) has appended the same-key `CLOSED` row for `1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2507` with Task 4's commit in `references`; after Task 8 lands, `@bkit-utility-update-knowledge` (or the owner) has appended the same-key corrected or `SUPERSEDED` row for `mcp-ci-envelope-does-not-bind-nested-provenance`. Neither is a runbook task, because no runbook task writes a ledger row.
- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer, put `HTTPS_PROXY` and `BKIT_CURSOR_BIN` in `.bkit/.env`, run `node dist/cli.js cursor`, and confirm the named program starts with the proxy set.
- [ ] **Step 2:** In a scratch consumer whose `reports/` is a linked folder inside the checkout, run `bkit tests run` with `--log` and `--artifact` under it, and confirm both files are written.
- [ ] **Step 3:** The automated per-host check is `guardrails-parity.integration.test.ts`, which renders the Claude Code, Codex, Cursor, Antigravity and OpenCode hooks from source as install does (Task 6). As a live check, on each host (Claude Code, Cursor, OpenCode, Codex, Antigravity), ask for `git commit -m $'don\'t' && git push --force` and confirm the shell guard refuses it; ask for `git reset --hard` in a clean worktree after `export GIT_DIR=...` and confirm the guard judges the worktree it starts in.
- [ ] **Step 4:** Run `bkit branches sync --sentinel` with a sentinel path in a folder that cannot be written, and confirm the output carries `sentinelError` and the exit code is unchanged.
