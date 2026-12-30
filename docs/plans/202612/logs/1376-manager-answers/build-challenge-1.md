Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager answers `Fix now` on "Task 4" of a guard task, the fix drops a "must be blocked" case, and neither the answer nor the summary compares the cases, because the question gives only the task number
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:2578` · **Goal:** in · **Confidence:** proven · **Evidence:** `guardFilesIn(it.title, it.text)` and `namesGuardFile(i.title, i.text)` (`summary.ts:911`) read only the question, while `bkit-build.md:244` titles a verify gap `Task {N}`. In scratch repos (`tmp/1376-challenge3-1/probe-unnamed.mjs`) one line of the Codex hook test went. With the full path in the question `decisions apply` exited 7, and a line that went after the answer gave `FAIL`. With only "Task 4" the answer exited 0 with no `guardFiles`, and the summary read `CONCERNS` with no guard line, both times. The plan's task 4 named the guard file. Of 33 past verify questions here on a task that changes a guard file, 13 name none (`probe-corpus2.mjs`); the recorded answers to them came from a worker or the owner, so no manager has met one yet, but in a managed run with `ask: true` the manager answers this kind. It lets something through. Not covered by an earlier finding. By reading: a plan review that the manager accepted and that lists the file still starts the comparison
  - **DONE WHEN:** a manager's `Fix now` on a question whose plan task changes a guard file or a hook test is refused with exit 7 when a must-block case changed or went, and the summary reads `FAIL` when the case goes after the answer, also when the question names no file; a fix that only adds lines is still accepted, and `earlierGuardFix` and every must-block case are unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when only the plan task of the question names a guard file` fails on exit 0 and a recorded row with a case removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix gives FAIL when only the plan task of the question names the guard file and a case went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A manager answers `Fix now` on a question that writes a hook test as `codex-hook-commands.integration.test.ts` or `audits/hooks/...`, the fix drops a case, and nothing compares the cases
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:467` · **Goal:** in · **Confidence:** proven · **Evidence:** the hook folder line of `GUARD_FILE` needs the full path, while `guardrails-*` and `gateguard-*` tests match by name alone. In the scratch repos of `probe-unnamed.mjs` both short forms exited 0 with no `guardFiles`, and the summary read `CONCERNS` with no guard line, with the line gone before or after the answer; the full path gave exit 7 and `FAIL`. This is the noted, undecided gap. Rated `MEDIUM` and not `LOW` because it lets something through and the input is real: the only two past questions here that name one of the six tests (`docs/plans/202612/logs/1290-guard-hooks-refused/build-decision-1-2.md` Q4 and Q6) both use the bare file name (`probe-short.mjs`); a worker answered both with `Fix now`, and in a managed run with `ask: true` the manager would
  - **DONE WHEN:** a manager's `Fix now` on a question that names any test file of `.bkit/core/engine/audits/hooks/` by its bare name or by a shorter path is refused with exit 7 when a must-block case changed or went, and the summary reads `FAIL` when the case goes after the answer; a fix that only adds lines is still accepted, and a test file outside that folder does not start the comparison
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names a hook test without its folder` fails on exit 0 and a recorded row with a case removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names a hook test without its folder gives FAIL when a case went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A manager approves a change to `.bkit/core/hooks/preflight-tracker.sh`, the source of the tracker guard, the fix drops one of its stop cases, and the engine accepts it, although the same question about the installed copy is refused
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:462` · **Goal:** in · **Confidence:** proven · **Evidence:** `GUARD_FILE` lists hook sources by name and misses `preflight-tracker.sh`, `preflight-rules.sh`, `readguard-engine.js`, `readguard-payload.js` and `session-rules-advisory.js`, while `CASE_TEST` now takes their tests. In scratch repos (`probe-names2.mjs`) with one line gone from `preflight-sh.integration.test.ts`, a `Sensitive files` item on `.bkit/core/hooks/preflight-tracker.sh` exited 0 and the summary had no guard line; the same item on `.claude/hooks/bkit-preflight.sh` exited 7. `readguard-engine.js` and `bkit-readguard.cjs` gave the same pair. It lets something through. Same kind of gap as C1-7, in other files. The tracker guard stops a cloud session on an issue that is closed, unreadable or not marked for unattended work; the other sources only advise, so they weigh less
  - **DONE WHEN:** a manager answer that names any file directly in `.bkit/core/hooks/`, also one that no list knows, starts the comparison in `decisions apply`, `decisions record` and the summary, a fix that only adds lines is still accepted, and `src/hooks/useThing.ts` still does not match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names a hook source that no list names` fails on exit 0 and a recorded row with a case removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names a hook source no list names gives FAIL when a case went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A manager approves a new host in `.bkit/core/engine/shared/egress.ts`, the list that install copies into every repo's network allowlist, and the engine does not send it to the owner
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1420` · **Goal:** in · **Confidence:** proven · **Evidence:** `NETWORK_ALLOWLIST_SOURCES` knows only `.bkit/allowlist.json` and `allowed-domains`. `resolveNetworkAllowlist` (`install/cloud-env.ts:786`) joins `allowed-domains` with the hosts of `egress.ts`, and `install/network-allowlist.ts` writes the result to `.bkit/allowlist.json`. In scratch repos (`probe-names2.mjs`) a `Sensitive files` item on `egress.ts` or `network-allowlist.ts` exited 0, and on `.bkit/allowlist.json` exited 7. It lets something through. A remainder of C2-6. Rated `LOW` because, by reading, the same change must also rewrite the tracked `.bkit/allowlist.json`, which goes to the owner, and because the authority table names the network allowlist as the owner's and tells the manager to ask about any other file of these kinds
  - **DONE WHEN:** a manager answer whose question or artifact names `.bkit/core/engine/shared/egress.ts` or `.bkit/core/engine/install/network-allowlist.ts` goes to the owner in `decisions apply`, `decisions record` and a plan review that lists the change, and an ordinary question on `install/cloud-env.ts` stays with the manager
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the shipped host list stays with the owner` fails on `whoMayAnswer` returning `manager` for `Fix now`

<!-- bkit:task 4 end -->
