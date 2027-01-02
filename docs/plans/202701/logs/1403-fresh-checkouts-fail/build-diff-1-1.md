diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 2ad43a108..07c77b096 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -72,6 +72,7 @@ tools:
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Headless browser tests:** Run browser tests headless, never in a window on the desktop. **If** a test needs a real window → run it on an isolated display or in CI, else report it as not run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
+- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`).
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
 - **Own cleanup only:** Stop or delete only containers, databases and processes that your own run started, matched by exact project ID, worktree path or process ID, NEVER by name pattern, age or count.
 - **Tests discriminate:** Assert on the surface the behaviour changes, so the test fails when the behaviour breaks. Do not assert only a transport status (e.g. HTTP 200) or a proxy surface, and do not mock away the boundary under test.
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index d1dd8cebf..0d173f01a 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -413,7 +413,7 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths and needles, plus one diff per matched path under `files` — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. Maps every plan task group to the `.agents/skills/<skill>/SKILL.md` paths its tasks use (`## Skills by Group`), which the group's brief lists for the build agents to read. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. Re-invoked with the tests verify named → restores each `test-loosened` one, and corrects each `test-wrong` one without loosening an expectation. |
-| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. Runs only its `TEST FIRST` files and other changed test files, lint and types, never `bkit tests changed` or a gate; logs `RUN — {command}` before each run and hands nothing back while a run is alive. |
+| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. Runs only its `TEST FIRST` files and other changed test files, lint and types, never `bkit tests changed` or a gate; logs `RUN — {command}` before each run and hands nothing back while a run is alive. Probes direnv for a secret before it logs it as missing. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; a `not-green` gap whose code meets the task but whose test looks in the wrong place → `test-wrong`, named on the `Loosened` line for the tests step, and `Fixable: false` when an earlier verify of the group logged it; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). Logs `RUN — {command}` before each generate, changed-test and gate run, and again after exit 81. |
 | `bkit-build-challenge-1` | Pre-ship review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 2245f99f0..3bc98aaad 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -161,7 +161,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
-- **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
+- **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and never works on `dev`: design, plan and build leave a clean `dev` for `feat/{FID}` and refuse one with uncommitted changes. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
 - **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. It removes the worktree and `feat/{FID}`, releases the lock and starts the disk clean-up only after the sync, so a close stopped during the install can be run again. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
@@ -1443,7 +1443,7 @@ All phase workflows run in `.worktrees/{FID}` (gitignored), with one worktree pe
 | --- | --- | --- |
 | `created` | `--worktrees`, no `.worktrees/{FID}` | `git worktree prune`; adds the existing local `feat/{FID}`, else tracks `origin/feat/{FID}`, else cuts `feat/{FID}` off the base: a freshly fetched `origin/dev` (explicit refspec — a clone whose fetch refspec skips `dev` still gets a current base; origin unreachable → exit 4, nothing minted), or local `dev` when it is a fast-forward of `origin/dev` — dev pushes wait for a human, so local `dev` routinely holds commits `origin/dev` lacks; push `dev` before the feature PR. Local `dev` diverged from `origin/dev` → `origin/dev`, narrated. Writes the `.worktree-owned` marker in `{OUTBOX}` |
 | `resumed` | `--worktrees`, `.worktrees/{FID}` registered | Design, plan and build fetch `origin/dev`, handle leftovers as described below, then rebase onto the same base as a new worktree. Debug preserves the branch history. Ship skips this rebase. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after the carry commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. A conflict leaves the rebase in progress and returns exit 3 (§ Rebase Conflict Tiering). Setup returns exit 9 if it cannot set aside the leftovers or start the rebase. A refused fix step (Step 9 or the holistic fix) is re-reached through the verify before it, and that re-run counts as one verify round. A plain directory at the path → exit 10, never rebases the main checkout |
-| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install |
+| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install. Design, plan and build on a clean `dev` first switch to `feat/{FID}`: the local one, else `origin`'s, else a new one off the base, freshly fetched |
 
 Before a resume rebase, setup checks which untracked `.gitignore` files the carry commit needs. It keeps a rule file if removing it would expose a file Git already ignores, accounting for nested rules, the configured excludes file and the tracked rules that cleanup restores. If cleanup would hide a selected rule from a retry, or setup cannot verify that `core.excludesFile` names the same regular file before and after cleanup, it preserves user files and the index. The failure handler may still write its sentinel and diagnostic log. The check accepts ordinary repository-relative paths, including alternate case spellings on case-insensitive filesystems, and refuses paths through symbolic links or `..` components. The ignored files stay on disk through later resumes.
 
@@ -1462,7 +1462,7 @@ Then, for `created` / `resumed` worktrees only:
 - **direnv:** a worktree `.envrc` byte-identical to the main checkout's gets `direnv allow` (`direnvAllowed`), so the worktree carries the trust given there and nothing more. A differing `.envrc` or a failed `direnv allow` → narrated, never fatal, with a warning that the pre-push hook blocks the first push until a human reads the file and runs `direnv allow .`. direnv missing → narrated; the hook then loads no `.envrc`. No git hook can do it: `core.hooksPath` (`.husky/_`) exists only after the install.
 - `logDir` created; `baseRef` = the base above; `baseSha` = `git merge-base {baseRef} HEAD` (design / plan anchor).
 
-Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
+Refused (exit 7): `main` as the working branch, `dev` with uncommitted changes (design, plan and build; the message names the files), `dev` as ship's branch, a detached HEAD, ship unable to switch to its branch, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
 
 **`/bkit-debug` adopts, never mints.** Debug resumes an existing worktree, adds one for an existing `feat/{FID}`, or remediates on the session's branch in place. It creates no new branch, because a fresh branch per debug run strands the fix off the surface whose CI actually failed. `main` is the one ineligible branch.
 
@@ -1847,6 +1847,8 @@ Tier order: a gate runs its tiers one after another, never two at once. Running
 
 Push gates execute through `bkit ci push-gate --gate=<script>`. It records successful full checks for incremental bookkeeping classification (§ Git hooks in `.bkit/templates.md`). Minimum local validation does not suppress required CI, and workflow test gates retain their declared scope.
 
+Worktree setup script: a project may declare `bkit:worktree:setup` to finish preparing a worktree, for example by building the packages that its other packages import. `bkit worktrees setup` runs it in a new or resumed worktree after the install succeeds, also when `bkit.workflows.worktrees.install` is false. A failing script fails the setup with its last output lines (exit 5, or 6 when it could not run), and the next setup runs it again. A project without the script sees no change.
+
 Dependency inspection: `bkit:deps:outdated` / `bkit:deps:audit` exist so prompts stop hardcoding `pnpm outdated` / `pnpm audit`; neither belongs in the table above. CI and pre-push gate: the copy-and-own `Check Dependency Audit` step (`bkit-tests-static`, `scripts/ci/bkit-check-dependency-audit.mjs`) fails on a high / critical advisory without an in-date `scripts/ci/bkit-accepted-advisories.json` acceptance, and the `.husky/pre-push` template runs the same gate above the gates (`deployments.md` § Dependency updaters).
 
 `bkit:test:file` is not a gate either: it runs one test file (bkit appends the repo-relative path as its argument) and writes a JUnit report to the path in `$BKIT_TEST_REPORT`. `/bkit-build` reads that report for test-first (§ Test-first). It is not seeded, because no default runs one file on every stack; the `test-file-script-missing` advisory (install, `bkit check`, `bkit upgrade`) hands over the line until it is declared. Call the runner directly: a task runner that caches results or runs dependent packages first breaks the one-file contract.
diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index a5deaf376..808e13b8d 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -2591,3 +2591,172 @@ describe("bkit worktrees remove", () => {
     expect(git(f.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
   });
 });
+
+describe("bkit worktrees setup — the project's own setup script", () => {
+  const SCRIPT = "bkit:worktree:setup";
+
+  /** A fixture whose `dev` declares the setup script, with a stub that can fail it alone. */
+  function declaring(): Fixture {
+    const f = fixture();
+    advanceDev(
+      f,
+      "package.json",
+      `${JSON.stringify({ private: true, scripts: { [SCRIPT]: "build-packages" } })}\n`,
+    );
+    fs.writeFileSync(
+      path.join(path.dirname(stubLog), PACKAGE_RUNNER),
+      `#!/bin/sh\necho "$PWD $*" >> "${stubLog}"\n` +
+        `if [ "$1" = "${SCRIPT}" ]; then echo setup-script-output; exit \${SCRIPT_EXIT:-0}; fi\n` +
+        `exit \${STUB_EXIT:-0}\n`,
+    );
+    return f;
+  }
+
+  /** The package-manager calls since the last read. */
+  function takeCalls(): string[] {
+    const calls = installCalls();
+    fs.rmSync(stubLog, { force: true });
+    return calls === "" ? [] : calls.split("\n");
+  }
+  const installed = (f: Fixture) => `${wtOf(f)} install --frozen-lockfile`;
+  const scripted = (f: Fixture) => `${wtOf(f)} ${SCRIPT}`;
+
+  it(
+    "setup runs the declared script and reports its failure",
+    async () => {
+      const ok = declaring();
+      const passed = await setup(ok.repo, "build", "--worktrees");
+      expect(passed.code, passed.err).toBe(0);
+      expect(takeCalls()).toEqual([installed(ok), scripted(ok)]);
+
+      const failing = declaring();
+      vi.stubEnv("SCRIPT_EXIT", "1");
+      const failed = await setup(failing.repo, "build", "--worktrees");
+      expect(failed.code, failed.err).toBe(5);
+      expect(failed.err).toContain(SCRIPT);
+      expect(failed.err).toContain("setup-script-output");
+      expect(takeCalls()).toEqual([installed(failing), scripted(failing)]);
+      // The next setup resumes the worktree and runs the script again.
+      vi.stubEnv("SCRIPT_EXIT", "0");
+      const again = await setup(failing.repo, "build", "--worktrees");
+      expect(again.code, again.err).toBe(0);
+      expect(again.json.mode).toBe("resumed");
+      expect(takeCalls()).toEqual([installed(failing), scripted(failing)]);
+
+      const absent = declaring();
+      vi.stubEnv("SCRIPT_EXIT", "127");
+      const notRun = await setup(absent.repo, "build", "--worktrees");
+      expect(notRun.code, notRun.err).toBe(6);
+      expect(notRun.err).toContain(SCRIPT);
+      takeCalls();
+
+      const broken = declaring();
+      vi.stubEnv("SCRIPT_EXIT", "0");
+      vi.stubEnv("STUB_EXIT", "1");
+      const noInstall = await setup(broken.repo, "build", "--worktrees");
+      expect(noInstall.code, noInstall.err).toBe(5);
+      expect(takeCalls()).toEqual([installed(broken)]);
+    },
+    localLimit(60_000),
+  );
+});
+
+describe("bkit worktrees setup — no worktrees, starting on dev", () => {
+  const BRANCH = `feat/${FID}`;
+  const WORKFLOWS_THAT_SWITCH = ["design", "plan", "build"];
+
+  /** A fixture on `dev` with nothing uncommitted: the untracked `.env` is removed. */
+  function cleanOnDev(): Fixture {
+    const f = fixture();
+    fs.rmSync(path.join(f.repo, ".env"));
+    return f;
+  }
+  const current = (f: Fixture) => git(f.repo, "branch", "--show-current");
+  const head = (cwd: string) => git(cwd, "rev-parse", "HEAD");
+
+  it(
+    "a run without worktrees leaves a clean dev for its branch",
+    async () => {
+      for (const workflow of WORKFLOWS_THAT_SWITCH) {
+        const f = cleanOnDev();
+        const tip = advanceDev(f, "b.txt", "new\n");
+        const r = await setup(f.repo, workflow);
+        expect(r.code, r.err).toBe(0);
+        expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, worktreePath: f.repo });
+        expect(current(f)).toBe(BRANCH);
+        // No feature branch anywhere: a new one is cut off a freshly fetched dev.
+        expect(head(f.repo)).toBe(tip);
+        expect(fs.existsSync(wtOf(f))).toBe(false);
+      }
+
+      const local = cleanOnDev();
+      git(local.repo, "switch", "-q", "-c", BRANCH);
+      git(local.repo, "commit", "-q", "--allow-empty", "-m", "local feature work");
+      const featTip = head(local.repo);
+      git(local.repo, "switch", "-q", "dev");
+      const r = await setup(local.repo, "build");
+      expect(r.code, r.err).toBe(0);
+      expect(current(local)).toBe(BRANCH);
+      expect(head(local.repo)).toBe(featTip);
+    },
+    localLimit(60_000),
+  );
+
+  it(
+    "a run without worktrees on a dev with uncommitted changes refuses and names the files",
+    async () => {
+      for (const workflow of WORKFLOWS_THAT_SWITCH) {
+        const f = cleanOnDev();
+        fs.writeFileSync(path.join(f.repo, "a.txt"), "edited\n");
+        fs.writeFileSync(path.join(f.repo, "untracked-note.txt"), "new\n");
+        const r = await setup(f.repo, workflow);
+        expect(r.code, r.err).toBe(7);
+        expect(r.err).toContain("a.txt");
+        expect(r.err).toContain("untracked-note.txt");
+        expect(current(f)).toBe("dev");
+        expect(git(f.repo, "branch", "--list", BRANCH)).toBe("");
+        expect(fs.readFileSync(path.join(f.repo, "a.txt"), "utf-8")).toBe("edited\n");
+      }
+
+      // One untracked file is enough.
+      const untracked = fixture();
+      const r = await setup(untracked.repo, "build");
+      expect(r.code, r.err).toBe(7);
+      expect(r.err).toContain(".env");
+      expect(current(untracked)).toBe("dev");
+    },
+    localLimit(60_000),
+  );
+
+  it(
+    "a run without worktrees takes the feature branch that origin holds",
+    async () => {
+      for (const workflow of WORKFLOWS_THAT_SWITCH) {
+        const f = cleanOnDev();
+        git(f.seed, "commit", "-q", "--allow-empty", "-m", "feature work");
+        git(f.seed, "push", "-q", "origin", `HEAD:${BRANCH}`);
+        const r = await setup(f.repo, workflow);
+        expect(r.code, r.err).toBe(0);
+        expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, worktreePath: f.repo });
+        expect(current(f)).toBe(BRANCH);
+        expect(head(f.repo)).toBe(head(f.seed));
+      }
+    },
+    localLimit(60_000),
+  );
+
+  it("a design run without worktrees cuts its branch off origin/dev while local dev is ahead", async () => {
+    const f = cleanOnDev();
+    fs.writeFileSync(path.join(f.repo, "held.txt"), "unpushed\n");
+    git(f.repo, "add", "held.txt");
+    git(f.repo, "commit", "-q", "-m", "held on local dev");
+    const tip = git(f.repo, "rev-parse", "origin/dev");
+
+    const r = await setup(f.repo, "design");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, baseRef: "origin/dev" });
+    expect(current(f)).toBe(BRANCH);
+    expect(head(f.repo)).toBe(tip);
+    expect(fs.existsSync(path.join(f.repo, "held.txt"))).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index 802d49c06..e97c08cc0 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -326,7 +326,8 @@ describe("bkit worktrees setup — adopt in place", () => {
     ["build", []],
     // Ship adopts by switching to its branch, so it only refuses when that lands on dev.
     ["ship", ["--branch=dev"]],
-  ])("%s refuses to work in place on dev", async (workflow, extraArgs) => {
+    // `repo` leaves `.env` untracked, so this `dev` is not clean.
+  ])("%s refuses to work in place on a dev that is not clean", async (workflow, extraArgs) => {
     const cwd = repo("dev");
     git(cwd, "branch", `feat/${FID}`);
     const r = await setup(cwd, workflow, ...extraArgs);
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index ac2457ce1..b14539ee7 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -30,7 +30,12 @@ import {
 import { APPEND_LEDGERS, gitCallEnv, gitEnv } from "../../ledgers/telemetry.js";
 import { parseJson } from "../../shared/json.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
+import { readPackageJson } from "../../shared/package-json.js";
+import {
+  COULD_NOT_RUN_EXIT_CODES,
+  installCommand,
+  scriptCommand,
+} from "../../shared/package-manager.js";
 import {
   CommandError,
   DEV,
@@ -1742,6 +1747,63 @@ function allowDirenv(root: string, wt: string, log: (m: string) => void): boolea
   return true;
 }
 
+/**
+ * Run `argv` in `cwd`, ending it after `ms` unless null; the exit status, with a spawn failure read as
+ * "could not run" and timeout as 124. A failure logs the last output lines.
+ */
+function runLogged(
+  cwd: string,
+  argv: string[],
+  log: (m: string) => void,
+  env: NodeJS.ProcessEnv,
+  ms: number | null,
+): { status: number; output: string } {
+  const [cmd, ...args] = argv;
+  const spawnOpts = { cwd, encoding: "utf-8", maxBuffer: 1 << 26, env } as const;
+  let res;
+  if (ms === null) {
+    res = spawnSync(cmd!, args, spawnOpts);
+  } else {
+    const watchdog = [
+      'const { spawn } = require("node:child_process");',
+      "const ms = Number(process.argv[1]);",
+      "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
+      'const detached = process.platform !== "win32";',
+      'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
+      "let timedOut = false;",
+      "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
+      'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
+      'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
+      'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
+    ].join("\n");
+    res = spawnSync(
+      process.execPath,
+      ["-e", watchdog, String(ms), JSON.stringify(argv)],
+      spawnOpts,
+    );
+  }
+  const status = res.error ? 127 : (res.status ?? 1);
+  const output = `${res.stdout ?? ""}${res.stderr ?? ""}`;
+  if (status !== 0) {
+    const tail = output.trim().split("\n").slice(-20);
+    for (const line of tail) if (line) log(line);
+  }
+  return { status, output };
+}
+
+/** The `package.json` script a project declares to finish preparing a worktree. */
+const SETUP_SCRIPT = "bkit:worktree:setup";
+
+/** Run the declared setup script in `wt`; 0 when the project declares none. */
+function runSetupScript(wt: string, log: (m: string) => void): number {
+  const read = readPackageJson(wt);
+  const scripts = read.ok ? read.pkg["scripts"] : undefined;
+  if (!scripts || typeof scripts !== "object") return 0;
+  const script = (scripts as Record<string, unknown>)[SETUP_SCRIPT];
+  if (typeof script !== "string" || script === "") return 0;
+  return runLogged(wt, scriptCommand(SETUP_SCRIPT), log, process.env, null).status;
+}
+
 /** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
 const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
 
@@ -1756,44 +1818,13 @@ export function install(
   log: (m: string) => void,
   opts: { preferOffline?: boolean; timeoutMs?: number; env?: NodeJS.ProcessEnv } = {},
 ): number {
-  const [cmd, ...args] = installCommand({ frozen: true, preferOffline: opts.preferOffline });
+  const argv = installCommand({ frozen: true, preferOffline: opts.preferOffline });
   const limit =
     opts.timeoutMs !== undefined && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0
       ? opts.timeoutMs
       : null;
   const deadline = limit === null ? null : Date.now() + limit;
-  const run = (env: NodeJS.ProcessEnv, ms: number | null) => {
-    const spawnOpts = { cwd: wt, encoding: "utf-8", maxBuffer: 1 << 26, env } as const;
-    let res;
-    if (ms === null) {
-      res = spawnSync(cmd!, args, spawnOpts);
-    } else {
-      const watchdog = [
-        'const { spawn } = require("node:child_process");',
-        "const ms = Number(process.argv[1]);",
-        "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
-        'const detached = process.platform !== "win32";',
-        'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
-        "let timedOut = false;",
-        "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
-        'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
-        'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
-        'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
-      ].join("\n");
-      res = spawnSync(
-        process.execPath,
-        ["-e", watchdog, String(ms), JSON.stringify([cmd!, ...args])],
-        spawnOpts,
-      );
-    }
-    const status = res.error ? 127 : (res.status ?? 1);
-    const output = `${res.stdout ?? ""}${res.stderr ?? ""}`;
-    if (status !== 0) {
-      const tail = output.trim().split("\n").slice(-20);
-      for (const line of tail) if (line) log(line);
-    }
-    return { status, output };
-  };
+  const run = (env: NodeJS.ProcessEnv, ms: number | null) => runLogged(wt, argv, log, env, ms);
 
   const env = opts.env ?? process.env;
   const first = run(env, limit);
@@ -2317,10 +2348,10 @@ export const worktreesCommand: CommandSpec = {
         [EXIT_REBASE_CONFLICT]:
           "resume rebase stopped on a conflict, left in progress — run `bkit branches rebase`, then re-run setup; on its failure, Failure Path",
         [EXIT_FETCH]: "could not fetch from origin",
-        [EXIT_INSTALL]: "dependency install failed",
+        [EXIT_INSTALL]: "dependency install, or the project's bkit:worktree:setup script, failed",
         [EXIT_INSTALL_COULD_NOT_RUN]: "the package manager could not run (exit 126 / 127)",
         [EXIT_REFUSED]:
-          "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
+          "refused: main as the working branch, dev with uncommitted changes (design / plan / build), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
         [EXIT_WORKTREE_ADD]: "git worktree add failed",
         [EXIT_REBASE_NOT_STARTED]:
           "resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit)",
@@ -2565,15 +2596,45 @@ export const worktreesCommand: CommandSpec = {
               `adopt mode: checkout does not hold requested ${target}; use its existing checkout or enable worktrees`,
             );
           }
-          if (workflow === "ship" && git(adoptRoot, ["branch", "--show-current"]) !== target) {
+          const checkedOut = git(adoptRoot, ["branch", "--show-current"]);
+          // Design, plan and build leave a clean dev for the feature branch.
+          const leavesDev = checkedOut === DEV && workflow !== "ship" && workflow !== "debug";
+          if (leavesDev) {
+            const dirty = runGit(adoptRoot, ["status", "--porcelain"]);
+            if (!dirty.ok || dirty.stdout.trim() !== "") {
+              throw new CommandError(
+                EXIT_REFUSED,
+                dirty.ok
+                  ? `adopt mode: ${DEV} has uncommitted changes — commit, stash, or discard them first:\n${dirty.stdout}`
+                  : `adopt mode: cannot read the status of ${DEV}: ${dirty.stderr}`,
+              );
+            }
+          }
+          if (leavesDev || (workflow === "ship" && checkedOut !== target)) {
+            let from = `refs/remotes/origin/${target}`;
+            if (leavesDev && !hasLocal(root, target)) {
+              const remote = remoteHas(root, target);
+              if (remote === "error") {
+                throw new CommandError(EXIT_FETCH, `could not ask origin whether ${target} exists`);
+              }
+              if (remote === "yes") fetchBranch(root, target);
+              else {
+                fetchBranch(root, DEV);
+                from = worktreeBase(adoptRoot, workflow, ctx.log);
+              }
+            }
             const sw = runGit(
               adoptRoot,
               hasLocal(root, target)
                 ? ["switch", target]
-                : ["switch", "--no-track", "-c", target, `refs/remotes/origin/${target}`],
+                : ["switch", "--no-track", "-c", target, from],
             );
             if (!sw.ok) {
-              if (!hasLocal(root, target) && remoteHas(root, target) !== "yes") {
+              if (
+                workflow === "ship" &&
+                !hasLocal(root, target) &&
+                remoteHas(root, target) !== "yes"
+              ) {
                 throw new CommandError(
                   EXIT_REFUSED,
                   `${target} does not exist — name the feature branch to ship`,
@@ -2714,9 +2775,10 @@ export const worktreesCommand: CommandSpec = {
           : { copied: [], copyMissing: [] };
         const bkitEnv = done ? linkBkitEnv(root, wt, fid, ctx.log) : null;
         const direnvAllowed = done && allowDirenv(root, wt, ctx.log);
-        const wantInstall =
-          done && config.worktreeInstall && fs.existsSync(path.join(wt, "package.json"));
+        const hasPackage = done && fs.existsSync(path.join(wt, "package.json"));
+        const wantInstall = hasPackage && config.worktreeInstall;
         const installStatus = wantInstall ? install(wt, ctx.log) : 0;
+        const scriptStatus = hasPackage && installStatus === 0 ? runSetupScript(wt, ctx.log) : 0;
 
         const baseRef = worktreeBase(wt, workflow);
         const branch = git(wt, ["branch", "--show-current"]) ?? "";
@@ -2765,6 +2827,14 @@ export const worktreesCommand: CommandSpec = {
           ctx.log(`dependency install failed (exit ${installStatus})`);
           return EXIT_INSTALL;
         }
+        if (COULD_NOT_RUN_EXIT_CODES.has(scriptStatus)) {
+          ctx.log(`${SETUP_SCRIPT} could not run (exit ${scriptStatus})`);
+          return EXIT_INSTALL_COULD_NOT_RUN;
+        }
+        if (scriptStatus !== 0) {
+          ctx.log(`${SETUP_SCRIPT} failed (exit ${scriptStatus})`);
+          return EXIT_INSTALL;
+        }
         return EXIT.OK;
       },
     },
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index a7149829f..e4b3dba68 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -73,6 +73,7 @@ maxTurns: 100
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Headless browser tests:** Run browser tests headless, never in a window on the desktop. **If** a test needs a real window → run it on an isolated display or in CI, else report it as not run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
+- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`).
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
 - **Own cleanup only:** Stop or delete only containers, databases and processes that your own run started, matched by exact project ID, worktree path or process ID, NEVER by name pattern, age or count.
 - **Tests discriminate:** Assert on the surface the behaviour changes, so the test fails when the behaviour breaks. Do not assert only a transport status (e.g. HTTP 200) or a proxy surface, and do not mock away the boundary under test.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8973cc467..c3402f751 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -71,3 +71,5 @@
 {"schema":3,"ts":1798894083781,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":13,"lastConfirmed":1798894083781}
 {"schema":3,"ts":1798894452184,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":14,"lastConfirmed":1798894452184}
 {"schema":3,"ts":1798895045479,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":15,"lastConfirmed":1798895045479}
+{"schema":3,"ts":1798895218337,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":16,"lastConfirmed":1798895218337}
+{"schema":3,"ts":1798895942217,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":17,"lastConfirmed":1798895942217}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 3fee1e145..c74f7faab 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1868,9 +1868,9 @@ Clause section lines:
 ### check-secrets-first
 
 - rule: Universal Rules › Testing & Debugging
-- carry: `bkit-audit-generate`, `bkit-design-spike`
+- carry: `bkit-audit-generate`, `bkit-build-plan-tasks`, `bkit-design-spike`
 - prompt:
-  - verbatim: `bkit-audit-generate`
+  - verbatim: `bkit-audit-generate`, `bkit-build-plan-tasks`
   - applies: `bkit-design-spike`
 
 ```text
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index ef96f1463..24b358de0 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -413,7 +413,7 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths and needles, plus one diff per matched path under `files` — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. Maps every plan task group to the `.agents/skills/<skill>/SKILL.md` paths its tasks use (`## Skills by Group`), which the group's brief lists for the build agents to read. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. Re-invoked with the tests verify named → restores each `test-loosened` one, and corrects each `test-wrong` one without loosening an expectation. |
-| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. Runs only its `TEST FIRST` files and other changed test files, lint and types, never `bkit tests changed` or a gate; logs `RUN — {command}` before each run and hands nothing back while a run is alive. |
+| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. Runs only its `TEST FIRST` files and other changed test files, lint and types, never `bkit tests changed` or a gate; logs `RUN — {command}` before each run and hands nothing back while a run is alive. Probes direnv for a secret before it logs it as missing. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; a `not-green` gap whose code meets the task but whose test looks in the wrong place → `test-wrong`, named on the `Loosened` line for the tests step, and `Fixable: false` when an earlier verify of the group logged it; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). Logs `RUN — {command}` before each generate, changed-test and gate run, and again after exit 81. |
 | `bkit-build-challenge-1` | Pre-ship review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
diff --git a/.bkit/version b/.bkit/version
index 7aae63b0b..be2efe768 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -209,9 +209,9 @@
     ".bkit/install.md": "b11afa04dcc60228d73a9643f3d9c9141edb9068f7aba2e3379281c186d22e6b",
     ".bkit/jsonl.md": "36f4fc87e32e4778bf6ba3d3d6e78aa9c730ac0ff143335c1d280fa5eef6315f",
     ".bkit/providers.md": "28535b8b9d7c23e02bbe2e0a916ce5174cfdfb5532dc75e6ab3d8894c58d792b",
-    ".bkit/prompts.md": "c75159cb854f96c293088e013747713c71ee2da76952b903950167e2243e8db0",
+    ".bkit/prompts.md": "f1cbf27b2c1e21e6c207c659a6df99338767008f8501d40ea88f3ca4a025231c",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "4cdc56cf2aca63e272b81d0e168cf425303998994290b6bb52fbbde497c444b6",
+    ".bkit/workflows.md": "a99c38decbecf6d53c7381bea1af5733ea3badbf8d0d992655267de31451bc4d",
     ".bkit/README.md": "88f61d2b4b8f2f99d113e30c2e4c8edcfe3b648682c81eb4755f5c6ca8998c65",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "57e18cf28b0ed950aea428eaad77ba5879e46c465d82be7fa3c7386996b9df77",
@@ -256,10 +256,10 @@
     ".cursor/agents/bkit-build-plan-tests.md": "2a4fe0424acd0532e4162d2ec5be96d598ed0f88b5772c7f65c250be37ad0d08",
     ".opencode/agents/bkit-build-plan-tests.md": "23f35bf12b346df47eb91627a329f31c47b067f8553d608d6adf0cb5a640e50c",
     ".codex/agents/bkit-build-plan-tests.toml": "b3a9b641ca107762772061738f885f19dec82597b02ee6ac6afb718bc4d25f3d",
-    ".claude/agents/bkit-build-plan-tasks.md": "6ee9ff409b2f79d7a1f90ea38e0addbc4c6fce4a34aea2cd3cf33ab8af485b9e",
-    ".cursor/agents/bkit-build-plan-tasks.md": "d487c1eb67ac40299ba39ade6eb9ad26557061043affd308b4fb5c672f0d8589",
-    ".opencode/agents/bkit-build-plan-tasks.md": "e4b0ad1ee0891a2d23712ff022b7de5f056e789e904cb6232ee4607ea8459133",
-    ".codex/agents/bkit-build-plan-tasks.toml": "967f734ed98e286de8b96e574d5e9632ada388a8b916c0ce039df9e1e752d470",
+    ".claude/agents/bkit-build-plan-tasks.md": "648101297077df6614618dc8385ba4b8138d0b5d4a9db70ce04bab57768221a2",
+    ".cursor/agents/bkit-build-plan-tasks.md": "ccd1973571d26583c4137f10146eeb7b7a1d718fed081c91fdbf4171f5d14662",
+    ".opencode/agents/bkit-build-plan-tasks.md": "c0ebe8ba129c67d604bc19fec82e02a721f056d5a9f9f3fab415abbeb6fc566a",
+    ".codex/agents/bkit-build-plan-tasks.toml": "2be91a34e94a86529dcb0906f182cace2ee4288a3f49c5b170248c37dc3f45fc",
     ".opencode/plugin/bkit-guardrails.js": "d387fe9285d4e7ee369713cb02ce693a65ae52f99f6c45b3f1fd9458af79e872",
     ".codex/rules/bkit.rules": "ac1aff75f99d7bc37b5f55362937a8d97f9e87b02fa1f3302983aa842ea69c53",
     ".claude/agents/bkit-build-test-proof.md": "0f6a1e5d84998b8e7cea3be00d020a8075c4cf1a2b48c52f2a4927cb7967c764",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 26e33b94c..ef454d7aa 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -161,7 +161,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
-- **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
+- **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and never works on `dev`: design, plan and build leave a clean `dev` for `feat/{FID}` and refuse one with uncommitted changes. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
 - **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. It removes the worktree and `feat/{FID}`, releases the lock and starts the disk clean-up only after the sync, so a close stopped during the install can be run again. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
@@ -1443,7 +1443,7 @@ All phase workflows run in `.worktrees/{FID}` (gitignored), with one worktree pe
 | --- | --- | --- |
 | `created` | `--worktrees`, no `.worktrees/{FID}` | `git worktree prune`; adds the existing local `feat/{FID}`, else tracks `origin/feat/{FID}`, else cuts `feat/{FID}` off the base: a freshly fetched `origin/dev` (explicit refspec — a clone whose fetch refspec skips `dev` still gets a current base; origin unreachable → exit 4, nothing minted), or local `dev` when it is a fast-forward of `origin/dev` — dev pushes wait for a human, so local `dev` routinely holds commits `origin/dev` lacks; push `dev` before the feature PR. Local `dev` diverged from `origin/dev` → `origin/dev`, narrated. Writes the `.worktree-owned` marker in `{OUTBOX}` |
 | `resumed` | `--worktrees`, `.worktrees/{FID}` registered | Design, plan and build fetch `origin/dev`, handle leftovers as described below, then rebase onto the same base as a new worktree. Debug preserves the branch history. Ship skips this rebase. `engine-call` rows appended to the end of the tracked `status.jsonl` and `friction` rows appended to the end of the tracked `.bkit/friction.jsonl` after the carry commit are cut from those files before the rebase and appended again after it, not stashed, so a dev that appended to the same file cannot leave conflict markers or a stash entry behind; a rebase that stops part-way keeps them out of the tree. Setup writes nothing into the tree while it leaves a rebase in progress, because `git rebase --continue` refuses while a tracked file has unstaged changes and the run's `rebase-resolve-log.md` is tracked once a run commits it: the rows and setup's stopped note go to `bkit-rebase-note.md` in the worktree's git dir, and `bkit branches rebase --log-file` writes them ahead of its own lines once the rebase finishes or aborts. A conflict leaves the rebase in progress and returns exit 3 (§ Rebase Conflict Tiering). Setup returns exit 9 if it cannot set aside the leftovers or start the rebase. A refused fix step (Step 9 or the holistic fix) is re-reached through the verify before it, and that re-run counts as one verify round. A plain directory at the path → exit 10, never rebases the main checkout |
-| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install |
+| `adopted` | no `--worktrees` (cloud), or the session already sits on the target `feat/{FID}` in a linked worktree (so a host-made worktree is used, never added twice), or ship / debug sits on it in the main checkout. Under `--worktrees` (or `--detect` resolving to worktrees), design / plan / build in the main checkout on `feat/{FID}` are refused (exit 7) | works in place on the current branch; `worktreePath` = the session's own checkout (a linked worktree when the session runs in one, else the repo root); no copy, no install. Design, plan and build on a clean `dev` first switch to `feat/{FID}`: the local one, else `origin`'s, else a new one off the base, freshly fetched |
 
 Before a resume rebase, setup checks which untracked `.gitignore` files the carry commit needs. It keeps a rule file if removing it would expose a file Git already ignores, accounting for nested rules, the configured excludes file and the tracked rules that cleanup restores. If cleanup would hide a selected rule from a retry, or setup cannot verify that `core.excludesFile` names the same regular file before and after cleanup, it preserves user files and the index. The failure handler may still write its sentinel and diagnostic log. The check accepts ordinary repository-relative paths, including alternate case spellings on case-insensitive filesystems, and refuses paths through symbolic links or `..` components. The ignored files stay on disk through later resumes.
 
@@ -1462,7 +1462,7 @@ Then, for `created` / `resumed` worktrees only:
 - **direnv:** a worktree `.envrc` byte-identical to the main checkout's gets `direnv allow` (`direnvAllowed`), so the worktree carries the trust given there and nothing more. A differing `.envrc` or a failed `direnv allow` → narrated, never fatal, with a warning that the pre-push hook blocks the first push until a human reads the file and runs `direnv allow .`. direnv missing → narrated; the hook then loads no `.envrc`. No git hook can do it: `core.hooksPath` (`.husky/_`) exists only after the install.
 - `logDir` created; `baseRef` = the base above; `baseSha` = `git merge-base {baseRef} HEAD` (design / plan anchor).
 
-Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
+Refused (exit 7): `main` as the working branch, `dev` with uncommitted changes (design, plan and build; the message names the files), `dev` as ship's branch, a detached HEAD, ship unable to switch to its branch, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
 
 **`/bkit-debug` adopts, never mints.** Debug resumes an existing worktree, adds one for an existing `feat/{FID}`, or remediates on the session's branch in place. It creates no new branch, because a fresh branch per debug run strands the fix off the surface whose CI actually failed. `main` is the one ineligible branch.
 
@@ -1847,6 +1847,8 @@ Tier order: a gate runs its tiers one after another, never two at once. Running
 
 Push gates execute through `bkit ci push-gate --gate=<script>`. It records successful full checks for incremental bookkeeping classification (§ Git hooks in `.bkit/templates.md`). Minimum local validation does not suppress required CI, and workflow test gates retain their declared scope.
 
+Worktree setup script: a project may declare `bkit:worktree:setup` to finish preparing a worktree, for example by building the packages that its other packages import. `bkit worktrees setup` runs it in a new or resumed worktree after the install succeeds, also when `bkit.workflows.worktrees.install` is false. A failing script fails the setup with its last output lines (exit 5, or 6 when it could not run), and the next setup runs it again. A project without the script sees no change.
+
 Dependency inspection: `bkit:deps:outdated` / `bkit:deps:audit` exist so prompts stop hardcoding `pnpm outdated` / `pnpm audit`; neither belongs in the table above. CI and pre-push gate: the copy-and-own `Check Dependency Audit` step (`bkit-tests-static`, `scripts/ci/bkit-check-dependency-audit.mjs`) fails on a high / critical advisory without an in-date `scripts/ci/bkit-accepted-advisories.json` acceptance, and the `.husky/pre-push` template runs the same gate above the gates (`deployments.md` § Dependency updaters).
 
 `bkit:test:file` is not a gate either: it runs one test file (bkit appends the repo-relative path as its argument) and writes a JUnit report to the path in `$BKIT_TEST_REPORT`. `/bkit-build` reads that report for test-first (§ Test-first). It is not seeded, because no default runs one file on every stack; the `test-file-script-missing` advisory (install, `bkit check`, `bkit upgrade`) hands over the line until it is declared. Call the runner directly: a task runner that caches results or runs dependent packages first breaks the one-file contract.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 7870b0662..1e9e981aa 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -75,6 +75,7 @@ autoCompactWindow: 400000
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Headless browser tests:** Run browser tests headless, never in a window on the desktop. **If** a test needs a real window → run it on an isolated display or in CI, else report it as not run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
+- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`).
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
 - **Own cleanup only:** Stop or delete only containers, databases and processes that your own run started, matched by exact project ID, worktree path or process ID, NEVER by name pattern, age or count.
 - **Tests discriminate:** Assert on the surface the behaviour changes, so the test fails when the behaviour breaks. Do not assert only a transport status (e.g. HTTP 200) or a proxy surface, and do not mock away the boundary under test.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 9b6d188ab..13e30cfa7 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -62,6 +62,7 @@ developer_instructions = """
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Headless browser tests:** Run browser tests headless, never in a window on the desktop. **If** a test needs a real window → run it on an isolated display or in CI, else report it as not run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
+- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`).
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
 - **Own cleanup only:** Stop or delete only containers, databases and processes that your own run started, matched by exact project ID, worktree path or process ID, NEVER by name pattern, age or count.
 - **Tests discriminate:** Assert on the surface the behaviour changes, so the test fails when the behaviour breaks. Do not assert only a transport status (e.g. HTTP 200) or a proxy surface, and do not mock away the boundary under test.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 488143ce8..5f5816fd4 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -72,6 +72,7 @@ tools:
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Headless browser tests:** Run browser tests headless, never in a window on the desktop. **If** a test needs a real window → run it on an isolated display or in CI, else report it as not run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
+- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`).
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
 - **Own cleanup only:** Stop or delete only containers, databases and processes that your own run started, matched by exact project ID, worktree path or process ID, NEVER by name pattern, age or count.
 - **Tests discriminate:** Assert on the surface the behaviour changes, so the test fails when the behaviour breaks. Do not assert only a transport status (e.g. HTTP 200) or a proxy surface, and do not mock away the boundary under test.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 3b0c2f242..12e38a552 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -73,6 +73,7 @@ tools:
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Headless browser tests:** Run browser tests headless, never in a window on the desktop. **If** a test needs a real window → run it on an isolated display or in CI, else report it as not run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
+- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`).
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
 - **Own cleanup only:** Stop or delete only containers, databases and processes that your own run started, matched by exact project ID, worktree path or process ID, NEVER by name pattern, age or count.
 - **Tests discriminate:** Assert on the surface the behaviour changes, so the test fails when the behaviour breaks. Do not assert only a transport status (e.g. HTTP 200) or a proxy surface, and do not mock away the boundary under test.
diff --git a/DETAILS.md b/DETAILS.md
index 6f2f33e7a..dd62bf649 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3205 symbols · 70 files"]
+    n_bkit_core_engine_commands["commands<br/>3207 symbols · 70 files"]
     n_bkit_core_engine_install["install<br/>600 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -364,7 +364,7 @@ flowchart LR
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|715| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|619| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|624| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|284| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|217| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|175| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 38cb20515..d6ccd869e 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -22,7 +22,8 @@ import { actionHash, actionKey, lastRun, recordAction, withTargetLock, } from ".
 import { APPEND_LEDGERS, gitCallEnv, gitEnv } from "../../ledgers/telemetry.js";
 import { parseJson } from "../../shared/json.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
+import { readPackageJson } from "../../shared/package-json.js";
+import { COULD_NOT_RUN_EXIT_CODES, installCommand, scriptCommand, } from "../../shared/package-manager.js";
 import { CommandError, DEV, EXIT, git, inLinkedWorktree, isIgnoredPath, isSharedBranch, MAIN, mainCheckoutRoot, repoRoot, runGit, sessionCheckout, } from "../lib.js";
 import { ensureDiskSpace } from "./disk.js";
 import { RUN_COMMITS_ROW, listRecords, newRecord, readParkedCommits, readRecord, readRunCommits, removeParkedCommits, removeRecord, runCommitsIn, withSetupGuard, writeRecord, } from "./ledgers.js";
@@ -1506,6 +1507,55 @@ function allowDirenv(root, wt, log) {
     }
     return true;
 }
+/**
+ * Run `argv` in `cwd`, ending it after `ms` unless null; the exit status, with a spawn failure read as
+ * "could not run" and timeout as 124. A failure logs the last output lines.
+ */
+function runLogged(cwd, argv, log, env, ms) {
+    const [cmd, ...args] = argv;
+    const spawnOpts = { cwd, encoding: "utf-8", maxBuffer: 1 << 26, env };
+    let res;
+    if (ms === null) {
+        res = spawnSync(cmd, args, spawnOpts);
+    }
+    else {
+        const watchdog = [
+            'const { spawn } = require("node:child_process");',
+            "const ms = Number(process.argv[1]);",
+            "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
+            'const detached = process.platform !== "win32";',
+            'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
+            "let timedOut = false;",
+            "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
+            'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
+            'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
+            'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
+        ].join("\n");
+        res = spawnSync(process.execPath, ["-e", watchdog, String(ms), JSON.stringify(argv)], spawnOpts);
+    }
+    const status = res.error ? 127 : (res.status ?? 1);
+    const output = `${res.stdout ?? ""}${res.stderr ?? ""}`;
+    if (status !== 0) {
+        const tail = output.trim().split("\n").slice(-20);
+        for (const line of tail)
+            if (line)
+                log(line);
+    }
+    return { status, output };
+}
+/** The `package.json` script a project declares to finish preparing a worktree. */
+const SETUP_SCRIPT = "bkit:worktree:setup";
+/** Run the declared setup script in `wt`; 0 when the project declares none. */
+function runSetupScript(wt, log) {
+    const read = readPackageJson(wt);
+    const scripts = read.ok ? read.pkg["scripts"] : undefined;
+    if (!scripts || typeof scripts !== "object")
+        return 0;
+    const script = scripts[SETUP_SCRIPT];
+    if (typeof script !== "string" || script === "")
+        return 0;
+    return runLogged(wt, scriptCommand(SETUP_SCRIPT), log, process.env, null).status;
+}
 /** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
 const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
 /**
@@ -1515,42 +1565,12 @@ const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
  * removed, and only when it is a real folder; a link or a missing folder ends with the first status.
  */
 export function install(wt, log, opts = {}) {
-    const [cmd, ...args] = installCommand({ frozen: true, preferOffline: opts.preferOffline });
+    const argv = installCommand({ frozen: true, preferOffline: opts.preferOffline });
     const limit = opts.timeoutMs !== undefined && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0
         ? opts.timeoutMs
         : null;
     const deadline = limit === null ? null : Date.now() + limit;
-    const run = (env, ms) => {
-        const spawnOpts = { cwd: wt, encoding: "utf-8", maxBuffer: 1 << 26, env };
-        let res;
-        if (ms === null) {
-            res = spawnSync(cmd, args, spawnOpts);
-        }
-        else {
-            const watchdog = [
-                'const { spawn } = require("node:child_process");',
-                "const ms = Number(process.argv[1]);",
-                "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
-                'const detached = process.platform !== "win32";',
-                'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
-                "let timedOut = false;",
-                "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
-                'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
-                'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
-                'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
-            ].join("\n");
-            res = spawnSync(process.execPath, ["-e", watchdog, String(ms), JSON.stringify([cmd, ...args])], spawnOpts);
-        }
-        const status = res.error ? 127 : (res.status ?? 1);
-        const output = `${res.stdout ?? ""}${res.stderr ?? ""}`;
-        if (status !== 0) {
-            const tail = output.trim().split("\n").slice(-20);
-            for (const line of tail)
-                if (line)
-                    log(line);
-        }
-        return { status, output };
-    };
+    const run = (env, ms) => runLogged(wt, argv, log, env, ms);
     const env = opts.env ?? process.env;
     const first = run(env, limit);
     if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE))
@@ -2021,9 +2041,9 @@ export const worktreesCommand = {
             exitCodes: {
                 [EXIT_REBASE_CONFLICT]: "resume rebase stopped on a conflict, left in progress — run `bkit branches rebase`, then re-run setup; on its failure, Failure Path",
                 [EXIT_FETCH]: "could not fetch from origin",
-                [EXIT_INSTALL]: "dependency install failed",
+                [EXIT_INSTALL]: "dependency install, or the project's bkit:worktree:setup script, failed",
                 [EXIT_INSTALL_COULD_NOT_RUN]: "the package manager could not run (exit 126 / 127)",
-                [EXIT_REFUSED]: "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
+                [EXIT_REFUSED]: "refused: main as the working branch, dev with uncommitted changes (design / plan / build), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
                 [EXIT_WORKTREE_ADD]: "git worktree add failed",
                 [EXIT_REBASE_NOT_STARTED]: "resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit)",
                 [EXIT_NOT_A_WORKTREE]: ".worktrees/{fid} exists but is not a registered git worktree",
@@ -2219,12 +2239,38 @@ export const worktreesCommand = {
                         git(adoptRoot, ["branch", "--show-current"]) !== target) {
                         throw new CommandError(EXIT_REFUSED, `adopt mode: checkout does not hold requested ${target}; use its existing checkout or enable worktrees`);
                     }
-                    if (workflow === "ship" && git(adoptRoot, ["branch", "--show-current"]) !== target) {
+                    const checkedOut = git(adoptRoot, ["branch", "--show-current"]);
+                    // Design, plan and build leave a clean dev for the feature branch.
+                    const leavesDev = checkedOut === DEV && workflow !== "ship" && workflow !== "debug";
+                    if (leavesDev) {
+                        const dirty = runGit(adoptRoot, ["status", "--porcelain"]);
+                        if (!dirty.ok || dirty.stdout.trim() !== "") {
+                            throw new CommandError(EXIT_REFUSED, dirty.ok
+                                ? `adopt mode: ${DEV} has uncommitted changes — commit, stash, or discard them first:\n${dirty.stdout}`
+                                : `adopt mode: cannot read the status of ${DEV}: ${dirty.stderr}`);
+                        }
+                    }
+                    if (leavesDev || (workflow === "ship" && checkedOut !== target)) {
+                        let from = `refs/remotes/origin/${target}`;
+                        if (leavesDev && !hasLocal(root, target)) {
+                            const remote = remoteHas(root, target);
+                            if (remote === "error") {
+                                throw new CommandError(EXIT_FETCH, `could not ask origin whether ${target} exists`);
+                            }
+                            if (remote === "yes")
+                                fetchBranch(root, target);
+                            else {
+                                fetchBranch(root, DEV);
+                                from = worktreeBase(adoptRoot, workflow, ctx.log);
+                            }
+                        }
                         const sw = runGit(adoptRoot, hasLocal(root, target)
                             ? ["switch", target]
-                            : ["switch", "--no-track", "-c", target, `refs/remotes/origin/${target}`]);
+                            : ["switch", "--no-track", "-c", target, from]);
                         if (!sw.ok) {
-                            if (!hasLocal(root, target) && remoteHas(root, target) !== "yes") {
+                            if (workflow === "ship" &&
+                                !hasLocal(root, target) &&
+                                remoteHas(root, target) !== "yes") {
                                 throw new CommandError(EXIT_REFUSED, `${target} does not exist — name the feature branch to ship`);
                             }
                             throw new CommandError(EXIT_REFUSED, `adopt mode: cannot switch to ${target} — commit or stash local changes, then re-run (${sw.stderr})`);
@@ -2346,8 +2392,10 @@ export const worktreesCommand = {
                     : { copied: [], copyMissing: [] };
                 const bkitEnv = done ? linkBkitEnv(root, wt, fid, ctx.log) : null;
                 const direnvAllowed = done && allowDirenv(root, wt, ctx.log);
-                const wantInstall = done && config.worktreeInstall && fs.existsSync(path.join(wt, "package.json"));
+                const hasPackage = done && fs.existsSync(path.join(wt, "package.json"));
+                const wantInstall = hasPackage && config.worktreeInstall;
                 const installStatus = wantInstall ? install(wt, ctx.log) : 0;
+                const scriptStatus = hasPackage && installStatus === 0 ? runSetupScript(wt, ctx.log) : 0;
                 const baseRef = worktreeBase(wt, workflow);
                 const branch = git(wt, ["branch", "--show-current"]) ?? "";
                 const branchWarning = workflow === "ship"
@@ -2394,6 +2442,14 @@ export const worktreesCommand = {
                     ctx.log(`dependency install failed (exit ${installStatus})`);
                     return EXIT_INSTALL;
                 }
+                if (COULD_NOT_RUN_EXIT_CODES.has(scriptStatus)) {
+                    ctx.log(`${SETUP_SCRIPT} could not run (exit ${scriptStatus})`);
+                    return EXIT_INSTALL_COULD_NOT_RUN;
+                }
+                if (scriptStatus !== 0) {
+                    ctx.log(`${SETUP_SCRIPT} failed (exit ${scriptStatus})`);
+                    return EXIT_INSTALL;
+                }
                 return EXIT.OK;
             },
         },
diff --git a/docs/capabilities.md b/docs/capabilities.md
index b9fd1f036..0372a03e3 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3205 symbols · 70 files"]
+    n_bkit_core_engine_commands["commands<br/>3207 symbols · 70 files"]
     n_bkit_core_engine_install["install<br/>600 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -142,7 +142,7 @@ flowchart LR
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|715| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|619| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|624| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|284| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|217| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|175| n_bkit_core_engine_shared
@@ -336,7 +336,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>165 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>98 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>100 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
@@ -370,6 +370,7 @@ flowchart LR
       n_bkit_core_engine_shared_chats["chats<br/>142 symbols · 1 files"]
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
+      n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
       n_bkit_core_engine_shared_settings["settings<br/>59 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_tools[".bkit/core/engine/tools"]
@@ -657,6 +658,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
+  n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_opencode -->|7| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_ledgers_migrate -->|7| n_bkit_core_engine_ledgers_status
@@ -835,6 +837,7 @@ flowchart LR
   style n_bkit_core_engine_shared_chats stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_package_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_shared_package_manager stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_settings stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_tools_instructions stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_tools_instructions_sources stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -1171,6 +1174,7 @@ flowchart LR
   linkStyle 327 stroke:#59636e80,stroke-width:2px
   linkStyle 328 stroke:#59636e80,stroke-width:2px
   linkStyle 329 stroke:#59636e80,stroke-width:2px
+  linkStyle 330 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/testing.md b/docs/testing.md
index 8dbff56b7..a1324704c 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1012,7 +1012,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge merge` appends one `challenge-merge` row, and none when `status.jsonl` is absent. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); `localDev` from `handover`, ship `close --flush` and published build / debug closes, with its line in `--final-return`, and the ship close's comment posted before the install of its sync; compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
-| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, on pnpm's no-terminal error the worktree's own real `node_modules` removed and the install repeated once with the same environment (no `CI` added; inside the same time limit; a file outside the worktree that a link inside `node_modules` points to is kept), no repeat when `node_modules` is a link, does not exist or cannot be removed, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
+| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, a declared `bkit:worktree:setup` script run after the install (a failing one exits 5 or 6 and the next setup runs it again; a failed install runs none), design / plan / build without worktrees switching from a clean `dev` to `feat/{FID}` (uncommitted changes → exit 7 naming the files), on pnpm's no-terminal error the worktree's own real `node_modules` removed and the install repeated once with the same environment (no `CI` added; inside the same time limit; a file outside the worktree that a link inside `node_modules` points to is kept), no repeat when `node_modules` is a link, does not exist or cannot be removed, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
 | `commands/workflow/branches.test.ts`, `branches-sync.test.ts` (`sync`, `sync-dev` and `land`) | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), reporting `localDev` with local-only `dev` commits counted and never pushed (10 on a failed fetch); `land`, `push` and `force-build` reporting `localDev`; the reworded advice for unpushed `dev` commits; a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev` `divergent`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git log --oneline origin/dev..dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
 | `commands/land.test.ts` | Unit (boundary: real temp git repos + bare remote) | `pushToDev`, the one routine every `dev` write goes through: commit built in a throwaway `origin/dev` checkout and pushed as `dev`, the main checkout untouched, local-only `dev` commits never pushed, `dev` moving under the push rebuilt and retried or exhausted, any other refusal handed to the caller's `refused` hook with the throwaway checkout still there, fetch failure, a throwing build; the throwaway checkout gone on every path; `landBackoffMs` schedule. |
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 6598e92cb..dfcdffa4b 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,14 +4,15 @@
     "reason": "#260 exempts managed-run workers from the rule that subagents start no subagents (owner, 2 January 2027)"
   },
   "prompts": {
-    "ceiling": 90062,
-    "reason": "#1448 launches every required reviewer and quotes a refusal word for word (owner, 2 January 2027)"
+    "ceiling": 90110,
+    "reason": "#1403: the code prompt checks direnv before it reports a secret as missing"
   },
   "workflows": {
     "ceiling": 59205,
     "reason": "#1448 launches every required reviewer and quotes a refusal word for word (owner, 2 January 2027)"
   },
   "managerRaises": {
-    "1316": 8
+    "1316": 8,
+    "1403": 48
   }
 }
