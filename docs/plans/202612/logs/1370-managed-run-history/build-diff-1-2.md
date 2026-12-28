diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 679e5b9e1..32c64d96f 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -228,12 +228,12 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
    - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran; loop pauses add `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (`--group={GROUP}` for verify); else empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -252,6 +252,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
@@ -264,7 +265,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Show word for word: `PAUSE_SHOW`, each unanswered or `flag` item's options, `Recommended:`, `Default if unanswered:`, reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
    - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -297,6 +298,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+   - **Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
@@ -1262,7 +1264,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
-   The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+   `## Documentation Warnings` lists each unfilled project document's path and state (`missing|empty|starter`), advisory only (changes no verdict); show it in the final return.
 3. Finish:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-summary.md --number=15 --post --title=Summary --link-ref={BRANCH} --comment-body --message="chore({FID}): summary"
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index c2049b399..8aa640df0 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -229,12 +229,12 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
    - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran; loop pauses add `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (`--group={GROUP}` for verify); else empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -253,6 +253,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
@@ -265,7 +266,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Show word for word: `PAUSE_SHOW`, each unanswered or `flag` item's options, `Recommended:`, `Default if unanswered:`, reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
    - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -298,6 +299,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+   - **Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
@@ -1263,7 +1265,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
-   The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+   `## Documentation Warnings` lists each unfilled project document's path and state (`missing|empty|starter`), advisory only (changes no verdict); show it in the final return.
 3. Finish:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-summary.md --number=15 --post --title=Summary --link-ref={BRANCH} --comment-body --message="chore({FID}): summary"
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 0311616fa..7376f0521 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -461,6 +461,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 
 - `decision-answer.by` holds `owner`, `manager`, `worker`, and `ship` from `decisions pending --defer`; it says who decided.
 - `decision-answer.why` holds a fixed set (`ask:false|headless|settled|rerun|managed-run`) and says how. A re-run row says `by: manager` in a bound managed run, else `by: owner`.
