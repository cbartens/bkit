diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 5b3339a92..8717fd6e9 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -89,7 +89,7 @@ Each `kind` goes to one file. Its writers:

<!-- prettier-ignore -->
 | Kind | File | Written by |
 | --- | --- | --- |
 | `compliance` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (its grader, one row per rule); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
-| `outcome` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (one row per workflow run, keyed by `repo`+`by.workflow`+`run.parentSha`); re-appended by the close's CI dispatch (§ Per-Kind Fields); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
+| `outcome` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (one row per workflow run, keyed by `repo`+`by.workflow`+`run.parentSha`); `bkit workflows fail` (one `ending: "failed"` row per failed run, keyed by `time.start`); re-appended by the close's CI dispatch (§ Per-Kind Fields); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `counter` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (attempt counters); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `chat` | `harvest/stats.jsonl` (bkit repo only) | bkit's harvest script: per agent chat on the maintainer's machine, any repo or host |
 | `run` | `harvest/stats.jsonl` (bkit repo only) | Same script: per workflow run in the run logs of every repo a chat ran in |
@@ -138,9 +138,9 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Block | Shape |
 | --- | --- |
-| `time` | `{start, end, totalMinutes}` (`end` - `start`); `chat` / `run` add `activeMinutes`, `lastActivity`. |
+| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`); `split` = `{agentWork, tests, lockWait, ownerWait, idle}` (`idle` `null` when unmeasured; numeric parts sum to `totalMinutes` within 0.5 min); `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`; `chat` / `run` add `activeMinutes`, `lastActivity`. |
 | `lines` | `{total:{added,deleted,changed,files}, code, tests, docs, merges}`; each part `{added,deleted,files}`; `changed` = `added` + `deleted`. git `--numstat` from the run's first to last commit, first-parent, cut at merges (dev syncs out); `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` out. `null` = git lacks the commits or the first is not an ancestor of the last. |
-| `steps` | `{total:{n,totalMinutes,activeMinutes?}, byStep:{<step>:{n,totalMinutes,activeMinutes?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` rows skipped (they mark a chat or an owner wait, not a step); time before the first step only in `time.totalMinutes`. `activeMinutes` on `run` only. |
+| `steps` | `{total:{n,totalMinutes,activeMinutes?,split?}, byStep:{<step>:{n,totalMinutes,activeMinutes?,split?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped (they mark a chat, an owner wait or a test span, not a step); time before the first step only in `time.totalMinutes`; `split` uses the five-way `time.split` shape (`total.split` sums `byStep[*].split` within 0.1 min per part). `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
 | `plan` | `{source:"file"\|"converted", total:{tasks,kb}, groups:[{tasks:[{tests,testFiles}]}]}`. `converted` = the build rewrote its input into `{FID}-plan.md` (a `build-plan-convert` status row). `total.tasks` = the sum over `groups`; `tests` / `testFiles` `null` = task has no `TEST FIRST`. `schema: 2` rows hold `source:"file"\|"brief"` (`brief` = no plan file, carries only `source`), `subPlans:[{kb, tasks}]` in place of `groups` and `complexity:{verdict,tasksChecked,reasons?}` — read as stored; the `workflowTelemetry` baseline counts `brief` as `converted`. |
 | `build` | `{verify:[{group,attempt,verdict,failures}], gapsRemediate:[{group,attempt,verdict,strategy}], holistic:{verdict,failures}\|null, challenge:{verdict, findings:{total,CRITICAL,HIGH,MEDIUM,LOW}\|null, gate?:{size,linesChanged,filesChanged,skipped}}\|null, redTests}`; `gate` = the run's latest `challenge-gate` status row (`bkit challenge gate`; `skipped` = challenge-1 left out on a small change), absent when the run has none; `findings` = plan tasks `bkit challenge merge` appended (by `**Severity:**`) plus its `LOW` deferral rows this run (`by.step` `build-challenge`); `redTests` = `build-tests-red` step rows. |
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?` (closed enum: `max-attempts` / `rebase-conflict` / `deferred-blocked` / `ci-failed` / `lock-failed` / `summary-failed` / `step-error`; required iff `ending` is `"failed"`), `failedStep?:string` (failing step name; only when `ending` is `"failed"`), `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
@@ -396,7 +396,7 @@ Identity is a tuple, not a bare `ts`:

<!-- prettier-ignore -->
 | Kind | Identity tuple |
 | --- | --- |
 | `compliance` | `(repo, by.workflow, run.parentSha, rule.id)` |
-| `outcome` | `(repo, by.workflow, run.parentSha)` — `run.pr` / `ts` fallback on rows without `run.parentSha`; newest `ts` wins, so a re-appended outcome supersedes |
+| `outcome` | `(repo, by.workflow, run.parentSha)` — `run.pr` / `ts` fallback on rows without `run.parentSha`; rows with `ending: "failed"` anchor on `failed:<time.start>` instead so a failed run never overwrites a closed run at the same `parentSha`; newest `ts` wins, so a re-appended outcome supersedes |
 | `counter` | `(repo, by.workflow, run.parentSha, counter.name)` |
 | `friction` \| `deferral` \| `failure` \| `knowledge` \| `decision` \| `feature` \| `chat` \| `run` | `(kind, repo, key)` |
 
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index bb531cdb8..e6bf0c267 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -1065,7 +1065,7 @@ cp .bkit/templates/scripts/ci/bkit-machine-lock.sh .bkit/templates/scripts/ci/bk
   - A process whose parent exits within a second of starting it may survive the stop. It does not hold the lock, so the lock is still freed, but it may keep the caller's output pipe open, and a caller that reads that pipe to its end then waits for that process.
   - The command keeps the caller's process group and stdin, so it still reads the terminal and gets Ctrl-C. TERM, INT and HUP sent to `run` are passed on to the command (INT only when `run` does not have the terminal, since Ctrl-C reaches the command directly); `run` keeps the lock until the command ends, then exits with the signal's status. A signal that arrives once the hold-limit stop has started is not passed on, and the exit stays 124.
   - Give one long gate a longer limit by prefixing that gate's `package.json` script, for example `"bkit:gate:e2e": "LOCAL_STACK_LOCK_HOLD_S=10800 bash scripts/ci/bkit-machine-lock.sh run --lock tests -- <gate command>"`. Every other gate keeps the 3600-second default.
-- Status file: when `LOCAL_STACK_LOCK_STATUS_FILE` names a path and `run` exits 75, 73 or 124, `run` writes that file (a temp file beside it, then a rename) as three lines: `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<each holder's note, joined by "; ">` (for `held-too-long`, the stopped run's own note). The caller reads the outcome from the exit code and this file, never from the printed lines. `run` unsets the variable for its command, so a nested wrapper never writes the caller's file. `bkit tests run`, `bkit tests changed` and `bkit branches push` create the file and read it.
+- Status file: when `LOCAL_STACK_LOCK_STATUS_FILE` names a path and `run` releases a lock it acquired or exits 75, 73 or 124, `run` writes that file (a temp file beside it, then a rename) as six LF-ended lines: `lock=<name>`, `outcome=acquired`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, `holder=<each holder's note, joined by "; ">` (empty `holder=` on `acquired`; for `held-too-long`, the stopped run's own note), `wait_ms=<ms>`, `held_ms=<ms>` (`0` on `gave-up` / `refused`), and `slots=<N>`. CI bypass (`CI=true` / `CI=1`) and runs reusing a live parent's lock emit no `acquired` record. The caller reads the outcome and timings from the exit code and this file, never from the printed lines. `run` unsets the variable for its command, so a nested wrapper never writes the caller's file. `bkit tests run`, `bkit tests changed` and `bkit branches push` create the file and read it.
 - `slots` prints `slots=N workers=N` for the current environment and exits 0; it is the one place the slot rule lives. `queue [--lock <name>]` prints one `<who> — <checkout>` line per waiting run and held place, in queue order, and exits 0 with no output when nobody waits. `jump [--lock <name>] <who> [<checkout>]` moves that run to the front: exit 0 printing its line, 1 when none matches, 3 when several match (printing them), 73 when the marker cannot be written. `queue` and `jump` default to the `tests` lock.
 - Named locks use `~/.cache/bkit/machine-lock/<name>.lock`, with no repository prefix. The holder line identifies the caller's checkout. A child inherits `LOCAL_STACK_LOCK_OWNER_<key>` and reuses only that named lock while its owner is alive.
 - The `tests` lock has `BKIT_TEST_SLOTS` slots (whole number >= 1). The default is 2 slots on a machine with 8 or more cores when the run is local, else 1; every other runtime defaults to 1 slot. A run is not local when `BKIT_RUNTIME` is set to anything but `LOCAL`; with `BKIT_RUNTIME` unset, it is not local when `.bkit/.runtime-cursor` exists in the main checkout or `CLAUDE_CODE_REMOTE` is set to anything but empty, `false`, `0` or `no` in any case. An invalid value falls back to that default with one note. Set `BKIT_TEST_SLOTS` per machine, never per repo. The value is per process: set it in every place runs start from (the shell profile and each host's user-level settings) or nowhere, because runs that read different values can hold `tests` slots at once. Slot 1 uses `tests.lock`; later slots use `tests.<k>.lock`. The waiting note names every holder.
@@ -1086,7 +1086,7 @@ cp .bkit/templates/scripts/ci/bkit-machine-lock.sh .bkit/templates/scripts/ci/bk
   - A waiter stopped (for example with `SIGSTOP`) while first in line holds the line: `ls` the queue folder to see who is first.
   - A queue folder that cannot be created, or a ticket that cannot be written, refuses the take with the queue path (`run` exits 73).
   - `bkit tests jump <run>` asks the template's copy of the script (`jump --lock tests`) to move one waiting run to the front of the `tests` line by writing a `<ms>.jump` marker in `tests.queue/`; it exits 3 when the script cannot read the queue or write the marker. The holder keeps the lock, the newest jump goes first, and the marker goes when that run takes the lock or no waiting run matches it. `--checkout <path>` picks one when several runs share the name. Every use needs the human's approval (a host `ask`; denied on Codex, which cannot ask), so an agent cannot approve its own jump.
-  - `bkit upgrade` replaces an unedited copy of `scripts/ci/bkit-machine-lock.sh` from a shipped release with the current template. It leaves an edited copy alone and warns to merge the template by hand when the copy has no queue, never names `LOCAL_STACK_LOCK_STATUS_FILE` or has no `LOCAL_STACK_LOCK_HOLD_S` hold limit; until merged, a wait that gives up reads as a gate failure (exit 1) instead of exit 81, and a hung run holds the lock until someone stops it. Beside such a lock copy it writes a missing `scripts/ci/bkit-test-awake.mjs` from the template and replaces an unedited shipped copy; it leaves an edited copy without `--hold-s` alone and warns to merge the template by hand, and until then every `run` that holds the tests lock is refused with exit 73.
+  - `bkit upgrade` replaces an unedited copy of `scripts/ci/bkit-machine-lock.sh` from a shipped release with the current template. It leaves an edited copy alone and warns to merge the template by hand when the copy has no queue, never names `LOCAL_STACK_LOCK_STATUS_FILE`, has no `LOCAL_STACK_LOCK_HOLD_S` hold limit or omits `wait_ms=` timings; until merged, a wait that gives up reads as a gate failure (exit 1) instead of exit 81, a hung run holds the lock until someone stops it, and lock-wait and held-time durations stay 0. Beside such a lock copy it writes a missing `scripts/ci/bkit-test-awake.mjs` from the template and replaces an unedited shipped copy; it leaves an edited copy without `--hold-s` alone and warns to merge the template by hand, and until then every `run` that holds the tests lock is refused with exit 73.
 - `CI=true` / `CI=1` makes every lock a no-op.
 - `bkit tests run` and `bkit tests changed` pass `--lock-wait-s`, their run name and a fresh `LOCAL_STACK_LOCK_STATUS_FILE` to a wrapped gate; exit 75 with `lock=tests` and `outcome=gave-up` in that file maps to 81 with `lockHolder` from `holder=`, and exit 73 with `outcome=refused` or exit 124 with `outcome=held-too-long` maps to 4 (could not run: a `test-run` row with a null verdict, never `FAIL`). Without that file, a 75, 73 or 124 is a gate failure (exit 1). A lock wait writes no `test-run` status row. Light runs (`red`, `green`, `bkit:test:file`) take no tests lock. Nested wraps reuse their live parent's tests lock. See `.bkit/workflows.md` § Test and release mechanics for host wait budgets.
 - Fix hints and docs name the locked scripts, never the raw command (`supabase db reset`, `docker compose down`), because the raw command skips the lock. See `.agents/rules.md` § Shared local stack.
diff --git a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
index 462c4fc72..338265d0e 100644
--- a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
@@ -1135,7 +1135,9 @@ describe("bkit-machine-lock.sh", { timeout: BUDGET.testTimeout }, () => {
     expect(result.status, result.stderr).toBe(73);
     expect(result.stdout).not.toContain("should-not-run");
     expect(result.stderr).toContain(path.join(lone, "bkit-test-awake.mjs"));
-    expect(statusOf(status)).toEqual(["lock=tests", "outcome=refused", "holder=lone gate"]);
+    const lines = statusOf(status);
+    expect(lines).toHaveLength(6);
+    expect(lines.slice(0, 3)).toEqual(["lock=tests", "outcome=refused", "holder=lone gate"]);
     expectTestsLockFree(env);
   });
 
@@ -1156,7 +1158,9 @@ describe("bkit-machine-lock.sh", { timeout: BUDGET.testTimeout }, () => {
     expect(result.stdout).not.toContain("should-not-run");
     expect(result.stderr).toContain(path.join(old, "bkit-test-awake.mjs"));
     expect(result.stderr).toContain(".bkit/templates/scripts/ci/bkit-test-awake.mjs");
-    expect(statusOf(status)).toEqual(["lock=tests", "outcome=refused", "holder=old awake gate"]);
+    const lines = statusOf(status);
+    expect(lines).toHaveLength(6);
+    expect(lines.slice(0, 3)).toEqual(["lock=tests", "outcome=refused", "holder=old awake gate"]);
     expectTestsLockFree(env);
   });
 
@@ -1234,7 +1238,7 @@ describe("machine lock status file", { timeout: BUDGET.testTimeout }, () => {
     expect(waiting.stdout).not.toContain("entered");
     expect(fs.existsSync(status), "no status file written").toBe(true);
     const lines = statusOf(status);
-    expect(lines).toHaveLength(3);
+    expect(lines).toHaveLength(6);
     expect(lines[0]).toBe("lock=tests");
     expect(lines[1]).toBe("outcome=gave-up");
     expect(lines[2]!.startsWith(`holder=status holder — ${CHECKOUT} (pid `), lines[2]).toBe(true);
@@ -1253,18 +1257,20 @@ describe("machine lock status file", { timeout: BUDGET.testTimeout }, () => {
     expect(refused.stdout).not.toContain("entered");
     expect(fs.existsSync(status), "no status file written").toBe(true);
     const lines = statusOf(status);
-    expect(lines).toHaveLength(3);
+    expect(lines).toHaveLength(6);
     expect(lines[0]).toBe("lock=tests");
     expect(lines[1]).toBe("outcome=refused");
     expect(lines[2]!.startsWith("holder=")).toBe(true);
-    // A command that takes the lock and exits 75 itself leaves no status file.
+    // A command that takes the lock and exits 75 itself writes outcome=acquired, never gave-up.
     const own = path.join(tmp, "own-status");
     const ran = commandRun(["own exit", "--lock", "tests", "--", "bash", "-c", "exit 75"], {
       ...envFor(),
       LOCAL_STACK_LOCK_STATUS_FILE: own,
     });
     expect(ran.status, ran.stderr).toBe(75);
-    expect(fs.existsSync(own)).toBe(false);
+    const ownLines = statusOf(own);
+    expect(ownLines).toHaveLength(6);
+    expect(ownLines.slice(0, 3)).toEqual(["lock=tests", "outcome=acquired", "holder="]);
   });
 
   it("a nested run never writes the outer status file", async () => {
@@ -1290,7 +1296,127 @@ describe("machine lock status file", { timeout: BUDGET.testTimeout }, () => {
     expect(outer.stdout).toContain("inner sees nothing");
     expect(outer.stdout).not.toContain("entered");
     expect(outer.stderr).toContain("other holder");
-    expect(fs.existsSync(status)).toBe(false);
+    const outerLines = statusOf(status);
+    expect(outerLines).toHaveLength(6);
+    expect(outerLines.slice(0, 3)).toEqual(["lock=tests", "outcome=acquired", "holder="]);
+  });
+
+  it("run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE across acquired, gave-up, refused and held-too-long runs", async () => {
+    const parseSixLines = (file: string) => {
+      const lines = statusOf(file);
+      expect(lines).toHaveLength(6);
+      const fields = new Map<string, string>();
+      for (const line of lines) {
+        const eq = line.indexOf("=");
+        expect(eq, line).toBeGreaterThan(0);
+        fields.set(line.slice(0, eq), line.slice(eq + 1));
+      }
+      return fields;
+    };
+
+    // 1. Acquired run writes wait_ms, held_ms and slots with empty holder=.
+    const acquiredStatus = path.join(tmp, "status-acquired");
+    const acquired = commandRun(
+      ["acquired gate", "--lock", "tests", "--", "echo", "acquired-ran"],
+      {
+        ...envFor({ BKIT_TEST_SLOTS: "2" }),
+        LOCAL_STACK_LOCK_STATUS_FILE: acquiredStatus,
+      },
+    );
+    expect(acquired.status, acquired.stderr).toBe(0);
+    expect(acquired.stdout).toContain("acquired-ran");
+    expect(fs.existsSync(acquiredStatus), "no status file written on acquired run").toBe(true);
+    const acqFields = parseSixLines(acquiredStatus);
+    expect(acqFields.get("lock")).toBe("tests");
+    expect(acqFields.get("outcome")).toBe("acquired");
+    expect(acqFields.get("holder")).toBe("");
+    expect(acqFields.get("wait_ms")).toMatch(/^\d+$/);
+    expect(acqFields.get("held_ms")).toMatch(/^\d+$/);
+    expect(acqFields.get("slots")).toBe("2");
+
+    // CI bypass and reused parent lock emit no acquired record.
+    const ciStatus = path.join(tmp, "status-ci");
+    const ciRun = commandRun(["ci gate", "--lock", "tests", "--", "echo", "ci-ran"], {
+      ...envFor({ CI: "true" }),
+      LOCAL_STACK_LOCK_STATUS_FILE: ciStatus,
+    });
+    expect(ciRun.status, ciRun.stderr).toBe(0);
+    expect(fs.existsSync(ciStatus)).toBe(false);
+
+    const reusedStatus = path.join(tmp, "status-reused");
+    const reusedRun = commandRun(
+      [
+        "outer owner",
+        "--lock",
+        "tests",
+        "--",
+        "bash",
+        "-c",
+        'LOCAL_STACK_LOCK_STATUS_FILE="$2" bash "$1" run inner --lock tests -- echo reused-ran',
+        "outer",
+        SCRIPT,
+        reusedStatus,
+      ],
+      envFor(),
+    );
+    expect(reusedRun.status, reusedRun.stderr).toBe(0);
+    expect(reusedRun.stdout).toContain("reused-ran");
+    expect(fs.existsSync(reusedStatus)).toBe(false);
+
+    // 2. Gave-up run (exit 75) writes wait_ms, held_ms=0 and slots.
+    const gaveUpStatus = path.join(tmp, "status-gave-up");
+    const waitEnv = envFor({ LOCAL_STACK_LOCK_WAIT_S: "0", BKIT_TEST_SLOTS: "1" });
+    const holder = holdNamed("timing holder", "tests", waitEnv);
+    await holder.locked;
+    const gaveUp = commandRun(["timing waiter", "--lock", "tests", "--", "echo", "entered"], {
+      ...waitEnv,
+      LOCAL_STACK_LOCK_STATUS_FILE: gaveUpStatus,
+    });
+    await stopGroup(holder.child);
+    expect(gaveUp.status, gaveUp.stderr).toBe(75);
+    expect(gaveUp.stdout).not.toContain("entered");
+    expect(fs.existsSync(gaveUpStatus), "no status file written on gave-up run").toBe(true);
+    const gaveUpFields = parseSixLines(gaveUpStatus);
+    expect(gaveUpFields.get("lock")).toBe("tests");
+    expect(gaveUpFields.get("outcome")).toBe("gave-up");
+    expect(gaveUpFields.get("holder")?.startsWith(`timing holder — ${CHECKOUT} (pid `)).toBe(true);
+    expect(gaveUpFields.get("wait_ms")).toMatch(/^\d+$/);
+    expect(gaveUpFields.get("held_ms")).toBe("0");
+    expect(gaveUpFields.get("slots")).toBe("1");
+
+    // 3. Refused run (exit 73) writes wait_ms, held_ms=0 and slots.
+    const refusedStatus = path.join(tmp, "status-refused");
+    const notDirectory = path.join(tmp, "cache-is-a-file-timing");
+    fs.writeFileSync(notDirectory, "blocks mkdir");
+    const refused = commandRun(["refused timing", "--lock", "tests", "--", "echo", "entered"], {
+      ...envFor({ XDG_CACHE_HOME: notDirectory }),
+      LOCAL_STACK_LOCK_STATUS_FILE: refusedStatus,
+    });
+    expect(refused.status, refused.stderr).toBe(73);
+    expect(refused.stdout).not.toContain("entered");
+    expect(fs.existsSync(refusedStatus), "no status file written on refused run").toBe(true);
+    const refusedFields = parseSixLines(refusedStatus);
+    expect(refusedFields.get("lock")).toBe("tests");
+    expect(refusedFields.get("outcome")).toBe("refused");
+    expect(refusedFields.get("wait_ms")).toMatch(/^\d+$/);
+    expect(refusedFields.get("held_ms")).toBe("0");
+    expect(Number(refusedFields.get("slots"))).toBeGreaterThanOrEqual(1);
+
+    // 4. Held-too-long run (exit 124) writes wait_ms, held_ms > 0 and slots.
+    const heldStatus = path.join(tmp, "status-held");
+    const held = commandRun(["held timing", "--lock", "tests", "--", "sleep", "120"], {
+      ...holdEnv("1", { BKIT_TEST_SLOTS: "1" }),
+      LOCAL_STACK_LOCK_STATUS_FILE: heldStatus,
+    });
+    expect(held.status, held.stderr).toBe(124);
+    expect(fs.existsSync(heldStatus), "no status file written on held-too-long run").toBe(true);
+    const heldFields = parseSixLines(heldStatus);
+    expect(heldFields.get("lock")).toBe("tests");
+    expect(heldFields.get("outcome")).toBe("held-too-long");
+    expect(heldFields.get("holder")?.startsWith(`held timing — ${CHECKOUT} (pid `)).toBe(true);
+    expect(heldFields.get("wait_ms")).toMatch(/^\d+$/);
+    expect(Number(heldFields.get("held_ms"))).toBeGreaterThan(0);
+    expect(heldFields.get("slots")).toBe("1");
   });
 });
 
@@ -2400,7 +2526,7 @@ describe("machine lock hold limit", { timeout: BUDGET.testTimeout }, () => {
     expect(r.status, r.stderr).toBe(124);
     expect(fs.existsSync(status), "no status file written").toBe(true);
     const lines = statusOf(status);
-    expect(lines).toHaveLength(3);
+    expect(lines).toHaveLength(6);
     expect(lines[0]).toBe("lock=tests");
     expect(lines[1]).toBe("outcome=held-too-long");
     expect(lines[2]!.startsWith(`holder=held gate — ${CHECKOUT} (pid `), lines[2]).toBe(true);
@@ -2592,7 +2718,9 @@ describe("machine lock hold limit", { timeout: BUDGET.testTimeout }, () => {
     );
     expect(r.status, r.stderr).toBe(124);
     expect(r.stderr).not.toContain("LOCAL_STACK_LOCK_HOLD_S limit");
-    expect(fs.existsSync(status)).toBe(false);
+    const own124Lines = statusOf(status);
+    expect(own124Lines).toHaveLength(6);
+    expect(own124Lines.slice(0, 3)).toEqual(["lock=tests", "outcome=acquired", "holder="]);
   });
 
   it("with CI=true a run takes no lock and has no hold limit", () => {
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index cc9fc5cc3..c8f27900f 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -1238,6 +1238,80 @@ describe("tests-lock status file", () => {
       fs.rmSync(dir, { recursive: true, force: true });
     }
   });
+
+  it("readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate", () => {
+    const file = lockStatusFile();
+    const acquired = readLockStatus(
+      write(file, "lock=tests\noutcome=acquired\nholder=\nwait_ms=120\nheld_ms=450\nslots=2\n"),
+    );
+    expect(acquired).toEqual({
+      lock: "tests",
+      outcome: "acquired",
+      holder: "",
+      waitMs: 120,
+      heldMs: 450,
+      slots: 2,
+    });
+    for (const code of [0, 1, 75, 73, 124, null]) {
+      expect(classifyLockOutcome(code, acquired)).toBe("gate");
+    }
+
+    const gaveUp = readLockStatus(
+      write(
+        file,
+        `lock=tests\noutcome=gave-up\nholder=${holder}\nwait_ms=500\nheld_ms=0\nslots=1\n`,
+      ),
+    );
+    expect(gaveUp).toEqual({
+      lock: "tests",
+      outcome: "gave-up",
+      holder,
+      waitMs: 500,
+      heldMs: 0,
+      slots: 1,
+    });
+    expect(classifyLockOutcome(75, gaveUp)).toBe("lock-wait");
+
+    const refused = readLockStatus(
+      write(file, "lock=tests\noutcome=refused\nholder=\nwait_ms=0\nheld_ms=0\nslots=2\n"),
+    );
+    expect(refused).toEqual({
+      lock: "tests",
+      outcome: "refused",
+      holder: "",
+      waitMs: 0,
+      heldMs: 0,
+      slots: 2,
+    });
+    expect(classifyLockOutcome(73, refused)).toBe("could-not-run");
+
+    const held = readLockStatus(
+      write(
+        file,
+        `lock=tests\noutcome=held-too-long\nholder=${holder}\nwait_ms=15\nheld_ms=1200\nslots=1\n`,
+      ),
+    );
+    expect(held).toEqual({
+      lock: "tests",
+      outcome: "held-too-long",
+      holder,
+      waitMs: 15,
+      heldMs: 1200,
+      slots: 1,
+    });
+    expect(classifyLockOutcome(124, held)).toBe("could-not-run");
+
+    const legacy = readLockStatus(write(file, `lock=tests\noutcome=gave-up\nholder=${holder}\n`));
+    expect(legacy).toEqual({ lock: "tests", outcome: "gave-up", holder });
+    expect("waitMs" in legacy!).toBe(false);
+    expect("heldMs" in legacy!).toBe(false);
+    expect("slots" in legacy!).toBe(false);
+
+    const invalidNumbers = readLockStatus(
+      write(file, "lock=tests\noutcome=acquired\nholder=\nwait_ms=-1\nheld_ms=abc\nslots=0\n"),
+    );
+    expect(invalidNumbers).toEqual({ lock: "tests", outcome: "acquired", holder: "" });
+  });
 });
 
 describe("writeInvocation folder mode", () => {
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 2c9948410..0cab7c685 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -170,14 +170,20 @@ export const wholeNumber = (v: FlagValue, flag: string, fallback: number, min =
 /** The env var naming the file the machine-lock `run` wrapper writes its give-up or refusal to. */
 export const LOCK_STATUS_FILE_ENV = "LOCAL_STACK_LOCK_STATUS_FILE";
 
-/** What the machine-lock `run` wrapper wrote to its status file on exit 75, 73 or 124. */
+/** What the machine-lock `run` wrapper wrote to its status file on owned release or exit 75, 73 or 124. */
 export interface LockStatus {
   /** The lock the wrapper was asked for (`tests` for the tests lock). */
   lock: string;
-  /** `gave-up` (exit 75), `refused` (exit 73) or `held-too-long` (exit 124, stopped at the hold limit). */
+  /** `acquired`, `gave-up` (exit 75), `refused` (exit 73) or `held-too-long` (exit 124, stopped at the hold limit). */
   outcome: string;
-  /** Each holder's `who — checkout (pid N, since HH:MM:SS)` note, joined by `; `. */
+  /** Each holder's `who — checkout (pid N, since HH:MM:SS)` note, joined by `; ` (empty on `acquired`). */
   holder: string;
+  /** Milliseconds spent waiting for the lock, when written by the wrapper. */
+  waitMs?: number;
+  /** Milliseconds the command held the lock, when written by the wrapper. */
+  heldMs?: number;
+  /** Concurrency slots configured for the lock, when written by the wrapper. */
+  slots?: number;
 }
 
 /** A fresh status file path for one gate run, in the OS temp folder; the file is not created. */
@@ -210,7 +216,19 @@ export function readLockStatus(file: string): LockStatus | null {
   const lock = fields.get("lock");
   const outcome = fields.get("outcome");
   if (lock === undefined || outcome === undefined) return null;
-  return { lock, outcome, holder: fields.get("holder") ?? "" };
+  const parseNonNegInt = (raw: string | undefined): number | undefined => {
+    if (raw === undefined || !/^\d+$/.test(raw)) return undefined;
+    const n = Number(raw);
+    return Number.isSafeInteger(n) && n >= 0 ? n : undefined;
+  };
+  const status: LockStatus = { lock, outcome, holder: fields.get("holder") ?? "" };
+  const waitMs = parseNonNegInt(fields.get("wait_ms"));
+  const heldMs = parseNonNegInt(fields.get("held_ms"));
+  const slots = parseNonNegInt(fields.get("slots"));
+  if (waitMs !== undefined) status.waitMs = waitMs;
+  if (heldMs !== undefined) status.heldMs = heldMs;
+  if (slots !== undefined && slots >= 1) status.slots = slots;
+  return status;
 }
 
 /** `gate` the gate's own result, `lock-wait` the wait gave up, `could-not-run` the lock refused or stopped the run. */
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 2440cae12..e539a4bf0 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -67,7 +67,7 @@ import {
   type SharedCheckoutRecord,
 } from "./ledgers.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
-import { underTestsLock } from "./junit.js";
+import { appendTestSpan, underTestsLock } from "./junit.js";
 import {
   EXIT_BASE_NOT_DEV,
   FORCE_BUILD,
@@ -996,7 +996,7 @@ function runPush(cwd: string, args: string[], branch: string) {
   const who = `bkit branches push ${branch}`;
   const wait = wholeNumber(process.env.BKIT_LOCK_WAIT_S, "BKIT_LOCK_WAIT_S", 60);
   let res: ReturnType<typeof runGit> | undefined;
-  const { status, lock } = underTestsLock((lockEnv) => {
+  const { status, lock, startedAt, endedAt, lockWaitMs, slots } = underTestsLock((lockEnv) => {
     res = runGit(cwd, args, {
       LOCAL_STACK_LOCK_WAIT_S: String(wait),
       LOCAL_STACK_LOCK_WHO: who,
@@ -1004,6 +1004,17 @@ function runPush(cwd: string, args: string[], branch: string) {
     });
     return res.ok ? 0 : null;
   });
+  if (status !== null) {
+    appendTestSpan(cwd, {
+      step: "branches-push",
+      startedAt,
+      endedAt,
+      testMs: status.heldMs ?? 0,
+      lockWaitMs,
+      outcome: status.outcome,
+      slots,
+    });
+  }
   return {
     ...res!,
     lockHolder: lock === "lock-wait" ? (status?.holder ?? null) : null,
diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index 726f7e514..bdc7649df 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -7,6 +7,7 @@ import { afterEach, describe, expect, it } from "vitest";
 
 import { LOCK_STATUS_FILE_ENV } from "../lib";
 import {
+  appendTestSpan,
   caseLabel,
   logEnv,
   parseJunit,
@@ -159,7 +160,110 @@ describe("underTestsLock", () => {
     });
     expect(run).toMatchObject({ exitCode: null, lock: "could-not-run" });
     expect(fs.existsSync(seen[0]!)).toBe(false);
-    expect(underTestsLock(() => 0)).toEqual({ exitCode: 0, lock: "gate", status: null });
+    expect(underTestsLock(() => 0)).toMatchObject({
+      exitCode: 0,
+      lock: "gate",
+      status: null,
+      lockWaitMs: 0,
+      slots: null,
+    });
+  });
+
+  it("appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists", () => {
+    const dir = tmp();
+    const statusDir = path.join(dir, "docs", "plans", "202612", "logs", "952-done");
+    fs.mkdirSync(statusDir, { recursive: true });
+    const statusFile = path.join(statusDir, "status.jsonl");
+    const completedRows =
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T10:00:00.000Z",
+        }),
+        JSON.stringify({
+          type: "workflow-done",
+          workflow: "build",
+          at: "2026-12-15T10:05:00.000Z",
+        }),
+      ].join("\n") + "\n";
+    fs.writeFileSync(statusFile, completedRows);
+
+    // No IN_PROGRESS run exists in `dir` -> silent no-op.
+    const implicit = appendTestSpan(dir, {
+      step: "tests-changed",
+      startedAt: "2026-12-15T10:06:00.000Z",
+      endedAt: "2026-12-15T10:06:05.000Z",
+      testMs: 4000,
+      lockWaitMs: 1000,
+      outcome: "acquired",
+      slots: 1,
+    });
+    expect(implicit).toBeNull();
+    expect(fs.readFileSync(statusFile, "utf-8")).toBe(completedRows);
+
+    // Explicit file + workflow writes a test-span row unconditionally.
+    const explicitFile = path.join(dir, "explicit-status.jsonl");
+    fs.writeFileSync(explicitFile, "");
+    const written = appendTestSpan(dir, {
+      file: explicitFile,
+      workflow: "build",
+      step: "gate",
+      startedAt: "2026-12-15T10:06:00.000Z",
+      endedAt: "2026-12-15T10:06:05.000Z",
+      testMs: 4000,
+      lockWaitMs: 1000,
+      outcome: "acquired",
+      slots: 2,
+    });
+    expect(written).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "gate",
+      startedAt: "2026-12-15T10:06:00.000Z",
+      endedAt: "2026-12-15T10:06:05.000Z",
+      testMs: 4000,
+      lockWaitMs: 1000,
+      outcome: "acquired",
+      slots: 2,
+    });
+    const rows = fs
+      .readFileSync(explicitFile, "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as Record<string, unknown>);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({ type: "test-span", workflow: "build", step: "gate" });
+
+    // underTestsLock captures timing fields both with a 6-line status file and for lockless callers.
+    const locked = underTestsLock((lockEnv) => {
+      fs.writeFileSync(
+        lockEnv[LOCK_STATUS_FILE_ENV]!,
+        "lock=tests\noutcome=acquired\nholder=\nwait_ms=120\nheld_ms=450\nslots=2\n",
+      );
+      return 0;
+    });
+    expect(locked).toMatchObject({
+      exitCode: 0,
+      lock: "gate",
+      lockWaitMs: 120,
+      slots: 2,
+    });
+    expect(typeof locked.startedAt).toBe("string");
+    expect(typeof locked.endedAt).toBe("string");
+    expect(locked.durationMs).toBeGreaterThanOrEqual(0);
+
+    const lockless = underTestsLock(() => 0);
+    expect(lockless).toMatchObject({
+      exitCode: 0,
+      lock: "gate",
+      status: null,
+      lockWaitMs: 0,
+      slots: null,
+    });
+    expect(typeof lockless.startedAt).toBe("string");
+    expect(typeof lockless.endedAt).toBe("string");
+    expect(lockless.durationMs).toBeGreaterThanOrEqual(0);
   });
 });
 
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 726a1387f..4cb8f203d 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -9,6 +9,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { scriptCommand, testCommand } from "../../shared/package-manager.js";
 import {
   classifyLockOutcome,
@@ -17,6 +18,7 @@ import {
   type LockStatus,
   lockStatusFile,
   readLockStatus,
+  resolveActiveRun,
 } from "../lib.js";
 
 /** The env var naming the JUnit report path `bkit:test:file` must write. */
@@ -65,7 +67,7 @@ export function runToLog(
   return 128 + ((res.signal ? os.constants.signals[res.signal] : undefined) ?? 1);
 }
 
-/** One run under the tests lock: its exit code, the lock's status file, and the two read together. */
+/** One run under the tests lock: its exit code, the lock's status file, timings, and lock outcome. */
 export interface LockedRun<Code extends number | null = number> {
   /** The run's exit code; null when a caller in between (git running a pre-push hook) collapsed it. */
   exitCode: Code;
@@ -73,6 +75,16 @@ export interface LockedRun<Code extends number | null = number> {
   status: LockStatus | null;
   /** `gate` the gate's own result, `lock-wait` the wait gave up, `could-not-run` the lock refused or stopped the run. */
   lock: LockOutcome;
+  /** ISO-8601 UTC timestamp recorded immediately before the run started. */
+  startedAt: string;
+  /** ISO-8601 UTC timestamp recorded immediately after the run ended. */
+  endedAt: string;
+  /** Total wall-clock milliseconds (`endedMs - startedMs`, >= 0). */
+  durationMs: number;
+  /** Milliseconds spent waiting for the tests lock (`status?.waitMs ?? 0`). */
+  lockWaitMs: number;
+  /** Concurrency slots configured for the lock, or null when unmeasured. */
+  slots: number | null;
 }
 
 /**
@@ -85,11 +97,87 @@ export function underTestsLock<Code extends number | null>(
   forwardStatusTo?: string,
 ): LockedRun<Code> {
   const statusPath = lockStatusFile();
+  const startMs = Date.now();
+  const startedAt = new Date(startMs).toISOString();
   const exitCode = run({ [LOCK_STATUS_FILE_ENV]: statusPath });
+  const endMs = Date.now();
+  const endedAt = new Date(endMs).toISOString();
   if (forwardStatusTo && fs.statSync(statusPath, { throwIfNoEntry: false })?.isFile())
     fs.copyFileSync(statusPath, forwardStatusTo);
   const status = readLockStatus(statusPath);
-  return { exitCode, status, lock: classifyLockOutcome(exitCode, status) };
+  const durationMs = Math.max(0, endMs - startMs);
+  const lockWaitMs = status?.waitMs ?? 0;
+  const slots = status?.slots ?? null;
+  return {
+    exitCode,
+    status,
+    lock: classifyLockOutcome(exitCode, status),
+    startedAt,
+    endedAt,
+    durationMs,
+    lockWaitMs,
+    slots,
+  };
+}
+
+export interface TestSpanInput {
+  /** Explicit status.jsonl path; when given alongside `workflow`, writes unconditionally. */
+  file?: string;
+  /** Explicit workflow name; required with `file` for unconditional writes. */
+  workflow?: string;
+  /** Optional feature id for `resolveActiveRun` when `file` is omitted. */
+  fid?: string;
+  /** Step or command label (e.g. `"gate"`, `"tests-changed"`, `"branches-push"`). */
+  step: string;
+  startedAt: string;
+  endedAt: string;
+  testMs: number;
+  lockWaitMs: number;
+  outcome: string;
+  slots: number | null;
+}
+
+/**
+ * Append a `type: "test-span"` mark row to `status.jsonl`. Explicit `file` + `workflow` writes
+ * unconditionally (matching `appendTestRun`); implicit callers resolve via `resolveActiveRun`
+ * and silently no-op when no `IN_PROGRESS` workflow run exists.
+ */
+export function appendTestSpan(cwd: string, input: TestSpanInput): Record<string, unknown> | null {
+  let targetFile: string;
+  let targetWorkflow: string;
+  if (input.file !== undefined && input.workflow !== undefined) {
+    targetFile = path.resolve(cwd, input.file);
+    targetWorkflow = input.workflow;
+  } else {
+    const active = resolveActiveRun({
+      cwd,
+      file: input.file,
+      fid: input.fid,
+      workflow: input.workflow,
+    });
+    if (active === undefined) return null;
+    targetFile = active.file;
+    targetWorkflow = active.workflow;
+  }
+  const row: { type: string } & Record<string, unknown> = {
+    type: "test-span",
+    workflow: targetWorkflow,
+    step: input.step,
+    at: statusTimestamp(),
+    startedAt: input.startedAt,
+    endedAt: input.endedAt,
+    testMs: Math.max(0, Math.round(input.testMs)),
+    lockWaitMs: Math.max(0, Math.round(input.lockWaitMs)),
+    outcome: input.outcome,
+    slots: input.slots,
+  };
+  try {
+    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
+    fs.appendFileSync(targetFile, appendLine(row));
+    return row;
+  } catch {
+    return null;
+  }
 }
 
 /**
@@ -467,17 +555,36 @@ export function runTestFile(
   exitCode: number;
   cases: JunitCase[] | null;
   lockStatus: LockStatus | null;
+  startedAt: string;
+  endedAt: string;
+  durationMs: number;
+  lockWaitMs: number;
+  slots: number | null;
 } {
   const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-report-"));
   const report = path.join(dir, "junit.xml");
   const statusFile = path.join(dir, "lock-status");
   const command = [...scriptCommand(BKIT_TEST_FILE_SCRIPT), test];
+  const startMs = Date.now();
+  const startedAt = new Date(startMs).toISOString();
   const exitCode = runToLog(command, top, log, {
     [REPORT_ENV]: report,
     [LOCK_STATUS_FILE_ENV]: statusFile,
   });
+  const endMs = Date.now();
+  const endedAt = new Date(endMs).toISOString();
   const lockStatus = readLockStatus(statusFile);
   const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
   fs.rmSync(dir, { recursive: true, force: true });
-  return { command, exitCode, cases, lockStatus };
+  return {
+    command,
+    exitCode,
+    cases,
+    lockStatus,
+    startedAt,
+    endedAt,
+    durationMs: Math.max(0, endMs - startMs),
+    lockWaitMs: lockStatus?.waitMs ?? 0,
+    slots: lockStatus?.slots ?? null,
+  };
 }
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 5039a4610..de3df1eb1 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -42,6 +42,7 @@ import {
   readFailureReports,
   reportFailures,
   resolvePreservingLeaf,
+  appendTestSpan,
   runTestFile,
   type CapturedReportEntry,
   type JunitCase,
@@ -706,6 +707,13 @@ function diagnoseFailures(
     path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`),
   );
 
+  const diagSpans: Array<{
+    startedAt: string;
+    endedAt: string;
+    testMs: number;
+    outcome: string;
+    slots: number | null;
+  }> = [];
   for (const [index, file] of files.entries()) {
     const sameCase = (original: JunitCase, candidate: JunitCase) =>
       candidate.name === original.name &&
@@ -714,6 +722,13 @@ function diagnoseFailures(
       (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
     const output = path.join(dir, `${index}.log`);
     const ran = runTestFile(top, file, output);
+    diagSpans.push({
+      startedAt: ran.startedAt,
+      endedAt: ran.endedAt,
+      testMs: ran.durationMs,
+      outcome: ran.lockStatus?.outcome ?? "acquired",
+      slots: ran.slots,
+    });
     const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
     const cases = ran.cases;
     const claimed = new Set<JunitCase>();
@@ -775,6 +790,17 @@ function diagnoseFailures(
   fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n", {
     mode: 0o600,
   });
+  for (const span of diagSpans) {
+    appendTestSpan(top, {
+      step: "tests-base",
+      startedAt: span.startedAt,
+      endedAt: span.endedAt,
+      testMs: span.testMs,
+      lockWaitMs: 0,
+      outcome: span.outcome,
+      slots: span.slots,
+    });
+  }
   return {
     diagnostic,
     evidenceId:
@@ -1004,6 +1030,15 @@ export const testsBaseVerb: VerbSpec = {
         refuseUnsafeTarget(top, logDir, "dir", logDir);
         refuseUnsafeTarget(top, targetLog, "file", targetLog);
         const ran = runTestFile(tmp, f, targetLog);
+        appendTestSpan(top, {
+          step: "tests-base",
+          startedAt: ran.startedAt,
+          endedAt: ran.endedAt,
+          testMs: ran.durationMs,
+          lockWaitMs: 0,
+          outcome: ran.lockStatus?.outcome ?? "acquired",
+          slots: ran.slots,
+        });
         result.files.set(f, ran.cases);
         result.exits.set(f, ran.exitCode);
       });
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 4fc4fe44b..1cdd4e6b1 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -25,7 +25,7 @@ import {
 } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { runGateUnderLock } from "./junit.js";
+import { appendTestSpan, runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
@@ -487,6 +487,20 @@ export const testsChangedVerb: VerbSpec = {
     const { exitCode, status: lockStatus, lock: lockExit } = run;
     const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
     const lockWait = lockExit === "lock-wait";
+    const spanLockWaitMs = run.lockWaitMs;
+    const spanTestMs = lockWait
+      ? 0
+      : (lockStatus?.heldMs ?? Math.max(0, run.durationMs - spanLockWaitMs));
+    appendTestSpan(top, {
+      fid: branchFid(top),
+      step: "tests-changed",
+      startedAt: run.startedAt,
+      endedAt: run.endedAt,
+      testMs: spanTestMs,
+      lockWaitMs: spanLockWaitMs,
+      outcome: lockStatus?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+      slots: run.slots,
+    });
     const verdict = couldNotRun || lockWait ? null : exitCode === 0 ? "PASS" : "FAIL";
     const lockHolder = lockWait ? (lockStatus?.holder ?? null) : null;
     ctx.emit({ files, gate, scope, exitCode, verdict, lockHolder });
diff --git a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
index 731f9d8b7..0ccf06da9 100644
--- a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
@@ -328,7 +328,22 @@ describe("tests lock through a consumer's wrapped gate", () => {
       row: null,
       lockHolder: expect.stringContaining("external holder"),
     });
-    expect(fs.readFileSync(path.join(cwd, "status.jsonl"), "utf-8")).toBe("");
+    const rows = fs
+      .readFileSync(path.join(cwd, "status.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .filter(Boolean)
+      .map((line) => JSON.parse(line) as Record<string, unknown>);
+    expect(rows.filter((r) => r.type === "test-run")).toHaveLength(0);
+    expect(rows.filter((r) => r.type === "test-span")).toEqual([
+      expect.objectContaining({
+        type: "test-span",
+        workflow: "build",
+        step: "gate",
+        outcome: "gave-up",
+        testMs: 0,
+      }),
+    ]);
     expect(events()).toEqual([]);
   });
 
@@ -857,3 +872,222 @@ describe("bkit tests helper progress through a symlinked checkout", () => {
     ]);
   });
 });
+
+describe("test-span and test-run timing rows across workflow commands", () => {
+  const readJsonl = (file: string): Array<Record<string, unknown>> =>
+    fs.existsSync(file)
+      ? fs
+          .readFileSync(file, "utf-8")
+          .trim()
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line) as Record<string, unknown>)
+      : [];
+
+  it("records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry", async () => {
+    const statusFile = path.join(cwd, "status.jsonl");
+    const holder = await hold();
+    const giveUp = execute([
+      ...runArgs("logs/give-up.md"),
+      "--lock-wait-s=0",
+      "--file=status.jsonl",
+      "--workflow=build",
+      "--step=gate",
+    ]);
+    await stopGroup(holder.child);
+
+    expect(giveUp.status, giveUp.stderr).toBe(81);
+    const afterGiveUp = readJsonl(statusFile);
+    expect(afterGiveUp.filter((r) => r.type === "test-run")).toHaveLength(0);
+    const giveUpSpans = afterGiveUp.filter((r) => r.type === "test-span");
+    expect(giveUpSpans).toHaveLength(1);
+    expect(giveUpSpans[0]).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "gate",
+      outcome: "gave-up",
+      testMs: 0,
+      slots: 1,
+    });
+    expect(typeof giveUpSpans[0]!.startedAt).toBe("string");
+    expect(typeof giveUpSpans[0]!.endedAt).toBe("string");
+    expect(typeof giveUpSpans[0]!.lockWaitMs).toBe("number");
+    expect(Number(giveUpSpans[0]!.lockWaitMs)).toBeGreaterThanOrEqual(0);
+
+    const retry = execute([
+      ...runArgs("logs/retry.md"),
+      "--lock-wait-s=5",
+      "--file=status.jsonl",
+      "--workflow=build",
+      "--step=gate",
+    ]);
+    expect(retry.status, retry.stderr).toBe(0);
+    const afterRetry = readJsonl(statusFile);
+    const runs = afterRetry.filter((r) => r.type === "test-run");
+    expect(runs).toHaveLength(1);
+    expect(runs[0]).toMatchObject({
+      type: "test-run",
+      workflow: "build",
+      step: "gate",
+      slots: 1,
+    });
+    expect(typeof runs[0]!.startedAt).toBe("string");
+    expect(typeof runs[0]!.durationMs).toBe("number");
+    expect(Number(runs[0]!.durationMs)).toBeGreaterThanOrEqual(0);
+    expect(typeof runs[0]!.lockWaitMs).toBe("number");
+    expect(Number(runs[0]!.lockWaitMs)).toBeGreaterThanOrEqual(0);
+
+    const spans = afterRetry.filter((r) => r.type === "test-span");
+    expect(spans).toHaveLength(2);
+    expect(spans[1]).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "gate",
+      outcome: "acquired",
+      slots: 1,
+    });
+    expect(typeof spans[1]!.startedAt).toBe("string");
+    expect(typeof spans[1]!.endedAt).toBe("string");
+    expect(typeof spans[1]!.testMs).toBe("number");
+    expect(Number(spans[1]!.testMs)).toBeGreaterThanOrEqual(0);
+    expect(typeof spans[1]!.lockWaitMs).toBe("number");
+    expect(Number(spans[1]!.lockWaitMs)).toBeGreaterThanOrEqual(0);
+  });
+
+  it("records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts", () => {
+    const statusRel = "docs/plans/202612/logs/952-span-test/status.jsonl";
+    const statusFile = path.join(cwd, statusRel);
+    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
+    fs.writeFileSync(
+      statusFile,
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-15T10:00:00.000Z",
+      }) + "\n",
+    );
+
+    const spansNow = () => readJsonl(statusFile).filter((r) => r.type === "test-span");
+
+    // 1. tests changed
+    fs.appendFileSync(path.join(cwd, TEST), "// changed for span test\n");
+    const changed = execute(["changed", `--fallback=${GATE}`, "--lock-wait-s=5"]);
+    expect(changed.status, changed.stderr).toBe(0);
+    expect(spansNow().length).toBeGreaterThanOrEqual(1);
+    const afterChangedCount = spansNow().length;
+
+    // 2. tests red (lock-free -> lockWaitMs: 0)
+    fs.appendFileSync(
+      statusFile,
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tests",
+        group: 1,
+        status: "DONE",
+        at: "2026-12-15T10:00:01.000Z",
+      }) + "\n",
+    );
+    const red = execute([
+      "red",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--group=1",
+      "--plan=plan.md",
+      "--log=logs/red.md",
+    ]);
+    expect(red.status, red.stderr).toBe(0);
+    expect(spansNow().length).toBeGreaterThan(afterChangedCount);
+    expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
+    const afterRedCount = spansNow().length;
+
+    // 3. tests green (lock-free -> lockWaitMs: 0)
+    fs.writeFileSync(
+      path.join(cwd, "report.mjs"),
+      `import fs from "node:fs";\nfs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite tests="1" failures="0"><testcase name="${NAME}" file="${TEST}"/></testsuite>');\nprocess.exit(0);\n`,
+    );
+    const green = execute([
+      "green",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--group=1",
+      "--plan=plan.md",
+      "--log=logs/green.md",
+    ]);
+    expect(green.status, green.stderr).toBe(0);
+    expect(spansNow().length).toBeGreaterThan(afterRedCount);
+    expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
+    const afterGreenCount = spansNow().length;
+
+    // 4. tests base (runs runTestFile in throwaway base checkout, records test-span in active top status.jsonl)
+    const remote = path.join(tmp, "origin.git");
+    spawnSync("git", ["init", "--bare", "-q", remote], { env, encoding: "utf-8" });
+    git("remote", "add", "origin", remote);
+    git("push", "-q", "-u", "origin", "dev");
+
+    const baseLog = path.join(cwd, "logs", "base-gate.md");
+    const baseReports = `${baseLog}.reports`;
+    fs.mkdirSync(baseReports, { recursive: true });
+    fs.writeFileSync(baseLog, "failed gate\n");
+    fs.writeFileSync(
+      path.join(baseReports, "junit.xml"),
+      `<testsuite tests="1" failures="1"><testcase name="${NAME}" file="${TEST}"><failure message="boom">failed</failure></testcase></testsuite>`,
+    );
+    const baseRes = execute([
+      "base",
+      "--log=logs/base-gate.md",
+      `--file=${statusRel}`,
+      "--workflow=build",
+    ]);
+    expect(baseRes.status, baseRes.stderr).toBe(0);
+    expect(spansNow().length).toBeGreaterThan(afterGreenCount);
+    expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
+    const afterBaseCount = spansNow().length;
+
+    // 5. branches push with pre-push running `bkit ci push-gate` (preserves push receipt!)
+    git("checkout", "-q", "-b", "feat/952-span-test");
+    fs.appendFileSync(path.join(cwd, "src", "feature.ts"), "export const ok = true;\n");
+    git("add", "src/feature.ts", "report.mjs", TEST);
+    git("commit", "-q", "-m", "feat(952-span-test): add feature");
+
+    const hookPath = path.join(cwd, ".git", "hooks", "pre-push");
+    fs.writeFileSync(
+      hookPath,
+      `#!/bin/sh\nexec "${requireTsx()}" "${CLI}" ci push-gate --gate=${GATE}\n`,
+      {
+        mode: 0o755,
+      },
+    );
+
+    const push = spawnSync(
+      requireTsx(),
+      [CLI, "branches", "push", "--mode=feature", "--set-upstream", "--json"],
+      {
+        cwd,
+        env,
+        encoding: "utf-8",
+        timeout: BUDGET.testTimeout,
+      },
+    );
+    expect(push.status, push.stderr).toBe(0);
+    expect(spansNow().length).toBeGreaterThan(afterBaseCount);
+    const pushSpan = spansNow().at(-1)!;
+    expect(pushSpan).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      slots: 1,
+    });
+    expect(typeof pushSpan.testMs).toBe("number");
+    expect(typeof pushSpan.lockWaitMs).toBe("number");
+
+    const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd,
+      env,
+      encoding: "utf-8",
+    }).stdout.trim();
+    const receiptFile = path.join(cwd, ".git", "bkit-outbox", "push-gates", `${headSha}.json`);
+    expect(fs.existsSync(receiptFile), "push receipt missing after branches push").toBe(true);
+    const receipt = JSON.parse(fs.readFileSync(receiptFile, "utf-8")) as Record<string, unknown>;
+    expect(receipt).toMatchObject({ sha: headSha, gate: GATE, passed: true });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 1a6fb7442..9f71d1a85 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -4852,8 +4852,9 @@ describe("bkit tests red / green", () => {
         block: null,
       },
     ]);
-    const [row] = rows();
-    expect(rows()).toHaveLength(1);
+    const stepRows = rows().filter((entry) => entry.type === "step-done");
+    const [row] = stepRows;
+    expect(stepRows).toHaveLength(1);
     expect(row).toMatchObject({
       type: "step-done",
       workflow: "build",
@@ -4886,7 +4887,8 @@ describe("bkit tests red / green", () => {
     ]);
     expect(states(r)).toEqual([`${NAME}:vacuous`]);
     expect(r.err).toContain("vacuous");
-    expect(rows()[0]!.tests).toMatchObject([{ state: "vacuous" }]);
+    const stepRows = rows().filter((entry) => entry.type === "step-done");
+    expect(stepRows[0]!.tests).toMatchObject([{ state: "vacuous" }]);
     expect(redReport()).toContain("Gaps: 1");
     expect(redReport()).toContain("`vacuous`");
   });
@@ -5044,7 +5046,11 @@ describe("bkit tests red / green", () => {
     expect(second.json).toMatchObject({ attempt: 2, skipped: 1, gaps: [] });
     expect(states(second)).toEqual(["third:red"]);
     expect(second.err).toContain("1 planned test(s) already red, not run again");
-    expect(rows().map((r) => (r.tests as unknown[]).length)).toEqual([1, 1]);
+    expect(
+      rows()
+        .filter((r) => r.type === "step-done")
+        .map((r) => (r.tests as unknown[]).length),
+    ).toEqual([1, 1]);
     // Green sees both rows: neither test is no-red.
     vi.stubEnv("FAKE_EXIT", "0");
     vi.stubEnv("FAKE_JUNIT", junit(passed(NAME), passed("third")));
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 6f35d20a1..4afdde53a 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -89,6 +89,7 @@ import {
   reportFailures,
   publishTargetProblem,
   resolvePreservingLeaf,
+  appendTestSpan,
   runGateUnderLock,
   runTestFile,
   runToLog,
@@ -554,6 +555,10 @@ function appendTestRun(
     failedTests?: string[];
     failedTestsTruncated?: true;
     localEvidence?: LocalEvidenceRef;
+    startedAt?: string;
+    durationMs?: number;
+    lockWaitMs?: number;
+    slots?: number | null;
   },
   displayArg = file,
 ): Record<string, unknown> {
@@ -577,6 +582,10 @@ function appendTestRun(
     ...(r.failedTests === undefined ? {} : { failedTests: r.failedTests }),
     ...(r.failedTestsTruncated === undefined ? {} : { failedTestsTruncated: true }),
     ...(r.localEvidence === undefined ? {} : { localEvidence: r.localEvidence }),
+    ...(r.startedAt === undefined ? {} : { startedAt: r.startedAt }),
+    ...(r.durationMs === undefined ? {} : { durationMs: r.durationMs }),
+    ...(r.lockWaitMs === undefined ? {} : { lockWaitMs: r.lockWaitMs }),
+    ...(r.slots === undefined ? {} : { slots: r.slots }),
     ...r.evidence,
   };
   const problem = testRunProblem(row);
@@ -3328,6 +3337,27 @@ export const testsCommand: CommandSpec = {
           const lockExit = lock.run?.lock ?? "gate";
           const lockWait = lockExit === "lock-wait";
           const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
+          const spanLockWaitMs = lock.run?.lockWaitMs ?? 0;
+          const spanTestMs = lockWait
+            ? 0
+            : (lock.run?.status?.heldMs ??
+              Math.max(0, (lock.run?.durationMs ?? 0) - spanLockWaitMs));
+          const spanSlots = lock.run?.slots ?? null;
+          const writeSpan = () => {
+            if (lock.run === undefined) return;
+            appendTestSpan(top, {
+              file: status,
+              workflow,
+              fid,
+              step: step ?? "tests-run",
+              startedAt: lock.run.startedAt,
+              endedAt: lock.run.endedAt,
+              testMs: spanTestMs,
+              lockWaitMs: spanLockWaitMs,
+              outcome: lock.run.status?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+              slots: spanSlots,
+            });
+          };
           const lines =
             lockExit === "gate"
               ? Number(tailRaw) > 0
@@ -3336,6 +3366,11 @@ export const testsCommand: CommandSpec = {
               : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
           for (const line of lines) ctx.log(line);
           if (lockWait) {
+            if (status !== undefined) {
+              withStatusAppendLock(top, status, () => writeSpan(), statusArg);
+            } else {
+              writeSpan();
+            }
             ctx.emit({
               source: "local",
               verdict: null,
@@ -3598,7 +3633,7 @@ export const testsCommand: CommandSpec = {
                         }
                       }
                     }
-                    return appendTestRun(
+                    const appended = appendTestRun(
                       top,
                       status,
                       {
@@ -3616,12 +3651,23 @@ export const testsCommand: CommandSpec = {
                         tested,
                         ...failedFields,
                         localEvidence,
+                        ...(lock.run === undefined
+                          ? {}
+                          : {
+                              startedAt: lock.run.startedAt,
+                              durationMs: spanTestMs,
+                              lockWaitMs: spanLockWaitMs,
+                              slots: spanSlots,
+                            }),
                       },
                       statusArg,
                     );
+                    writeSpan();
+                    return appended;
                   },
                   statusArg,
                 );
+          if (status === undefined) writeSpan();
 
           // Publish compatibility views only after private sealing and formal row publication complete.
           if (logPublishFailed === null) {
@@ -3906,7 +3952,19 @@ export const testsCommand: CommandSpec = {
                 continue;
               }
             }
-            const { exitCode, cases } = runTestFile(top, file, runLog);
+            const ran = runTestFile(top, file, runLog);
+            const { exitCode, cases } = ran;
+            appendTestSpan(top, {
+              file: status,
+              workflow,
+              step: "tests-red",
+              startedAt: ran.startedAt,
+              endedAt: ran.endedAt,
+              testMs: ran.durationMs,
+              lockWaitMs: 0,
+              outcome: ran.lockStatus?.outcome ?? "acquired",
+              slots: ran.slots,
+            });
             outputs.push({
               title: `Runner output — \`${file}\``,
               text: fs.readFileSync(runLog, "utf-8"),
@@ -4139,7 +4197,19 @@ export const testsCommand: CommandSpec = {
           if (cached !== undefined) return cached;
           const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-green-"));
           const runLog = path.join(dir, "output.log");
-          const { exitCode, cases } = runTestFile(top, test, runLog);
+          const ran = runTestFile(top, test, runLog);
+          const { exitCode, cases } = ran;
+          appendTestSpan(top, {
+            file: statusPath,
+            workflow,
+            step: "tests-green",
+            startedAt: ran.startedAt,
+            endedAt: ran.endedAt,
+            testMs: ran.durationMs,
+            lockWaitMs: 0,
+            outcome: ran.lockStatus?.outcome ?? "acquired",
+            slots: ran.slots,
+          });
           const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
           fs.rmSync(dir, { recursive: true, force: true });
           if (COULD_NOT_RUN_EXIT_CODES.has(exitCode)) {
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index b1f79f275..11698ae1f 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -3,6 +3,7 @@
 // of the shared `.agents/` files.
 
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -395,6 +396,72 @@ describe("machine-lock copy migration", () => {
       warn.mockRestore();
     }
   });
+
+  const taggedReleases = [
+    {
+      version: "v6.2.0",
+      fixture: path.join(getPkgRoot(), "tests/fixtures/machine-lock/machine-lock-6.2.0.sh"),
+      sha256: "4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72",
+    },
+    {
+      version: "v6.3.0",
+      fixture: path.join(getPkgRoot(), "tests/fixtures/machine-lock/machine-lock-6.3.0.sh"),
+      sha256: "13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c",
+    },
+  ] as const;
+
+  const sha256Of = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
+
+  it("replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity", () => {
+    for (const release of taggedReleases) {
+      const baseline = fs.readFileSync(release.fixture);
+      expect(sha256Of(baseline), release.version).toBe(release.sha256);
+
+      seed(baseline);
+      const dry = migrate(true);
+      expect(fs.readFileSync(lock), `${release.version} dry-run preserved bytes`).toEqual(baseline);
+      expect(dry.writes, `${release.version} dry-run writes`).toEqual([
+        { path: lock, action: "update", unhashed: true },
+      ]);
+
+      const first = migrate();
+      expect(first, `${release.version} real upgrade parity`).toEqual(dry);
+      expect(fs.readFileSync(lock), `${release.version} updated to current template`).toEqual(
+        currentLock,
+      );
+      expect(fs.readFileSync(lock, "utf8"), `${release.version} timing template`).toContain(
+        "wait_ms=",
+      );
+
+      expect(migrate().writes, `${release.version} second upgrade idempotent`).toEqual([]);
+    }
+  });
+
+  it("keeps consumer-edited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies lacking wait_ms= and prints the merge warning", () => {
+    for (const release of taggedReleases) {
+      const baseline = fs.readFileSync(release.fixture);
+      expect(sha256Of(baseline), release.version).toBe(release.sha256);
+
+      const custom = Buffer.concat([baseline, Buffer.from("\n# consumer customization\n")]);
+      expect(custom.toString("utf8"), release.version).not.toContain("wait_ms=");
+      seed(custom);
+
+      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+      try {
+        expect(migrate().writes, `${release.version} edited writes`).toEqual([]);
+        expect(fs.readFileSync(lock), `${release.version} edited preserved bytes`).toEqual(custom);
+        const lines = warn.mock.calls.map((c) => String(c[0]));
+        const timingWarnings = lines.filter((l) => l.includes("wait_ms="));
+        expect(timingWarnings, `${release.version} merge warning`).toHaveLength(1);
+        expect(timingWarnings[0]).toContain(lock);
+        expect(timingWarnings[0]).toContain(template);
+        expect(timingWarnings[0]).toContain("by hand");
+        expect(timingWarnings[0]).toContain("0");
+      } finally {
+        warn.mockRestore();
+      }
+    }
+  });
 });
 
 describe("bkit canonical docs pass (runBkitDocs, #218)", () => {
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 9d40fbd78..4aed00dbb 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -828,15 +828,17 @@ function migrateSlopTypeSuppression(dryRun: boolean, ws: WriteSet, logPrefix: st
   console.log(`${logPrefix} ${tag}core: ${file} — slop plugin updated`);
 }
 
-// sha256 of every released scripts/ci/bkit-machine-lock.sh text older than the current template (6.1.0, 6.1.1).
+// sha256 of every released scripts/ci/bkit-machine-lock.sh text older than the current template (6.1.0, 6.1.1, 6.2.0, 6.3.0).
 const SHIPPED_MACHINE_LOCK_HASHES: readonly string[] = [
   "63ee5873795fd06b60e1f13c238c9e3c44d9f6dc76a50fe271793de6ad284e87",
+  "4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72",
+  "13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c",
 ];
 
-// Migration (6.1.0-6.2.x installs, docs/migrations.md): replace an unedited adopted machine-lock
+// Migration (6.1.0-6.3.0 installs, docs/migrations.md): replace an unedited adopted machine-lock
 // copy with the current template; warn about an edited copy that lacks the queue, never writes
-// the status file or has no hold limit. A copy that starts bkit-test-awake.mjs gets that file
-// beside it (see `migrateHoldSupervisor`).
+// the status file, has no hold limit or omits wait_ms=/held_ms= timings. A copy that starts
+// bkit-test-awake.mjs gets that file beside it (see `migrateHoldSupervisor`).
 function migrateMachineLockCopy(dryRun: boolean, ws: WriteSet, logPrefix: string): void {
   const file = path.join("scripts", "ci", "bkit-machine-lock.sh");
   const stat = fs.lstatSync(file, { throwIfNoEntry: false });
@@ -881,6 +883,11 @@ function migrateMachineLockCopy(dryRun: boolean, ws: WriteSet, logPrefix: string
       "the copy has no LOCAL_STACK_LOCK_HOLD_S hold limit",
       "a hung run holds the tests lock until someone stops it by hand",
     );
+  if (!text.includes("wait_ms="))
+    manual(
+      "the copy writes no wait_ms= / held_ms= timings to the lock status file",
+      "lock-wait and held-time durations stay 0 until merged",
+    );
 }
 
 // sha256 of every scripts/ci/bkit-test-awake.mjs template text in history older than the current one.
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index b7edf5666..8aaae16c8 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -89,7 +89,7 @@ Each `kind` goes to one file. Its writers:

<!-- prettier-ignore -->
 | Kind | File | Written by |
 | --- | --- | --- |
 | `compliance` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (its grader, one row per rule); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
-| `outcome` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (one row per workflow run, keyed by `repo`+`by.workflow`+`run.parentSha`); re-appended by the close's CI dispatch (§ Per-Kind Fields); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
+| `outcome` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (one row per workflow run, keyed by `repo`+`by.workflow`+`run.parentSha`); `bkit workflows fail` (one `ending: "failed"` row per failed run, keyed by `time.start`); re-appended by the close's CI dispatch (§ Per-Kind Fields); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `counter` | `.bkit/stats.jsonl` | `bkit workflows close` of design / plan / build / debug / ship (attempt counters); utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `chat` | `harvest/stats.jsonl` (bkit repo only) | bkit's harvest script: per agent chat on the maintainer's machine, any repo or host |
 | `run` | `harvest/stats.jsonl` (bkit repo only) | Same script: per workflow run in the run logs of every repo a chat ran in |
@@ -138,9 +138,9 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Block | Shape |
 | --- | --- |
-| `time` | `{start, end, totalMinutes}` (`end` - `start`); `chat` / `run` add `activeMinutes`, `lastActivity`. |
+| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`); `split` = `{agentWork, tests, lockWait, ownerWait, idle}` (`idle` `null` when unmeasured; numeric parts sum to `totalMinutes` within 0.5 min); `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`; `chat` / `run` add `activeMinutes`, `lastActivity`. |
 | `lines` | `{total:{added,deleted,changed,files}, code, tests, docs, merges}`; each part `{added,deleted,files}`; `changed` = `added` + `deleted`. git `--numstat` from the run's first to last commit, first-parent, cut at merges (dev syncs out); `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` out. `null` = git lacks the commits or the first is not an ancestor of the last. |
-| `steps` | `{total:{n,totalMinutes,activeMinutes?}, byStep:{<step>:{n,totalMinutes,activeMinutes?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` rows skipped (they mark a chat or an owner wait, not a step); time before the first step only in `time.totalMinutes`. `activeMinutes` on `run` only. |
+| `steps` | `{total:{n,totalMinutes,activeMinutes?,split?}, byStep:{<step>:{n,totalMinutes,activeMinutes?,split?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped (they mark a chat, an owner wait or a test span, not a step); time before the first step only in `time.totalMinutes`; `split` uses the five-way `time.split` shape (`total.split` sums `byStep[*].split` within 0.1 min per part). `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
 | `plan` | `{source:"file"\|"converted", total:{tasks,kb}, groups:[{tasks:[{tests,testFiles}]}]}`. `converted` = the build rewrote its input into `{FID}-plan.md` (a `build-plan-convert` status row). `total.tasks` = the sum over `groups`; `tests` / `testFiles` `null` = task has no `TEST FIRST`. `schema: 2` rows hold `source:"file"\|"brief"` (`brief` = no plan file, carries only `source`), `subPlans:[{kb, tasks}]` in place of `groups` and `complexity:{verdict,tasksChecked,reasons?}` — read as stored; the `workflowTelemetry` baseline counts `brief` as `converted`. |
 | `build` | `{verify:[{group,attempt,verdict,failures}], gapsRemediate:[{group,attempt,verdict,strategy}], holistic:{verdict,failures}\|null, challenge:{verdict, findings:{total,CRITICAL,HIGH,MEDIUM,LOW}\|null, gate?:{size,linesChanged,filesChanged,skipped}}\|null, redTests}`; `gate` = the run's latest `challenge-gate` status row (`bkit challenge gate`; `skipped` = challenge-1 left out on a small change), absent when the run has none; `findings` = plan tasks `bkit challenge merge` appended (by `**Severity:**`) plus its `LOW` deferral rows this run (`by.step` `build-challenge`); `redTests` = `build-tests-red` step rows. |
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?` (closed enum: `max-attempts` / `rebase-conflict` / `deferred-blocked` / `ci-failed` / `lock-failed` / `summary-failed` / `step-error`; required iff `ending` is `"failed"`), `failedStep?:string` (failing step name; only when `ending` is `"failed"`), `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
@@ -396,7 +396,7 @@ Identity is a tuple, not a bare `ts`:

<!-- prettier-ignore -->
 | Kind | Identity tuple |
 | --- | --- |
 | `compliance` | `(repo, by.workflow, run.parentSha, rule.id)` |
-| `outcome` | `(repo, by.workflow, run.parentSha)` — `run.pr` / `ts` fallback on rows without `run.parentSha`; newest `ts` wins, so a re-appended outcome supersedes |
+| `outcome` | `(repo, by.workflow, run.parentSha)` — `run.pr` / `ts` fallback on rows without `run.parentSha`; rows with `ending: "failed"` anchor on `failed:<time.start>` instead so a failed run never overwrites a closed run at the same `parentSha`; newest `ts` wins, so a re-appended outcome supersedes |
 | `counter` | `(repo, by.workflow, run.parentSha, counter.name)` |
 | `friction` \| `deferral` \| `failure` \| `knowledge` \| `decision` \| `feature` \| `chat` \| `run` | `(kind, repo, key)` |
 
diff --git a/.bkit/stats.md b/.bkit/stats.md
index 4d439f157..7ffe84054 100644
--- a/.bkit/stats.md
+++ b/.bkit/stats.md
@@ -12,19 +12,19 @@
 <!-- prettier-ignore -->
 | Kind | Workflow rows | Direct-chat rows |
 | --- | --- | --- |
-| compliance | 353 | 0 |
-| deferral | 263 | 267 |
-| counter | 181 | 0 |
-| outcome | 176 | 0 |
-| friction | 13 | 0 |
+| compliance | 437 | 0 |
+| deferral | 410 | 306 |
+| counter | 223 | 0 |
+| outcome | 218 | 0 |
+| friction | 23 | 4 |
 
 <!-- prettier-ignore -->
 | Workflow | Rows |
 | --- | --- |
-| build | 526 |
-| plan | 287 |
-| utility | 267 |
-| design | 88 |
+| build | 702 |
+| plan | 404 |
+| utility | 310 |
+| design | 120 |
 | ship | 74 |
 | debug | 8 |
 | unknown | 2 |
@@ -39,22 +39,22 @@ Rows a workflow close wrote at the end of a design, plan, build, debug or ship r
 <!-- prettier-ignore -->
 | Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
 | --- | --- | --- | --- | --- |
-| 176 | 748.1 | 208.7 | 13 | 17630.6 |
+| 218 | 801.8 | 219.8 | 13 | 17630.6 |
 
 ### Change size vs failures
 
-A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.
+A run counts as an error when it added failures. Dispatch-size threshold: 50 lines added.
 
 <!-- prettier-ignore -->
 | Lines added | Runs | Errors | Error rate |
 | --- | --- | --- | --- |
-| XS (0–49) | 65 | 25 | 38.5% |
-| S (50–199) | 11 | 5 | 45.5% |
-| M (200–499) | 20 | 7 | 35.0% |
-| L (500–999) | 19 | 9 | 47.4% |
-| XL (1000+) | 61 | 31 | 50.8% |
+| XS (0–49) | 85 | 29 | 34.1% |
+| S (50–199) | 13 | 7 | 53.8% |
+| M (200–499) | 23 | 9 | 39.1% |
+| L (500–999) | 24 | 12 | 50.0% |
+| XL (1000+) | 73 | 38 | 52.1% |
 
-Attempt counters: 173 counted by the shell (trusted), 3 reported by the model (untrusted).
+Attempt counters: 215 counted by the shell (trusted), 3 reported by the model (untrusted).
 
 ### Build challenge size
 
@@ -63,47 +63,69 @@ Small changes (under 300 lines and 10 files) run the security reviewer alone.
 <!-- prettier-ignore -->
 | Runs | Small (challenge-1 skipped) | Large |
 | --- | --- | --- |
-| 84 | 9 | 75 |
+| 104 | 9 | 95 |
 
 ### Agent context peaks
 
-Cap: 160000 tokens per agent. 112 of 176 runs recorded context.
+Cap: 160000 tokens per agent. 138 of 218 runs recorded context.
 
 <!-- prettier-ignore -->
 | Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
 | --- | --- | --- | --- | --- |
-| orchestrator | 19 | 19 | 605993 | 9 |
-| bkit-build-challenge-2 | 99 | 56 | 271539 | 24 |
-| bkit-plan-generate | 21 | 21 | 267715 | 21 |
-| bkit-plan-review-2 | 21 | 21 | 267082 | 21 |
-| bkit-build-challenge-1 | 87 | 47 | 266956 | 33 |
-| bkit-build-plan-tasks | 212 | 54 | 266231 | 5 |
-| bkit-plan-review-1 | 21 | 21 | 265114 | 20 |
-| bkit-plan-update | 21 | 21 | 264188 | 18 |
-| bkit-build-plan-tests | 212 | 53 | 262237 | 1 |
+| orchestrator | 24 | 24 | 605993 | 11 |
+| bkit-build-challenge-2 | 126 | 70 | 271539 | 36 |
+| bkit-plan-generate | 28 | 25 | 267715 | 25 |
+| bkit-plan-review-2 | 25 | 25 | 267082 | 25 |
+| bkit-design-review-1 | 7 | 7 | 266961 | 5 |
+| bkit-build-challenge-1 | 113 | 61 | 266956 | 47 |
+| bkit-plan-update | 26 | 25 | 266891 | 22 |
+| bkit-build-plan-tasks | 273 | 69 | 266606 | 10 |
+| bkit-plan-review-1 | 25 | 25 | 266502 | 24 |
+| bkit-build-plan-tests | 273 | 68 | 262237 | 2 |
 | bkit-ship-deferred-sweep | 10 | 10 | 257219 | 4 |
-| bkit-build-plan-gaps-remediate | 206 | 48 | 244501 | 1 |
-| bkit-design-review-1 | 5 | 5 | 238494 | 3 |
-| bkit-build-plan-verify | 551 | 56 | 234249 | 13 |
+| bkit-build-plan-gaps-remediate | 260 | 62 | 244501 | 1 |
+| bkit-design-spike | 7 | 7 | 244499 | 4 |
+| bkit-build-plan-verify | 699 | 71 | 236202 | 19 |
+| general-purpose | 8 | 3 | 228141 | 1 |
 | bkit-build-plan-execute | 25 | 2 | 225664 | 2 |
-| bkit-design-generate | 5 | 5 | 215073 | 4 |
-| bkit-plan-scope-check | 21 | 21 | 214691 | 8 |
-| bkit-debug-failure-diagnose | 22 | 18 | 208531 | 1 |
-| bkit-build-plan-current | 20 | 19 | 198068 | 6 |
-| bkit-design-spike | 5 | 5 | 185878 | 2 |
-| bkit-design-update | 5 | 5 | 183872 | 1 |
-| bkit-build-plan-convert | 45 | 45 | 165455 | 1 |
-| bkit-design-review-2 | 5 | 5 | 154172 | 0 |
-| bkit-design-brainstorm-ideate-1 | 5 | 5 | 149471 | 0 |
-| bkit-design-brainstorm-ideate-3 | 5 | 5 | 149027 | 0 |
-| general-purpose | 5 | 2 | 145774 | 0 |
+| bkit-build-plan-current | 23 | 21 | 221846 | 8 |
+| bkit-design-generate | 7 | 7 | 215073 | 6 |
+| bkit-plan-scope-check | 25 | 25 | 214691 | 9 |
+| bkit-debug-failure-diagnose | 31 | 23 | 208531 | 1 |
+| bkit-design-update | 7 | 7 | 183872 | 3 |
+| bkit-design-review-2 | 7 | 7 | 165718 | 1 |
+| bkit-build-plan-convert | 55 | 54 | 165455 | 1 |
+| bkit-design-brainstorm-ideate-1 | 7 | 7 | 149471 | 0 |
+| bkit-design-brainstorm-ideate-3 | 7 | 7 | 149027 | 0 |
 | claude-code-guide | 1 | 1 | 109513 | 0 |
-| bkit-design-organise | 5 | 5 | 105656 | 0 |
+| bkit-design-organise | 7 | 7 | 105656 | 0 |
 | bkit-ship-update-docs | 10 | 10 | 83107 | 0 |
-| bkit-design-brainstorm-ideate-2 | 5 | 5 | 69412 | 0 |
-| bkit-debug-failure-remediate | 22 | 18 | 62611 | 0 |
-| bkit-build-install-skills | 57 | 55 | 52878 | 0 |
+| bkit-design-brainstorm-ideate-2 | 7 | 7 | 83090 | 0 |
+| bkit-debug-failure-remediate | 28 | 22 | 62611 | 0 |
+| bkit-build-install-skills | 70 | 67 | 52878 | 0 |
 | bkit-ship-conflict-resolve | 2 | 2 | 44234 | 0 |
+| bkit-utility-compress-markdown | 1 | 1 | 43490 | 0 |
+
+### Hosts and models per run
+
+The host of each run and its main chat's model and effort. Source: `read` from the run's own chat, `matched` from a chat in the run's repo that starts the run's workflow for its issue during the run, `configured` from the installed agent file.
+
+<!-- prettier-ignore -->
+| Workflow | Run | Host | Model | Effort | Source |
+| --- | --- | --- | --- | --- | --- |
+| build | `314e58bab7b8` | claude-code | claude-opus-5-5 | medium | read |
+| design | `b65af3c0ec35` | claude-code | claude-opus-5-5 | medium | read |
+| design | `fe8c0c56faa8` | claude-code | claude-opus-5-5 | medium | read |
+| plan | `f971c8bca485` | claude-code | claude-opus-5-5 | medium | read |
+| build | `942abbc04ea3` | claude-code | claude-opus-5-5 | medium | read |
+| plan | `589727f23c6d` | antigravity | gemini-4-neon | high | read |
+| plan | `00b826848af3` | antigravity | gemini-4-neon | high | read |
+| plan | `1855422fc544` | antigravity | gemini-4-neon | high | read |
+| build | `82eff55350ac` | claude-code | claude-opus-5-5 | medium | read |
+| build | `8046a91d2b71` | antigravity | gemini-4-neon | high | read |
+| plan | `cbf955e186a2` | antigravity | gemini-4-neon | high | read |
+| plan | `c32bf7ae3c06` | antigravity | gemini-4-neon | high | read |
+| design | `1d3dabae9074` | antigravity | gemini-4-neon | high | read |
 
 ### Post-compaction rules re-reads
 
@@ -114,8 +136,8 @@ No compactions recorded (0/0, n/a).
 <!-- prettier-ignore -->
 | Rule | Pass | Fail | n/a | Pass rate |
 | --- | --- | --- | --- | --- |
-| skip-ci-not-head | 177 | 0 | 0 | 100.0% |
-| no-mirror-edit | 162 | 14 | 0 | 92.0% |
+| skip-ci-not-head | 219 | 0 | 0 | 100.0% |
+| no-mirror-edit | 204 | 14 | 0 | 93.6% |
 
 ### Compliance by bkit version
 
@@ -132,7 +154,8 @@ No compactions recorded (0/0, n/a).
 | 5.5.1 | 2 | 100.0% |
 | 6.0.0 | 80 | 88.8% |
 | 6.1.1 | 106 | 98.1% |
-| 6.2.0 | 126 | 100.0% |
+| 6.2.0 | 160 | 100.0% |
+| 6.3.0 | 50 | 100.0% |
 
 ## Direct chats (`utility`)
 
@@ -148,19 +171,21 @@ Deferrals adjudicated unjustified, by the writer that deferred.

<!-- prettier-ignore -->
 | Writer | Model | Deferrals | Unjustified | Rate | Reasons |
 | --- | --- | --- | --- | --- | --- |
 | utility (orchestrator) | claude-opus-5-5 | 37 | 3 | 8.1% | hard-blocked=2 needs-decision=5 own-cycle=4 scope-declared=23 unjustified=3 |
-| utility (orchestrator) | unknown | 180 | 3 | 1.7% | hard-blocked=6 low-severity=112 needs-decision=14 own-cycle=13 scope-declared=32 unjustified=3 |
+| utility (orchestrator) | unknown | 219 | 3 | 1.4% | hard-blocked=6 low-severity=128 needs-decision=14 out-of-goal=4 own-cycle=16 scope-declared=48 unjustified=3 |
 | unattributed | claude-opus-5 | 2 | 1 | 50.0% | own-cycle=1 unjustified=1 |
 | bkit-utility-update-deferrals | claude-opus-5-5 | 42 | 1 | 2.4% | hard-blocked=3 low-severity=16 needs-decision=7 own-cycle=8 scope-declared=7 unjustified=1 |
-| build (orchestrator) | unknown | 164 | 0 | 0.0% | low-severity=163 needs-decision=1 |
-| bkit-plan-generate | claude-opus-5-5 | 26 | 0 | 0.0% | needs-decision=1 own-cycle=2 scope-declared=23 |
-| bkit-plan-update | claude-opus-5-5 | 14 | 0 | 0.0% | needs-decision=2 scope-declared=12 |
-| bkit-plan-update | gemini-4-carbon | 13 | 0 | 0.0% | own-cycle=7 scope-declared=6 |
-| bkit-plan-generate | unknown | 12 | 0 | 0.0% | own-cycle=2 scope-declared=10 |
+| build (orchestrator) | unknown | 257 | 0 | 0.0% | low-severity=249 needs-decision=3 out-of-goal=5 |
+| bkit-plan-generate | unknown | 33 | 0 | 0.0% | own-cycle=2 scope-declared=31 |
+| bkit-plan-generate | claude-opus-5-5 | 24 | 0 | 0.0% | needs-decision=1 own-cycle=2 scope-declared=21 |
+| bkit-plan-update | claude-opus-5-5 | 20 | 0 | 0.0% | low-severity=3 needs-decision=2 scope-declared=15 |
+| bkit-design-update | claude-opus-5-5 | 16 | 0 | 0.0% | hard-blocked=2 scope-declared=14 |
+| bkit-plan-update | gemini-4-carbon | 14 | 0 | 0.0% | own-cycle=9 scope-declared=5 |
 | bkit-plan-generate | gpt-6.1-sol | 11 | 0 | 0.0% | scope-declared=11 |
+| bkit-plan-update | unknown | 10 | 0 | 0.0% | hard-blocked=1 own-cycle=3 scope-declared=6 |
 | bkit-design-generate | deepseek/deepseek-v4.1-flash | 9 | 0 | 0.0% | scope-declared=9 |
 | bkit-utility-update-deferrals | gpt-6.1-sol | 8 | 0 | 0.0% | low-severity=8 |
+| bkit-design-generate | claude-opus-5-5 | 4 | 0 | 0.0% | scope-declared=4 |
 | bkit-plan-update | deepseek/deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
-| bkit-design-generate | claude-opus-5-5 | 2 | 0 | 0.0% | scope-declared=2 |
 | bkit-design-generate | moonshotai/kimi-k3 | 1 | 0 | 0.0% | scope-declared=1 |
 | bkit-design-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
 | bkit-plan-generate | deepseek/deepseek-v4.1-flash | 1 | 0 | 0.0% | scope-declared=1 |
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 6b8dbcf70..eff9ed263 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -1065,7 +1065,7 @@ cp .bkit/templates/scripts/ci/bkit-machine-lock.sh .bkit/templates/scripts/ci/bk
   - A process whose parent exits within a second of starting it may survive the stop. It does not hold the lock, so the lock is still freed, but it may keep the caller's output pipe open, and a caller that reads that pipe to its end then waits for that process.
   - The command keeps the caller's process group and stdin, so it still reads the terminal and gets Ctrl-C. TERM, INT and HUP sent to `run` are passed on to the command (INT only when `run` does not have the terminal, since Ctrl-C reaches the command directly); `run` keeps the lock until the command ends, then exits with the signal's status. A signal that arrives once the hold-limit stop has started is not passed on, and the exit stays 124.
   - Give one long gate a longer limit by prefixing that gate's `package.json` script, for example `"bkit:gate:e2e": "LOCAL_STACK_LOCK_HOLD_S=10800 bash scripts/ci/bkit-machine-lock.sh run --lock tests -- <gate command>"`. Every other gate keeps the 3600-second default.
-- Status file: when `LOCAL_STACK_LOCK_STATUS_FILE` names a path and `run` exits 75, 73 or 124, `run` writes that file (a temp file beside it, then a rename) as three lines: `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<each holder's note, joined by "; ">` (for `held-too-long`, the stopped run's own note). The caller reads the outcome from the exit code and this file, never from the printed lines. `run` unsets the variable for its command, so a nested wrapper never writes the caller's file. `bkit tests run`, `bkit tests changed` and `bkit branches push` create the file and read it.
+- Status file: when `LOCAL_STACK_LOCK_STATUS_FILE` names a path and `run` releases a lock it acquired or exits 75, 73 or 124, `run` writes that file (a temp file beside it, then a rename) as six LF-ended lines: `lock=<name>`, `outcome=acquired`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, `holder=<each holder's note, joined by "; ">` (empty `holder=` on `acquired`; for `held-too-long`, the stopped run's own note), `wait_ms=<ms>`, `held_ms=<ms>` (`0` on `gave-up` / `refused`), and `slots=<N>`. CI bypass (`CI=true` / `CI=1`) and runs reusing a live parent's lock emit no `acquired` record. The caller reads the outcome and timings from the exit code and this file, never from the printed lines. `run` unsets the variable for its command, so a nested wrapper never writes the caller's file. `bkit tests run`, `bkit tests changed` and `bkit branches push` create the file and read it.
 - `slots` prints `slots=N workers=N` for the current environment and exits 0; it is the one place the slot rule lives. `queue [--lock <name>]` prints one `<who> — <checkout>` line per waiting run and held place, in queue order, and exits 0 with no output when nobody waits. `jump [--lock <name>] <who> [<checkout>]` moves that run to the front: exit 0 printing its line, 1 when none matches, 3 when several match (printing them), 73 when the marker cannot be written. `queue` and `jump` default to the `tests` lock.
 - Named locks use `~/.cache/bkit/machine-lock/<name>.lock`, with no repository prefix. The holder line identifies the caller's checkout. A child inherits `LOCAL_STACK_LOCK_OWNER_<key>` and reuses only that named lock while its owner is alive.
 - The `tests` lock has `BKIT_TEST_SLOTS` slots (whole number >= 1). The default is 2 slots on a machine with 8 or more cores when the run is local, else 1; every other runtime defaults to 1 slot. A run is not local when `BKIT_RUNTIME` is set to anything but `LOCAL`; with `BKIT_RUNTIME` unset, it is not local when `.bkit/.runtime-cursor` exists in the main checkout or `CLAUDE_CODE_REMOTE` is set to anything but empty, `false`, `0` or `no` in any case. An invalid value falls back to that default with one note. Set `BKIT_TEST_SLOTS` per machine, never per repo. The value is per process: set it in every place runs start from (the shell profile and each host's user-level settings) or nowhere, because runs that read different values can hold `tests` slots at once. Slot 1 uses `tests.lock`; later slots use `tests.<k>.lock`. The waiting note names every holder.
@@ -1086,7 +1086,7 @@ cp .bkit/templates/scripts/ci/bkit-machine-lock.sh .bkit/templates/scripts/ci/bk
   - A waiter stopped (for example with `SIGSTOP`) while first in line holds the line: `ls` the queue folder to see who is first.
   - A queue folder that cannot be created, or a ticket that cannot be written, refuses the take with the queue path (`run` exits 73).
   - `bkit tests jump <run>` asks the template's copy of the script (`jump --lock tests`) to move one waiting run to the front of the `tests` line by writing a `<ms>.jump` marker in `tests.queue/`; it exits 3 when the script cannot read the queue or write the marker. The holder keeps the lock, the newest jump goes first, and the marker goes when that run takes the lock or no waiting run matches it. `--checkout <path>` picks one when several runs share the name. Every use needs the human's approval (a host `ask`; denied on Codex, which cannot ask), so an agent cannot approve its own jump.
-  - `bkit upgrade` replaces an unedited copy of `scripts/ci/bkit-machine-lock.sh` from a shipped release with the current template. It leaves an edited copy alone and warns to merge the template by hand when the copy has no queue, never names `LOCAL_STACK_LOCK_STATUS_FILE` or has no `LOCAL_STACK_LOCK_HOLD_S` hold limit; until merged, a wait that gives up reads as a gate failure (exit 1) instead of exit 81, and a hung run holds the lock until someone stops it. Beside such a lock copy it writes a missing `scripts/ci/bkit-test-awake.mjs` from the template and replaces an unedited shipped copy; it leaves an edited copy without `--hold-s` alone and warns to merge the template by hand, and until then every `run` that holds the tests lock is refused with exit 73.
+  - `bkit upgrade` replaces an unedited copy of `scripts/ci/bkit-machine-lock.sh` from a shipped release with the current template. It leaves an edited copy alone and warns to merge the template by hand when the copy has no queue, never names `LOCAL_STACK_LOCK_STATUS_FILE`, has no `LOCAL_STACK_LOCK_HOLD_S` hold limit or omits `wait_ms=` timings; until merged, a wait that gives up reads as a gate failure (exit 1) instead of exit 81, a hung run holds the lock until someone stops it, and lock-wait and held-time durations stay 0. Beside such a lock copy it writes a missing `scripts/ci/bkit-test-awake.mjs` from the template and replaces an unedited shipped copy; it leaves an edited copy without `--hold-s` alone and warns to merge the template by hand, and until then every `run` that holds the tests lock is refused with exit 73.
 - `CI=true` / `CI=1` makes every lock a no-op.
 - `bkit tests run` and `bkit tests changed` pass `--lock-wait-s`, their run name and a fresh `LOCAL_STACK_LOCK_STATUS_FILE` to a wrapped gate; exit 75 with `lock=tests` and `outcome=gave-up` in that file maps to 81 with `lockHolder` from `holder=`, and exit 73 with `outcome=refused` or exit 124 with `outcome=held-too-long` maps to 4 (could not run: a `test-run` row with a null verdict, never `FAIL`). Without that file, a 75, 73 or 124 is a gate failure (exit 1). A lock wait writes no `test-run` status row. Light runs (`red`, `green`, `bkit:test:file`) take no tests lock. Nested wraps reuse their live parent's tests lock. See `.bkit/workflows.md` § Test and release mechanics for host wait budgets.
 - Fix hints and docs name the locked scripts, never the raw command (`supabase db reset`, `docker compose down`), because the raw command skips the lock. See `.agents/rules.md` § Shared local stack.
diff --git a/.bkit/templates/scripts/ci/bkit-machine-lock.sh b/.bkit/templates/scripts/ci/bkit-machine-lock.sh
index 125381c9f..f05d29196 100644
--- a/.bkit/templates/scripts/ci/bkit-machine-lock.sh
+++ b/.bkit/templates/scripts/ci/bkit-machine-lock.sh
@@ -546,6 +546,7 @@ _local_stack_lock() {
   local _lsl_slots=1 _lsl_cores=1 _lsl_wait _lsl_var _lsl_held_name _lsl_held_name_var
   _LOCAL_STACK_LOCK_EXIT=73
   _LOCAL_STACK_LOCK_HOLDER=""
+  _LOCAL_STACK_LOCK_SLOTS=1
   _local_stack_lock_vars "$_lsl_name"
   _lsl_owner="${!_lsl_owner_var:-}"
   _lsl_existing="${!_lsl_pid_var:-}"
@@ -554,6 +555,7 @@ _local_stack_lock() {
     _local_stack_lock_cores
     _local_stack_lock_slots
     _local_stack_lock_workers
+    _LOCAL_STACK_LOCK_SLOTS="$_lsl_slots"
   fi
   if [ -n "$_lsl_owner" ] && kill -0 "$_lsl_owner" 2>/dev/null; then return 0; fi
   if [ -n "$_lsl_existing" ] && kill -0 "$_lsl_existing" 2>/dev/null; then return 0; fi
@@ -732,28 +734,51 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
   [ "${1:-}" = -- ] || _lsl_run_usage
   shift
   [ "$#" -gt 0 ] || _lsl_run_usage
-  # Three LF-ended lines, written beside the file and renamed into place, so a reader never
+  _lsl_now_ms() {
+    if [ -x /usr/bin/perl ]; then
+      /usr/bin/perl -MTime::HiRes=clock_gettime,CLOCK_MONOTONIC -e 'printf "%.0f\n", clock_gettime(CLOCK_MONOTONIC) * 1000' 2>/dev/null || printf '0\n'
+    else
+      printf '0\n'
+    fi
+  }
+  _lsl_elapsed_ms() {
+    local _lsl_s="${1:-0}" _lsl_e="${2:-0}"
+    if [ "$_lsl_s" -gt 0 ] && [ "$_lsl_e" -ge "$_lsl_s" ]; then
+      printf '%s\n' "$((_lsl_e - _lsl_s))"
+    else
+      printf '0\n'
+    fi
+  }
+  # Six LF-ended lines, written beside the file and renamed into place, so a reader never
   # sees half a file.
   _lsl_run_write_status() {
-    local _lsl_holds="$_LOCAL_STACK_LOCK_HOLDER" _lsl_tmp
+    local _lsl_outcome="$1" _lsl_wait_ms="${2:-0}" _lsl_held_ms="${3:-0}" _lsl_holds="" _lsl_tmp
     [ -n "$_lsl_run_status_file" ] || return 0
-    [ -n "$_lsl_holds" ] || _lsl_holds="$(local_stack_lock_holder "$_lsl_run_name" 2>/dev/null)"
-    _lsl_holds="${_lsl_holds//$'\n'/; }"
+    if [ "$_lsl_outcome" != acquired ]; then
+      _lsl_holds="$_LOCAL_STACK_LOCK_HOLDER"
+      [ -n "$_lsl_holds" ] || _lsl_holds="$(local_stack_lock_holder "$_lsl_run_name" 2>/dev/null)"
+      _lsl_holds="${_lsl_holds//$'\n'/; }"
+    fi
     _lsl_tmp="$_lsl_run_status_file.$$.tmp"
-    if { printf 'lock=%s\noutcome=%s\nholder=%s\n' "$_lsl_run_name" "$1" "$_lsl_holds" >"$_lsl_tmp"; } 2>/dev/null &&
+    if { printf 'lock=%s\noutcome=%s\nholder=%s\nwait_ms=%s\nheld_ms=%s\nslots=%s\n' \
+      "$_lsl_run_name" "$_lsl_outcome" "$_lsl_holds" "$_lsl_wait_ms" "$_lsl_held_ms" "${_LOCAL_STACK_LOCK_SLOTS:-1}" >"$_lsl_tmp"; } 2>/dev/null &&
       mv -f "$_lsl_tmp" "$_lsl_run_status_file" 2>/dev/null; then
       return 0
     fi
     rm -f "$_lsl_tmp"
     echo "[machine-lock] could not write the status file $_lsl_run_status_file" >&2
   }
+  _lsl_run_wait_start_ms="$(_lsl_now_ms)"
   if ! take_local_stack_lock "$_lsl_run_who" "$_lsl_run_name"; then
+    _lsl_run_wait_ms="$(_lsl_elapsed_ms "$_lsl_run_wait_start_ms" "$(_lsl_now_ms)")"
     case "$_LOCAL_STACK_LOCK_EXIT" in
-      75) _lsl_run_write_status gave-up ;;
-      73) _lsl_run_write_status refused ;;
+      75) _lsl_run_write_status gave-up "$_lsl_run_wait_ms" 0 ;;
+      73) _lsl_run_write_status refused "$_lsl_run_wait_ms" 0 ;;
     esac
     exit "$_LOCAL_STACK_LOCK_EXIT"
   fi
+  _lsl_run_acquired_ms="$(_lsl_now_ms)"
+  _lsl_run_wait_ms="$(_lsl_elapsed_ms "$_lsl_run_wait_start_ms" "$_lsl_run_acquired_ms")"
   _lsl_run_started=$SECONDS
   _lsl_run_signal_status=0
   _lsl_run_cmd_pid=""
@@ -775,7 +800,9 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     echo "[machine-lock] passed $1 on to $_lsl_run_who; waiting for it to finish before releasing its lock" >&2
   }
   _local_stack_lock_vars "$_lsl_run_name"
-  if [ "$_lsl_run_name" != tests ] || [ "${!_lsl_owner_var:-}" != "$$" ]; then
+  _lsl_run_owns_lock=0
+  if [ "${!_lsl_owner_var:-}" = "$$" ]; then _lsl_run_owns_lock=1; fi
+  if [ "$_lsl_run_name" != tests ] || [ "$_lsl_run_owns_lock" -ne 1 ]; then
     # Another lock, or no lock taken here (CI, or a live parent's lock reused): no hold limit.
     # Bash runs these traps after its foreground command ends.
     trap '_lsl_run_cancel TERM 143' TERM
@@ -783,7 +810,11 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     trap '_lsl_run_cancel HUP 129' HUP
     "$@"
     _lsl_run_status=$?
+    _lsl_run_held_ms="$(_lsl_elapsed_ms "$_lsl_run_acquired_ms" "$(_lsl_now_ms)")"
     release_local_stack_lock "$_lsl_run_name"
+    if [ "$_lsl_run_owns_lock" -eq 1 ]; then
+      _lsl_run_write_status acquired "$_lsl_run_wait_ms" "$_lsl_run_held_ms"
+    fi
     [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
     exit "$_lsl_run_status"
   fi
@@ -810,7 +841,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     release_local_stack_lock "$_lsl_run_name"
     echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: it needs node on PATH and $_lsl_run_awake as the current .bkit/templates/scripts/ci/bkit-test-awake.mjs, with --hold-s" >&2
     _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
-    _lsl_run_write_status refused
+    _lsl_run_write_status refused "$_lsl_run_wait_ms" 0
     exit 73
   fi
   # bkit-test-awake.mjs creates this file as it starts the stop at the limit; only then is 124 a
@@ -819,7 +850,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     release_local_stack_lock "$_lsl_run_name"
     echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: no temporary folder in ${TMPDIR:-/tmp}" >&2
     _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
-    _lsl_run_write_status refused
+    _lsl_run_write_status refused "$_lsl_run_wait_ms" 0
     exit 73
   }
   _lsl_run_stopped="$_lsl_run_stop_dir/stopped"
@@ -854,15 +885,17 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
   done
   # 124 is a hold-limit stop only when bkit-test-awake.mjs says so; otherwise it is the command's own.
   _lsl_run_held=$((SECONDS - _lsl_run_started))
+  _lsl_run_held_ms="$(_lsl_elapsed_ms "$_lsl_run_acquired_ms" "$(_lsl_now_ms)")"
   if [ "$_lsl_run_status" -eq 124 ] && [ -e "$_lsl_run_stopped" ]; then
     _lsl_run_note="$(local_stack_lock_holder "$_lsl_run_name" | grep -F "(pid $$, " | head -n 1)"
     release_local_stack_lock "$_lsl_run_name"
     echo "[machine-lock] ❌ ${_lsl_run_note:-$_lsl_run_who} reached the LOCAL_STACK_LOCK_HOLD_S limit of ${_lsl_run_limit}s on the tests lock (held ${_lsl_run_held}s); stopped the command and freed the lock" >&2
     _LOCAL_STACK_LOCK_HOLDER="${_lsl_run_note:-$_lsl_run_who}"
-    _lsl_run_write_status held-too-long
+    _lsl_run_write_status held-too-long "$_lsl_run_wait_ms" "$_lsl_run_held_ms"
     exit 124
   fi
   release_local_stack_lock "$_lsl_run_name"
+  _lsl_run_write_status acquired "$_lsl_run_wait_ms" "$_lsl_run_held_ms"
   [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
   exit "$_lsl_run_status"
 fi
diff --git a/.bkit/version b/.bkit/version
index f2734fd06..56b1d0c4d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,12 +202,12 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "e6b20c85c7d1a931a95c814aa4e6d9e63ada9e7fac264b063bc64bf016c084d6",
     "docs/templates/bkit-audit-agents.md": "e5d7c836eeac4c9964bab8f0469701bbddfd8683169b1c08825b1cce15e704f0",
     "docs/templates/bkit-audit-prompts.md": "4127166431ad4af926e4838d29fa7b36ace88e24a4a4c288a024143994f009d8",
-    ".bkit/templates.md": "340a188f47c81dad9fd24f05485bbccea1ff73c5fbe7bda8fecd639ffbf37d79",
+    ".bkit/templates.md": "bbd1f8016a0d41bfecae143e597413763c7967d640d1e568301f6983cdcd07c1",
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "825f1ee0e09037f3323037128724ac73001487d5e85d014c6853c314fc74a51b",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "12ba1b731b8899687aed6e7efef185ba5bc66ecf56e981f0856e8a24884461ca",
+    ".bkit/jsonl.md": "67b7335cc1028e92487287683855f1d157343650c842c3a528bf3ed16b8a71b7",
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
diff --git a/DETAILS.md b/DETAILS.md
index 52ec73b5c..b7a89f417 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2538 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2541 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|579| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|584| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|479| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index ed6c1c855..631e15c8a 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -150,7 +150,23 @@ export function readLockStatus(file) {
     const outcome = fields.get("outcome");
     if (lock === undefined || outcome === undefined)
         return null;
-    return { lock, outcome, holder: fields.get("holder") ?? "" };
+    const parseNonNegInt = (raw) => {
+        if (raw === undefined || !/^\d+$/.test(raw))
+            return undefined;
+        const n = Number(raw);
+        return Number.isSafeInteger(n) && n >= 0 ? n : undefined;
+    };
+    const status = { lock, outcome, holder: fields.get("holder") ?? "" };
+    const waitMs = parseNonNegInt(fields.get("wait_ms"));
+    const heldMs = parseNonNegInt(fields.get("held_ms"));
+    const slots = parseNonNegInt(fields.get("slots"));
+    if (waitMs !== undefined)
+        status.waitMs = waitMs;
+    if (heldMs !== undefined)
+        status.heldMs = heldMs;
+    if (slots !== undefined && slots >= 1)
+        status.slots = slots;
+    return status;
 }
 /**
  * Classify a wrapped gate's result from its exit code and the status file only. `exitCode`
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 91c4207bc..257394dcf 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -27,7 +27,7 @@ import { TIMEOUTS } from "../../shared/timeouts.js";
 import { schedule as scheduleDiskPrune } from "./disk.js";
 import { activeRecord, bookPathspecs, checkOnlyBookkeeping, commitBookkeeping, gitRaw, markRecordPushed, nulList, recordOnBranch, } from "./ledgers.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
-import { underTestsLock } from "./junit.js";
+import { appendTestSpan, underTestsLock } from "./junit.js";
 import { EXIT_BASE_NOT_DEV, FORCE_BUILD, closeTransportRow, crossCheckRows, mergePr, openPrFor, probePr, } from "./prs.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { appendFeature } from "./roadmap.js";
@@ -781,7 +781,7 @@ function runPush(cwd, args, branch) {
     const who = `bkit branches push ${branch}`;
     const wait = wholeNumber(process.env.BKIT_LOCK_WAIT_S, "BKIT_LOCK_WAIT_S", 60);
     let res;
-    const { status, lock } = underTestsLock((lockEnv) => {
+    const { status, lock, startedAt, endedAt, lockWaitMs, slots } = underTestsLock((lockEnv) => {
         res = runGit(cwd, args, {
             LOCAL_STACK_LOCK_WAIT_S: String(wait),
             LOCAL_STACK_LOCK_WHO: who,
@@ -789,6 +789,17 @@ function runPush(cwd, args, branch) {
         });
         return res.ok ? 0 : null;
     });
+    if (status !== null) {
+        appendTestSpan(cwd, {
+            step: "branches-push",
+            startedAt,
+            endedAt,
+            testMs: status.heldMs ?? 0,
+            lockWaitMs,
+            outcome: status.outcome,
+            slots,
+        });
+    }
     return {
         ...res,
         lockHolder: lock === "lock-wait" ? (status?.holder ?? null) : null,
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 97c482dbf..1cb8141bb 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -7,8 +7,9 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { scriptCommand, testCommand } from "../../shared/package-manager.js";
-import { classifyLockOutcome, LOCK_STATUS_FILE_ENV, lockStatusFile, readLockStatus, } from "../lib.js";
+import { classifyLockOutcome, LOCK_STATUS_FILE_ENV, lockStatusFile, readLockStatus, resolveActiveRun, } from "../lib.js";
 /** The env var naming the JUnit report path `bkit:test:file` must write. */
 export const REPORT_ENV = "BKIT_TEST_REPORT";
 /**
@@ -59,11 +60,72 @@ export function runToLog(argv, cwd, log, env, base = process.env) {
  */
 export function underTestsLock(run, forwardStatusTo) {
     const statusPath = lockStatusFile();
+    const startMs = Date.now();
+    const startedAt = new Date(startMs).toISOString();
     const exitCode = run({ [LOCK_STATUS_FILE_ENV]: statusPath });
+    const endMs = Date.now();
+    const endedAt = new Date(endMs).toISOString();
     if (forwardStatusTo && fs.statSync(statusPath, { throwIfNoEntry: false })?.isFile())
         fs.copyFileSync(statusPath, forwardStatusTo);
     const status = readLockStatus(statusPath);
-    return { exitCode, status, lock: classifyLockOutcome(exitCode, status) };
+    const durationMs = Math.max(0, endMs - startMs);
+    const lockWaitMs = status?.waitMs ?? 0;
+    const slots = status?.slots ?? null;
+    return {
+        exitCode,
+        status,
+        lock: classifyLockOutcome(exitCode, status),
+        startedAt,
+        endedAt,
+        durationMs,
+        lockWaitMs,
+        slots,
+    };
+}
+/**
+ * Append a `type: "test-span"` mark row to `status.jsonl`. Explicit `file` + `workflow` writes
+ * unconditionally (matching `appendTestRun`); implicit callers resolve via `resolveActiveRun`
+ * and silently no-op when no `IN_PROGRESS` workflow run exists.
+ */
+export function appendTestSpan(cwd, input) {
+    let targetFile;
+    let targetWorkflow;
+    if (input.file !== undefined && input.workflow !== undefined) {
+        targetFile = path.resolve(cwd, input.file);
+        targetWorkflow = input.workflow;
+    }
+    else {
+        const active = resolveActiveRun({
+            cwd,
+            file: input.file,
+            fid: input.fid,
+            workflow: input.workflow,
+        });
+        if (active === undefined)
+            return null;
+        targetFile = active.file;
+        targetWorkflow = active.workflow;
+    }
+    const row = {
+        type: "test-span",
+        workflow: targetWorkflow,
+        step: input.step,
+        at: statusTimestamp(),
+        startedAt: input.startedAt,
+        endedAt: input.endedAt,
+        testMs: Math.max(0, Math.round(input.testMs)),
+        lockWaitMs: Math.max(0, Math.round(input.lockWaitMs)),
+        outcome: input.outcome,
+        slots: input.slots,
+    };
+    try {
+        fs.mkdirSync(path.dirname(targetFile), { recursive: true });
+        fs.appendFileSync(targetFile, appendLine(row));
+        return row;
+    }
+    catch {
+        return null;
+    }
 }
 /**
  * Run a gate under the tests lock with its output in `log` (see `runToLog`): the gate's exit
@@ -316,12 +378,26 @@ export function runTestFile(top, test, log) {
     const report = path.join(dir, "junit.xml");
     const statusFile = path.join(dir, "lock-status");
     const command = [...scriptCommand(BKIT_TEST_FILE_SCRIPT), test];
+    const startMs = Date.now();
+    const startedAt = new Date(startMs).toISOString();
     const exitCode = runToLog(command, top, log, {
         [REPORT_ENV]: report,
         [LOCK_STATUS_FILE_ENV]: statusFile,
     });
+    const endMs = Date.now();
+    const endedAt = new Date(endMs).toISOString();
     const lockStatus = readLockStatus(statusFile);
     const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
     fs.rmSync(dir, { recursive: true, force: true });
-    return { command, exitCode, cases, lockStatus };
+    return {
+        command,
+        exitCode,
+        cases,
+        lockStatus,
+        startedAt,
+        endedAt,
+        durationMs: Math.max(0, endMs - startMs),
+        lockWaitMs: lockStatus?.waitMs ?? 0,
+        slots: lockStatus?.slots ?? null,
+    };
 }
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 015831c29..53504bcdc 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -20,7 +20,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
-import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, runTestFile, } from "./junit.js";
+import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, appendTestSpan, runTestFile, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { changedBetween } from "./tests-changed.js";
@@ -557,6 +557,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
         : path.dirname(gateLog);
     fs.mkdirSync(diagParent, { recursive: true, mode: 0o700 });
     const dir = fs.mkdtempSync(path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`));
+    const diagSpans = [];
     for (const [index, file] of files.entries()) {
         const sameCase = (original, candidate) => candidate.name === original.name &&
             candidate.classname === original.classname &&
@@ -564,6 +565,13 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
             (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
         const output = path.join(dir, `${index}.log`);
         const ran = runTestFile(top, file, output);
+        diagSpans.push({
+            startedAt: ran.startedAt,
+            endedAt: ran.endedAt,
+            testMs: ran.durationMs,
+            outcome: ran.lockStatus?.outcome ?? "acquired",
+            slots: ran.slots,
+        });
         const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
         const cases = ran.cases;
         const claimed = new Set();
@@ -623,6 +631,17 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
     fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n", {
         mode: 0o600,
     });
+    for (const span of diagSpans) {
+        appendTestSpan(top, {
+            step: "tests-base",
+            startedAt: span.startedAt,
+            endedAt: span.endedAt,
+            testMs: span.testMs,
+            lockWaitMs: 0,
+            outcome: span.outcome,
+            slots: span.slots,
+        });
+    }
     return {
         diagnostic,
         evidenceId: diagnostic.evidenceStatus === "complete" && diagnostic.sourceStatus === "verified"
@@ -815,6 +834,15 @@ export const testsBaseVerb = {
                 refuseUnsafeTarget(top, logDir, "dir", logDir);
                 refuseUnsafeTarget(top, targetLog, "file", targetLog);
                 const ran = runTestFile(tmp, f, targetLog);
+                appendTestSpan(top, {
+                    step: "tests-base",
+                    startedAt: ran.startedAt,
+                    endedAt: ran.endedAt,
+                    testMs: ran.durationMs,
+                    lockWaitMs: 0,
+                    outcome: ran.lockStatus?.outcome ?? "acquired",
+                    slots: ran.slots,
+                });
                 result.files.set(f, ran.cases);
                 result.exits.set(f, ran.exitCode);
             });
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index 7ff461b2e..28de114e7 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -14,7 +14,7 @@ import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
 import { CommandError, EXIT, git, OUTPUT_LIMIT, resolveActiveRun, runGit, wholeNumber, } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { runGateUnderLock } from "./junit.js";
+import { appendTestSpan, runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
@@ -434,6 +434,20 @@ export const testsChangedVerb = {
         const { exitCode, status: lockStatus, lock: lockExit } = run;
         const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
         const lockWait = lockExit === "lock-wait";
+        const spanLockWaitMs = run.lockWaitMs;
+        const spanTestMs = lockWait
+            ? 0
+            : (lockStatus?.heldMs ?? Math.max(0, run.durationMs - spanLockWaitMs));
+        appendTestSpan(top, {
+            fid: branchFid(top),
+            step: "tests-changed",
+            startedAt: run.startedAt,
+            endedAt: run.endedAt,
+            testMs: spanTestMs,
+            lockWaitMs: spanLockWaitMs,
+            outcome: lockStatus?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+            slots: run.slots,
+        });
         const verdict = couldNotRun || lockWait ? null : exitCode === 0 ? "PASS" : "FAIL";
         const lockHolder = lockWait ? (lockStatus?.holder ?? null) : null;
         ctx.emit({ files, gate, scope, exitCode, verdict, lockHolder });
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 81d294bce..62b1cad1d 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -36,7 +36,7 @@ import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEn
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { resolveGroupStartSha } from "./open-decision.js";
-import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
+import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, appendTestSpan, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
 import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
@@ -397,6 +397,10 @@ function appendTestRun(top, file, r, displayArg = file) {
         ...(r.failedTests === undefined ? {} : { failedTests: r.failedTests }),
         ...(r.failedTestsTruncated === undefined ? {} : { failedTestsTruncated: true }),
         ...(r.localEvidence === undefined ? {} : { localEvidence: r.localEvidence }),
+        ...(r.startedAt === undefined ? {} : { startedAt: r.startedAt }),
+        ...(r.durationMs === undefined ? {} : { durationMs: r.durationMs }),
+        ...(r.lockWaitMs === undefined ? {} : { lockWaitMs: r.lockWaitMs }),
+        ...(r.slots === undefined ? {} : { slots: r.slots }),
         ...r.evidence,
     };
     const problem = testRunProblem(row);
@@ -2557,6 +2561,28 @@ export const testsCommand = {
                     const lockExit = lock.run?.lock ?? "gate";
                     const lockWait = lockExit === "lock-wait";
                     const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
+                    const spanLockWaitMs = lock.run?.lockWaitMs ?? 0;
+                    const spanTestMs = lockWait
+                        ? 0
+                        : (lock.run?.status?.heldMs ??
+                            Math.max(0, (lock.run?.durationMs ?? 0) - spanLockWaitMs));
+                    const spanSlots = lock.run?.slots ?? null;
+                    const writeSpan = () => {
+                        if (lock.run === undefined)
+                            return;
+                        appendTestSpan(top, {
+                            file: status,
+                            workflow,
+                            fid,
+                            step: step ?? "tests-run",
+                            startedAt: lock.run.startedAt,
+                            endedAt: lock.run.endedAt,
+                            testMs: spanTestMs,
+                            lockWaitMs: spanLockWaitMs,
+                            outcome: lock.run.status?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+                            slots: spanSlots,
+                        });
+                    };
                     const lines = lockExit === "gate"
                         ? Number(tailRaw) > 0
                             ? tailLines(execLog, Number(tailRaw))
@@ -2565,6 +2591,12 @@ export const testsCommand = {
                     for (const line of lines)
                         ctx.log(line);
                     if (lockWait) {
+                        if (status !== undefined) {
+                            withStatusAppendLock(top, status, () => writeSpan(), statusArg);
+                        }
+                        else {
+                            writeSpan();
+                        }
                         ctx.emit({
                             source: "local",
                             verdict: null,
@@ -2801,7 +2833,7 @@ export const testsCommand = {
                                     }
                                 }
                             }
-                            return appendTestRun(top, status, {
+                            const appended = appendTestRun(top, status, {
                                 workflow: workflow,
                                 step: step,
                                 attempt,
@@ -2816,8 +2848,20 @@ export const testsCommand = {
                                 tested,
                                 ...failedFields,
                                 localEvidence,
+                                ...(lock.run === undefined
+                                    ? {}
+                                    : {
+                                        startedAt: lock.run.startedAt,
+                                        durationMs: spanTestMs,
+                                        lockWaitMs: spanLockWaitMs,
+                                        slots: spanSlots,
+                                    }),
                             }, statusArg);
+                            writeSpan();
+                            return appended;
                         }, statusArg);
+                    if (status === undefined)
+                        writeSpan();
                     // Publish compatibility views only after private sealing and formal row publication complete.
                     if (logPublishFailed === null) {
                         try {
@@ -3092,7 +3136,19 @@ export const testsCommand = {
                                 continue;
                             }
                         }
-                        const { exitCode, cases } = runTestFile(top, file, runLog);
+                        const ran = runTestFile(top, file, runLog);
+                        const { exitCode, cases } = ran;
+                        appendTestSpan(top, {
+                            file: status,
+                            workflow,
+                            step: "tests-red",
+                            startedAt: ran.startedAt,
+                            endedAt: ran.endedAt,
+                            testMs: ran.durationMs,
+                            lockWaitMs: 0,
+                            outcome: ran.lockStatus?.outcome ?? "acquired",
+                            slots: ran.slots,
+                        });
                         outputs.push({
                             title: `Runner output — \`${file}\``,
                             text: fs.readFileSync(runLog, "utf-8"),
@@ -3305,7 +3361,19 @@ export const testsCommand = {
                         return cached;
                     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-green-"));
                     const runLog = path.join(dir, "output.log");
-                    const { exitCode, cases } = runTestFile(top, test, runLog);
+                    const ran = runTestFile(top, test, runLog);
+                    const { exitCode, cases } = ran;
+                    appendTestSpan(top, {
+                        file: statusPath,
+                        workflow,
+                        step: "tests-green",
+                        startedAt: ran.startedAt,
+                        endedAt: ran.endedAt,
+                        testMs: ran.durationMs,
+                        lockWaitMs: 0,
+                        outcome: ran.lockStatus?.outcome ?? "acquired",
+                        slots: ran.slots,
+                    });
                     const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
                     fs.rmSync(dir, { recursive: true, force: true });
                     if (COULD_NOT_RUN_EXIT_CODES.has(exitCode)) {
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 37b93a59f..a5db204cb 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -700,14 +700,16 @@ function migrateSlopTypeSuppression(dryRun, ws, logPrefix) {
     ws.writes.push({ path: file, action: "update", unhashed: true });
     console.log(`${logPrefix} ${tag}core: ${file} — slop plugin updated`);
 }
-// sha256 of every released scripts/ci/bkit-machine-lock.sh text older than the current template (6.1.0, 6.1.1).
+// sha256 of every released scripts/ci/bkit-machine-lock.sh text older than the current template (6.1.0, 6.1.1, 6.2.0, 6.3.0).
 const SHIPPED_MACHINE_LOCK_HASHES = [
     "63ee5873795fd06b60e1f13c238c9e3c44d9f6dc76a50fe271793de6ad284e87",
+    "4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72",
+    "13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c",
 ];
-// Migration (6.1.0-6.2.x installs, docs/migrations.md): replace an unedited adopted machine-lock
+// Migration (6.1.0-6.3.0 installs, docs/migrations.md): replace an unedited adopted machine-lock
 // copy with the current template; warn about an edited copy that lacks the queue, never writes
-// the status file or has no hold limit. A copy that starts bkit-test-awake.mjs gets that file
-// beside it (see `migrateHoldSupervisor`).
+// the status file, has no hold limit or omits wait_ms=/held_ms= timings. A copy that starts
+// bkit-test-awake.mjs gets that file beside it (see `migrateHoldSupervisor`).
 function migrateMachineLockCopy(dryRun, ws, logPrefix) {
     const file = path.join("scripts", "ci", "bkit-machine-lock.sh");
     const stat = fs.lstatSync(file, { throwIfNoEntry: false });
@@ -746,6 +748,8 @@ function migrateMachineLockCopy(dryRun, ws, logPrefix) {
         manual("the copy never writes LOCAL_STACK_LOCK_STATUS_FILE", "a lock wait that gives up reads as a gate failure (exit 1) instead of exit 81");
     if (!text.includes("LOCAL_STACK_LOCK_HOLD_S"))
         manual("the copy has no LOCAL_STACK_LOCK_HOLD_S hold limit", "a hung run holds the tests lock until someone stops it by hand");
+    if (!text.includes("wait_ms="))
+        manual("the copy writes no wait_ms= / held_ms= timings to the lock status file", "lock-wait and held-time durations stay 0 until merged");
 }
 // sha256 of every scripts/ci/bkit-test-awake.mjs template text in history older than the current one.
 const SHIPPED_AWAKE_HASHES = [
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 20493cb6c..fdedc9b16 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2538 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2541 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|579| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|584| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|479| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
@@ -274,7 +274,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>8 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>98 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>99 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
@@ -288,7 +288,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>50 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_junit["junit<br/>34 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_junit["junit<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
@@ -370,11 +370,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|37| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_commands_workflow_tests_base -->|34| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
@@ -383,13 +383,13 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
+  n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_tips_catalogue -->|23| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
-  n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
@@ -433,6 +433,7 @@ flowchart LR
   n_bkit_core_engine_commands_ci_ci -->|15| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_fids -->|15| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_junit -->|15| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
@@ -452,7 +453,6 @@ flowchart LR
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -836,7 +836,7 @@ flowchart LR
   linkStyle 88 stroke:#59636e,stroke-width:6px
   linkStyle 89 stroke:#59636e,stroke-width:6px
   linkStyle 90 stroke:#59636e,stroke-width:6px
-  linkStyle 91 stroke:#59636eb3,stroke-width:3px
+  linkStyle 91 stroke:#59636e,stroke-width:6px
   linkStyle 92 stroke:#59636eb3,stroke-width:3px
   linkStyle 93 stroke:#59636eb3,stroke-width:3px
   linkStyle 94 stroke:#59636eb3,stroke-width:3px
diff --git a/docs/migrations.md b/docs/migrations.md
index 70d7d2d32..b62340c9b 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -44,6 +44,7 @@
 | Machine-lock copies without the queue | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: absent or equal to the template is silent; not a regular file or under a symlink is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand; a copy byte-identical to a shipped release without the queue is replaced with the template (unhashed write, one `core:` line); any other copy whose text has no `.queue` is left with a warning that waiting runs take the lock out of arrival order until merged by hand. | 6.1.0-6.1.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Machine-lock copies without the status file | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_STATUS_FILE` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a lock wait that gives up reads as a gate failure (exit 1) instead of exit 81. A copy that also has no `.queue` gets both warnings. | 6.1.0-6.2.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Machine-lock copies without the hold limit | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `migrateHoldSupervisor`, `SHIPPED_AWAKE_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_HOLD_S` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a hung run holds the tests lock until someone stops it. A copy that also lacks the queue or the status file gets those warnings too. A copy that names `bkit-test-awake.mjs` (the template, replaced or current) runs its hold limit through that file: a missing `scripts/ci/bkit-test-awake.mjs` is added from the template; a copy byte-identical to a shipped template is replaced with the current one; an edited copy without `--hold-s` is left with a warning to merge by hand, because until then the lock script refuses every run that holds the tests lock with exit 73 and `outcome=refused`. | 6.1.0-6.2.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
+| Machine-lock copies without wait and hold times | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: an exact-byte copy matching a shipped `6.1.0`–`6.3.0` release (including the distinct `v6.2.0` `4d6ace20…` and `v6.3.0` `13154206…` baselines) is replaced with the current timing template (unhashed write, dry-run identical); any consumer-edited copy whose text has no `wait_ms=` stays byte-identical with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because lock-wait and held-time durations stay 0 until merged. A copy that also lacks the queue, the status file or the hold limit gets those warnings too. | 6.1.0-6.3.0 | `.bkit/core/engine/install/modules/core.integration.test.ts` (fixtures `tests/fixtures/machine-lock/machine-lock-6.2.0.sh`, `machine-lock-6.3.0.sh`) |
 | Branded check names | `.bkit/core/engine/install/modules/core.ts` (`migrateBrandedCheckNames`, called by `runBkitDocs`) | Exact shipped old `name:` lines in `.github/workflows/bkit-cloud.yml` (`context`, `claude`, `opencode` jobs), `bkit-renovate.yml` (`Renovate`) and `bkit-trivy.yml` (`Trivy`) → `bkit-*`; a job `name:` is inserted under `renovate:` / `trivy:` when the workflow name was rewritten and the job has none (comment lines at job-key indent do not end the job block; a result with two job `name:` lines is not written and logs a warning naming the manual rename); the old `bkit-stub:health` block in the `bkit.testing.ciWorkflow` file → the current block. A customised line stays. One log line per renamed check names old and new and says to update branch protection. Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Vale style `House` → `Bkit` | `.bkit/core/engine/install/modules/core.ts` (`migrateValeHouseStyle`, `SHIPPED_HOUSE_RULE_HASHES`, called by `runBkitDocs`) | `.vale/styles/House/{Filler,Hedging,LLMSlop,Verbose}.yml` matching a shipped release move to `.vale/styles/Bkit/` when absent; an edited rule, a taken target or a symlinked rule stays with a warning naming the manual move; a symlinked `.vale`, `.vale/styles`, `House` or `Bkit` directory leaves the rules unmoved with a warning. `.vale.ini` `House.<moved>` → `Bkit.<moved>`; `BasedOnStyles` swaps `House` for `Bkit` once `House/` is empty (directory removed), else appends `Bkit`. Own rules stay, including an own entry named like a moved rule without `.yml` (a `Filler/` folder). Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Slop plugin ignores inert skip text | `.bkit/core/engine/install/modules/core.ts` (`migrateSlopTypeSuppression`, `RETIRED_SLOP_PLUGIN_HASH`, called by `runBkitDocs`) | `scripts/slop/bkit-slop-type-suppression.mjs` byte-identical to the shipped v6.0.0 template → replaced with the current template. An edited copy, a non-file or a symlinked path stays with a warning to merge `.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs` by hand. An absent or current copy stays untouched. Dry run records the same update without writing; `unhashed` keeps the copy consumer-owned. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (fixture `tests/fixtures/slop-6.0.0/`) |
diff --git a/docs/observability.md b/docs/observability.md
index c7a9d07e5..05645f248 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -126,7 +126,7 @@ Compliance grader stderr. Canonical grep patterns:
 
 ### `[bkit-telemetry]` prefix
 
-`bkit workflows close` writes the `counter` + `outcome` rows via `bkit ledgers append --ledger=stats`; a failed append is logged (`telemetryWritten` false), the close continues. `bkit runs dispatch` re-appends the outcome with its CI dispatch, fail-open too. Grep patterns:
+`bkit workflows close` writes the `counter` + `outcome` rows via `bkit ledgers append --ledger=stats`; a failed append is logged (`telemetryWritten` false), the close continues. `bkit workflows fail` also appends a best-effort `ending: "failed"` `outcome` row (with `cause`, `failedStep`, five-way time `split`, and `testsLock`) when the run holds its lock token and status log. `bkit runs dispatch` re-appends the outcome with its CI dispatch, fail-open too. Grep patterns:
 
 - `[bkit-telemetry] stats rows not written: {reason}` — close append failed (row refused or file write failed).
 - `[bkit-telemetry] stats.jsonl not found — no telemetry rows yet` — in the close `report` when the ledger is absent.
@@ -336,7 +336,7 @@ Every phase workflow header (`bkit-{design,plan,build,debug,ship}.md`) carries a
 
 1. **Ledgers** (`ledgers.ts`): copies `.bkit/stats.jsonl` and `.bkit/friction.jsonl` of bkit and of every repo in `harvest/consumers.md` (one absolute path per line) into `harvest/` (a row without `repo` gets the repo's `owner/repo`); then prunes every friction row and every `chat` / `run` row from the repos (§ `[bkit-harvest]` prefix; `.bkit/jsonl.md` § Friction Is a Drained Queue). `docs/deferrals.jsonl` / `docs/failures.jsonl` counted only.
 2. **Scan** (`bkit-harvest.mjs`): every chat on this machine (any repo, any host) and the run logs of every repo they ran in → `chat` and `run` rows appended to `harvest/stats.jsonl`.
-3. **Run check:** each repo's workflow `outcome` rows against `run` rows, joined on `run.parentSha`; mismatches listed. `utility` (direct-chat) `outcome` rows have no run log and are left out.
+3. **Run check:** each repo's workflow `outcome` rows against `run` rows, joined on `run.parentSha` (or `(repo, workflow, time.start)` for `ending: "failed"` rows); mismatches listed. `utility` (direct-chat) `outcome` rows have no run log and are left out.
 4. **Report:** `harvest/stats.md` = chat / run report + run check + the `bkit stats` sections over every repo's ledger rows, workflow rows and `utility` rows in separate sections (`.bkit/jsonl.md` § Ledgers & Writers).
 
 `harvest/` is gitignored and not backed up by bkit: after a prune it is the sole copy of those rows. Run by hand at least every few weeks: hosts delete old chats. Each repo's own report is `bkit stats` → `.bkit/stats.md` (committed).
@@ -382,8 +382,8 @@ pnpm harvest --rescan    # after a change to how the scan counts: re-read every
 - Row shape: `.bkit/jsonl.md` § Generic Fields, § Shared Blocks, § Per-Kind Fields — every total computed from its parts at write and checked; a row that fails is not written (`[bkit-telemetry] … not written: <reason>` on stderr).
 - `run` rows: one per run in `docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`, main checkout and `.worktrees/*` (largest copy wins); new row when the log grows, its counted chats change or it settles. Fields → `.bkit/jsonl.md` § Per-Kind Fields.
   - `ending`: last end row (a close after it writes its own). `close-failed` = work done, close failed (CI never started, or a failed row), until a later close starts CI → `done`. No end row → `decision-pause` (`build-decision-*.md` `Status: OPEN`), else `stopped`. `held` = the last `workflow-done` row says `ending: held`, which marks a local build that published nothing. That row and the `outcome` row also carry `publish: false`. `ci` = each close's CI dispatch.
-  - Active minutes: chat spans (main + subagents) split at gaps over 5 min; a run's = overlap with the spans of counted chats naming its issue (command or summary); per step too. A tool call over 5 min counts as idle.
-  - Steps: count, total minutes (since the previous status row; `session` / `owner-pause` / `owner-answer` rows skipped), active minutes; `steps.total` beside `steps.byStep`.
+  - Active minutes: chat spans (main + subagents) split at gaps over 5 min; a run's = overlap with the spans of counted chats naming its issue (command or summary), excluding recorded `ownerWait` pauses and keeping recorded `tests` and `lockWait` intervals immune to 5-minute idle gaps; per step too.
+  - Steps: count, total minutes (since the previous status row; `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped), active minutes; `steps.total` beside `steps.byStep`.
   - Owner waits (`owner`): each stop from an `owner-pause` row to the next `owner-answer`, with its reason; open stops marked; minutes since the same log's previous run.
   - Lines (build, debug): git first → last `run.parentShas`, first-parent, cut at merges (dev syncs out); `lines.total` beside code / tests / docs; `docs/plans/**` and jsonl ledgers out.
   - Build: verify rounds (verdict, failures, test-order gaps in the `` `kind` `` and older `` `kind` xN `` formats), gaps-remediate strategy, holistic verdict, challenge findings by severity (the tasks `bkit challenge merge` appended, plus its LOW deferral rows), the challenge size gate (small skips challenge-1; `bkit stats` counts runs by size), task reds. An earlier build's report counts only if written before the next build started, else `null`.
diff --git a/scripts/ci/bkit-machine-lock.sh b/scripts/ci/bkit-machine-lock.sh
index 125381c9f..f05d29196 100644
--- a/scripts/ci/bkit-machine-lock.sh
+++ b/scripts/ci/bkit-machine-lock.sh
@@ -546,6 +546,7 @@ _local_stack_lock() {
   local _lsl_slots=1 _lsl_cores=1 _lsl_wait _lsl_var _lsl_held_name _lsl_held_name_var
   _LOCAL_STACK_LOCK_EXIT=73
   _LOCAL_STACK_LOCK_HOLDER=""
+  _LOCAL_STACK_LOCK_SLOTS=1
   _local_stack_lock_vars "$_lsl_name"
   _lsl_owner="${!_lsl_owner_var:-}"
   _lsl_existing="${!_lsl_pid_var:-}"
@@ -554,6 +555,7 @@ _local_stack_lock() {
     _local_stack_lock_cores
     _local_stack_lock_slots
     _local_stack_lock_workers
+    _LOCAL_STACK_LOCK_SLOTS="$_lsl_slots"
   fi
   if [ -n "$_lsl_owner" ] && kill -0 "$_lsl_owner" 2>/dev/null; then return 0; fi
   if [ -n "$_lsl_existing" ] && kill -0 "$_lsl_existing" 2>/dev/null; then return 0; fi
@@ -732,28 +734,51 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
   [ "${1:-}" = -- ] || _lsl_run_usage
   shift
   [ "$#" -gt 0 ] || _lsl_run_usage
-  # Three LF-ended lines, written beside the file and renamed into place, so a reader never
+  _lsl_now_ms() {
+    if [ -x /usr/bin/perl ]; then
+      /usr/bin/perl -MTime::HiRes=clock_gettime,CLOCK_MONOTONIC -e 'printf "%.0f\n", clock_gettime(CLOCK_MONOTONIC) * 1000' 2>/dev/null || printf '0\n'
+    else
+      printf '0\n'
+    fi
+  }
+  _lsl_elapsed_ms() {
+    local _lsl_s="${1:-0}" _lsl_e="${2:-0}"
+    if [ "$_lsl_s" -gt 0 ] && [ "$_lsl_e" -ge "$_lsl_s" ]; then
+      printf '%s\n' "$((_lsl_e - _lsl_s))"
+    else
+      printf '0\n'
+    fi
+  }
+  # Six LF-ended lines, written beside the file and renamed into place, so a reader never
   # sees half a file.
   _lsl_run_write_status() {
-    local _lsl_holds="$_LOCAL_STACK_LOCK_HOLDER" _lsl_tmp
+    local _lsl_outcome="$1" _lsl_wait_ms="${2:-0}" _lsl_held_ms="${3:-0}" _lsl_holds="" _lsl_tmp
     [ -n "$_lsl_run_status_file" ] || return 0
-    [ -n "$_lsl_holds" ] || _lsl_holds="$(local_stack_lock_holder "$_lsl_run_name" 2>/dev/null)"
-    _lsl_holds="${_lsl_holds//$'\n'/; }"
+    if [ "$_lsl_outcome" != acquired ]; then
+      _lsl_holds="$_LOCAL_STACK_LOCK_HOLDER"
+      [ -n "$_lsl_holds" ] || _lsl_holds="$(local_stack_lock_holder "$_lsl_run_name" 2>/dev/null)"
+      _lsl_holds="${_lsl_holds//$'\n'/; }"
+    fi
     _lsl_tmp="$_lsl_run_status_file.$$.tmp"
-    if { printf 'lock=%s\noutcome=%s\nholder=%s\n' "$_lsl_run_name" "$1" "$_lsl_holds" >"$_lsl_tmp"; } 2>/dev/null &&
+    if { printf 'lock=%s\noutcome=%s\nholder=%s\nwait_ms=%s\nheld_ms=%s\nslots=%s\n' \
+      "$_lsl_run_name" "$_lsl_outcome" "$_lsl_holds" "$_lsl_wait_ms" "$_lsl_held_ms" "${_LOCAL_STACK_LOCK_SLOTS:-1}" >"$_lsl_tmp"; } 2>/dev/null &&
       mv -f "$_lsl_tmp" "$_lsl_run_status_file" 2>/dev/null; then
       return 0
     fi
     rm -f "$_lsl_tmp"
     echo "[machine-lock] could not write the status file $_lsl_run_status_file" >&2
   }
+  _lsl_run_wait_start_ms="$(_lsl_now_ms)"
   if ! take_local_stack_lock "$_lsl_run_who" "$_lsl_run_name"; then
+    _lsl_run_wait_ms="$(_lsl_elapsed_ms "$_lsl_run_wait_start_ms" "$(_lsl_now_ms)")"
     case "$_LOCAL_STACK_LOCK_EXIT" in
-      75) _lsl_run_write_status gave-up ;;
-      73) _lsl_run_write_status refused ;;
+      75) _lsl_run_write_status gave-up "$_lsl_run_wait_ms" 0 ;;
+      73) _lsl_run_write_status refused "$_lsl_run_wait_ms" 0 ;;
     esac
     exit "$_LOCAL_STACK_LOCK_EXIT"
   fi
+  _lsl_run_acquired_ms="$(_lsl_now_ms)"
+  _lsl_run_wait_ms="$(_lsl_elapsed_ms "$_lsl_run_wait_start_ms" "$_lsl_run_acquired_ms")"
   _lsl_run_started=$SECONDS
   _lsl_run_signal_status=0
   _lsl_run_cmd_pid=""
@@ -775,7 +800,9 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     echo "[machine-lock] passed $1 on to $_lsl_run_who; waiting for it to finish before releasing its lock" >&2
   }
   _local_stack_lock_vars "$_lsl_run_name"
-  if [ "$_lsl_run_name" != tests ] || [ "${!_lsl_owner_var:-}" != "$$" ]; then
+  _lsl_run_owns_lock=0
+  if [ "${!_lsl_owner_var:-}" = "$$" ]; then _lsl_run_owns_lock=1; fi
+  if [ "$_lsl_run_name" != tests ] || [ "$_lsl_run_owns_lock" -ne 1 ]; then
     # Another lock, or no lock taken here (CI, or a live parent's lock reused): no hold limit.
     # Bash runs these traps after its foreground command ends.
     trap '_lsl_run_cancel TERM 143' TERM
@@ -783,7 +810,11 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     trap '_lsl_run_cancel HUP 129' HUP
     "$@"
     _lsl_run_status=$?
+    _lsl_run_held_ms="$(_lsl_elapsed_ms "$_lsl_run_acquired_ms" "$(_lsl_now_ms)")"
     release_local_stack_lock "$_lsl_run_name"
+    if [ "$_lsl_run_owns_lock" -eq 1 ]; then
+      _lsl_run_write_status acquired "$_lsl_run_wait_ms" "$_lsl_run_held_ms"
+    fi
     [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
     exit "$_lsl_run_status"
   fi
@@ -810,7 +841,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     release_local_stack_lock "$_lsl_run_name"
     echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: it needs node on PATH and $_lsl_run_awake as the current .bkit/templates/scripts/ci/bkit-test-awake.mjs, with --hold-s" >&2
     _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
-    _lsl_run_write_status refused
+    _lsl_run_write_status refused "$_lsl_run_wait_ms" 0
     exit 73
   fi
   # bkit-test-awake.mjs creates this file as it starts the stop at the limit; only then is 124 a
@@ -819,7 +850,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
     release_local_stack_lock "$_lsl_run_name"
     echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: no temporary folder in ${TMPDIR:-/tmp}" >&2
     _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
-    _lsl_run_write_status refused
+    _lsl_run_write_status refused "$_lsl_run_wait_ms" 0
     exit 73
   }
   _lsl_run_stopped="$_lsl_run_stop_dir/stopped"
@@ -854,15 +885,17 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
   done
   # 124 is a hold-limit stop only when bkit-test-awake.mjs says so; otherwise it is the command's own.
   _lsl_run_held=$((SECONDS - _lsl_run_started))
+  _lsl_run_held_ms="$(_lsl_elapsed_ms "$_lsl_run_acquired_ms" "$(_lsl_now_ms)")"
   if [ "$_lsl_run_status" -eq 124 ] && [ -e "$_lsl_run_stopped" ]; then
     _lsl_run_note="$(local_stack_lock_holder "$_lsl_run_name" | grep -F "(pid $$, " | head -n 1)"
     release_local_stack_lock "$_lsl_run_name"
     echo "[machine-lock] ❌ ${_lsl_run_note:-$_lsl_run_who} reached the LOCAL_STACK_LOCK_HOLD_S limit of ${_lsl_run_limit}s on the tests lock (held ${_lsl_run_held}s); stopped the command and freed the lock" >&2
     _LOCAL_STACK_LOCK_HOLDER="${_lsl_run_note:-$_lsl_run_who}"
-    _lsl_run_write_status held-too-long
+    _lsl_run_write_status held-too-long "$_lsl_run_wait_ms" "$_lsl_run_held_ms"
     exit 124
   fi
   release_local_stack_lock "$_lsl_run_name"
+  _lsl_run_write_status acquired "$_lsl_run_wait_ms" "$_lsl_run_held_ms"
   [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
   exit "$_lsl_run_status"
 fi
diff --git a/tests/fixtures/machine-lock/machine-lock-6.2.0.sh b/tests/fixtures/machine-lock/machine-lock-6.2.0.sh
new file mode 100644
index 000000000..a450d16fb
--- /dev/null
+++ b/tests/fixtures/machine-lock/machine-lock-6.2.0.sh
@@ -0,0 +1,795 @@
+#!/bin/bash
+# Example. Copy into scripts/ci/ and own it.
+# bkit install does not write this file and does not overwrite a copy.
+#
+# bkit-machine-lock.sh — machine-wide named locks and the checkout's shared stack lock.
+#
+#   . scripts/ci/bkit-machine-lock.sh
+#   take_local_stack_lock "<who>" [name]    # waits, returns 1 on refusal
+#   try_local_stack_lock "<who>" [name]     # returns 1 immediately while busy or runs wait in line
+#   release_local_stack_lock [name]        # optional; caller exit also frees the lock
+#   local_stack_lock_holder [name]
+#   local_stack_lock_file [name]
+#
+# package.json: wrap test gates with
+#   bash scripts/ci/bkit-machine-lock.sh run --lock tests -- <gate command> [args…]
+# run ["<who>"] [--lock <name>] -- <command> exits with the command's status:
+# 2 usage, 73 the lock could not be taken, 75 the wait gave up, 124 the hold limit stopped it.
+# A run that took the tests lock holds it at most LOCAL_STACK_LOCK_HOLD_S seconds (whole number
+# >= 1, default 3600; an invalid value falls back with one note). Its command runs under
+# bkit-test-awake.mjs --hold-s beside this script, so such a run needs node on PATH and that file
+# as the current template, and exits 73 without them. At the limit it sends TERM to the
+# command and every process started under it, KILL to those still running after
+# LOCAL_STACK_LOCK_HOLD_GRACE_S seconds (default 10), frees the lock, prints a [machine-lock]
+# line naming the holder, the time held and the limit, and exits 124. Other locks, a run that
+# reuses its live parent's lock, and CI have no limit. Under the limit the command must be a
+# program on PATH; wrap shell code in sh -c '…'. The processes under the command are found with
+# ps (procps on Linux); without a ps that prints lstart, one note says the limit stops only the
+# command itself. A process whose parent exits within a second of starting it may survive the
+# stop; it does not hold the lock, but it may keep the caller's output pipe open. If
+# bkit-test-awake.mjs itself is killed, the run frees the lock and exits with its status while
+# the command may still be running.
+# With LOCAL_STACK_LOCK_STATUS_FILE set, a 73, 75 or 124 also writes that file (a temp file beside
+# it, then a rename) as three LF-ended lines: lock=<name>, outcome=refused, gave-up or held-too-long,
+# and holder=<each holder's "who — checkout (pid N, since HH:MM:SS)" note, joined by "; "; for
+# held-too-long, the stopped run's own note>. Read the
+# outcome from this file and the exit code, never from the printed lines. run unsets the variable
+# for its command, so a nested wrapper never writes the file.
+# The run name defaults to LOCAL_STACK_LOCK_WHO, npm_lifecycle_event, then run.
+#   bash scripts/ci/bkit-machine-lock.sh slots    # prints "slots=N workers=N" for this run, exit 0
+#   bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]
+#     prints one "<who> — <checkout>" line per waiting run and held place, in queue order, exit 0
+#   bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
+#     moves that run to the front: exit 0 printing its line, 1 none matches, 3 several match
+#     (printing them); queue and jump default to the tests lock.
+# TERM, INT and HUP that reach a run holding its own tests lock are passed on to the command (INT
+# only when the run does not have the terminal, since Ctrl-C reaches the command directly); the
+# lock stays held until the command ends, and the wrapper then returns the signal's exit status.
+# Any other run defers them until its command ends.
+#
+# Named locks live in ${XDG_CACHE_HOME:-$HOME/.cache}/bkit/machine-lock/ with no
+# repository prefix. The unnamed stack lock keeps its local-stack-lock/ path and
+# LOCAL_STACK_LOCK_OWNER / LOCAL_STACK_LOCK_PID names, so adopted copies still work.
+# Named owners use LOCAL_STACK_LOCK_OWNER_<key> and LOCAL_STACK_LOCK_PID_<key>.
+# Each holder records its checkout, process id and start time.
+#
+# Take locks in this order: tests, other named locks, then the unnamed stack lock.
+# A child reuses only the named or unnamed lock its live parent holds.
+# The tests slots default, for a local run only, to 2 with 8 or more cores, else 1; any other
+# runtime defaults to 1. A run is not local when BKIT_RUNTIME is set to anything but LOCAL; with
+# BKIT_RUNTIME unset, when .bkit/.runtime-cursor exists in the main checkout or CLAUDE_CODE_REMOTE
+# is set to anything but empty, false, FALSE, False, 0, no or NO. BKIT_TEST_SLOTS (whole number
+# >= 1) overrides. Taking tests exports BKIT_TEST_WORKERS=max(1, floor(cores / slots) - 1) for the
+# runner to use.
+# LOCAL_STACK_LOCK_WAIT_S caps the wait; otherwise it is 60s without a TTY, 3600s
+# with a TTY. Named releases save each checkout's held seconds in <name>.last.
+# Waiting notes name every holder, that checkout's last run and the run's place in line.
+# CI=true / CI=1 is a no-op.
+# Waiters are served in the order they started waiting: each keeps a ticket in a <name>.queue/
+# folder beside its lock file, flock-held while it waits. The ticket's first line is
+# "<who> — <checkout>" and its second line slots=N, the slots the waiter asks for. A waiter may take
+# slot k only while no live ticket ahead of it asks for k or more slots, so equal asks keep arrival
+# order and a 1-slot waiter ahead never blocks slot 2; a ticket with no slots= line asks for every
+# slot. A ticket of a dead waiter is skipped and removed. A waiter that gives up leaves its
+# ticket as <ticket>.held for 120s, so the same run asking again keeps its place in line.
+# A <ms>.jump marker in the queue (written by jump) moves the waiter whose line it names to
+# the front, newest marker first; the holder keeps the lock. The waiter's own markers go when it takes the lock.
+# A Perl flock holder exits within a second of its caller; killed callers leave no stale lock.
+# Requires Bash 3.2+ and /usr/bin/perl; a run holding its own tests lock also needs node and
+# bkit-test-awake.mjs beside this script.
+
+_LOCAL_STACK_LOCK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
+_LOCAL_STACK_LOCK_ROOT="$(git -C "$_LOCAL_STACK_LOCK_DIR" rev-parse --show-toplevel 2>/dev/null || echo "$_LOCAL_STACK_LOCK_DIR")"
+LOCAL_STACK_LOCK_PID="${LOCAL_STACK_LOCK_PID:-}"
+_LOCAL_STACK_LOCK_EXIT=73
+_LOCAL_STACK_LOCK_HOLDER=""
+
+# The stack's name: BKIT_LOCAL_STACK, else the main checkout's folder name, the same from every
+# worktree. Characters outside A-Z a-z 0-9 . _ - become _.
+local_stack_lock_name() {
+  _lsl_name="${BKIT_LOCAL_STACK:-}"
+  if [ -z "$_lsl_name" ]; then
+    _lsl_common="$(git -C "$_LOCAL_STACK_LOCK_DIR" rev-parse --path-format=absolute --git-common-dir 2>/dev/null)" || return 1
+    [ -n "$_lsl_common" ] || return 1
+    case "$(basename "$_lsl_common")" in
+      .git) _lsl_name="$(basename "$(dirname "$_lsl_common")")" ;;
+      *) _lsl_name="$(basename "$_lsl_common" .git)" ;;
+    esac
+  fi
+  printf '%s\n' "$_lsl_name" | LC_ALL=C tr -c 'A-Za-z0-9._\n-' '_'
+}
+
+# A named lock has one machine-wide path; the unnamed path remains stack-scoped.
+local_stack_lock_file() {
+  local _lsl_stack
+  if [ -n "${1:-}" ]; then
+    _lsl_stack="$(printf '%s' "$1" | LC_ALL=C tr -c 'A-Za-z0-9._-' '_')"
+    echo "${XDG_CACHE_HOME:-$HOME/.cache}/bkit/machine-lock/${_lsl_stack}.lock"
+  else
+    _lsl_stack="$(local_stack_lock_name)" || return 1
+    echo "${XDG_CACHE_HOME:-$HOME/.cache}/bkit/local-stack-lock/${_lsl_stack}.lock"
+  fi
+}
+
+# "<who> — <checkout> (pid N, since HH:MM:SS)" for the run holding the lock.
+local_stack_lock_holder() {
+  local _lsl_held _lsl_slot
+  _lsl_held="$(local_stack_lock_file "${1:-}")" || return 0
+  if [ -f "${_lsl_held}.holder" ]; then
+    cat "${_lsl_held}.holder"
+  fi
+  if [ "${1:-}" = tests ]; then
+    for _lsl_slot in "${_lsl_held%.lock}".[0-9]*.lock.holder; do
+      [ -f "$_lsl_slot" ] && cat "$_lsl_slot"
+    done
+  fi
+  return 0
+}
+
+_local_stack_lock_cores() {
+  local _lsl_probe
+  _lsl_cores=""
+  for _lsl_probe in getconf nproc sysctl; do
+    case "$_lsl_probe" in
+      getconf) _lsl_cores="$(getconf _NPROCESSORS_ONLN 2>/dev/null)" || continue ;;
+      nproc) _lsl_cores="$(nproc 2>/dev/null)" || continue ;;
+      sysctl) _lsl_cores="$(sysctl -n hw.ncpu 2>/dev/null)" || continue ;;
+    esac
+    case "$_lsl_cores" in *[!0-9]*|""|0) continue ;; esac
+    break
+  done
+  case "$_lsl_cores" in *[!0-9]*|""|0) _lsl_cores=1 ;; esac
+}
+
+# Whether this run is local, read in the order bkit's runtime detection reads it: a set
+# BKIT_RUNTIME decides alone; else the Cursor marker in the main checkout means not local; else
+# CLAUDE_CODE_REMOTE set to anything but an empty or false value means not local.
+_local_stack_lock_local() {
+  local _lsl_common
+  if [ -n "${BKIT_RUNTIME:-}" ]; then
+    if [ "$BKIT_RUNTIME" = LOCAL ]; then return 0; fi
+    return 1
+  fi
+  _lsl_common="$(git -C "$PWD" rev-parse --path-format=absolute --git-common-dir 2>/dev/null)" || _lsl_common=""
+  if [ -n "$_lsl_common" ] && [ -e "$(dirname "$_lsl_common")/.bkit/.runtime-cursor" ]; then
+    return 1
+  fi
+  case "${CLAUDE_CODE_REMOTE:-}" in
+    ""|false|FALSE|False|0|no|NO) return 0 ;;
+  esac
+  return 1
+}
+
+_local_stack_lock_slots() {
+  local _lsl_default=1
+  if [ "${BKIT_TEST_SLOTS+x}" = x ]; then
+    _lsl_slots="$BKIT_TEST_SLOTS"
+    case "$_lsl_slots" in
+      *[!0-9]*|"") _lsl_slots=0 ;;
+      *) _lsl_slots=$((10#$_lsl_slots)) ;;
+    esac
+    if [ "$_lsl_slots" -ge 1 ]; then return 0; fi
+  fi
+  if [ "$_lsl_cores" -ge 8 ] && _local_stack_lock_local; then _lsl_default=2; fi
+  if [ "${BKIT_TEST_SLOTS+x}" = x ] && [ "${_LOCAL_STACK_LOCK_SLOTS_NOTED:-}" != 1 ]; then
+    echo "[machine-lock] invalid BKIT_TEST_SLOTS; using $_lsl_default slot(s)" >&2
+    _LOCAL_STACK_LOCK_SLOTS_NOTED=1
+  fi
+  _lsl_slots="$_lsl_default"
+}
+
+_local_stack_lock_workers() {
+  BKIT_TEST_WORKERS=$((_lsl_cores / _lsl_slots - 1))
+  [ "$BKIT_TEST_WORKERS" -ge 1 ] || BKIT_TEST_WORKERS=1
+  export BKIT_TEST_WORKERS
+}
+
+_local_stack_lock_vars() {
+  local _lsl_key
+  _lsl_key="$(printf '%s' "${1:-}" | LC_ALL=C tr -c 'A-Za-z0-9._-' '_')"
+  _lsl_key="${_lsl_key//_/__}"
+  _lsl_key="${_lsl_key//-/_h}"
+  _lsl_key="${_lsl_key//./_d}"
+  _lsl_pid_var="LOCAL_STACK_LOCK_PID"
+  _lsl_owner_var="LOCAL_STACK_LOCK_OWNER"
+  _lsl_name_var="LOCAL_STACK_LOCK_NAME"
+  if [ -n "${1:-}" ]; then
+    _lsl_pid_var="${_lsl_pid_var}_${_lsl_key}"
+    _lsl_owner_var="${_lsl_owner_var}_${_lsl_key}"
+    _lsl_name_var="${_lsl_name_var}_${_lsl_key}"
+  fi
+}
+
+# The perl helper every lock take starts in the background, and the queue and jump subcommands
+# run on their own. It execs, so a background helper is the perl process itself and its parent is
+# the caller it watches.
+_local_stack_lock_helper() {
+  exec /usr/bin/perl -e '
+    use strict;
+    use Fcntl qw(:flock);
+    use File::Glob qw(bsd_glob);
+    use POSIX qw(strftime);
+    use Time::HiRes qw(clock_gettime CLOCK_MONOTONIC);
+    my ($file, $owner, $who, $checkout, $fifo, $wait_s, $mode, $label, $slots, $name) = @ARGV;
+    # The caller is the parent of this process. When it exits, this process goes to init (or a
+    # subreaper) at once, while `kill 0` would still find it until whoever started it reaps it.
+    my $parent = getppid();
+    my $caller_alive = sub { getppid() == $parent };
+    my $stem = $file; $stem =~ s/\.lock$//;
+    my $history = "$stem.last";
+    my $holder = sub {
+      my @files = ("$file.holder");
+      push @files, grep { /^\Q$stem\E\.\d+\.lock\.holder$/ } bsd_glob("$stem.*.lock.holder") if $name eq "tests";
+      my @holders;
+      for my $held (@files) {
+        open(my $h, "<", $held) or next;
+        my $line = <$h>; close $h;
+        next unless defined $line;
+        chomp $line;
+        if (length $name) {
+          my ($held_checkout) = $line =~ / — (.*) \(pid /;
+          my $duration;
+          if (defined $held_checkout && open(my $last, "<", $history)) {
+            while (my $row = <$last>) {
+              chomp $row;
+              my ($path, $seconds) = split /\t/, $row, 2;
+              $duration = $seconds if $path eq $held_checkout && defined $seconds && $seconds =~ /^\d+$/;
+            }
+            close $last;
+          }
+          $line .= defined $duration ? ", last run took " . int($duration / 60) . "m" . ($duration % 60) . "s" : ", no earlier run";
+        }
+        push @holders, $line;
+      }
+      return @holders ? join("; ", @holders) : "another run";
+    };
+    my $queue = "$stem.queue";
+    my ($ticket, $ticket_fh);
+    END { unlink $ticket if defined $ticket }
+    $SIG{TERM} = sub { exit 0 };
+    for my $sig (qw(INT HUP)) { $SIG{$sig} = sub { exit 0 } unless defined $SIG{$sig} && $SIG{$sig} eq "IGNORE" }
+    my $ordinal = sub {
+      my $n = shift;
+      my $suffix = ($n % 100 >= 11 && $n % 100 <= 13) ? "th" : (qw(th st nd rd th th th th th th))[$n % 10];
+      return "$n$suffix";
+    };
+    # Live tickets and held places sorted by arrival, except that an entry whose line a <ms>.jump
+    # marker names goes first (newest marker first); dead tickets (flock can be taken), held places
+    # older than 120s and markers naming no live ticket or held place are removed; every other name
+    # is left alone. Each entry is [seconds, microseconds, pid, ours, line, slots asked, held].
+    # Keeps the sorted entries in @order and returns (our place, live tickets, the most slots a
+    # live ticket ahead of ours asks for, 0 with none ahead). A ticket with no slots= line asks for
+    # every slot.
+    my $every = 1e9;
+    my @order;
+    my $first_line = sub {
+      my $path = shift;
+      open(my $fh, "<", $path) or return undef;
+      my $first = <$fh>; close $fh;
+      return undef unless defined $first;
+      chomp $first;
+      return $first;
+    };
+    my $scan = sub {
+      my (@live, @markers, %known);
+      @order = ();
+      opendir(my $dir, $queue) or return (0, 0, 0);
+      for my $entry (readdir $dir) {
+        if ($entry =~ /^(\d+)\.(\d{6})-(\d+)$/) {
+          my ($s, $us, $pid) = ($1, $2, $3);
+          if (defined $ticket && $entry eq (split m{/}, $ticket)[-1]) { push @live, [$s, $us, $pid, 1, $first_line->("$queue/$entry"), $slots, 0]; next }
+          if (open(my $t, "<", "$queue/$entry")) {
+            if (flock($t, LOCK_EX | LOCK_NB)) { unlink "$queue/$entry" } else {
+              my $first = <$t>;
+              my $second = <$t>;
+              if (defined $first) { chomp $first }
+              my $asks = defined $second && $second =~ /^slots=([1-9]\d*)$/ ? $1 : $every;
+              push @live, [$s, $us, $pid, 0, $first, $asks, 0];
+            }
+            close $t;
+          }
+        } elsif ($entry =~ /^(\d+)\.(\d{6})-(\d+)\.held$/) {
+          my ($s, $us, $pid) = ($1, $2, $3);
+          my $mtime = (stat "$queue/$entry")[9];
+          if (defined $mtime && time - $mtime > 120) { unlink "$queue/$entry" }
+          else {
+            my $first = $first_line->("$queue/$entry");
+            if (defined $first) { $known{$first} = 1; push @live, [$s, $us, $pid, 0, $first, 0, 1] }
+          }
+        } elsif ($entry =~ /^(\d+)\.jump$/) {
+          push @markers, [$1, $entry, $first_line->("$queue/$entry")];
+        }
+      }
+      closedir $dir;
+      $known{$_->[4]} = 1 for grep { defined $_->[4] } @live;
+      my %front;
+      for my $m (@markers) {
+        if (!defined $m->[2] || !$known{$m->[2]}) { unlink "$queue/$m->[1]"; next }
+        $front{$m->[2]} = $m->[0] if !defined $front{$m->[2]} || $m->[0] > $front{$m->[2]};
+      }
+      my $rank = sub { my $f = defined $_[0][4] ? $front{$_[0][4]} : undef; return $f };
+      @live = sort {
+        my ($fa, $fb) = ($rank->($a), $rank->($b));
+        (defined $fa ? 0 : 1) <=> (defined $fb ? 0 : 1)
+          || (defined $fa ? $fb <=> $fa : 0)
+          || $a->[0] <=> $b->[0] || $a->[1] <=> $b->[1] || $a->[2] <=> $b->[2]
+      } @live;
+      @order = @live;
+      my ($place, $count, $ahead) = (0, 0, 0);
+      for my $e (@live) {
+        next if $e->[6];
+        $count++;
+        if ($e->[3]) { $place = $count }
+        elsif (!$place && $e->[5] > $ahead) { $ahead = $e->[5] }
+      }
+      return ($place, $count, $ahead);
+    };
+    # queue prints the line of each live ticket and held place in queue order. jump writes a
+    # <ms>.jump marker naming the one line of run $who (and checkout $checkout, when given): exit 0
+    # printing that line, 1 when none matches, 3 when several do (printing them).
+    if ($mode eq "queue" || $mode eq "jump") {
+      $scan->();
+      my (@lines, %seen);
+      for my $e (@order) { push @lines, $e->[4] if defined $e->[4] && !$seen{$e->[4]}++ }
+      if ($mode eq "queue") { print "$_\n" for @lines; exit 0 }
+      my @matches = grep { index($_, "$who — ") == 0 && ($checkout eq "" || $_ eq "$who — $checkout") } @lines;
+      exit 1 unless @matches;
+      if (@matches > 1) { print "$_\n" for @matches; exit 3 }
+      my $temp = "$queue/.jump.$$.tmp";
+      my $marker = "$queue/" . int(Time::HiRes::time() * 1000) . ".jump";
+      my $m;
+      unless (open($m, ">", $temp) && print($m "$matches[0]\n") && close($m) && rename($temp, $marker)) {
+        my $why = $!;
+        unlink $temp;
+        print STDERR "[machine-lock] ❌ cannot write a jump marker in $queue: $why\n";
+        exit 73;
+      }
+      print "$matches[0]\n";
+      exit 0;
+    }
+    open(my $out, ">", $fifo) or exit 1;
+    $out->autoflush(1);
+    if ($mode ne "try") {
+      unless (mkdir($queue) || -d $queue) { print $out "error cannot create $queue: $!\n"; exit 1 }
+      my $line = "$who — $checkout";
+      # A held place of this run, left by an earlier give-up under 120s ago, keeps its time.
+      my ($time, $held_name);
+      if (opendir(my $dir, $queue)) {
+        for my $entry (sort readdir $dir) {
+          next unless $entry =~ /^(\d+\.\d{6})-\d+\.held$/;
+          my $mtime = (stat "$queue/$entry")[9];
+          next unless defined $mtime && time - $mtime <= 120;
+          open(my $h, "<", "$queue/$entry") or next;
+          my $first = <$h>; close $h;
+          next unless defined $first;
+          chomp $first;
+          next unless $first eq $line;
+          ($time, $held_name) = ($1, $entry);
+          last;
+        }
+        closedir $dir;
+      }
+      $time = sprintf("%.6f", clock_gettime(CLOCK_MONOTONIC)) unless defined $time;
+      my $temp = "$queue/.$$.tmp";
+      open($ticket_fh, ">", $temp) or do { print $out "error cannot write a ticket in $queue: $!\n"; exit 1 };
+      flock($ticket_fh, LOCK_EX);
+      $ticket_fh->autoflush(1);
+      # The second line is the slots this run asks for; readers of the first line ignore it.
+      print $ticket_fh "$line\nslots=$slots\n";
+      my $name_of_ticket = "$time-$$";
+      unless (rename($temp, "$queue/$name_of_ticket")) {
+        my $why = $!;
+        unlink $temp;
+        print $out "error cannot write a ticket in $queue: $why\n";
+        exit 1;
+      }
+      $ticket = "$queue/$name_of_ticket";
+      unlink "$queue/$held_name" if defined $held_name;
+    }
+    my ($lock, $held_file);
+    my $start = time;
+    my $next_note = 0;
+    while (1) {
+      my ($place, $waiting, $ahead) = $scan->();
+      if ($mode eq "try") {
+        if ($waiting) { print $out "busy " . $holder->() . "; $waiting waiting in line\n"; exit 0 }
+      }
+      # A waiter may take slot k only while no live ticket ahead of it asks for k or more slots,
+      # so a 1-slot waiter ahead never blocks slot 2 and equal asks keep arrival order.
+      my $first_slot = $mode eq "try" ? 1 : $ahead + 1;
+      for my $slot ($first_slot .. $slots) {
+        my $candidate = $slot == 1 ? $file : "$stem.$slot.lock";
+        open(my $next, ">>", $candidate) or do { print $out "error cannot open $candidate: $!\n"; exit 1 };
+        if (flock($next, LOCK_EX | LOCK_NB)) { $lock = $next; $held_file = $candidate; last }
+        close $next;
+      }
+      last if defined $lock;
+      exit 0 unless $caller_alive->();
+      if ($mode eq "try") { print $out "busy " . $holder->() . "\n"; exit 0 }
+      if (time - $start >= $wait_s) {
+        # Keep the place for 120s: the same run asking again takes it back.
+        my $kept = "$ticket.held";
+        utime(time, time, $ticket);
+        if (rename($ticket, $kept)) { $ticket = undef }
+        print $out "timeout " . $holder->() . "\n";
+        exit 0;
+      }
+      if (time >= $next_note) {
+        my $m = int((time - $start) / 60);
+        my $so_far = $m ? " (still, $m min so far)" : "";
+        my $in_line = $place ? ", " . $ordinal->($place) . " in line" : "";
+        print STDERR "[machine-lock] ⏳ $who is waiting for $label$so_far (up to ${wait_s}s)$in_line: in use by " . $holder->() . "\n";
+        $next_note = time + 60;
+      }
+      select(undef, undef, undef, 0.1);
+    }
+    if (defined $ticket) { unlink $ticket; $ticket = undef }
+    if ($mode ne "try" && opendir(my $mdir, $queue)) {
+      my $mine = "$who — $checkout";
+      for my $entry (readdir $mdir) {
+        next unless $entry =~ /^\d+\.jump$/;
+        my $first = $first_line->("$queue/$entry");
+        unlink "$queue/$entry" if defined $first && $first eq $mine;
+      }
+      closedir $mdir;
+    }
+    my $stopping = 0;
+    $SIG{TERM} = $SIG{INT} = $SIG{HUP} = sub { $stopping = 1 };
+    my $held_since = time;
+    if (open(my $h, ">", "$held_file.holder")) {
+      print $h "$who — $checkout (pid $owner, since " . strftime("%H:%M:%S", localtime) . ")\n";
+      close $h;
+    }
+    print $out "ok\n";
+    close $out;
+    select(undef, undef, undef, 0.1) while !$stopping && $caller_alive->();
+    if (length $name) {
+      # Serialize history updates across slots; the portable shell replaces just this checkout row.
+      my $history_lock;
+      if (open($history_lock, ">>", "$history.lock") && flock($history_lock, LOCK_EX)) {
+        my $pattern = $checkout; $pattern =~ s/([.\[\]\\*^\$])/\\$1/g;
+        $pattern = "^$pattern\t";
+        my $status = system("bash", "-c", q{
+          history="$1"; pattern="$2"; checkout="$3"; held="$4"
+          tmp=$(mktemp "$history.XXXXXX") || exit 1
+          if [ -f "$history" ]; then
+            grep -v "$pattern" "$history" >"$tmp"
+            code=$?
+            if [ "$code" -gt 1 ]; then rm -f "$tmp"; exit 1; fi
+          fi
+          printf "%s\t%s\n" "$checkout" "$held" >>"$tmp" && mv "$tmp" "$history"
+        }, "machine-lock-history", $history, $pattern, $checkout, time - $held_since);
+        print STDERR "[machine-lock] could not record $name held time in $history\n" if $status;
+        close $history_lock;
+      } else { print STDERR "[machine-lock] could not lock $history for held-time history: $!\n" }
+    }
+    unlink "$held_file.holder";
+  ' "$@"
+}
+
+_local_stack_lock() {
+  local _lsl_mode="$1" _lsl_who="$2" _lsl_name="${3:-}"
+  local _lsl_pid_var _lsl_owner_var _lsl_name_var _lsl_owner _lsl_existing
+  local _lsl_file _lsl_label _lsl_fifo _lsl_pid _lsl_reply _lsl_checkout
+  local _lsl_slots=1 _lsl_cores=1 _lsl_wait _lsl_var _lsl_held_name _lsl_held_name_var
+  _LOCAL_STACK_LOCK_EXIT=73
+  _LOCAL_STACK_LOCK_HOLDER=""
+  _local_stack_lock_vars "$_lsl_name"
+  _lsl_owner="${!_lsl_owner_var:-}"
+  _lsl_existing="${!_lsl_pid_var:-}"
+  if [ "${CI:-}" = "true" ] || [ "${CI:-}" = "1" ]; then return 0; fi
+  if [ "$_lsl_name" = tests ]; then
+    _local_stack_lock_cores
+    _local_stack_lock_slots
+    _local_stack_lock_workers
+  fi
+  if [ -n "$_lsl_owner" ] && kill -0 "$_lsl_owner" 2>/dev/null; then return 0; fi
+  if [ -n "$_lsl_existing" ] && kill -0 "$_lsl_existing" 2>/dev/null; then return 0; fi
+  if [ -n "$_lsl_name" ]; then
+    for _lsl_var in ${!LOCAL_STACK_LOCK_OWNER*}; do
+      _lsl_owner="${!_lsl_var:-}"
+      [ -n "$_lsl_owner" ] && kill -0 "$_lsl_owner" 2>/dev/null || continue
+      if [ "$_lsl_var" = LOCAL_STACK_LOCK_OWNER ] || [ "$_lsl_name" = tests ]; then
+        _lsl_held_name_var="${_lsl_var/OWNER/NAME}"
+        _lsl_held_name="${!_lsl_held_name_var:-the unnamed stack lock}"
+        echo "[machine-lock] ❌ cannot take $_lsl_name while holding $_lsl_held_name: lock order is tests, other named locks, then the unnamed stack lock" >&2
+        return 1
+      fi
+    done
+  fi
+  if [ "${LOCAL_STACK_LOCK_WAIT_S+x}" = x ]; then
+    _lsl_wait="$LOCAL_STACK_LOCK_WAIT_S"
+  elif [ -t 0 ]; then
+    _lsl_wait=3600
+  else
+    _lsl_wait=60
+  fi
+
+  if ! _lsl_file="$(local_stack_lock_file "$_lsl_name")"; then
+    echo "[machine-lock] ❌ cannot name the local stack: run inside a git checkout, or set BKIT_LOCAL_STACK" >&2
+    return 1
+  fi
+  _lsl_label="the local stack $(basename "$_lsl_file" .lock)"
+  _lsl_checkout="$_LOCAL_STACK_LOCK_ROOT"
+  if [ -n "$_lsl_name" ]; then
+    _lsl_label="$_lsl_name"
+    _lsl_checkout="$(git -C "$PWD" rev-parse --show-toplevel 2>/dev/null || printf '%s' "$PWD")"
+  fi
+  if [ ! -x /usr/bin/perl ]; then
+    echo "[machine-lock] ❌ could not take the lock for $_lsl_label: /usr/bin/perl not found" >&2
+    return 1
+  fi
+  if ! mkdir -p "$(dirname "$_lsl_file")"; then
+    echo "[machine-lock] ❌ could not take the lock for $_lsl_label: cannot create $(dirname "$_lsl_file")" >&2
+    return 1
+  fi
+  _lsl_fifo="$(mktemp -u "${TMPDIR:-/tmp}/local-stack-lock.XXXXXX")"
+  mkfifo "$_lsl_fifo" || return 1
+
+  # The holder answers on the fifo once: ok, busy <holder>, timeout <holder> or error <why>.
+  _local_stack_lock_helper \
+    "$_lsl_file" "$$" "$_lsl_who" "$_lsl_checkout" "$_lsl_fifo" "$_lsl_wait" "$_lsl_mode" "$_lsl_label" "$_lsl_slots" "$_lsl_name" </dev/null >/dev/null &
+  _lsl_pid=$!
+  # The fifo is opened read-write, so the read never blocks on a holder that died before it
+  # answered (a failed fork under load, a killed perl): the loop stops once it is gone.
+  _lsl_reply="$(
+    exec 3<>"$_lsl_fifo"
+    _lsl_partial=""
+    while :; do
+      if IFS= read -r -t 1 _lsl_line <&3; then
+        printf '%s' "$_lsl_partial$_lsl_line"
+        break
+      fi
+      _lsl_partial="$_lsl_partial$_lsl_line"
+      if ! kill -0 "$_lsl_pid" 2>/dev/null; then
+        # The holder may have answered and exited between the read timing out and this check.
+        if IFS= read -r -t 1 _lsl_line <&3; then printf '%s' "$_lsl_partial$_lsl_line"; fi
+        break
+      fi
+    done
+  )" || true
+  rm -f "$_lsl_fifo"
+
+  case "$_lsl_reply" in
+    ok)
+      printf -v "$_lsl_pid_var" '%s' "$_lsl_pid"
+      printf -v "$_lsl_owner_var" '%s' "$$"
+      export "$_lsl_owner_var"
+      printf -v "$_lsl_name_var" '%s' "${_lsl_name:-the unnamed stack lock}"
+      export "$_lsl_name_var"
+      return 0
+      ;;
+    busy\ *)
+      _LOCAL_STACK_LOCK_EXIT=75
+      _LOCAL_STACK_LOCK_HOLDER="${_lsl_reply#busy }"
+      echo "[machine-lock] $_lsl_label is in use by ${_lsl_reply#busy }" >&2
+      ;;
+    timeout\ *)
+      _LOCAL_STACK_LOCK_EXIT=75
+      _LOCAL_STACK_LOCK_HOLDER="${_lsl_reply#timeout }"
+      echo "[machine-lock] ❌ $_lsl_who gave up after ${_lsl_wait}s waiting for $_lsl_label, in use by ${_lsl_reply#timeout }" >&2
+      echo "[machine-lock]    Let that run finish, or stop it. LOCAL_STACK_LOCK_WAIT_S sets how long to wait." >&2
+      ;;
+    "")
+      echo "[machine-lock] ❌ could not take the lock for $_lsl_label: the perl process holding it stopped before it answered" >&2
+      ;;
+    *)
+      echo "[machine-lock] ❌ could not take the lock for $_lsl_label: ${_lsl_reply#error }" >&2
+      ;;
+  esac
+  kill "$_lsl_pid" 2>/dev/null || true
+  wait "$_lsl_pid" 2>/dev/null || true
+  return 1
+}
+
+take_local_stack_lock() { _local_stack_lock wait "$1" "${2:-}"; }
+try_local_stack_lock() { _local_stack_lock try "$1" "${2:-}"; }
+
+release_local_stack_lock() {
+  local _lsl_pid_var _lsl_owner_var _lsl_name_var _lsl_release_pid
+  _local_stack_lock_vars "${1:-}"
+  _lsl_release_pid="${!_lsl_pid_var:-}"
+  [ -n "$_lsl_release_pid" ] || return 0
+  kill "$_lsl_release_pid" 2>/dev/null || true
+  wait "$_lsl_release_pid" 2>/dev/null || true
+  printf -v "$_lsl_pid_var" '%s' ""
+  unset "$_lsl_owner_var"
+  unset "$_lsl_name_var"
+  return 0
+}
+
+if [ "${BASH_SOURCE[0]}" = "$0" ]; then
+  _lsl_run_usage() {
+    echo 'usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh slots' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]' >&2
+    exit 2
+  }
+  case "${1:-}" in
+    run) ;;
+    queue|jump)
+      _lsl_sub="$1"
+      _lsl_sub_name=tests
+      shift
+      if [ "${1:-}" = --lock ]; then
+        [ -n "${2:-}" ] || _lsl_run_usage
+        _lsl_sub_name="$2"
+        shift 2
+      fi
+      if [ "$_lsl_sub" = queue ]; then
+        [ "$#" -eq 0 ] || _lsl_run_usage
+      else
+        [ -n "${1:-}" ] && [ "$#" -le 2 ] || _lsl_run_usage
+      fi
+      if [ ! -x /usr/bin/perl ]; then
+        echo "[machine-lock] ❌ cannot read the $_lsl_sub_name queue: /usr/bin/perl not found" >&2
+        exit 73
+      fi
+      _lsl_sub_file="$(local_stack_lock_file "$_lsl_sub_name")" || exit 73
+      _local_stack_lock_helper \
+        "$_lsl_sub_file" "" "${1:-}" "${2:-}" "" 0 "$_lsl_sub" "$_lsl_sub_name" 1 "$_lsl_sub_name" </dev/null
+      ;;
+    slots)
+      [ "$#" -eq 1 ] || _lsl_run_usage
+      _local_stack_lock_cores
+      _local_stack_lock_slots
+      _local_stack_lock_workers
+      printf 'slots=%s workers=%s\n' "$_lsl_slots" "$BKIT_TEST_WORKERS"
+      exit 0
+      ;;
+    *) _lsl_run_usage ;;
+  esac
+  shift
+  _lsl_run_who="${LOCAL_STACK_LOCK_WHO:-${npm_lifecycle_event:-run}}"
+  _lsl_run_name=""
+  _lsl_run_status_file="${LOCAL_STACK_LOCK_STATUS_FILE:-}"
+  # The file belongs to this wrapper only: a nested wrapper for another lock never writes it.
+  unset LOCAL_STACK_LOCK_STATUS_FILE
+  case "${1:-}" in
+    --lock|--) ;;
+    "") _lsl_run_usage ;;
+    *) _lsl_run_who="$1"; shift ;;
+  esac
+  if [ "${1:-}" = --lock ]; then
+    [ -n "${2:-}" ] && [ "$2" != -- ] || _lsl_run_usage
+    _lsl_run_name="$2"
+    shift 2
+  fi
+  [ "${1:-}" = -- ] || _lsl_run_usage
+  shift
+  [ "$#" -gt 0 ] || _lsl_run_usage
+  # Three LF-ended lines, written beside the file and renamed into place, so a reader never
+  # sees half a file.
+  _lsl_run_write_status() {
+    local _lsl_holds="$_LOCAL_STACK_LOCK_HOLDER" _lsl_tmp
+    [ -n "$_lsl_run_status_file" ] || return 0
+    [ -n "$_lsl_holds" ] || _lsl_holds="$(local_stack_lock_holder "$_lsl_run_name" 2>/dev/null)"
+    _lsl_holds="${_lsl_holds//$'\n'/; }"
+    _lsl_tmp="$_lsl_run_status_file.$$.tmp"
+    if { printf 'lock=%s\noutcome=%s\nholder=%s\n' "$_lsl_run_name" "$1" "$_lsl_holds" >"$_lsl_tmp"; } 2>/dev/null &&
+      mv -f "$_lsl_tmp" "$_lsl_run_status_file" 2>/dev/null; then
+      return 0
+    fi
+    rm -f "$_lsl_tmp"
+    echo "[machine-lock] could not write the status file $_lsl_run_status_file" >&2
+  }
+  if ! take_local_stack_lock "$_lsl_run_who" "$_lsl_run_name"; then
+    case "$_LOCAL_STACK_LOCK_EXIT" in
+      75) _lsl_run_write_status gave-up ;;
+      73) _lsl_run_write_status refused ;;
+    esac
+    exit "$_LOCAL_STACK_LOCK_EXIT"
+  fi
+  _lsl_run_started=$SECONDS
+  _lsl_run_signal_status=0
+  _lsl_run_cmd_pid=""
+  _lsl_run_stopped=""
+  # With a background command (a run holding its own tests lock), TERM, INT and HUP are passed on to it;
+  # INT is not when this run has the terminal, since Ctrl-C reaches the command directly. A
+  # signal once the hold-limit stop has started is not passed on: the stop is under way.
+  _lsl_run_cancel() {
+    _lsl_run_signal_status="$2"
+    if [ -z "$_lsl_run_cmd_pid" ]; then
+      echo "[machine-lock] cancellation requested; waiting for $_lsl_run_who to finish before releasing its lock" >&2
+      return 0
+    fi
+    [ -z "$_lsl_run_stopped" ] || [ ! -e "$_lsl_run_stopped" ] || return 0
+    if [ "$1" = INT ] && /usr/bin/perl -e 'use POSIX (); open(my $t, "<", "/dev/tty") or exit 1; exit(POSIX::tcgetpgrp(fileno $t) == getpgrp() ? 0 : 1)' 2>/dev/null; then
+      return 0
+    fi
+    kill -"$1" "$_lsl_run_cmd_pid" 2>/dev/null || true
+    echo "[machine-lock] passed $1 on to $_lsl_run_who; waiting for it to finish before releasing its lock" >&2
+  }
+  _local_stack_lock_vars "$_lsl_run_name"
+  if [ "$_lsl_run_name" != tests ] || [ "${!_lsl_owner_var:-}" != "$$" ]; then
+    # Another lock, or no lock taken here (CI, or a live parent's lock reused): no hold limit.
+    # Bash runs these traps after its foreground command ends.
+    trap '_lsl_run_cancel TERM 143' TERM
+    trap '_lsl_run_cancel INT 130' INT
+    trap '_lsl_run_cancel HUP 129' HUP
+    "$@"
+    _lsl_run_status=$?
+    release_local_stack_lock "$_lsl_run_name"
+    [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
+    exit "$_lsl_run_status"
+  fi
+  # A whole number >= min, else the default with one note.
+  _lsl_run_seconds() {
+    _lsl_run_value="$3"
+    case "${!1:-}" in
+      "") return 0 ;;
+      *[!0-9]*) ;;
+      *) if [ "$((10#${!1}))" -ge "$2" ]; then _lsl_run_value="$((10#${!1}))"; return 0; fi ;;
+    esac
+    echo "[machine-lock] invalid $1 \"${!1}\"; using $3" >&2
+  }
+  _lsl_run_seconds LOCAL_STACK_LOCK_HOLD_S 1 3600
+  _lsl_run_limit="$_lsl_run_value"
+  _lsl_run_seconds LOCAL_STACK_LOCK_HOLD_GRACE_S 0 10
+  _lsl_run_grace="$_lsl_run_value"
+  # The command runs under bkit-test-awake.mjs beside this script. At the limit it stops the
+  # command and every process started under it (TERM, then KILL after the grace period) and
+  # exits 124; see its --hold-s.
+  _lsl_run_awake="$_LOCAL_STACK_LOCK_DIR/bkit-test-awake.mjs"
+  # A copy without --hold-s would take --hold-s for the command's name.
+  if ! command -v node >/dev/null 2>&1 || [ ! -f "$_lsl_run_awake" ] || ! grep -q -- '--hold-s' "$_lsl_run_awake"; then
+    release_local_stack_lock "$_lsl_run_name"
+    echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: it needs node on PATH and $_lsl_run_awake as the current .bkit/templates/scripts/ci/bkit-test-awake.mjs, with --hold-s" >&2
+    _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
+    _lsl_run_write_status refused
+    exit 73
+  fi
+  # bkit-test-awake.mjs creates this file as it starts the stop at the limit; only then is 124 a
+  # hold-limit stop.
+  _lsl_run_stop_dir="$(mktemp -d "${TMPDIR:-/tmp}/local-stack-lock-run.XXXXXX")" || {
+    release_local_stack_lock "$_lsl_run_name"
+    echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: no temporary folder in ${TMPDIR:-/tmp}" >&2
+    _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
+    _lsl_run_write_status refused
+    exit 73
+  }
+  _lsl_run_stopped="$_lsl_run_stop_dir/stopped"
+  trap 'rm -rf "$_lsl_run_stop_dir"' EXIT
+  # Signals ignored on entry stay ignored for the command; bkit-test-awake.mjs would otherwise
+  # start it with every signal at its default.
+  _lsl_run_ignored="$(/usr/bin/perl -e 'print join(" ", grep { ($SIG{$_} || "") eq "IGNORE" } qw(INT QUIT))')"
+  # Descriptors above 2 the caller left open reach the command too (a caller may hold a pipe
+  # there to learn when the command ends); bkit-test-awake.mjs passes on only those it is told.
+  _lsl_run_fds="$(/usr/bin/perl -e 'print join(",", grep { open(my $f, "+<&=", $_) || open($f, "<&=", $_) || open($f, ">&=", $_) } 3..63)')"
+  trap '_lsl_run_cancel TERM 143' TERM
+  trap '_lsl_run_cancel INT 130' INT
+  trap '_lsl_run_cancel HUP 129' HUP
+  # The command stays in the caller's process group and keeps the caller's stdin, so it reads the
+  # terminal and gets Ctrl-C as a foreground command would. Bash runs a trap only while it waits,
+  # so the command runs in the background and a signal to this run is passed on at once.
+  node "$_lsl_run_awake" --hold-s "$_lsl_run_limit" --grace-s "$_lsl_run_grace" --stopped-file "$_lsl_run_stopped" --pass-fds "$_lsl_run_fds" -- /usr/bin/perl -e '
+    my %ignore = map { $_ => 1 } split " ", shift @ARGV;
+    $SIG{$_} = "IGNORE" for grep { $ignore{$_} } qw(INT QUIT);
+    exec { $ARGV[0] } @ARGV;
+    print STDERR "[machine-lock] cannot run $ARGV[0]: $! (a shell function or builtin cannot be run; wrap it in sh -c)\n";
+    exit($!{ENOENT} ? 127 : 126);
+  ' "$_lsl_run_ignored" "$@" <&0 &
+  _lsl_run_cmd_pid=$!
+  while :; do
+    # Quiet: bash would otherwise print a "Killed" job notice for a stopped command.
+    wait "$_lsl_run_cmd_pid" 2>/dev/null
+    _lsl_run_status=$?
+    # A trapped signal ends wait early with a status above 128 while the command still runs.
+    if [ "$_lsl_run_status" -gt 128 ] && kill -0 "$_lsl_run_cmd_pid" 2>/dev/null; then continue; fi
+    break
+  done
+  # 124 is a hold-limit stop only when bkit-test-awake.mjs says so; otherwise it is the command's own.
+  _lsl_run_held=$((SECONDS - _lsl_run_started))
+  if [ "$_lsl_run_status" -eq 124 ] && [ -e "$_lsl_run_stopped" ]; then
+    _lsl_run_note="$(local_stack_lock_holder "$_lsl_run_name" | grep -F "(pid $$, " | head -n 1)"
+    release_local_stack_lock "$_lsl_run_name"
+    echo "[machine-lock] ❌ ${_lsl_run_note:-$_lsl_run_who} reached the LOCAL_STACK_LOCK_HOLD_S limit of ${_lsl_run_limit}s on the tests lock (held ${_lsl_run_held}s); stopped the command and freed the lock" >&2
+    _LOCAL_STACK_LOCK_HOLDER="${_lsl_run_note:-$_lsl_run_who}"
+    _lsl_run_write_status held-too-long
+    exit 124
+  fi
+  release_local_stack_lock "$_lsl_run_name"
+  [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
+  exit "$_lsl_run_status"
+fi
diff --git a/tests/fixtures/machine-lock/machine-lock-6.3.0.sh b/tests/fixtures/machine-lock/machine-lock-6.3.0.sh
new file mode 100644
index 000000000..125381c9f
--- /dev/null
+++ b/tests/fixtures/machine-lock/machine-lock-6.3.0.sh
@@ -0,0 +1,868 @@
+#!/bin/bash
+# Example. Copy into scripts/ci/ and own it.
+# bkit install does not write this file and does not overwrite a copy.
+#
+# bkit-machine-lock.sh — machine-wide named locks and the checkout's shared stack lock.
+#
+#   . scripts/ci/bkit-machine-lock.sh
+#   take_local_stack_lock "<who>" [name]    # waits, returns 1 on refusal
+#   try_local_stack_lock "<who>" [name]     # returns 1 immediately while busy or runs wait in line
+#   release_local_stack_lock [name]        # optional; caller exit also frees the lock
+#   local_stack_lock_holder [name]
+#   local_stack_lock_file [name]
+#
+# package.json: wrap test gates with
+#   bash scripts/ci/bkit-machine-lock.sh run --lock tests -- <gate command> [args…]
+# run ["<who>"] [--lock <name>] -- <command> exits with the command's status:
+# 2 usage, 73 the lock could not be taken, 75 the wait gave up, 124 the hold limit stopped it.
+# A run that took the tests lock holds it at most LOCAL_STACK_LOCK_HOLD_S seconds (whole number
+# >= 1, default 3600; an invalid value falls back with one note). Its command runs under
+# bkit-test-awake.mjs --hold-s beside this script, so such a run needs node on PATH and that file
+# as the current template, and exits 73 without them. At the limit it sends TERM to the
+# command and every process started under it, KILL to those still running after
+# LOCAL_STACK_LOCK_HOLD_GRACE_S seconds (default 10), frees the lock, prints a [machine-lock]
+# line naming the holder, the time held and the limit, and exits 124. Other locks, a run that
+# reuses its live parent's lock, and CI have no limit. Under the limit the command must be a
+# program on PATH; wrap shell code in sh -c '…'. The processes under the command are found with
+# ps (procps on Linux); without a ps that prints lstart, one note says the limit stops only the
+# command itself. A process whose parent exits within a second of starting it may survive the
+# stop; it does not hold the lock, but it may keep the caller's output pipe open. If
+# bkit-test-awake.mjs itself is killed, the run frees the lock and exits with its status while
+# the command may still be running.
+# With LOCAL_STACK_LOCK_STATUS_FILE set, a 73, 75 or 124 also writes that file (a temp file beside
+# it, then a rename) as three LF-ended lines: lock=<name>, outcome=refused, gave-up or held-too-long,
+# and holder=<each holder's "who — checkout (pid N, since HH:MM:SS)" note, joined by "; "; for
+# held-too-long, the stopped run's own note>. Read the
+# outcome from this file and the exit code, never from the printed lines. run unsets the variable
+# for its command, so a nested wrapper never writes the file.
+# The run name defaults to LOCAL_STACK_LOCK_WHO, npm_lifecycle_event, then run.
+#   bash scripts/ci/bkit-machine-lock.sh slots    # prints "slots=N workers=N" for this run, exit 0
+#   bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] [--json]
+#     prints one "<who> — <checkout>" line per waiting run and held place, in queue order, exit 0
+#   bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
+#     moves that run to the front: exit 0 printing its line, 1 none matches, 3 several match
+#     (printing them); queue and jump default to the tests lock.
+# TERM, INT and HUP that reach a run holding its own tests lock are passed on to the command (INT
+# only when the run does not have the terminal, since Ctrl-C reaches the command directly); the
+# lock stays held until the command ends, and the wrapper then returns the signal's exit status.
+# Any other run defers them until its command ends.
+#
+# Named locks live in ${XDG_CACHE_HOME:-$HOME/.cache}/bkit/machine-lock/ with no
+# repository prefix. The unnamed stack lock keeps its local-stack-lock/ path and
+# LOCAL_STACK_LOCK_OWNER / LOCAL_STACK_LOCK_PID names, so adopted copies still work.
+# Named owners use LOCAL_STACK_LOCK_OWNER_<key> and LOCAL_STACK_LOCK_PID_<key>.
+# Each holder records its checkout, process id and start time.
+#
+# Take locks in this order: tests, other named locks, then the unnamed stack lock.
+# A child reuses only the named or unnamed lock its live parent holds.
+# The tests slots default, for a local run only, to 2 with 8 or more cores, else 1; any other
+# runtime defaults to 1. A run is not local when BKIT_RUNTIME is set to anything but LOCAL; with
+# BKIT_RUNTIME unset, when .bkit/.runtime-cursor exists in the main checkout or CLAUDE_CODE_REMOTE
+# is set to anything but empty, false, FALSE, False, 0, no or NO. BKIT_TEST_SLOTS (whole number
+# >= 1) overrides. Taking tests exports BKIT_TEST_WORKERS=max(1, floor(cores / slots) - 1) for the
+# runner to use.
+# LOCAL_STACK_LOCK_WAIT_S caps the wait; otherwise it is 60s without a TTY, 3600s
+# with a TTY. Named releases save each checkout's held seconds in <name>.last.
+# Waiting notes name every holder, that checkout's last run and the run's place in line.
+# CI=true / CI=1 is a no-op.
+# Waiters are served in the order they started waiting: each keeps a ticket in a <name>.queue/
+# folder beside its lock file, flock-held while it waits. The ticket's first line is
+# "<who> — <checkout>" and its second line slots=N, the slots the waiter asks for. A waiter may take
+# slot k only while no live ticket ahead of it asks for k or more slots, so equal asks keep arrival
+# order and a 1-slot waiter ahead never blocks slot 2; a ticket with no slots= line asks for every
+# slot. A ticket of a dead waiter is skipped and removed. A waiter that gives up leaves its
+# ticket as <ticket>.held for 120s, so the same run asking again keeps its place in line.
+# A <ms>.jump marker in the queue (written by jump) moves the waiter whose line it names to
+# the front, newest marker first; the holder keeps the lock. The waiter's own markers go when it takes the lock.
+# A Perl flock holder exits within a second of its caller; killed callers leave no stale lock.
+# Requires Bash 3.2+ and /usr/bin/perl; a run holding its own tests lock also needs node and
+# bkit-test-awake.mjs beside this script.
+
+_LOCAL_STACK_LOCK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
+_LOCAL_STACK_LOCK_ROOT="$(git -C "$_LOCAL_STACK_LOCK_DIR" rev-parse --show-toplevel 2>/dev/null || echo "$_LOCAL_STACK_LOCK_DIR")"
+LOCAL_STACK_LOCK_PID="${LOCAL_STACK_LOCK_PID:-}"
+_LOCAL_STACK_LOCK_EXIT=73
+_LOCAL_STACK_LOCK_HOLDER=""
+
+# The stack's name: BKIT_LOCAL_STACK, else the main checkout's folder name, the same from every
+# worktree. Characters outside A-Z a-z 0-9 . _ - become _.
+local_stack_lock_name() {
+  _lsl_name="${BKIT_LOCAL_STACK:-}"
+  if [ -z "$_lsl_name" ]; then
+    _lsl_common="$(git -C "$_LOCAL_STACK_LOCK_DIR" rev-parse --path-format=absolute --git-common-dir 2>/dev/null)" || return 1
+    [ -n "$_lsl_common" ] || return 1
+    case "$(basename "$_lsl_common")" in
+      .git) _lsl_name="$(basename "$(dirname "$_lsl_common")")" ;;
+      *) _lsl_name="$(basename "$_lsl_common" .git)" ;;
+    esac
+  fi
+  printf '%s\n' "$_lsl_name" | LC_ALL=C tr -c 'A-Za-z0-9._\n-' '_'
+}
+
+# A named lock has one machine-wide path; the unnamed path remains stack-scoped.
+local_stack_lock_file() {
+  local _lsl_stack
+  if [ -n "${1:-}" ]; then
+    _lsl_stack="$(printf '%s' "$1" | LC_ALL=C tr -c 'A-Za-z0-9._-' '_')"
+    echo "${XDG_CACHE_HOME:-$HOME/.cache}/bkit/machine-lock/${_lsl_stack}.lock"
+  else
+    _lsl_stack="$(local_stack_lock_name)" || return 1
+    echo "${XDG_CACHE_HOME:-$HOME/.cache}/bkit/local-stack-lock/${_lsl_stack}.lock"
+  fi
+}
+
+# "<who> — <checkout> (pid N, since HH:MM:SS)" for the run holding the lock.
+local_stack_lock_holder() {
+  local _lsl_held _lsl_slot
+  _lsl_held="$(local_stack_lock_file "${1:-}")" || return 0
+  if [ -f "${_lsl_held}.holder" ]; then
+    cat "${_lsl_held}.holder"
+  fi
+  if [ "${1:-}" = tests ]; then
+    for _lsl_slot in "${_lsl_held%.lock}".[0-9]*.lock.holder; do
+      [ -f "$_lsl_slot" ] && cat "$_lsl_slot"
+    done
+  fi
+  return 0
+}
+
+_local_stack_lock_cores() {
+  local _lsl_probe
+  _lsl_cores=""
+  for _lsl_probe in getconf nproc sysctl; do
+    case "$_lsl_probe" in
+      getconf) _lsl_cores="$(getconf _NPROCESSORS_ONLN 2>/dev/null)" || continue ;;
+      nproc) _lsl_cores="$(nproc 2>/dev/null)" || continue ;;
+      sysctl) _lsl_cores="$(sysctl -n hw.ncpu 2>/dev/null)" || continue ;;
+    esac
+    case "$_lsl_cores" in *[!0-9]*|""|0) continue ;; esac
+    break
+  done
+  case "$_lsl_cores" in *[!0-9]*|""|0) _lsl_cores=1 ;; esac
+}
+
+# Whether this run is local, read in the order bkit's runtime detection reads it: a set
+# BKIT_RUNTIME decides alone; else the Cursor marker in the main checkout means not local; else
+# CLAUDE_CODE_REMOTE set to anything but an empty or false value means not local.
+_local_stack_lock_local() {
+  local _lsl_common
+  if [ -n "${BKIT_RUNTIME:-}" ]; then
+    if [ "$BKIT_RUNTIME" = LOCAL ]; then return 0; fi
+    return 1
+  fi
+  _lsl_common="$(git -C "$PWD" rev-parse --path-format=absolute --git-common-dir 2>/dev/null)" || _lsl_common=""
+  if [ -n "$_lsl_common" ] && [ -e "$(dirname "$_lsl_common")/.bkit/.runtime-cursor" ]; then
+    return 1
+  fi
+  case "${CLAUDE_CODE_REMOTE:-}" in
+    ""|false|FALSE|False|0|no|NO) return 0 ;;
+  esac
+  return 1
+}
+
+_local_stack_lock_slots() {
+  local _lsl_default=1
+  if [ "${BKIT_TEST_SLOTS+x}" = x ]; then
+    _lsl_slots="$BKIT_TEST_SLOTS"
+    case "$_lsl_slots" in
+      *[!0-9]*|"") _lsl_slots=0 ;;
+      *) _lsl_slots=$((10#$_lsl_slots)) ;;
+    esac
+    if [ "$_lsl_slots" -ge 1 ]; then return 0; fi
+  fi
+  if [ "$_lsl_cores" -ge 8 ] && _local_stack_lock_local; then _lsl_default=2; fi
+  if [ "${BKIT_TEST_SLOTS+x}" = x ] && [ "${_LOCAL_STACK_LOCK_SLOTS_NOTED:-}" != 1 ]; then
+    echo "[machine-lock] invalid BKIT_TEST_SLOTS; using $_lsl_default slot(s)" >&2
+    _LOCAL_STACK_LOCK_SLOTS_NOTED=1
+  fi
+  _lsl_slots="$_lsl_default"
+}
+
+_local_stack_lock_workers() {
+  BKIT_TEST_WORKERS=$((_lsl_cores / _lsl_slots - 1))
+  [ "$BKIT_TEST_WORKERS" -ge 1 ] || BKIT_TEST_WORKERS=1
+  export BKIT_TEST_WORKERS
+}
+
+_local_stack_lock_vars() {
+  local _lsl_key
+  _lsl_key="$(printf '%s' "${1:-}" | LC_ALL=C tr -c 'A-Za-z0-9._-' '_')"
+  _lsl_key="${_lsl_key//_/__}"
+  _lsl_key="${_lsl_key//-/_h}"
+  _lsl_key="${_lsl_key//./_d}"
+  _lsl_pid_var="LOCAL_STACK_LOCK_PID"
+  _lsl_owner_var="LOCAL_STACK_LOCK_OWNER"
+  _lsl_name_var="LOCAL_STACK_LOCK_NAME"
+  if [ -n "${1:-}" ]; then
+    _lsl_pid_var="${_lsl_pid_var}_${_lsl_key}"
+    _lsl_owner_var="${_lsl_owner_var}_${_lsl_key}"
+    _lsl_name_var="${_lsl_name_var}_${_lsl_key}"
+  fi
+}
+
+# The perl helper every lock take starts in the background, and the queue and jump subcommands
+# run on their own. It execs, so a background helper is the perl process itself and its parent is
+# the caller it watches.
+_local_stack_lock_helper() {
+  exec /usr/bin/perl -e '
+    use strict;
+    use Fcntl qw(:flock);
+    use File::Glob qw(bsd_glob);
+    use POSIX qw(strftime);
+    use Time::HiRes qw(clock_gettime CLOCK_MONOTONIC);
+    use JSON::PP qw(encode_json);
+    use Encode qw(decode_utf8);
+    my ($file, $owner, $who, $checkout, $fifo, $wait_s, $mode, $label, $slots, $name) = @ARGV;
+    # The caller is the parent of this process. When it exits, this process goes to init (or a
+    # subreaper) at once, while `kill 0` would still find it until whoever started it reaps it.
+    my $parent = getppid();
+    my $caller_alive = sub { getppid() == $parent };
+    my $stem = $file; $stem =~ s/\.lock$//;
+    my $history = "$stem.last";
+    my $holder = sub {
+      my @files = ("$file.holder");
+      push @files, grep { /^\Q$stem\E\.\d+\.lock\.holder$/ } bsd_glob("$stem.*.lock.holder") if $name eq "tests";
+      my @holders;
+      for my $held (@files) {
+        open(my $h, "<", $held) or next;
+        my $line = <$h>; close $h;
+        next unless defined $line;
+        chomp $line;
+        if (length $name) {
+          my ($held_checkout) = $line =~ / — (.*) \(pid /;
+          my $duration;
+          if (defined $held_checkout && open(my $last, "<", $history)) {
+            while (my $row = <$last>) {
+              chomp $row;
+              my ($path, $seconds) = split /\t/, $row, 2;
+              $duration = $seconds if $path eq $held_checkout && defined $seconds && $seconds =~ /^\d+$/;
+            }
+            close $last;
+          }
+          $line .= defined $duration ? ", last run took " . int($duration / 60) . "m" . ($duration % 60) . "s" : ", no earlier run";
+        }
+        push @holders, $line;
+      }
+      return @holders ? join("; ", @holders) : "another run";
+    };
+    my $queue = "$stem.queue";
+    my ($ticket, $ticket_fh);
+    END { unlink $ticket if defined $ticket }
+    $SIG{TERM} = sub { exit 0 };
+    for my $sig (qw(INT HUP)) { $SIG{$sig} = sub { exit 0 } unless defined $SIG{$sig} && $SIG{$sig} eq "IGNORE" }
+    my $ordinal = sub {
+      my $n = shift;
+      my $suffix = ($n % 100 >= 11 && $n % 100 <= 13) ? "th" : (qw(th st nd rd th th th th th th))[$n % 10];
+      return "$n$suffix";
+    };
+    # Live tickets and held places sorted by arrival, except that an entry whose line a <ms>.jump
+    # marker names goes first (newest marker first); dead tickets (flock can be taken), held places
+    # older than 120s and markers naming no live ticket or held place are removed; every other name
+    # is left alone. Each entry is [seconds, microseconds, pid, ours, line, slots asked, held].
+    # Keeps the sorted entries in @order and returns (our place, live tickets, the most slots a
+    # live ticket ahead of ours asks for, 0 with none ahead). A ticket with no slots= line asks for
+    # every slot.
+    my $every = 1e9;
+    my @order;
+    my $first_line = sub {
+      my $path = shift;
+      open(my $fh, "<", $path) or return undef;
+      my $first = <$fh>; close $fh;
+      return undef unless defined $first;
+      chomp $first;
+      return $first;
+    };
+    my $started = sub {
+      my $pid = shift;
+      return undef unless $pid =~ /^[1-9]\d*$/;
+      local $ENV{LC_ALL} = "C";
+      my $child = open(my $ps, "-|");
+      return undef unless defined $child;
+      if ($child == 0) {
+        open(STDERR, ">", "/dev/null") or exit 1;
+        exec("ps", "-p", $pid, "-o", "lstart=");
+        exit 1;
+      }
+      my $value = <$ps>;
+      my $ok = close $ps;
+      return undef unless $ok && defined $value;
+      $value =~ s/^\s+|\s+$//g;
+      return length($value) ? $value : undef;
+    };
+    my $scan = sub {
+      my (@live, @markers, %known);
+      @order = ();
+      opendir(my $dir, $queue) or return (0, 0, 0);
+      for my $entry (readdir $dir) {
+        if ($entry =~ /^(\d+)\.(\d{6})-(\d+)$/) {
+          my ($s, $us, $pid) = ($1, $2, $3);
+          if (defined $ticket && $entry eq (split m{/}, $ticket)[-1]) { push @live, [$s, $us, $pid, 1, $first_line->("$queue/$entry"), $slots, 0]; next }
+          if (open(my $t, "<", "$queue/$entry")) {
+            if (flock($t, LOCK_EX | LOCK_NB)) { unlink "$queue/$entry" } else {
+              my $first = <$t>;
+              my $second = <$t>;
+              if (defined $first) { chomp $first }
+              my $asks = defined $second && $second =~ /^slots=([1-9]\d*)$/ ? $1 : $every;
+              push @live, [$s, $us, $pid, 0, $first, $asks, 0];
+            }
+            close $t;
+          }
+        } elsif ($entry =~ /^(\d+)\.(\d{6})-(\d+)\.held$/) {
+          my ($s, $us, $pid) = ($1, $2, $3);
+          my $mtime = (stat "$queue/$entry")[9];
+          if (defined $mtime && time - $mtime > 120) { unlink "$queue/$entry" }
+          else {
+            my $first = $first_line->("$queue/$entry");
+            if (defined $first) { $known{$first} = 1; push @live, [$s, $us, $pid, 0, $first, 0, 1] }
+          }
+        } elsif ($entry =~ /^(\d+)\.jump$/) {
+          push @markers, [$1, $entry, $first_line->("$queue/$entry")];
+        }
+      }
+      closedir $dir;
+      $known{$_->[4]} = 1 for grep { defined $_->[4] } @live;
+      my %front;
+      for my $m (@markers) {
+        if (!defined $m->[2] || !$known{$m->[2]}) { unlink "$queue/$m->[1]"; next }
+        $front{$m->[2]} = $m->[0] if !defined $front{$m->[2]} || $m->[0] > $front{$m->[2]};
+      }
+      my $rank = sub { my $f = defined $_[0][4] ? $front{$_[0][4]} : undef; return $f };
+      @live = sort {
+        my ($fa, $fb) = ($rank->($a), $rank->($b));
+        (defined $fa ? 0 : 1) <=> (defined $fb ? 0 : 1)
+          || (defined $fa ? $fb <=> $fa : 0)
+          || $a->[0] <=> $b->[0] || $a->[1] <=> $b->[1] || $a->[2] <=> $b->[2]
+      } @live;
+      @order = @live;
+      my ($place, $count, $ahead) = (0, 0, 0);
+      for my $e (@live) {
+        next if $e->[6];
+        $count++;
+        if ($e->[3]) { $place = $count }
+        elsif (!$place && $e->[5] > $ahead) { $ahead = $e->[5] }
+      }
+      return ($place, $count, $ahead);
+    };
+    # queue prints the line of each live ticket and held place in queue order. jump writes a
+    # <ms>.jump marker naming the one line of run $who (and checkout $checkout, when given): exit 0
+    # printing that line, 1 when none matches, 3 when several do (printing them).
+    if ($mode eq "queue" || $mode eq "queue-json" || $mode eq "jump") {
+      $scan->();
+      if ($mode eq "queue-json") {
+        my @entries;
+        for my $entry (@order) {
+          next unless defined $entry->[4];
+          my ($run, $root) = split / — /, $entry->[4], 2;
+          next unless defined $root;
+          my $birth = $entry->[6] ? undef : $started->($entry->[2]);
+          my $identity = defined $birth ? {
+            pid => 0 + $entry->[2], started => $birth,
+            ticket => sprintf("%d.%06d-%d", @$entry[0, 1, 2]),
+          } : undef;
+          push @entries, { who => decode_utf8($run), checkout => decode_utf8($root),
+            state => $entry->[6] ? "held" : defined $identity ? "waiting" : "unknown",
+            identity => $identity };
+        }
+        my @holders;
+        my @files = ("$file.holder");
+        push @files, grep { /^\Q$stem\E\.\d+\.lock\.holder$/ } bsd_glob("$stem.*.lock.holder") if $name eq "tests";
+        for my $held (@files) {
+          my $lock_file = $held; $lock_file =~ s/\.holder$//;
+          open(my $active, "<", $lock_file) or next;
+          if (flock($active, LOCK_EX | LOCK_NB)) { close $active; next }
+          my $line = $first_line->($held);
+          next unless defined $line;
+          my ($run, $root, $pid) = $line =~ /^(.*?) — (.*) \(pid (\d+), since [^)]*\)$/;
+          next unless defined $pid;
+          my $holder = { who => decode_utf8($run), checkout => decode_utf8($root),
+            state => "unknown", identity => undef };
+          push @holders, $holder;
+          my $birth = $started->($pid);
+          next unless defined $birth;
+          open(my $note, "<", "$held.identity") or next;
+          my $recorded_note = <$note>;
+          my $recorded = <$note>; close $note;
+          next unless defined $recorded_note && $recorded_note eq "$line\n";
+          next unless defined $recorded && $recorded eq "started=$birth\n";
+          $holder->{state} = "running";
+          $holder->{identity} = { pid => 0 + $pid, started => $birth };
+        }
+        print encode_json({ entries => \@entries, holders => \@holders }), "\n";
+        exit 0;
+      }
+      my (@lines, %seen);
+      for my $e (@order) { push @lines, $e->[4] if defined $e->[4] && !$seen{$e->[4]}++ }
+      if ($mode eq "queue") { print "$_\n" for @lines; exit 0 }
+      my @matches = grep { index($_, "$who — ") == 0 && ($checkout eq "" || $_ eq "$who — $checkout") } @lines;
+      exit 1 unless @matches;
+      if (@matches > 1) { print "$_\n" for @matches; exit 3 }
+      my $temp = "$queue/.jump.$$.tmp";
+      my $marker = "$queue/" . int(Time::HiRes::time() * 1000) . ".jump";
+      my $m;
+      unless (open($m, ">", $temp) && print($m "$matches[0]\n") && close($m) && rename($temp, $marker)) {
+        my $why = $!;
+        unlink $temp;
+        print STDERR "[machine-lock] ❌ cannot write a jump marker in $queue: $why\n";
+        exit 73;
+      }
+      print "$matches[0]\n";
+      exit 0;
+    }
+    open(my $out, ">", $fifo) or exit 1;
+    $out->autoflush(1);
+    if ($mode ne "try") {
+      unless (mkdir($queue) || -d $queue) { print $out "error cannot create $queue: $!\n"; exit 1 }
+      my $line = "$who — $checkout";
+      # A held place of this run, left by an earlier give-up under 120s ago, keeps its time.
+      my ($time, $held_name);
+      if (opendir(my $dir, $queue)) {
+        for my $entry (sort readdir $dir) {
+          next unless $entry =~ /^(\d+\.\d{6})-\d+\.held$/;
+          my $mtime = (stat "$queue/$entry")[9];
+          next unless defined $mtime && time - $mtime <= 120;
+          open(my $h, "<", "$queue/$entry") or next;
+          my $first = <$h>; close $h;
+          next unless defined $first;
+          chomp $first;
+          next unless $first eq $line;
+          ($time, $held_name) = ($1, $entry);
+          last;
+        }
+        closedir $dir;
+      }
+      $time = sprintf("%.6f", clock_gettime(CLOCK_MONOTONIC)) unless defined $time;
+      my $temp = "$queue/.$$.tmp";
+      open($ticket_fh, ">", $temp) or do { print $out "error cannot write a ticket in $queue: $!\n"; exit 1 };
+      flock($ticket_fh, LOCK_EX);
+      $ticket_fh->autoflush(1);
+      # The second line is the slots this run asks for; readers of the first line ignore it.
+      print $ticket_fh "$line\nslots=$slots\n";
+      my $name_of_ticket = "$time-$$";
+      unless (rename($temp, "$queue/$name_of_ticket")) {
+        my $why = $!;
+        unlink $temp;
+        print $out "error cannot write a ticket in $queue: $why\n";
+        exit 1;
+      }
+      $ticket = "$queue/$name_of_ticket";
+      unlink "$queue/$held_name" if defined $held_name;
+    }
+    my ($lock, $held_file);
+    my $start = time;
+    my $next_note = 0;
+    while (1) {
+      my ($place, $waiting, $ahead) = $scan->();
+      if ($mode eq "try") {
+        if ($waiting) { print $out "busy " . $holder->() . "; $waiting waiting in line\n"; exit 0 }
+      }
+      # A waiter may take slot k only while no live ticket ahead of it asks for k or more slots,
+      # so a 1-slot waiter ahead never blocks slot 2 and equal asks keep arrival order.
+      my $first_slot = $mode eq "try" ? 1 : $ahead + 1;
+      for my $slot ($first_slot .. $slots) {
+        my $candidate = $slot == 1 ? $file : "$stem.$slot.lock";
+        open(my $next, ">>", $candidate) or do { print $out "error cannot open $candidate: $!\n"; exit 1 };
+        if (flock($next, LOCK_EX | LOCK_NB)) { $lock = $next; $held_file = $candidate; last }
+        close $next;
+      }
+      last if defined $lock;
+      exit 0 unless $caller_alive->();
+      if ($mode eq "try") { print $out "busy " . $holder->() . "\n"; exit 0 }
+      if (time - $start >= $wait_s) {
+        # Keep the place for 120s: the same run asking again takes it back.
+        my $kept = "$ticket.held";
+        utime(time, time, $ticket);
+        if (rename($ticket, $kept)) { $ticket = undef }
+        print $out "timeout " . $holder->() . "\n";
+        exit 0;
+      }
+      if (time >= $next_note) {
+        my $m = int((time - $start) / 60);
+        my $so_far = $m ? " (still, $m min so far)" : "";
+        my $in_line = $place ? ", " . $ordinal->($place) . " in line" : "";
+        print STDERR "[machine-lock] ⏳ $who is waiting for $label$so_far (up to ${wait_s}s)$in_line: in use by " . $holder->() . "\n";
+        $next_note = time + 60;
+      }
+      select(undef, undef, undef, 0.1);
+    }
+    if (defined $ticket) { unlink $ticket; $ticket = undef }
+    if ($mode ne "try" && opendir(my $mdir, $queue)) {
+      my $mine = "$who — $checkout";
+      for my $entry (readdir $mdir) {
+        next unless $entry =~ /^\d+\.jump$/;
+        my $first = $first_line->("$queue/$entry");
+        unlink "$queue/$entry" if defined $first && $first eq $mine;
+      }
+      closedir $mdir;
+    }
+    my $stopping = 0;
+    $SIG{TERM} = $SIG{INT} = $SIG{HUP} = sub { $stopping = 1 };
+    my $held_since = time;
+    my $birth = $started->($owner);
+    my $note_text = "$who — $checkout (pid $owner, since " . strftime("%H:%M:%S", localtime) . ")\n";
+    my $identity_file = "$held_file.holder.identity";
+    my $identity_tmp = "$identity_file.$$";
+    unlink $identity_file;
+    if (defined $birth && open(my $identity, ">", $identity_tmp)) {
+      print $identity $note_text, "started=$birth\n";
+      if (!close($identity) || !rename($identity_tmp, $identity_file)) { unlink $identity_tmp }
+    }
+    my $holder_tmp = "$held_file.holder.$$";
+    if (open(my $h, ">", $holder_tmp)) {
+      print $h $note_text;
+      if (!close($h) || !rename($holder_tmp, "$held_file.holder")) { unlink $holder_tmp }
+    }
+    print $out "ok\n";
+    close $out;
+    select(undef, undef, undef, 0.1) while !$stopping && $caller_alive->();
+    if (length $name) {
+      # Serialize history updates across slots; the portable shell replaces just this checkout row.
+      my $history_lock;
+      if (open($history_lock, ">>", "$history.lock") && flock($history_lock, LOCK_EX)) {
+        my $pattern = $checkout; $pattern =~ s/([.\[\]\\*^\$])/\\$1/g;
+        $pattern = "^$pattern\t";
+        my $status = system("bash", "-c", q{
+          history="$1"; pattern="$2"; checkout="$3"; held="$4"
+          tmp=$(mktemp "$history.XXXXXX") || exit 1
+          if [ -f "$history" ]; then
+            grep -v "$pattern" "$history" >"$tmp"
+            code=$?
+            if [ "$code" -gt 1 ]; then rm -f "$tmp"; exit 1; fi
+          fi
+          printf "%s\t%s\n" "$checkout" "$held" >>"$tmp" && mv "$tmp" "$history"
+        }, "machine-lock-history", $history, $pattern, $checkout, time - $held_since);
+        print STDERR "[machine-lock] could not record $name held time in $history\n" if $status;
+        close $history_lock;
+      } else { print STDERR "[machine-lock] could not lock $history for held-time history: $!\n" }
+    }
+    unlink "$held_file.holder";
+    unlink $identity_file;
+  ' "$@"
+}
+
+_local_stack_lock() {
+  local _lsl_mode="$1" _lsl_who="$2" _lsl_name="${3:-}"
+  local _lsl_pid_var _lsl_owner_var _lsl_name_var _lsl_owner _lsl_existing
+  local _lsl_file _lsl_label _lsl_fifo _lsl_pid _lsl_reply _lsl_checkout
+  local _lsl_slots=1 _lsl_cores=1 _lsl_wait _lsl_var _lsl_held_name _lsl_held_name_var
+  _LOCAL_STACK_LOCK_EXIT=73
+  _LOCAL_STACK_LOCK_HOLDER=""
+  _local_stack_lock_vars "$_lsl_name"
+  _lsl_owner="${!_lsl_owner_var:-}"
+  _lsl_existing="${!_lsl_pid_var:-}"
+  if [ "${CI:-}" = "true" ] || [ "${CI:-}" = "1" ]; then return 0; fi
+  if [ "$_lsl_name" = tests ]; then
+    _local_stack_lock_cores
+    _local_stack_lock_slots
+    _local_stack_lock_workers
+  fi
+  if [ -n "$_lsl_owner" ] && kill -0 "$_lsl_owner" 2>/dev/null; then return 0; fi
+  if [ -n "$_lsl_existing" ] && kill -0 "$_lsl_existing" 2>/dev/null; then return 0; fi
+  if [ -n "$_lsl_name" ]; then
+    for _lsl_var in ${!LOCAL_STACK_LOCK_OWNER*}; do
+      _lsl_owner="${!_lsl_var:-}"
+      [ -n "$_lsl_owner" ] && kill -0 "$_lsl_owner" 2>/dev/null || continue
+      if [ "$_lsl_var" = LOCAL_STACK_LOCK_OWNER ] || [ "$_lsl_name" = tests ]; then
+        _lsl_held_name_var="${_lsl_var/OWNER/NAME}"
+        _lsl_held_name="${!_lsl_held_name_var:-the unnamed stack lock}"
+        echo "[machine-lock] ❌ cannot take $_lsl_name while holding $_lsl_held_name: lock order is tests, other named locks, then the unnamed stack lock" >&2
+        return 1
+      fi
+    done
+  fi
+  if [ "${LOCAL_STACK_LOCK_WAIT_S+x}" = x ]; then
+    _lsl_wait="$LOCAL_STACK_LOCK_WAIT_S"
+  elif [ -t 0 ]; then
+    _lsl_wait=3600
+  else
+    _lsl_wait=60
+  fi
+
+  if ! _lsl_file="$(local_stack_lock_file "$_lsl_name")"; then
+    echo "[machine-lock] ❌ cannot name the local stack: run inside a git checkout, or set BKIT_LOCAL_STACK" >&2
+    return 1
+  fi
+  _lsl_label="the local stack $(basename "$_lsl_file" .lock)"
+  _lsl_checkout="$_LOCAL_STACK_LOCK_ROOT"
+  if [ -n "$_lsl_name" ]; then
+    _lsl_label="$_lsl_name"
+    _lsl_checkout="$(git -C "$PWD" rev-parse --show-toplevel 2>/dev/null || printf '%s' "$PWD")"
+  fi
+  if [ ! -x /usr/bin/perl ]; then
+    echo "[machine-lock] ❌ could not take the lock for $_lsl_label: /usr/bin/perl not found" >&2
+    return 1
+  fi
+  if ! mkdir -p "$(dirname "$_lsl_file")"; then
+    echo "[machine-lock] ❌ could not take the lock for $_lsl_label: cannot create $(dirname "$_lsl_file")" >&2
+    return 1
+  fi
+  _lsl_fifo="$(mktemp -u "${TMPDIR:-/tmp}/local-stack-lock.XXXXXX")"
+  mkfifo "$_lsl_fifo" || return 1
+
+  # The holder answers on the fifo once: ok, busy <holder>, timeout <holder> or error <why>.
+  _local_stack_lock_helper \
+    "$_lsl_file" "$$" "$_lsl_who" "$_lsl_checkout" "$_lsl_fifo" "$_lsl_wait" "$_lsl_mode" "$_lsl_label" "$_lsl_slots" "$_lsl_name" </dev/null >/dev/null &
+  _lsl_pid=$!
+  # The fifo is opened read-write, so the read never blocks on a holder that died before it
+  # answered (a failed fork under load, a killed perl): the loop stops once it is gone.
+  _lsl_reply="$(
+    exec 3<>"$_lsl_fifo"
+    _lsl_partial=""
+    while :; do
+      if IFS= read -r -t 1 _lsl_line <&3; then
+        printf '%s' "$_lsl_partial$_lsl_line"
+        break
+      fi
+      _lsl_partial="$_lsl_partial$_lsl_line"
+      if ! kill -0 "$_lsl_pid" 2>/dev/null; then
+        # The holder may have answered and exited between the read timing out and this check.
+        if IFS= read -r -t 1 _lsl_line <&3; then printf '%s' "$_lsl_partial$_lsl_line"; fi
+        break
+      fi
+    done
+  )" || true
+  rm -f "$_lsl_fifo"
+
+  case "$_lsl_reply" in
+    ok)
+      printf -v "$_lsl_pid_var" '%s' "$_lsl_pid"
+      printf -v "$_lsl_owner_var" '%s' "$$"
+      export "$_lsl_owner_var"
+      printf -v "$_lsl_name_var" '%s' "${_lsl_name:-the unnamed stack lock}"
+      export "$_lsl_name_var"
+      return 0
+      ;;
+    busy\ *)
+      _LOCAL_STACK_LOCK_EXIT=75
+      _LOCAL_STACK_LOCK_HOLDER="${_lsl_reply#busy }"
+      echo "[machine-lock] $_lsl_label is in use by ${_lsl_reply#busy }" >&2
+      ;;
+    timeout\ *)
+      _LOCAL_STACK_LOCK_EXIT=75
+      _LOCAL_STACK_LOCK_HOLDER="${_lsl_reply#timeout }"
+      echo "[machine-lock] ❌ $_lsl_who gave up after ${_lsl_wait}s waiting for $_lsl_label, in use by ${_lsl_reply#timeout }" >&2
+      echo "[machine-lock]    Let that run finish, or stop it. LOCAL_STACK_LOCK_WAIT_S sets how long to wait." >&2
+      ;;
+    "")
+      echo "[machine-lock] ❌ could not take the lock for $_lsl_label: the perl process holding it stopped before it answered" >&2
+      ;;
+    *)
+      echo "[machine-lock] ❌ could not take the lock for $_lsl_label: ${_lsl_reply#error }" >&2
+      ;;
+  esac
+  kill "$_lsl_pid" 2>/dev/null || true
+  wait "$_lsl_pid" 2>/dev/null || true
+  return 1
+}
+
+take_local_stack_lock() { _local_stack_lock wait "$1" "${2:-}"; }
+try_local_stack_lock() { _local_stack_lock try "$1" "${2:-}"; }
+
+release_local_stack_lock() {
+  local _lsl_pid_var _lsl_owner_var _lsl_name_var _lsl_release_pid
+  _local_stack_lock_vars "${1:-}"
+  _lsl_release_pid="${!_lsl_pid_var:-}"
+  [ -n "$_lsl_release_pid" ] || return 0
+  kill "$_lsl_release_pid" 2>/dev/null || true
+  wait "$_lsl_release_pid" 2>/dev/null || true
+  printf -v "$_lsl_pid_var" '%s' ""
+  unset "$_lsl_owner_var"
+  unset "$_lsl_name_var"
+  return 0
+}
+
+if [ "${BASH_SOURCE[0]}" = "$0" ]; then
+  _lsl_run_usage() {
+    echo 'usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh slots' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] [--json]' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]' >&2
+    exit 2
+  }
+  case "${1:-}" in
+    run) ;;
+    queue|jump)
+      _lsl_sub="$1"
+      _lsl_sub_name=tests
+      shift
+      if [ "${1:-}" = --lock ]; then
+        [ -n "${2:-}" ] || _lsl_run_usage
+        _lsl_sub_name="$2"
+        shift 2
+      fi
+      if [ "$_lsl_sub" = queue ]; then
+        if [ "${1:-}" = --json ]; then _lsl_sub=queue-json; shift; fi
+        [ "$#" -eq 0 ] || _lsl_run_usage
+      else
+        [ -n "${1:-}" ] && [ "$#" -le 2 ] || _lsl_run_usage
+      fi
+      if [ ! -x /usr/bin/perl ]; then
+        echo "[machine-lock] ❌ cannot read the $_lsl_sub_name queue: /usr/bin/perl not found" >&2
+        exit 73
+      fi
+      _lsl_sub_file="$(local_stack_lock_file "$_lsl_sub_name")" || exit 73
+      _local_stack_lock_helper \
+        "$_lsl_sub_file" "" "${1:-}" "${2:-}" "" 0 "$_lsl_sub" "$_lsl_sub_name" 1 "$_lsl_sub_name" </dev/null
+      ;;
+    slots)
+      [ "$#" -eq 1 ] || _lsl_run_usage
+      _local_stack_lock_cores
+      _local_stack_lock_slots
+      _local_stack_lock_workers
+      printf 'slots=%s workers=%s\n' "$_lsl_slots" "$BKIT_TEST_WORKERS"
+      exit 0
+      ;;
+    *) _lsl_run_usage ;;
+  esac
+  shift
+  _lsl_run_who="${LOCAL_STACK_LOCK_WHO:-${npm_lifecycle_event:-run}}"
+  _lsl_run_name=""
+  _lsl_run_status_file="${LOCAL_STACK_LOCK_STATUS_FILE:-}"
+  # The file belongs to this wrapper only: a nested wrapper for another lock never writes it.
+  unset LOCAL_STACK_LOCK_STATUS_FILE
+  case "${1:-}" in
+    --lock|--) ;;
+    "") _lsl_run_usage ;;
+    *) _lsl_run_who="$1"; shift ;;
+  esac
+  if [ "${1:-}" = --lock ]; then
+    [ -n "${2:-}" ] && [ "$2" != -- ] || _lsl_run_usage
+    _lsl_run_name="$2"
+    shift 2
+  fi
+  [ "${1:-}" = -- ] || _lsl_run_usage
+  shift
+  [ "$#" -gt 0 ] || _lsl_run_usage
+  # Three LF-ended lines, written beside the file and renamed into place, so a reader never
+  # sees half a file.
+  _lsl_run_write_status() {
+    local _lsl_holds="$_LOCAL_STACK_LOCK_HOLDER" _lsl_tmp
+    [ -n "$_lsl_run_status_file" ] || return 0
+    [ -n "$_lsl_holds" ] || _lsl_holds="$(local_stack_lock_holder "$_lsl_run_name" 2>/dev/null)"
+    _lsl_holds="${_lsl_holds//$'\n'/; }"
+    _lsl_tmp="$_lsl_run_status_file.$$.tmp"
+    if { printf 'lock=%s\noutcome=%s\nholder=%s\n' "$_lsl_run_name" "$1" "$_lsl_holds" >"$_lsl_tmp"; } 2>/dev/null &&
+      mv -f "$_lsl_tmp" "$_lsl_run_status_file" 2>/dev/null; then
+      return 0
+    fi
+    rm -f "$_lsl_tmp"
+    echo "[machine-lock] could not write the status file $_lsl_run_status_file" >&2
+  }
+  if ! take_local_stack_lock "$_lsl_run_who" "$_lsl_run_name"; then
+    case "$_LOCAL_STACK_LOCK_EXIT" in
+      75) _lsl_run_write_status gave-up ;;
+      73) _lsl_run_write_status refused ;;
+    esac
+    exit "$_LOCAL_STACK_LOCK_EXIT"
+  fi
+  _lsl_run_started=$SECONDS
+  _lsl_run_signal_status=0
+  _lsl_run_cmd_pid=""
+  _lsl_run_stopped=""
+  # With a background command (a run holding its own tests lock), TERM, INT and HUP are passed on to it;
+  # INT is not when this run has the terminal, since Ctrl-C reaches the command directly. A
+  # signal once the hold-limit stop has started is not passed on: the stop is under way.
+  _lsl_run_cancel() {
+    _lsl_run_signal_status="$2"
+    if [ -z "$_lsl_run_cmd_pid" ]; then
+      echo "[machine-lock] cancellation requested; waiting for $_lsl_run_who to finish before releasing its lock" >&2
+      return 0
+    fi
+    [ -z "$_lsl_run_stopped" ] || [ ! -e "$_lsl_run_stopped" ] || return 0
+    if [ "$1" = INT ] && /usr/bin/perl -e 'use POSIX (); open(my $t, "<", "/dev/tty") or exit 1; exit(POSIX::tcgetpgrp(fileno $t) == getpgrp() ? 0 : 1)' 2>/dev/null; then
+      return 0
+    fi
+    kill -"$1" "$_lsl_run_cmd_pid" 2>/dev/null || true
+    echo "[machine-lock] passed $1 on to $_lsl_run_who; waiting for it to finish before releasing its lock" >&2
+  }
+  _local_stack_lock_vars "$_lsl_run_name"
+  if [ "$_lsl_run_name" != tests ] || [ "${!_lsl_owner_var:-}" != "$$" ]; then
+    # Another lock, or no lock taken here (CI, or a live parent's lock reused): no hold limit.
+    # Bash runs these traps after its foreground command ends.
+    trap '_lsl_run_cancel TERM 143' TERM
+    trap '_lsl_run_cancel INT 130' INT
+    trap '_lsl_run_cancel HUP 129' HUP
+    "$@"
+    _lsl_run_status=$?
+    release_local_stack_lock "$_lsl_run_name"
+    [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
+    exit "$_lsl_run_status"
+  fi
+  # A whole number >= min, else the default with one note.
+  _lsl_run_seconds() {
+    _lsl_run_value="$3"
+    case "${!1:-}" in
+      "") return 0 ;;
+      *[!0-9]*) ;;
+      *) if [ "$((10#${!1}))" -ge "$2" ]; then _lsl_run_value="$((10#${!1}))"; return 0; fi ;;
+    esac
+    echo "[machine-lock] invalid $1 \"${!1}\"; using $3" >&2
+  }
+  _lsl_run_seconds LOCAL_STACK_LOCK_HOLD_S 1 3600
+  _lsl_run_limit="$_lsl_run_value"
+  _lsl_run_seconds LOCAL_STACK_LOCK_HOLD_GRACE_S 0 10
+  _lsl_run_grace="$_lsl_run_value"
+  # The command runs under bkit-test-awake.mjs beside this script. At the limit it stops the
+  # command and every process started under it (TERM, then KILL after the grace period) and
+  # exits 124; see its --hold-s.
+  _lsl_run_awake="$_LOCAL_STACK_LOCK_DIR/bkit-test-awake.mjs"
+  # A copy without --hold-s would take --hold-s for the command's name.
+  if ! command -v node >/dev/null 2>&1 || [ ! -f "$_lsl_run_awake" ] || ! grep -q -- '--hold-s' "$_lsl_run_awake"; then
+    release_local_stack_lock "$_lsl_run_name"
+    echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: it needs node on PATH and $_lsl_run_awake as the current .bkit/templates/scripts/ci/bkit-test-awake.mjs, with --hold-s" >&2
+    _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
+    _lsl_run_write_status refused
+    exit 73
+  fi
+  # bkit-test-awake.mjs creates this file as it starts the stop at the limit; only then is 124 a
+  # hold-limit stop.
+  _lsl_run_stop_dir="$(mktemp -d "${TMPDIR:-/tmp}/local-stack-lock-run.XXXXXX")" || {
+    release_local_stack_lock "$_lsl_run_name"
+    echo "[machine-lock] ❌ cannot run $_lsl_run_who under the tests-lock hold limit: no temporary folder in ${TMPDIR:-/tmp}" >&2
+    _LOCAL_STACK_LOCK_HOLDER="$_lsl_run_who"
+    _lsl_run_write_status refused
+    exit 73
+  }
+  _lsl_run_stopped="$_lsl_run_stop_dir/stopped"
+  trap 'rm -rf "$_lsl_run_stop_dir"' EXIT
+  # Signals ignored on entry stay ignored for the command; bkit-test-awake.mjs would otherwise
+  # start it with every signal at its default.
+  _lsl_run_ignored="$(/usr/bin/perl -e 'print join(" ", grep { ($SIG{$_} || "") eq "IGNORE" } qw(INT QUIT))')"
+  # Descriptors above 2 the caller left open reach the command too (a caller may hold a pipe
+  # there to learn when the command ends); bkit-test-awake.mjs passes on only those it is told.
+  _lsl_run_fds="$(/usr/bin/perl -e 'print join(",", grep { open(my $f, "+<&=", $_) || open($f, "<&=", $_) || open($f, ">&=", $_) } 3..63)')"
+  trap '_lsl_run_cancel TERM 143' TERM
+  trap '_lsl_run_cancel INT 130' INT
+  trap '_lsl_run_cancel HUP 129' HUP
+  # The command stays in the caller's process group and keeps the caller's stdin, so it reads the
+  # terminal and gets Ctrl-C as a foreground command would. Bash runs a trap only while it waits,
+  # so the command runs in the background and a signal to this run is passed on at once.
+  node "$_lsl_run_awake" --hold-s "$_lsl_run_limit" --grace-s "$_lsl_run_grace" --stopped-file "$_lsl_run_stopped" --pass-fds "$_lsl_run_fds" -- /usr/bin/perl -e '
+    my %ignore = map { $_ => 1 } split " ", shift @ARGV;
+    $SIG{$_} = "IGNORE" for grep { $ignore{$_} } qw(INT QUIT);
+    exec { $ARGV[0] } @ARGV;
+    print STDERR "[machine-lock] cannot run $ARGV[0]: $! (a shell function or builtin cannot be run; wrap it in sh -c)\n";
+    exit($!{ENOENT} ? 127 : 126);
+  ' "$_lsl_run_ignored" "$@" <&0 &
+  _lsl_run_cmd_pid=$!
+  while :; do
+    # Quiet: bash would otherwise print a "Killed" job notice for a stopped command.
+    wait "$_lsl_run_cmd_pid" 2>/dev/null
+    _lsl_run_status=$?
+    # A trapped signal ends wait early with a status above 128 while the command still runs.
+    if [ "$_lsl_run_status" -gt 128 ] && kill -0 "$_lsl_run_cmd_pid" 2>/dev/null; then continue; fi
+    break
+  done
+  # 124 is a hold-limit stop only when bkit-test-awake.mjs says so; otherwise it is the command's own.
+  _lsl_run_held=$((SECONDS - _lsl_run_started))
+  if [ "$_lsl_run_status" -eq 124 ] && [ -e "$_lsl_run_stopped" ]; then
+    _lsl_run_note="$(local_stack_lock_holder "$_lsl_run_name" | grep -F "(pid $$, " | head -n 1)"
+    release_local_stack_lock "$_lsl_run_name"
+    echo "[machine-lock] ❌ ${_lsl_run_note:-$_lsl_run_who} reached the LOCAL_STACK_LOCK_HOLD_S limit of ${_lsl_run_limit}s on the tests lock (held ${_lsl_run_held}s); stopped the command and freed the lock" >&2
+    _LOCAL_STACK_LOCK_HOLDER="${_lsl_run_note:-$_lsl_run_who}"
+    _lsl_run_write_status held-too-long
+    exit 124
+  fi
+  release_local_stack_lock "$_lsl_run_name"
+  [ "$_lsl_run_signal_status" -eq 0 ] || _lsl_run_status="$_lsl_run_signal_status"
+  exit "$_lsl_run_status"
+fi
