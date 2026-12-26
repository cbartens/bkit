diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 94d1fbf49..fba2b404c 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -172,7 +172,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
-A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+A resume reads `verificationRecovery` before this section applies or asks; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
 
 1. Derive the decision number:
    ```bash
@@ -255,8 +255,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
-   - Offer only the file's options for each question; NEVER add one.
+   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
      ```bash
@@ -272,12 +272,14 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
        - On a loop pause, items need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
-       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+       - Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
        - Record the wait with the `owner-pause` block above.
-       - **Wait:** End the turn and wait for the answers.
+       - **Wait:** End the turn.
      - **Else** → step 5.
 5. Apply each decision:
-   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+   - A `flag` item is unanswered, manager's choice aside:
+     - Record the owner's reply, `--by=owner`.
    - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
@@ -308,7 +310,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape it by the owner's direction, if given.
+       - Follow the owner's direction.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
diff --git a/.agents/rules.md b/.agents/rules.md
index fee2d6c00..ebc134db9 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -164,7 +164,7 @@
 
 #### Agent Management
 
-- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=worker` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record an assumption with `bkit decisions apply --by=manager --step=N [--goal=G]` (the deciding step, goal) instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 - **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, route Group 2 stops in `.bkit/workflows.md` § Managed-run ask-point authority to the manager under `Decide or ask`, and escalate Group 4 stops to the owner.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 79a1af93b..49e68a097 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -173,7 +173,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
-A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+A resume reads `verificationRecovery` before this section applies or asks; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
 
 1. Derive the decision number:
    ```bash
@@ -256,8 +256,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
-   - Offer only the file's options for each question; NEVER add one.
+   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
      ```bash
@@ -273,12 +273,14 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
        - On a loop pause, items need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
-       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+       - Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
        - Record the wait with the `owner-pause` block above.
-       - **Wait:** End the turn and wait for the answers.
+       - **Wait:** End the turn.
      - **Else** → step 5.
 5. Apply each decision:
-   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+   - A `flag` item is unanswered, manager's choice aside:
+     - Record the owner's reply, `--by=owner`.
    - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
@@ -309,7 +311,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape it by the owner's direction, if given.
+       - Follow the owner's direction.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index 4e38f33ee..4cc471bfd 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -164,7 +164,7 @@
 
 #### Agent Management
 
-- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=worker` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record an assumption with `bkit decisions apply --by=manager --step=N [--goal=G]` (the deciding step, goal) instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 - **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, route Group 2 stops in `.bkit/workflows.md` § Managed-run ask-point authority to the manager under `Decide or ask`, and escalate Group 4 stops to the owner.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index a854c61d2..45aa8f951 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -102,7 +102,7 @@ Each `kind` goes to one file. Its writers:
 
 **Writers are exhaustive:** Only the agents listed as writers for a kind may write that kind, with no exceptions. For the five `bkit ledgers append` kinds, this column is `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`, the check that `append` runs. `telemetry.test.ts` fails when either side changes alone.
 
-**Decisions go to two records:** `docs/decisions.jsonl` holds an architecture or technology decision, an owner decision, or a recommendation an agent writes for the owner to reconsider; its `decided.by` says which (`owner` or `agent`). A choice an orchestrator takes at a workflow decision point without the owner (`Decide or ask`) goes to the run as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), with its deciding step, never to the ledger. Readers treat ledger rows as strong pointers and decide again by `Decision order`. `ledgers append --ledger=decisions` derives `decided.by` from the `--invocation` writer and refuses a decision row without one, takes `--step` (1-6) and `--goal` (step 6) into `decided`, and refuses a row that supplies `decided`. A call made with `--invocation` also writes a `decision-ledger-append` row (key and ts of each revision) into that run's `status.jsonl`; the run's summary lists exactly the agent revisions its own receipts link, under `## Decisions Taken Without You`.
+**Decisions go to two records:** `docs/decisions.jsonl` holds an architecture or technology decision, an owner decision, or a recommendation an agent writes for the owner to reconsider; its `decided.by` says which (`owner` or `agent`). A choice an orchestrator takes at a workflow decision point without the owner (`Decide or ask`) goes to the run as a `decision-answer` row (`bkit decisions apply --by=worker` or `bkit decisions record`), with its deciding step, never to the ledger. Readers treat ledger rows as strong pointers and decide again by `Decision order`. `ledgers append --ledger=decisions` derives `decided.by` from the `--invocation` writer and refuses a decision row without one, takes `--step` (1-6) and `--goal` (step 6) into `decided`, and refuses a row that supplies `decided`. A call made with `--invocation` also writes a `decision-ledger-append` row (key and ts of each revision) into that run's `status.jsonl`; the run's summary lists exactly the agent revisions its own receipts link, under `## Decisions Taken Without You`.
 
 **Stats readers keep `utility` rows apart:** `bkit stats` and the harvest report read `outcome`, `counter` and `compliance` rows in two groups: rows a workflow wrote, and rows a direct chat wrote (`by.workflow` `utility`). Each figure (run counts, durations, change size vs failures, attempt-counter trust, compliance rates, build challenge size, agent context peaks) is computed once per group, and no figure adds the two together, because no workflow run stands behind a `utility` row. The harvest's run check reads workflow `outcome` rows only, since a `utility` row has no run log.
 
@@ -459,8 +459,8 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 
 **Known exceptions** (kept because the engine reads them by exact value):
 
-- `decision-answer.by` also takes `headless` and `rerun`, which record how the answer was taken rather than who gave it.
-- `decision-answer.why` holds a fixed set (`ask:false|headless`).
+- `decision-answer.by` holds `owner`, `manager`, `worker`, and `ship` from `decisions pending --defer`; it says who decided.
+- `decision-answer.why` holds a fixed set (`ask:false|headless|settled|rerun|managed-run`) and says how. A re-run row says `by: manager` in a bound managed run, else `by: owner`.
 - Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 9591a3773..10552b857 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -320,7 +320,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
+| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=worker` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index fb152fb97..40f68f51b 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -313,7 +313,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and, for a worker or manager answer, `why` (`ask:false`, `headless`, `settled`, `rerun` or `managed-run`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
@@ -536,7 +536,7 @@ Each step posts its own fenced section as a fresh comment.
 | --- | --- |
 | Design or plan review | The corresponding update in the same review round. PASS resolves its findings; CONCERNS replaces the review's findings with the update's remaining optional findings. |
 | Disproven design spike claim | A passing design update addresses its design impact. Claims recorded under `Unsettled` remain concerns. |
-| Failed group execution or gap remediation | The latest passing verification of the same group, after the failure; a later passing holistic verification with 0 failures also covers it, because a `Fix now` can move the fix into a new group. A group that paused for the owner can also be covered by the verify-pause row below. A failed gap remediation, of a group or holistic, is also covered when all of these hold: its own gate's last run passes; that run follows a pause that is later than the failure; the pause names that loop (`From`, and `Group` for a group) and its `Source changed` reads `false`. A `decision-answer` with `by` = `rerun` records a resume. An owner or headless retry instead needs a previous FAIL of the same gate and attempt before the failed fix, counts qualifying the open pause for `gateRerun`, and a Q1 `Try again` answer before that pause's `build-decision` row with `route` = `retry`. Apart from pending takeover test steps, the next completed step must be that same gate and attempt with a clean PASS. A missing `Source changed` keeps the FAIL, because a missing value cannot show that the source stayed the same, and the re-run skips the verification that would check it. Separate remediation warnings and flakes remain concerns. |
+| Failed group execution or gap remediation | The latest passing verification of the same group, after the failure; a later passing holistic verification with 0 failures also covers it, because a `Fix now` can move the fix into a new group. A group that paused for the owner can also be covered by the verify-pause row below. A failed gap remediation, of a group or holistic, is also covered when all of these hold: its own gate's last run passes; that run follows a pause that is later than the failure; the pause names that loop (`From`, and `Group` for a group) and its `Source changed` reads `false`. A `decision-answer` with `why` = `rerun` records a resume. An owner or headless retry instead needs a previous FAIL of the same gate and attempt before the failed fix, counts qualifying the open pause for `gateRerun`, and a Q1 `Try again` answer before that pause's `build-decision` row with `route` = `retry`. Apart from pending takeover test steps, the next completed step must be that same gate and attempt with a clean PASS. A missing `Source changed` keeps the FAIL, because a missing value cannot show that the source stayed the same, and the re-run skips the verification that would check it. Separate remediation warnings and flakes remain concerns. |
 | Failed group verification, group gate or holistic gate | A later passing holistic verification (verify) or a later passing Step 12 run (group gate, holistic gate), with 0 failures. |
 | Failed group execution, verification or gap remediation before a verify pause | The pause's decision file answers every item, and each `Fix now` item's `fixTask` names a task that is ticked and covered by a passing verification in its own group after the pause. A pause whose items are all `Accept` needs no fix task. FAIL rows only: remediation warnings and the accepted items stay concerns. An unanswered item, a missing or wrong `fixTask`, or an unticked or unverified fix task keeps the FAIL. |
 | Failed diagnose or test-fix step (build Steps 13 and 14, debug Steps 6 and 7) | A later passing test run in the same run with 0 failures on the same scope as the run the step followed clears a failed test fix. A failed build diagnose step (build Step 13) it answers is reported as a concern (`{step} FAIL, tests passed since ({run})`), not cleared, so the verdict is CONCERNS. A scope that differs or is missing keeps the FAIL. A failed debug diagnose step (debug Step 6) or soak step (debug Step 8) is not cleared by a later pass. The failed run stays listed under `## Tests` and `Assessment History`, and the flake behind it is not a concern. |
@@ -1002,7 +1002,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
+| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions route --rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
 **Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
@@ -1014,15 +1014,15 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
 - **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
-- **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
+- **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=worker`, `manager` or `owner`) writes no row for a file `decisions check` refuses and exits 6 (owner passes an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
-  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
+  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
 - **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
-- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
+- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `worker`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
+- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `worker`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
@@ -1051,7 +1051,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs Build's `bkit decisions route` or Debug's and Ship's `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`), or with `ask` false or headless unless an owner or manager answer followed the pause's question (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover; the row stays listed in `## Decisions Taken Without You` but settles nothing, so a resume in a live session asks the stopped question even with `ask` false, a headless resume stops again, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD`, a group's `comments` text aside, or when `bkit.testing.maxLoadPerCore` takes another value → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=worker --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
@@ -1086,10 +1086,12 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 **Active-run boundary and resolution:**
 
 - Group `2` and Group `3` exceptions apply only when `<git-common>/bkit-outbox/manage/*/active` exists and the session is dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`.
-- Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions.
+- Standalone `/bkit-*` runs, unrelated ad hoc chats, and finished runs never activate Group `2` or Group `3` exceptions.
 - **If** no active managed run covers the session → apply the base rules unchanged.
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
 - Any unclassified point fails closed to Group `4`.
+- At run start the manager writes its host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`. The `Who may answer` block prints that host's owner command form, or both forms labelled by host when the file is missing or names another host.
+- The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
 - Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 - Host-level execution modes, stray ask rules, worker mode inheritance and environment settings that keep managed runs smooth on every host live in `.bkit/providers.md` § Smooth managed runs.
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 46d81d934..ba2a8ed6b 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1679,6 +1679,25 @@ describe("build", () => {
     expect(pre).not.toMatch(/^\s*Otherwise:\s*$/m);
   });
 