+- `decision-answer.verified` (optional `true`) and `decision-answer.proofRef` (optional `proofId` string) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`), skipped by `bkit decisions pending`.
 - Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 79b919aae..5aa4e3da4 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -312,8 +312,8 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
-| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?, verified?, proofRef?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
@@ -1019,7 +1019,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). When `unproven` is non-empty, the summary step automatically runs `bkit tests replay` against each originating task's isolated pre-fix `groupStartSha`, invokes `@bkit-build-test-proof` once on the fenced `build-unproven-evidence-{RUN}.md` packet, commits verified `test-proof` rows (`bkit tests replay --apply`) and artifacts (`steps finish --step=build-test-proof`), and re-runs `bkit tests green` so `red-replayed` tests clear automatically with no `TEST EXCEPTION`. Any remaining `unproven` tests enter one pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
+- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). When `unproven` is non-empty, the summary step automatically runs `bkit tests replay` against each originating task's isolated pre-fix `groupStartSha`, invokes `@bkit-build-test-proof` once on the fenced `build-unproven-evidence-{RUN}.md` packet, commits verified `test-proof` rows (`bkit tests replay --apply`) and artifacts (`steps finish --step=build-test-proof`), and re-runs `bkit tests green` so `red-replayed` tests clear automatically with no `TEST EXCEPTION`. Any remaining `unproven` tests enter one pause, `Question: UNPROVEN`, one item per test titled `Task {N} — {test} :: {testName}`, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Attended `UNPROVEN` pauses skip `decisions apply --by=worker` (`build.verify.ask: false` never auto-stamps them). In an active bound managed run, `decisions apply --by=manager` closes live hash-matched `history-equivalent` items under conditional Group 2 `workflow:build.test-proof-equivalent` (`verified: true`, `assumed: false`, `proofRef`, `Accept (verified)`, no `TEST EXCEPTION`, skipped by `/bkit-ship`), while waivers, unprovable or drifted items, and standalone runs remain owner-only (`workflow:build.test-exception`, `TEST EXCEPTION`). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `worker`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` reports it and writes a `needs-decision` deferral without asking (§ `/bkit-ship`, List and Defer Assumed Items).
@@ -1122,6 +1122,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `ask:debug.fix` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug fix loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers fix-loop continuation or stop routing as an assumption. |
 | `ask:debug.soak` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug soak loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers soak-loop continuation or stop routing as an assumption. |
 | `ask:ship.merge` | `.bkit/core/workflows/bkit-ship.md` § Merge Gate | Merge-retry allowance pause when limit is used up (`owner-pause` `reason=merge`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers integration-branch merge retries while `main` merges stay Group 4. |
+| `workflow:build.test-proof-equivalent` | `.bkit/core/workflows/bkit-build.md` § Decision Pause (`UNPROVEN`) | Conditional `UNPROVEN` `Accept` backed by a live hash-matched active-run `history-equivalent` `test-proof` row | `2` | `decision-answer` with `by: manager`, `verified: true`, `assumed: false`, `proofRef`, `step`, and `goal` | Closes verified history-equivalence gaps without a `TEST EXCEPTION` or ship deferral while waivers and drifted items fail closed to Group 4 `workflow:build.test-exception`. |
 | `workflow:debug.foreign-path` | `.bkit/core/workflows/bkit-debug.md` § Foreign path | Unexpected dirty path pause (`owner-pause` `reason=foreign-path`) | `2` | `owner-answer` or `directed-*` with `by: manager` | Manager triages parallel-worker dirty paths in a managed run and escalates foreign human edits to the owner. |
 | `workflow:debug.ci-run` | `.bkit/core/workflows/bkit-debug.md` § Step 2 — Worktree Setup | Post-status CI run selection pause (`Q1 — CI run`, `owner-pause` `reason=decision`) | `2` | `owner-answer` with `by: manager` | Manager picks the intended failing CI run for a bound debug worker. |
 | `workflow:startup.pre-status` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Step 1 | Pre-status startup issue or branch disambiguation (`exit 3`, `exit 8`, `exit 9`, `Q1 — Branch`) | `2` | `owner-answer` with `by: manager` once the status log starts | Manager supplies the exact issue or branch reference for a worker it dispatched. |
@@ -1961,7 +1962,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **Compaction window, `package.json` `bkit.providers.autoCompactWindow`:** whole number from 100,000 to 1,000,000 tokens (default `400000`). Drives the `autoCompactWindow` frontmatter key on rendered Claude `bkit-*` subagent files and the `compaction-window` setup tip. Any other value falls back to `400000`, and `bkit check` reports advisory `bkit-auto-compact-window-invalid`.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
-- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship reports and defers any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
+- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks once about all of them (§ Decision Pause, `UNPROVEN`) using canonical `Task {N} — {test} :: {testName}` titles. In an active bound managed run, live hash-matched `history-equivalent` items close as `Accept (verified)` (`workflow:build.test-proof-equivalent`, no `TEST EXCEPTION`, skipped by ship); owner waivers and standalone runs write a `TEST EXCEPTION` committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit. Ship reports and defers any accepted headless.
 - **TEST EXCEPTION:** the only way out. A `**TEST EXCEPTION:**` field inside the task's block in the plan the build reads, tests named as in `TEST FIRST`, committed alone — by the human, or by the build orchestrator ONLY after explicit human approval in a Decision Pause. `tests green` blames the field's lines: honoured only when all are committed and their last commit does not touch the run's `status.jsonl`. Every workflow step commit writes it, so a line riding a step commit is refused. Subagents never commit; one breaking that rule with a commit of the plan alone would pass this check. The tests step writes no test the field names and the red skips them, so a re-run reaches the audit. Honoured → the named tests leave the `unproven` list for the report's cleared list. A named test whose file exists must still pass, so its `not-green` never clears. A named test whose file was never written clears its pass check too, and the cleared list names it as an unwritten test. Refused → report says why; the tests stay `unproven`. A task whose only test field is a `TEST EXCEPTION` (no `TEST FIRST`) gets the same blame check: honoured → its test-first check clears; refused → one `exception-refused` gap, `Fixable: false`, so verify fails and the build reaches the Decision Pause. A plain `TEST FIRST: n/a — {reason}` is not blamed. An issue's `TEST EXCEPTION` = a request: the repo can be public, so an issue author is not necessarily the owner; convert and plan-generate copy it word for word and never write their own, the copy rides their step commit and is refused, and the owner's Decision Pause Accept rewrites it with the owner's reason and date in a plan-alone commit.
 - **Already landed:** a planned test that passes before the group's code exists, with a `PASSES — TASK N: {file} {name}: {reason}` line in the tests step's log, is recorded `passed-accepted` with that reason; `tests green` lists it under `Already landed` and raises no gap, and execute logs its task `DONE — already landed` when `DONE WHEN` already holds. A pass with no such line is `vacuous` (or `updated`, for an existing test the tests step changed): for `vacuous` the tests step is re-asked once, then the test stays `unproven` until Step 15.
 - **Not enforced, never silent:** no `bkit:test:file` → `tests red` exits 3 and records the blobs with `enforced` false, `tests green` exits 0 with `Enforced: false` and the reason; verify notes it. No plan file, or a plan with no task markers → exit 1, `Enforced: false`, reason `this plan has no task markers; run /bkit-build again to convert it`: an old-format plan is never passed unaudited; `bkit check` lists such plans of unshipped FIDs as advisory `plan-task-markers-missing`.
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 27d6cec6c..5a09a5354 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -12,7 +12,12 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
-import { ASK_POINTS, MANAGER_ANSWER_POINTS, OWNER_ONLY_QUESTIONS } from "../../shared/settings";
+import {
+  ASK_POINTS,
+  MANAGER_ANSWER_POINTS,
+  MANAGER_CONDITIONAL_POINTS,
+  OWNER_ONLY_QUESTIONS,
+} from "../../shared/settings";
 import { parseRuleEntries, ruleBullets } from "../../tools/instructions-sources";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
@@ -1074,7 +1079,13 @@ function collectGroup4WorkflowSurfaces(
         if (/`?PAUSE_QUESTION`?\s*=\s*`?PLAN_REVIEW`?/.test(line)) {
           pushLine("ask:build.plan", i);
         }
-        if (/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?|TEST EXCEPTION|test exception/i.test(line)) {
+        if (
+          /`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?|TEST EXCEPTION|test exception/i.test(line) &&
+          !/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
+            line,
+          ) &&
+          !/^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line)
+        ) {
           pushLine("workflow:build.test-exception", i);
         }
         if (/`?PAUSE_QUESTION`?\s*=\s*`?CHECK_HARM`?/.test(line)) {
@@ -1097,7 +1108,11 @@ function collectGroup4WorkflowSurfaces(
         } else if (
           /\*\*Accept\*\* by the owner|accepted by owner|Acceptances written only on the owner's approval|--by=(?:owner|manager)|hard blocker with options `Accept`/i.test(
             line,
-          )
+          ) &&
+          !/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
+            line,
+          ) &&
+          !/^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line)
         ) {
           pushLine("workflow:build.hard-blocker-accept", i);
         }
@@ -1152,7 +1167,7 @@ describe("managed-run ask-point authority", () => {
     };
 
     expect(byGroup["1"]).toHaveLength(8);
-    expect(byGroup["2"]).toHaveLength(19);
+    expect(byGroup["2"]).toHaveLength(20);
     expect(byGroup["3"]).toHaveLength(1);
     expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT);
 
@@ -2250,7 +2265,7 @@ describe("managed-run ask-point authority", () => {
 
       const parsed = parseAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
       expect(parsed.rows.filter((r) => r.group === "1")).toHaveLength(8);
-      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(19);
+      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(20);
       expect(parsed.rows.filter((r) => r.group === "3")).toHaveLength(1);
       expect(parsed.rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);
 
@@ -2590,7 +2605,8 @@ const pointsOf = (v: unknown): string[] =>
         ? Object.values(v).flatMap(pointsOf)
         : [];
 
-const askKey = (point: string): string => (point.startsWith("ask:") ? point : `ask:${point}`);
+const askKey = (point: string): string =>
+  point.startsWith("ask:") || point.startsWith("workflow:") ? point : `ask:${point}`;
 
 describe("who-may-answer points", () => {
   it("the engine's who-may-answer points match the authority table groups", () => {
@@ -2618,4 +2634,82 @@ describe("who-may-answer points", () => {
       ["CHANGED_TESTS", "CHECK_HARM", "UNPROVEN", "UNSETTLED"].sort(),
     );
   });
+
+  it("workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4", () => {
+    expect(MANAGER_CONDITIONAL_POINTS).toEqual({
+      UNPROVEN: "workflow:build.test-proof-equivalent",
+    });
+    expect(OWNER_ONLY_QUESTIONS.UNPROVEN).toBe("workflow:build.test-exception");
+    expect(askKey(MANAGER_CONDITIONAL_POINTS.UNPROVEN)).toBe(
+      "workflow:build.test-proof-equivalent",
+    );
+
+    for (const docPath of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC] as const) {
+      const md = readRepo(docPath);
+      const { rows, diagnostics } = parseAuthorityTable(md, docPath);
+      expect(diagnostics, `${docPath}: ${JSON.stringify(diagnostics, null, 2)}`).toEqual([]);
+      expect(
+        rows.filter((r) => r.group === "2"),
+        `${docPath} Group 2 count`,
+      ).toHaveLength(20);
+      expect(
+        rows.filter((r) => r.group === "4"),
+        `${docPath} Group 4 count`,
+      ).toHaveLength(EXPECTED_GROUP4_COUNT);
+      const byPoint = new Map(rows.map((r) => [r.point, r]));
+      expect(
+        byPoint.get("workflow:build.test-proof-equivalent")?.group,
+        `${docPath} workflow:build.test-proof-equivalent must be Group 2`,
+      ).toBe("2");
+      expect(
+        byPoint.get("workflow:build.test-exception")?.group,
+        `${docPath} workflow:build.test-exception must remain Group 4`,
+      ).toBe("4");
+    }
+  });
+
+  it("bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers", () => {
+    const buildMd = readRepo(`${WORKFLOWS_DIR}/bkit-build.md`);
+    const lines = buildMd.split("\n");
+
+    const unprovenRuleLine = lines.find((l) =>
+      /\*\*If\*\*\s+`PAUSE_QUESTION`\s*=\s*`UNPROVEN`/.test(l),
+    );
+    expect(unprovenRuleLine).toBeDefined();
+    expect(unprovenRuleLine).toMatch(/Task \{(?:task|N)\} — \{test\} :: \{(?:name|testName)\}/);
+
+    expect(buildMd).toMatch(
+      /PAUSE_QUESTION`?\s*=\s*`?UNPROVEN[\s\S]{0,160}RUNTIME_HEADLESS`?\s*=\s*`?false/,
+    );
+
+    const verifiedBullet = lines.find((l) => /^\s*-\s+\*\*Accept \(verified\)\*\*/.test(l));
+    expect(verifiedBullet).toBeDefined();
+    expect(verifiedBullet).toContain("TEST EXCEPTION");
+    expect(verifiedBullet).not.toContain("--by=manager");
+
+    const ownerAcceptLine = lines.find((l) => /^\s*-\s+\*\*Accept\*\*\s+by\s+the\s+owner/.test(l));
+    expect(ownerAcceptLine).toBeDefined();
+  });
+
+  it("Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION", () => {
+    const allowedContent = [
+      "3. Read the runtime:",
+      "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → route to step 4 (manager may close live-verified proofs via `decisions apply`).",
+      "5. Apply each decision:",
+      "   - **Accept (verified)** (written by a manager with a live verified test proof) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`.",
+    ].join("\n");
+    const allowedSurfaces = collectGroup4WorkflowSurfaces([
+      { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: allowedContent },
+    ]);
+    expect(findGroup4DelegationViolations(allowedSurfaces)).toEqual([]);
+
+    const forbiddenContent = [
+      "5. Apply each decision:",
+      "   - **Accept** by the owner or manager → write a `- **TEST EXCEPTION:**` field as the last field of the task's block.",
+    ].join("\n");
+    const forbiddenSurfaces = collectGroup4WorkflowSurfaces([
+      { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: forbiddenContent },
+    ]);
+    expect(findGroup4DelegationViolations(forbiddenSurfaces).length).toBeGreaterThanOrEqual(1);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index f68eb0562..64c00ee66 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -1,10 +1,12 @@
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
 
+import type { StatusRow } from "../../ledgers/status";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import {
@@ -16,6 +18,8 @@ import {
 } from "./decisions";
 import { EXIT_ROW_REFUSED } from "./ledgers";
 import { decisionHeader, decisionItems, openDecision, parseDecisionItems } from "./open-decision";
+import { buildBlock } from "./run-facts";
+import { blockHash } from "./test-identity";
 
 vi.mock("node:fs", { spy: true });
 
@@ -2888,6 +2892,8 @@ describe("a pause file and its decision-counts row", () => {
   /** A pause file with one hard blocker per title, numbered from `first`, and no rows. */
   function blockerPause(logs: string, question: string, from: string, first = 1) {
     const file = path.join(logs, "build-decision-1-1.md");
+    const title =
+      question === "UNPROVEN" ? "Task 3 — src/a.test.ts :: caps retry" : "Task 3 [src/a.ts:10]";
     fs.writeFileSync(
       file,
       [
@@ -2899,7 +2905,7 @@ describe("a pause file and its decision-counts row", () => {
             ? ["Holistic attempt: 1"]
             : []),
         "",
-        `**Q${first} — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?`,
+        `**Q${first} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
         "A) Accept — the item is recorded as accepted",
         "B) Stop — the run stops and hands over; the next run resumes here",
         "Recommended: none — only the owner knows",
@@ -8469,3 +8475,636 @@ describe("bkit decisions counts in a linked worktree", () => {
     expect(handover).not.toContain(wtBkit);
   });
 });
+
+describe("UNPROVEN attended worker guard and verified manager closures", () => {
+  const TEST_REL = "src/sample.test.ts";
+  const TEST_NAME = "handles edge case";
+  const TEST_BODY = [
+    'import { expect, it } from "vitest";',
+    "",
+    `it("${TEST_NAME}", () => {`,
+    "  expect(1 + 1).toBe(2);",
+    "});",
+    "",
+  ].join("\n");
+  const TEST_REL_2 = "src/other.test.ts";
+  const TEST_NAME_2 = "unprovable case";
+
+  const sha256 = (buf: Buffer | string): string => createHash("sha256").update(buf).digest("hex");
+  const gitBlob = (buf: Buffer | string): string => {
+    const b = typeof buf === "string" ? Buffer.from(buf, "utf-8") : buf;
+    return createHash("sha1").update(`blob ${b.length}\0`).update(b).digest("hex");
+  };
+
+  function writeTestFile(root: string, rel: string, content: string): void {
+    const abs = path.join(root, rel);
+    fs.mkdirSync(path.dirname(abs), { recursive: true });
+    fs.writeFileSync(abs, content);
+  }
+
+  function makeUnprovenFile(
+    logs: string,
+    items: Array<{ title: string; rec?: string; options?: string[] }>,
+    filename = "build-decision-1-1.md",
+  ): string {
+    const out = path.join(logs, filename);
+    const blocks = items.map((it, idx) => {
+      const opts = it.options ?? ["Accept", "Stop"];
+      const rec = it.rec ?? "A) Accept — step 3: reviewer verified history equivalence";
+      return [
+        `**Q${idx + 1} — ${it.title}:** Unproven test after replay. Accept it?`,
+        ...opts.map((o, k) => `${String.fromCharCode(65 + k)}) ${o} — ${o.toLowerCase()} action`),
+        `Recommended: ${rec}`,
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n");
+    });
+    fs.writeFileSync(
+      out,
+      ["Question: UNPROVEN", "From: tests", "Group: 1", "", ...blocks].join("\n"),
+    );
+    return out;
+  }
+
+  function makeProofRow(
+    content: string,
+    overrides: Record<string, unknown> = {},
+  ): Record<string, unknown> {
+    return {
+      type: "test-proof",
+      workflow: "build",
+      at: "2026-12-28T00:00:00Z",
+      run: 1,
+      proofId: "proof-1",
+      evidenceHash: "e".repeat(64),
+      task: 2,
+      test: TEST_REL,
+      testName: TEST_NAME,
+      candidateBlob: gitBlob(content),
+      candidateFileSha256: sha256(content),
+      candidateBlock: blockHash(content, TEST_NAME),
+      outcome: "history-equivalent",
+      originalRed: { state: "red", blob: "a".repeat(40), block: "b".repeat(40) },
+      testDiff: "",
+      preFixSha: null,
+      replayFailure: null,
+      candidatePassed: true,
+      reviewer: {
+        artifact: "logs/build-test-proof-1.md",
+        verdict: "HISTORY_EQUIVALENT",
+        assertion: "asserts sum",
+        rationale: "original red proved the same contract",
+      },
+      ...overrides,
+    };
+  }
+
+  function readStatusRows(logs: string): StatusRow[] {
+    const p = path.join(logs, "status.jsonl");
+    if (!fs.existsSync(p)) return [];
+    return fs
+      .readFileSync(p, "utf-8")
+      .trim()
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as StatusRow);
+  }
+
+  it("apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const refused = await run(
+      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
+      root,
+    );
+    expect(refused.code, refused.err).toBe(EXIT_HARD_BLOCKERS);
+    expect(refused.json).toMatchObject({ hardBlockers: [1], recorded: 0 });
+    expect(answerRows(status)).toHaveLength(0);
+
+    const owned = await run(
+      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
+      root,
+    );
+    expect(owned.code, owned.err).toBe(0);
+    const afterSettled = await run(
+      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
+      root,
+    );
+    expect(afterSettled.code, afterSettled.err).toBe(0);
+    expect(afterSettled.json).toMatchObject({ recorded: 0 });
+    expect(answerRows(status)).toHaveLength(1);
+
+    // Attended PLAN_REVIEW under build.plan.ask: false still auto-applies Accept (assumed).
+    fs.writeFileSync(
+      path.join(root, "package.json"),
+      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }),
+    );
+    const planFile = path.join(logs, "build-decision-1-2.md");
+    fs.writeFileSync(
+      planFile,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:** Accept this plan?",
+        "A) Accept — proceed to build",
+        "B) Stop — stop here",
+        "Recommended: A) Accept — step 5: plan is ready",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    expect((await run(["decisions", "counts", `--decision=${planFile}`], root)).code).toBe(0);
+    const planApplied = await run(
+      ["decisions", "apply", "--by=worker", `--file=${planFile}`, "--point=build.plan"],
+      root,
+    );
+    expect(planApplied.code, planApplied.err).toBe(0);
+    expect(
+      answerRows(status).find((r) => path.basename(String(r.file)) === "build-decision-1-2.md"),
+    ).toMatchObject({ assumed: true, by: "worker" });
+
+    // Headless UNPROVEN keeps Accept (assumed).
+    const headlessFile = makeUnprovenFile(
+      logs,
+      [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }],
+      "build-decision-1-3.md",
+    );
+    expect((await run(["decisions", "counts", `--decision=${headlessFile}`], root)).code).toBe(0);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const headlessApplied = await run(
+      ["decisions", "apply", "--by=worker", `--file=${headlessFile}`, "--point=build.verify"],
+      root,
+    );
+    expect(headlessApplied.code, headlessApplied.err).toBe(0);
+    expect(
+      answerRows(status).find((r) => path.basename(String(r.file)) === "build-decision-1-3.md"),
+    ).toMatchObject({ assumed: true, by: "worker", why: "headless" });
+  });
+
+  it("apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    writeTestFile(root, TEST_REL, TEST_BODY);
+    const status = seedStatus(logs);
+    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
+    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=history equivalent proof verified",
+      ],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(status);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      q: 1,
+      by: "manager",
+      why: "managed-run",
+      point: "workflow:build.test-proof-equivalent",
+      verified: true,
+      assumed: false,
+      proofRef: "proof-1",
+    });
+    expect(String(rows[0]!.answer)).toMatch(
+      /^Accept \(verified\) — history equivalent proof verified \(manager, /,
+    );
+  });
+
+  it("apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics", async () => {
+    const cases: Array<{
+      name: string;
+      cause: string;
+      nextAction: string;
+      setup: (root: string, logs: string, status: string) => Promise<string>;
+    }> = [
+      {
+        name: "missing-proof",
+        cause: "missing-proof",
+        nextAction: "escalate to --by=owner",
+        setup: async (root, logs) => {
+          writeTestFile(root, TEST_REL, TEST_BODY);
+          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+          return file;
+        },
+      },
+      {
+        name: "verdict-not-equivalent",
+        cause: "verdict-not-equivalent",
+        nextAction: "escalate to --by=owner",
+        setup: async (root, logs, status) => {
+          writeTestFile(root, TEST_REL, TEST_BODY);
+          fs.appendFileSync(
+            status,
+            `${JSON.stringify(
+              makeProofRow(TEST_BODY, {
+                outcome: "red-replayed",
+                reviewer: {
+                  artifact: "logs/build-test-proof-1.md",
+                  verdict: "REPLAY_PROVEN",
+                  assertion: "asserts sum",
+                  rationale: "replayed red",
+                },
+              }),
+            )}\n`,
+          );
+          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+          return file;
+        },
+      },
+      {
+        name: "blob-drift",
+        cause: "blob-drift",
+        nextAction: "re-run bkit tests replay",
+        setup: async (root, logs, status) => {
+          writeTestFile(root, TEST_REL, TEST_BODY);
+          fs.appendFileSync(
+            status,
+            `${JSON.stringify(
+              makeProofRow(TEST_BODY, {
+                candidateBlock: null,
+                candidateBlob: "0".repeat(40),
+              }),
+            )}\n`,
+          );
+          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+          return file;
+        },
+      },
+      {
+        name: "block-drift",
+        cause: "block-drift",
+        nextAction: "re-run bkit tests replay",
+        setup: async (root, logs, status) => {
+          writeTestFile(
+            root,
+            TEST_REL,
+            TEST_BODY.replace("expect(1 + 1).toBe(2);", "expect(1 + 1).toBe(3);"),
+          );
+          fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
+          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+          return file;
+        },
+      },
+      {
+        name: "file-hash-drift",
+        cause: "file-hash-drift",
+        nextAction: "re-run bkit tests replay",
+        setup: async (root, logs, status) => {
+          writeTestFile(root, TEST_REL, TEST_BODY);
+          fs.appendFileSync(
+            status,
+            `${JSON.stringify(
+              makeProofRow(TEST_BODY, {
+                candidateBlock: null,
+                candidateBlob: gitBlob(TEST_BODY),
+                candidateFileSha256: "f".repeat(64),
+              }),
+            )}\n`,
+          );
+          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+          return file;
+        },
+      },
+      {
+        name: "title-unparseable",
+        cause: "title-unparseable",
+        nextAction: "escalate to --by=owner",
+        setup: async (root, logs, status) => {
+          writeTestFile(root, TEST_REL, TEST_BODY);
+          const file = makeUnprovenFile(logs, [{ title: "Task 2 — legacy unparseable title" }]);
+          fs.appendFileSync(
+            status,
+            `${JSON.stringify({
+              type: "decision-counts",
+              workflow: "build",
+              at: "2026-12-28T00:00:01Z",
+              file: path.relative(root, file),
+              provenance: 1,
+            })}\n`,
+          );
+          return file;
+        },
+      },
+    ];
+
+    for (const c of cases) {
+      const { root, logs } = checkout();
+      bindManagedRun(root);
+      const status = seedStatus(logs);
+      const file = await c.setup(root, logs, status);
+      process.env.BKIT_RUNTIME = "LOCAL";
+      const r = await run(
+        [
+          "decisions",
+          "apply",
+          "--by=manager",
+          `--file=${file}`,
+          "--answer=Q1=A",
+          "--step=3",
+          "--reason=attempting closure",
+        ],
+        root,
+      );
+      expect(r.code, c.name).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(status), c.name).toHaveLength(0);
+      expect(r.err, c.name).toContain(
+        `[bkit-decisions] Q1 Accept refused (${c.cause}): owner only (workflow:build.test-exception) — next: ${c.nextAction}`,
+      );
+    }
+  });
+
+  it("decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    writeTestFile(root, TEST_REL, TEST_BODY);
+    const status = seedStatus(logs);
+    fs.appendFileSync(
+      status,
+      `${JSON.stringify(makeProofRow(TEST_BODY, { proofId: "proof-live-1" }))}\n`,
+    );
+    const file = makeUnprovenFile(logs, [
+      { title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` },
+      { title: `Task 3 — ${TEST_REL_2} :: ${TEST_NAME_2}` },
+    ]);
+
+    const r = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(r.code, r.err).toBe(0);
+    const show = (r.json.show as string[]).join("\n");
+    expect(show).toContain("Q1: manager may answer A) Accept (verified proof proof-live-1:");
+    expect(show).toContain("Only the owner may answer B) Stop.");
+    expect(show).toContain(
+      "Q2: owner only (workflow:build.test-exception; cause: missing-proof — next: escalate to --by=owner).",
+    );
+  });
+
+  it("mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures", async () => {
+    const { root, logs } = checkout();
+    writeTestFile(root, TEST_REL, TEST_BODY);
+    const status = seedStatus(logs);
+    fs.appendFileSync(
+      status,
+      [
+        JSON.stringify({
+          type: "test-replay-receipt",
+          workflow: "build",
+          at: "2026-12-28T00:00:00Z",
+          run: 1,
+          evidenceHash: "e".repeat(64),
+          task: 2,
+          originTask: 2,
+          test: TEST_REL,
+          testName: TEST_NAME,
+          candidateBlob: gitBlob(TEST_BODY),
+          candidateFileSha256: sha256(TEST_BODY),
+          candidateBlock: blockHash(TEST_BODY, TEST_NAME),
+          originalRed: { state: "red", blob: "a".repeat(40), block: "b".repeat(40) },
+          testDiff: "",
+          preFixSha: null,
+          replay: { status: "skipped", skipReason: "shared-stack" },
+          candidatePassed: true,
+        }),
+        JSON.stringify(makeProofRow(TEST_BODY)),
+      ].join("\n") + "\n",
+    );
+    const file = makeUnprovenFile(logs, [
+      { title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` },
+      { title: `Task 3 — ${TEST_REL_2} :: ${TEST_NAME_2}` },
+    ]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+
+    // Standalone (no active managed-run marker) refuses manager apply.
+    const standalone = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=standalone attempt",
+      ],
+      root,
+    );
+    expect(standalone.code).not.toBe(0);
+    expect(answerRows(status)).toHaveLength(0);
+
+    // Bound managed run: Q1 + Q2 together refused atomically (writes 0 rows).
+    bindManagedRun(root);
+    const mixed = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--answer=Q2=A",
+        "--step=3",
+        "--reason=mixed batch",
+      ],
+      root,
+    );
+    expect(mixed.code).toBe(EXIT_OWNER_ONLY);
+    expect(answerRows(status)).toHaveLength(0);
+
+    // Q1 alone succeeds as verified manager closure; Q2 waived by owner.
+    const q1 = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=proven item",
+      ],
+      root,
+    );
+    expect(q1.code, q1.err).toBe(0);
+    const q2 = await run(
+      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q2=A"],
+      root,
+    );
+    expect(q2.code, q2.err).toBe(0);
+
+    const block = buildBlock(readStatusRows(logs), [], [], logs);
+    expect(block.testProof).toMatchObject({
+      managerVerifiedClosures: 1,
+      ownerWaivers: 1,
+    });
+  });
+
+  it("decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    writeTestFile(root, TEST_REL, TEST_BODY);
+    const status = seedStatus(logs);
+    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
+
+    const unprovenFile = makeUnprovenFile(
+      logs,
+      [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }],
+      "build-decision-1-1.md",
+    );
+    expect((await run(["decisions", "counts", `--decision=${unprovenFile}`], root)).code).toBe(0);
+    const mgr = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${unprovenFile}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=history equivalent",
+      ],
+      root,
+    );
+    expect(mgr.code, mgr.err).toBe(0);
+
+    const challengeFile = path.join(logs, "build-decision-1-2.md");
+    fs.writeFileSync(
+      challengeFile,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Group: 1",
+        "",
+        "**Q1 — Task 4 [src/a.ts:10]:** MEDIUM: cosmetic gap. Accept it?",
+        "A) Accept — accept the gap",
+        "B) Fix now — fix it",
+        "Recommended: A) Accept — step 5: cosmetic",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    expect((await run(["decisions", "counts", `--decision=${challengeFile}`], root)).code).toBe(0);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    expect(
+      (
+        await run(
+          [
+            "decisions",
+            "apply",
+            "--by=worker",
+            `--file=${challengeFile}`,
+            "--point=build.challenge",
+          ],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+
+    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
+    expect(pending.code, pending.err).toBe(0);
+    expect(pending.json.count).toBe(1);
+    expect(pending.json.items).toHaveLength(1);
+    expect(path.basename(String(pending.json.items[0].file))).toBe("build-decision-1-2.md");
+  });
+
+  it("decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available", async () => {
+    const { root, logs } = checkout();
+    const manageDir = bindManagedRun(root);
+    writeTestFile(root, TEST_REL, TEST_BODY);
+    const status = seedStatus(logs);
+    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
+    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+
+    const applied = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=history equivalent",
+      ],
+      root,
+    );
+    expect(applied.code, applied.err).toBe(0);
+
+    const bound = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(bound.code, bound.err).toBe(0);
+    expect(bound.json.items[0]).toMatchObject({
+      q: 1,
+      verified: true,
+      proofRef: "proof-1",
+    });
+    expect(bound.json.items[0].flag).toBeUndefined();
+
+    // Remove managed-run active marker: standalone resume flags the manager answer.
+    fs.rmSync(path.join(manageDir, "active"));
+    const unbound = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(unbound.code, unbound.err).toBe(0);
+    expect(unbound.json.items[0].answer).toBeNull();
+    expect(String(unbound.json.items[0].flag)).toContain(
+      "manager answer outside an active managed run for 7-x",
+    );
+
+    // Owner escape hatch remains unconditionally available.
+    const owner = await run(
+      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
+      root,
+    );
+    expect(owner.code, owner.err).toBe(0);
+  });
+
+  it("apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd", async () => {
+    const { main, wt, logs } = linkedWorktree();
+    bindManagedRun(main);
+    // Linked worktree holds the proven file; main checkout holds drifted content.
+    writeTestFile(wt, TEST_REL, TEST_BODY);
+    writeTestFile(
+      main,
+      TEST_REL,
+      TEST_BODY.replace("expect(1 + 1).toBe(2);", "expect(1 + 1).toBe(999);"),
+    );
+    const status = seedStatus(logs);
+    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
+    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], wt)).code).toBe(0);
+
+    // Invoke from `main` (different checkout than `wt` where `file` lives).
+    const r = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=verified in worktree",
+      ],
+      main,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(answerRows(status)[0]).toMatchObject({
+      q: 1,
+      by: "manager",
+      verified: true,
+      assumed: false,
+      proofRef: "proof-1",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index acbba9ca4..248770cc3 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -29,6 +29,7 @@
 // writes the real acceptance) or rejects it, and `pending --defer` writes one `needs-decision`
 // deferral per item nobody confirmed.
 
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
@@ -94,8 +95,12 @@ import {
   tickCarriedVerifyTasks,
   tickDecisionTasks,
   undecidedBesidesLoop,
+  unprovenProofCheck,
   whoMayAnswer,
   type DecisionItem,
+  type TestProofNextAction,
+  type TestProofRefusalCause,
+  type UnprovenProofResult,
 } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
@@ -107,7 +112,10 @@ import {
   WORKFLOW_STEPS,
   recoveryTarget,
 } from "./step-table.js";
+import { blockHash, resolveContainedPath } from "./test-identity.js";
 import {
+  MANAGER_CONDITIONAL_POINTS,
+  OWNER_ONLY_QUESTIONS,
   readBkitConfig,
   SETTLE_POINTS,
   type AskPoint,
@@ -299,6 +307,63 @@ function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
 /** Hosts a run's `host` file may name; `codex` takes the `npx` owner command form, the other four the quoted bkit path. */
 const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"];
 
+const gitBlobSha = (buf: Buffer): string =>
+  createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
+
+const sha256Hex = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
+
+/**
+ * Containment-first on-disk live hash check for an `UNPROVEN` item's active-run `history-equivalent`
+ * proof: resolves the test path inside `top` via `resolveContainedPath` before reading any file
+ * bytes, checks `blockHash` when `candidateBlock` is non-null, and checks `gitBlobSha` before
+ * `sha256Hex` when `candidateBlock` is null.
+ */
+function verifyUnprovenProofOnDisk(
+  top: string,
+  file: string,
+  item: DecisionItem,
+): UnprovenProofResult {
+  const statusFile = path.join(path.dirname(file), "status.jsonl");
+  const containedRead = (rel: string): string | null => {
+    if (rel === file || rel === statusFile) return readIf(rel);
+    const abs = resolveContainedPath(top, rel);
+    return abs === null ? null : readIf(abs);
+  };
+  const base = unprovenProofCheck(containedRead, file, item);
+  if (!base.eligible) return base;
+  const abs = resolveContainedPath(top, base.test);
+  if (abs === null) {
+    return {
+      eligible: false,
+      cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
+      nextAction: "re-run bkit tests replay",
+    };
+  }
+  let buf: Buffer;
+  try {
+    buf = fs.readFileSync(abs);
+  } catch {
+    return {
+      eligible: false,
+      cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
+      nextAction: "re-run bkit tests replay",
+    };
+  }
+  if (base.candidateBlock !== null) {
+    if (blockHash(buf.toString("utf-8"), base.testName) !== base.candidateBlock) {
+      return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
+    }
+  } else {
+    if (gitBlobSha(buf) !== base.candidateBlob) {
+      return { eligible: false, cause: "blob-drift", nextAction: "re-run bkit tests replay" };
+    }
+    if (sha256Hex(buf) !== base.candidateFileSha256) {
+      return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
+    }
+  }
+  return base;
+}
+
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
  * question the options each side may answer, then the manager command and the owner command in the
@@ -313,27 +378,49 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   if (items.length === 0) return none;
   const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
   const readAt = (rel: string) => readIf(path.resolve(top, rel));
+  const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
   const lines = ["Who may answer:"];
   for (const it of items) {
     const manager: string[] = [];
     const owner: string[] = [];
     let ownerPoint = "";
+    const unprovenProof =
+      questionHeader === "UNPROVEN" ? verifyUnprovenProofOnDisk(top, file, it) : null;
     it.options.forEach((option, i) => {
-      const who = whoMayAnswer(readAt, file, it, option);
       const label = `${letterAt(i)}) ${option}`;
+      if (unprovenProof !== null) {
+        if (it.recommended !== null && option === "Accept" && unprovenProof.eligible) {
+          manager.push(
+            `${label} (verified proof ${unprovenProof.proofId}: ${unprovenProof.reviewerSummary})`,
+          );
+        } else {
+          owner.push(label);
+          ownerPoint = OWNER_ONLY_QUESTIONS.UNPROVEN;
+        }
+        return;
+      }
+      const who = whoMayAnswer(readAt, file, it, option);
       if (who.by === "manager") manager.push(label);
       else {
         owner.push(label);
         ownerPoint = who.point;
       }
     });
-    if (manager.length === 0) lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
-    else
+    if (manager.length === 0) {
+      if (unprovenProof !== null && !unprovenProof.eligible) {
+        lines.push(
+          `Q${it.n}: owner only (${ownerPoint}; cause: ${unprovenProof.cause} — next: ${unprovenProof.nextAction}).`,
+        );
+      } else {
+        lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
+      }
+    } else {
       lines.push(
         `Q${it.n}: manager may answer ${manager.join(", ")}.${
           owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`
         }`,
       );
+    }
   }
   const questions = lines;
   const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
@@ -1573,6 +1660,34 @@ export const decisionsCommand: CommandSpec = {
             ctx.log(`${path.basename(file)}: ${refused}`);
             return EXIT_BAD_DECISION;
           }
+          const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
+          const ownerPoint = (OWNER_ONLY_QUESTIONS as Record<string, string>)[questionHeader];
+          if (!headlessRun(ctx.cwd) && ownerPoint !== undefined && !ownerPoint.startsWith("ask:")) {
+            const undecided = pause.items.filter((i) => i.decision === null).map((i) => i.n);
+            if (undecided.length === 0) {
+              ctx.emit({
+                status: statusNow(),
+                applied: [],
+                hardBlockers: [],
+                loop: null,
+                fixNow: pause.items
+                  .filter((i) => i.decision?.startsWith("Fix now"))
+                  .map((i) => i.n),
+                recorded: 0,
+              });
+              return EXIT.OK;
+            }
+            ctx.emit({
+              status: statusNow(),
+              applied: [],
+              hardBlockers: undecided,
+              loop: null,
+              fixNow: [],
+              recorded: 0,
+            });
+            ctx.log(`hard blockers need the owner: Q${undecided.join(", Q")}`);
+            return EXIT_HARD_BLOCKERS;
+          }
           const runtime = classifyAt(ctx.cwd);
           const why = headlessRun(ctx.cwd) ? "headless" : "ask:false";
           // A live session resuming a stopped loop asks the stopped question instead of stopping again.
@@ -1746,19 +1861,58 @@ export const decisionsCommand: CommandSpec = {
                 EXIT.USAGE,
                 `${acted.map((q) => `Q${q}`).join(", ")}: the build already acted on the recorded answer (a fix task is recorded); no manager answer is written`,
               );
-            const denied = [...picked].flatMap(([q, option]) => {
-              const who = whoMayAnswer(
-                readAt,
-                file,
-                pause.items.find((i) => i.n === q)!,
-                option,
-              );
-              return who.by === "owner" ? [{ q, option, point: who.point }] : [];
-            });
+            const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
+            const verifiedProofs = new Map<
+              number,
+              Extract<UnprovenProofResult, { eligible: true }>
+            >();
+            const denied: Array<{
+              q: number;
+              option: string;
+              point: string;
+              cause?: TestProofRefusalCause;
+              nextAction?: TestProofNextAction;
+            }> = [];
+            for (const [q, option] of picked) {
+              const it = pause.items.find((i) => i.n === q)!;
+              if (questionHeader === "UNPROVEN" && option === "Accept") {
+                const proof = verifyUnprovenProofOnDisk(top, file, it);
+                if (it.recommended !== null && proof.eligible) {
+                  verifiedProofs.set(q, proof);
+                } else if (!proof.eligible) {
+                  denied.push({
+                    q,
+                    option,
+                    point: OWNER_ONLY_QUESTIONS.UNPROVEN,
+                    cause: proof.cause,
+                    nextAction: proof.nextAction,
+                  });
+                } else {
+                  denied.push({ q, option, point: OWNER_ONLY_QUESTIONS.UNPROVEN });
+                }
+                continue;
+              }
+              const who = whoMayAnswer(readAt, file, it, option);
+              if (who.by === "owner") denied.push({ q, option, point: who.point });
+            }
             if (denied.length > 0) {
-              const lines = denied.map((d) => `Q${d.q} ${d.option}: owner only (${d.point})`);
               ctx.emit({ status: statusNow(), refused: denied });
-              ctx.log(`only the owner may answer: ${lines.join("; ")}`);
+              const otherDenied: typeof denied = [];
+              for (const d of denied) {
+                if (d.cause !== undefined && d.nextAction !== undefined) {
+                  ctx.log(
+                    `Q${d.q} ${d.option} refused (${d.cause}): owner only (${d.point}) — next: ${d.nextAction}`,
+                  );
+                } else {
+                  otherDenied.push(d);
+                }
+              }
+              if (otherDenied.length > 0) {
+                const lines = otherDenied.map(
+                  (d) => `Q${d.q} ${d.option}: owner only (${d.point})`,
+                );
+                ctx.log(`only the owner may answer: ${lines.join("; ")}`);
+              }
               return EXIT_OWNER_ONLY;
             }
             const ownerHeld = [...picked.keys()].filter((q) => {
@@ -1775,6 +1929,30 @@ export const decisionsCommand: CommandSpec = {
             const runtime = classifyAt(ctx.cwd);
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
+              const verifiedProof = verifiedProofs.get(q);
+              if (verifiedProof !== undefined) {
+                answerRow(
+                  file,
+                  ctx.cwd,
+                  q,
+                  `Accept (verified) \u2014 ${reason} (manager, ${runtime}, ${today()})`,
+                  "manager",
+                  {
+                    why: "managed-run",
+                    point: MANAGER_CONDITIONAL_POINTS.UNPROVEN,
+                    question: it.title,
+                    chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
+                    reason,
+                    ...why,
+                    runtime,
+                    verified: true,
+                    assumed: false,
+                    proofRef: verifiedProof.proofId,
+                    ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
+                  },
+                );
+                continue;
+              }
               const accepted = option === "Accept";
               answerRow(
                 file,
@@ -1935,6 +2113,8 @@ export const decisionsCommand: CommandSpec = {
               rejected: i.rejected,
               deferred: i.deferred,
               fixTask: i.fixTask,
+              ...(i.verified ? { verified: true } : {}),
+              ...(i.proofRef !== null ? { proofRef: i.proofRef } : {}),
               ...(stray ? { flag: `manager answer outside an active managed run for ${fid}` } : {}),
             };
           }),
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index ac4fed694..45b088628 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1,4 +1,5 @@
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -6,15 +7,20 @@ import * as path from "node:path";
 import { afterEach, describe, expect, it, vi } from "vitest";
 
 import {
+  PROVENANCE_VERSION,
+  checkProblem,
   decisionHeader,
   decisionItems,
   gateRerun,
   hasOwnerPlanReview,
   isPauseSettled,
+  itemProblem,
   loopAutoStopped,
+  newPauseProblem,
   openDecision,
   optionAnswer,
   parseDecisionItems,
+  parseUnprovenTitle,
   pauseStatus,
   resolveGroupStartSha,
   settledPause,
@@ -23,8 +29,10 @@ import {
   statusOf,
   suppressedPlanReviewFiles,
   undecidedBesidesLoop,
+  unprovenProofCheck,
   whoMayAnswer,
 } from "./open-decision.js";
+import { blockHash } from "./test-identity.js";
 
 const tmpDirs: string[] = [];
 function countedTestPause(text: string) {
@@ -1572,3 +1580,408 @@ describe("whoMayAnswer", () => {
     }
   });
 });
+
+describe("UNPROVEN canonical titles and history-equivalent test proofs", () => {
+  const SAMPLE_TEST = "src/sample.test.ts";
+  const SAMPLE_TEST_NAME = "handles edge case";
+  const SAMPLE_TEST_BODY = [
+    'import { expect, it } from "vitest";',
+    "",
+    `it("${SAMPLE_TEST_NAME}", () => {`,
+    "  expect(1 + 1).toBe(2);",
+    "});",
+    "",
+    'it("sibling test", () => {',
+    "  expect(true).toBe(true);",
+    "});",
+    "",
+  ].join("\n");
+
+  const sha256 = (text: string): string => createHash("sha256").update(text, "utf-8").digest("hex");
+  const gitBlob = (text: string): string => {
+    const buf = Buffer.from(text, "utf-8");
+    return createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
+  };
+
+  function unprovenPauseText(
+    title: string,
+    opts: { rec?: string; options?: string[]; q?: number } = {},
+  ): string {
+    const q = opts.q ?? 1;
+    const options = opts.options ?? ["Accept", "Stop"];
+    const rec = opts.rec ?? "A) Accept — step 3: reviewer verified history equivalence";
+    return [
+      "Question: UNPROVEN",
+      "From: tests",
+      "Group: 1",
+      "",
+      whoItem(q, title, rec, options),
+    ].join("\n");
+  }
+
+  function proofRow(
+    content: string,
+    overrides: Record<string, unknown> = {},
+  ): Record<string, unknown> {
+    return {
+      type: "test-proof",
+      workflow: "build",
+      at: "2026-12-28T00:00:00Z",
+      run: 1,
+      proofId: "proof-1",
+      evidenceHash: "e".repeat(64),
+      task: 2,
+      test: SAMPLE_TEST,
+      testName: SAMPLE_TEST_NAME,
+      candidateBlob: gitBlob(content),
+      candidateFileSha256: sha256(content),
+      candidateBlock: blockHash(content, SAMPLE_TEST_NAME),
+      outcome: "history-equivalent",
+      originalRed: { state: "red", blob: "a".repeat(40), block: "b".repeat(40) },
+      testDiff: "",
+      preFixSha: null,
+      replayFailure: null,
+      candidatePassed: true,
+      reviewer: {
+        artifact: "logs/build-test-proof-1.md",
+        verdict: "HISTORY_EQUIVALENT",
+        assertion: "asserts sum",
+        rationale: "original red proved the same contract",
+      },
+      ...overrides,
+    };
+  }
+
+  function unprovenDir(opts: {
+    title?: string;
+    rec?: string;
+    options?: string[];
+    fileContent?: string | null;
+    rows?: object[];
+    provenance?: number;
+  }) {
+    const title = opts.title ?? `Task 2 — ${SAMPLE_TEST} :: ${SAMPLE_TEST_NAME}`;
+    const text = unprovenPauseText(title, { rec: opts.rec, options: opts.options });
+    const rows = opts.rows ?? [
+      startRow(true),
+      countsRow({
+        loop: undefined,
+        gate: undefined,
+        provenance: opts.provenance ?? PROVENANCE_VERSION,
+      }),
+    ];
+    const dir = rowDir(text, rows);
+    if (opts.fileContent !== null) {
+      const content = opts.fileContent ?? SAMPLE_TEST_BODY;
+      const abs = path.join(dir.tree, SAMPLE_TEST);
+      fs.mkdirSync(path.dirname(abs), { recursive: true });
+      fs.writeFileSync(abs, content);
+    }
+    const items = decisionItems(dir.read, dir.rel);
+    const q1 = items.find((i) => i.n === 1)!;
+    return { ...dir, text, item: q1 };
+  }
+
+  it("newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName", () => {
+    const canonical = unprovenPauseText(`Task 2 — ${SAMPLE_TEST} :: ${SAMPLE_TEST_NAME}`);
+    const missingTestName = unprovenPauseText("Task 2 — src/sample.test.ts");
+    const escapingPath = unprovenPauseText("Task 2 — ../outside.test.ts :: escapes");
+
+    expect(parseUnprovenTitle(`Task 2 — ${SAMPLE_TEST} :: ${SAMPLE_TEST_NAME}`)).toEqual({
+      task: 2,
+      test: SAMPLE_TEST,
+      testName: SAMPLE_TEST_NAME,
+    });
+    expect(parseUnprovenTitle("Task 2 — src/sample.test.ts")).toBeNull();
+    expect(parseUnprovenTitle("Task 2 — ../outside.test.ts :: escapes")).toBeNull();
+
+    expect(newPauseProblem(canonical)).toBeNull();
+    expect(newPauseProblem(missingTestName)).not.toBeNull();
+    expect(newPauseProblem(escapingPath)).not.toBeNull();
+
+    expect(itemProblem(canonical, null, 2)).toBeNull();
+    expect(itemProblem(missingTestName, null, 2)).not.toBeNull();
+    expect(itemProblem(escapingPath, null, 2)).not.toBeNull();
+  });
+
+  it("checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers", () => {
+    expect(PROVENANCE_VERSION).toBe(2);
+    const legacyText = unprovenPauseText("Task 2 — legacy unproven summary");
+    const v1 = rowDir(legacyText, [
+      startRow(true),
+      countsRow({ loop: undefined, gate: undefined, provenance: 1 }),
+      answerRow(1, "Accept — owner waived", { by: "owner" }),
+    ]);
+    expect(checkProblem(v1.read, v1.rel)).toBeNull();
+    expect(decisionItems(v1.read, v1.rel).find((i) => i.n === 1)?.decision).toBe(
+      "Accept — owner waived",
+    );
+
+    const v2 = rowDir(legacyText, [
+      startRow(true),
+      countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      answerRow(1, "Accept — owner waived", { by: "owner" }),
+    ]);
+    expect(checkProblem(v2.read, v2.rel)).not.toBeNull();
+  });
+
+  it("whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof", () => {
+    const d = unprovenDir({
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(unprovenProofCheck(d.read, d.rel, d.item)).toMatchObject({
+      eligible: true,
+      proofId: "proof-1",
+    });
+    expect(whoMayAnswer(d.read, d.rel, d.item, "Accept")).toEqual({
+      by: "manager",
+      point: "workflow:build.test-proof-equivalent",
+    });
+  });
+
+  it("whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits", () => {
+    const nullBlock = unprovenDir({
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY, { candidateBlock: null }),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(unprovenProofCheck(nullBlock.read, nullBlock.rel, nullBlock.item)).toMatchObject({
+      eligible: true,
+      proofId: "proof-1",
+    });
+    expect(whoMayAnswer(nullBlock.read, nullBlock.rel, nullBlock.item, "Accept")).toEqual({
+      by: "manager",
+      point: "workflow:build.test-proof-equivalent",
+    });
+
+    const siblingEdited = SAMPLE_TEST_BODY.replace(
+      "expect(true).toBe(true);",
+      "expect(true).toBe(true); // sibling edit",
+    );
+    const preserved = unprovenDir({
+      fileContent: siblingEdited,
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(unprovenProofCheck(preserved.read, preserved.rel, preserved.item)).toMatchObject({
+      eligible: true,
+      proofId: "proof-1",
+    });
+    expect(whoMayAnswer(preserved.read, preserved.rel, preserved.item, "Accept")).toEqual({
+      by: "manager",
+      point: "workflow:build.test-proof-equivalent",
+    });
+  });
+
+  it("whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none", () => {
+    const owner = { by: "owner", point: "workflow:build.test-exception" };
+
+    const driftedBlock = unprovenDir({
+      fileContent: SAMPLE_TEST_BODY.replace("expect(1 + 1).toBe(2);", "expect(1 + 1).toBe(3);"),
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(
+      unprovenProofCheck(driftedBlock.read, driftedBlock.rel, driftedBlock.item),
+    ).toMatchObject({
+      eligible: false,
+      cause: "block-drift",
+      nextAction: "re-run bkit tests replay",
+    });
+    expect(whoMayAnswer(driftedBlock.read, driftedBlock.rel, driftedBlock.item, "Accept")).toEqual(
+      owner,
+    );
+
+    const driftedFile = unprovenDir({
+      fileContent: `${SAMPLE_TEST_BODY}// trailing edit\n`,
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY, { candidateBlock: null }),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(unprovenProofCheck(driftedFile.read, driftedFile.rel, driftedFile.item)).toMatchObject({
+      eligible: false,
+      cause: "file-hash-drift",
+      nextAction: "re-run bkit tests replay",
+    });
+    expect(whoMayAnswer(driftedFile.read, driftedFile.rel, driftedFile.item, "Accept")).toEqual(
+      owner,
+    );
+
+    const missingProof = unprovenDir({
+      rows: [startRow(true), countsRow({ loop: undefined, gate: undefined, provenance: 2 })],
+    });
+    expect(
+      unprovenProofCheck(missingProof.read, missingProof.rel, missingProof.item),
+    ).toMatchObject({
+      eligible: false,
+      cause: "missing-proof",
+      nextAction: "escalate to --by=owner",
+    });
+    expect(whoMayAnswer(missingProof.read, missingProof.rel, missingProof.item, "Accept")).toEqual(
+      owner,
+    );
+
+    const redReplayedOnly = unprovenDir({
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY, {
+          outcome: "red-replayed",
+          reviewer: {
+            artifact: "logs/build-test-proof-1.md",
+            verdict: "REPLAY_PROVEN",
+            assertion: "asserts sum",
+            rationale: "replayed red",
+          },
+        }),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(
+      unprovenProofCheck(redReplayedOnly.read, redReplayedOnly.rel, redReplayedOnly.item),
+    ).toMatchObject({
+      eligible: false,
+      cause: "verdict-not-equivalent",
+      nextAction: "escalate to --by=owner",
+    });
+    expect(
+      whoMayAnswer(redReplayedOnly.read, redReplayedOnly.rel, redReplayedOnly.item, "Accept"),
+    ).toEqual(owner);
+
+    const missingBlockFile = unprovenDir({
+      fileContent: null,
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(
+      unprovenProofCheck(missingBlockFile.read, missingBlockFile.rel, missingBlockFile.item),
+    ).toMatchObject({
+      eligible: false,
+      cause: "block-drift",
+      nextAction: "re-run bkit tests replay",
+    });
+    expect(
+      whoMayAnswer(missingBlockFile.read, missingBlockFile.rel, missingBlockFile.item, "Accept"),
+    ).toEqual(owner);
+
+    const missingNullBlockFile = unprovenDir({
+      fileContent: null,
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY, { candidateBlock: null }),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(
+      unprovenProofCheck(
+        missingNullBlockFile.read,
+        missingNullBlockFile.rel,
+        missingNullBlockFile.item,
+      ),
+    ).toMatchObject({
+      eligible: false,
+      cause: "file-hash-drift",
+      nextAction: "re-run bkit tests replay",
+    });
+    expect(
+      whoMayAnswer(
+        missingNullBlockFile.read,
+        missingNullBlockFile.rel,
+        missingNullBlockFile.item,
+        "Accept",
+      ),
+    ).toEqual(owner);
+
+    const recNone = unprovenDir({
+      rec: "none — only the owner may waive",
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(whoMayAnswer(recNone.read, recNone.rel, recNone.item, "Accept")).toEqual(owner);
+  });
+
+  it("whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only", () => {
+    const d = unprovenDir({
+      options: ["Accept", "Stop", "Fix now"],
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(whoMayAnswer(d.read, d.rel, d.item, "Accept")).toEqual({
+      by: "manager",
+      point: "workflow:build.test-proof-equivalent",
+    });
+    expect(whoMayAnswer(d.read, d.rel, d.item, "Stop")).toEqual({
+      by: "owner",
+      point: "workflow:build.test-exception",
+    });
+    expect(whoMayAnswer(d.read, d.rel, d.item, "Fix now")).toEqual({
+      by: "owner",
+      point: "workflow:build.test-exception",
+    });
+  });
+
+  it("unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal", () => {
+    const priorRun = unprovenDir({
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-28T01:00:00Z",
+          decisionLayout: "rows",
+        },
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(unprovenProofCheck(priorRun.read, priorRun.rel, priorRun.item)).toMatchObject({
+      eligible: false,
+      cause: "missing-proof",
+      nextAction: "escalate to --by=owner",
+    });
+    expect(whoMayAnswer(priorRun.read, priorRun.rel, priorRun.item, "Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.test-exception",
+    });
+
+    const traversal = unprovenDir({
+      title: "Task 2 — ../outside.test.ts :: escapes",
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY, { test: "../outside.test.ts", testName: "escapes" }),
+        countsRow({ loop: undefined, gate: undefined, provenance: 1 }),
+      ],
+    });
+    expect(unprovenProofCheck(traversal.read, traversal.rel, traversal.item)).toMatchObject({
+      eligible: false,
+      cause: "title-unparseable",
+      nextAction: "escalate to --by=owner",
+    });
+    expect(whoMayAnswer(traversal.read, traversal.rel, traversal.item, "Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.test-exception",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index e3df1b71c..8b61ae401 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -8,6 +8,7 @@
 // nothing from the command modules, so `status.ts`, `steps.ts` and `workflows.ts` read it
 // without an import cycle.
 
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
@@ -27,8 +28,13 @@ import {
   snapshotFindings,
   type SnapshotFinding,
 } from "./review-findings.js";
-import { MANAGER_ANSWER_POINTS, OWNER_ONLY_QUESTIONS } from "../../shared/settings.js";
+import {
+  MANAGER_ANSWER_POINTS,
+  MANAGER_CONDITIONAL_POINTS,
+  OWNER_ONLY_QUESTIONS,
+} from "../../shared/settings.js";
 import { headlessRun } from "./runtime.js";
+import { blockHash, redKey, safeRelative } from "./test-identity.js";
 
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
@@ -56,6 +62,10 @@ export interface DecisionItem {
   deferred: boolean;
   /** Who wrote the answer (the row's `by`); null for an unanswered or an in-file answer. */
   by: string | null;
+  /** True when the answer is an engine-verified `by: "manager"` proof closure. */
+  verified: boolean;
+  /** `proofId` referenced by an engine-verified closure, else null. */
+  proofRef: string | null;
 }
 
 /** The deciding step of a recommendation reason: `step {n}: {why}` or `step {n} (goal: {goal}): {why}`. */
@@ -183,6 +193,8 @@ export function parseDecisionItems(text: string): DecisionItem[] {
         rejected: lineOf(part, "Rejected") !== null,
         deferred: lineOf(part, "Deferred") !== null,
         by: null,
+        verified: false,
+        proofRef: null,
       };
     });
 }
@@ -240,8 +252,11 @@ export function decisionRows(read: ReadText, rel: string, answersOf?: string): S
   );
 }
 
-/** The `provenance` a `decision-counts` row carries once the pause's recommendations name their deciding step. */
-export const PROVENANCE_VERSION = 1;
+/**
+ * The `provenance` a `decision-counts` row carries: `1` enforces deciding-step provenance on
+ * recommendations; `2` also enforces canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`).
+ */
+export const PROVENANCE_VERSION = 2;
 
 /** The value of the `workflow-started` field `decisionLayout` that marks a run whose pause answers are rows. */
 export const DECISION_LAYOUT = "rows";
@@ -332,6 +347,8 @@ function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly
           rejected: false,
           deferred: false,
           by: null,
+          verified: false,
+          proofRef: null,
         },
   );
   const loop = counts?.loop;
@@ -353,6 +370,8 @@ function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly
       rejected: false,
       deferred: false,
       by: null,
+      verified: false,
+      proofRef: null,
     });
   }
   items.sort((a, b) => a.n - b.n);
@@ -378,6 +397,8 @@ function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly
       deferred: a.deferred !== undefined && a.deferred !== false,
       by: typeof a.by === "string" ? a.by : null,
       fixTask: fixTaskOf(a.fixTask === undefined ? null : String(a.fixTask)),
+      verified: a.verified === true,
+      proofRef: typeof a.proofRef === "string" ? a.proofRef : null,
     };
   });
   const out = { ...header };
@@ -478,17 +499,48 @@ function stepProblem(part: string, q: string): string | null {
     : `${q}: the Recommended: line ${problem}; write "Recommended: A) {name} — step {n}: {why}"`;
 }
 
+/** Parsed canonical `UNPROVEN` item title (`Task {N} — {test} :: {testName}`). */
+export interface ParsedUnprovenTitle {
+  task: number;
+  test: string;
+  testName: string;
+}
+
+const UNPROVEN_TITLE_RE = /^Task ([1-9][0-9]*) — (.+?) :: (.+)$/;
+
+/** Parse a canonical `UNPROVEN` item title (`Task {N} — {test} :: {testName}`) with a safe repo-relative path. */
+export function parseUnprovenTitle(title: string): ParsedUnprovenTitle | null {
+  const m = UNPROVEN_TITLE_RE.exec(title.trim());
+  if (m === null) return null;
+  const test = safeRelative(m[2]!.trim());
+  const testName = m[3]!.trim();
+  if (test === null || testName === "") return null;
+  return { task: Number(m[1]), test, testName };
+}
+
+function unprovenTitleProblem(part: string, q: string): string | null {
+  const title = /^\*\*Q\d+ — (.+?):\*\*/.exec(part)?.[1] ?? "";
+  return parseUnprovenTitle(title) !== null
+    ? null
+    : `${q}: UNPROVEN item title must follow "Task {N} — {test} :: {testName}" with a repo-relative test path`;
+}
+
 /**
- * The first deciding-step fault among a new decision file's questions, or null: `decisions counts`
- * runs it before it registers a pause no `decision-counts` row names yet.
+ * The first deciding-step or canonical-title fault among a new decision file's questions, or null:
+ * `decisions counts` runs it before it registers a pause no `decision-counts` row names yet.
  */
 export function newPauseProblem(text: string): string | null {
   const questionHeader = (decisionHeader(text).Question ?? "").trim();
   if (questionHeader === "UNSETTLED" || questionHeader === "CHECK_HARM") return null;
   for (const part of text.split(ITEM_SPLIT).slice(1)) {
     const n = /^\*\*Q(\d+) — /.exec(part)?.[1] ?? "0";
-    const problem = stepProblem(part, `Q${n}`);
+    const q = `Q${n}`;
+    const problem = stepProblem(part, q);
     if (problem !== null) return problem;
+    if (questionHeader === "UNPROVEN") {
+      const titleProblem = unprovenTitleProblem(part, q);
+      if (titleProblem !== null) return titleProblem;
+    }
   }
   return null;
 }
@@ -498,14 +550,15 @@ export function newPauseProblem(text: string): string | null {
  * lettered options in order (`A) {name} — {effect}`), a `Recommended:` line that names one of
  * them (or `none` for a hard blocker) and a `Default if unanswered:` line; no number repeats; and
  * `Q1` is the engine's when the `decision-counts` row holds the loop question, and the questions
- * start at `Q1` when it holds none. `strict` (a pause registered with `provenance`) also needs each
- * recommended option's reason to name the `Decision order` step that decided it (`splitReason`).
+ * start at `Q1` when it holds none. `strict` (`boolean` or numeric `provenance` level) enforces
+ * deciding-step provenance at `>= 1` and canonical `UNPROVEN` titles at `>= 2`.
  */
 export function itemProblem(
   text: string,
   loop: { options: string[] } | null,
-  strict = false,
+  strict: boolean | number = false,
 ): string | null {
+  const provenance = typeof strict === "number" ? strict : strict ? PROVENANCE_VERSION : 0;
   const seen = new Set<number>();
   const engineHasLoop = loop !== null;
   for (const name of ["Status", "Source changed", "Gate"]) {
@@ -569,11 +622,15 @@ export function itemProblem(
         return `${q}: ${questionHeader} pauses are owner-only hard blockers and must omit Recommended: or write "Recommended: none — {why}"`;
       if (!isHardBlocker(recName, names) && !names.includes(recName))
         return `${q}: the recommended option "${recName}" is not one of its options`;
-      if (strict) {
+      if (provenance >= 1) {
         const stepless = stepProblem(part, q);
         if (stepless !== null) return stepless;
       }
     }
+    if (provenance >= 2 && questionHeader === "UNPROVEN") {
+      const titleProblem = unprovenTitleProblem(part, q);
+      if (titleProblem !== null) return titleProblem;
+    }
     if (!/^Default if unanswered:[ \t]*\S/m.test(part))
       return `${q} has no Default if unanswered: line`;
   }
@@ -601,7 +658,7 @@ export function checkProblem(read: ReadText, rel: string): string | null {
   return itemProblem(
     read(rel) ?? "",
     counts.loop ?? null,
-    counts.provenance === PROVENANCE_VERSION,
+    typeof counts.provenance === "number" ? counts.provenance : 0,
   );
 }
 
@@ -1230,12 +1287,126 @@ export interface WhoMayAnswer {
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 
+/** Closed cause enum for why an `UNPROVEN` item cannot be closed under `workflow:build.test-proof-equivalent`. */
+export type TestProofRefusalCause =
+  | "missing-proof"
+  | "verdict-not-equivalent"
+  | "blob-drift"
+  | "block-drift"
+  | "file-hash-drift"
+  | "title-unparseable";
+
+/** Next-action hint paired with each `TestProofRefusalCause`. */
+export type TestProofNextAction = "re-run bkit tests replay" | "escalate to --by=owner";
+
+/** Result of checking whether an `UNPROVEN` item has a live hash-matched `history-equivalent` proof. */
+export type UnprovenProofResult =
+  | {
+      eligible: true;
+      proofId: string;
+      task: number;
+      test: string;
+      testName: string;
+      candidateBlob: string;
+      candidateFileSha256: string;
+      candidateBlock: string | null;
+      reviewerSummary: string;
+    }
+  | {
+      eligible: false;
+      cause: TestProofRefusalCause;
+      nextAction: TestProofNextAction;
+    };
+
+/**
+ * Pure check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
+ * `test-proof` row whose live `candidateBlock` (or UTF-8 `candidateFileSha256` when
+ * `candidateBlock` is null) still matches `read(test)`. Fails closed on any gap or drift.
+ */
+export function unprovenProofCheck(
+  read: ReadText,
+  rel: string,
+  item: DecisionItem,
+): UnprovenProofResult {
+  const parsed = parseUnprovenTitle(item.title);
+  if (parsed === null) {
+    return { eligible: false, cause: "title-unparseable", nextAction: "escalate to --by=owner" };
+  }
+  const wantKey = redKey(parsed.task, parsed.test, parsed.testName);
+  const rows = activeRunRows(statusRowsBeside(read, rel), "build");
+  let match: StatusRow | undefined;
+  for (const r of rows) {
+    if (r.type !== "test-proof") continue;
+    if (typeof r.task !== "number" || typeof r.test !== "string" || typeof r.testName !== "string")
+      continue;
+    const rowTest = safeRelative(r.test);
+    if (rowTest === null) continue;
+    if (redKey(r.task, rowTest, r.testName) === wantKey) match = r;
+  }
+  if (match === undefined) {
+    return { eligible: false, cause: "missing-proof", nextAction: "escalate to --by=owner" };
+  }
+  const reviewer =
+    match.reviewer !== null && typeof match.reviewer === "object" && !Array.isArray(match.reviewer)
+      ? (match.reviewer as Record<string, unknown>)
+      : null;
+  const candidateBlock =
+    match.candidateBlock === null
+      ? null
+      : typeof match.candidateBlock === "string"
+        ? match.candidateBlock
+        : undefined;
+  if (
+    match.outcome !== "history-equivalent" ||
+    match.candidatePassed !== true ||
+    reviewer?.verdict !== "HISTORY_EQUIVALENT" ||
+    typeof match.proofId !== "string" ||
+    match.proofId.trim() === "" ||
+    typeof match.candidateBlob !== "string" ||
+    typeof match.candidateFileSha256 !== "string" ||
+    candidateBlock === undefined
+  ) {
+    return {
+      eligible: false,
+      cause: "verdict-not-equivalent",
+      nextAction: "escalate to --by=owner",
+    };
+  }
+  const live = read(parsed.test);
+  if (candidateBlock !== null) {
+    if (live === null || blockHash(live, parsed.testName) !== candidateBlock) {
+      return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
+    }
+  } else {
+    const liveSha = live === null ? null : createHash("sha256").update(live, "utf-8").digest("hex");
+    if (liveSha !== match.candidateFileSha256) {
+      return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
+    }
+  }
+  const assertion = typeof reviewer.assertion === "string" ? reviewer.assertion.trim() : "";
+  const rationale = typeof reviewer.rationale === "string" ? reviewer.rationale.trim() : "";
+  const reviewerSummary =
+    [assertion, rationale].filter(Boolean).join(" — ") || "history-equivalent";
+  return {
+    eligible: true,
+    proofId: match.proofId,
+    task: parsed.task,
+    test: parsed.test,
+    testName: parsed.testName,
+    candidateBlob: match.candidateBlob,
+    candidateFileSha256: match.candidateFileSha256,
+    candidateBlock,
+    reviewerSummary,
+  };
+}
+
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
  * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
- * pause go to the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an
- * owner-only pause question, an unknown question and a challenge finding the manager may not
- * accept go to the owner.
+ * pause go to the manager; an `UNPROVEN` `Accept` backed by a live hash-matched
+ * `history-equivalent` proof goes to the manager under `workflow:build.test-proof-equivalent`;
+ * accepting a gap, a hard blocker, a `Sensitive files` item, an owner-only pause question, an
+ * unknown question and a challenge finding the manager may not accept go to the owner.
  */
 export function whoMayAnswer(
   read: ReadText,
@@ -1246,7 +1417,17 @@ export function whoMayAnswer(
   const folded = foldDecision(read, rel);
   const { Question: question = "", From: from = "", Plan: plan = "" } = folded.header;
   const ownerOnly = (OWNER_ONLY_QUESTIONS as Record<string, string>)[question];
-  if (ownerOnly !== undefined) return { by: "owner", point: ownerOnly };
+  if (ownerOnly !== undefined) {
+    if (
+      question === "UNPROVEN" &&
+      item.recommended !== null &&
+      bareName(option.trim()) === "Accept" &&
+      unprovenProofCheck(read, rel, item).eligible
+    ) {
+      return { by: "manager", point: MANAGER_CONDITIONAL_POINTS.UNPROVEN };
+    }
+    return { by: "owner", point: ownerOnly };
+  }
   const entry = (MANAGER_ANSWER_POINTS as Record<string, string | Record<string, string>>)[
     question
   ];
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index bd05417d6..a4dfdd9f8 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -36,6 +36,9 @@ describe("refOf", () => {
   });
 });
 
+const decisionsSection = (md: string) =>
+  md.split("## Decisions Taken Without You\n")[1]?.split("\n## ")[0] ?? "";
+
 describe("buildSummary", () => {
   /** A plan whose one task is ticked. */
   const donePlan = [
@@ -3543,9 +3546,6 @@ describe("buildSummary", () => {
       artifacts: [PLAN_DEC],
     };
 
-    const decisionsSection = (md: string) =>
-      md.split("## Decisions Taken Without You\n")[1]?.split("\n## ")[0] ?? "";
-
     it("holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists", () => {
       const s = buildSummary(
         input({
@@ -4757,4 +4757,87 @@ describe("buildSummary", () => {
     ).markdown;
     expect(cleanMd).not.toContain("## Test Proofs");
   });
+
+  it("buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed", () => {
+    const logDir = "docs/plans/202612/logs/1370-managed-run-history";
+    const decRel = `${logDir}/build-decision-1-1.md`;
+    const decText = [
+      "Question: UNPROVEN",
+      "From: tests",
+      "Group: 1",
+      "",
+      "**Q1 — Task 2 — src/sample.test.ts :: handles edge case:** Unproven test after replay. Accept it?",
+      "A) Accept — accept the verified test proof",
+      "B) Stop — stop and hand over",
+      "Recommended: A) Accept — step 3: reviewer verified history equivalence",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const headlessChoice = {
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-28T00:02:00Z",
+      file: decRel,
+      q: 1,
+      answer:
+        "Accept (assumed) — reviewer verified history equivalence (no owner, GITHUB_ACTION, 2026-12-28)",
+      by: "worker",
+      assumed: true,
+      runtime: "GITHUB_ACTION",
+      point: "build.verify",
+      why: "headless",
+      question: "Task 2 — src/sample.test.ts :: handles edge case",
+      chose: "A) Accept",
+      reason: "reviewer verified history equivalence",
+    };
+    const verifiedManager = {
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-28T00:05:00Z",
+      file: decRel,
+      q: 1,
+      answer: "Accept (verified) — history equivalent proof verified (manager, LOCAL, 2026-12-28)",
+      by: "manager",
+      why: "managed-run",
+      point: "workflow:build.test-proof-equivalent",
+      verified: true,
+      assumed: false,
+      proofRef: "proof-1",
+    };
+    const statusRows = [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-28T00:00:00Z",
+        decisionLayout: "rows",
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-28T00:01:00Z",
+        file: decRel,
+        provenance: 2,
+      },
+      headlessChoice,
+      verifiedManager,
+    ];
+    const read = reader({
+      [decRel]: decText,
+      [`${logDir}/status.jsonl`]: statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+    });
+
+    const shipRes = buildSummary(
+      input({
+        workflow: "ship",
+        featureRows: [headlessChoice],
+        decisionFiles: [decRel],
+        read,
+      }),
+    );
+    expect(shipRes.verdict).toBe("PASS");
+    expect(shipRes.reasons).toEqual([]);
+    const section = decisionsSection(shipRes.markdown);
+    expect(section).toContain("Verified by manager (test proof).");
+    expect(section).not.toContain("state unknown");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 9ceeb4867..869cddb0f 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -469,6 +469,7 @@ function stateAtShip(
   if (item.decision === null)
     return `state unknown (no answer settles Q${String(row.q)} in ${file})`;
   if (isOwnerAccepted(item)) return "Confirmed by you at ship.";
+  if (!item.assumed && item.verified) return "Verified by manager (test proof).";
   if (!item.assumed && item.by === "owner")
     return item.deferred
       ? "Not confirmed at ship, written as a needs-decision deferral."
@@ -870,7 +871,7 @@ export function buildSummary(input: SummaryInput): Summary {
           return decisionItems(read, rel)
             .filter(
               (i) =>
-                (i.assumed || (hadAssumed.has(i.n) && !isOwnerAccepted(i))) &&
+                (i.assumed || (hadAssumed.has(i.n) && !isOwnerAccepted(i) && !i.verified)) &&
                 !(i.n === 1 && suppressedPlan.has(rel)),
             )
             .map((i) => ({ rel, item: i }));
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 465a704df..03bd1f5c1 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -954,6 +954,10 @@ export type DecisionAnswerRow = {
   /** The `Decision order` step (1-6) that picked the answer, and the goal at step 6. */
   step?: number;
   goal?: string;
+  /** True only on engine-verified `by: "manager"` closures (e.g. `workflow:build.test-proof-equivalent`). */
+  verified?: boolean;
+  /** `proofId` of the matching live-verified `test-proof` row in `status.jsonl`. */
+  proofRef?: string;
 } & Record<string, unknown>;
 
 /** One choice made without asking the owner. A `decisions record` row has no decision file, `q` or `answer`; a `decisions apply --by=worker` row adds these fields to its `file`, `q` and `answer` and has no `artifact`. */
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 905d965be..501070db7 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -216,12 +216,12 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
    - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran; loop pauses add `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (`--group={GROUP}` for verify); else empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -240,6 +240,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
@@ -252,7 +253,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Show word for word: `PAUSE_SHOW`, each unanswered or `flag` item's options, `Recommended:`, `Default if unanswered:`, reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
    - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -285,6 +286,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+   - **Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
@@ -1210,7 +1212,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
-   The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+   `## Documentation Warnings` lists each unfilled project document's path and state (`missing|empty|starter`), advisory only (changes no verdict); show it in the final return.
 3. Finish:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-summary.md --number=15 --post --title=Summary --link-ref={BRANCH} --comment-body --message="chore({FID}): summary"
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index d6dc02626..d9a1925e1 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -117,6 +117,11 @@ export const OWNER_ONLY_QUESTIONS = {
   CHANGED_TESTS: "workflow:build.test-exception",
 } as const;
 
+/** Conditional Group 2 build pause authority points unlocked only when live engine proof checks pass. */
+export const MANAGER_CONDITIONAL_POINTS = {
+  UNPROVEN: "workflow:build.test-proof-equivalent",
+} as const;
+
 /** Points where an orchestrator settles open questions by `Decision order` before close. */
 export const SETTLE_POINTS = ["design.questions", "plan.questions"] as const;
 export type SettlePoint = (typeof SETTLE_POINTS)[number];
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 4f6074979..66fc44081 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -244,12 +244,12 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
    - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran; loop pauses add `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (`--group={GROUP}` for verify); else empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -268,6 +268,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
@@ -280,7 +281,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Show word for word: `PAUSE_SHOW`, each unanswered or `flag` item's options, `Recommended:`, `Default if unanswered:`, reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
    - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -313,6 +314,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+   - **Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
@@ -1303,7 +1305,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
-   The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+   `## Documentation Warnings` lists each unfilled project document's path and state (`missing|empty|starter`), advisory only (changes no verdict); show it in the final return.
 3. Finish:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-summary.md --number=15 --post --title=Summary --link-ref={BRANCH} --comment-body --message="chore({FID}): summary"
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b894da498..19d9589f2 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -598,3 +598,7 @@
 {"schema":3,"ts":1798343865858,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":8,"lastConfirmed":1798343865858}
 {"schema":3,"ts":1798344220738,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":7,"lastConfirmed":1798344220738}
 {"schema":3,"ts":1798416051984,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":41,"lastConfirmed":1798416051984}
+{"schema":3,"ts":1798426907241,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":37,"lastConfirmed":1798426907241}
+{"schema":3,"ts":1798427294634,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":38,"lastConfirmed":1798427294634}
+{"schema":3,"ts":1798427817043,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":39,"lastConfirmed":1798427817043}
+{"schema":3,"ts":1798428215515,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":40,"lastConfirmed":1798428215515}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index fede1f6c2..c3a9ff719 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1270,7 +1270,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:526`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:528`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:219`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -3450,7 +3450,7 @@ Write `{{workflow}}-summary.md` from this run's status rows{{inputs?}}:
 
 - workflow: where-used
 - tags: review-docs-first
-- carriers: workflow all except `bkit-auto`
+- carriers: workflow all except `bkit-auto`, `bkit-build`
 
 ```text
 The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
@@ -11089,7 +11089,7 @@ Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}
 **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
 **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
 **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
-**If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+**If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
 **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
 **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 Check a red gate against the base commit, before the file exists. **If** `GATE_VERDICT` = FAIL **or** `PAUSE_QUESTION` = `TESTS_LOOP` → set `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`, `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10, or `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log` otherwise:
@@ -11097,6 +11097,7 @@ One question per item, in item order, from `Q2` when the pause has a loop (`PAUS
 Offer only the file's options; NEVER add one.
 `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
 Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
+**If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
 **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
 **Else** → take each recommendation:
 Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
@@ -11123,6 +11124,7 @@ Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {
 **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
 The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
 **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+**Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
 **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
 **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
 **Fix now**:
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index fed679a32..329fafdd5 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -461,6 +461,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 
 - `decision-answer.by` holds `owner`, `manager`, `worker`, and `ship` from `decisions pending --defer`; it says who decided.
 - `decision-answer.why` holds a fixed set (`ask:false|headless|settled|rerun|managed-run`) and says how. A re-run row says `by: manager` in a bound managed run, else `by: owner`.
+- `decision-answer.verified` (optional `true`) and `decision-answer.proofRef` (optional `proofId` string) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`), skipped by `bkit decisions pending`.
 - Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/version b/.bkit/version
index 0c81efd00..bbb180665 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "5034905257c72e76f7ff64b423810c0152d5217e9dc564a56a6a3c0439c6eaf3",
-    ".claude/commands/bkit-build.md": "53fda820ea80f31899b868542563c0bb15e3a8ee4d154181e521d97031b4c931",
+    ".claude/commands/bkit-build.md": "f050b4d504209c074de433b1743368af3916308f89b00903b9bc066239100965",
     ".claude/commands/bkit-debug.md": "1b202dd56da7723281cb06d3719976598ced39f780dcee90a9754b149654eb3d",
     ".claude/commands/bkit-design.md": "1948235fd29025fc0877fe9ea5ede518e1940bb5ce813e71d20762fa612e6d59",
     ".claude/commands/bkit-plan.md": "74103f7a6548fd0d58bb33e57975e99fc9b026d57bece12dba4411201ef63e3c",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "59f50f4ffcd13d04cb81b34a7ea6cd4b6468df5f91d2c37e7e8a11ea9b6428f6",
-    ".cursor/commands/bkit-build.md": "1a932d29278be03e8fc81a6bc4fa21468de6f7936664a15279faecd5fe3f463f",
+    ".cursor/commands/bkit-build.md": "14a75b9072424601f6db18c02bbec3d9d5d33ef950efec4fb833fbe4febf5c5c",
     ".cursor/commands/bkit-debug.md": "9ab0b5940221a9854c7313e54bf2ff40ab990018319bd28403c6aa47f8064f1a",
     ".cursor/commands/bkit-design.md": "ab214b662e96b14ffbc30230531b2332155a61485fd0fc8168b0e6ec0ad89166",
     ".cursor/commands/bkit-plan.md": "9deadda2824449b443a9eeb63afdaa0d2851cd4ff310b7d58852e1ba4d114b41",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "8a139f1e2dfc23b3505b30d992b366e5a0681292454eda7295b942d021b0071d",
-    ".opencode/commands/bkit-build.md": "8575dab1840ab452fe2e2510d512bf6921946e1a6462de6cb2161835fbb3c6db",
+    ".opencode/commands/bkit-build.md": "f32b4577644f8e6a64fbd9909d2d587d030096b8cb2132ebc3e88d32616668a4",
     ".opencode/commands/bkit-debug.md": "694908b283f7f7edd19b77eeefba2c427b141f785527e0de696ef20ae9ebb955",
     ".opencode/commands/bkit-design.md": "9f0b615a0b12e0b4090cb4702c873dc1d98068c30ac0909d3d70f3d141176e8f",
     ".opencode/commands/bkit-plan.md": "4168726f73967e3fa5289daae3c0a8c0fddf32c2dc7d9cc43d12e490afd3425c",
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "a59841865e0ba0a7af36073157b0fe15b65d75fceb98288301187f55a5ec558e",
-    ".bkit/jsonl.md": "e0c10b2601d518360e0bc7cc83de9e966b87e16bc5233b9923fcd1f3f69c5609",
+    ".bkit/jsonl.md": "7d5d36a2217322d9af0910aa09f92ed67e750a02c9f0d97b47ae1004116041bd",
     ".bkit/providers.md": "5896c5479050a6563912f8ce24890e847ae5cf847ed6afc46293f68f03d5a76a",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "df962425b1e817b1e39b5f0abc03c6ea360bfd2f5ea51145b1daaed458a22adf",
+    ".bkit/workflows.md": "4facb33aeaaa301cffc82365ef582c4a3386d8c477b124cf366a6ce70e4ffc22",
     ".bkit/README.md": "ddf5961ac67edfd456b5a1b35e80950bf58c7a717eae17fe322ac1ed1e345620",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5e9b9b41a1d9c027cf5332f78f21bc2d0d7b4f3af3aad354a64de4067b7c90d4",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index caaefe5f3..1cd6d29b4 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -312,8 +312,8 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
-| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?, verified?, proofRef?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
@@ -1019,7 +1019,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). When `unproven` is non-empty, the summary step automatically runs `bkit tests replay` against each originating task's isolated pre-fix `groupStartSha`, invokes `@bkit-build-test-proof` once on the fenced `build-unproven-evidence-{RUN}.md` packet, commits verified `test-proof` rows (`bkit tests replay --apply`) and artifacts (`steps finish --step=build-test-proof`), and re-runs `bkit tests green` so `red-replayed` tests clear automatically with no `TEST EXCEPTION`. Any remaining `unproven` tests enter one pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
+- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). When `unproven` is non-empty, the summary step automatically runs `bkit tests replay` against each originating task's isolated pre-fix `groupStartSha`, invokes `@bkit-build-test-proof` once on the fenced `build-unproven-evidence-{RUN}.md` packet, commits verified `test-proof` rows (`bkit tests replay --apply`) and artifacts (`steps finish --step=build-test-proof`), and re-runs `bkit tests green` so `red-replayed` tests clear automatically with no `TEST EXCEPTION`. Any remaining `unproven` tests enter one pause, `Question: UNPROVEN`, one item per test titled `Task {N} — {test} :: {testName}`, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Attended `UNPROVEN` pauses skip `decisions apply --by=worker` (`build.verify.ask: false` never auto-stamps them). In an active bound managed run, `decisions apply --by=manager` closes live hash-matched `history-equivalent` items under conditional Group 2 `workflow:build.test-proof-equivalent` (`verified: true`, `assumed: false`, `proofRef`, `Accept (verified)`, no `TEST EXCEPTION`, skipped by `/bkit-ship`), while waivers, unprovable or drifted items, and standalone runs remain owner-only (`workflow:build.test-exception`, `TEST EXCEPTION`). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `worker`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` reports it and writes a `needs-decision` deferral without asking (§ `/bkit-ship`, List and Defer Assumed Items).
@@ -1122,6 +1122,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `ask:debug.fix` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug fix loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers fix-loop continuation or stop routing as an assumption. |
 | `ask:debug.soak` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug soak loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers soak-loop continuation or stop routing as an assumption. |
 | `ask:ship.merge` | `.bkit/core/workflows/bkit-ship.md` § Merge Gate | Merge-retry allowance pause when limit is used up (`owner-pause` `reason=merge`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers integration-branch merge retries while `main` merges stay Group 4. |
+| `workflow:build.test-proof-equivalent` | `.bkit/core/workflows/bkit-build.md` § Decision Pause (`UNPROVEN`) | Conditional `UNPROVEN` `Accept` backed by a live hash-matched active-run `history-equivalent` `test-proof` row | `2` | `decision-answer` with `by: manager`, `verified: true`, `assumed: false`, `proofRef`, `step`, and `goal` | Closes verified history-equivalence gaps without a `TEST EXCEPTION` or ship deferral while waivers and drifted items fail closed to Group 4 `workflow:build.test-exception`. |
 | `workflow:debug.foreign-path` | `.bkit/core/workflows/bkit-debug.md` § Foreign path | Unexpected dirty path pause (`owner-pause` `reason=foreign-path`) | `2` | `owner-answer` or `directed-*` with `by: manager` | Manager triages parallel-worker dirty paths in a managed run and escalates foreign human edits to the owner. |
 | `workflow:debug.ci-run` | `.bkit/core/workflows/bkit-debug.md` § Step 2 — Worktree Setup | Post-status CI run selection pause (`Q1 — CI run`, `owner-pause` `reason=decision`) | `2` | `owner-answer` with `by: manager` | Manager picks the intended failing CI run for a bound debug worker. |
 | `workflow:startup.pre-status` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Step 1 | Pre-status startup issue or branch disambiguation (`exit 3`, `exit 8`, `exit 9`, `Q1 — Branch`) | `2` | `owner-answer` with `by: manager` once the status log starts | Manager supplies the exact issue or branch reference for a worker it dispatched. |
@@ -1961,7 +1962,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **Compaction window, `package.json` `bkit.providers.autoCompactWindow`:** whole number from 100,000 to 1,000,000 tokens (default `400000`). Drives the `autoCompactWindow` frontmatter key on rendered Claude `bkit-*` subagent files and the `compaction-window` setup tip. Any other value falls back to `400000`, and `bkit check` reports advisory `bkit-auto-compact-window-invalid`.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
-- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship reports and defers any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
+- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks once about all of them (§ Decision Pause, `UNPROVEN`) using canonical `Task {N} — {test} :: {testName}` titles. In an active bound managed run, live hash-matched `history-equivalent` items close as `Accept (verified)` (`workflow:build.test-proof-equivalent`, no `TEST EXCEPTION`, skipped by ship); owner waivers and standalone runs write a `TEST EXCEPTION` committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit. Ship reports and defers any accepted headless.
 - **TEST EXCEPTION:** the only way out. A `**TEST EXCEPTION:**` field inside the task's block in the plan the build reads, tests named as in `TEST FIRST`, committed alone — by the human, or by the build orchestrator ONLY after explicit human approval in a Decision Pause. `tests green` blames the field's lines: honoured only when all are committed and their last commit does not touch the run's `status.jsonl`. Every workflow step commit writes it, so a line riding a step commit is refused. Subagents never commit; one breaking that rule with a commit of the plan alone would pass this check. The tests step writes no test the field names and the red skips them, so a re-run reaches the audit. Honoured → the named tests leave the `unproven` list for the report's cleared list. A named test whose file exists must still pass, so its `not-green` never clears. A named test whose file was never written clears its pass check too, and the cleared list names it as an unwritten test. Refused → report says why; the tests stay `unproven`. A task whose only test field is a `TEST EXCEPTION` (no `TEST FIRST`) gets the same blame check: honoured → its test-first check clears; refused → one `exception-refused` gap, `Fixable: false`, so verify fails and the build reaches the Decision Pause. A plain `TEST FIRST: n/a — {reason}` is not blamed. An issue's `TEST EXCEPTION` = a request: the repo can be public, so an issue author is not necessarily the owner; convert and plan-generate copy it word for word and never write their own, the copy rides their step commit and is refused, and the owner's Decision Pause Accept rewrites it with the owner's reason and date in a plan-alone commit.
 - **Already landed:** a planned test that passes before the group's code exists, with a `PASSES — TASK N: {file} {name}: {reason}` line in the tests step's log, is recorded `passed-accepted` with that reason; `tests green` lists it under `Already landed` and raises no gap, and execute logs its task `DONE — already landed` when `DONE WHEN` already holds. A pass with no such line is `vacuous` (or `updated`, for an existing test the tests step changed): for `vacuous` the tests step is re-asked once, then the test stays `unproven` until Step 15.
 - **Not enforced, never silent:** no `bkit:test:file` → `tests red` exits 3 and records the blobs with `enforced` false, `tests green` exits 0 with `Enforced: false` and the reason; verify notes it. No plan file, or a plan with no task markers → exit 1, `Enforced: false`, reason `this plan has no task markers; run /bkit-build again to convert it`: an old-format plan is never passed unaudited; `bkit check` lists such plans of unshipped FIDs as advisory `plan-task-markers-missing`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index ba740e3b1..d93a8b5c3 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -225,12 +225,12 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
    - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran; loop pauses add `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (`--group={GROUP}` for verify); else empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -249,6 +249,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
@@ -261,7 +262,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Show word for word: `PAUSE_SHOW`, each unanswered or `flag` item's options, `Recommended:`, `Default if unanswered:`, reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
    - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -294,6 +295,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+   - **Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
@@ -1259,7 +1261,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
-   The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+   `## Documentation Warnings` lists each unfilled project document's path and state (`missing|empty|starter`), advisory only (changes no verdict); show it in the final return.
 3. Finish:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-summary.md --number=15 --post --title=Summary --link-ref={BRANCH} --comment-body --message="chore({FID}): summary"
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index b2bba022b..7cd87f597 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -224,12 +224,12 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
    - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran; loop pauses add `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (`--group={GROUP}` for verify); else empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -248,6 +248,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
@@ -260,7 +261,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Show word for word: `PAUSE_SHOW`, each unanswered or `flag` item's options, `Recommended:`, `Default if unanswered:`, reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
    - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -293,6 +294,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+   - **Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
@@ -1258,7 +1260,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
-   The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+   `## Documentation Warnings` lists each unfilled project document's path and state (`missing|empty|starter`), advisory only (changes no verdict); show it in the final return.
 3. Finish:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-summary.md --number=15 --post --title=Summary --link-ref={BRANCH} --comment-body --message="chore({FID}): summary"
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index a39e9b828..ffd082829 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -228,12 +228,12 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` → one item per `UNPROVEN_TESTS` entry titled `Task {task} — {test} :: {name}`, options `Accept`, `Stop`, recommended `Accept`; end `Accept it? Write reason; owner waivers write TEST EXCEPTION.`
    - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran; loop pauses add `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (`--group={GROUP}` for verify); else empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -252,6 +252,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
+   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → step 4 if unanswered or `flag` items remain, else step 5.
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
@@ -264,7 +265,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Show word for word: `PAUSE_SHOW`, each unanswered or `flag` item's options, `Recommended:`, `Default if unanswered:`, reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
    - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -297,6 +298,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+   - **Accept (verified)** → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`; ship skips it.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
@@ -1262,7 +1264,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
-   The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+   `## Documentation Warnings` lists each unfilled project document's path and state (`missing|empty|starter`), advisory only (changes no verdict); show it in the final return.
 3. Finish:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-summary.md --number=15 --post --title=Summary --link-ref={BRANCH} --comment-body --message="chore({FID}): summary"
diff --git a/DETAILS.md b/DETAILS.md
index fa46ae898..b7df316a2 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,16 +349,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2927 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2938 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>327 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>328 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|655| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|573| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index aeb1704e0..ffeecbd97 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -28,6 +28,7 @@
 // assumed items with `pending`; the owner confirms each (`apply --by=owner --confirm`, which
 // writes the real acceptance) or rejects it, and `pending --defer` writes one `needs-decision`
 // deferral per item nobody confirmed.
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
@@ -37,12 +38,13 @@ import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../li
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
+import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofCheck, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
-import { readBkitConfig, SETTLE_POINTS, } from "../../shared/settings.js";
+import { blockHash, resolveContainedPath } from "./test-identity.js";
+import { MANAGER_CONDITIONAL_POINTS, OWNER_ONLY_QUESTIONS, readBkitConfig, SETTLE_POINTS, } from "../../shared/settings.js";
 /** Exit code: `apply --by=worker` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 /** Exit code: `apply --by=manager` was given an answer only the owner may give; nothing was written. */
@@ -184,6 +186,59 @@ function debugLoopQuestion(ctx, loop) {
 }
 /** Hosts a run's `host` file may name; `codex` takes the `npx` owner command form, the other four the quoted bkit path. */
 const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"];
+const gitBlobSha = (buf) => createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
+const sha256Hex = (buf) => createHash("sha256").update(buf).digest("hex");
+/**
+ * Containment-first on-disk live hash check for an `UNPROVEN` item's active-run `history-equivalent`
+ * proof: resolves the test path inside `top` via `resolveContainedPath` before reading any file
+ * bytes, checks `blockHash` when `candidateBlock` is non-null, and checks `gitBlobSha` before
+ * `sha256Hex` when `candidateBlock` is null.
+ */
+function verifyUnprovenProofOnDisk(top, file, item) {
+    const statusFile = path.join(path.dirname(file), "status.jsonl");
+    const containedRead = (rel) => {
+        if (rel === file || rel === statusFile)
+            return readIf(rel);
+        const abs = resolveContainedPath(top, rel);
+        return abs === null ? null : readIf(abs);
+    };
+    const base = unprovenProofCheck(containedRead, file, item);
+    if (!base.eligible)
+        return base;
+    const abs = resolveContainedPath(top, base.test);
+    if (abs === null) {
+        return {
+            eligible: false,
+            cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
+            nextAction: "re-run bkit tests replay",
+        };
+    }
+    let buf;
+    try {
+        buf = fs.readFileSync(abs);
+    }
+    catch {
+        return {
+            eligible: false,
+            cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
+            nextAction: "re-run bkit tests replay",
+        };
+    }
+    if (base.candidateBlock !== null) {
+        if (blockHash(buf.toString("utf-8"), base.testName) !== base.candidateBlock) {
+            return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
+        }
+    }
+    else {
+        if (gitBlobSha(buf) !== base.candidateBlob) {
+            return { eligible: false, cause: "blob-drift", nextAction: "re-run bkit tests replay" };
+        }
+        if (sha256Hex(buf) !== base.candidateFileSha256) {
+            return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
+        }
+    }
+    return base;
+}
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
  * question the options each side may answer, then the manager command and the owner command in the
@@ -200,14 +255,26 @@ function whoMayAnswerParts(file) {
         return none;
     const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
     const readAt = (rel) => readIf(path.resolve(top, rel));
+    const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
     const lines = ["Who may answer:"];
     for (const it of items) {
         const manager = [];
         const owner = [];
         let ownerPoint = "";
+        const unprovenProof = questionHeader === "UNPROVEN" ? verifyUnprovenProofOnDisk(top, file, it) : null;
         it.options.forEach((option, i) => {
-            const who = whoMayAnswer(readAt, file, it, option);
             const label = `${letterAt(i)}) ${option}`;
+            if (unprovenProof !== null) {
+                if (it.recommended !== null && option === "Accept" && unprovenProof.eligible) {
+                    manager.push(`${label} (verified proof ${unprovenProof.proofId}: ${unprovenProof.reviewerSummary})`);
+                }
+                else {
+                    owner.push(label);
+                    ownerPoint = OWNER_ONLY_QUESTIONS.UNPROVEN;
+                }
+                return;
+            }
+            const who = whoMayAnswer(readAt, file, it, option);
             if (who.by === "manager")
                 manager.push(label);
             else {
@@ -215,10 +282,17 @@ function whoMayAnswerParts(file) {
                 ownerPoint = who.point;
             }
         });
-        if (manager.length === 0)
-            lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
-        else
+        if (manager.length === 0) {
+            if (unprovenProof !== null && !unprovenProof.eligible) {
+                lines.push(`Q${it.n}: owner only (${ownerPoint}; cause: ${unprovenProof.cause} — next: ${unprovenProof.nextAction}).`);
+            }
+            else {
+                lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
+            }
+        }
+        else {
             lines.push(`Q${it.n}: manager may answer ${manager.join(", ")}.${owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`}`);
+        }
     }
     const questions = lines;
     const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
@@ -1266,6 +1340,34 @@ export const decisionsCommand = {
                         ctx.log(`${path.basename(file)}: ${refused}`);
                         return EXIT_BAD_DECISION;
                     }
+                    const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
+                    const ownerPoint = OWNER_ONLY_QUESTIONS[questionHeader];
+                    if (!headlessRun(ctx.cwd) && ownerPoint !== undefined && !ownerPoint.startsWith("ask:")) {
+                        const undecided = pause.items.filter((i) => i.decision === null).map((i) => i.n);
+                        if (undecided.length === 0) {
+                            ctx.emit({
+                                status: statusNow(),
+                                applied: [],
+                                hardBlockers: [],
+                                loop: null,
+                                fixNow: pause.items
+                                    .filter((i) => i.decision?.startsWith("Fix now"))
+                                    .map((i) => i.n),
+                                recorded: 0,
+                            });
+                            return EXIT.OK;
+                        }
+                        ctx.emit({
+                            status: statusNow(),
+                            applied: [],
+                            hardBlockers: undecided,
+                            loop: null,
+                            fixNow: [],
+                            recorded: 0,
+                        });
+                        ctx.log(`hard blockers need the owner: Q${undecided.join(", Q")}`);
+                        return EXIT_HARD_BLOCKERS;
+                    }
                     const runtime = classifyAt(ctx.cwd);
                     const why = headlessRun(ctx.cwd) ? "headless" : "ask:false";
                     // A live session resuming a stopped loop asks the stopped question instead of stopping again.
@@ -1396,14 +1498,49 @@ export const decisionsCommand = {
                         const acted = [...picked.keys()].filter((q) => pause.items.find((i) => i.n === q)?.fixTask != null);
                         if (acted.length > 0)
                             throw new CommandError(EXIT.USAGE, `${acted.map((q) => `Q${q}`).join(", ")}: the build already acted on the recorded answer (a fix task is recorded); no manager answer is written`);
-                        const denied = [...picked].flatMap(([q, option]) => {
-                            const who = whoMayAnswer(readAt, file, pause.items.find((i) => i.n === q), option);
-                            return who.by === "owner" ? [{ q, option, point: who.point }] : [];
-                        });
+                        const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
+                        const verifiedProofs = new Map();
+                        const denied = [];
+                        for (const [q, option] of picked) {
+                            const it = pause.items.find((i) => i.n === q);
+                            if (questionHeader === "UNPROVEN" && option === "Accept") {
+                                const proof = verifyUnprovenProofOnDisk(top, file, it);
+                                if (it.recommended !== null && proof.eligible) {
+                                    verifiedProofs.set(q, proof);
+                                }
+                                else if (!proof.eligible) {
+                                    denied.push({
+                                        q,
+                                        option,
+                                        point: OWNER_ONLY_QUESTIONS.UNPROVEN,
+                                        cause: proof.cause,
+                                        nextAction: proof.nextAction,
+                                    });
+                                }
+                                else {
+                                    denied.push({ q, option, point: OWNER_ONLY_QUESTIONS.UNPROVEN });
+                                }
+                                continue;
+                            }
+                            const who = whoMayAnswer(readAt, file, it, option);
+                            if (who.by === "owner")
+                                denied.push({ q, option, point: who.point });
+                        }
                         if (denied.length > 0) {
-                            const lines = denied.map((d) => `Q${d.q} ${d.option}: owner only (${d.point})`);
                             ctx.emit({ status: statusNow(), refused: denied });
-                            ctx.log(`only the owner may answer: ${lines.join("; ")}`);
+                            const otherDenied = [];
+                            for (const d of denied) {
+                                if (d.cause !== undefined && d.nextAction !== undefined) {
+                                    ctx.log(`Q${d.q} ${d.option} refused (${d.cause}): owner only (${d.point}) — next: ${d.nextAction}`);
+                                }
+                                else {
+                                    otherDenied.push(d);
+                                }
+                            }
+                            if (otherDenied.length > 0) {
+                                const lines = otherDenied.map((d) => `Q${d.q} ${d.option}: owner only (${d.point})`);
+                                ctx.log(`only the owner may answer: ${lines.join("; ")}`);
+                            }
                             return EXIT_OWNER_ONLY;
                         }
                         const ownerHeld = [...picked.keys()].filter((q) => {
@@ -1418,6 +1555,23 @@ export const decisionsCommand = {
                         const runtime = classifyAt(ctx.cwd);
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
+                            const verifiedProof = verifiedProofs.get(q);
+                            if (verifiedProof !== undefined) {
+                                answerRow(file, ctx.cwd, q, `Accept (verified) \u2014 ${reason} (manager, ${runtime}, ${today()})`, "manager", {
+                                    why: "managed-run",
+                                    point: MANAGER_CONDITIONAL_POINTS.UNPROVEN,
+                                    question: it.title,
+                                    chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
+                                    reason,
+                                    ...why,
+                                    runtime,
+                                    verified: true,
+                                    assumed: false,
+                                    proofRef: verifiedProof.proofId,
+                                    ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
+                                });
+                                continue;
+                            }
                             const accepted = option === "Accept";
                             answerRow(file, ctx.cwd, q, accepted
                                 ? `Accept (assumed) \u2014 ${reason} (manager, ${runtime}, ${today()})`
@@ -1537,6 +1691,8 @@ export const decisionsCommand = {
                             rejected: i.rejected,
                             deferred: i.deferred,
                             fixTask: i.fixTask,
+                            ...(i.verified ? { verified: true } : {}),
+                            ...(i.proofRef !== null ? { proofRef: i.proofRef } : {}),
                             ...(stray ? { flag: `manager answer outside an active managed run for ${fid}` } : {}),
                         };
                     }),
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 01ac73777..249cd8ccf 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -7,14 +7,16 @@
 // lines; any other file settles only through rows, and only once `checkProblem` passes. The module imports
 // nothing from the command modules, so `status.ts`, `steps.ts` and `workflows.ts` read it
 // without an import cycle.
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { fold, parseStatusLines, } from "../../ledgers/status.js";
 import { CommandError, runGit } from "../lib.js";
 import { doneTasks, parsePlanBlocks, SEVERITY } from "./plan-blocks.js";
 import { activeRunRows, normalizeLocation, snapshotFindings, } from "./review-findings.js";
-import { MANAGER_ANSWER_POINTS, OWNER_ONLY_QUESTIONS } from "../../shared/settings.js";
+import { MANAGER_ANSWER_POINTS, MANAGER_CONDITIONAL_POINTS, OWNER_ONLY_QUESTIONS, } from "../../shared/settings.js";
 import { headlessRun } from "./runtime.js";
+import { blockHash, redKey, safeRelative } from "./test-identity.js";
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
 /** The deciding step of a recommendation reason: `step {n}: {why}` or `step {n} (goal: {goal}): {why}`. */
@@ -128,6 +130,8 @@ export function parseDecisionItems(text) {
             rejected: lineOf(part, "Rejected") !== null,
             deferred: lineOf(part, "Deferred") !== null,
             by: null,
+            verified: false,
+            proofRef: null,
         };
     });
 }
@@ -166,8 +170,11 @@ export function decisionRows(read, rel, answersOf) {
         path.basename(r.file) === name &&
         (answersOf === undefined || r.type !== "decision-answer" || r.workflow === answersOf));
 }
-/** The `provenance` a `decision-counts` row carries once the pause's recommendations name their deciding step. */
-export const PROVENANCE_VERSION = 1;
+/**
+ * The `provenance` a `decision-counts` row carries: `1` enforces deciding-step provenance on
+ * recommendations; `2` also enforces canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`).
+ */
+export const PROVENANCE_VERSION = 2;
 /** The value of the `workflow-started` field `decisionLayout` that marks a run whose pause answers are rows. */
 export const DECISION_LAYOUT = "rows";
 /**
@@ -237,6 +244,8 @@ function foldDecision(read, rel, answersOf, textOnly = false) {
             rejected: false,
             deferred: false,
             by: null,
+            verified: false,
+            proofRef: null,
         });
     const loop = counts?.loop;
     if (loop !== undefined && !items.some((i) => i.n === 1)) {
@@ -255,6 +264,8 @@ function foldDecision(read, rel, answersOf, textOnly = false) {
             rejected: false,
             deferred: false,
             by: null,
+            verified: false,
+            proofRef: null,
         });
     }
     items.sort((a, b) => a.n - b.n);
@@ -282,6 +293,8 @@ function foldDecision(read, rel, answersOf, textOnly = false) {
             deferred: a.deferred !== undefined && a.deferred !== false,
             by: typeof a.by === "string" ? a.by : null,
             fixTask: fixTaskOf(a.fixTask === undefined ? null : String(a.fixTask)),
+            verified: a.verified === true,
+            proofRef: typeof a.proofRef === "string" ? a.proofRef : null,
         };
     });
     const out = { ...header };
@@ -372,9 +385,27 @@ function stepProblem(part, q) {
         ? null
         : `${q}: the Recommended: line ${problem}; write "Recommended: A) {name} — step {n}: {why}"`;
 }
+const UNPROVEN_TITLE_RE = /^Task ([1-9][0-9]*) — (.+?) :: (.+)$/;
+/** Parse a canonical `UNPROVEN` item title (`Task {N} — {test} :: {testName}`) with a safe repo-relative path. */
+export function parseUnprovenTitle(title) {
+    const m = UNPROVEN_TITLE_RE.exec(title.trim());
+    if (m === null)
+        return null;
+    const test = safeRelative(m[2].trim());
+    const testName = m[3].trim();
+    if (test === null || testName === "")
+        return null;
+    return { task: Number(m[1]), test, testName };
+}
+function unprovenTitleProblem(part, q) {
+    const title = /^\*\*Q\d+ — (.+?):\*\*/.exec(part)?.[1] ?? "";
+    return parseUnprovenTitle(title) !== null
+        ? null
+        : `${q}: UNPROVEN item title must follow "Task {N} — {test} :: {testName}" with a repo-relative test path`;
+}
 /**
- * The first deciding-step fault among a new decision file's questions, or null: `decisions counts`
- * runs it before it registers a pause no `decision-counts` row names yet.
+ * The first deciding-step or canonical-title fault among a new decision file's questions, or null:
+ * `decisions counts` runs it before it registers a pause no `decision-counts` row names yet.
  */
 export function newPauseProblem(text) {
     const questionHeader = (decisionHeader(text).Question ?? "").trim();
@@ -382,9 +413,15 @@ export function newPauseProblem(text) {
         return null;
     for (const part of text.split(ITEM_SPLIT).slice(1)) {
         const n = /^\*\*Q(\d+) — /.exec(part)?.[1] ?? "0";
-        const problem = stepProblem(part, `Q${n}`);
+        const q = `Q${n}`;
+        const problem = stepProblem(part, q);
         if (problem !== null)
             return problem;
+        if (questionHeader === "UNPROVEN") {
+            const titleProblem = unprovenTitleProblem(part, q);
+            if (titleProblem !== null)
+                return titleProblem;
+        }
     }
     return null;
 }
@@ -393,10 +430,11 @@ export function newPauseProblem(text) {
  * lettered options in order (`A) {name} — {effect}`), a `Recommended:` line that names one of
  * them (or `none` for a hard blocker) and a `Default if unanswered:` line; no number repeats; and
  * `Q1` is the engine's when the `decision-counts` row holds the loop question, and the questions
- * start at `Q1` when it holds none. `strict` (a pause registered with `provenance`) also needs each
- * recommended option's reason to name the `Decision order` step that decided it (`splitReason`).
+ * start at `Q1` when it holds none. `strict` (`boolean` or numeric `provenance` level) enforces
+ * deciding-step provenance at `>= 1` and canonical `UNPROVEN` titles at `>= 2`.
  */
 export function itemProblem(text, loop, strict = false) {
+    const provenance = typeof strict === "number" ? strict : strict ? PROVENANCE_VERSION : 0;
     const seen = new Set();
     const engineHasLoop = loop !== null;
     for (const name of ["Status", "Source changed", "Gate"]) {
@@ -459,12 +497,17 @@ export function itemProblem(text, loop, strict = false) {
                 return `${q}: ${questionHeader} pauses are owner-only hard blockers and must omit Recommended: or write "Recommended: none — {why}"`;
             if (!isHardBlocker(recName, names) && !names.includes(recName))
                 return `${q}: the recommended option "${recName}" is not one of its options`;
-            if (strict) {
+            if (provenance >= 1) {
                 const stepless = stepProblem(part, q);
                 if (stepless !== null)
                     return stepless;
             }
         }
+        if (provenance >= 2 && questionHeader === "UNPROVEN") {
+            const titleProblem = unprovenTitleProblem(part, q);
+            if (titleProblem !== null)
+                return titleProblem;
+        }
         if (!/^Default if unanswered:[ \t]*\S/m.test(part))
             return `${q} has no Default if unanswered: line`;
     }
@@ -487,7 +530,7 @@ export function checkProblem(read, rel) {
             : null;
     if (attemptLine !== null && !/^[0-9]+$/.test(header[attemptLine] ?? ""))
         return `a \`From: ${header.From}\` pause has no \`${attemptLine}:\` line; add \`${attemptLine}: {n}\` to its header, then check again`;
-    return itemProblem(read(rel) ?? "", counts.loop ?? null, counts.provenance === PROVENANCE_VERSION);
+    return itemProblem(read(rel) ?? "", counts.loop ?? null, typeof counts.provenance === "number" ? counts.provenance : 0);
 }
 /**
  * The `checkProblem` of a pause a resume reads; null for an old file (`isOldLayout`), which is
@@ -1056,19 +1099,103 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
+/**
+ * Pure check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
+ * `test-proof` row whose live `candidateBlock` (or UTF-8 `candidateFileSha256` when
+ * `candidateBlock` is null) still matches `read(test)`. Fails closed on any gap or drift.
+ */
+export function unprovenProofCheck(read, rel, item) {
+    const parsed = parseUnprovenTitle(item.title);
+    if (parsed === null) {
+        return { eligible: false, cause: "title-unparseable", nextAction: "escalate to --by=owner" };
+    }
+    const wantKey = redKey(parsed.task, parsed.test, parsed.testName);
+    const rows = activeRunRows(statusRowsBeside(read, rel), "build");
+    let match;
+    for (const r of rows) {
+        if (r.type !== "test-proof")
+            continue;
+        if (typeof r.task !== "number" || typeof r.test !== "string" || typeof r.testName !== "string")
+            continue;
+        const rowTest = safeRelative(r.test);
+        if (rowTest === null)
+            continue;
+        if (redKey(r.task, rowTest, r.testName) === wantKey)
+            match = r;
+    }
+    if (match === undefined) {
+        return { eligible: false, cause: "missing-proof", nextAction: "escalate to --by=owner" };
+    }
+    const reviewer = match.reviewer !== null && typeof match.reviewer === "object" && !Array.isArray(match.reviewer)
+        ? match.reviewer
+        : null;
+    const candidateBlock = match.candidateBlock === null
+        ? null
+        : typeof match.candidateBlock === "string"
+            ? match.candidateBlock
+            : undefined;
+    if (match.outcome !== "history-equivalent" ||
+        match.candidatePassed !== true ||
+        reviewer?.verdict !== "HISTORY_EQUIVALENT" ||
+        typeof match.proofId !== "string" ||
+        match.proofId.trim() === "" ||
+        typeof match.candidateBlob !== "string" ||
+        typeof match.candidateFileSha256 !== "string" ||
+        candidateBlock === undefined) {
+        return {
+            eligible: false,
+            cause: "verdict-not-equivalent",
+            nextAction: "escalate to --by=owner",
+        };
+    }
+    const live = read(parsed.test);
+    if (candidateBlock !== null) {
+        if (live === null || blockHash(live, parsed.testName) !== candidateBlock) {
+            return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
+        }
+    }
+    else {
+        const liveSha = live === null ? null : createHash("sha256").update(live, "utf-8").digest("hex");
+        if (liveSha !== match.candidateFileSha256) {
+            return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
+        }
+    }
+    const assertion = typeof reviewer.assertion === "string" ? reviewer.assertion.trim() : "";
+    const rationale = typeof reviewer.rationale === "string" ? reviewer.rationale.trim() : "";
+    const reviewerSummary = [assertion, rationale].filter(Boolean).join(" — ") || "history-equivalent";
+    return {
+        eligible: true,
+        proofId: match.proofId,
+        task: parsed.task,
+        test: parsed.test,
+        testName: parsed.testName,
+        candidateBlob: match.candidateBlob,
+        candidateFileSha256: match.candidateFileSha256,
+        candidateBlock,
+        reviewerSummary,
+    };
+}
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
  * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
- * pause go to the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an
- * owner-only pause question, an unknown question and a challenge finding the manager may not
- * accept go to the owner.
+ * pause go to the manager; an `UNPROVEN` `Accept` backed by a live hash-matched
+ * `history-equivalent` proof goes to the manager under `workflow:build.test-proof-equivalent`;
+ * accepting a gap, a hard blocker, a `Sensitive files` item, an owner-only pause question, an
+ * unknown question and a challenge finding the manager may not accept go to the owner.
  */
 export function whoMayAnswer(read, rel, item, option) {
     const folded = foldDecision(read, rel);
     const { Question: question = "", From: from = "", Plan: plan = "" } = folded.header;
     const ownerOnly = OWNER_ONLY_QUESTIONS[question];
-    if (ownerOnly !== undefined)
+    if (ownerOnly !== undefined) {
+        if (question === "UNPROVEN" &&
+            item.recommended !== null &&
+            bareName(option.trim()) === "Accept" &&
+            unprovenProofCheck(read, rel, item).eligible) {
+            return { by: "manager", point: MANAGER_CONDITIONAL_POINTS.UNPROVEN };
+        }
         return { by: "owner", point: ownerOnly };
+    }
     const entry = MANAGER_ANSWER_POINTS[question];
     const managerPoint = typeof entry === "string" ? entry : entry?.[from];
     if (managerPoint === undefined)
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index cac7ec4ae..cfb5a1089 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -334,6 +334,8 @@ function stateAtShip(row, read, planReview) {
         return `state unknown (no answer settles Q${String(row.q)} in ${file})`;
     if (isOwnerAccepted(item))
         return "Confirmed by you at ship.";
+    if (!item.assumed && item.verified)
+        return "Verified by manager (test proof).";
     if (!item.assumed && item.by === "owner")
         return item.deferred
             ? "Not confirmed at ship, written as a needs-decision deferral."
@@ -685,7 +687,7 @@ export function buildSummary(input) {
                 .filter((r) => r.type === "decision-answer" && r.assumed === true)
                 .map((r) => Number(r.q)));
             return decisionItems(read, rel)
-                .filter((i) => (i.assumed || (hadAssumed.has(i.n) && !isOwnerAccepted(i))) &&
+                .filter((i) => (i.assumed || (hadAssumed.has(i.n) && !isOwnerAccepted(i) && !i.verified)) &&
                 !(i.n === 1 && suppressedPlan.has(rel)))
                 .map((i) => ({ rel, item: i }));
         })
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 1b4615925..6c6676b16 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -43,6 +43,10 @@ export const OWNER_ONLY_QUESTIONS = {
     UNPROVEN: "workflow:build.test-exception",
     CHANGED_TESTS: "workflow:build.test-exception",
 };
+/** Conditional Group 2 build pause authority points unlocked only when live engine proof checks pass. */
+export const MANAGER_CONDITIONAL_POINTS = {
+    UNPROVEN: "workflow:build.test-proof-equivalent",
+};
 /** Points where an orchestrator settles open questions by `Decision order` before close. */
 export const SETTLE_POINTS = ["design.questions", "plan.questions"];
 /** Workflows that carry a `bkit.workflows.<workflow>.escalate` manager-unstick cap. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 47e9ff222..2923eb17e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,16 +127,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2927 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2938 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>327 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>328 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|655| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|573| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>58 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>55 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>59 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>87 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>94 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
@@ -358,7 +358,7 @@ flowchart LR
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
-      n_bkit_core_engine_shared_settings["settings<br/>58 symbols · 1 files"]
+      n_bkit_core_engine_shared_settings["settings<br/>59 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_tools[".bkit/core/engine/tools"]
       n_bkit_core_engine_tools_instructions["instructions<br/>101 symbols · 1 files"]
@@ -369,10 +369,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|92| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_decisions -->|60| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|60| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_decisions -->|54| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
@@ -540,6 +540,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|9| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_review -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
@@ -561,7 +562,7 @@ flowchart LR
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
-  n_bkit_core_engine_commands_workflow_open_decision -->|8| n_bkit_core_engine_commands_workflow_review_findings
+  n_bkit_core_engine_commands_workflow_open_decision -->|8| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_plans -->|8| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tasks -->|8| n_bkit_core_engine_commands_workflow_tests
@@ -625,6 +626,7 @@ flowchart LR
   n_bkit_core_engine_ledgers_migrate -->|7| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_step_table
+  n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_loops -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
@@ -644,6 +646,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_commands_workflow_runtime
+  n_bkit_core_engine_commands_workflow_decisions -->|6| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
@@ -1005,7 +1008,7 @@ flowchart LR
   linkStyle 203 stroke:#59636eb3,stroke-width:3px
   linkStyle 204 stroke:#59636eb3,stroke-width:3px
   linkStyle 205 stroke:#59636eb3,stroke-width:3px
-  linkStyle 206 stroke:#59636e80,stroke-width:2px
+  linkStyle 206 stroke:#59636eb3,stroke-width:3px
   linkStyle 207 stroke:#59636e80,stroke-width:2px
   linkStyle 208 stroke:#59636e80,stroke-width:2px
   linkStyle 209 stroke:#59636e80,stroke-width:2px
@@ -1104,6 +1107,9 @@ flowchart LR
   linkStyle 302 stroke:#59636e80,stroke-width:2px
   linkStyle 303 stroke:#59636e80,stroke-width:2px
   linkStyle 304 stroke:#59636e80,stroke-width:2px
+  linkStyle 305 stroke:#59636e80,stroke-width:2px
+  linkStyle 306 stroke:#59636e80,stroke-width:2px
+  linkStyle 307 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/data-schema.md b/docs/data-schema.md
index ff5ff7eb7..5f7237879 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -40,11 +40,11 @@ flowchart LR
 | Ledger `repo`, `references` | String, optional string array | No | Repository slug and references to features, issues, PRs, commits or paths. |
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
-| Status `decision-answer` `step`, `goal`, `evidence`, `why` | Optional number, optional strings | No | The `Decision order` step that picked the answer, the goal when step 6 decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), and `why`, which says how the answer was taken: `ask:false`, `headless`, `settled` (settled open questions), `rerun` or `managed-run`. `by` says who decided: `owner`, `manager`, `worker`, or `ship` from `decisions pending --defer`. Rows written earlier omit them. |
+| Status `decision-answer` `step`, `goal`, `evidence`, `why`, `verified`, `proofRef` | Optional number, optional strings, optional boolean | No | The `Decision order` step that picked the answer, the goal when step 6 decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), and `why`, which says how the answer was taken: `ask:false`, `headless`, `settled` (settled open questions), `rerun` or `managed-run`. `verified: true` and `proofRef` (`proofId`) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`). `by` says who decided: `owner`, `manager`, `worker`, or `ship` from `decisions pending --defer`. Rows written earlier omit them. |
 | Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner, worker or manager answers for `Question: PLAN_REVIEW` pauses; the manager may answer it only where `.bkit/workflows.md` § Managed-run ask-point authority puts the point in Group 2. The frozen `limits["build.plan"]` holds `ask` only; older rows that also saved `max` still give their `ask`. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
 | Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
 | Telemetry `outcome` `build.testProof` | Optional object (`unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason`, `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, `ownerWaivers`) | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close when active-run `test-replay-receipt` or `test-proof` rows exist; `replaySkippedByReason` keys are validated against the closed `ReplaySkipReason` set. Omitted on clean builds. |
-| Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
+| Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule; `2` also enforces canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`). A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status `compaction-advice` `step`, `stepLabel?`, `platform`, `session`, `result`, `size?`, `window?`, `posted?`, `reason?` | Strings, integers and a boolean | One `advised`, at most one `delivered` and at most one `unreadable` row per chat fingerprint per run | `bkit steps finish` appends this engine-only moment row. `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel`. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. The row stores fingerprints, numbers and closed enums only, and never stores raw transcript text. |
 | Outcome `context` `host`, `byAgent`, `windowCrossedAdvised?`, `windowCrossedUnadvised?`, `sizeUnreadable?` | Enum (`claude-code\|codex\|antigravity\|opencode`), agent-peak map, optional non-negative integers | One per closed workflow outcome row when host data or `recommend-once` counts exist | Appended by `bkit workflows close` to `.bkit/stats.jsonl` (`1240-close-compaction-counts-and-stats-flag` in [decisions.jsonl](decisions.jsonl)). `byAgent` holds `orchestrator` plus one entry per subagent type; Cursor gets no block. `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` count distinct chats on `recommend-once` hosts (`antigravity` without override, `opencode`). |
diff --git a/docs/observability.md b/docs/observability.md
index fa539bda2..0349a3eb3 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -114,6 +114,12 @@ A `bkit` command that fails before any write prints a structured error with `eff
 
 One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` · `[bkit-check]` · `[bkit-doctor]` · `[bkit-status]` · `[bkit-upgrade]` · `[bkit-uninstall]` · `[bkit-modules]` · `[bkit-placeholders]` · `[bkit-status-holes]` · `[bkit-instructions]` · `[bkit-grammar]` · `[bkit-comply]` · `[bkit-harvest]` · `[bkit-analysis]` · `[bkit-telemetry]` · `[bkit-roadmap]`. Workflow commands log as `[bkit-<noun>]` on stderr (`[bkit-locks]`, `[bkit-worktrees]`, `[bkit-runs]`, `[bkit-ledgers]`, `[bkit-review]`, …); their stdout is one output object (text by default, one JSON line under `--json`), never a log line. New prefix only alongside new module or command noun; else reuse owning module's prefix.
 
+### `[bkit-decisions]` prefix
+
+Decision pause engine (`commands/workflow/decisions.ts`). Canonical stderr grep patterns:
+
+- `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay | escalate to --by=owner}` — emitted on exit `7` (`EXIT_OWNER_ONLY`) when `bkit decisions apply --by=manager` refuses an `UNPROVEN` `Accept`; closed cause enum: `missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`, `title-unparseable`. Logs only question number, cause enum, authority point and fixed next-action hint (no file contents or secrets).
+
 ### `[bkit-review]` prefix
 
 Shared findings engine (`commands/workflow/review.ts`, `commands/workflow/review-findings.ts`). Canonical stderr grep patterns:
