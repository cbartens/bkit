## Session Prompt — this run's, newer than everything below

/bkit-plan #1169 publish=false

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