+  it("Decision Pause step 5 asks the owner about an item decisions answers flags", () => {
+    const pause = section(build, /Decision Pause/);
+    const step4 = pause.slice(
+      pause.indexOf("4. Ask the owner in this session"),
+      pause.indexOf("5. Apply each decision"),
+    );
+    const step5 = pause.slice(
+      pause.indexOf("5. Apply each decision"),
+      pause.indexOf("6. Write the decisions"),
+    );
+    expect(step4).toContain("`flag`");
+    const at = step5.indexOf("`flag`");
+    expect(at).toBeGreaterThanOrEqual(0);
+    const rule = step5.slice(Math.max(0, at - 400), at + 600);
+    expect(rule).toMatch(/unanswered/);
+    expect(rule).toContain("--by=owner");
+    expect(rule).toMatch(/manager/);
+  });
+
   it("Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check", () => {
     const pause = section(build, /Decision Pause/);
     const step5 = pause.slice(
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 97796d440..0a6df7889 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -7593,3 +7593,173 @@ describe("bkit decisions apply --by=manager", () => {
     expect(answerRows(file)).toEqual([]);
   });
 });
+
+/** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
+function bindManagedRun(root: string, fid = "7-x", host?: string) {
+  const dir = path.join(root, ".git", "bkit-outbox", "manage", "1");
+  fs.mkdirSync(dir, { recursive: true });
+  fs.writeFileSync(path.join(dir, "active"), `${fid}\n`);
+  if (host !== undefined) fs.writeFileSync(path.join(dir, "host"), `${host}\n`);
+  return dir;
+}
+
+describe("bkit decisions answers for a manager answer", () => {
+  it("answers nulls a manager answer outside an active managed run and flags it", async () => {
+    const { root, logs } = checkout();
+    const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1);
+    fs.appendFileSync(
+      seedStatus(logs),
+      `${JSON.stringify({
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-25T00:01:00Z",
+        file: path.relative(root, file),
+        q: 1,
+        answer: "Fix now \u2014 a secret leaks (manager, 2026-12-25)",
+        by: "manager",
+        why: "managed-run",
+        step: 1,
+      })}\n`,
+    );
+    const outside = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(outside.code, outside.err).toBe(0);
+    expect(outside.json.items).toHaveLength(1);
+    expect(outside.json.items[0].answer).toBeNull();
+    expect(String(outside.json.items[0].flag)).toContain(
+      "manager answer outside an active managed run for 7-x",
+    );
+    bindManagedRun(root);
+    const inside = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(inside.code, inside.err).toBe(0);
+    expect(String(inside.json.items[0].answer)).toMatch(/^Fix now/);
+    expect(inside.json.items[0].flag).toBeUndefined();
+  });
+
+  it("answers prints a manager answer inside a bound managed run", async () => {
+    const { root, logs } = checkout();
+    const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1);
+    fs.appendFileSync(
+      seedStatus(logs),
+      `${JSON.stringify({
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-25T00:01:00Z",
+        file: path.relative(root, file),
+        q: 1,
+        answer: "Fix now \u2014 a secret leaks (manager, 2026-12-25)",
+        by: "manager",
+        why: "managed-run",
+        step: 1,
+      })}\n`,
+    );
+    bindManagedRun(root);
+    const r = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.items).toHaveLength(1);
+    expect(String(r.json.items[0].answer)).toMatch(/^Fix now/);
+    expect(r.json.items[0].flag).toBeUndefined();
+  });
+});
+
+describe("bkit decisions counts in a bound managed run", () => {
+  /** The first line of `show` that contains `needle`, with the line before it. */
+  const around = (show: string[], needle: string) => {
+    const i = show.findIndex((l) => l.includes(needle));
+    return i < 0 ? "" : `${show[i - 1] ?? ""}\n${show[i]}`;
+  };
+  const counted = async (root: string, logs: string) => {
+    const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+    seedStatus(logs);
+    const r = await run(["decisions", "counts", `--decision=${out}`], root);
+    expect(r.code, r.err).toBe(0);
+    return { out, show: (r.json.show as string[]) ?? [] };
+  };
+  const OTHER_FORM = /"[^"\n]*bkit" decisions apply --by=owner/;
+  const CODEX_FORM = "npx bkit decisions apply --by=owner";
+
+  it("counts shows who may answer each option in a bound managed run", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const { show } = await counted(root, logs);
+    const text = show.join("\n");
+    expect(text).toContain("Who may answer:");
+    expect(text).toMatch(/Q1: manager may answer [^\n]*Fix now/);
+    expect(text).toMatch(/Only the owner may answer [^\n]*Accept/);
+  });
+
+  it("counts show is unchanged outside a managed run", async () => {
+    const { root, logs } = checkout();
+    const { show } = await counted(root, logs);
+    const text = show.join("\n");
+    expect(text).not.toContain("Who may answer");
+    expect(text).not.toContain("--by=manager");
+    expect(text).not.toContain("decisions apply --by=owner");
+  });
+
+  it("counts shows an unclassified pause as owner only", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+    fs.writeFileSync(
+      out,
+      fs.readFileSync(out, "utf-8").replace("Question: CHALLENGE", "Question: BRAND_NEW_PAUSE"),
+    );
+    seedStatus(logs);
+    const r = await run(["decisions", "counts", `--decision=${out}`], root);
+    expect(r.code, r.err).toBe(0);
+    const text = (r.json.show as string[]).join("\n");
+    expect(text).toContain("Who may answer:");
+    expect(text).toContain("Q1: owner only (unclassified)");
+  });
+
+  it.each([{ host: undefined }, { host: "mystery-host" }])(
+    "counts shows the manager command and both owner command forms with the absolute decision file path",
+    async ({ host }) => {
+      const { root, logs } = checkout();
+      fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
+      fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
+      bindManagedRun(root, "7-x", host);
+      const { out, show } = await counted(root, logs);
+      const text = show.join("\n");
+      const manager = show.find((l) => l.includes("--by=manager"));
+      expect(manager).toBeDefined();
+      expect(manager).toContain(out);
+      expect(manager).toContain("node_modules/.bin/bkit");
+      const codex = show.find((l) => l.includes(CODEX_FORM));
+      const other = show.find((l) => OTHER_FORM.test(l));
+      expect(codex).toBeDefined();
+      expect(other).toBeDefined();
+      expect(codex).toContain(out);
+      expect(other).toContain(out);
+      expect(around(show, CODEX_FORM)).toMatch(/codex/i);
+      expect(around(show, other as string)).toMatch(/claude/i);
+      expect(text).not.toContain("--by=headless");
+    },
+  );
+
+  it.each([
+    { host: "codex", codex: true, other: false },
+    { host: "claude", codex: false, other: true },
+  ])(
+    "counts shows only the owner command form for the host the run's host file names",
+    async ({ host, codex, other }) => {
+      const { root, logs } = checkout();
+      bindManagedRun(root, "7-x", host);
+      const { show } = await counted(root, logs);
+      const text = show.join("\n");
+      expect(text).toContain("--by=manager");
+      expect(text.includes(CODEX_FORM)).toBe(codex);
+      expect(show.some((l) => OTHER_FORM.test(l))).toBe(other);
+    },
+  );
+
+  it("check shows the same who-may-answer lines on resume", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const { out, show } = await counted(root, logs);
+    const checked = await run(["decisions", "check", `--file=${out}`], root);
+    expect(checked.code, checked.err).toBe(0);
+    expect(show.join("\n")).toContain("Who may answer:");
+    expect(checked.json.show).toEqual(show);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 638e3f965..98e8da269 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -94,6 +94,7 @@ import {
   whoMayAnswer,
   type DecisionItem,
 } from "./open-decision.js";
+import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import {
@@ -292,6 +293,70 @@ function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
   return EXIT.OK;
 }
 
+/** Hosts whose owner command form is the `npx` one; the other four hosts take the quoted bkit path. */
+const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"];
+
+/**
+ * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
+ * question the options each side may answer, then the manager command and the owner command in the
+ * form the run's `host` file names, or both forms labelled by host when it names none.
+ */
+function whoMayAnswerLines(file: string): string[] {
+  const dir = path.dirname(file);
+  const run = managedRunFor(dir, path.basename(dir));
+  if (run === null) return [];
+  const items = pauseOf(file).items.filter((i) => i.decision === null);
+  if (items.length === 0) return [];
+  const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
+  const readAt = (rel: string) => readIf(path.resolve(top, rel));
+  const lines = ["Who may answer:"];
+  for (const it of items) {
+    const manager: string[] = [];
+    const owner: string[] = [];
+    let ownerPoint = "";
+    it.options.forEach((option, i) => {
+      const who = whoMayAnswer(readAt, file, it, option);
+      const label = `${letterAt(i)}) ${option}`;
+      if (who.by === "manager") manager.push(label);
+      else {
+        owner.push(label);
+        ownerPoint = who.point;
+      }
+    });
+    if (manager.length === 0) lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
+    else
+      lines.push(
+        `Q${it.n}: manager may answer ${manager.join(", ")}.${
+          owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`
+        }`,
+      );
+  }
+  const bkit = resolveBkitBinary(top);
+  let host = "";
+  try {
+    host = (fs.readFileSync(path.join(run, "host"), "utf-8").split(/\r?\n/)[0] ?? "").trim();
+  } catch {
+    host = "";
+  }
+  const known = OWNER_FORM_HOSTS.includes(host);
+  const codexForm = `npx bkit decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
+  const otherForm = `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
+  lines.push(
+    "",
+    "Manager command:",
+    `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"`,
+  );
+  if (known) lines.push("Owner command:", host === "codex" ? codexForm : otherForm);
+  else
+    lines.push(
+      "Owner command, Codex:",
+      codexForm,
+      "Owner command, Claude, Cursor, OpenCode and Antigravity:",
+      otherForm,
+    );
+  return lines;
+}
+
 function pauseDisplay(file: string) {
   const counts = decisionRows(readIf, file)
     .filter((r): r is DecisionCountsRow => r.type === "decision-counts")
@@ -304,7 +369,7 @@ function pauseDisplay(file: string) {
   );
   const show: string[] = [];
   const loop = counts?.loop;
-  if (loop === undefined) return { ...rerun, show };
+  if (loop === undefined) return { ...rerun, show: whoMayAnswerLines(file) };
   const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
   if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
     show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
@@ -343,6 +408,8 @@ function pauseDisplay(file: string) {
         gateFirst: rerun.rerunFrom === "verify" || rerun.rerunFrom === "holistic",
       }),
     );
