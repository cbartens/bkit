diff --git a/.bkit/README.md b/.bkit/README.md
index 8c7ebd90a..4a94c6c6f 100644
--- a/.bkit/README.md
+++ b/.bkit/README.md
@@ -55,15 +55,15 @@ Plans are sized by `bkit.workflows.tasks` in `package.json`. Each group holds up
 | Debug | `/bkit-debug` | 11 | Remediation commit on feature branch | No |
 | Ship | `/bkit-ship` | 12 | Squash-merged PR, issue `In Review` + `bkit:merged` (plans stay canonical at `docs/plans/{YYYYMM}/`) | Yes |
 
-**Where an issue starts.** The issue body and its comments are every workflow's first input. Issue shapes and the lines a machine reads are in `.bkit/trackers.md` § Issue shapes, and example forms are in `.bkit/templates.md` § Issue forms.
+**Where an issue starts.** The issue body and its comments are every workflow's first input. Issue shapes and machine-read lines are in `.bkit/trackers.md` § Issue shapes, the opt-in filing guide is in `.bkit/trackers.md` § Set up the tracker, and the shipped `Feature`, `Task` and `Bug` forms are in `.bkit/templates.md` § Issue forms.
 
 <!-- prettier-ignore -->
 | Issue | Start with |
 | --- | --- |
-| Idea — how it should work still open | `/bkit-design` |
-| Change — what to build and "done" known | `/bkit-plan`, or `/bkit-build` with no plan. With no plan, `/bkit-build` first writes `{FID}-plan.md` from the issue, then checks that each `TEST FIRST` is red. An existing plan wins over the issue. |
-| Bug — a test or CI run already fails | `/bkit-debug`, on the branch the fix lands on |
-| Bug — nothing fails yet | `/bkit-debug [repro]` (writes a failing test first, then fixes) |
+| Idea (`bkit-feature.yml` when open-ended exploration or a multi-PR split remains) | `/bkit-design` |
+| Change (`bkit-task.yml`, or a settled Feature using change headings, after settling 1-3 bounded questions upfront) | `/bkit-build` (default for settled single-PR work, including the `<= 10`-task tie-breaker; converts the issue into `{FID}-plan.md` when no plan exists, then proves each `TEST FIRST` test fails before code), or `/bkit-plan` when a planning trigger applies (multi-step workflow handoffs, schema/API migrations, `> 10` tasks or explicit pre-build review). An existing plan wins over the issue. |
+| Bug (`bkit-bug.yml`, a test or CI run already fails) | `/bkit-debug`, on the branch the fix lands on |
+| Bug (`bkit-bug.yml`, nothing fails yet) | `/bkit-debug [repro]` (writes a failing test first, then fixes) |
 
 Per-step detail, verdict routing, retry / timeout constants, label flips, the status.jsonl shape and the comment lifecycle are in `.bkit/workflows.md`.
 