+  const who = whoMayAnswerLines(file);
+  if (who.length > 0) show.push(...(show.at(-1) === "" ? [] : [""]), ...who);
   return { ...rerun, show };
 }
 
@@ -1736,7 +1803,7 @@ export const decisionsCommand: CommandSpec = {
         file: "the decision file read",
         status: "the pause's Status: OPEN | ASSUMED | DECIDED",
         items:
-          "[{q, title, answer, by, assumed, rejected, deferred, fixTask}], answer null while unanswered",
+          "[{q, title, answer, by, assumed, rejected, deferred, fixTask, flag?}], answer null while unanswered, or with a flag when a manager answer stands outside an active managed run bound to the file's FID",
       },
       exitCodes: {
         [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
@@ -1744,19 +1811,25 @@ export const decisionsCommand: CommandSpec = {
       run: (ctx) => {
         const file = path.resolve(ctx.cwd, String(ctx.flags.file));
         const items = pauseOf(file).items;
+        const fid = path.basename(path.dirname(file));
+        const bound = items.some((i) => i.by === "manager") && managedRunFor(ctx.cwd, fid) !== null;
         ctx.emit({
           file: path.relative(ctx.cwd, file),
           status: pauseStatus(readIf, file),
-          items: items.map((i) => ({
-            q: i.n,
-            title: i.title,
-            answer: i.decision,
-            by: i.by,
-            assumed: i.assumed,
-            rejected: i.rejected,
-            deferred: i.deferred,
-            fixTask: i.fixTask,
-          })),
+          items: items.map((i) => {
+            const stray = i.by === "manager" && !bound;
+            return {
+              q: i.n,
+              title: i.title,
+              answer: stray ? null : i.decision,
+              by: i.by,
+              assumed: i.assumed,
+              rejected: i.rejected,
+              deferred: i.deferred,
+              fixTask: i.fixTask,
+              ...(stray ? { flag: `manager answer outside an active managed run for ${fid}` } : {}),
+            };
+          }),
         });
         return EXIT.OK;
       },
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 8d793d278..02b1b347d 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -160,7 +160,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
-A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+A resume reads `verificationRecovery` before this section applies or asks; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
 
 1. Derive the decision number:
    ```bash
@@ -243,8 +243,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
-   - Offer only the file's options for each question; NEVER add one.
+   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
      ```bash
@@ -260,12 +260,14 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
        - On a loop pause, items need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
-       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+       - Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
        - Record the wait with the `owner-pause` block above.
-       - **Wait:** End the turn and wait for the answers.
+       - **Wait:** End the turn.
      - **Else** → step 5.
 5. Apply each decision:
-   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+   - A `flag` item is unanswered, manager's choice aside:
+     - Record the owner's reply, `--by=owner`.
    - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
@@ -296,7 +298,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape it by the owner's direction, if given.
+       - Follow the owner's direction.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 83210ca71..3362095cf 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -188,7 +188,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
-A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+A resume reads `verificationRecovery` before this section applies or asks; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
 
 1. Derive the decision number:
    ```bash
@@ -271,8 +271,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
-   - Offer only the file's options for each question; NEVER add one.
+   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
      ```bash
@@ -288,12 +288,14 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
        - On a loop pause, items need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
-       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+       - Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
        - Record the wait with the `owner-pause` block above.
-       - **Wait:** End the turn and wait for the answers.
+       - **Wait:** End the turn.
      - **Else** → step 5.
 5. Apply each decision:
-   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+   - A `flag` item is unanswered, manager's choice aside:
+     - Record the owner's reply, `--by=owner`.
    - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
@@ -324,7 +326,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape it by the owner's direction, if given.
+       - Follow the owner's direction.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 82b788201..4b591ee0d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -402,3 +402,4 @@
 {"schema":3,"ts":1798169411491,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":17,"lastConfirmed":1798169411491}
 {"schema":3,"ts":1798171169766,"kind":"friction","key":"build-decision-route-field-hand-set/1300-manager-s-answer","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"Decision row route field set by hand instead of from decisions route record","description":"The orchestrator passed --field=route=gate-rerun to steps finish --step=build-decision for build-decision-1-3.md; decisions route printed record: verify. The status log is append-only, so the row stays with the wrong route value.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d8694b1bdd22c9b8bcf332c7418742f399469db6"}}
 {"schema":3,"ts":1798175357501,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798175357501}
+{"schema":3,"ts":1798195163241,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798195163241}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index c95d2bbce..0df55093f 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1269,7 +1269,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:515`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:517`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:219`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -2147,10 +2147,12 @@ Clause section lines:
   - `.bkit/workflows.md` § Managed-run ask-point authority
 
 ```text
-**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=worker` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record an assumption with `bkit decisions apply --by=manager --step=N [--goal=G]` (the deciding step, goal) instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 ```
 
 ```retired
+**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=worker` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record an assumption with `bkit decisions apply --by=manager --step=N [--goal=G]` (deciding step, goal) instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
 **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
 ```
@@ -11148,7 +11150,7 @@ Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}
 **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 Check a red gate against the base commit, before the file exists. **If** `GATE_VERDICT` = FAIL **or** `PAUSE_QUESTION` = `TESTS_LOOP` → set `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`, `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10, or `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log` otherwise:
 One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
-Offer only the file's options for each question; NEVER add one.
+Offer only the file's options; NEVER add one.
 `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
 Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
 **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
@@ -11156,7 +11158,7 @@ Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix pe
 Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
 **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
 **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
-Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
 Route — first match wins:
 **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
 **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
@@ -11173,7 +11175,7 @@ On success → **Decision Pause** step 2's final hold, then step 3.
 On a loop pause, items need no decision.
 **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
 Record the wait with the `owner-pause` block above.
-**Wait:** End the turn and wait for the answers.
+**Wait:** End the turn.
 Apply each decision:
 [recommend-do-not-decide; major-changes] **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
 **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
@@ -11194,7 +11196,7 @@ Keep it open; Step 7 builds it.
 Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
 Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
 Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-Shape it by the owner's direction, if given.
+Follow the owner's direction.
 Place it:
 **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
 **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
@@ -11392,7 +11394,9 @@ Re-read the issue's labels after the push, to report a removed `bkit:auto`:
 Labels re-read before the close commit
 Lock released
 PR created
-**If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+**If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+A `flag` item is unanswered, manager's choice aside:
+Record the owner's reply, `--by=owner`.
 **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
 Before `tests plan-check`, record the fix task `{N}`:
 **If** `decisions answers` already lists `Fix now` → `{ANSWER_FLAGS}` = empty.
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index b2c9930ce..1ffb6afbb 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -102,7 +102,7 @@ Each `kind` goes to one file. Its writers:
 
 **Writers are exhaustive:** Only the agents listed as writers for a kind may write that kind, with no exceptions. For the five `bkit ledgers append` kinds, this column is `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`, the check that `append` runs. `telemetry.test.ts` fails when either side changes alone.
 
-**Decisions go to two records:** `docs/decisions.jsonl` holds an architecture or technology decision, an owner decision, or a recommendation an agent writes for the owner to reconsider; its `decided.by` says which (`owner` or `agent`). A choice an orchestrator takes at a workflow decision point without the owner (`Decide or ask`) goes to the run as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), with its deciding step, never to the ledger. Readers treat ledger rows as strong pointers and decide again by `Decision order`. `ledgers append --ledger=decisions` derives `decided.by` from the `--invocation` writer and refuses a decision row without one, takes `--step` (1-6) and `--goal` (step 6) into `decided`, and refuses a row that supplies `decided`. A call made with `--invocation` also writes a `decision-ledger-append` row (key and ts of each revision) into that run's `status.jsonl`; the run's summary lists exactly the agent revisions its own receipts link, under `## Decisions Taken Without You`.
+**Decisions go to two records:** `docs/decisions.jsonl` holds an architecture or technology decision, an owner decision, or a recommendation an agent writes for the owner to reconsider; its `decided.by` says which (`owner` or `agent`). A choice an orchestrator takes at a workflow decision point without the owner (`Decide or ask`) goes to the run as a `decision-answer` row (`bkit decisions apply --by=worker` or `bkit decisions record`), with its deciding step, never to the ledger. Readers treat ledger rows as strong pointers and decide again by `Decision order`. `ledgers append --ledger=decisions` derives `decided.by` from the `--invocation` writer and refuses a decision row without one, takes `--step` (1-6) and `--goal` (step 6) into `decided`, and refuses a row that supplies `decided`. A call made with `--invocation` also writes a `decision-ledger-append` row (key and ts of each revision) into that run's `status.jsonl`; the run's summary lists exactly the agent revisions its own receipts link, under `## Decisions Taken Without You`.
 
 **Stats readers keep `utility` rows apart:** `bkit stats` and the harvest report read `outcome`, `counter` and `compliance` rows in two groups: rows a workflow wrote, and rows a direct chat wrote (`by.workflow` `utility`). Each figure (run counts, durations, change size vs failures, attempt-counter trust, compliance rates, build challenge size, agent context peaks) is computed once per group, and no figure adds the two together, because no workflow run stands behind a `utility` row. The harvest's run check reads workflow `outcome` rows only, since a `utility` row has no run log.
 
@@ -459,8 +459,8 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 
 **Known exceptions** (kept because the engine reads them by exact value):
 
-- `decision-answer.by` also takes `headless` and `rerun`, which record how the answer was taken rather than who gave it.
-- `decision-answer.why` holds a fixed set (`ask:false|headless`).
+- `decision-answer.by` holds `owner`, `manager`, `worker`, and `ship` from `decisions pending --defer`; it says who decided.
+- `decision-answer.why` holds a fixed set (`ask:false|headless|settled|rerun|managed-run`) and says how. A re-run row says `by: manager` in a bound managed run, else `by: owner`.
 - Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index d20711d55..23ab0ed70 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -320,7 +320,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
+| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=worker` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
diff --git a/.bkit/version b/.bkit/version
index 35520bd63..84a1a4e26 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "7c723c244b8b2e78ec307ccb14c81254c8fef944972adf8d23cc9d1e9544a8a3",
+    ".claude/commands/bkit-build.md": "8549d00631dbe1422c67b44fce3e8176fae0a29d1b77534ea2def24c0919dec8",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "2f37f0e9453476ff506bc48e5e219be2c3d811cc937742cef2b06935285c284c",
+    ".cursor/commands/bkit-build.md": "cf4632140312c309308c76cde5e43e16ce316c2f5428226fe3feaeef09c50a3b",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "87cdc38073ced2361500120f5ebe4d2d5d184a6565c65611977c3b85b0f9e06c",
+    ".opencode/commands/bkit-build.md": "e90748ec30161ddada91ca7da46fbb4ab1b55618eeb13b00739b2dc4681437d4",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "71be82f92d07ad3c6a4ab37185be19f2a44590191cbb9acce5f22a813ec8165f",
-    ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
-    ".bkit/providers.md": "6252ed907caa8627b746251438e291d0721d8cc94d862e10d38d05b7ec3b1145",
+    ".bkit/jsonl.md": "d8e44855f91b54f30e9ccffeb889a0fcc87fdfecc54dbdc288ed5a10629cd212",
+    ".bkit/providers.md": "82055672a2997a0eea0cc68382aeee08115568c24876015d0db692dde230235d",
     ".bkit/prompts.md": "0fe0a373641e265ac5ce676f7832b3863a8b19675c236a6a5e1199227ffcc4f0",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "a5c5988048351b00480cc720f7de8171d277508cbe412f86179c37369beaaa04",
+    ".bkit/workflows.md": "e3acdae6fb3f95d9ef11dbf8edeb5a6ceaf2fb84f1f05277925c9ef09ce898c9",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 7968e4feb..af227b5a4 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -313,7 +313,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and, for a worker or manager answer, `why` (`ask:false`, `headless`, `settled`, `rerun` or `managed-run`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
@@ -536,7 +536,7 @@ Each step posts its own fenced section as a fresh comment.
 | --- | --- |
 | Design or plan review | The corresponding update in the same review round. PASS resolves its findings; CONCERNS replaces the review's findings with the update's remaining optional findings. |
 | Disproven design spike claim | A passing design update addresses its design impact. Claims recorded under `Unsettled` remain concerns. |
-| Failed group execution or gap remediation | The latest passing verification of the same group, after the failure; a later passing holistic verification with 0 failures also covers it, because a `Fix now` can move the fix into a new group. A group that paused for the owner can also be covered by the verify-pause row below. A failed gap remediation, of a group or holistic, is also covered when all of these hold: its own gate's last run passes; that run follows a pause that is later than the failure; the pause names that loop (`From`, and `Group` for a group) and its `Source changed` reads `false`. A `decision-answer` with `by` = `rerun` records a resume. An owner or headless retry instead needs a previous FAIL of the same gate and attempt before the failed fix, counts qualifying the open pause for `gateRerun`, and a Q1 `Try again` answer before that pause's `build-decision` row with `route` = `retry`. Apart from pending takeover test steps, the next completed step must be that same gate and attempt with a clean PASS. A missing `Source changed` keeps the FAIL, because a missing value cannot show that the source stayed the same, and the re-run skips the verification that would check it. Separate remediation warnings and flakes remain concerns. |
+| Failed group execution or gap remediation | The latest passing verification of the same group, after the failure; a later passing holistic verification with 0 failures also covers it, because a `Fix now` can move the fix into a new group. A group that paused for the owner can also be covered by the verify-pause row below. A failed gap remediation, of a group or holistic, is also covered when all of these hold: its own gate's last run passes; that run follows a pause that is later than the failure; the pause names that loop (`From`, and `Group` for a group) and its `Source changed` reads `false`. A `decision-answer` with `why` = `rerun` records a resume. An owner or headless retry instead needs a previous FAIL of the same gate and attempt before the failed fix, counts qualifying the open pause for `gateRerun`, and a Q1 `Try again` answer before that pause's `build-decision` row with `route` = `retry`. Apart from pending takeover test steps, the next completed step must be that same gate and attempt with a clean PASS. A missing `Source changed` keeps the FAIL, because a missing value cannot show that the source stayed the same, and the re-run skips the verification that would check it. Separate remediation warnings and flakes remain concerns. |
 | Failed group verification, group gate or holistic gate | A later passing holistic verification (verify) or a later passing Step 12 run (group gate, holistic gate), with 0 failures. |
 | Failed group execution, verification or gap remediation before a verify pause | The pause's decision file answers every item, and each `Fix now` item's `fixTask` names a task that is ticked and covered by a passing verification in its own group after the pause. A pause whose items are all `Accept` needs no fix task. FAIL rows only: remediation warnings and the accepted items stay concerns. An unanswered item, a missing or wrong `fixTask`, or an unticked or unverified fix task keeps the FAIL. |
 | Failed diagnose or test-fix step (build Steps 13 and 14, debug Steps 6 and 7) | A later passing test run in the same run with 0 failures on the same scope as the run the step followed clears a failed test fix. A failed build diagnose step (build Step 13) it answers is reported as a concern (`{step} FAIL, tests passed since ({run})`), not cleared, so the verdict is CONCERNS. A scope that differs or is missing keeps the FAIL. A failed debug diagnose step (debug Step 6) or soak step (debug Step 8) is not cleared by a later pass. The failed run stays listed under `## Tests` and `Assessment History`, and the flake behind it is not a concern. |
@@ -1002,7 +1002,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
+| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions route --rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
 **Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
@@ -1014,15 +1014,15 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
 - **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
-- **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
+- **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=worker`, `manager` or `owner`) writes no row for a file `decisions check` refuses and exits 6 (owner passes an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
-  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
+  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
 - **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
-- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
+- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `worker`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
+- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `worker`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
@@ -1051,7 +1051,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs Build's `bkit decisions route` or Debug's and Ship's `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`), or with `ask` false or headless unless an owner or manager answer followed the pause's question (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover; the row stays listed in `## Decisions Taken Without You` but settles nothing, so a resume in a live session asks the stopped question even with `ask` false, a headless resume stops again, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD`, a group's `comments` text aside, or when `bkit.testing.maxLoadPerCore` takes another value → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=worker --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
@@ -1086,10 +1086,12 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 **Active-run boundary and resolution:**
 
 - Group `2` and Group `3` exceptions apply only when `<git-common>/bkit-outbox/manage/*/active` exists and the session is dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`.
-- Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions.
+- Standalone `/bkit-*` runs, unrelated ad hoc chats, and finished runs never activate Group `2` or Group `3` exceptions.
 - **If** no active managed run covers the session → apply the base rules unchanged.
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
 - Any unclassified point fails closed to Group `4`.
+- At run start the manager writes its host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`. The `Who may answer` block prints that host's owner command form, or both forms labelled by host when the file is missing or names another host.
+- The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
 - Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 - Host-level execution modes, stray ask rules, worker mode inheritance and environment settings that keep managed runs smooth on every host live in `.bkit/providers.md` § Smooth managed runs.
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index c3d98a1a0..c657a8eed 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -169,7 +169,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
-A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+A resume reads `verificationRecovery` before this section applies or asks; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
 
 1. Derive the decision number:
    ```bash
@@ -252,8 +252,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
-   - Offer only the file's options for each question; NEVER add one.
+   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
      ```bash
@@ -269,12 +269,14 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
        - On a loop pause, items need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
-       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+       - Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
        - Record the wait with the `owner-pause` block above.
-       - **Wait:** End the turn and wait for the answers.
+       - **Wait:** End the turn.
      - **Else** → step 5.
 5. Apply each decision:
-   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+   - A `flag` item is unanswered, manager's choice aside:
+     - Record the owner's reply, `--by=owner`.
    - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
@@ -305,7 +307,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape it by the owner's direction, if given.
+       - Follow the owner's direction.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 2e0c65c01..62419ff58 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -168,7 +168,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
-A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+A resume reads `verificationRecovery` before this section applies or asks; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
 
 1. Derive the decision number:
    ```bash
@@ -251,8 +251,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
-   - Offer only the file's options for each question; NEVER add one.
+   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
      ```bash
@@ -268,12 +268,14 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
        - On a loop pause, items need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
-       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+       - Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
        - Record the wait with the `owner-pause` block above.
-       - **Wait:** End the turn and wait for the answers.
+       - **Wait:** End the turn.
      - **Else** → step 5.
 5. Apply each decision:
-   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+   - A `flag` item is unanswered, manager's choice aside:
+     - Record the owner's reply, `--by=owner`.
    - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
@@ -304,7 +306,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape it by the owner's direction, if given.
+       - Follow the owner's direction.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 9b91b29d8..3695bb237 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -172,7 +172,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
-A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+A resume reads `verificationRecovery` before this section applies or asks; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
 
 1. Derive the decision number:
    ```bash
@@ -255,8 +255,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
-   - Offer only the file's options for each question; NEVER add one.
+   - Show word for word: `PAUSE_SHOW`, each unanswered question (a `flag` item included) with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
+   - Offer only the file's options; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
      ```bash
@@ -272,12 +272,14 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
        - On a loop pause, items need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
-       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+       - Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
        - Record the wait with the `owner-pause` block above.
-       - **Wait:** End the turn and wait for the answers.
+       - **Wait:** End the turn.
      - **Else** → step 5.
 5. Apply each decision:
-   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
+   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep plan ticks.
+   - A `flag` item is unanswered, manager's choice aside:
+     - Record the owner's reply, `--by=owner`.
    - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including "yes" to an `Accept` recommendation).
      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
@@ -308,7 +310,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape it by the owner's direction, if given.
+       - Follow the owner's direction.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
diff --git a/DETAILS.md b/DETAILS.md
index 6e0efb497..be1e49bff 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2775 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index efb0c3365..1692fcd37 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -38,6 +38,7 @@ import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance,
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
 import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
+import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
@@ -181,6 +182,61 @@ function debugLoopQuestion(ctx, loop) {
     });
     return EXIT.OK;
 }
+/** Hosts whose owner command form is the `npx` one; the other four hosts take the quoted bkit path. */
+const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"];
+/**
+ * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
+ * question the options each side may answer, then the manager command and the owner command in the
+ * form the run's `host` file names, or both forms labelled by host when it names none.
+ */
+function whoMayAnswerLines(file) {
+    const dir = path.dirname(file);
+    const run = managedRunFor(dir, path.basename(dir));
+    if (run === null)
+        return [];
+    const items = pauseOf(file).items.filter((i) => i.decision === null);
+    if (items.length === 0)
+        return [];
+    const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
+    const readAt = (rel) => readIf(path.resolve(top, rel));
+    const lines = ["Who may answer:"];
+    for (const it of items) {
+        const manager = [];
+        const owner = [];
+        let ownerPoint = "";
+        it.options.forEach((option, i) => {
+            const who = whoMayAnswer(readAt, file, it, option);
+            const label = `${letterAt(i)}) ${option}`;
+            if (who.by === "manager")
+                manager.push(label);
+            else {
+                owner.push(label);
+                ownerPoint = who.point;
+            }
+        });
+        if (manager.length === 0)
+            lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
+        else
+            lines.push(`Q${it.n}: manager may answer ${manager.join(", ")}.${owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`}`);
+    }
+    const bkit = resolveBkitBinary(top);
+    let host = "";
+    try {
+        host = (fs.readFileSync(path.join(run, "host"), "utf-8").split(/\r?\n/)[0] ?? "").trim();
+    }
+    catch {
+        host = "";
+    }
+    const known = OWNER_FORM_HOSTS.includes(host);
+    const codexForm = `npx bkit decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
+    const otherForm = `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
+    lines.push("", "Manager command:", `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"`);
+    if (known)
+        lines.push("Owner command:", host === "codex" ? codexForm : otherForm);
+    else
+        lines.push("Owner command, Codex:", codexForm, "Owner command, Claude, Cursor, OpenCode and Antigravity:", otherForm);
+    return lines;
+}
 function pauseDisplay(file) {
     const counts = decisionRows(readIf, file)
         .filter((r) => r.type === "decision-counts")
@@ -190,7 +246,7 @@ function pauseDisplay(file) {
     const show = [];
     const loop = counts?.loop;
     if (loop === undefined)
-        return { ...rerun, show };
+        return { ...rerun, show: whoMayAnswerLines(file) };
     const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
     if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
         show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
@@ -218,6 +274,9 @@ function pauseDisplay(file) {
             recommended: loop.recommended,
             gateFirst: rerun.rerunFrom === "verify" || rerun.rerunFrom === "holistic",
         }));
+    const who = whoMayAnswerLines(file);
+    if (who.length > 0)
+        show.push(...(show.at(-1) === "" ? [] : [""]), ...who);
     return { ...rerun, show };
 }
 // ---------------------------------------------------------------------------
@@ -1364,7 +1423,7 @@ export const decisionsCommand = {
             output: {
                 file: "the decision file read",
                 status: "the pause's Status: OPEN | ASSUMED | DECIDED",
-                items: "[{q, title, answer, by, assumed, rejected, deferred, fixTask}], answer null while unanswered",
+                items: "[{q, title, answer, by, assumed, rejected, deferred, fixTask, flag?}], answer null while unanswered, or with a flag when a manager answer stands outside an active managed run bound to the file's FID",
             },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
@@ -1372,19 +1431,25 @@ export const decisionsCommand = {
             run: (ctx) => {
                 const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                 const items = pauseOf(file).items;
+                const fid = path.basename(path.dirname(file));
+                const bound = items.some((i) => i.by === "manager") && managedRunFor(ctx.cwd, fid) !== null;
                 ctx.emit({
                     file: path.relative(ctx.cwd, file),
                     status: pauseStatus(readIf, file),
-                    items: items.map((i) => ({
-                        q: i.n,
-                        title: i.title,
-                        answer: i.decision,
-                        by: i.by,
-                        assumed: i.assumed,
-                        rejected: i.rejected,
-                        deferred: i.deferred,
-                        fixTask: i.fixTask,
-                    })),
+                    items: items.map((i) => {
+                        const stray = i.by === "manager" && !bound;
+                        return {
+                            q: i.n,
+                            title: i.title,
+                            answer: stray ? null : i.decision,
+                            by: i.by,
+                            assumed: i.assumed,
+                            rejected: i.rejected,
+                            deferred: i.deferred,
+                            fixTask: i.fixTask,
+                            ...(stray ? { flag: `manager answer outside an active managed run for ${fid}` } : {}),
+                        };
+                    }),
                 });
                 return EXIT.OK;
             },
diff --git a/docs/capabilities.md b/docs/capabilities.md
index d168984da..4e3b9284b 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2775 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>48 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>51 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -369,7 +369,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_decisions -->|46| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_decisions -->|48| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tests_base -->|39| n_bkit_core_engine_commands_workflow_junit
@@ -394,6 +394,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_summary -->|26| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_decisions -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_run_facts -->|24| n_bkit_core_engine_shared_chats
@@ -401,7 +402,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
-  n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_opencode -->|23| n_bkit_core_engine_install_write
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
@@ -466,6 +466,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_summary_findings
@@ -490,7 +491,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_compaction_advice -->|11| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_open_decision -->|11| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_status -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 8ef52f33c..bfdc90ccd 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -40,8 +40,8 @@ flowchart LR
 | Ledger `repo`, `references` | String, optional string array | No | Repository slug and references to features, issues, PRs, commits or paths. |
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
-| Status `decision-answer` `step`, `goal`, `evidence`, `why` | Optional number, optional strings | No | The `Decision order` step that picked the answer, the goal when step 6 decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), and `why` (`settled` for settled open questions). Rows written earlier omit them. |
-| Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner or headless answers for `Question: PLAN_REVIEW` pauses. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
+| Status `decision-answer` `step`, `goal`, `evidence`, `why` | Optional number, optional strings | No | The `Decision order` step that picked the answer, the goal when step 6 decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), and `why`, which says how the answer was taken: `ask:false`, `headless`, `settled` (settled open questions), `rerun` or `managed-run`. `by` says who decided: `owner`, `manager`, `worker`, or `ship` from `decisions pending --defer`. Rows written earlier omit them. |
+| Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner or worker answers for `Question: PLAN_REVIEW` pauses; a `manager` answer is refused. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
 | Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
 | Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
diff --git a/docs/observability.md b/docs/observability.md
index e7505165c..233b617bc 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -102,7 +102,7 @@ Write friction in the active worktree's ledger. A failed friction write emits on
 
 A `bkit` command that fails before any write prints a structured error with `effects: none`, `correctable` and, for ledger appends, a `scope`; an uncertain write prints `effects: uncertain`. An append success prints a `receipt` (`operation`, `replayed`, per-row `key` and `ts`); a corrected retry adds `correction` (`scope`, `used`, `limit`, `verified`). Status rows `correction-rejected`, `correction-candidate`, `correction-succeeded` and `ci-handoff` record the recovery path in the run's status log; a runless (standalone) invocation keeps its correction events in `<outbox>/invocation-context/<id>.corrections.jsonl` next to the receipt (the `invocation-context/` folder is `0700`, the `<id>.corrections.jsonl` file `0600` whether created or found), and its two-retry budget is per invocation. None of them stores a secret, a row body or a token. A ledger operation's intent (the prepared row bytes) and receipt live in `<git common dir>/bkit-outbox/ledger-operations/<root hash>.jsonl` (0600 file, 0700 directories), never in a committed or unioned path, so no row body reaches committed content through the operation store.
 
-**Decision rows in the run summary.** Each decision revision a run appends is linked by a `decision-ledger-append` row in that run's `status.jsonl`, carrying the invocation, step, key and exact `ts`. `bkit workflows summary` matches the links to canonical winning rows, so the summary lists only its own run's agent-written rows, each with its key, step and deciding goal under `## Decisions Taken Without You`. If the ledger write succeeds and the link write fails, the call exits with the stage error `decision rows reached {ledger}, but linking them to the run's status.jsonl failed (...); repeat the identical call (operation {id}) to finish the link`. An in-run decision append with no `--operation` gets one the engine issues from the invocation and the rows, so repeating the identical call writes the missing link and no second ledger row. Agent-written rows since the run began that have no link (legacy rows, or another run's) are not attributed: the summary prints one line saying linkage is unavailable and how many rows it skipped.
+**Decision rows in the run summary.** Each decision revision a run appends is linked by a `decision-ledger-append` row in that run's `status.jsonl`, carrying the invocation, step, key and exact `ts`. `bkit workflows summary` matches the links to canonical winning rows, so the summary lists only its own run's agent-written rows, each with its key, step, deciding goal and who decided (`worker` or `manager`) under `## Decisions Taken Without You`. If the ledger write succeeds and the link write fails, the call exits with the stage error `decision rows reached {ledger}, but linking them to the run's status.jsonl failed (...); repeat the identical call (operation {id}) to finish the link`. An in-run decision append with no `--operation` gets one the engine issues from the invocation and the rows, so repeating the identical call writes the missing link and no second ledger row. Agent-written rows since the run began that have no link (legacy rows, or another run's) are not attributed: the summary prints one line saying linkage is unavailable and how many rows it skipped.
 
 **Manager unsticks in the run summary and managed Failure Path hand-off.** When active-run `directed-fix` (`by: manager`) rows exist in `status.jsonl`, `bkit workflows summary` emits `## Manager Unsticks` with distinct episode count, commit row count, step, effort and model before and after, commits, files and why, omitting the section when zero episodes exist and excluding `by: owner` rows. In a managed run, `bkit workflows fail` exits 8 (`handoff: "manager"` or `"owner"`) before writing or releasing the lock while episodes remain or owner confirmation is needed, and exits 17 when `bkit.workflows.<workflow>.escalate` is missing or invalid.
 
diff --git a/docs/testing.md b/docs/testing.md
index b07b226bf..f0b3abc44 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -800,10 +800,10 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | --- | --- | --- |
 | `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), omitting removed strategy fields; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
 | `commands/workflow/status.test.ts` | Unit | `debugMode`/`pushMode` meta (run-level over step); last verdict / failures; `repeatTests` from failing tests that repeat across distinct earlier attempts of every run (per group gate, a row without `failedTests` counting as none; a gate row from an older attempt or run than the round the fix follows gives no repeats; legacy rows carrying `strategy` fold and resume cleanly); `--require` failures (including `--require=strategy` rejected) |
-| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice including settled-question rows with their evidence, `None` when empty, ship rollup of the feature's earlier design, plan, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. |
+| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `why` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice including settled-question rows with their evidence, `None` when empty, ship rollup of the feature's earlier design, plan, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. |
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Unit (markdown-invariant) | Every owner question lists lettered options with effects, a Recommended line and a Default line; Debug's Loop Question is checked on the lines `bkit decisions counts --loop=fix\|soak` prints. |
-| `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
+| `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=worker --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager. |
 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | Unit (markdown-invariant) | The `Sensitive files` rule in build and debug: build prompts (`plan-tasks`, `plan-gaps-remediate`, `plan-tests`) log an unnamed sensitive-file change `BLOCKED` against the plan's `Sensitive-file changes` list (with `Fix now` bound to `owner`, `fixTask`, file, rule, and approved change) and `plan-convert` resets unconfirmed lists to `None`; the build Decision Pause titles task-owned gaps with `Task {N}`, asks with `Recommended: none`, keeps blocked unticked tasks in place on `Fix now`, and routes Step 14 `TESTS_LOOP` sensitive-file blocks using the latest remediation/diagnosis logs; debug asks `**Q1 — Sensitive file:**` between Steps 6 and 7 (after the soak switch, and on resume only after exit-4/`CI_GENERATION` checks) and before Step 8 soak `steps finish`, routing headless on `RUNTIME_HEADLESS`, re-asking unknown replies, scoping approval to file and change, starting soak with none, and stopping with a handover, never the Failure Path; `reproduce` carries the rule |
 
@@ -982,7 +982,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base` and `--diagnose`: local run at the base commit in a worktree, CI evidence at the base sha, pinned recursive nested-report order and numeric values, run mode and install setting; immutable `localEvidence` capture at completion, a complete capture read as recorded with no hash or resolved-path re-check and a capture file shorter than its manifest read as unknown, overlapping executed gates and raw-75 queue-only contenders sharing requested output paths, unambiguous report-replacement isolation, two distinct classes in one file run once, incomplete/legacy/tampered `failedTestsTruncated` unknown handling with preserved formal denominators, over-100-failure captures, same-journal same-log ambiguity and resume/retry boundary separation, producer-backed lock-wait and refusal preservation with runner-entry proof, and exact output provenance for passing-only XML, custom log suffixes, repeated `--out` receipts, `--artifact` tamper under `docs/plans/`, pre-existing source collisions, unsafe files and mid-run mutations. |
 | `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | Run-start slop bases stay fixed when local dev advances or merges; debug runs, empty overrides, missing or invalid parents, non-ancestors, no file and mutable refs retain their specified behavior. Closed and superseded runs supply no slop base; a newer active debug run supplies its own start only to a matching debug call. `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.plan.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
-| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--confirm` or `--reject`; `--by=rerun`; `--fix-task` alone with no `--by`, and refused with `--by`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, exit 2 with nothing written for a missing or unknown `From` or a verify pause with no `Group`, on the settled path and with `--rerun`, grants once, ticks once, `--rerun`, takeover and missing-commit recovery, including a pause counted with no `Source changed`); `decisions counts` derives `sourceChanged` from the code files committed since the verification's commit and rejects `--source-changed`; `decisions counts --loop=fix\|soak` prints the debug Loop Question with nothing written; `decisions record` writes settled-question rows for `design.questions` and `plan.questions` with required, checked `--evidence` and `why: "settled"`. |
+| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=worker`; `--by=manager`; `--by=owner` with `--answer`, `--confirm` or `--reject`; `--fix-task` alone with no `--by`, and refused with `--by`) on a file no counts row names; worker on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, exit 2 with nothing written for a missing or unknown `From` or a verify pause with no `Group`, on the settled path and with `--rerun`, grants once, ticks once, `--rerun`, takeover and missing-commit recovery, including a pause counted with no `Source changed`); `decisions counts` derives `sourceChanged` from the code files committed since the verification's commit and rejects `--source-changed`; `decisions counts --loop=fix\|soak` prints the debug Loop Question with nothing written; `decisions record` writes settled-question rows for `design.questions` and `plan.questions` with required, checked `--evidence` and `why: "settled"`. |
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact; `sourceChangedSinceVerify` counts only code files committed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`, finds that commit's rebased copy, and reads unknown when no commit holds the row; `settledPause`, `isPauseSettled`, `sourceChangedSinceVerify`, `skipProblem` and `gateRerunAtCounts` share one rule across missing `Source changed`, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide and verify Fix now tasks. |
 | `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate Loop names for `decisions counts --loop` (verify, holistic, tests, fix, soak) come from this table. |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