@@ -170,6 +170,12 @@ The workflow context sets `GITHUB_ISSUE_ID` (GitHub) and `LINEAR_ISSUE_ID` (Line
 
 bkit uses one custom label (`Auto`), plus families of integration labels. The setup depends on the configured tracker.
 
+To organise roles, areas, milestones, audits and filing forms in a connected tracker (optional; zero writes happen before your approval), paste the adoption prompt from `.bkit/trackers.md` § Set up the tracker:
+
+```text
+Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
+```
+
 #### Bkit custom label (`Auto`)
 
 - **`Auto`** — marks issues approved for agent work. The preflight refuses an issue that lacks it or is in a terminal state (`Done` / `Cancelled` / closed). Add it before any cloud / automation session.
diff --git a/.bkit/authoring.md b/.bkit/authoring.md
index 8abf904b3..3d4636886 100644
--- a/.bkit/authoring.md
+++ b/.bkit/authoring.md
@@ -240,7 +240,9 @@ This section applies to `.agents/**`, `.bkit/*.md`, `docs/*.md` and `.bkit/templ
   - Say in one sentence what the arrows mean, and use node names from the doc's tables.
   - Keep a chart to about 15 nodes, and split larger ones with `subgraph` or a second chart.
   - Use only `flowchart`, `sequenceDiagram`, `erDiagram` or `stateDiagram-v2`, quote every label, and set no colours, `style` or `classDef`.
+  - Exception: the approved `block-beta` issue-hierarchy diagram in `.bkit/core/.bkit/trackers.md` (`How to organise work in the tracker`) keeps its styled role boxes, Milestone grouping and discovery arrow, paired with a plain-text hierarchy for tracker surfaces that do not render Mermaid.
   - Example: `.bkit/core/.bkit/templates.md` § Project docs — adoption order.
+  - Checked by: `.bkit/core/engine/audits/templates/templates-content.test.ts`.
 
 - **Project-doc starters:** A starter in `.bkit/templates/docs/*.md` opens with a rules box holding **Purpose**, the rules, **Not here** and **Update when**.
   - Why: A person or the `bkit-utility-update-documentation` prompt fills a starter, and each works from the starter alone, so the starter carries the steps and the rules.
diff --git a/.bkit/core/.bkit/README.md b/.bkit/core/.bkit/README.md
index 0ebdfa7be..5766087b6 100644
--- a/.bkit/core/.bkit/README.md
+++ b/.bkit/core/.bkit/README.md
@@ -55,15 +55,15 @@ Plans are sized by `bkit.workflows.tasks` in `package.json`. Each group holds up
 | Debug | `/bkit-debug` | 11 | Remediation commit on feature branch | No |
 | Ship | `/bkit-ship` | 12 | Squash-merged PR, issue `In Review` + `bkit:merged` (plans stay canonical at `docs/plans/{YYYYMM}/`) | Yes |
 
-**Where an issue starts.** The issue body and its comments are every workflow's first input. Issue shapes and the lines a machine reads are in `.bkit/trackers.md` § Issue shapes, and example forms are in `.bkit/templates.md` § Issue forms.
+**Where an issue starts.** The issue body and its comments are every workflow's first input. Issue shapes and machine-read lines are in `.bkit/trackers.md` § Issue shapes, the opt-in filing guide is in `.bkit/trackers.md` § Set up the tracker, and the shipped `Feature`, `Task` and `Bug` forms are in `.bkit/templates.md` § Issue forms.
 
 <!-- prettier-ignore -->
 | Issue | Start with |
 | --- | --- |
-| Idea — how it should work still open | `/bkit-design` |
-| Change — what to build and "done" known | `/bkit-plan`, or `/bkit-build` with no plan. With no plan, `/bkit-build` first writes `{FID}-plan.md` from the issue, then checks that each `TEST FIRST` is red. An existing plan wins over the issue. |
-| Bug — a test or CI run already fails | `/bkit-debug`, on the branch the fix lands on |
-| Bug — nothing fails yet | `/bkit-debug [repro]` (writes a failing test first, then fixes) |
+| Idea (`bkit-feature.yml` when open-ended exploration or a multi-PR split remains) | `/bkit-design` |
+| Change (`bkit-task.yml`, or a settled Feature using change headings, after settling 1-3 bounded questions upfront) | `/bkit-build` (default for settled single-PR work, including the `<= 10`-task tie-breaker; converts the issue into `{FID}-plan.md` when no plan exists, then proves each `TEST FIRST` test fails before code), or `/bkit-plan` when a planning trigger applies (multi-step workflow handoffs, schema/API migrations, `> 10` tasks or explicit pre-build review). An existing plan wins over the issue. |
+| Bug (`bkit-bug.yml`, a test or CI run already fails) | `/bkit-debug`, on the branch the fix lands on |
+| Bug (`bkit-bug.yml`, nothing fails yet) | `/bkit-debug [repro]` (writes a failing test first, then fixes) |
 
 Per-step detail, verdict routing, retry / timeout constants, label flips, the status.jsonl shape and the comment lifecycle are in `.bkit/workflows.md`.
 
@@ -170,6 +170,12 @@ The workflow context sets `GITHUB_ISSUE_ID` (GitHub) and `LINEAR_ISSUE_ID` (Line
 
 bkit uses one custom label (`Auto`), plus families of integration labels. The setup depends on the configured tracker.
 
+To organise roles, areas, milestones, audits and filing forms in a connected tracker (optional; zero writes happen before your approval), paste the adoption prompt from `.bkit/trackers.md` § Set up the tracker:
+
+```text
+Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
+```
+
 #### Bkit custom label (`Auto`)
 
 - **`Auto`** — marks issues approved for agent work. The preflight refuses an issue that lacks it or is in a terminal state (`Done` / `Cancelled` / closed). Add it before any cloud / automation session.
diff --git a/.bkit/core/.bkit/authoring.md b/.bkit/core/.bkit/authoring.md
index b1309a930..3e76b8148 100644
--- a/.bkit/core/.bkit/authoring.md
+++ b/.bkit/core/.bkit/authoring.md
@@ -240,7 +240,9 @@ This section applies to `.agents/**`, `.bkit/*.md`, `docs/*.md` and `.bkit/templ
   - Say in one sentence what the arrows mean, and use node names from the doc's tables.
   - Keep a chart to about 15 nodes, and split larger ones with `subgraph` or a second chart.
   - Use only `flowchart`, `sequenceDiagram`, `erDiagram` or `stateDiagram-v2`, quote every label, and set no colours, `style` or `classDef`.
+  - Exception: the approved `block-beta` issue-hierarchy diagram in `.bkit/core/.bkit/trackers.md` (`How to organise work in the tracker`) keeps its styled role boxes, Milestone grouping and discovery arrow, paired with a plain-text hierarchy for tracker surfaces that do not render Mermaid.
   - Example: `.bkit/core/.bkit/templates.md` § Project docs — adoption order.
+  - Checked by: `.bkit/core/engine/audits/templates/templates-content.test.ts`.
 
 - **Project-doc starters:** A starter in `.bkit/templates/docs/*.md` opens with a rules box holding **Purpose**, the rules, **Not here** and **Update when**.
   - Why: A person or the `bkit-utility-update-documentation` prompt fills a starter, and each works from the starter alone, so the starter carries the steps and the rules.
diff --git a/.bkit/core/.bkit/install.md b/.bkit/core/.bkit/install.md
index de195617c..7ce756846 100644
--- a/.bkit/core/.bkit/install.md
+++ b/.bkit/core/.bkit/install.md
@@ -50,7 +50,7 @@ Upgrade `@cbartens/bkit` to the latest version in this repo and finish the resyn
    ```
    Do **not** only `pnpm add @cbartens/bkit@latest` — that refreshes the package without resyncing managed files.
 2. Read `.bkit/advisories.md` end-to-end. For every `[advisory]`/`[blocker]`: apply its **Action** unless truly N/A. If you skip, state advisory id and why. Then § Setup tips: follow each tip's **Agent steps** unless the person declines it.
-3. Read the template changes `bkit upgrade` printed (or `git diff .bkit/templates`), then `.bkit/templates.md`. bkit never applies templates, so adoption is your job: adopt each change unless it would break existing functionality. For any change not adopted, state which and why.
+3. Read the template changes `bkit upgrade` printed (or `git diff .bkit/templates`), then `.bkit/templates.md`. bkit never applies templates, so adoption is your job: adopt each change unless it would break existing functionality. When `bkit upgrade` reports an embedded guide update in `.bkit/trackers.md` or renamed `.github/ISSUE_TEMPLATE/` starters, ask the owner separately before refreshing a local `How to organise work in the tracker` issue or migrating adopted issue forms. For any change not adopted, state which and why.
 4. Reconcile every permanent skill through `.agents/skills.md` § Install / Update, including the project's own rows. Verify each skill file and installer-generated lock entry, and review its activation boundaries.
 5. Re-run `bkit check` (or `pnpm bkit check`). Fix any remaining drift or advisories you can.
 6. Print the summary only in the current chat or terminal. Include the resolved version, which advisories you applied or skipped (with reasons for skips), which templates you adopted or skipped (with reasons), and which skills you reconciled or could not reconcile (with errors). Keep the summary out of `docs/` and its index, `.agents/docs.md`.
@@ -382,7 +382,10 @@ bkit has no advisory for it, and `bkit tips` suggests it. Setup: `.bkit/template
 **How to decide:**
 
 1. Run `bkit install --claude --cursor` (or whichever modules you want). If you have not decided yet, the post-install banner lists `tracker-setup-none`, `dep-updater-absent` and `cloud-router-none`.
-2. Pick a tracker: `bkit install --tracker=github` (or `linear` / `jira`). It needs no host flag, and it re-renders every installed host. The choice is persisted to `bkit.tracker.default`, and future installs preserve it (switching is free).
+2. Pick a tracker: `bkit install --tracker=github` (or `linear` / `jira`). It needs no host flag, and it re-renders every installed host. The choice is persisted to `bkit.tracker.default`, and future installs preserve it (switching is free). When a tracker is connected, `bkit install` and `bkit upgrade` also print the optional adoption sentence from `.bkit/trackers.md` § Set up the tracker without making remote tracker calls:
+   - Adopting the `How to organise work in the tracker` guide is optional and waits for explicit approval of a read-only proposal. With `none` or when adoption is declined, no remote setup runs.
+   - Ordinary reruns ("follow our tracker guide") use the local guide issue as written. When `bkit upgrade` reports that the embedded guide template in `.bkit/trackers.md` changed, the owner decides explicitly whether to refresh the local issue.
+   - Migrating adopted `.github/ISSUE_TEMPLATE/` forms (`bkit-feature.yml`, `bkit-task.yml`, `bkit-bug.yml`) is a separate owner choice; `bkit install` and `bkit upgrade` never overwrite or rename local copies in `.github/ISSUE_TEMPLATE/`.
 3. Copy one updater example (table above). Land the Renovate config on the default branch before installing the App. The next `bkit install` / `bkit upgrade` sets `bkit.dependencies.updater` to it.
 4. Enable cloud agents: `bkit install --auto=claude|opencode|codex|cursor` (codex also needs `--codex`). The choice is persisted to `bkit.cloud.agent`, and install prints the secrets + permissions + dashboard checklist (`bkit-auto-setup`). The shipped `bkit-cloud.yml` carries a claude job (`BKIT_ANTHROPIC_API_KEY` repo secret or federation repo variables, see `.bkit/cloud.md` § Claude — workload identity federation), an OpenCode job (the provider's `BKIT_` key) and a codex job (`BKIT_OPENAI_API_KEY`); only the recorded agent's job starts.
 5. **To opt out and silence the nudge**, set the field to `"none"` in `package.json` (`bkit.tracker.default` / `bkit.dependencies.updater` / `bkit.cloud.agent`). The advisory then stays quiet. The `""` that install seeds means undecided, and keeps the nudge.
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index ce656cd4f..2031fb54c 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -31,7 +31,7 @@ The adoption order of the tool templates is the `bkit tips` order; for the proje
 | Cloud-agent workflow + SessionStart hook | CI result starts a cloud agent: ship on green, debug on red; hook installs the cloud toolchain. | Every next step needs a local session. |
 | Context-fetch blocks | `/bkit-debug` reads real CI logs, runtime errors and web results. | Debug guesses from code; real errors stay hidden. |
 | Secrets sync | One local file → every secret store; proves copies match without printing values. | Hand-copied secrets drift: "works for me, broken in production". |
-| Issue forms | Three forms (idea, well-defined change, bug) asking for what design, plan / build and debug read first. | Issues arrive as a title and a line; agents guess at scope, "done" and repro steps. |
+| Issue forms | Three forms (Feature, Task, Bug) asking for what design, plan / build and debug read first. | Issues arrive as a title and a line; agents guess at scope, "done" and repro steps. |
 | graphify | Code map (`docs/capabilities.md`) agents check before building something again. | Agents rediscover structure each run; ripple effects missed. |
 | Component map | Purpose-based overview of the repository's responsibilities and main journeys. | Readers have to infer what the system does from implementation details. |
 | Dependabot / Renovate | Small grouped update PRs; pinned Actions; security fixes skip the queue. | Updates pile into one large risky upgrade. |
@@ -652,25 +652,26 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 
 ## Issue forms — `.github/ISSUE_TEMPLATE/`
 
-Issues are the first input every workflow reads. Each way work starts has one form, and each form's intro names its next command. The section names, syntax and machine-read lines are in `.bkit/trackers.md` § Issue shapes. These forms serve the GitHub tracker alone, because Linear and Jira have their own templates. Reference: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms.
+Issues are the first input every workflow reads. Three shipped starters expose **Feature**, **Task** and **Bug** chooser entries with native GitHub `type` values, matching lowercase role labels (`feature`, `task`, `bug`) and an opening link placeholder for the project's local `How to organise work in the tracker` guide before the first input. The section names, syntax and machine-read lines are in `.bkit/trackers.md` § Issue shapes. Linear and Jira teams follow the same headings, evidence prompts and machine-read lines while mapping metadata to native fields (`.bkit/trackers.md` § Set up the tracker). Reference: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms.
 
 <!-- prettier-ignore -->
-| Form | Use when | Next step | Asks for |
-| --- | --- | --- | --- |
-| `bkit-idea.yml` | How it should work is still open | `/bkit-design #N` | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions |
-| `bkit-change.yml` | What to build and "done" are known (after settling any 1-3 bounded questions upfront) | `/bkit-build #N` (default for settled single-PR work), or `/bkit-plan #N` when a planning trigger applies (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks with `DONE WHEN` + `TEST FIRST` as task group and task blocks showing every plan task field (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope |
-| `bkit-bug.yml` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` | failing test or CI run, what happened, what should, repro steps, how often, affected area, where and when, evidence |
-
-- Every form ends with References. The change form shows the lines workflows read: `**Parent design:**` and `**Audit reports:**` (plan), and the blocked-by block (build). Other references are not fetched. Write exact paths, ledger `key`s and `#N — title`.
-- A change issue is the plan's source when no design or audit report exists. Its narrative, success criteria, edge cases, test rows and tasks carry over verbatim.
+| Form | Chooser, `type` & `labels` | Use when | Next step | Asks for |
+| --- | --- | --- | --- | --- |
+| `bkit-feature.yml` | **Feature** · `type: Feature` · `["feature"]` | Framing an observable user outcome; a settled or plan-ready Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature` | `/bkit-design #N` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains; `/bkit-build #N` (default for settled single-PR work of `<= 10` tasks) after settling 1-3 bounded questions upfront; `/bkit-plan #N` when a planning trigger applies | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions |
+| `bkit-task.yml` | **Task** · `type: Task` · `["task"]` | What to build and "done" are known (after settling any 1-3 bounded questions or obvious defaults upfront) | `/bkit-build #N` (default for settled single-PR work, including the `<= 10`-task tie-breaker), or `/bkit-plan #N` when reserved planning triggers apply: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks packed into the fewest groups within `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3) without splitting off a 0-test docs or rebuild tail group when the preceding group has room (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope |
+| `bkit-bug.yml` | **Bug** · `type: Bug` · `["bug"]` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` (`[soak]` if intermittent) | failing test or CI run (`none yet` if needed), what happened, what should happen, repro steps, how often, affected area, where and when, evidence |
+
+- Every form opens with `Filing guide: [How to organise work in the tracker](<guide URL>).` before the first input. Replace `<guide URL>` (and add the issue key) once the project adopts its local tracker guide, or delete the line if the project does not adopt one.
+- Every form ends with References. `bkit-task.yml` shows the lines workflows read: `**Parent design:**` and `**Audit reports:**` (plan), and the blocked-by block (build). Other references are not fetched. Write exact paths, ledger `key`s and `#N — title`.
+- A change-shape issue (`bkit-task.yml`, or a settled `Feature` written with change headings) is the plan's source when no design or audit report exists. Its narrative, success criteria, edge cases, test rows and tasks carry over verbatim.
   - `/bkit-build` with no plan first writes `{FID}-plan.md` from them (`@bkit-build-plan-convert`). Then it builds the tasks, and checks that each `TEST FIRST` test failed before its code.
   - An existing `{FID}-plan.md` wins, and the issue text is not read.
   - Nothing ticks the boxes.
 - Debug commits to the branch it runs on, so start it on the branch the fix lands on.
-- Copy the folder and commit it on the default branch, because GitHub reads forms from there only. Blank issues stay enabled.
-- `labels:` applies `enhancement` / `bug` only when the repo has them. Missing labels are skipped, never created.
-- Never add `bkit:*` labels, because workflows own them.
-- **If** the repo has existing forms → copy only the `bkit-*` files you want. The names never collide.
+- Copy `.bkit/templates/.github/ISSUE_TEMPLATE/` to `.github/ISSUE_TEMPLATE/` and land it on the default branch, because GitHub's **Issues → New issue** chooser loads forms from the default branch only. Until the three forms reach the default branch, file a plain blank issue or API issue with the literal `###` headings and set `type` and `labels` explicitly. Blank issues stay enabled.
+- Check that the `Feature`, `Task` and `Bug` issue types and `feature`, `task` and `bug` labels exist in the organisation or repository; GitHub skips a missing label instead of creating it. Never add `bkit:*` labels in a form, because workflows own them.
+- **Migrating existing forms.** `bkit upgrade` refreshes `.bkit/templates/.github/ISSUE_TEMPLATE/` and reports added `bkit-feature.yml` / `bkit-task.yml` and removed `bkit-idea.yml` / `bkit-change.yml` without touching `.github/ISSUE_TEMPLATE/`. Each team chooses when to migrate, including unchanged copies: carry any customised fields into `bkit-feature.yml` and `bkit-task.yml`, replace `[How to organise work in the tracker](<guide URL>)` when adopted, delete superseded `.github/ISSUE_TEMPLATE/bkit-idea.yml` and `bkit-change.yml` so duplicate chooser entries do not remain, and verify after merge to the default branch that **Issues → New issue** lists **Feature**, **Task** and **Bug** once each and saves the expected native `type` and role label.
+- **If** the repo has other forms → copy only the `bkit-*` files you want. The names never collide.
 
 ## Project documents — starters and the index
 
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index cc02a9ce6..d8a085dac 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -3,12 +3,12 @@
 {{BKIT_MANAGED_MARKER}}
 
 > [!CAUTION]
-> **Purpose:** Reference for the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`. The installer does not consume this file: there is no `trackers.md` substitution. The per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site. This file documents the marker contract, the per-tracker conventions shared across call sites, and the issue shapes workflows read (§ Issue shapes).
+> **Purpose:** Reference for the opt-in tracker filing guide (§ Set up the tracker), the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`, shared per-tracker conventions, and the issue shapes workflows read (§ Issue shapes). The installer does not substitute from this file: per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site.
 >
 > **Rules:**
 >
 > - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
-> - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds the marker contract and the operational reference for each tracker.
+> - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds the opt-in tracker guide template, the marker contract and the operational reference for each tracker.
 > - This file ships to every project that installs bkit. Describe the current setup only.
 > - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
 > - The tracker takes one of four values: `github`, `linear`, `jira` or `none` (no tracker wired, the default).
@@ -18,6 +18,302 @@
 >   - Add a `<!-- bkit:tracker <name> -->` block after the last tracker block at every call site, and extend `GROUP_RE` in `.bkit/core/engine/render/trackers.ts`.
 > - No `none` marker exists. No-tracker content goes in a `false` block.
 
+## Set up the tracker
+
+Tracker organisation is opt-in. A team can decline adoption, or run without a tracker (`none`) while keeping its responsibility map in `docs/areas.md` and skipping remote setup and writes.
+
+When a team connects GitHub, Linear or Jira (or upgrades with a tracker connected), paste this prompt to review the tracker in read-only mode first and adopt or align the local guide only after explicit approval:
+
+```text
+Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
+```
+
+- Give the local guide issue the exact title `How to organise work in the tracker` on every provider, and substitute the actual key and URL the tracker assigns (`<GUIDE_KEY>` and `<GUIDE_URL>`) in `.agents/rules.md` (`Project Rules` → `Workflows & Process`), standing triage reviews, milestone and label descriptions, and filing forms.
+- Close the local guide issue, leave its milestone empty and leave it unassigned. Reuse an existing guide's identity, local edits, links and discussion rather than opening a duplicate.
+- Once adopted, an owner can say "follow our tracker guide" for routine work or tracker alignment. An ordinary rerun reads and follows the local guide issue as written; on an aligned tracker it reports zero changes, performs zero writes and creates zero duplicates.
+- `bkit upgrade` reports when the embedded guide template below or the shipped `.bkit/templates/.github/ISSUE_TEMPLATE/` starters change. The owner decides whether to refresh the local guide and chooses separately when to migrate adopted filing forms.
+
+### How to organise work in the tracker
+
+Copy the Markdown inside the ` ````markdown ` fence as the complete, self-contained body of the `How to organise work in the tracker` issue:
+
+````markdown
+> [!CAUTION]
+> **Purpose:** File, route and close work in the connected tracker.
+>
+> **Rules:**
+>
+> - Search open and closed issues before proposing work.
+> - Create an issue once the owner authorises it.
+> - Keep current scope in the description and decisions in dated comments. Workflow input comes from the description and human comments.
+> - On every ordinary rerun ("follow our tracker guide"), apply this local issue as written and preserve its local choices. Refresh this text from `.bkit/trackers.md` or migrate adopted filing forms separately only when the owner asks.
+
+## Before changing the tracker
+
+1. First review the existing tracker in read-only mode. Read open and closed issues, their bodies, parents, milestones, blockers and audit links. Inventory existing labels, types, fields, guide and management issues. Compare them with `docs/areas.md` (or `docs/components.md` during migration), adopted `docs/templates/bkit-audit-*.md` templates, filing forms and project rules. Reuse existing records and preserve their history wherever possible.
+2. Show the owner the full proposed change list in the conversation. Start with counts by action, then identify every affected issue by key and title, every proposed new record by name and role, and every affected repository file by path. For each item, show what changes from its current state to the proposed state and why. Include guide creation or refresh (closed, unassigned and outside milestones), issue-body conversions, new or reused milestones and standing issues, parent and blocker changes, moves of open or closed findings, state changes, labels, native types, board fields, descriptions, filing forms and guide pointers wherever applicable. Identify changes that require additional permissions or affect a wider scope, such as an organisation-wide issue type. For a large migration, group identical changes and list every affected key. Use placeholders for links whose IDs are assigned on creation.
+3. Ask the owner to approve that list and wait for an explicit answer. Starting setup, selecting areas or audits, and asking to follow the guide authorise the review only. A team can decline adoption. Until the owner approves, make zero tracker or repository changes for adoption, including creating the guide, editing an issue, or posting a preview comment. **If** the owner requests revisions → show the revised list and wait again. **If** there are no proposed changes → report zero changes, perform zero writes and finish.
+4. Apply only the approved changes. Create or reuse the `How to organise work in the tracker` issue as agreed (closed, unassigned and outside milestones unless an approved local choice differs), follow its instructions, then reread the affected records and report what actually changed: the guide URL, adopted milestones and areas, counts of changed issues, open and closed findings moved, and any unresolved decisions, migration gaps or permission gaps. **If** new information changes a proposed action or adds an item → show that difference and obtain approval before applying it.
+
+### Align areas, features and audits
+
+Use steps 1-2 to prepare the proposal above and steps 3-6 to apply the approved list:
+
+1. Inventory the sections in `docs/areas.md` (or `docs/components.md` during migration), the installed `docs/templates/bkit-audit-*.md` templates, and existing tracker milestones and open and closed issues. Show the owner which records match, which are missing on either side, and which names or scopes need a decision.
+2. Ask which areas, delivery outcomes and audit templates the owner wants to adopt, and build the full proposed change list from those choices. Map existing issues to the six roles, body headings and evidence fields below, mark missing evidence for review, and create structure only where actual work or an owner-selected area or audit template justifies it. Replace duplicated filing-convention sections with a pointer to this guide. Reuse original delivery issues (including open and closed findings nested under audit runs): preserve two-way links between each finding and its audit, move the finding to its delivery Feature or Area with the provider's parent relation, apply its delivery milestone and Task or Bug role, and keep its open or closed state unless evidence warrants a change.
+3. Create or reuse the **Areas** organisational collection and one **Area** parent per agreed area. Give each parent the collection and the matching section link in `docs/areas.md`, and add the parent's tracker link to that section so both sides link two ways. **If** either side is missing → create it from the agreed responsibility and boundaries.
+4. Under each area, create or reuse **Feature** parents for agreed delivery outcomes. Place each feature and its open and closed children in the earliest delivery milestone that needs the outcome. Place standalone tasks and bugs directly under their area.
+5. Create or reuse the **Audits** organisational collection and one standing **Audit** parent per adopted audit template, including templates awaiting their first run. Link each parent to its installed `docs/templates/bkit-audit-<slug>.md` template, record scope, cadence and rerun triggers on the parent, and list every template-to-parent pair in the `Manage: Audits` management issue so agents can look it up before a run. File findings under their delivery Feature or Area and cross-link the audit and report.
+6. Apply each provider's native collection and parent fields below, and repeat alignment with zero duplicate milestones or issues whenever an area or audit template is added or renamed.
+
+## Issue hierarchy at a glance
+
+Solid arrows show delivery ownership and the dotted arrow links an audit to a finding. Box annotations show GitHub metadata.
+
+```mermaid
+---
+config:
+  block:
+    padding: 12
+---
+block-beta
+    columns 3
+    block:parents:3
+        columns 3
+        area("<strong style='font-size:18px'>Area (parent)</strong><br/>Label: area") space audit("<strong style='font-size:18px'>Audit (parent)</strong><br/>Label: audit")
+        space:3
+    end
+    block:delivery:3
+        columns 3
+        space caption["Milestone"] space
+        first("<strong style='font-size:18px'>Feature A (parent)</strong><br/>Type/Label: feature") second("<strong style='font-size:18px'>Feature B (parent)</strong><br/>Type/Label: feature") space
+        space:3
+        taskA("<strong style='font-size:18px'>Task A (child)</strong><br/>Type/Label: task") taskB("<strong style='font-size:18px'>Task B (child)</strong><br/>Type/Label: task") bug("<strong style='font-size:18px'>Bug A (child)</strong><br/>Type/Label: bug")
+    end
+
+    style parents fill:none,stroke:none
+    style delivery fill:#f0f3f7,stroke:#8491a3
+    style caption fill:none,stroke:none,color:#253247,font-size:18px,font-weight:bold
+    classDef areaBox fill:#dcecfb,stroke:#799bc1,color:#173651,font-size:13px
+    classDef auditBox fill:#eee5f7,stroke:#a48aba,color:#49335a,font-size:13px
+    classDef featureBox fill:#d7f0e9,stroke:#73a798,color:#1c4138,font-size:13px
+    classDef taskBox fill:#fff2cd,stroke:#bc9b50,color:#4b3d1d,font-size:13px
+    classDef bugBox fill:#fce3df,stroke:#c58a80,color:#572b26,font-size:13px
+    class area areaBox
+    class audit auditBox
+    class first,second featureBox
+    class taskA,taskB taskBox
+    class bug bugBox
+
+    area --> first
+    area --> second
+    first --> taskA
+    second --> taskB
+    second --> bug
+    audit -. "discovered" .-> bug
+```
+
+For tracker surfaces that do not render Mermaid, read the same ownership and discovery hierarchy as text:
+
+```text
+Area (parent, label: area)                 Audit (parent, label: audit)
+  |-- Feature A [Milestone, feature]         -. discovered .-> Bug A
+  |     `-- Task A [Milestone, task]
+  `-- Feature B [Milestone, feature]
+        |-- Task B [Milestone, task]
+        `-- Bug A [Milestone, bug]
+```
+
+Each Feature, Task and Bug has one delivery parent: Features sit under their Area, child Tasks and Bugs sit under their Feature, and standalone Tasks and Bugs sit directly under their Area. Audits never own delivery children; they cross-link the findings they discovered.
+
+## File an issue
+
+1. Choose the role and parent below. The parent owns the outcome. The assignee does the work.
+2. Give the issue a title of at most 70 characters (about two mobile lines).
+3. Assign the earliest milestone that needs the outcome. Keep a feature and its open and closed children together. Split later work when it has an independent outcome.
+4. Set the role, type, label, parent, assignee, milestone, status, priority, applicable size estimate and blockers. Preserve unrelated metadata.
+
+| Role       | Type and label                                                              | Parent and milestone                                                                                        | Assignee, status, priority, size and closure                                                                                                                                                                                                                  |
+| ---------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Area       | Standing label `area`; leave delivery type and delivery-role labels unset   | No parent; standing **Areas** collection                                                                    | Unassigned by default; open standing status; rank priority by core delivery dependency; no leaf size; stays open while the area exists. Define responsibilities, boundaries and where neighbouring areas take over.                                           |
+| Feature    | Native `Feature` paired with `feature`                                      | One Area parent and one delivery milestone                                                                  | Assign the feature owner when chosen; track workflow status; rank priority within the milestone (`Critical`, `High`, `Medium`, `Low`); no leaf size; close only when all children are closed and acceptance criteria hold.                                    |
+| Task       | Native `Task` paired with `task`                                            | Its Feature parent, or its Area parent for standalone work; same delivery milestone                         | Assign the implementer; track active and review status; rank by impact, urgency and blockers; estimate `XS`-`XL`; close when verified and accepted after merge.                                                                                               |
+| Bug        | Native `Bug` paired with `bug`                                              | Its Feature parent, or its Area parent for a standalone defect; earliest delivery milestone needing the fix | Assign the fixer; track active and review status; rank by impact, urgency and blockers; estimate `XS`-`XL`; close when the fix lands and reproduction passes.                                                                                                 |
+| Audit      | Standing label `audit`; leave delivery type and delivery-role labels unset  | No parent; standing **Audits** collection                                                                   | Unassigned by default; open standing status; rank by ongoing domain risk; no leaf size; stays open across runs. Reuse one parent per adopted bkit audit template and record title, scope, cadence and rerun triggers.                                         |
+| Management | Standing label `manage`; leave delivery type and delivery-role labels unset | No parent; one open thread per milestone (including `Manage: Areas` and `Manage: Audits`)                   | Assign the milestone coordinator if used; open standing status; no priority or leaf size; close delivery milestone threads when the milestone closes and keep standing collection threads open. Link members in comments so they keep their delivery parents. |
+
+Leave the milestone empty and leave this cross-milestone `How to organise work in the tracker` guide closed and unassigned. Without a connected tracker, maintain `docs/areas.md` in the repository and skip remote writes.
+
+| Tracker | Role and parent                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Milestone and status                                                                                                                                                                                                                                                                                                                                                                                       |
+| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| GitHub  | Use sub-issues. Pair `Feature`, `Task` and `Bug` issue types with matching lowercase `feature`, `task` and `bug` labels, after checking that those organisation or repository types and labels exist. Standing issues take one of `area`, `audit` or `manage` with no issue type or delivery-role label. Use `Area: `, `Feature: ` and `Manage: ` prefixes, the audit template title, an action for a task and a symptom or correction for a bug. [Sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) · [Issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types) | Set the repository milestone. Add the issue to Projects and set Status, Priority and Size where applicable. [GitHub planning and tracking](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/planning-and-tracking-work-for-your-team-or-project) · [GitHub milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones) |
+| Linear  | Use role labels (`area`, `audit`, `manage`, `feature`, `task`, `bug`) and native parent/sub-issues. [Linear parent and sub-issues](https://linear.app/docs/parent-and-sub-issues)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Set the project, its milestone if used, and team issue status, priority and estimate. [Project milestones](https://linear.app/docs/project-milestones)                                                                                                                                                                                                                                                     |
+| Jira    | Use a permitted work type and parent level (`Story`/`Feature`, `Task`, `Bug`, or an administrative type for standing work). **If** the project hierarchy cannot express the area above a feature → use the agreed area field or link and record that limit here. [Jira work types and hierarchy](https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types)                                                                                                                                                                                                                                                                                                 | Set **Fix versions** for releases where enabled, the agreed grouping for standing work, and the workflow status, priority and leaf estimate. [Jira versions](https://support.atlassian.com/jira-software-cloud/docs/view-and-manage-versions-in-business-projects/)                                                                                                                                        |
+
+Match area names, responsibilities and boundaries to `docs/areas.md` (or `docs/components.md` until migrated). Link each Area issue to its document section and each section back to the issue. Use `docs/capabilities.md` as the separate implementation register for an operation's owning module, callers and bypasses across areas.
+
+## Choose a filing template
+
+Choose the evidence shape from what is known, independently of the issue's role and readiness:
+
+- Use `bkit-feature.yml` (**Feature**) when framing an outcome, or use the change headings from `bkit-task.yml` on a Feature whose requirements are already settled or plan-ready while keeping `type: Feature` and label `feature`.
+- Use `bkit-task.yml` (**Task**) for a well-defined executable change (`type: Task`, label `task`).
+- Use `bkit-bug.yml` (**Bug**) for a defect (`type: Bug`, label `bug`).
+- Verify the saved role, native type, role label and `next:*` routing label after filing. For standing issues, use the role table above.
+
+| Tracker         | Filing rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
+| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| GitHub          | **Issues → New issue** loads `.github/ISSUE_TEMPLATE/bkit-feature.yml`, `bkit-task.yml` and `bkit-bug.yml` from the default branch only. Until those three forms reach the default branch, file a plain blank issue or API issue using the literal `###` headings below and set `type` and `labels` explicitly. When migrating customised copies of older `bkit-idea.yml` or `bkit-change.yml` forms (which applied `enhancement` without `type`), carry custom fields into `bkit-feature.yml` and `bkit-task.yml`, set both `type` and `labels`, add the opening guide link, delete the superseded files so duplicate chooser entries do not remain, and verify the chooser on the default branch. [GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) |
+| Linear and Jira | Follow the shipped GitHub forms in `.bkit/templates/.github/ISSUE_TEMPLATE/` as closely as possible when workspaces start without preinstalled templates. Map role, parent, collection, status, priority and estimate to native fields, and put the literal `###` headings, evidence and machine-read references in the description. [Linear issue templates](https://linear.app/docs/issue-templates) · [Jira Cloud description templates by work type](https://support.atlassian.com/automation/kb/how-to-set-a-default-description-template-for-an-issue-type-in-jira-cloud)                                                                                                                                                                                                                                                                            |
+
+## Write the body
+
+Use these literal `###` headings, including in a plain issue when a form is unavailable. The issue's role stays the same as work advances.
+
+| Evidence shape                              | Required headings                                                                                                  | When applicable                                                                                           |
+| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
+| Idea (`bkit-feature.yml`)                   | `Problem`, `Outcome`                                                                                               | `Success criteria`, `Constraints and non-goals`, `Decisions already made`, `Open questions`, `References` |
+| Change (`bkit-task.yml` or settled Feature) | `Narrative`, `Success Criteria`, `Derived Test Matrix`, `Tasks`                                                    | `Edge Cases`, `Open Questions & Assumptions`, `Breaking Changes & Naming`, `Out of Scope`, `References`   |
+| Bug (`bkit-bug.yml`)                        | `Failing test or CI run` (enter `none yet` if needed), `What happened`, `What should happen`, `Steps to reproduce` | `How often`, `Affected area`, `Where and when`, `Evidence`, `References`                                  |
+
+For an executable change, settle 1-3 bounded questions or obvious defaults upfront with the owner, record the decisions in the body, and follow these steps:
+
+1. Give up to five observable success criteria.
+2. Record edge cases as `Scenario | Expected Behavior`.
+3. Write test rows as `Test description | Type | Target file`. Assign each row to one owning task at the lowest test tier that verifies it.
+4. Pack tasks in build order into the fewest groups within `package.json` `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3), without splitting off a 0-test docs or rebuild tail group when the preceding group has room. Use `DEPENDS ON` for prerequisite task numbers.
+5. For each task, name the files or symbols to `CREATE`, `READ`, `UPDATE` or `DELETE`, the `DONE WHEN` condition and the `TEST FIRST` test that fails before the change.
+
+```markdown
+<!-- bkit:group 1 start -->
+
+### TASK GROUP 1: Input validation
+
+<!-- bkit:task 1 start -->
+
+- [ ] **TASK 1:** Reject an empty name
+  - **UPDATE:** `saveItem` in `src/items.ts`: validate the name
+  - **DONE WHEN:** saving an empty name returns a validation error
+  - **TEST FIRST:**
+    - `tests/items.test.ts` `rejects an empty name` fails on the item being saved
+
+<!-- bkit:task 1 end -->
+<!-- bkit:group 1 end -->
+```
+
+For docs, configuration, pure refactors or end-to-end/live-only coverage, write `n/a — <reason>` under `TEST FIRST`. An owner-only `TEST EXCEPTION` written in an issue is a request that `/bkit-build` confirms at its Decision Pause. For a manual task outside workflow execution, state the action, context and done condition.
+
+## Route and hand off work
+
+Give unstarted delivery work (`Feature`, `Task`, `Bug`) exactly one readiness-based `next:*` label before its first workflow. Standing issues (`area`, `audit`, `manage`) and this guide take no `next:*` or `bkit:*` label. Substitute the tracker key for `<issue>`, such as `#123` on GitHub or `TEAM-123` on Linear or Jira.
+
+- Settled single-PR work defaults to `next:build` (`/bkit-build <issue>`), including as the tie-breaker at `<= 10` tasks when no handoff or migration trigger applies. When 1-3 bounded questions or obvious defaults remain, settle them upfront, record the answers and write `### Tasks` rather than routing to design or plan.
+- Reserve `next:plan` (`/bkit-plan <issue>`) for settled outcomes where a concrete trigger applies: multi-step workflow handoff changes (artifacts, verdicts or resume contracts between steps or subagents), schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review.
+- Reserve `next:design` (`/bkit-design <issue>`) for open-ended exploration needing deep research or multi-PR splits needing `Suggested Plans`, chosen from the work alone rather than whether a human is live.
+
+| When                                                                                                                                              | Label         | Command                                                                                                                                     |
+| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
+| Open-ended exploration needs deep research, or a multi-PR split needs `Suggested Plans`                                                           | `next:design` | `/bkit-design <issue>`                                                                                                                      |
+| Outcome is settled and a planning trigger applies (multi-step workflow handoffs, schema/API migration, `> 10` tasks or explicit pre-build review) | `next:plan`   | `/bkit-plan <issue>`                                                                                                                        |
+| Default for settled single-PR work (`<= 10`-task tie-breaker after settling 1-3 bounded questions upfront), or an approved plan is ready          | `next:build`  | `/bkit-build <issue>`                                                                                                                       |
+| A defect needs diagnosis or reproduction                                                                                                          | `next:debug`  | Run `/bkit-debug <issue>` on the fix branch. Add `[repro]` when no failing test or CI run exists yet or `[soak]` for intermittent failures. |
+| A finished branch is ready to merge when shipping is the first workflow                                                                           | `next:ship`   | `/bkit-ship <issue>`                                                                                                                        |
+
+### Put task groups in the issue or run planning first?
+
+| Can someone implement and verify the change from the issue?                                                                                                                                               | Route                                                                                                                                                                                                                                                                                                                    |
+| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
+| **Yes.** For example, reject an empty name, display the error and test both behaviours (`<= 10` tasks, after settling any 1-3 bounded defaults upfront).                                                  | Use `bkit-task.yml` (or change headings on a settled Feature), pack `### Tasks` groups within `bkit.workflows.tasks` caps without splitting off a 0-test docs or rebuild tail group, set `next:build` and run `/bkit-build <issue>`. Build converts the issue when a plan is missing, checks the plan and implements it. |
+| **A planning trigger applies.** For example, a migration needs a backfill sequence, verification gates and a rollback strategy, a workflow handoff changes between steps, or the work spans `> 10` tasks. | Record the outcome, constraints and references, set `next:plan`, run `/bkit-plan <issue>` and review the generated plan before build. Planning uses `docs/templates/bkit-plan.md` ([shipped plan template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-plan.md)).                          |
+
+Both routes produce `docs/plans/{YYYYMM}/{FID}-plan.md` using the feature's first workflow month and identifier. Keep task groups in the plan once it exists. Link the plan from the issue and the issue under **Related Issues** in the plan, and record later scope changes on the issue for build to reconcile.
+
+| Phase event            | Tracker action                                                                                                                                                                                                                                                                                                |
+| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Review an open feature | Prefer `bkit:plan` when a completed feature-wide plan exists, else `bkit:design` when a completed design exists, else use the readiness table above. Preserve any later active phase (`bkit:build`, `bkit:debug`, `bkit:ship`), and apply a child-only artifact to that child rather than the parent feature. |
+| Start a phase          | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label, clear previous phase, `next:*` and `bkit:failed` labels, and move status to active (`In progress` / `In Progress`).                                                                                             |
+| Hand off               | Keep the phase label in review (`In review` / `In Review`). Design hands off to plan, plan to build, and build or debug to ship. Add `bkit:failed` alongside the phase label on failure. Only a human opts an issue in to `bkit:auto`.                                                                        |
+| Accept                 | `/bkit-ship` swaps `bkit:ship` for `bkit:merged` and moves status to review, leaving closure to the owner after verifying acceptance.                                                                                                                                                                         |
+
+Map active and review states to GitHub Project Status, Linear team issue status or Jira workflow transitions.
+
+## Record dependencies and evidence
+
+- Keep a single proposed plan on its design issue. When a design produces two or more `Suggested Plans`, propose one issue per plan in `Requires` dependency order, carrying its covered workstreams and blocker links.
+- Cite issues as `<key> — <title>` with their URL, documents as `path § section`, and ledger rows as `docs/<ledger>.jsonl` key `` `<key>` ``. Put machine-read fields under `### References`:
+
+```markdown
+**Parent design:** [<feature-id>-design.md](https://github.com/<owner>/<repo>/blob/dev/docs/plans/<YYYYMM>/<feature-id>-design.md)
+**Workstreams:** WS-1, WS-2
+**Audit reports:** docs/audits/<YYYYMM>/<audit>.md (findings <finding-id>)
+```
+
+**Blockers.** If B needs A to finish first, record that A blocks B and keep B out of `/bkit-build` while any prerequisite is open.
+
+| Tracker | Record the dependency                                                                                                                                                                                           |
+| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| GitHub  | On B, add A under **Blocked by**. [GitHub issue dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies)                                        |
+| Linear  | On B, add A under **Blocked by** (A shows **Blocks** B). [Linear blocked and blocking issues](https://linear.app/docs/issue-property#blocked-and-blocking)                                                      |
+| Jira    | Link A to B with **blocks** so B shows **is blocked by** A (`inwardIssue` = blocker A, `outwardIssue` = blocked B). [Jira work item links](https://support.atlassian.com/jira-software-cloud/docs/link-issues/) |
+
+While bkit's GitHub blocker check reads the issue body, include this block in B without fences, substituting A's issue number for `<number>`, and keep it in sync with native **Blocked by** links (Linear and Jira read native relations directly):
+
+```markdown
+###### bkit:blocked-by start
+
+- #<number>
+
+###### bkit:blocked-by end
+```
+
+### Run audits and write to the tracker
+
+1. For each owner-selected `docs/templates/bkit-audit-<slug>.md` template (including templates awaiting a first run), maintain one open standing Audit parent carrying the installed template path, report path `docs/audits/<YYYYMM>/<slug>.md`, scope, cadence, triggers and run command `@bkit-audit-generate docs/templates/bkit-audit-<slug>.md <issue>`, and list the template-to-parent pair in `Manage: Audits`. [Shipped audit templates](https://github.com/cbartens/bkit/tree/main/.bkit/core/docs/templates) · [Security Audit template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-audit-security.md) · [templates.md](https://github.com/cbartens/bkit/blob/main/.bkit/templates.md)
+2. Post each run's dated `### Audit Summary: <slug>` comment on that standing Audit parent with the report path, coverage gaps, findings and next trigger.
+3. File each approved finding as a Task or Bug under its delivery Feature or Area, and link the finding, standing Audit parent and `**Audit reports:**` path with ordinary cross-references (never `Closes <audit>`) so closing the finding leaves the audit open.
+4. Inside workflows, run the step's `bkit` tracker command first; on exit 80 or `tracker.done: false`, execute the configured tracker MCP fallback and send any supplied `commentFile` payload byte-for-byte without editing prior comments. Outside workflows, post a plain Markdown comment with the work done, outcome and links on each issue affected by a material change or blocker. Reserve `###### bkit:generated` for workflow comments, and add `###### bkit:ignore-earlier` on its own line only after explicit owner confirmation.
+
+## Rank and close issues
+
+Set priority and size separately in the tracker's fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-properties-home) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)
+
+| Role        | Priority                                                                                                                                                                                                       |
+| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Area        | Rank by how early and how heavily core delivery depends on it.                                                                                                                                                 |
+| Audit       | Rank by ongoing domain risk; schedule runs from the last report, cadence and recent changes, and rank findings separately as delivery Tasks or Bugs.                                                           |
+| Feature     | Rank within its milestone: **Critical** = required for the milestone objective, **High** = core capability, dependency or safeguard, **Medium** = supporting work, **Low** = narrow improvement or evaluation. |
+| Task or Bug | Rank by user or delivery impact, urgency and how many items it unblocks.                                                                                                                                       |
+
+- **Estimate only Tasks and Bugs.** Leave size empty on Areas, Features, Audits, Management threads and this guide: `XS` = one file and its test, `S` = one surface, `M` = one package or pattern sweep, `L` = several packages or clients, `XL` = a new subsystem.
+- **Close a feature** only when all of its children are closed and the outcome meets its acceptance criteria; **if** work remains → file the missing Task or Bug before closing. Check Linear's parent auto-close setting before treating `Done` as acceptance. [Linear status automation](https://linear.app/docs/parent-and-sub-issues#status-automation)
+- **Merge duplicates** into the issue with the most useful history: transfer unique context and children, cross-link both issues and close the duplicate.
+- **Assess release readiness** from accepted feature outcomes and zero open blockers, rather than raw item-count percentage alone (GitHub's milestone progress bar counts every open and closed member item, including Feature parents, child Tasks/Bugs and the `Manage: <Milestone>` thread).
+
+## Keep filing instructions discoverable
+
+Substitute this local guide's actual tracker key and URL (`<GUIDE_KEY>` and `<GUIDE_URL>`) everywhere below, update existing descriptions while preserving local objectives and examples, and reread saved state after adoption or an owner-selected refresh to confirm every pointer resolves to this guide:
+
+| Where agents and contributors look                                                                                  | Starter text and rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
+| ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| `.agents/rules.md` (`Project Rules` → `Workflows & Process`) and any pinned prioritisation or tracker-triage issue  | `Before creating, moving, prioritising or closing a tracker issue, apply [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` Preserve local rules and reuse an existing pointer on upgrades.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
+| Delivery or standing milestone / release description (GitHub milestones, Linear projects/milestones, Jira versions) | `<GUIDE_KEY> · Manage: <MANAGE_KEY> — <objective and what belongs here; keep each feature with its open and closed children; item-count progress includes parents, children and Manage, while release acceptance requires accepted outcomes and zero open blockers>.` Use plain issue keys (`#123`, `TEAM-123`) where list views render descriptions as plain text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
+| Management thread (`Manage: <Milestone>`, `Manage: Areas`, `Manage: Audits`)                                        | State the milestone objective, inclusion criteria and priority rules in the description (`Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).`). Keep live order on the board, record dated scope, priority, area-boundary and audit-run decisions in comments, list member snapshots in descending priority with unassigned items last, and keep the audit template-to-parent lookup in `Manage: Audits`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
+| Filing forms (`.github/ISSUE_TEMPLATE/bkit-{feature,task,bug}.yml`) and Linear/Jira project filing instructions     | Put `Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` in the opening instructions before the first input (or in the project overview when a provider surface lacks editable template instructions).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
+| Role and workflow label descriptions (or project instructions where label descriptions are unavailable)             | Update each label's description to state its inclusion or transition rule plus `Guide: <GUIDE_KEY>` (with a link where supported):<br/>• `area`: `Standing responsibility boundary linked to docs/areas.md; no delivery type or next:* label. Guide: <GUIDE_KEY>.`<br/>• `audit`: `Standing parent for one bkit audit template across runs; findings sit under delivery parents. Guide: <GUIDE_KEY>.`<br/>• `manage`: `One open coordination and decision thread per milestone or standing collection. Guide: <GUIDE_KEY>.`<br/>• `feature`: `Observable user outcome under an Area in one delivery milestone (type: Feature). Guide: <GUIDE_KEY>.`<br/>• `task`: `Executable change under a Feature or Area (type: Task, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `bug`: `Defect under a Feature or Area (type: Bug, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `next:design`: `Open-ended exploration needing deep research or multi-PR splits needing Suggested Plans (/bkit-design). Guide: <GUIDE_KEY>.`<br/>• `next:plan`: `Settled outcome needing a standalone plan for multi-step workflow handoffs, schema/API migrations, > 10 tasks or pre-build review (/bkit-plan). Guide: <GUIDE_KEY>.`<br/>• `next:build`: `Default for settled single-PR work (<= 10-task tie-breaker) after settling 1-3 bounded questions upfront, with packed ### Tasks groups (/bkit-build). Guide: <GUIDE_KEY>.`<br/>• `next:debug`: `Defect ready for diagnosis or [repro]/[soak] reproduction on the fix branch (/bkit-debug). Guide: <GUIDE_KEY>.`<br/>• `next:ship`: `Finished branch ready to merge when shipping is the first workflow (/bkit-ship). Guide: <GUIDE_KEY>.`<br/>• `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`: `Active or In-Review workflow phase set by bkit (mutually exclusive). Guide: <GUIDE_KEY>.`<br/>• `bkit:failed`: `Additive workflow failure marker awaiting attention or retry. Guide: <GUIDE_KEY>.`<br/>• `bkit:merged`: `PR merged by /bkit-ship; owner verifies acceptance before closing. Guide: <GUIDE_KEY>.`<br/>• `bkit:auto`: `Human opt-in allowing automated cloud workflow continuation. Guide: <GUIDE_KEY>.` |
+
+Update this guide and every affected description together whenever a filing rule changes.
+
+## Practice behind these rules
+
+| Practice                                                                                  | Source                                                                                                                                                      |
+| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Break large issues into smaller deliverables and group them under a goal.                 | [GitHub Projects best practices](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects) |
+| Order and refine backlog items. Check completed work against a shared Definition of Done. | [Scrum Guide](https://scrumguides.org/scrum-guide.html)                                                                                                     |
+| Schedule audits by documented risk and revise the plan as risks change.                   | [Global Internal Audit Standards, §9.4](https://www.theiia.org/globalassets/site/standards/globalinternalauditstandards_2024january9_printable.pdf)         |
+
+The six-role hierarchy, matching GitHub types and labels, leaf-only sizing (`XS`-`XL` on Tasks and Bugs) and one management thread per milestone are bkit conventions.
+````
+
 ## Workflow comment delivery
 
 The engine may append routine reports to its own eligible progress comment. Ownership comes from an explicit repo-info session or an exact workflow run, never another active run. A later human or unrelated comment, missing ownership evidence, or a capacity rollover starts a new comment. Attention reports and terminal summaries always use new comments.
@@ -126,7 +422,7 @@ The set of phase labels, and how additive labels work, are in `.bkit/workflows.m
 
 ## Issue shapes
 
-Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue takes one of three shapes. People file them through the example forms (`.bkit/templates.md` § Issue forms). An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.
+Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue's body uses one of three evidence shapes (`idea`, `change` or `bug`), chosen independently of its tracker role. People file issues through the shipped starters (`bkit-feature.yml`, `bkit-task.yml` and `bkit-bug.yml` in `.bkit/templates.md` § Issue forms). A `Feature` whose requirements are already settled or plan-ready can use the `change` headings while keeping `type: Feature` and label `feature`. An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.
 
 - Settled single-PR work defaults to a `change`-shape issue with `### Tasks` blocks, `next:build` and `/bkit-build`. When unsure on a settled single-PR change of `<= 10` tasks with no multi-step handoff or migration trigger, choose `next:build`.
 - Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
@@ -153,7 +449,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
   - An issue's `TEST EXCEPTION` is a request. Convert copies it word for word, `bkit tests green` refuses it (`exception-refused`, or its tests stay `unproven`), and the owner confirms it at the build's Decision Pause, where Accept rewrites it with the owner's reason and date.
   - With a plan file, the build reads both. Where the issue and the plan disagree, the newer text wins, and comments posted after the plan's last commit send the build through convert before any code.
 
-  The form `.github/ISSUE_TEMPLATE/bkit-change.yml` shows the same fields:
+  The form `.github/ISSUE_TEMPLATE/bkit-task.yml` shows the same fields:
 
   ```text
   <!-- bkit:group 1 start -->
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index e74176f4a..8bf069f40 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1843,7 +1843,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
-- **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
+- **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and any retained legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` while the team chooses when to migrate adopted forms) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
 - **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship asks again for any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
diff --git a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
index 7ab6477b8..42964d212 100644
--- a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
+++ b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
@@ -42,21 +42,20 @@ type Entry =
 
 const identical: Entry = { status: "adopted", edits: [] };
 
-function localIssueForm(role: "Feature" | "Task" | "Bug", edits: Edit[] = []): Entry {
+function localIssueForm(
+  _role: "Feature" | "Task" | "Bug",
+  edits: Edit[] = [],
+  copyAs?: string,
+): Entry {
   return {
     status: "adopted",
+    ...(copyAs === undefined ? {} : { copyAs }),
     edits: [
       {
-        kind: "adapt",
-        what: "pair this repository's native delivery type and role label",
-        fill: `labels: ["${role === "Bug" ? "bug" : "enhancement"}"]`,
-        with: `type: ${role}\nlabels: ["${role.toLowerCase()}"]`,
-      },
-      {
-        kind: "adapt",
+        kind: "placeholder",
         what: "link the local filing guide before the first input",
-        fill: "      value: |\n",
-        with: "      value: |\n        Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).\n\n",
+        fill: "[How to organise work in the tracker](<guide URL>)",
+        with: "[#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080)",
       },
       ...edits,
     ],
@@ -293,21 +292,44 @@ const ADOPTED: Record<string, Entry> = {
     ],
   },
   ".github/dependabot.yml": { status: "not-adopted", what: "this repo uses Renovate" },
-  ".github/ISSUE_TEMPLATE/bkit-idea.yml": localIssueForm("Feature", [
-    {
-      kind: "adapt",
-      what: "route to design when material questions remain",
-      fill: "Starts with a design.",
-      with: "Use design when material questions remain.",
-    },
-    {
-      kind: "adapt",
-      what: "make the design command conditional",
-      fill: "Next step: `/bkit-design #<issue number>`.",
-      with: "If material questions remain, run `/bkit-design #<issue number>`.",
-    },
-  ]),
-  ".github/ISSUE_TEMPLATE/bkit-change.yml": localIssueForm("Task"),
+  ".github/ISSUE_TEMPLATE/bkit-feature.yml": localIssueForm(
+    "Feature",
+    [
+      {
+        kind: "adapt",
+        what: "retain pre-release chooser name and description until approved form migration",
+        fill: "name: Feature\ndescription: One observable user outcome. Route by readiness to design, build or plan.",
+        with: "name: New idea or problem\ndescription: Something to build where how it should work is still open. Use design when material questions remain.",
+      },
+      {
+        kind: "adapt",
+        what: "retain pre-release design intro until approved form migration",
+        region: {
+          template: [
+            "        Choose the next command from what is still open:\n",
+            "  - type: textarea\n    id: problem\n",
+          ],
+          copy: [
+            "        If material questions remain, run `/bkit-design #<issue number>`.",
+            "  - type: textarea\n    id: problem\n",
+          ],
+        },
+      },
+    ],
+    ".github/ISSUE_TEMPLATE/bkit-idea.yml",
+  ),
+  ".github/ISSUE_TEMPLATE/bkit-task.yml": localIssueForm(
+    "Task",
+    [
+      {
+        kind: "adapt",
+        what: "retain pre-release chooser name until approved form migration",
+        fill: "name: Task",
+        with: "name: Well-defined change",
+      },
+    ],
+    ".github/ISSUE_TEMPLATE/bkit-change.yml",
+  ),
   ".github/ISSUE_TEMPLATE/bkit-bug.yml": localIssueForm("Bug"),
   ".husky/pre-commit": {
     status: "adopted",
@@ -976,7 +998,20 @@ describe("this repo adopts its own templates", () => {
   const templatesRoot = getTemplatesRoot();
 
   it("every template has an entry, and every entry is a template", () => {
-    expect(Object.keys(ADOPTED).sort()).toEqual(templatePaths());
+    const paths = templatePaths();
+    expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-feature.yml");
+    expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-task.yml");
+    expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-idea.yml");
+    expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-change.yml");
+    expect(ADOPTED[".github/ISSUE_TEMPLATE/bkit-feature.yml"]).toMatchObject({
+      status: "adopted",
+      copyAs: ".github/ISSUE_TEMPLATE/bkit-idea.yml",
+    });
+    expect(ADOPTED[".github/ISSUE_TEMPLATE/bkit-task.yml"]).toMatchObject({
+      status: "adopted",
+      copyAs: ".github/ISSUE_TEMPLATE/bkit-change.yml",
+    });
+    expect(Object.keys(ADOPTED).sort()).toEqual(paths);
   });
 
   const copyPathOf = (rel: string) => {
diff --git a/.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts b/.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts
index 8536fed56..616668bef 100644
--- a/.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts
+++ b/.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts
@@ -76,22 +76,39 @@ const FILES = [...new Set([...manifestMarkdown(), ...PAYLOAD_DOCS])]
   .filter((f) => fs.existsSync(path.join(REPO_ROOT, f)))
   .sort();
 
-/** Offending lines, with the fenced-code blocks stripped out first. */
-function offenders(rel: string, re: RegExp): string[] {
-  const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
-  const out: string[] = [];
-  let inFence = false;
-  raw.split("\n").forEach((line, i) => {
-    if (/^\s*(`{3,})/.test(line)) {
-      inFence = !inFence;
+/** Unfenced lines (0-based index), respecting CommonMark nested fence character and length. */
+function unfencedLines(raw: string): { index: number; line: string }[] {
+  const out: { index: number; line: string }[] = [];
+  let openChar = "";
+  let openTicks = 0;
+  raw.split("\n").forEach((line, index) => {
+    if (openTicks === 0) {
+      const m = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
+      if (m && (m[1][0] !== "`" || !m[2].includes("`"))) {
+        openChar = m[1][0];
+        openTicks = m[1].length;
+        return;
+      }
+      out.push({ index, line });
       return;
     }
-    if (inFence) return;
-    if (re.test(line)) out.push(`${rel}:${i + 1}: ${line.trim().slice(0, 120)}`);
+    const m = /^\s*(`{3,}|~{3,})\s*$/.exec(line);
+    if (m && m[1][0] === openChar && m[1].length >= openTicks) {
+      openChar = "";
+      openTicks = 0;
+    }
   });
   return out;
 }
 
+/** Offending lines, with the fenced-code blocks stripped out first. */
+function offenders(rel: string, re: RegExp): string[] {
+  const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+  return unfencedLines(raw)
+    .filter(({ line }) => re.test(line))
+    .map(({ index, line }) => `${rel}:${index + 1}: ${line.trim().slice(0, 120)}`);
+}
+
 describe("shipped docs carry no internal identifiers", () => {
   it("enumerates the shipped markdown corpus (not vacuous)", () => {
     expect(FILES.length).toBeGreaterThan(8);
@@ -99,6 +116,23 @@ describe("shipped docs carry no internal identifiers", () => {
     expect(FILES).toContain(".bkit/core/.bkit/cloud.md");
   });
 
+  it("strips nested shorter fences and resumes scanning after the matching outer fence", () => {
+    const md = [
+      "before #12",
+      "````markdown",
+      "```mermaid",
+      "style delivery fill:#f0f3f7,stroke:#8491a3",
+      "```",
+      "inside outer #34",
+      "````",
+      "after #56",
+    ].join("\n");
+    expect(unfencedLines(md)).toEqual([
+      { index: 0, line: "before #12" },
+      { index: 7, line: "after #56" },
+    ]);
+  });
+
   for (const rel of FILES) {
     it(`${rel} cites no tracker issue number`, () => {
       expect(offenders(rel, ISSUE_REF)).toEqual([]);
@@ -563,17 +597,13 @@ function shippedFiles(dir: string): string[] {
 
 /** The `##`, `###` and `####` headings of a starter, outside fenced blocks. */
 function starterHeadings(topic: string): string[] {
-  let inFence = false;
   const out: string[] = [];
-  for (const line of readRepo(`.bkit/templates/docs/${topic}.md`).split("\n")) {
-    if (/^\s*(`{3,})/.test(line)) inFence = !inFence;
-    else if (!inFence) {
-      const m = /^#{2,4}\s+(.+?)\s*$/.exec(line);
-      if (m) {
-        out.push(normaliseCitation(m[1]));
-        const bare = normaliseCitation(m[1].replace(/\s*[([].*$/, ""));
-        if (bare) out.push(bare);
-      }
+  for (const { line } of unfencedLines(readRepo(`.bkit/templates/docs/${topic}.md`))) {
+    const m = /^#{2,4}\s+(.+?)\s*$/.exec(line);
+    if (m) {
+      out.push(normaliseCitation(m[1]));
+      const bare = normaliseCitation(m[1].replace(/\s*[([].*$/, ""));
+      if (bare) out.push(bare);
     }
   }
   return out;
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index ad53df4c8..1d32e0896 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -10,6 +10,9 @@ import * as path from "node:path";
 import * as prettier from "prettier";
 import { afterAll, describe, expect, it } from "vitest";
 import { parse as parseYamlText } from "yaml";
+import { auditPaths, parentDesignLink, workstreamIds } from "../../commands/workflow/fids";
+import { parsePlanBlocks } from "../../commands/workflow/plan-blocks";
+import { parseBlockedBy } from "../../commands/workflow/tracker";
 import { listFilesRecursive } from "../../install/template-copies";
 import { BKIT_GATE_SCRIPTS } from "../../install/manifest";
 import { getBkitDocsRoot } from "../../shared/package-roots";
@@ -1231,3 +1234,538 @@ describe("multi-host Serena and harness ignore templates", () => {
     expect(serenaSh).toContain("antigravity.json");
   });
 });
+
+interface FencedBlock {
+  info: string;
+  body: string;
+}
+
+/** Outer fenced blocks (` ``` ` / `~~~` of length >= 3), preserving nested shorter fences inside `body`. */
+function extractOuterFencedBlocks(md: string): FencedBlock[] {
+  const blocks: FencedBlock[] = [];
+  let openMark: string | null = null;
+  let openInfo = "";
+  let buf: string[] = [];
+  for (const line of md.split("\n")) {
+    const m = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
+    if (openMark === null) {
+      if (m !== null) {
+        openMark = m[1]!;
+        openInfo = m[2]!.trim();
+        buf = [];
+      }
+      continue;
+    }
+    const closes =
+      m !== null &&
+      m[1]![0] === openMark[0] &&
+      m[1]!.length >= openMark.length &&
+      m[2]!.trim() === "";
+    if (closes) {
+      blocks.push({ info: openInfo, body: buf.join("\n") });
+      openMark = null;
+      continue;
+    }
+    buf.push(line);
+  }
+  return blocks;
+}
+
+/** Extract the copyable "How to organise work in the tracker" issue body from `.bkit/trackers.md`. */
+function extractTrackerGuideBody(trackersDoc: string): string {
+  const isGuide = (text: string): boolean =>
+    text.includes("## Issue hierarchy at a glance") && text.includes("## File an issue");
+  const fenced = extractOuterFencedBlocks(trackersDoc).find((b) => isGuide(b.body));
+  if (fenced !== undefined) return fenced.body;
+  const quoted = trackersDoc
+    .split("\n")
+    .filter((l) => l.startsWith(">"))
+    .map((l) => l.replace(/^>[ ]?/, ""))
+    .join("\n");
+  if (isGuide(quoted)) return quoted;
+  const setupIdx = trackersDoc.indexOf("## Set up the tracker");
+  if (setupIdx !== -1) {
+    const tail = trackersDoc.slice(setupIdx);
+    if (isGuide(tail)) return tail;
+  }
+  return "";
+}
+
+/** Normalize curly quotes to ASCII quotes for exact sentence comparison. */
+function normalizeQuotes(text: string): string {
+  return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
+}
+
+/** Fill template placeholders in a guide example while leaving concrete example values intact. */
+function fillGuideExampleSlots(text: string): string {
+  return text
+    .replaceAll("<YYYYMM>", "202610")
+    .replaceAll("{YYYYMM}", "202610")
+    .replaceAll("<feature-id>", "42-sample")
+    .replaceAll("{FID}", "42-sample")
+    .replaceAll("<owner>/<repo>", "acme/app")
+    .replaceAll("{OWNER_REPO}", "acme/app")
+    .replaceAll("<owner>", "acme")
+    .replaceAll("<repo>", "app")
+    .replaceAll("<audit>", "security")
+    .replaceAll("<slug>", "security")
+    .replaceAll("{slug}", "security")
+    .replaceAll("<finding-id>", "security-1")
+    .replaceAll("{ids}", "security-1")
+    .replaceAll("<number>", "123")
+    .replaceAll("{N}", "123");
+}
+
+/** Extract a top-level bullet rule (`- **Lead:** ...`) from `.bkit/authoring.md`. */
+function authoringRuleSection(authoringDoc: string, lead: string): string {
+  const marker = `- **${lead}:**`;
+  const start = authoringDoc.indexOf(marker);
+  if (start === -1) return "";
+  const rest = authoringDoc.slice(start + marker.length);
+  const nextRule = rest.search(/\n- \*\*|\n## /);
+  return nextRule === -1
+    ? authoringDoc.slice(start)
+    : authoringDoc.slice(start, start + marker.length + nextRule);
+}
+
+/** Text inside a `## Heading` section before the next `## ` heading, with fenced blocks removed. */
+function sectionProseWithoutFences(md: string, heading: string): string {
+  const idx = md.indexOf(heading);
+  if (idx === -1) return "";
+  const after = md.slice(idx + heading.length);
+  const nextH2 = after.search(/\n## /);
+  const raw = nextH2 === -1 ? after : after.slice(0, nextH2);
+  let out = raw;
+  for (const block of extractOuterFencedBlocks(raw)) {
+    out = out.replace(block.body, "");
+  }
+  return out;
+}
+
+interface ParsedIssueForm {
+  name?: string;
+  description?: string;
+  type?: string;
+  labels?: string[];
+  body?: Array<{
+    type?: string;
+    id?: string;
+    attributes?: {
+      value?: string;
+      label?: string;
+      description?: string;
+      placeholder?: string;
+      options?: string[];
+    };
+    validations?: { required?: boolean };
+  }>;
+}
+
+function readShippedIssueForm(filename: string): ParsedIssueForm {
+  const filePath = path.resolve(".bkit/templates/.github/ISSUE_TEMPLATE", filename);
+  expect(fs.existsSync(filePath), `${filename} missing`).toBe(true);
+  return parseYamlText(fs.readFileSync(filePath, "utf-8")) as ParsedIssueForm;
+}
+
+function formInputLabels(form: ParsedIssueForm): string[] {
+  return (form.body ?? [])
+    .filter((item) => item.type !== "markdown")
+    .map((item) => item.attributes?.label ?? "");
+}
+
+function formRequiredLabels(form: ParsedIssueForm): string[] {
+  return (form.body ?? [])
+    .filter((item) => item.type !== "markdown" && item.validations?.required === true)
+    .map((item) => item.attributes?.label ?? "");
+}
+
+function findFencedBodyContaining(blocks: FencedBlock[], needle: string): string {
+  return blocks.find((b) => b.body.includes(needle))?.body ?? "";
+}
+
+function findFencedBodyByInfo(blocks: FencedBlock[], info: string): string {
+  return blocks.find((b) => b.info === info)?.body ?? "";
+}
+
+function findStyledMermaidDocsOutsideGuide(): string[] {
+  const otherDocs = [
+    ...fs
+      .readdirSync(getBkitDocsRoot())
+      .filter((f) => f.endsWith(".md") && f !== "trackers.md")
+      .map((f) => path.join(getBkitDocsRoot(), f)),
+    ...listFilesRecursive(path.resolve(".bkit/templates/docs")).filter((f) => f.endsWith(".md")),
+  ];
+  return otherDocs.flatMap((docPath) =>
+    extractOuterFencedBlocks(fs.readFileSync(docPath, "utf-8"))
+      .filter(
+        (b) => b.info === "mermaid" && /\b(?:block-beta|classDef)\b|^\s*style\s+/m.test(b.body),
+      )
+      .map(() => path.basename(docPath)),
+  );
+}
+
+function listShippedFormYamlFiles(formsDir: string): string[] {
+  return fs
+    .readdirSync(formsDir)
+    .filter((f) => f.endsWith(".yml") || f.endsWith(".yaml"))
+    .sort();
+}
+
+function formTopDescription(form: ParsedIssueForm): string {
+  return form.description ?? "";
+}
+
+function formIntroMarkdown(form: ParsedIssueForm): string {
+  return form.body?.[0]?.attributes?.value ?? "";
+}
+
+function formFieldDescription(form: ParsedIssueForm, label: string): string {
+  return form.body?.find((i) => i.attributes?.label === label)?.attributes?.description ?? "";
+}
+
+function formFieldPlaceholder(form: ParsedIssueForm, label: string): string {
+  return form.body?.find((i) => i.attributes?.label === label)?.attributes?.placeholder ?? "";
+}
+
+describe("tracker filing guide and authoring diagram exception (#1079)", () => {
+  const trackersPath = path.join(getBkitDocsRoot(), "trackers.md");
+  const authoringPath = path.join(getBkitDocsRoot(), "authoring.md");
+
+  it("tracker guide retains every required baseline section and role field", () => {
+    const trackersDoc = fs.readFileSync(trackersPath, "utf-8");
+    const guide = extractTrackerGuideBody(trackersDoc);
+
+    expect(trackersDoc).toContain("Set up the tracker");
+    expect(trackersDoc).toContain("How to organise work in the tracker");
+    expect(normalizeQuotes(trackersDoc)).toContain(
+      'Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project\'s "How to organise work in the tracker" issue and follow it.',
+    );
+    expect(trackersDoc).toMatch(/close.*guide|closed.*guide/i);
+    expect(trackersDoc).toMatch(/unassigned/i);
+
+    expect(guide).toContain("**Purpose:**");
+    expect(guide).toContain("**Rules:**");
+    expect(guide).toContain("## Issue hierarchy at a glance");
+    expect(guide).toContain("## File an issue");
+    expect(guide).toContain("## Choose a filing template");
+    expect(guide).toContain("## Write the body");
+    expect(guide).toContain("## Route and hand off work");
+    expect(guide).toContain("Put task groups in the issue or run planning first?");
+    expect(guide).toContain("## Record dependencies and evidence");
+    expect(guide).toContain("## Rank and close issues");
+    expect(guide).toMatch(/^## Keep .*discoverable/m);
+    expect(guide).toMatch(/^## Practice behind (?:these|the) rules/m);
+
+    for (const role of ["Area", "Feature", "Task", "Bug", "Audit", "Management"]) {
+      expect(guide).toContain(role);
+    }
+    for (const label of ["`area`", "`audit`", "`manage`", "`feature`", "`task`", "`bug`"]) {
+      expect(guide).toContain(label);
+    }
+    expect(guide).toContain("70 characters");
+    expect(guide).toMatch(/assignee/i);
+    for (const band of ["Critical", "High", "Medium", "Low"]) {
+      expect(guide).toContain(band);
+    }
+    for (const size of ["XS", "S", "M", "L", "XL"]) {
+      expect(guide).toMatch(new RegExp(`\\b${size}\\b`));
+    }
+    expect(guide).toContain("@bkit-audit-generate docs/templates/bkit-audit-");
+    expect(guide).toContain("### Audit Summary:");
+    expect(guide).toContain("###### bkit:generated");
+    expect(guide).toContain("###### bkit:ignore-earlier");
+
+    expect(guide).toContain("next:build");
+    expect(guide).toContain("<= 10");
+    expect(guide).toMatch(/1-3/);
+    expect(guide).toContain("> 10");
+    expect(guide).toContain("bkit.workflows.tasks");
+    expect(guide).toMatch(/0-test/);
+
+    const combined = `${trackersDoc}\n${guide}`;
+    expect(combined).toMatch(/next:design.*open-ended|open-ended.*next:design/is);
+    expect(combined).toMatch(/next:plan.*(?:handoff|migration|> 10)/is);
+    expect(combined).toMatch(/next:build.*(?:default|settled)/is);
+  });
+
+  it("tracker adoption requires a complete approved proposal before writes", () => {
+    const trackersDoc = fs.readFileSync(trackersPath, "utf-8");
+    const guide = extractTrackerGuideBody(trackersDoc);
+
+    const beforeIdx = guide.indexOf("Before changing the tracker");
+    const fileIssueIdx = guide.indexOf("## File an issue");
+    expect(beforeIdx).toBeGreaterThan(-1);
+    expect(fileIssueIdx).toBeGreaterThan(beforeIdx);
+
+    expect(guide).toMatch(/read-only/i);
+    expect(guide).toMatch(/open and closed issues/i);
+    expect(guide).toMatch(/full proposed change list/i);
+    expect(guide).toMatch(/counts by action/i);
+    expect(guide).toMatch(/organisation-wide|wider scope|additional permissions/i);
+    expect(guide).toMatch(/explicit/i);
+    expect(guide).toMatch(/zero tracker or repository changes|make zero .*changes/i);
+    expect(guide).toMatch(/creating the guide/i);
+    expect(guide).toMatch(/preview comment/i);
+    expect(guide).toMatch(/reread the affected records/i);
+    expect(guide).toContain("docs/areas.md");
+    expect(guide).toContain("Areas");
+    expect(guide).toContain("Audits");
+  });
+
+  it("tracker guide preserves local reruns and separate refresh choices", () => {
+    const trackersDoc = fs.readFileSync(trackersPath, "utf-8");
+    const guide = extractTrackerGuideBody(trackersDoc);
+    const combined = `${trackersDoc}\n${guide}`;
+
+    expect(normalizeQuotes(combined)).toContain("follow our tracker guide");
+    expect(combined).toMatch(/local (?:guide|issue) as written|preserve.*local|reuse.*existing/i);
+    expect(combined).toMatch(/zero changes[\s\S]{0,80}zero writes|zero duplicates/i);
+    expect(combined).toMatch(/decline adoption/i);
+    expect(combined).toMatch(/refresh[\s\S]{0,200}local guide|owner decides whether to refresh/i);
+    expect(combined).toMatch(/migrate[\s\S]{0,200}form|form[\s\S]{0,200}separate/i);
+  });
+
+  it("tracker guide examples parse with installed plan and blocker readers", () => {
+    const trackersDoc = fs.readFileSync(trackersPath, "utf-8");
+    const guide = extractTrackerGuideBody(trackersDoc);
+    const blocks = extractOuterFencedBlocks(guide);
+
+    const taskBlock = findFencedBodyContaining(blocks, "<!-- bkit:group 1 start -->");
+    expect(taskBlock).toContain("<!-- bkit:task 1 start -->");
+    const parsedPlan = parsePlanBlocks(taskBlock);
+    expect(parsedPlan.errors).toEqual([]);
+    expect(parsedPlan.groups).toHaveLength(1);
+    expect(parsedPlan.tasks.length).toBeGreaterThanOrEqual(1);
+    expect(parsedPlan.tasks[0]!.doneWhen).toBeTruthy();
+    expect(parsedPlan.tasks[0]!.testFirst?.tests.length).toBeGreaterThanOrEqual(1);
+    expect(
+      parsedPlan.tasks[0]!.update.length + parsedPlan.tasks[0]!.create.length,
+    ).toBeGreaterThanOrEqual(1);
+
+    const refsBlock = findFencedBodyContaining(blocks, "**Parent design:**");
+    expect(refsBlock).toContain("**Parent design:**");
+    expect(refsBlock).toContain("**Workstreams:**");
+    expect(refsBlock).toContain("**Audit reports:**");
+    const filledRefs = fillGuideExampleSlots(refsBlock);
+    expect(parentDesignLink(filledRefs)).not.toBeNull();
+    expect(workstreamIds(filledRefs)).toContain("WS-1");
+    expect(auditPaths(filledRefs).length).toBeGreaterThanOrEqual(1);
+
+    const blockerBlock = findFencedBodyContaining(blocks, "###### bkit:blocked-by start");
+    expect(blockerBlock).toContain("###### bkit:blocked-by start");
+    expect(blockerBlock).toContain("###### bkit:blocked-by end");
+    const filledBlockers = fillGuideExampleSlots(blockerBlock);
+    expect(parseBlockedBy(filledBlockers).length).toBeGreaterThanOrEqual(1);
+  });
+
+  it("tracker hierarchy matches the approved diagram and text ownership", () => {
+    const trackersDoc = fs.readFileSync(trackersPath, "utf-8");
+    const guide = extractTrackerGuideBody(trackersDoc);
+    const mermaid = findFencedBodyByInfo(extractOuterFencedBlocks(guide), "mermaid");
+
+    expect(mermaid).toContain("padding: 12");
+    expect(mermaid).toContain("block-beta");
+    expect(mermaid).toContain("block:parents:3");
+    expect(mermaid).toContain("block:delivery:3");
+    expect(mermaid).toContain('caption["Milestone"]');
+    expect(mermaid).toContain("Area (parent)");
+    expect(mermaid).toContain("Label: area");
+    expect(mermaid).toContain("Audit (parent)");
+    expect(mermaid).toContain("Label: audit");
+    expect(mermaid).toContain("Feature A (parent)");
+    expect(mermaid).toContain("Feature B (parent)");
+    expect(mermaid).toContain("Type/Label: feature");
+    expect(mermaid).toContain("Task A (child)");
+    expect(mermaid).toContain("Task B (child)");
+    expect(mermaid).toContain("Type/Label: task");
+    expect(mermaid).toContain("Bug A (child)");
+    expect(mermaid).toContain("Type/Label: bug");
+    for (const cls of ["areaBox", "auditBox", "featureBox", "taskBox", "bugBox"]) {
+      expect(mermaid).toContain(`classDef ${cls}`);
+    }
+    expect(mermaid).toContain("area --> first");
+    expect(mermaid).toContain("area --> second");
+    expect(mermaid).toContain("first --> taskA");
+    expect(mermaid).toContain("second --> taskB");
+    expect(mermaid).toContain("second --> bug");
+    expect(mermaid).toContain('audit -. "discovered" .-> bug');
+    expect(mermaid).not.toMatch(/\baudit\s*-->\s*bug\b/);
+
+    const hierarchyText = sectionProseWithoutFences(guide, "## Issue hierarchy at a glance");
+    const hierarchyBlocks = extractOuterFencedBlocks(
+      guide.slice(
+        guide.indexOf("## Issue hierarchy at a glance"),
+        guide.indexOf("## File an issue"),
+      ),
+    )
+      .filter((b) => b.info !== "mermaid")
+      .map((b) => b.body)
+      .join("\n");
+    const textAlternative = `${hierarchyText}\n${hierarchyBlocks}`;
+    expect(textAlternative).toMatch(/Area[\s\S]*Feature[\s\S]*(?:Task|Bug)/);
+    expect(textAlternative).toMatch(/Milestone/);
+    expect(textAlternative).toMatch(/Audit[\s\S]*discover/i);
+  });
+
+  it("tracker diagram exception remains confined to the guide hierarchy", () => {
+    const authoringDoc = fs.readFileSync(authoringPath, "utf-8");
+    const mermaidRule = authoringRuleSection(authoringDoc, "Mermaid for diagrams");
+
+    expect(mermaidRule).toContain("`flowchart`");
+    expect(mermaidRule).toContain("`sequenceDiagram`");
+    expect(mermaidRule).toContain("`erDiagram`");
+    expect(mermaidRule).toContain("`stateDiagram-v2`");
+    expect(mermaidRule).toContain("`style`");
+    expect(mermaidRule).toContain("`classDef`");
+    expect(mermaidRule).toContain("Exception:");
+    expect(mermaidRule).toContain("`block-beta`");
+    expect(mermaidRule).toMatch(/trackers\.md|How to organise work in the tracker/);
+    expect(mermaidRule).toMatch(/text/i);
+
+    expect(findStyledMermaidDocsOutsideGuide()).toEqual([]);
+  });
+});
+
+describe("shipped GitHub issue form starters (#1079)", () => {
+  const formsDir = path.resolve(".bkit/templates/.github/ISSUE_TEMPLATE");
+
+  it("filing starters expose exactly Feature Task and Bug types and labels", () => {
+    expect(listShippedFormYamlFiles(formsDir)).toEqual([
+      "bkit-bug.yml",
+      "bkit-feature.yml",
+      "bkit-task.yml",
+    ]);
+
+    const feature = readShippedIssueForm("bkit-feature.yml");
+    const task = readShippedIssueForm("bkit-task.yml");
+    const bug = readShippedIssueForm("bkit-bug.yml");
+
+    expect(feature.name).toBe("Feature");
+    expect(feature.type).toBe("Feature");
+    expect(feature.labels).toEqual(["feature"]);
+
+    expect(task.name).toBe("Task");
+    expect(task.type).toBe("Task");
+    expect(task.labels).toEqual(["task"]);
+
+    expect(bug.name).toBe("Bug");
+    expect(bug.type).toBe("Bug");
+    expect(bug.labels).toEqual(["bug"]);
+
+    for (const form of [feature, task, bug]) {
+      expect(form.body?.[0]?.type).toBe("markdown");
+      expect(formIntroMarkdown(form)).toMatch(
+        /How to organise work in the tracker|filing guide|tracker guide/i,
+      );
+    }
+  });
+
+  it("filing starters preserve all consumed headings and reference fields", () => {
+    const feature = readShippedIssueForm("bkit-feature.yml");
+    const task = readShippedIssueForm("bkit-task.yml");
+    const bug = readShippedIssueForm("bkit-bug.yml");
+
+    expect(formInputLabels(feature)).toEqual([
+      "Problem",
+      "Outcome",
+      "Success criteria",
+      "Constraints and non-goals",
+      "Decisions already made",
+      "Open questions",
+      "References",
+    ]);
+    expect(formRequiredLabels(feature)).toEqual(["Problem", "Outcome"]);
+
+    expect(formInputLabels(task)).toEqual([
+      "Narrative",
+      "Success Criteria",
+      "Edge Cases",
+      "Derived Test Matrix",
+      "Tasks",
+      "Open Questions & Assumptions",
+      "Breaking Changes & Naming",
+      "Out of Scope",
+      "References",
+    ]);
+    expect(formRequiredLabels(task)).toEqual([
+      "Narrative",
+      "Success Criteria",
+      "Derived Test Matrix",
+      "Tasks",
+    ]);
+
+    expect(formInputLabels(bug)).toEqual([
+      "Failing test or CI run",
+      "What happened",
+      "What should happen",
+      "Steps to reproduce",
+      "How often",
+      "Affected area",
+      "Where and when",
+      "Evidence",
+      "References",
+    ]);
+    expect(formRequiredLabels(bug)).toEqual([
+      "Failing test or CI run",
+      "What happened",
+      "What should happen",
+      "Steps to reproduce",
+    ]);
+    expect(formFieldDescription(bug, "Failing test or CI run")).toContain("none yet");
+
+    const taskIntro = formIntroMarkdown(task);
+    const buildIdx = taskIntro.indexOf("/bkit-build");
+    const planIdx = taskIntro.indexOf("/bkit-plan");
+    expect(buildIdx).toBeGreaterThan(-1);
+    expect(planIdx).toBeGreaterThan(buildIdx);
+    expect(taskIntro).toContain("> 10");
+
+    const tasksDesc = formFieldDescription(task, "Tasks");
+    expect(tasksDesc).toContain("`bkit.workflows.tasks.maxPerGroup`");
+    expect(tasksDesc).toContain("(default 5)");
+    expect(tasksDesc).toContain("`bkit.workflows.tasks.maxTestsPerGroup`");
+    expect(tasksDesc).toContain("(default 25)");
+    expect(tasksDesc).toContain("`bkit.workflows.tasks.maxTestsPerTask`");
+    expect(tasksDesc).toContain("(default 10)");
+    expect(tasksDesc).toContain("`bkit.workflows.tasks.maxTestFilesPerTask`");
+    expect(tasksDesc).toContain("(default 3)");
+    expect(tasksDesc).toMatch(/0-test/);
+    const tasksPlaceholder = formFieldPlaceholder(task, "Tasks");
+    const placeholderPlan = parsePlanBlocks(tasksPlaceholder);
+    expect(placeholderPlan.errors).toEqual([]);
+    expect(tasksPlaceholder).toContain("**TEST EXCEPTION:**");
+
+    const refsPlaceholder = formFieldPlaceholder(task, "References");
+    expect(refsPlaceholder).toContain("**Parent design:**");
+    expect(refsPlaceholder).toContain("**Audit reports:**");
+    expect(refsPlaceholder).toContain("###### bkit:blocked-by start");
+    expect(refsPlaceholder).toContain("###### bkit:blocked-by end");
+
+    const templatesDoc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
+    const formsSection = templatesDoc.slice(templatesDoc.indexOf("## Issue forms"));
+    expect(formsSection).toContain("`bkit-feature.yml`");
+    expect(formsSection).toContain("`bkit-task.yml`");
+    expect(formsSection).toContain("`bkit-bug.yml`");
+    expect(formsSection).toContain("/bkit-build");
+    expect(formsSection).toMatch(/1-3/);
+    expect(formsSection).toContain("bkit.workflows.tasks");
+  });
+
+  it("a settled Feature can use change evidence and enter planning", () => {
+    const feature = readShippedIssueForm("bkit-feature.yml");
+    const featureIntro = formIntroMarkdown(feature);
+    expect(feature.type).toBe("Feature");
+    expect(feature.labels).toEqual(["feature"]);
+    expect(formTopDescription(feature)).not.toContain("Starts with a design.");
+    expect(featureIntro).toContain("/bkit-design");
+    expect(featureIntro).toContain("/bkit-build");
+    expect(featureIntro).toContain("/bkit-plan");
+    expect(featureIntro).toContain("<= 10");
+    expect(featureIntro).toMatch(/1-3/);
+
+    const trackersDoc = fs.readFileSync(path.join(getBkitDocsRoot(), "trackers.md"), "utf-8");
+    expect(trackersDoc).toContain("bkit-feature.yml");
+    expect(trackersDoc).toContain("bkit-task.yml");
+    expect(trackersDoc).toMatch(/Feature[\s\S]{0,240}(?:change|settled|plan-ready)/i);
+  });
+});
diff --git a/.bkit/core/engine/checks/before/index.test.ts b/.bkit/core/engine/checks/before/index.test.ts
index 1177dc329..46944ddae 100644
--- a/.bkit/core/engine/checks/before/index.test.ts
+++ b/.bkit/core/engine/checks/before/index.test.ts
@@ -126,6 +126,25 @@ describe("runPreflight", () => {
     expect(advisories.filter((f) => f.id === "bkit-tasks-form-stale")).toHaveLength(1);
   });
 
+  it("reports the renamed Task form cap advisory through normal preflight", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 6 } } } }),
+      "utf-8",
+    );
+    fs.mkdirSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-task.yml"),
+      "description: up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5)\n",
+      "utf-8",
+    );
+    const { advisories } = runPreflight(makeModules("core"), tmpDir);
+    const stale = advisories.filter((f) => f.id === "bkit-tasks-form-stale");
+    expect(stale).toHaveLength(1);
+    expect(stale[0]!.detect).toContain(".github/ISSUE_TEMPLATE/bkit-task.yml");
+    expect(stale[0]!.detect).toContain("`bkit.workflows.tasks.maxPerGroup` (default 5) is 6");
+  });
+
   it("collects build publish advisories into advisories", () => {
     fs.writeFileSync(
       path.join(tmpDir, "package.json"),
diff --git a/.bkit/core/engine/checks/before/repo.test.ts b/.bkit/core/engine/checks/before/repo.test.ts
index 94d65a51f..de212b530 100644
--- a/.bkit/core/engine/checks/before/repo.test.ts
+++ b/.bkit/core/engine/checks/before/repo.test.ts
@@ -306,6 +306,73 @@ describe("detectTaskCapFormStale", () => {
       '`bkit.workflows.tasks.maxTestsPerTask` "(default 10)" → "(default 8)"',
     );
   });
+
+  it("checks renamed Task form caps and reports its actual path", () => {
+    const taskForm = ".github/ISSUE_TEMPLATE/bkit-task.yml";
+    const writeTaskForm = (perGroup: number, perTask: number) => {
+      fs.mkdirSync(path.join(tmpDir, ".github/ISSUE_TEMPLATE"), { recursive: true });
+      fs.writeFileSync(
+        path.join(tmpDir, taskForm),
+        `description: groups of up to \`bkit.workflows.tasks.maxPerGroup\` tasks (default ${perGroup}) and \`bkit.workflows.tasks.maxTestsPerGroup\` **TEST FIRST** tests (default 25), 1 to \`bkit.workflows.tasks.maxTestsPerTask\` per task (default ${perTask}) across up to \`bkit.workflows.tasks.maxTestFilesPerTask\` test files (default 3).\n`,
+        "utf-8",
+      );
+    };
+
+    pkg({ maxPerGroup: 6, maxTestsPerTask: 12 });
+    writeTaskForm(6, 12);
+    expect(detectTaskCapFormStale(tmpDir)).toBeNull();
+
+    writeTaskForm(5, 10);
+    const finding = detectTaskCapFormStale(tmpDir);
+    expect(finding).toMatchObject({ id: "bkit-tasks-form-stale", severity: "advisory" });
+    expect(finding!.detect).toContain(taskForm);
+    expect(finding!.detect).not.toContain(FORM);
+    expect(finding!.detect).toContain("`bkit.workflows.tasks.maxPerGroup` (default 5) is 6");
+    expect(finding!.detect).toContain("`bkit.workflows.tasks.maxTestsPerTask` (default 10) is 12");
+    expect(finding!.action).toContain(taskForm);
+    expect(finding!.action).toContain(
+      '`bkit.workflows.tasks.maxPerGroup` "(default 5)" → "(default 6)"',
+    );
+    expect(finding!.action).toContain(
+      '`bkit.workflows.tasks.maxTestsPerTask` "(default 10)" → "(default 12)"',
+    );
+  });
+
+  it("checks both Task and legacy change form caps during transition", () => {
+    const taskForm = ".github/ISSUE_TEMPLATE/bkit-task.yml";
+    const writeFormAt = (rel: string, perGroup: number, perTask: number) => {
+      fs.mkdirSync(path.join(tmpDir, ".github/ISSUE_TEMPLATE"), { recursive: true });
+      fs.writeFileSync(
+        path.join(tmpDir, rel),
+        `description: groups of up to \`bkit.workflows.tasks.maxPerGroup\` tasks (default ${perGroup}) and 1 to \`bkit.workflows.tasks.maxTestsPerTask\` per task (default ${perTask}).\n`,
+        "utf-8",
+      );
+    };
+
+    pkg({ maxPerGroup: 7, maxTestsPerTask: 12 });
+    writeFormAt(FORM, 7, 12);
+    writeFormAt(taskForm, 5, 12);
+    const taskOnlyStale = detectTaskCapFormStale(tmpDir);
+    expect(taskOnlyStale).toMatchObject({ id: "bkit-tasks-form-stale", severity: "advisory" });
+    expect(taskOnlyStale!.detect).toContain(taskForm);
+    expect(taskOnlyStale!.detect).not.toContain(FORM);
+    expect(taskOnlyStale!.detect).toContain("`bkit.workflows.tasks.maxPerGroup` (default 5) is 7");
+
+    writeFormAt(taskForm, 4, 12);
+    writeFormAt(FORM, 3, 9);
+    const bothStale = detectTaskCapFormStale(tmpDir);
+    expect(bothStale).toMatchObject({ id: "bkit-tasks-form-stale", severity: "advisory" });
+    expect(bothStale!.detect).toContain(taskForm);
+    expect(bothStale!.detect).toContain(FORM);
+    expect(bothStale!.detect).toContain("`bkit.workflows.tasks.maxPerGroup` (default 4) is 7");
+    expect(bothStale!.detect).toContain("`bkit.workflows.tasks.maxPerGroup` (default 3) is 7");
+    expect(bothStale!.detect).toContain("`bkit.workflows.tasks.maxTestsPerTask` (default 9) is 12");
+    expect(bothStale!.action).toContain(taskForm);
+    expect(bothStale!.action).toContain(FORM);
+    expect(bothStale!.action).toContain('"(default 4)" → "(default 7)"');
+    expect(bothStale!.action).toContain('"(default 3)" → "(default 7)"');
+    expect(bothStale!.action).toContain('"(default 9)" → "(default 12)"');
+  });
 });
 
 describe("taskCapDefaultsNamed", () => {
diff --git a/.bkit/core/engine/checks/before/repo.ts b/.bkit/core/engine/checks/before/repo.ts
index 905ba6fb3..e97952df5 100644
--- a/.bkit/core/engine/checks/before/repo.ts
+++ b/.bkit/core/engine/checks/before/repo.ts
@@ -1,5 +1,5 @@
 // checks/before/repo.ts — repo preconditions: package.json present and parseable, a git repo,
-// valid plan caps, a change issue form showing them, plans in task-block form, bkit on PATH.
+// valid plan caps, a Task or legacy change issue form showing them, plans in task-block form, bkit on PATH.
 
 import * as fs from "node:fs";
 import * as path from "node:path";
@@ -138,34 +138,53 @@ export function taskCapDefaultsNamed(text: string): { key: string; value: number
   });
 }
 
-const CHANGE_FORM = ".github/ISSUE_TEMPLATE/bkit-change.yml";
+const TASK_CAP_FORMS = [
+  ".github/ISSUE_TEMPLATE/bkit-task.yml",
+  ".github/ISSUE_TEMPLATE/bkit-change.yml",
+] as const;
 
 /**
- * Advisory: the change issue form names a plan cap with a `(default N)` that differs from the
- * value `readBkitConfig` gives for that key.
+ * Advisory: an adopted Task or legacy change issue form names a plan cap with a `(default N)`
+ * that differs from the value `readBkitConfig` gives for that key.
  */
 export function detectTaskCapFormStale(cwd: string): PreflightFinding | null {
-  const file = path.join(cwd, CHANGE_FORM);
-  if (!fs.existsSync(file)) return null;
   const caps = readBkitConfig(cwd).tasks;
   const isCap = (k: string): k is keyof TaskCaps => Object.hasOwn(caps, k);
-  const stale = new Map<keyof TaskCaps, number>();
-  for (const { key, value } of taskCapDefaultsNamed(fs.readFileSync(file, "utf-8"))) {
-    if (isCap(key) && caps[key] !== value) stale.set(key, value);
+  const staleByForm: Array<{ form: string; rows: Array<[keyof TaskCaps, number]> }> = [];
+  for (const form of TASK_CAP_FORMS) {
+    const file = path.join(cwd, form);
+    if (!fs.existsSync(file)) continue;
+    const stale = new Map<keyof TaskCaps, number>();
+    for (const { key, value } of taskCapDefaultsNamed(fs.readFileSync(file, "utf-8"))) {
+      if (isCap(key) && caps[key] !== value) stale.set(key, value);
+    }
+    if (stale.size > 0) staleByForm.push({ form, rows: [...stale] });
   }
-  if (stale.size === 0) return null;
-  const rows = [...stale];
+  if (staleByForm.length === 0) return null;
+  const detect = staleByForm
+    .map(
+      ({ form, rows }) =>
+        `${form} shows plan caps that differ from package.json: ${rows
+          .map(([k, v]) => `\`bkit.workflows.tasks.${k}\` (default ${v}) is ${caps[k]}`)
+          .join(", ")}.`,
+    )
+    .join(" ");
+  const edits = staleByForm
+    .map(
+      ({ form, rows }) =>
+        `In ${form}, change the number in each "(default N)" after the key: ${rows
+          .map(
+            ([k, v]) => `\`bkit.workflows.tasks.${k}\` "(default ${v})" → "(default ${caps[k]})"`,
+          )
+          .join(", ")}.`,
+    )
+    .join(" ");
+  const plural = staleByForm.length > 1 ? "the forms show" : "the form shows";
   return {
     id: "bkit-tasks-form-stale",
     severity: "advisory",
-    detect: `${CHANGE_FORM} shows plan caps that differ from package.json: ${rows
-      .map(([k, v]) => `\`bkit.workflows.tasks.${k}\` (default ${v}) is ${caps[k]}`)
-      .join(", ")}.`,
-    action: `In ${CHANGE_FORM}, change the number in each "(default N)" after the key: ${rows
-      .map(([k, v]) => `\`bkit.workflows.tasks.${k}\` "(default ${v})" → "(default ${caps[k]})"`)
-      .join(
-        ", ",
-      )}. Or set the key in package.json \`bkit.workflows.tasks\` to the number the form shows.`,
+    detect,
+    action: `${edits} Or set the key in package.json \`bkit.workflows.tasks\` to the number ${plural}.`,
   };
 }
 
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 56748c20e..9199e3f11 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -3227,3 +3227,139 @@ describe("#1117 — upgrade retires stale Antigravity hook drivers and PreToolUs
     expect(check.stdout).toContain("0 write(s) would occur");
   });
 });
+
+describe("#1079 — tracker adoption offer across connected and disconnected install/upgrade", () => {
+  const bkitInstallPath = path.resolve(
+    path.dirname(new URL(import.meta.url).pathname),
+    "../../cli.ts",
+  );
+  const ADOPTION_SENTENCE =
+    'Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project\'s "How to organise work in the tracker" issue and follow it.';
+
+  function normalizeQuotes(text: string): string {
+    return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
+  }
+
+  function makeGhSpy(): { env: NodeJS.ProcessEnv; calls: () => string[] } {
+    const binDir = path.join(tmpDir, ".test-bin");
+    const logFile = path.join(binDir, "gh-calls.log");
+    fs.mkdirSync(binDir, { recursive: true });
+    fs.writeFileSync(
+      path.join(binDir, "gh"),
+      `#!/bin/sh\nprintf '%s\\n' "$*" >> ${JSON.stringify(logFile)}\nexit 0\n`,
+      { mode: 0o755 },
+    );
+    return {
+      env: {
+        ...process.env,
+        NODE_NO_WARNINGS: "1",
+        PATH: `${binDir}:${process.env.PATH ?? ""}`,
+      },
+      calls: () => {
+        if (!fs.existsSync(logFile)) return [];
+        const raw = fs.readFileSync(logFile, "utf-8").split("\n");
+        const out: string[] = [];
+        for (const c of raw) {
+          if (c && c !== "api repos/{owner}/{repo}/branches/main/protection") out.push(c);
+        }
+        return out;
+      },
+    };
+  }
+
+  function runCliWithEnv(args: string[], env: NodeJS.ProcessEnv) {
+    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env,
+      timeout: 90_000,
+    });
+  }
+
+  it("connected install and upgrade offer the exact tracker adoption sentence", () => {
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+    const localForm = "# consumer-customised change form\nname: Custom change\n";
+    fs.mkdirSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-change.yml"),
+      localForm,
+      "utf-8",
+    );
+    const spy = makeGhSpy();
+
+    const install = runCliWithEnv(["install", "--claude", "--tracker=github"], spy.env);
+    expect(install.status, combinedOutput(install)).toBe(0);
+    expect(normalizeQuotes(combinedOutput(install))).toContain(ADOPTION_SENTENCE);
+
+    const rulesPath = path.join(tmpDir, ".agents", "rules.md");
+    const rulesAfterInstall = fs.readFileSync(rulesPath, "utf-8");
+    const customTail =
+      "\n\n## Project Rules\n\n### Universal Rules\n\n#### Workflows & Process\n\nKeep our custom local workflow note.\n";
+    const endMarker = "<!-- bkit:end -->";
+    const endIdx = rulesAfterInstall.lastIndexOf(endMarker);
+    fs.writeFileSync(
+      rulesPath,
+      rulesAfterInstall.slice(0, endIdx + endMarker.length) + customTail,
+      "utf-8",
+    );
+
+    const upgrade = runCliWithEnv(["upgrade", "--auto-apply"], spy.env);
+    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+    expect(normalizeQuotes(combinedOutput(upgrade))).toContain(ADOPTION_SENTENCE);
+
+    const rulesAfterUpgrade = fs.readFileSync(rulesPath, "utf-8");
+    expect(
+      rulesAfterUpgrade.slice(rulesAfterUpgrade.lastIndexOf(endMarker) + endMarker.length),
+    ).toBe(customTail);
+    expect(
+      fs.readFileSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-change.yml"), "utf-8"),
+    ).toBe(localForm);
+    expect(fs.existsSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml"))).toBe(
+      false,
+    );
+    expect(fs.existsSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-task.yml"))).toBe(
+      false,
+    );
+    expect(spy.calls()).toEqual([]);
+  });
+
+  it("disconnected install and upgrade expose the self-contained guide without tracker setup calls", () => {
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+    const spy = makeGhSpy();
+
+    const install = runCliWithEnv(["install", "--claude"], spy.env);
+    expect(install.status, combinedOutput(install)).toBe(0);
+    expect(normalizeQuotes(combinedOutput(install))).not.toContain(ADOPTION_SENTENCE);
+
+    const trackersAfterInstall = fs.readFileSync(
+      path.join(tmpDir, ".bkit", "trackers.md"),
+      "utf-8",
+    );
+    expect(trackersAfterInstall).toContain("Set up the tracker");
+    expect(trackersAfterInstall).toContain("How to organise work in the tracker");
+    expect(trackersAfterInstall).toContain("Before changing the tracker");
+    expect(trackersAfterInstall).toContain("## Issue hierarchy at a glance");
+
+    const upgrade = runCliWithEnv(["upgrade", "--auto-apply"], spy.env);
+    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+    expect(normalizeQuotes(combinedOutput(upgrade))).not.toContain(ADOPTION_SENTENCE);
+
+    const trackersAfterUpgrade = fs.readFileSync(
+      path.join(tmpDir, ".bkit", "trackers.md"),
+      "utf-8",
+    );
+    expect(trackersAfterUpgrade).toContain("Set up the tracker");
+    expect(trackersAfterUpgrade).toContain("How to organise work in the tracker");
+    expect(spy.calls()).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index a73e9d5e8..a2d0bb5f8 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -73,6 +73,8 @@ import {
   resolveClaudeDerivedAllows,
 } from "../../install/cloud-env.js";
 import {
+  detectEmbeddedGuideTemplateChanged,
+  formatTrackerAdoptionOffer,
   syncTemplateCopies,
   formatTemplateChanges,
   warnMissingLintStagedConfig,
@@ -816,14 +818,18 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
     tokens,
   });
 
-  // Refresh the consumer's `.bkit/templates/` copies and name what changed. The
-  // list is computed before overwriting, so it is exactly the package's template
-  // diff. The copies carry no hash, so nothing here feeds `.bkit/version`.
+  // Refresh the consumer's `.bkit/templates/` copies and name what changed, plus any
+  // change to the embedded tracker guide template in `.bkit/trackers.md` before
+  // `renderManagedOutputs` replaces that managed doc below. The copies carry no hash,
+  // so nothing here feeds `.bkit/version`.
+  const embeddedGuideChanged = detectEmbeddedGuideTemplateChanged(process.cwd());
   const templateChanges = syncTemplateCopies(process.cwd(), {
     dryRun: upgradeFlags.dryRun,
     ws: { writes: [] },
   });
-  const templateReport = formatTemplateChanges(templateChanges, process.cwd());
+  const templateReport = formatTemplateChanges(templateChanges, process.cwd(), {
+    embeddedGuideChanged,
+  });
   if (templateReport) console.log(`${LOG_PREFIX} ${templateReport}`);
 
   // Payload view links — the same sync install runs (`.bkit/core` + `.bkit/shared`
@@ -1075,6 +1081,9 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
   console.log(
     `${LOG_PREFIX} Done. updated: ${result.updated.length}, skipped: ${result.skipped.length}, conflicts: ${result.conflicts.length}, re-rendered: ${rendered.length}`,
   );
+  if (!upgradeFlags.dryRun && upgradeTracker !== "none") {
+    console.log(formatTrackerAdoptionOffer(LOG_PREFIX));
+  }
 
   // `.bkit/advisories.md` describes the upgraded repo, not the last install or check.
   // A real upgrade prints the missing-lint-staged line through the advisories; a dry run prints it here.
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index dc0c41425..819c47666 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -2758,7 +2758,7 @@ describe("shipped task examples", () => {
   const changeFormTasks = () => {
     const form = parseYaml(
       fs.readFileSync(
-        path.resolve(CORE, "../templates/.github/ISSUE_TEMPLATE/bkit-change.yml"),
+        path.resolve(CORE, "../templates/.github/ISSUE_TEMPLATE/bkit-task.yml"),
         "utf-8",
       ),
     ) as { body: Array<{ id?: string; attributes: Record<string, string> }> };
@@ -2811,8 +2811,8 @@ describe("shipped task examples", () => {
 
   it.each([
     [
-      "the shipped change form",
-      path.resolve(CORE, "../templates/.github/ISSUE_TEMPLATE/bkit-change.yml"),
+      "the shipped task form",
+      path.resolve(CORE, "../templates/.github/ISSUE_TEMPLATE/bkit-task.yml"),
     ],
     ["this repo's change form", path.join(ROOT, ".github/ISSUE_TEMPLATE/bkit-change.yml")],
   ])("%s shows every plan cap with its settings default", (_name, file) => {
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 90468167a..d3157f578 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -20,6 +20,7 @@ import {
 } from "../managed-block.js";
 import type { TokenMap } from "../placeholders.js";
 import {
+  formatTrackerAdoptionOffer,
   listFilesRecursive,
   warnMissingLintStagedConfig,
   syncTemplateCopies,
@@ -2029,6 +2030,9 @@ export function runCoreModule(ctx: ModuleContext): void {
   // consumer's `.bkit/` so they are readable in-repo. Force-overwrite (Tier 1).
   console.log(`${logPrefix} ${tag}Running bkit docs pass`);
   runBkitDocs(dryRun, ctx.tokens, ws, logPrefix);
+  if (!dryRun && ctx.issueTracker !== "none") {
+    console.log(formatTrackerAdoptionOffer(logPrefix));
+  }
 
   // 3b2. Template copies — the whole templates root into the consumer's
   // `.bkit/templates/` (never applied to the repo; no-op in dogfood).
diff --git a/.bkit/core/engine/install/template-copies.test.ts b/.bkit/core/engine/install/template-copies.test.ts
index 5d020014b..621fc4c59 100644
--- a/.bkit/core/engine/install/template-copies.test.ts
+++ b/.bkit/core/engine/install/template-copies.test.ts
@@ -8,9 +8,20 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
-import { getPkgRoot, getTemplatesRoot, ENGINE_SUBPATH } from "../shared/package-roots";
-import { guardCoreRoot } from "./modules/core";
-import { remapTemplateDest } from "./template-copies";
+import {
+  getBkitDocsRoot,
+  getPkgRoot,
+  getTemplatesRoot,
+  ENGINE_SUBPATH,
+} from "../shared/package-roots";
+import { bkitDocTokens, guardCoreRoot } from "./modules/core";
+import { applyTokens } from "./placeholders";
+import {
+  formatTemplateChanges,
+  listFilesRecursive,
+  remapTemplateDest,
+  syncTemplateCopies,
+} from "./template-copies";
 
 // ---------------------------------------------------------------------------
 // Helpers
@@ -200,3 +211,100 @@ describe("remapTemplateDest", () => {
     expect(remapTemplateDest(path.join("docs", "setup.md"))).toBe(path.join("docs", "setup.md"));
   });
 });
+
+function seedMatchingTemplateCopies(consumerDir: string): void {
+  const srcRoot = getTemplatesRoot();
+  const dstRoot = path.join(consumerDir, ".bkit", "templates");
+  for (const srcPath of listFilesRecursive(srcRoot)) {
+    const rel = path.relative(srcRoot, srcPath);
+    const dstPath = path.join(dstRoot, rel);
+    fs.mkdirSync(path.dirname(dstPath), { recursive: true });
+    fs.copyFileSync(srcPath, dstPath);
+  }
+}
+
+describe("formatTemplateChanges — guide and renamed issue forms (#1079)", () => {
+  it("guide template updates name the changed embedded source", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }),
+      "utf-8",
+    );
+    seedMatchingTemplateCopies(tmpDir);
+
+    const pkgTrackers = fs.readFileSync(path.join(getBkitDocsRoot(), "trackers.md"), "utf-8");
+    const renderedCurrent = applyTokens(
+      pkgTrackers,
+      bkitDocTokens({ DEFAULT_BRANCH: "main", PROJECT_NAME: "consumer", REPO_SLUG: "" }),
+    );
+    fs.mkdirSync(path.join(tmpDir, ".bkit"), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, ".bkit", "trackers.md"), renderedCurrent, "utf-8");
+
+    const unchanged = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
+    expect(formatTemplateChanges(unchanged, tmpDir)).toBe("");
+
+    const staleTrackers =
+      "# Trackers\n\n<!-- bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh -->\n\n" +
+      "## Set up the tracker\n\n### How to organise work in the tracker\n\n" +
+      "~~~~markdown\n> [!CAUTION]\n> **Purpose:** Older embedded guide template.\n~~~~\n";
+    fs.writeFileSync(path.join(tmpDir, ".bkit", "trackers.md"), staleTrackers, "utf-8");
+
+    const localRules =
+      "<!-- bkit:start -->\n<!-- bkit:end -->\n\n## Project Rules\n\n" +
+      "Apply [#12 — How to organise work in the tracker](https://github.com/acme/app/issues/12).\n";
+    fs.mkdirSync(path.join(tmpDir, ".agents"), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, ".agents", "rules.md"), localRules, "utf-8");
+
+    const changes = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
+    const report = formatTemplateChanges(changes, tmpDir);
+
+    expect(report).toContain("Templates updated");
+    expect(report).toContain(".bkit/trackers.md");
+    expect(report).toMatch(/How to organise work in the tracker|tracker guide|guide/i);
+    expect(fs.readFileSync(path.join(tmpDir, ".agents", "rules.md"), "utf-8")).toBe(localRules);
+  });
+
+  it("renamed forms report added and removed starters without applying copies", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }),
+      "utf-8",
+    );
+    seedMatchingTemplateCopies(tmpDir);
+
+    const copiesFormsDir = path.join(tmpDir, ".bkit", "templates", ".github", "ISSUE_TEMPLATE");
+    fs.mkdirSync(copiesFormsDir, { recursive: true });
+    fs.rmSync(path.join(copiesFormsDir, "bkit-feature.yml"), { force: true });
+    fs.rmSync(path.join(copiesFormsDir, "bkit-task.yml"), { force: true });
+    fs.writeFileSync(path.join(copiesFormsDir, "bkit-idea.yml"), "name: Old idea\n", "utf-8");
+    fs.writeFileSync(path.join(copiesFormsDir, "bkit-change.yml"), "name: Old change\n", "utf-8");
+
+    const adoptedFormsDir = path.join(tmpDir, ".github", "ISSUE_TEMPLATE");
+    fs.mkdirSync(adoptedFormsDir, { recursive: true });
+    const localIdea = "# consumer-customised idea form\nname: Our idea\n";
+    const localChange = "# consumer-customised change form\nname: Our change\n";
+    fs.writeFileSync(path.join(adoptedFormsDir, "bkit-idea.yml"), localIdea, "utf-8");
+    fs.writeFileSync(path.join(adoptedFormsDir, "bkit-change.yml"), localChange, "utf-8");
+
+    const changes = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
+    const report = formatTemplateChanges(changes, tmpDir);
+
+    expect(changes.added).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-feature.yml"));
+    expect(changes.added).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-task.yml"));
+    expect(changes.removed).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-idea.yml"));
+    expect(changes.removed).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-change.yml"));
+
+    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml");
+    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml");
+    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml");
+    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml");
+    expect(report).toMatch(/(^|[^/])\.github\/ISSUE_TEMPLATE\/bkit-(?:idea|change)\.yml/);
+
+    expect(fs.readFileSync(path.join(adoptedFormsDir, "bkit-idea.yml"), "utf-8")).toBe(localIdea);
+    expect(fs.readFileSync(path.join(adoptedFormsDir, "bkit-change.yml"), "utf-8")).toBe(
+      localChange,
+    );
+    expect(fs.existsSync(path.join(adoptedFormsDir, "bkit-feature.yml"))).toBe(false);
+    expect(fs.existsSync(path.join(adoptedFormsDir, "bkit-task.yml"))).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/install/template-copies.ts b/.bkit/core/engine/install/template-copies.ts
index e2719b5a1..4b08115ab 100644
--- a/.bkit/core/engine/install/template-copies.ts
+++ b/.bkit/core/engine/install/template-copies.ts
@@ -6,6 +6,7 @@ import * as path from "node:path";
 import {
   NPM_STRIP_REMAP,
   isBkitOwnRepo,
+  getBkitDocsRoot,
   getTemplatesRoot,
   TEMPLATE_COPIES_DIR,
 } from "../shared/package-roots.js";
@@ -108,6 +109,15 @@ function pruneEmptyDirs(root: string): void {
 export const TEMPLATES_POINTER =
   "Templates (adopt, do not skip): read .bkit/templates.md; bkit never applies templates, so adopt each copy in .bkit/templates/ unless adoption would break existing functionality — state which you did not adopt and why. (If your own gates scan the repo, ignore .bkit/templates/.)";
 
+/** Exact opt-in prompt offered when installing or upgrading with a connected tracker. */
+export const TRACKER_ADOPTION_PROMPT =
+  'Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project\'s "How to organise work in the tracker" issue and follow it.';
+
+/** Console offer line pointing connected installations and upgrades to the opt-in tracker guide. */
+export function formatTrackerAdoptionOffer(logPrefix: string): string {
+  return `${logPrefix} Optional tracker guide (.bkit/trackers.md § Set up the tracker): ${TRACKER_ADOPTION_PROMPT}`;
+}
+
 /**
  * Changed templates whose ADOPTED copy also backs a gate: the consequence of leaving it
  * stale, keyed by template rel path. The upgrade line names it so the consequence reaches
@@ -119,6 +129,61 @@ export const TEMPLATE_CHANGE_CONSEQUENCES: Readonly<Record<string, string>> = {
     "your adopted copy's guardrails exemptions are now stale; your slop gate may go red",
 };
 
+/** Superseded template starters mapped to their renamed replacements (`/`-separated). */
+const RENAMED_TEMPLATE_STARTERS: Readonly<Record<string, string>> = {
+  ".github/ISSUE_TEMPLATE/bkit-idea.yml": ".github/ISSUE_TEMPLATE/bkit-feature.yml",
+  ".github/ISSUE_TEMPLATE/bkit-change.yml": ".github/ISSUE_TEMPLATE/bkit-task.yml",
+};
+
+const TRACKERS_RELPATH = path.join(".bkit", "trackers.md");
+const TRACKER_GUIDE_HEADING = "### How to organise work in the tracker";
+
+/** Extract the first outer fenced block inside `text` (` ``` ` or `~~~` of length >= 3). */
+function extractFirstOuterFencedBody(text: string): string {
+  let openMark: string | null = null;
+  const buf: string[] = [];
+  for (const line of text.split("\n")) {
+    const m = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
+    if (openMark === null) {
+      if (m !== null) openMark = m[1]!;
+      continue;
+    }
+    if (
+      m !== null &&
+      m[1]![0] === openMark[0] &&
+      m[1]!.length >= openMark.length &&
+      m[2]!.trim() === ""
+    ) {
+      return buf.join("\n");
+    }
+    buf.push(line);
+  }
+  return "";
+}
+
+/** Extract the embedded `How to organise work in the tracker` issue template from `trackers.md`. */
+function extractEmbeddedTrackerGuide(trackersDoc: string): string {
+  const idx = trackersDoc.indexOf(TRACKER_GUIDE_HEADING);
+  if (idx === -1) return "";
+  return extractFirstOuterFencedBody(trackersDoc.slice(idx + TRACKER_GUIDE_HEADING.length));
+}
+
+/**
+ * True when `.bkit/trackers.md` already exists in `cwd` and its embedded `How to organise work in
+ * the tracker` template differs from the package's current `trackers.md`.
+ */
+export function detectEmbeddedGuideTemplateChanged(cwd: string): boolean {
+  if (isBkitOwnRepo(cwd)) return false;
+  if (inspectRepoFile(cwd, TRACKERS_RELPATH) !== "regular") return false;
+  const pkgPath = path.join(getBkitDocsRoot(), "trackers.md");
+  if (!fs.existsSync(pkgPath)) return false;
+  const installedGuide = extractEmbeddedTrackerGuide(
+    fs.readFileSync(path.join(cwd, TRACKERS_RELPATH), "utf-8"),
+  );
+  const shippedGuide = extractEmbeddedTrackerGuide(fs.readFileSync(pkgPath, "utf-8"));
+  return shippedGuide.length > 0 && installedGuide !== shippedGuide;
+}
+
 /** Where the project keeps its copy of a changed `docs/{topic}.md` starter, or null. */
 function adoptedDocCopy(rel: string, cwd: string): string | null {
   const match = /^docs\/([^/]+)\.md$/.exec(rel);
@@ -145,15 +210,43 @@ function formatChangedLine(rel: string, cwd: string): string {
   return parts.length === 0 ? line : `${line} \u2014 ${parts.join("; ")}`;
 }
 
+/**
+ * `  removed: <dest>`, plus the renamed starter and owner-controlled copy note when a starter
+ * moved to a new filename.
+ */
+function formatRemovedLine(rel: string, cwd: string): string {
+  const line = `  removed: ${path.join(TEMPLATE_COPIES_DIR, rel)}`;
+  const posixRel = rel.split(path.sep).join("/");
+  const successor = RENAMED_TEMPLATE_STARTERS[posixRel];
+  if (successor === undefined) return line;
+  const successorCopy = path.join(TEMPLATE_COPIES_DIR, ...successor.split("/"));
+  const localNote =
+    inspectRepoFile(cwd, rel) === "regular"
+      ? `your copy at ${posixRel} stays untouched until you choose to migrate it to ${successor}`
+      : `any local ${posixRel} copy stays untouched until you choose to migrate it to ${successor}`;
+  return `${line} \u2014 superseded by ${successorCopy}; ${localNote}`;
+}
+
 /**
  * The upgrade report for a template sync: one line per changed, added or removed
- * template, then where to read about adopting them. Empty when nothing changed.
+ * template (including embedded guide-template updates in `.bkit/trackers.md`), then
+ * where to read about adopting them. Empty when nothing changed.
  */
-export function formatTemplateChanges(changes: TemplateCopyChanges, cwd: string): string {
+export function formatTemplateChanges(
+  changes: TemplateCopyChanges,
+  cwd: string,
+  opts?: { embeddedGuideChanged?: boolean },
+): string {
+  const guideChanged = opts?.embeddedGuideChanged ?? detectEmbeddedGuideTemplateChanged(cwd);
   const lines = [
+    ...(guideChanged
+      ? [
+          '  changed: .bkit/trackers.md \u2014 embedded "How to organise work in the tracker" guide template updated; ordinary reruns keep your local tracker guide issue as written until you choose to refresh it',
+        ]
+      : []),
     ...changes.changed.map((rel) => formatChangedLine(rel, cwd)),
     ...changes.added.map((p) => `  added:   ${path.join(TEMPLATE_COPIES_DIR, p)}`),
-    ...changes.removed.map((p) => `  removed: ${path.join(TEMPLATE_COPIES_DIR, p)}`),
+    ...changes.removed.map((rel) => formatRemovedLine(rel, cwd)),
   ];
   if (lines.length === 0) return "";
   return [
diff --git a/.bkit/install.md b/.bkit/install.md
index c54106a59..c8b982528 100644
--- a/.bkit/install.md
+++ b/.bkit/install.md
@@ -50,7 +50,7 @@ Upgrade `@cbartens/bkit` to the latest version in this repo and finish the resyn
    ```
    Do **not** only `pnpm add @cbartens/bkit@latest` — that refreshes the package without resyncing managed files.
 2. Read `.bkit/advisories.md` end-to-end. For every `[advisory]`/`[blocker]`: apply its **Action** unless truly N/A. If you skip, state advisory id and why. Then § Setup tips: follow each tip's **Agent steps** unless the person declines it.
-3. Read the template changes `bkit upgrade` printed (or `git diff .bkit/templates`), then `.bkit/templates.md`. bkit never applies templates, so adoption is your job: adopt each change unless it would break existing functionality. For any change not adopted, state which and why.
+3. Read the template changes `bkit upgrade` printed (or `git diff .bkit/templates`), then `.bkit/templates.md`. bkit never applies templates, so adoption is your job: adopt each change unless it would break existing functionality. When `bkit upgrade` reports an embedded guide update in `.bkit/trackers.md` or renamed `.github/ISSUE_TEMPLATE/` starters, ask the owner separately before refreshing a local `How to organise work in the tracker` issue or migrating adopted issue forms. For any change not adopted, state which and why.
 4. Reconcile every permanent skill through `.agents/skills.md` § Install / Update, including the project's own rows. Verify each skill file and installer-generated lock entry, and review its activation boundaries.
 5. Re-run `bkit check` (or `pnpm bkit check`). Fix any remaining drift or advisories you can.
 6. Print the summary only in the current chat or terminal. Include the resolved version, which advisories you applied or skipped (with reasons for skips), which templates you adopted or skipped (with reasons), and which skills you reconciled or could not reconcile (with errors). Keep the summary out of `docs/` and its index, `.agents/docs.md`.
@@ -382,7 +382,10 @@ bkit has no advisory for it, and `bkit tips` suggests it. Setup: `.bkit/template
 **How to decide:**
 
 1. Run `bkit install --claude --cursor` (or whichever modules you want). If you have not decided yet, the post-install banner lists `tracker-setup-none`, `dep-updater-absent` and `cloud-router-none`.
-2. Pick a tracker: `bkit install --tracker=github` (or `linear` / `jira`). It needs no host flag, and it re-renders every installed host. The choice is persisted to `bkit.tracker.default`, and future installs preserve it (switching is free).
+2. Pick a tracker: `bkit install --tracker=github` (or `linear` / `jira`). It needs no host flag, and it re-renders every installed host. The choice is persisted to `bkit.tracker.default`, and future installs preserve it (switching is free). When a tracker is connected, `bkit install` and `bkit upgrade` also print the optional adoption sentence from `.bkit/trackers.md` § Set up the tracker without making remote tracker calls:
+   - Adopting the `How to organise work in the tracker` guide is optional and waits for explicit approval of a read-only proposal. With `none` or when adoption is declined, no remote setup runs.
+   - Ordinary reruns ("follow our tracker guide") use the local guide issue as written. When `bkit upgrade` reports that the embedded guide template in `.bkit/trackers.md` changed, the owner decides explicitly whether to refresh the local issue.
+   - Migrating adopted `.github/ISSUE_TEMPLATE/` forms (`bkit-feature.yml`, `bkit-task.yml`, `bkit-bug.yml`) is a separate owner choice; `bkit install` and `bkit upgrade` never overwrite or rename local copies in `.github/ISSUE_TEMPLATE/`.
 3. Copy one updater example (table above). Land the Renovate config on the default branch before installing the App. The next `bkit install` / `bkit upgrade` sets `bkit.dependencies.updater` to it.
 4. Enable cloud agents: `bkit install --auto=claude|opencode|codex|cursor` (codex also needs `--codex`). The choice is persisted to `bkit.cloud.agent`, and install prints the secrets + permissions + dashboard checklist (`bkit-auto-setup`). The shipped `bkit-cloud.yml` carries a claude job (`BKIT_ANTHROPIC_API_KEY` repo secret or federation repo variables, see `.bkit/cloud.md` § Claude — workload identity federation), an OpenCode job (the provider's `BKIT_` key) and a codex job (`BKIT_OPENAI_API_KEY`); only the recorded agent's job starts.
 5. **To opt out and silence the nudge**, set the field to `"none"` in `package.json` (`bkit.tracker.default` / `bkit.dependencies.updater` / `bkit.cloud.agent`). The advisory then stays quiet. The `""` that install seeds means undecided, and keeps the nudge.
diff --git a/.bkit/templates.md b/.bkit/templates.md
index f0810ea4b..0c9b3a296 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -31,7 +31,7 @@ The adoption order of the tool templates is the `bkit tips` order; for the proje
 | Cloud-agent workflow + SessionStart hook | CI result starts a cloud agent: ship on green, debug on red; hook installs the cloud toolchain. | Every next step needs a local session. |
 | Context-fetch blocks | `/bkit-debug` reads real CI logs, runtime errors and web results. | Debug guesses from code; real errors stay hidden. |
 | Secrets sync | One local file → every secret store; proves copies match without printing values. | Hand-copied secrets drift: "works for me, broken in production". |
-| Issue forms | Three forms (idea, well-defined change, bug) asking for what design, plan / build and debug read first. | Issues arrive as a title and a line; agents guess at scope, "done" and repro steps. |
+| Issue forms | Three forms (Feature, Task, Bug) asking for what design, plan / build and debug read first. | Issues arrive as a title and a line; agents guess at scope, "done" and repro steps. |
 | graphify | Code map (`docs/capabilities.md`) agents check before building something again. | Agents rediscover structure each run; ripple effects missed. |
 | Component map | Purpose-based overview of the repository's responsibilities and main journeys. | Readers have to infer what the system does from implementation details. |
 | Dependabot / Renovate | Small grouped update PRs; pinned Actions; security fixes skip the queue. | Updates pile into one large risky upgrade. |
@@ -652,25 +652,26 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 
 ## Issue forms — `.github/ISSUE_TEMPLATE/`
 
-Issues are the first input every workflow reads. Each way work starts has one form, and each form's intro names its next command. The section names, syntax and machine-read lines are in `.bkit/trackers.md` § Issue shapes. These forms serve the GitHub tracker alone, because Linear and Jira have their own templates. Reference: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms.
+Issues are the first input every workflow reads. Three shipped starters expose **Feature**, **Task** and **Bug** chooser entries with native GitHub `type` values, matching lowercase role labels (`feature`, `task`, `bug`) and an opening link placeholder for the project's local `How to organise work in the tracker` guide before the first input. The section names, syntax and machine-read lines are in `.bkit/trackers.md` § Issue shapes. Linear and Jira teams follow the same headings, evidence prompts and machine-read lines while mapping metadata to native fields (`.bkit/trackers.md` § Set up the tracker). Reference: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms.
 
 <!-- prettier-ignore -->
-| Form | Use when | Next step | Asks for |
-| --- | --- | --- | --- |
-| `bkit-idea.yml` | How it should work is still open | `/bkit-design #N` | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions |
-| `bkit-change.yml` | What to build and "done" are known (after settling any 1-3 bounded questions upfront) | `/bkit-build #N` (default for settled single-PR work), or `/bkit-plan #N` when a planning trigger applies (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks with `DONE WHEN` + `TEST FIRST` as task group and task blocks showing every plan task field (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope |
-| `bkit-bug.yml` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` | failing test or CI run, what happened, what should, repro steps, how often, affected area, where and when, evidence |
-
-- Every form ends with References. The change form shows the lines workflows read: `**Parent design:**` and `**Audit reports:**` (plan), and the blocked-by block (build). Other references are not fetched. Write exact paths, ledger `key`s and `#N — title`.
-- A change issue is the plan's source when no design or audit report exists. Its narrative, success criteria, edge cases, test rows and tasks carry over verbatim.
+| Form | Chooser, `type` & `labels` | Use when | Next step | Asks for |
+| --- | --- | --- | --- | --- |
+| `bkit-feature.yml` | **Feature** · `type: Feature` · `["feature"]` | Framing an observable user outcome; a settled or plan-ready Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature` | `/bkit-design #N` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains; `/bkit-build #N` (default for settled single-PR work of `<= 10` tasks) after settling 1-3 bounded questions upfront; `/bkit-plan #N` when a planning trigger applies | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions |
+| `bkit-task.yml` | **Task** · `type: Task` · `["task"]` | What to build and "done" are known (after settling any 1-3 bounded questions or obvious defaults upfront) | `/bkit-build #N` (default for settled single-PR work, including the `<= 10`-task tie-breaker), or `/bkit-plan #N` when reserved planning triggers apply: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks packed into the fewest groups within `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3) without splitting off a 0-test docs or rebuild tail group when the preceding group has room (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope |
+| `bkit-bug.yml` | **Bug** · `type: Bug` · `["bug"]` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` (`[soak]` if intermittent) | failing test or CI run (`none yet` if needed), what happened, what should happen, repro steps, how often, affected area, where and when, evidence |
+
+- Every form opens with `Filing guide: [How to organise work in the tracker](<guide URL>).` before the first input. Replace `<guide URL>` (and add the issue key) once the project adopts its local tracker guide, or delete the line if the project does not adopt one.
+- Every form ends with References. `bkit-task.yml` shows the lines workflows read: `**Parent design:**` and `**Audit reports:**` (plan), and the blocked-by block (build). Other references are not fetched. Write exact paths, ledger `key`s and `#N — title`.
+- A change-shape issue (`bkit-task.yml`, or a settled `Feature` written with change headings) is the plan's source when no design or audit report exists. Its narrative, success criteria, edge cases, test rows and tasks carry over verbatim.
   - `/bkit-build` with no plan first writes `{FID}-plan.md` from them (`@bkit-build-plan-convert`). Then it builds the tasks, and checks that each `TEST FIRST` test failed before its code.
   - An existing `{FID}-plan.md` wins, and the issue text is not read.
   - Nothing ticks the boxes.
 - Debug commits to the branch it runs on, so start it on the branch the fix lands on.
-- Copy the folder and commit it on the default branch, because GitHub reads forms from there only. Blank issues stay enabled.
-- `labels:` applies `enhancement` / `bug` only when the repo has them. Missing labels are skipped, never created.
-- Never add `bkit:*` labels, because workflows own them.
-- **If** the repo has existing forms → copy only the `bkit-*` files you want. The names never collide.
+- Copy `.bkit/templates/.github/ISSUE_TEMPLATE/` to `.github/ISSUE_TEMPLATE/` and land it on the default branch, because GitHub's **Issues → New issue** chooser loads forms from the default branch only. Until the three forms reach the default branch, file a plain blank issue or API issue with the literal `###` headings and set `type` and `labels` explicitly. Blank issues stay enabled.
+- Check that the `Feature`, `Task` and `Bug` issue types and `feature`, `task` and `bug` labels exist in the organisation or repository; GitHub skips a missing label instead of creating it. Never add `bkit:*` labels in a form, because workflows own them.
+- **Migrating existing forms.** `bkit upgrade` refreshes `.bkit/templates/.github/ISSUE_TEMPLATE/` and reports added `bkit-feature.yml` / `bkit-task.yml` and removed `bkit-idea.yml` / `bkit-change.yml` without touching `.github/ISSUE_TEMPLATE/`. Each team chooses when to migrate, including unchanged copies: carry any customised fields into `bkit-feature.yml` and `bkit-task.yml`, replace `[How to organise work in the tracker](<guide URL>)` when adopted, delete superseded `.github/ISSUE_TEMPLATE/bkit-idea.yml` and `bkit-change.yml` so duplicate chooser entries do not remain, and verify after merge to the default branch that **Issues → New issue** lists **Feature**, **Task** and **Bug** once each and saves the expected native `type` and role label.
+- **If** the repo has other forms → copy only the `bkit-*` files you want. The names never collide.
 
 ## Project documents — starters and the index
 
diff --git a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
index 3c1ca0315..eaae52864 100644
--- a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
+++ b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
@@ -3,11 +3,14 @@
 # Shape and reference lines: .bkit/trackers.md § Issue shapes.
 name: Bug
 description: Something that worked, or should work, does not.
+type: Bug
 labels: ["bug"]
 body:
   - type: markdown
     attributes:
       value: |
+        Filing guide: [How to organise work in the tracker](<guide URL>).
+
         Next step:
         - **If** a test or CI run already fails → run `/bkit-debug #<issue number>` on the branch the fix should land on. Debug commits to the branch it runs on.
         - **If** nothing fails yet → run `/bkit-debug #<issue number> [repro]`. It writes a test that fails the way this report describes, then fixes the code until the test passes. **If** no test fails → it stops and says so.
diff --git a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
similarity index 64%
rename from .bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml
rename to .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
index 49e7e60bf..0d55f7a29 100644
--- a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml
+++ b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
@@ -1,14 +1,22 @@
 # Example issue form. Copy the ISSUE_TEMPLATE folder to `.github/ISSUE_TEMPLATE/` and own it.
 # bkit install does not write this file and does not overwrite a copy.
 # Shape and reference lines: .bkit/trackers.md § Issue shapes.
-name: New idea or problem
-description: Something to build where how it should work is still open. Starts with a design.
-labels: ["enhancement"]
+name: Feature
+description: One observable user outcome. Route by readiness to design, build or plan.
+type: Feature
+labels: ["feature"]
 body:
   - type: markdown
     attributes:
       value: |
-        Next step: `/bkit-design #<issue number>`. Design asks only about what this issue leaves open, so every decision you settle here is one question fewer. Keep the title short. It names the feature folder, and it is not read as input.
+        Filing guide: [How to organise work in the tracker](<guide URL>).
+
+        Choose the next command from what is still open:
+        - `/bkit-design #<issue number>` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains. Design asks only about what this issue leaves open.
+        - `/bkit-build #<issue number>` (default for settled single-PR work of `<= 10` tasks) after settling 1-3 bounded questions or obvious defaults upfront. A settled Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature`.
+        - `/bkit-plan #<issue number>` when the outcome is settled and a planning trigger applies: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review.
+
+        Keep the title short. It names the feature folder, and it is not read as input.
   - type: textarea
     id: problem
     attributes:
diff --git a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
similarity index 98%
rename from .bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml
rename to .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
index ec8855e3e..dcb6e88e9 100644
--- a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml
+++ b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
@@ -1,13 +1,16 @@
 # Example issue form. Copy the ISSUE_TEMPLATE folder to `.github/ISSUE_TEMPLATE/` and own it.
 # bkit install does not write this file and does not overwrite a copy.
 # Shape and reference lines: .bkit/trackers.md § Issue shapes.
-name: Well-defined change
+name: Task
 description: You know what to build and how to tell it is done. This issue is the plan.
-labels: ["enhancement"]
+type: Task
+labels: ["task"]
 body:
   - type: markdown
     attributes:
       value: |
+        Filing guide: [How to organise work in the tracker](<guide URL>).
+
         Write this issue as the plan. Settled single-PR work defaults to `/bkit-build` (`next:build`); a build with no plan converts this issue into one.
         - `/bkit-build #<issue number>` (default) converts this issue into a checked plan, then builds it and proves each **TEST FIRST** test fails before its code exists.
         - `/bkit-plan #<issue number>` is reserved for multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index 71a894867..b832a80f7 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -3,12 +3,12 @@
 <!-- bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh -->
 
 > [!CAUTION]
-> **Purpose:** Reference for the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`. The installer does not consume this file: there is no `trackers.md` substitution. The per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site. This file documents the marker contract, the per-tracker conventions shared across call sites, and the issue shapes workflows read (§ Issue shapes).
+> **Purpose:** Reference for the opt-in tracker filing guide (§ Set up the tracker), the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`, shared per-tracker conventions, and the issue shapes workflows read (§ Issue shapes). The installer does not substitute from this file: per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site.
 >
 > **Rules:**
 >
 > - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
-> - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds the marker contract and the operational reference for each tracker.
+> - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds the opt-in tracker guide template, the marker contract and the operational reference for each tracker.
 > - This file ships to every project that installs bkit. Describe the current setup only.
 > - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
 > - The tracker takes one of four values: `github`, `linear`, `jira` or `none` (no tracker wired, the default).
@@ -18,6 +18,302 @@
 >   - Add a `<!-- bkit:tracker <name> -->` block after the last tracker block at every call site, and extend `GROUP_RE` in `.bkit/core/engine/render/trackers.ts`.
 > - No `none` marker exists. No-tracker content goes in a `false` block.
 
+## Set up the tracker
+
+Tracker organisation is opt-in. A team can decline adoption, or run without a tracker (`none`) while keeping its responsibility map in `docs/areas.md` and skipping remote setup and writes.
+
+When a team connects GitHub, Linear or Jira (or upgrades with a tracker connected), paste this prompt to review the tracker in read-only mode first and adopt or align the local guide only after explicit approval:
+
+```text
+Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
+```
+
+- Give the local guide issue the exact title `How to organise work in the tracker` on every provider, and substitute the actual key and URL the tracker assigns (`<GUIDE_KEY>` and `<GUIDE_URL>`) in `.agents/rules.md` (`Project Rules` → `Workflows & Process`), standing triage reviews, milestone and label descriptions, and filing forms.
+- Close the local guide issue, leave its milestone empty and leave it unassigned. Reuse an existing guide's identity, local edits, links and discussion rather than opening a duplicate.
+- Once adopted, an owner can say "follow our tracker guide" for routine work or tracker alignment. An ordinary rerun reads and follows the local guide issue as written; on an aligned tracker it reports zero changes, performs zero writes and creates zero duplicates.
+- `bkit upgrade` reports when the embedded guide template below or the shipped `.bkit/templates/.github/ISSUE_TEMPLATE/` starters change. The owner decides whether to refresh the local guide and chooses separately when to migrate adopted filing forms.
+
+### How to organise work in the tracker
+
+Copy the Markdown inside the ` ````markdown ` fence as the complete, self-contained body of the `How to organise work in the tracker` issue:
+
+````markdown
+> [!CAUTION]
+> **Purpose:** File, route and close work in the connected tracker.
+>
+> **Rules:**
+>
+> - Search open and closed issues before proposing work.
+> - Create an issue once the owner authorises it.
+> - Keep current scope in the description and decisions in dated comments. Workflow input comes from the description and human comments.
+> - On every ordinary rerun ("follow our tracker guide"), apply this local issue as written and preserve its local choices. Refresh this text from `.bkit/trackers.md` or migrate adopted filing forms separately only when the owner asks.
+
+## Before changing the tracker
+
+1. First review the existing tracker in read-only mode. Read open and closed issues, their bodies, parents, milestones, blockers and audit links. Inventory existing labels, types, fields, guide and management issues. Compare them with `docs/areas.md` (or `docs/components.md` during migration), adopted `docs/templates/bkit-audit-*.md` templates, filing forms and project rules. Reuse existing records and preserve their history wherever possible.
+2. Show the owner the full proposed change list in the conversation. Start with counts by action, then identify every affected issue by key and title, every proposed new record by name and role, and every affected repository file by path. For each item, show what changes from its current state to the proposed state and why. Include guide creation or refresh (closed, unassigned and outside milestones), issue-body conversions, new or reused milestones and standing issues, parent and blocker changes, moves of open or closed findings, state changes, labels, native types, board fields, descriptions, filing forms and guide pointers wherever applicable. Identify changes that require additional permissions or affect a wider scope, such as an organisation-wide issue type. For a large migration, group identical changes and list every affected key. Use placeholders for links whose IDs are assigned on creation.
+3. Ask the owner to approve that list and wait for an explicit answer. Starting setup, selecting areas or audits, and asking to follow the guide authorise the review only. A team can decline adoption. Until the owner approves, make zero tracker or repository changes for adoption, including creating the guide, editing an issue, or posting a preview comment. **If** the owner requests revisions → show the revised list and wait again. **If** there are no proposed changes → report zero changes, perform zero writes and finish.
+4. Apply only the approved changes. Create or reuse the `How to organise work in the tracker` issue as agreed (closed, unassigned and outside milestones unless an approved local choice differs), follow its instructions, then reread the affected records and report what actually changed: the guide URL, adopted milestones and areas, counts of changed issues, open and closed findings moved, and any unresolved decisions, migration gaps or permission gaps. **If** new information changes a proposed action or adds an item → show that difference and obtain approval before applying it.
+
+### Align areas, features and audits
+
+Use steps 1-2 to prepare the proposal above and steps 3-6 to apply the approved list:
+
+1. Inventory the sections in `docs/areas.md` (or `docs/components.md` during migration), the installed `docs/templates/bkit-audit-*.md` templates, and existing tracker milestones and open and closed issues. Show the owner which records match, which are missing on either side, and which names or scopes need a decision.
+2. Ask which areas, delivery outcomes and audit templates the owner wants to adopt, and build the full proposed change list from those choices. Map existing issues to the six roles, body headings and evidence fields below, mark missing evidence for review, and create structure only where actual work or an owner-selected area or audit template justifies it. Replace duplicated filing-convention sections with a pointer to this guide. Reuse original delivery issues (including open and closed findings nested under audit runs): preserve two-way links between each finding and its audit, move the finding to its delivery Feature or Area with the provider's parent relation, apply its delivery milestone and Task or Bug role, and keep its open or closed state unless evidence warrants a change.
+3. Create or reuse the **Areas** organisational collection and one **Area** parent per agreed area. Give each parent the collection and the matching section link in `docs/areas.md`, and add the parent's tracker link to that section so both sides link two ways. **If** either side is missing → create it from the agreed responsibility and boundaries.
+4. Under each area, create or reuse **Feature** parents for agreed delivery outcomes. Place each feature and its open and closed children in the earliest delivery milestone that needs the outcome. Place standalone tasks and bugs directly under their area.
+5. Create or reuse the **Audits** organisational collection and one standing **Audit** parent per adopted audit template, including templates awaiting their first run. Link each parent to its installed `docs/templates/bkit-audit-<slug>.md` template, record scope, cadence and rerun triggers on the parent, and list every template-to-parent pair in the `Manage: Audits` management issue so agents can look it up before a run. File findings under their delivery Feature or Area and cross-link the audit and report.
+6. Apply each provider's native collection and parent fields below, and repeat alignment with zero duplicate milestones or issues whenever an area or audit template is added or renamed.
+
+## Issue hierarchy at a glance
+
+Solid arrows show delivery ownership and the dotted arrow links an audit to a finding. Box annotations show GitHub metadata.
+
+```mermaid
+---
+config:
+  block:
+    padding: 12
+---
+block-beta
+    columns 3
+    block:parents:3
+        columns 3
+        area("<strong style='font-size:18px'>Area (parent)</strong><br/>Label: area") space audit("<strong style='font-size:18px'>Audit (parent)</strong><br/>Label: audit")
+        space:3
+    end
+    block:delivery:3
+        columns 3
+        space caption["Milestone"] space
+        first("<strong style='font-size:18px'>Feature A (parent)</strong><br/>Type/Label: feature") second("<strong style='font-size:18px'>Feature B (parent)</strong><br/>Type/Label: feature") space
+        space:3
+        taskA("<strong style='font-size:18px'>Task A (child)</strong><br/>Type/Label: task") taskB("<strong style='font-size:18px'>Task B (child)</strong><br/>Type/Label: task") bug("<strong style='font-size:18px'>Bug A (child)</strong><br/>Type/Label: bug")
+    end
+
+    style parents fill:none,stroke:none
+    style delivery fill:#f0f3f7,stroke:#8491a3
+    style caption fill:none,stroke:none,color:#253247,font-size:18px,font-weight:bold
+    classDef areaBox fill:#dcecfb,stroke:#799bc1,color:#173651,font-size:13px
+    classDef auditBox fill:#eee5f7,stroke:#a48aba,color:#49335a,font-size:13px
+    classDef featureBox fill:#d7f0e9,stroke:#73a798,color:#1c4138,font-size:13px
+    classDef taskBox fill:#fff2cd,stroke:#bc9b50,color:#4b3d1d,font-size:13px
+    classDef bugBox fill:#fce3df,stroke:#c58a80,color:#572b26,font-size:13px
+    class area areaBox
+    class audit auditBox
+    class first,second featureBox
+    class taskA,taskB taskBox
+    class bug bugBox
+
+    area --> first
+    area --> second
+    first --> taskA
+    second --> taskB
+    second --> bug
+    audit -. "discovered" .-> bug
+```
+
+For tracker surfaces that do not render Mermaid, read the same ownership and discovery hierarchy as text:
+
+```text
+Area (parent, label: area)                 Audit (parent, label: audit)
+  |-- Feature A [Milestone, feature]         -. discovered .-> Bug A
+  |     `-- Task A [Milestone, task]
+  `-- Feature B [Milestone, feature]
+        |-- Task B [Milestone, task]
+        `-- Bug A [Milestone, bug]
+```
+
+Each Feature, Task and Bug has one delivery parent: Features sit under their Area, child Tasks and Bugs sit under their Feature, and standalone Tasks and Bugs sit directly under their Area. Audits never own delivery children; they cross-link the findings they discovered.
+
+## File an issue
+
+1. Choose the role and parent below. The parent owns the outcome. The assignee does the work.
+2. Give the issue a title of at most 70 characters (about two mobile lines).
+3. Assign the earliest milestone that needs the outcome. Keep a feature and its open and closed children together. Split later work when it has an independent outcome.
+4. Set the role, type, label, parent, assignee, milestone, status, priority, applicable size estimate and blockers. Preserve unrelated metadata.
+
+| Role       | Type and label                                                              | Parent and milestone                                                                                        | Assignee, status, priority, size and closure                                                                                                                                                                                                                  |
+| ---------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Area       | Standing label `area`; leave delivery type and delivery-role labels unset   | No parent; standing **Areas** collection                                                                    | Unassigned by default; open standing status; rank priority by core delivery dependency; no leaf size; stays open while the area exists. Define responsibilities, boundaries and where neighbouring areas take over.                                           |
+| Feature    | Native `Feature` paired with `feature`                                      | One Area parent and one delivery milestone                                                                  | Assign the feature owner when chosen; track workflow status; rank priority within the milestone (`Critical`, `High`, `Medium`, `Low`); no leaf size; close only when all children are closed and acceptance criteria hold.                                    |
+| Task       | Native `Task` paired with `task`                                            | Its Feature parent, or its Area parent for standalone work; same delivery milestone                         | Assign the implementer; track active and review status; rank by impact, urgency and blockers; estimate `XS`-`XL`; close when verified and accepted after merge.                                                                                               |
+| Bug        | Native `Bug` paired with `bug`                                              | Its Feature parent, or its Area parent for a standalone defect; earliest delivery milestone needing the fix | Assign the fixer; track active and review status; rank by impact, urgency and blockers; estimate `XS`-`XL`; close when the fix lands and reproduction passes.                                                                                                 |
+| Audit      | Standing label `audit`; leave delivery type and delivery-role labels unset  | No parent; standing **Audits** collection                                                                   | Unassigned by default; open standing status; rank by ongoing domain risk; no leaf size; stays open across runs. Reuse one parent per adopted bkit audit template and record title, scope, cadence and rerun triggers.                                         |
+| Management | Standing label `manage`; leave delivery type and delivery-role labels unset | No parent; one open thread per milestone (including `Manage: Areas` and `Manage: Audits`)                   | Assign the milestone coordinator if used; open standing status; no priority or leaf size; close delivery milestone threads when the milestone closes and keep standing collection threads open. Link members in comments so they keep their delivery parents. |
+
+Leave the milestone empty and leave this cross-milestone `How to organise work in the tracker` guide closed and unassigned. Without a connected tracker, maintain `docs/areas.md` in the repository and skip remote writes.
+
+| Tracker | Role and parent                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Milestone and status                                                                                                                                                                                                                                                                                                                                                                                       |
+| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| GitHub  | Use sub-issues. Pair `Feature`, `Task` and `Bug` issue types with matching lowercase `feature`, `task` and `bug` labels, after checking that those organisation or repository types and labels exist. Standing issues take one of `area`, `audit` or `manage` with no issue type or delivery-role label. Use `Area: `, `Feature: ` and `Manage: ` prefixes, the audit template title, an action for a task and a symptom or correction for a bug. [Sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) · [Issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types) | Set the repository milestone. Add the issue to Projects and set Status, Priority and Size where applicable. [GitHub planning and tracking](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/planning-and-tracking-work-for-your-team-or-project) · [GitHub milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones) |
+| Linear  | Use role labels (`area`, `audit`, `manage`, `feature`, `task`, `bug`) and native parent/sub-issues. [Linear parent and sub-issues](https://linear.app/docs/parent-and-sub-issues)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Set the project, its milestone if used, and team issue status, priority and estimate. [Project milestones](https://linear.app/docs/project-milestones)                                                                                                                                                                                                                                                     |
+| Jira    | Use a permitted work type and parent level (`Story`/`Feature`, `Task`, `Bug`, or an administrative type for standing work). **If** the project hierarchy cannot express the area above a feature → use the agreed area field or link and record that limit here. [Jira work types and hierarchy](https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types)                                                                                                                                                                                                                                                                                                 | Set **Fix versions** for releases where enabled, the agreed grouping for standing work, and the workflow status, priority and leaf estimate. [Jira versions](https://support.atlassian.com/jira-software-cloud/docs/view-and-manage-versions-in-business-projects/)                                                                                                                                        |
+
+Match area names, responsibilities and boundaries to `docs/areas.md` (or `docs/components.md` until migrated). Link each Area issue to its document section and each section back to the issue. Use `docs/capabilities.md` as the separate implementation register for an operation's owning module, callers and bypasses across areas.
+
+## Choose a filing template
+
+Choose the evidence shape from what is known, independently of the issue's role and readiness:
+
+- Use `bkit-feature.yml` (**Feature**) when framing an outcome, or use the change headings from `bkit-task.yml` on a Feature whose requirements are already settled or plan-ready while keeping `type: Feature` and label `feature`.
+- Use `bkit-task.yml` (**Task**) for a well-defined executable change (`type: Task`, label `task`).
+- Use `bkit-bug.yml` (**Bug**) for a defect (`type: Bug`, label `bug`).
+- Verify the saved role, native type, role label and `next:*` routing label after filing. For standing issues, use the role table above.
+
+| Tracker         | Filing rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
+| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| GitHub          | **Issues → New issue** loads `.github/ISSUE_TEMPLATE/bkit-feature.yml`, `bkit-task.yml` and `bkit-bug.yml` from the default branch only. Until those three forms reach the default branch, file a plain blank issue or API issue using the literal `###` headings below and set `type` and `labels` explicitly. When migrating customised copies of older `bkit-idea.yml` or `bkit-change.yml` forms (which applied `enhancement` without `type`), carry custom fields into `bkit-feature.yml` and `bkit-task.yml`, set both `type` and `labels`, add the opening guide link, delete the superseded files so duplicate chooser entries do not remain, and verify the chooser on the default branch. [GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) |
+| Linear and Jira | Follow the shipped GitHub forms in `.bkit/templates/.github/ISSUE_TEMPLATE/` as closely as possible when workspaces start without preinstalled templates. Map role, parent, collection, status, priority and estimate to native fields, and put the literal `###` headings, evidence and machine-read references in the description. [Linear issue templates](https://linear.app/docs/issue-templates) · [Jira Cloud description templates by work type](https://support.atlassian.com/automation/kb/how-to-set-a-default-description-template-for-an-issue-type-in-jira-cloud)                                                                                                                                                                                                                                                                            |
+
+## Write the body
+
+Use these literal `###` headings, including in a plain issue when a form is unavailable. The issue's role stays the same as work advances.
+
+| Evidence shape                              | Required headings                                                                                                  | When applicable                                                                                           |
+| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
+| Idea (`bkit-feature.yml`)                   | `Problem`, `Outcome`                                                                                               | `Success criteria`, `Constraints and non-goals`, `Decisions already made`, `Open questions`, `References` |
+| Change (`bkit-task.yml` or settled Feature) | `Narrative`, `Success Criteria`, `Derived Test Matrix`, `Tasks`                                                    | `Edge Cases`, `Open Questions & Assumptions`, `Breaking Changes & Naming`, `Out of Scope`, `References`   |
+| Bug (`bkit-bug.yml`)                        | `Failing test or CI run` (enter `none yet` if needed), `What happened`, `What should happen`, `Steps to reproduce` | `How often`, `Affected area`, `Where and when`, `Evidence`, `References`                                  |
+
+For an executable change, settle 1-3 bounded questions or obvious defaults upfront with the owner, record the decisions in the body, and follow these steps:
+
+1. Give up to five observable success criteria.
+2. Record edge cases as `Scenario | Expected Behavior`.
+3. Write test rows as `Test description | Type | Target file`. Assign each row to one owning task at the lowest test tier that verifies it.
+4. Pack tasks in build order into the fewest groups within `package.json` `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3), without splitting off a 0-test docs or rebuild tail group when the preceding group has room. Use `DEPENDS ON` for prerequisite task numbers.
+5. For each task, name the files or symbols to `CREATE`, `READ`, `UPDATE` or `DELETE`, the `DONE WHEN` condition and the `TEST FIRST` test that fails before the change.
+
+```markdown
+<!-- bkit:group 1 start -->
+
+### TASK GROUP 1: Input validation
+
+<!-- bkit:task 1 start -->
+
+- [ ] **TASK 1:** Reject an empty name
+  - **UPDATE:** `saveItem` in `src/items.ts`: validate the name
+  - **DONE WHEN:** saving an empty name returns a validation error
+  - **TEST FIRST:**
+    - `tests/items.test.ts` `rejects an empty name` fails on the item being saved
+
+<!-- bkit:task 1 end -->
+<!-- bkit:group 1 end -->
+```
+
+For docs, configuration, pure refactors or end-to-end/live-only coverage, write `n/a — <reason>` under `TEST FIRST`. An owner-only `TEST EXCEPTION` written in an issue is a request that `/bkit-build` confirms at its Decision Pause. For a manual task outside workflow execution, state the action, context and done condition.
+
+## Route and hand off work
+
+Give unstarted delivery work (`Feature`, `Task`, `Bug`) exactly one readiness-based `next:*` label before its first workflow. Standing issues (`area`, `audit`, `manage`) and this guide take no `next:*` or `bkit:*` label. Substitute the tracker key for `<issue>`, such as `#123` on GitHub or `TEAM-123` on Linear or Jira.
+
+- Settled single-PR work defaults to `next:build` (`/bkit-build <issue>`), including as the tie-breaker at `<= 10` tasks when no handoff or migration trigger applies. When 1-3 bounded questions or obvious defaults remain, settle them upfront, record the answers and write `### Tasks` rather than routing to design or plan.
+- Reserve `next:plan` (`/bkit-plan <issue>`) for settled outcomes where a concrete trigger applies: multi-step workflow handoff changes (artifacts, verdicts or resume contracts between steps or subagents), schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review.
+- Reserve `next:design` (`/bkit-design <issue>`) for open-ended exploration needing deep research or multi-PR splits needing `Suggested Plans`, chosen from the work alone rather than whether a human is live.
+
+| When                                                                                                                                              | Label         | Command                                                                                                                                     |
+| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
+| Open-ended exploration needs deep research, or a multi-PR split needs `Suggested Plans`                                                           | `next:design` | `/bkit-design <issue>`                                                                                                                      |
+| Outcome is settled and a planning trigger applies (multi-step workflow handoffs, schema/API migration, `> 10` tasks or explicit pre-build review) | `next:plan`   | `/bkit-plan <issue>`                                                                                                                        |
+| Default for settled single-PR work (`<= 10`-task tie-breaker after settling 1-3 bounded questions upfront), or an approved plan is ready          | `next:build`  | `/bkit-build <issue>`                                                                                                                       |
+| A defect needs diagnosis or reproduction                                                                                                          | `next:debug`  | Run `/bkit-debug <issue>` on the fix branch. Add `[repro]` when no failing test or CI run exists yet or `[soak]` for intermittent failures. |
+| A finished branch is ready to merge when shipping is the first workflow                                                                           | `next:ship`   | `/bkit-ship <issue>`                                                                                                                        |
+
+### Put task groups in the issue or run planning first?
+
+| Can someone implement and verify the change from the issue?                                                                                                                                               | Route                                                                                                                                                                                                                                                                                                                    |
+| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
+| **Yes.** For example, reject an empty name, display the error and test both behaviours (`<= 10` tasks, after settling any 1-3 bounded defaults upfront).                                                  | Use `bkit-task.yml` (or change headings on a settled Feature), pack `### Tasks` groups within `bkit.workflows.tasks` caps without splitting off a 0-test docs or rebuild tail group, set `next:build` and run `/bkit-build <issue>`. Build converts the issue when a plan is missing, checks the plan and implements it. |
+| **A planning trigger applies.** For example, a migration needs a backfill sequence, verification gates and a rollback strategy, a workflow handoff changes between steps, or the work spans `> 10` tasks. | Record the outcome, constraints and references, set `next:plan`, run `/bkit-plan <issue>` and review the generated plan before build. Planning uses `docs/templates/bkit-plan.md` ([shipped plan template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-plan.md)).                          |
+
+Both routes produce `docs/plans/{YYYYMM}/{FID}-plan.md` using the feature's first workflow month and identifier. Keep task groups in the plan once it exists. Link the plan from the issue and the issue under **Related Issues** in the plan, and record later scope changes on the issue for build to reconcile.
+
+| Phase event            | Tracker action                                                                                                                                                                                                                                                                                                |
+| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Review an open feature | Prefer `bkit:plan` when a completed feature-wide plan exists, else `bkit:design` when a completed design exists, else use the readiness table above. Preserve any later active phase (`bkit:build`, `bkit:debug`, `bkit:ship`), and apply a child-only artifact to that child rather than the parent feature. |
+| Start a phase          | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label, clear previous phase, `next:*` and `bkit:failed` labels, and move status to active (`In progress` / `In Progress`).                                                                                             |
+| Hand off               | Keep the phase label in review (`In review` / `In Review`). Design hands off to plan, plan to build, and build or debug to ship. Add `bkit:failed` alongside the phase label on failure. Only a human opts an issue in to `bkit:auto`.                                                                        |
+| Accept                 | `/bkit-ship` swaps `bkit:ship` for `bkit:merged` and moves status to review, leaving closure to the owner after verifying acceptance.                                                                                                                                                                         |
+
+Map active and review states to GitHub Project Status, Linear team issue status or Jira workflow transitions.
+
+## Record dependencies and evidence
+
+- Keep a single proposed plan on its design issue. When a design produces two or more `Suggested Plans`, propose one issue per plan in `Requires` dependency order, carrying its covered workstreams and blocker links.
+- Cite issues as `<key> — <title>` with their URL, documents as `path § section`, and ledger rows as `docs/<ledger>.jsonl` key `` `<key>` ``. Put machine-read fields under `### References`:
+
+```markdown
+**Parent design:** [<feature-id>-design.md](https://github.com/<owner>/<repo>/blob/dev/docs/plans/<YYYYMM>/<feature-id>-design.md)
+**Workstreams:** WS-1, WS-2
+**Audit reports:** docs/audits/<YYYYMM>/<audit>.md (findings <finding-id>)
+```
+
+**Blockers.** If B needs A to finish first, record that A blocks B and keep B out of `/bkit-build` while any prerequisite is open.
+
+| Tracker | Record the dependency                                                                                                                                                                                           |
+| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| GitHub  | On B, add A under **Blocked by**. [GitHub issue dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies)                                        |
+| Linear  | On B, add A under **Blocked by** (A shows **Blocks** B). [Linear blocked and blocking issues](https://linear.app/docs/issue-property#blocked-and-blocking)                                                      |
+| Jira    | Link A to B with **blocks** so B shows **is blocked by** A (`inwardIssue` = blocker A, `outwardIssue` = blocked B). [Jira work item links](https://support.atlassian.com/jira-software-cloud/docs/link-issues/) |
+
+While bkit's GitHub blocker check reads the issue body, include this block in B without fences, substituting A's issue number for `<number>`, and keep it in sync with native **Blocked by** links (Linear and Jira read native relations directly):
+
+```markdown
+###### bkit:blocked-by start
+
+- #<number>
+
+###### bkit:blocked-by end
+```
+
+### Run audits and write to the tracker
+
+1. For each owner-selected `docs/templates/bkit-audit-<slug>.md` template (including templates awaiting a first run), maintain one open standing Audit parent carrying the installed template path, report path `docs/audits/<YYYYMM>/<slug>.md`, scope, cadence, triggers and run command `@bkit-audit-generate docs/templates/bkit-audit-<slug>.md <issue>`, and list the template-to-parent pair in `Manage: Audits`. [Shipped audit templates](https://github.com/cbartens/bkit/tree/main/.bkit/core/docs/templates) · [Security Audit template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-audit-security.md) · [templates.md](https://github.com/cbartens/bkit/blob/main/.bkit/templates.md)
+2. Post each run's dated `### Audit Summary: <slug>` comment on that standing Audit parent with the report path, coverage gaps, findings and next trigger.
+3. File each approved finding as a Task or Bug under its delivery Feature or Area, and link the finding, standing Audit parent and `**Audit reports:**` path with ordinary cross-references (never `Closes <audit>`) so closing the finding leaves the audit open.
+4. Inside workflows, run the step's `bkit` tracker command first; on exit 80 or `tracker.done: false`, execute the configured tracker MCP fallback and send any supplied `commentFile` payload byte-for-byte without editing prior comments. Outside workflows, post a plain Markdown comment with the work done, outcome and links on each issue affected by a material change or blocker. Reserve `###### bkit:generated` for workflow comments, and add `###### bkit:ignore-earlier` on its own line only after explicit owner confirmation.
+
+## Rank and close issues
+
+Set priority and size separately in the tracker's fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-properties-home) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)
+
+| Role        | Priority                                                                                                                                                                                                       |
+| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Area        | Rank by how early and how heavily core delivery depends on it.                                                                                                                                                 |
+| Audit       | Rank by ongoing domain risk; schedule runs from the last report, cadence and recent changes, and rank findings separately as delivery Tasks or Bugs.                                                           |
+| Feature     | Rank within its milestone: **Critical** = required for the milestone objective, **High** = core capability, dependency or safeguard, **Medium** = supporting work, **Low** = narrow improvement or evaluation. |
+| Task or Bug | Rank by user or delivery impact, urgency and how many items it unblocks.                                                                                                                                       |
+
+- **Estimate only Tasks and Bugs.** Leave size empty on Areas, Features, Audits, Management threads and this guide: `XS` = one file and its test, `S` = one surface, `M` = one package or pattern sweep, `L` = several packages or clients, `XL` = a new subsystem.
+- **Close a feature** only when all of its children are closed and the outcome meets its acceptance criteria; **if** work remains → file the missing Task or Bug before closing. Check Linear's parent auto-close setting before treating `Done` as acceptance. [Linear status automation](https://linear.app/docs/parent-and-sub-issues#status-automation)
+- **Merge duplicates** into the issue with the most useful history: transfer unique context and children, cross-link both issues and close the duplicate.
+- **Assess release readiness** from accepted feature outcomes and zero open blockers, rather than raw item-count percentage alone (GitHub's milestone progress bar counts every open and closed member item, including Feature parents, child Tasks/Bugs and the `Manage: <Milestone>` thread).
+
+## Keep filing instructions discoverable
+
+Substitute this local guide's actual tracker key and URL (`<GUIDE_KEY>` and `<GUIDE_URL>`) everywhere below, update existing descriptions while preserving local objectives and examples, and reread saved state after adoption or an owner-selected refresh to confirm every pointer resolves to this guide:
+
+| Where agents and contributors look                                                                                  | Starter text and rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
+| ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| `.agents/rules.md` (`Project Rules` → `Workflows & Process`) and any pinned prioritisation or tracker-triage issue  | `Before creating, moving, prioritising or closing a tracker issue, apply [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` Preserve local rules and reuse an existing pointer on upgrades.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
+| Delivery or standing milestone / release description (GitHub milestones, Linear projects/milestones, Jira versions) | `<GUIDE_KEY> · Manage: <MANAGE_KEY> — <objective and what belongs here; keep each feature with its open and closed children; item-count progress includes parents, children and Manage, while release acceptance requires accepted outcomes and zero open blockers>.` Use plain issue keys (`#123`, `TEAM-123`) where list views render descriptions as plain text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
+| Management thread (`Manage: <Milestone>`, `Manage: Areas`, `Manage: Audits`)                                        | State the milestone objective, inclusion criteria and priority rules in the description (`Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).`). Keep live order on the board, record dated scope, priority, area-boundary and audit-run decisions in comments, list member snapshots in descending priority with unassigned items last, and keep the audit template-to-parent lookup in `Manage: Audits`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
+| Filing forms (`.github/ISSUE_TEMPLATE/bkit-{feature,task,bug}.yml`) and Linear/Jira project filing instructions     | Put `Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` in the opening instructions before the first input (or in the project overview when a provider surface lacks editable template instructions).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
+| Role and workflow label descriptions (or project instructions where label descriptions are unavailable)             | Update each label's description to state its inclusion or transition rule plus `Guide: <GUIDE_KEY>` (with a link where supported):<br/>• `area`: `Standing responsibility boundary linked to docs/areas.md; no delivery type or next:* label. Guide: <GUIDE_KEY>.`<br/>• `audit`: `Standing parent for one bkit audit template across runs; findings sit under delivery parents. Guide: <GUIDE_KEY>.`<br/>• `manage`: `One open coordination and decision thread per milestone or standing collection. Guide: <GUIDE_KEY>.`<br/>• `feature`: `Observable user outcome under an Area in one delivery milestone (type: Feature). Guide: <GUIDE_KEY>.`<br/>• `task`: `Executable change under a Feature or Area (type: Task, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `bug`: `Defect under a Feature or Area (type: Bug, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `next:design`: `Open-ended exploration needing deep research or multi-PR splits needing Suggested Plans (/bkit-design). Guide: <GUIDE_KEY>.`<br/>• `next:plan`: `Settled outcome needing a standalone plan for multi-step workflow handoffs, schema/API migrations, > 10 tasks or pre-build review (/bkit-plan). Guide: <GUIDE_KEY>.`<br/>• `next:build`: `Default for settled single-PR work (<= 10-task tie-breaker) after settling 1-3 bounded questions upfront, with packed ### Tasks groups (/bkit-build). Guide: <GUIDE_KEY>.`<br/>• `next:debug`: `Defect ready for diagnosis or [repro]/[soak] reproduction on the fix branch (/bkit-debug). Guide: <GUIDE_KEY>.`<br/>• `next:ship`: `Finished branch ready to merge when shipping is the first workflow (/bkit-ship). Guide: <GUIDE_KEY>.`<br/>• `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`: `Active or In-Review workflow phase set by bkit (mutually exclusive). Guide: <GUIDE_KEY>.`<br/>• `bkit:failed`: `Additive workflow failure marker awaiting attention or retry. Guide: <GUIDE_KEY>.`<br/>• `bkit:merged`: `PR merged by /bkit-ship; owner verifies acceptance before closing. Guide: <GUIDE_KEY>.`<br/>• `bkit:auto`: `Human opt-in allowing automated cloud workflow continuation. Guide: <GUIDE_KEY>.` |
+
+Update this guide and every affected description together whenever a filing rule changes.
+
+## Practice behind these rules
+
+| Practice                                                                                  | Source                                                                                                                                                      |
+| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| Break large issues into smaller deliverables and group them under a goal.                 | [GitHub Projects best practices](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects) |
+| Order and refine backlog items. Check completed work against a shared Definition of Done. | [Scrum Guide](https://scrumguides.org/scrum-guide.html)                                                                                                     |
+| Schedule audits by documented risk and revise the plan as risks change.                   | [Global Internal Audit Standards, §9.4](https://www.theiia.org/globalassets/site/standards/globalinternalauditstandards_2024january9_printable.pdf)         |
+
+The six-role hierarchy, matching GitHub types and labels, leaf-only sizing (`XS`-`XL` on Tasks and Bugs) and one management thread per milestone are bkit conventions.
+````
+
 ## Workflow comment delivery
 
 The engine may append routine reports to its own eligible progress comment. Ownership comes from an explicit repo-info session or an exact workflow run, never another active run. A later human or unrelated comment, missing ownership evidence, or a capacity rollover starts a new comment. Attention reports and terminal summaries always use new comments.
@@ -126,7 +422,7 @@ The set of phase labels, and how additive labels work, are in `.bkit/workflows.m
 
 ## Issue shapes
 
-Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue takes one of three shapes. People file them through the example forms (`.bkit/templates.md` § Issue forms). An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.
+Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue's body uses one of three evidence shapes (`idea`, `change` or `bug`), chosen independently of its tracker role. People file issues through the shipped starters (`bkit-feature.yml`, `bkit-task.yml` and `bkit-bug.yml` in `.bkit/templates.md` § Issue forms). A `Feature` whose requirements are already settled or plan-ready can use the `change` headings while keeping `type: Feature` and label `feature`. An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.
 
 - Settled single-PR work defaults to a `change`-shape issue with `### Tasks` blocks, `next:build` and `/bkit-build`. When unsure on a settled single-PR change of `<= 10` tasks with no multi-step handoff or migration trigger, choose `next:build`.
 - Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
@@ -153,7 +449,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
   - An issue's `TEST EXCEPTION` is a request. Convert copies it word for word, `bkit tests green` refuses it (`exception-refused`, or its tests stay `unproven`), and the owner confirms it at the build's Decision Pause, where Accept rewrites it with the owner's reason and date.
   - With a plan file, the build reads both. Where the issue and the plan disagree, the newer text wins, and comments posted after the plan's last commit send the build through convert before any code.
 
-  The form `.github/ISSUE_TEMPLATE/bkit-change.yml` shows the same fields:
+  The form `.github/ISSUE_TEMPLATE/bkit-task.yml` shows the same fields:
 
   ```text
   <!-- bkit:group 1 start -->
diff --git a/.bkit/version b/.bkit/version
index 242758a88..2f051666c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,17 +202,17 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "b65f6de6c498a4f17c7e9cefbf2dbbb9836905393281d47b8f6546b6a2c6bcdd",
     "docs/templates/bkit-audit-agents.md": "eb66920753b43e14310fc1793744a8aa435fa5beaed31ee126a9efb015f6d206",
     "docs/templates/bkit-audit-prompts.md": "a6159c957cd22b8d167a0a873a3cedaeba4feb2e9e3e49068c7ba68da43ccbbd",
-    ".bkit/templates.md": "f66575f42bba256ce3ea30d68f8f1cf9b6a6cbd77e76b2a810a53771c9927118",
+    ".bkit/templates.md": "7f8f7f27f848c780c480550a71fe092070975ea0b5cc4d2d78e53cea239aed98",
     "docs/templates/bkit-audit-adoption.md": "2d3da1e6206ebc69376e42470d26946683b125bcc548b7b5497c47472258e09b",
     ".bkit/cloud.md": "945c4abe584a15aeca979d5e13b2ea5f8915c5198dc8dd9226b1d020118c4c7d",
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
-    ".bkit/install.md": "9bb898a7c5a37b7c9856588a9b7e56521e4590fad83fdb3b95daa394be0addaf",
+    ".bkit/install.md": "5c65198287a431a43a77db1a18ce78efcb9ed6d4847e41f47516c3bcb16b8c4a",
     ".bkit/jsonl.md": "c4133f4ddce403c9b47daad216720882a674f63b36da514a4e6885af11b27009",
     ".bkit/providers.md": "2434def313378c0bd9e7a59a44f93e48f4db031547357c7a3fb44bbe14dd71d5",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
-    ".bkit/trackers.md": "e8101d0a97298b4af159736ae6e78ca33846c0f6951bd712e163302446b2bddf",
-    ".bkit/workflows.md": "3ee3f28103beb3c1b97d3a18354a07fb108a0015ddaabfaddf847d41e20106ac",
-    ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
+    ".bkit/trackers.md": "d3b640a5c855318de4b6e4284a92b65143752794aa2883b45be990c571a495f9",
+    ".bkit/workflows.md": "b43af47573e3689a207d378a380feab48fcd49271844f9b054037b8556e83c1a",
+    ".bkit/README.md": "0e96b6c5413380bdaa8c2cfb64639a33c5743dd2b3c5a44dbd9a7b593730ab1d",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
     ".claude/hooks/bkit-guardrails.cjs": "ccb64c5be387b07299b46e235a28bf2b7fb1718eb6ece42cdf58bc0c43d5f36c",
@@ -247,7 +247,7 @@
     ".cursor/agents/bkit-build-plan-convert.md": "975040dc211b3128474d35eb73f0f6e9cc4694921c4e45e3b2f3409df51a982b",
     ".opencode/agents/bkit-build-plan-convert.md": "267bfcdff7ab537aab2416b3e91561b7ddbc0da693d5c55c4f4674edb36c731c",
     ".codex/agents/bkit-build-plan-convert.toml": "0ad0149072142072119b1f52945d38171e55915e4b546aa58e742e0197404764",
-    ".bkit/authoring.md": "d20bac27ca1b9e14d1f08f29f376f1c8f08a0b8c8e9670c06d5ea86ebfd77829",
+    ".bkit/authoring.md": "f0b67f79d8a0ecf1b3a5ecae72d45765c2a8927eaa71b1af7bd33f34c902786a",
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ac8c501f3..c2225e98c 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1843,7 +1843,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
-- **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
+- **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and any retained legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` while the team chooses when to migrate adopted forms) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
 - **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship asks again for any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
diff --git a/DETAILS.md b/DETAILS.md
index 95685a8e5..7baed86fe 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -345,10 +345,10 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2157 symbols · 59 files"]
-    n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
+    n_bkit_core_engine_install["install<br/>392 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>250 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -356,8 +356,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
   n_bkit_core_engine_commands -->|519| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|230| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|190| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|93| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
diff --git a/dist/checks/before/repo.js b/dist/checks/before/repo.js
index 219f3c33b..f4577a25e 100644
--- a/dist/checks/before/repo.js
+++ b/dist/checks/before/repo.js
@@ -1,5 +1,5 @@
 // checks/before/repo.ts — repo preconditions: package.json present and parseable, a git repo,
-// valid plan caps, a change issue form showing them, plans in task-block form, bkit on PATH.
+// valid plan caps, a Task or legacy change issue form showing them, plans in task-block form, bkit on PATH.
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { spawnSync } from "node:child_process";
@@ -117,34 +117,48 @@ export function taskCapDefaultsNamed(text) {
         return n ? [{ key: m[1], value: Number(n[1]) }] : [];
     });
 }
-const CHANGE_FORM = ".github/ISSUE_TEMPLATE/bkit-change.yml";
+const TASK_CAP_FORMS = [
+    ".github/ISSUE_TEMPLATE/bkit-task.yml",
+    ".github/ISSUE_TEMPLATE/bkit-change.yml",
+];
 /**
- * Advisory: the change issue form names a plan cap with a `(default N)` that differs from the
- * value `readBkitConfig` gives for that key.
+ * Advisory: an adopted Task or legacy change issue form names a plan cap with a `(default N)`
+ * that differs from the value `readBkitConfig` gives for that key.
  */
 export function detectTaskCapFormStale(cwd) {
-    const file = path.join(cwd, CHANGE_FORM);
-    if (!fs.existsSync(file))
-        return null;
     const caps = readBkitConfig(cwd).tasks;
     const isCap = (k) => Object.hasOwn(caps, k);
-    const stale = new Map();
-    for (const { key, value } of taskCapDefaultsNamed(fs.readFileSync(file, "utf-8"))) {
-        if (isCap(key) && caps[key] !== value)
-            stale.set(key, value);
+    const staleByForm = [];
+    for (const form of TASK_CAP_FORMS) {
+        const file = path.join(cwd, form);
+        if (!fs.existsSync(file))
+            continue;
+        const stale = new Map();
+        for (const { key, value } of taskCapDefaultsNamed(fs.readFileSync(file, "utf-8"))) {
+            if (isCap(key) && caps[key] !== value)
+                stale.set(key, value);
+        }
+        if (stale.size > 0)
+            staleByForm.push({ form, rows: [...stale] });
     }
-    if (stale.size === 0)
+    if (staleByForm.length === 0)
         return null;
-    const rows = [...stale];
+    const detect = staleByForm
+        .map(({ form, rows }) => `${form} shows plan caps that differ from package.json: ${rows
+        .map(([k, v]) => `\`bkit.workflows.tasks.${k}\` (default ${v}) is ${caps[k]}`)
+        .join(", ")}.`)
+        .join(" ");
+    const edits = staleByForm
+        .map(({ form, rows }) => `In ${form}, change the number in each "(default N)" after the key: ${rows
+        .map(([k, v]) => `\`bkit.workflows.tasks.${k}\` "(default ${v})" → "(default ${caps[k]})"`)
+        .join(", ")}.`)
+        .join(" ");
+    const plural = staleByForm.length > 1 ? "the forms show" : "the form shows";
     return {
         id: "bkit-tasks-form-stale",
         severity: "advisory",
-        detect: `${CHANGE_FORM} shows plan caps that differ from package.json: ${rows
-            .map(([k, v]) => `\`bkit.workflows.tasks.${k}\` (default ${v}) is ${caps[k]}`)
-            .join(", ")}.`,
-        action: `In ${CHANGE_FORM}, change the number in each "(default N)" after the key: ${rows
-            .map(([k, v]) => `\`bkit.workflows.tasks.${k}\` "(default ${v})" → "(default ${caps[k]})"`)
-            .join(", ")}. Or set the key in package.json \`bkit.workflows.tasks\` to the number the form shows.`,
+        detect,
+        action: `${edits} Or set the key in package.json \`bkit.workflows.tasks\` to the number ${plural}.`,
     };
 }
 /** `package.json` `bkit.workflows` as an object; null when the file or block is unusable. */
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index de060a2f1..cabbc949e 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -39,7 +39,7 @@ import { detectInstalledModules } from "./check.js";
 import { remapTemplateDest } from "../../install/template-copies.js";
 import { syncProjectDocs } from "../../install/project-docs.js";
 import { CLAUDE_CLOUD_RELPATH, CODEX_CLOUD_RELPATH, CURSOR_CLOUD_RELPATH, writeClaudeCloudDoc, writeCodexCloudDoc, writeCursorCloudDoc, writeCursorCliPermissionsArtifact, resolveClaudeDerivedAllows, } from "../../install/cloud-env.js";
-import { syncTemplateCopies, formatTemplateChanges, warnMissingLintStagedConfig, } from "../../install/template-copies.js";
+import { detectEmbeddedGuideTemplateChanged, formatTrackerAdoptionOffer, syncTemplateCopies, formatTemplateChanges, warnMissingLintStagedConfig, } from "../../install/template-copies.js";
 import { formatPayloadLinkChanges, syncPayloadLinks } from "../../install/payload-links.js";
 import { renderOpencodeJson, reconcileOpencodeJson } from "../../install/modules/opencode.js";
 import { listRenderedOutputs, renderManagedOutputs, } from "../../install/modules/index.js";
@@ -568,14 +568,18 @@ export async function runUpgradeCommand(upgradeFlags) {
         cwd: process.cwd(),
         tokens,
     });
-    // Refresh the consumer's `.bkit/templates/` copies and name what changed. The
-    // list is computed before overwriting, so it is exactly the package's template
-    // diff. The copies carry no hash, so nothing here feeds `.bkit/version`.
+    // Refresh the consumer's `.bkit/templates/` copies and name what changed, plus any
+    // change to the embedded tracker guide template in `.bkit/trackers.md` before
+    // `renderManagedOutputs` replaces that managed doc below. The copies carry no hash,
+    // so nothing here feeds `.bkit/version`.
+    const embeddedGuideChanged = detectEmbeddedGuideTemplateChanged(process.cwd());
     const templateChanges = syncTemplateCopies(process.cwd(), {
         dryRun: upgradeFlags.dryRun,
         ws: { writes: [] },
     });
-    const templateReport = formatTemplateChanges(templateChanges, process.cwd());
+    const templateReport = formatTemplateChanges(templateChanges, process.cwd(), {
+        embeddedGuideChanged,
+    });
     if (templateReport)
         console.log(`${LOG_PREFIX} ${templateReport}`);
     // Payload view links — the same sync install runs (`.bkit/core` + `.bkit/shared`
@@ -792,6 +796,9 @@ export async function runUpgradeCommand(upgradeFlags) {
         });
     }
     console.log(`${LOG_PREFIX} Done. updated: ${result.updated.length}, skipped: ${result.skipped.length}, conflicts: ${result.conflicts.length}, re-rendered: ${rendered.length}`);
+    if (!upgradeFlags.dryRun && upgradeTracker !== "none") {
+        console.log(formatTrackerAdoptionOffer(LOG_PREFIX));
+    }
     // `.bkit/advisories.md` describes the upgraded repo, not the last install or check.
     // A real upgrade prints the missing-lint-staged line through the advisories; a dry run prints it here.
     if (upgradeFlags.dryRun)
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index c947f7321..4850e7213 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -6,7 +6,7 @@ import * as path from "node:path";
 import { writeTier1, writeTier2, ensurePackageJsonScripts } from "../write.js";
 import { readBkitVersion, writeBkitVersion, hashFile, mergeCanonicalHashes, sha256, } from "../version-file.js";
 import { extractManagedBlock, findLineAnchoredMarkers, selectMarkers, stripManagedBlock, } from "../managed-block.js";
-import { listFilesRecursive, warnMissingLintStagedConfig, syncTemplateCopies, } from "../template-copies.js";
+import { formatTrackerAdoptionOffer, listFilesRecursive, warnMissingLintStagedConfig, syncTemplateCopies, } from "../template-copies.js";
 import { PAYLOAD_LINK_RELPATHS, syncPayloadLinks } from "../payload-links.js";
 import { writeNetworkAllowlist } from "../network-allowlist.js";
 import { migrateContextCiWorkflow } from "../context-ci-workflow.js";
@@ -1821,6 +1821,9 @@ export function runCoreModule(ctx) {
     // consumer's `.bkit/` so they are readable in-repo. Force-overwrite (Tier 1).
     console.log(`${logPrefix} ${tag}Running bkit docs pass`);
     runBkitDocs(dryRun, ctx.tokens, ws, logPrefix);
+    if (!dryRun && ctx.issueTracker !== "none") {
+        console.log(formatTrackerAdoptionOffer(logPrefix));
+    }
     // 3b2. Template copies — the whole templates root into the consumer's
     // `.bkit/templates/` (never applied to the repo; no-op in dogfood).
     console.log(`${logPrefix} ${tag}Running template copies pass`);
diff --git a/dist/install/template-copies.js b/dist/install/template-copies.js
index d4b3cd5aa..e72179aba 100644
--- a/dist/install/template-copies.js
+++ b/dist/install/template-copies.js
@@ -2,7 +2,7 @@
 // refreshes them, and the dotfile remap they share with the install/upgrade walk.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { NPM_STRIP_REMAP, isBkitOwnRepo, getTemplatesRoot, TEMPLATE_COPIES_DIR, } from "../shared/package-roots.js";
+import { NPM_STRIP_REMAP, isBkitOwnRepo, getBkitDocsRoot, getTemplatesRoot, TEMPLATE_COPIES_DIR, } from "../shared/package-roots.js";
 import { hasLintStagedConfig } from "../checks/tips/detect.js";
 import { readDependencyNames, readPackageJson } from "../shared/package-json.js";
 import { adoptedProjectDocPath, inspectRepoFile, PROJECT_DOC_TOPICS, } from "./project-docs.js";
@@ -89,6 +89,12 @@ function pruneEmptyDirs(root) {
 }
 /** One-line pointer to the template docs, shared by the install and upgrade messages. */
 export const TEMPLATES_POINTER = "Templates (adopt, do not skip): read .bkit/templates.md; bkit never applies templates, so adopt each copy in .bkit/templates/ unless adoption would break existing functionality — state which you did not adopt and why. (If your own gates scan the repo, ignore .bkit/templates/.)";
+/** Exact opt-in prompt offered when installing or upgrading with a connected tracker. */
+export const TRACKER_ADOPTION_PROMPT = 'Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project\'s "How to organise work in the tracker" issue and follow it.';
+/** Console offer line pointing connected installations and upgrades to the opt-in tracker guide. */
+export function formatTrackerAdoptionOffer(logPrefix) {
+    return `${logPrefix} Optional tracker guide (.bkit/trackers.md § Set up the tracker): ${TRACKER_ADOPTION_PROMPT}`;
+}
 /**
  * Changed templates whose ADOPTED copy also backs a gate: the consequence of leaving it
  * stale, keyed by template rel path. The upgrade line names it so the consequence reaches
@@ -98,6 +104,57 @@ export const TEMPLATES_POINTER = "Templates (adopt, do not skip): read .bkit/tem
 export const TEMPLATE_CHANGE_CONSEQUENCES = {
     "slop-scan.config.json": "your adopted copy's guardrails exemptions are now stale; your slop gate may go red",
 };
+/** Superseded template starters mapped to their renamed replacements (`/`-separated). */
+const RENAMED_TEMPLATE_STARTERS = {
+    ".github/ISSUE_TEMPLATE/bkit-idea.yml": ".github/ISSUE_TEMPLATE/bkit-feature.yml",
+    ".github/ISSUE_TEMPLATE/bkit-change.yml": ".github/ISSUE_TEMPLATE/bkit-task.yml",
+};
+const TRACKERS_RELPATH = path.join(".bkit", "trackers.md");
+const TRACKER_GUIDE_HEADING = "### How to organise work in the tracker";
+/** Extract the first outer fenced block inside `text` (` ``` ` or `~~~` of length >= 3). */
+function extractFirstOuterFencedBody(text) {
+    let openMark = null;
+    const buf = [];
+    for (const line of text.split("\n")) {
+        const m = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
+        if (openMark === null) {
+            if (m !== null)
+                openMark = m[1];
+            continue;
+        }
+        if (m !== null &&
+            m[1][0] === openMark[0] &&
+            m[1].length >= openMark.length &&
+            m[2].trim() === "") {
+            return buf.join("\n");
+        }
+        buf.push(line);
+    }
+    return "";
+}
+/** Extract the embedded `How to organise work in the tracker` issue template from `trackers.md`. */
+function extractEmbeddedTrackerGuide(trackersDoc) {
+    const idx = trackersDoc.indexOf(TRACKER_GUIDE_HEADING);
+    if (idx === -1)
+        return "";
+    return extractFirstOuterFencedBody(trackersDoc.slice(idx + TRACKER_GUIDE_HEADING.length));
+}
+/**
+ * True when `.bkit/trackers.md` already exists in `cwd` and its embedded `How to organise work in
+ * the tracker` template differs from the package's current `trackers.md`.
+ */
+export function detectEmbeddedGuideTemplateChanged(cwd) {
+    if (isBkitOwnRepo(cwd))
+        return false;
+    if (inspectRepoFile(cwd, TRACKERS_RELPATH) !== "regular")
+        return false;
+    const pkgPath = path.join(getBkitDocsRoot(), "trackers.md");
+    if (!fs.existsSync(pkgPath))
+        return false;
+    const installedGuide = extractEmbeddedTrackerGuide(fs.readFileSync(path.join(cwd, TRACKERS_RELPATH), "utf-8"));
+    const shippedGuide = extractEmbeddedTrackerGuide(fs.readFileSync(pkgPath, "utf-8"));
+    return shippedGuide.length > 0 && installedGuide !== shippedGuide;
+}
 /** Where the project keeps its copy of a changed `docs/{topic}.md` starter, or null. */
 function adoptedDocCopy(rel, cwd) {
     const match = /^docs\/([^/]+)\.md$/.exec(rel);
@@ -124,15 +181,38 @@ function formatChangedLine(rel, cwd) {
     ];
     return parts.length === 0 ? line : `${line} \u2014 ${parts.join("; ")}`;
 }
+/**
+ * `  removed: <dest>`, plus the renamed starter and owner-controlled copy note when a starter
+ * moved to a new filename.
+ */
+function formatRemovedLine(rel, cwd) {
+    const line = `  removed: ${path.join(TEMPLATE_COPIES_DIR, rel)}`;
+    const posixRel = rel.split(path.sep).join("/");
+    const successor = RENAMED_TEMPLATE_STARTERS[posixRel];
+    if (successor === undefined)
+        return line;
+    const successorCopy = path.join(TEMPLATE_COPIES_DIR, ...successor.split("/"));
+    const localNote = inspectRepoFile(cwd, rel) === "regular"
+        ? `your copy at ${posixRel} stays untouched until you choose to migrate it to ${successor}`
+        : `any local ${posixRel} copy stays untouched until you choose to migrate it to ${successor}`;
+    return `${line} \u2014 superseded by ${successorCopy}; ${localNote}`;
+}
 /**
  * The upgrade report for a template sync: one line per changed, added or removed
- * template, then where to read about adopting them. Empty when nothing changed.
+ * template (including embedded guide-template updates in `.bkit/trackers.md`), then
+ * where to read about adopting them. Empty when nothing changed.
  */
-export function formatTemplateChanges(changes, cwd) {
+export function formatTemplateChanges(changes, cwd, opts) {
+    const guideChanged = opts?.embeddedGuideChanged ?? detectEmbeddedGuideTemplateChanged(cwd);
     const lines = [
+        ...(guideChanged
+            ? [
+                '  changed: .bkit/trackers.md \u2014 embedded "How to organise work in the tracker" guide template updated; ordinary reruns keep your local tracker guide issue as written until you choose to refresh it',
+            ]
+            : []),
         ...changes.changed.map((rel) => formatChangedLine(rel, cwd)),
         ...changes.added.map((p) => `  added:   ${path.join(TEMPLATE_COPIES_DIR, p)}`),
-        ...changes.removed.map((p) => `  removed: ${path.join(TEMPLATE_COPIES_DIR, p)}`),
+        ...changes.removed.map((rel) => formatRemovedLine(rel, cwd)),
     ];
     if (lines.length === 0)
         return "";
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fbf0bf9a2..0d694d768 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -124,10 +124,10 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2157 symbols · 59 files"]
-    n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
+    n_bkit_core_engine_install["install<br/>392 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>250 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -135,8 +135,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
   n_bkit_core_engine_commands -->|519| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|230| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|190| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|93| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
@@ -249,7 +249,7 @@ flowchart LR
         n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>20 symbols · 1 files"]
         n_bkit_core_engine_checks_before_env["env<br/>8 symbols · 1 files"]
         n_bkit_core_engine_checks_before_files["files<br/>13 symbols · 1 files"]
-        n_bkit_core_engine_checks_before_repo["repo<br/>13 symbols · 1 files"]
+        n_bkit_core_engine_checks_before_repo["repo<br/>14 symbols · 1 files"]
       end
       n_bkit_core_engine_checks_status_holes["status-holes<br/>46 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
@@ -319,7 +319,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_opencode["opencode<br/>10 symbols · 1 files"]
       end
       n_bkit_core_engine_install_project_docs["project-docs<br/>35 symbols · 1 files"]
-      n_bkit_core_engine_install_template_copies["template-copies<br/>14 symbols · 1 files"]
+      n_bkit_core_engine_install_template_copies["template-copies<br/>22 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
@@ -427,6 +427,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary_findings -->|14| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_commands_install_upgrade -->|13| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
   n_bkit_core_engine_checks_before_index -->|13| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
@@ -462,6 +463,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_render_models
   n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_shared_package_roots
+  n_bkit_core_engine_install_template_copies -->|11| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_shared_settings -->|11| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_commands_install_upgrade -->|10| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_checks_before_index -->|10| n_bkit_core_engine_checks_before_context_fetch
@@ -479,7 +481,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|10| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_opencode -->|10| n_bkit_core_engine_install_modules_core
-  n_bkit_core_engine_commands_install_upgrade -->|9| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_checks_after_ci_yml -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_install_install -->|9| n_bkit_core_engine_checks_after_index
@@ -498,7 +499,9 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_managed_block
+  n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_install_modules_cursor -->|9| n_bkit_core_engine_shared_package_roots
+  n_bkit_core_engine_install_template_copies -->|9| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_ledgers_journal -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
@@ -508,7 +511,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
-  n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_install_project_docs -->|7| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_checks_after_github -->|7| n_bkit_core_engine_shared_settings
@@ -546,11 +548,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_codex -->|7| n_bkit_core_engine_render_hosts
-  n_bkit_core_engine_install_modules_core -->|7| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_modules_opencode -->|7| n_bkit_core_engine_install_cloud_env
-  n_bkit_core_engine_install_template_copies -->|7| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_runtime -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
@@ -869,8 +869,8 @@ flowchart LR
   linkStyle 163 stroke:#59636eb3,stroke-width:3px
   linkStyle 164 stroke:#59636eb3,stroke-width:3px
   linkStyle 165 stroke:#59636eb3,stroke-width:3px
-  linkStyle 166 stroke:#59636e80,stroke-width:2px
-  linkStyle 167 stroke:#59636e80,stroke-width:2px
+  linkStyle 166 stroke:#59636eb3,stroke-width:3px
+  linkStyle 167 stroke:#59636eb3,stroke-width:3px
   linkStyle 168 stroke:#59636e80,stroke-width:2px
   linkStyle 169 stroke:#59636e80,stroke-width:2px
   linkStyle 170 stroke:#59636e80,stroke-width:2px
