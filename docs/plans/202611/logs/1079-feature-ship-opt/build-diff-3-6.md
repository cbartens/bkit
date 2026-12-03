diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
index e6fd179b5..e750f53d1 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
@@ -75,7 +75,7 @@ tools:
 7. Read the open issues, never their comments, in full pages until the tracker reports no next page. Assert that the count is below the page limit:
    - Issues: `mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })` → for each issue, `mcp__github__issue_read({ method: "get", owner: "{OWNER}", repo: "{REPO}", issue_number: {N} })` for title, labels, body, milestone, and `method: "get_sub_issues"` for children.
    - Repo labels → `mcp__github__list_label({ owner: "{OWNER}", repo: "{REPO}" })`. **If** the MCP call fails → fall back to `gh label list --json name --limit 500`.
-   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"` (fallback: the GitHub MCP has no milestone read).
+   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"`.
    - **If** `BOARD` is non-empty:
      - Board items → `mcp__github__projects_list({ method: "list_project_items", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })`.
      - Fields → `mcp__github__projects_list({ method: "list_project_fields", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })` → the numeric field id and option ids of the `Status`, priority, and size single-select fields, by name.
@@ -84,27 +84,29 @@ tools:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
      - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*`, from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
+     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
        - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
        - An existing single `next:*` stands unless `REPORT` corrects it.
+     - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
      - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
      - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
      - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
-     - NEVER the option named `Done`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
-     - **If** the issue is in progress or review with no workflow label → `Proposed`, not written.
+     - **If** the issue is in progress or review with no workflow label → `Proposed`.
+   - **Phase:** Use feature-wide evidence; child-only evidence never changes the feature. Keep later phases: a completed plan never downgrades one.
    - **Priority / size:** `REPORT` `Proposal`, then `Ranking Rules` and `Size Scale` applied to the body, labels, links, and in-flight neighbours.
+     - Size only leaf Tasks and Bugs; Area and Feature stay unsized.
      - **If** the set value differs from a `REPORT` value → overwrite it.
-     - **If** the set value differs from your own judgement only → `Proposed`, not written.
+     - **If** the set value differs from your own judgement only → `Proposed`.
    - **Milestone:** `REPORT`, then the parent's milestone when the child has none, then the milestone named in the body or title.
      - **If** the milestone is not open → `Unapplied`.
    - **Parent:** `REPORT`, then the parent named in the body, or the child listed in the parent body with no link.
    - **Blocked-by:** `REPORT`, then body prose (`blocked by #N`, `after #N`, `depends on #N`), then roadmap `Groupings` stating one item blocks another.
-     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`, not written.
+     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`.
 9. For each issue with a change, re-read the issue immediately before writing:
    - Build the writes from that read.
    - NEVER drop a value the read holds and this run does not change.
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 014e40925..b426ffbac 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -410,7 +410,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | `bkit-audit-failures` | Failures Triage | Open failure → reachable / already fixed / mis-framed / unconfirmed / repeat of a known defect. |
 | `bkit-audit-flakes` | Flake Triage | Pass-on-retry or fail-on-one-surface; the change that removes each. |
 | `bkit-audit-gates` | Gate Candidates | Detective sweeps → preventive gates, order, which stay audits. |
-| `bkit-audit-issues` | Issue Prioritisation | Size + priority per open tracker issue; two rules a later run re-applies identically; board membership, parent, milestone, blocked-by links. |
+| `bkit-audit-issues` | Issue Prioritisation | Priority per open tracker issue (two rules, or the local guide's six-role ranking), size for Tasks and Bugs only; board membership, parent, milestone, blocked-by links; standing `area`/`audit`/`manage` and guide records exempt from `next:*` readiness labels; Feature phase judged on feature-wide evidence. |
 | `bkit-audit-llm` | LLM Audit | Per model call — effect, stop on hostile input: prompts, tool bounds, output checks, job scope, limits, evals. |
 | `bkit-audit-logs` | Log Triage | Error-tracker stream + logs it misses — real issue, wrong level, failure that never arrived. |
 | `bkit-audit-models` | Model Audit | Call site = latest capable fit; model + fallbacks still live; one registry. |
@@ -434,7 +434,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS` and unresolved locators are left. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-knowledge` | Fold `docs/knowledge.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS`. An entry about upstream behaviour is never retracted from absence of local evidence. `OBSOLETE` appends same-`key` `SUPERSEDED`; `CONTRADICTED` appends the corrected lesson `ACTIVE`. Same locator and `summary` check / same-`key` repair. Same doc-sentence edit; implementation code is not. Same cross-ledger impact report. Same closing compact, on `knowledge`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-roadmap` | Rank next best steps from the board, both `Notes` blocks, `.bkit/issues.jsonl` and open deferrals / failures. When a tracker is wired, always names the next milestone and the next distinct umbrella; a child is included only when open, unblocked, and able to start now. Those containers stay visible and enter the list only by priority, one row each, action = those children. List length is `package.json` `bkit.prompts.roadmapNext` (positive integer; absent or invalid → 25). Due audits compete by priority (risk covered first, then how overdue) for at most 3 rows. The length hint sits in the generated `roadmap-status` header. The full workflow is the default recommendation. An item with no tracker issue (ledger row, due audit) gets a file-an-issue-first recommendation, shaped per `.bkit/trackers.md` § Issue shapes, when a tracker is wired. Rewrites only the `roadmap-analysis` block; bugs and deferrals it finds go under `Found Bugs` in its output for the caller to record. Appends no ledger rows; its one ledger write is a closing best-effort `bkit ledgers compact --ledger=issues` (`.bkit/jsonl.md` § Compaction), which removes superseded `feature` rows and adds none — `.bkit/issues.jsonl` has no updater of its own, and this is the utility that already folds it. |
-| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label, board status from the workflow label, priority and size, milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
+| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from the workflow label, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
 | `bkit-utility-compress-markdown` | Token-optimize a single markdown file; preserve 100 % load-bearing tokens. **Destructive** (overwrites target). |
 | `bkit-utility-update-documentation` | Sync every doc in `.agents/docs.md` with system state — drift cleanup across multiple plans. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. |
 
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index eeac8b0a2..aa18c7f56 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -275,7 +275,7 @@ While bkit's GitHub blocker check reads the issue body, include this block in B
 
 ## Rank and close issues
 
-Set priority and size separately in the tracker's fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-properties-home) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)
+Set priority and size separately in the tracker's fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-property) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)

<!-- prettier-ignore -->
 | Role | Priority |
 | --- | --- |
@@ -303,6 +303,40 @@ Substitute this local guide's actual tracker key and URL (`<GUIDE_KEY>` and `<GU
 
 Update this guide and every affected description together whenever a filing rule changes.
 
+## Linear walkthrough: filing to closure
+
+One feature, one blocked child and one audit finding, filed and closed without installed filing templates (no filing templates on the team). Do the shared actions first, then the Linear specifics.
+
+1. Create or reuse the Area parent, then create the feature under it. The feature is a Linear parent issue in one project with one project milestone.
+2. Create the blocked child task with the feature as its parent (`parentId`) and the same project milestone. Add the prerequisite under **Blocked by**, which shows **Blocks** on the prerequisite. Linear sets no issue type; use the `task` label.
+3. File the audit finding as a Task or Bug under its delivery feature (never under the audit), citing the audit and report with a plain reference.
+4. Size only the child task and the finding. Leave the feature and area unsized. Give each unstarted delivery issue one `next:*` label (Linear issue label): `next:build` for the settled feature, the finding and the child task by default, and `next:plan` only when a planning trigger applies (see Route and hand off work). The area and audit records take no `next:*` label.
+5. Check readiness before building: `bkit issues blocked-by` exits 0 (successfully) and prints `blockers` plus an `open` count. While `open` is greater than 0, `/bkit-build` refuses and stops; it is the workflow that rejects, not the verb.
+6. Move state: `/bkit-build` start sets the active state (`In Progress`, type started), the ship hand-off sets `In Review`, and the owner moves the issue to `Done` (type completed) after verifying acceptance. Close the feature only when every child is closed.
+
+Linear specifics:
+
+- Write labels and state in separate `save_issue` calls, labels first, because one missing name rejects the whole call.
+- Link order matters: create the prerequisite before the child that it blocks.
+- The default team has no `In Review` state; create it first or the hand-off is `Unapplied`.
+- On exit 80 or `tracker.done: false`, repeat the operation through the Linear MCP. For a supplied `commentFile` payload (supplied Markdown), post it byte-for-byte, with no edits. Keep the literal markers: `###### bkit:generated {hash}` (dropped on read, deduplicated by hash) and `###### bkit:ignore-earlier` (human-placed, drops earlier content, kept as written).
+
+## Jira walkthrough: filing to closure
+
+The same feature, blocked child and audit finding, without installed filing templates (no filing templates in the project).
+
+1. Create or reuse the Area, then the feature. Jira hierarchy limits decide the shape: a feature is an Epic, and a child Task or Bug sits under it with `parent: { key }`. Where the project hierarchy has no level for the child (only subtasks are child-only; any other work type can be a parent or a child, but the project's hierarchy levels decide which parent levels exist), use the permitted parent and work type fallback: keep the child directly under the Epic and drop the extra hierarchy level rather than inventing one.
+2. Set the delivery milestone as a release: `fixVersions: [{ name }]`, a version that already exists in the project. A rejected field is `Unapplied`; one `editJiraIssue` call per field.
+3. Link the blocker with `createJiraIssueLink` using link type `Blocks`: `inwardIssue` is the blocker and `outwardIssue` is the blocked child, so the child shows **is blocked by**.
+4. File the audit finding as a Task or Bug under the feature Epic, citing the audit and report. Jira has no standard size field, so size stays `Unapplied`. Give the feature, the blocked child and the finding one `next:*` label each: `next:build` by default, `next:plan` only when a planning trigger applies (see Route and hand off work). The Area and the standing audit record take no `next:*` label.
+5. Check readiness: `bkit issues blocked-by` exits 0 (successfully) and prints `blockers` and an `open` count read from the is-blocked-by links. While `open` is positive, `/bkit-build` refuses and stops.
+6. Move status by transition: list transitions, then `transitionJiraIssue` with the transition whose `to.name` is the target: `In Progress` at build start, `In Review` at hand-off, and `Done` by the owner after acceptance. If no offered transition reaches the target, report it `Unapplied`.
+
+Jira specifics:
+
+- Comments are stored as ADF and read back as Markdown with the same meaning, not the same bytes.
+- On exit 80 or `tracker.done: false`, repeat the operation through the Jira MCP. For a supplied `commentFile` payload (supplied Markdown), post it byte-for-byte. Keep the literal markers: `###### bkit:generated {hash}` (Jira HTML `<h6>bkit:generated {hash}</h6>`) and `###### bkit:ignore-earlier`.
+
 ## Practice behind these rules
 
 | Practice                                                                                  | Source                                                                                                                                                      |
@@ -490,7 +524,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 | `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
 | `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |
 
-**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the issue type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
+**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the work type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
 
 **Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:
 
@@ -576,7 +610,7 @@ For an authentication failure:
 - Labels: `getJiraIssue` returns them only with `view: "evidence"` (or `"full"`). `editJiraIssue` replaces the whole set. Jira creates a label on first use. Stored labels are case-sensitive, and JQL search is not.
 - Comments are posted as markdown, stored as Atlassian Document Format, and read back as markdown with the same meaning but not the same bytes (`-` bullets → `*`, `*em*` → `_em_`, extra blank lines; checkboxes and `> [!NOTE]` alerts come back escaped). One comment that Jira cannot express in markdown (a mention, an image, a panel) turns its whole page to HTML (`appliedContentFormat: "html"`), so reads by the engine and by the MCP fallback re-read that page one comment per call. A comment holds at most 32,767 characters, so the engine splits a longer one at line breaks into consecutive comments, each opening with `###### bkit:generated` and then `_(part i/n)_`.
 - Blockers use the native `Blocks` link. `createJiraIssueLink` reads backwards: `inwardIssue` = the blocker, and `outwardIssue` = the blocked issue.
-- No type labels exist: the issue type (Bug / Task / Story) carries the type.
+- No type labels exist: the work type (Bug / Task / Story) carries the type.
 
 <!-- prettier-ignore -->
 | Symptom | Fix |
diff --git a/.bkit/core/docs/templates/bkit-audit-issues.md b/.bkit/core/docs/templates/bkit-audit-issues.md
index 1de3261c7..fa2568bcd 100644
--- a/.bkit/core/docs/templates/bkit-audit-issues.md
+++ b/.bkit/core/docs/templates/bkit-audit-issues.md
@@ -73,6 +73,17 @@ Both rules are load-bearing. Rule 1 decides the band, and Rule 2 moves it one ba
 | Design | `Medium` | Layout, copy, icons, parity, accessibility, anything about how it looks or reads |
 | Everything else | `Low` | New features, test coverage, CI, and tooling, dependency debt, trackers, and milestones |
 
+**If** `Project Rules` links the local guide → rank each role as the guide's `Rank and close issues` section says, instead of by Rule 1 alone:
+
+<!-- prettier-ignore -->
+| Role | Priority |
+| --- | --- |
+| Area | By how early and how heavily core delivery depends on it |
+| Audit | By ongoing domain risk; its findings rank separately as delivery Tasks or Bugs |
+| Feature | Within its delivery milestone: required for the milestone objective, core capability or safeguard, supporting work, narrow improvement |
+| Task or Bug | Rules 1 and 2 |
+| Management thread | No priority |
+
 A defect label is a starting point, not the answer. Read the body, because presentation work and missing tests are often labelled as bugs. Record every override, because those rows are the most likely to be wrong. Name the label correction that matches the body (e.g., drop the defect label from presentation work).
 
 **Rule 2 — when it can be done:** in-flight neighbours move up, and lifecycle-later work moves down.
@@ -118,7 +129,13 @@ Size the work, not the issue body. A long evidence write-up can describe a one-f
 | `L` | Several packages, more than one client, or roughly a week |
 | `XL` | Milestone, full-product inventory, or subsystem not yet built |
 
-Never size a multi-client change as one. Size a standing or umbrella issue for one run, not for the series. Size a milestone for its contents.
+Only Tasks and Bugs, the leaf roles, take a size. Leave Area, Feature, Audit and Management issues unsized (no estimate), and size a milestone for its contents. Never size a multi-client change as one.
+
+### Readiness and Phase
+
+When `Project Rules` links the local guide `How to organise work in the tracker`, it governs roles and readiness. That guide exempts standing `area`, `audit` and `manage` records and the guide record itself from `next:*` readiness labels. Every other issue without a workflow label keeps one `next:*` label, and `next:build` is the default for a change with `Tasks` or settled single-PR work that meets no `/bkit-plan` trigger.
+
+Judge a Feature's phase on feature-wide evidence: its open and closed children, plan and milestone. Child-only evidence, such as one child's artifact, never changes the whole Feature.
 
 ### Pre-Flight / Dependencies
 
@@ -149,7 +166,8 @@ Never size a multi-client change as one. Size a standing or umbrella issue for o
   - For blocked-by, read all three sources: structured links (`Link API`), the body block the build gates on (e.g., GitHub `###### bkit:blocked-by start` / `end`), and body prose ("blocked by #N", "after #N").
   - Flag these:
     - (1) Parent: a child listed in the parent body with no link, or the reverse; an open child with a closed parent.
-      - **If** an open non-standing parent has all its children closed → put it in `Judgement Calls`.
+      - **If** an open non-standing parent has all its children closed → put it in `Judgement Calls`. A Feature closes only when every child is closed and its acceptance criteria hold; standing records stay open.
+      - **If** the local guide applies → also flag a Feature without one Area parent or without one delivery milestone, a child whose milestone differs from its Feature's, and an audit finding filed under the audit instead of under its delivery Feature.
     - (2) Milestone: a closed or past-due milestone with open issues; a body or title that names a milestone while the field is empty; a milestone that breaks how the repo assigns them, read from open and recently closed issues.
       - **If** there is no clear pattern → do not flag it.
     - (3) Blocked-by: a link in prose only; a structured link and a body block that disagree; a closed blocker still listed; a blocked issue in a ready or later lane while its blocker is open; an off-board blocker; a cycle.
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index 326158285..28901348b 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -1870,3 +1870,196 @@ describe("adopted tracker guide and audit ownership contracts (#1079)", () => {
     expect(promptsDoc).toContain("bkit-audit-generate");
   });
 });
+
+describe("tracker review and issues audit follow the six-role guide (#1079)", () => {
+  const utilityPath = path.resolve(".bkit/core/prompts/bkit-utility-update-tracker.md");
+  const issuesAuditPath = path.resolve(".bkit/core/docs/templates/bkit-audit-issues.md");
+  const instructionsPath = path.resolve(".bkit/instructions.md");
+
+  const read = (p: string): string => normalizeQuotes(fs.readFileSync(p, "utf-8"));
+
+  it("standing area audit manage and guide records have readiness exemptions", () => {
+    const utility = read(utilityPath);
+    const audit = read(issuesAuditPath);
+    const instructions = read(instructionsPath);
+    const exempt =
+      /`area`[\s\S]{0,40}`audit`[\s\S]{0,40}`manage`[\s\S]{0,300}(?:guide|exempt|except)|(?:exempt|except)[\s\S]{0,300}`area`[\s\S]{0,40}`audit`[\s\S]{0,40}`manage`/i;
+
+    expect(utility).toMatch(exempt);
+    expect(utility).toMatch(/standing[^\n]{0,200}`next:\*`|`next:\*`[^\n]{0,200}standing/i);
+    expect(audit).toMatch(exempt);
+    expect(audit).toMatch(/`next:\*`|`next:build`/);
+    expect(audit).toMatch(/How to organise work in the tracker|local guide/i);
+    expect(instructions).toMatch(
+      /\[tracker-next-labels\][^\n]*(?:`area`[\s\S]{0,40}`audit`[\s\S]{0,40}`manage`|standing)/i,
+    );
+    expect(utility).toMatch(/no `\/bkit-plan` trigger[^\n]{0,80}`next:build`/);
+    expect(audit).toMatch(/no `\/bkit-plan` trigger|settled single-PR/i);
+  });
+
+  it("only Task and Bug roles receive executable size estimates", () => {
+    const utility = read(utilityPath);
+    const audit = read(issuesAuditPath);
+    const sizeScale = audit.slice(audit.indexOf("### Size Scale"));
+
+    expect(sizeScale).toMatch(
+      /(?:only|leaf)[^\n]{0,120}Tasks?[^\n]{0,40}Bugs?|Tasks?(?: and |\/|, )Bugs?[^\n]{0,120}(?:only|leaf)/i,
+    );
+    expect(sizeScale).toMatch(/Area[\s\S]{0,200}Feature|Feature[\s\S]{0,200}Area/);
+    expect(sizeScale).toMatch(/Audits?[\s\S]{0,120}Management|Management[\s\S]{0,120}Audits?/i);
+    expect(sizeScale).toMatch(/(?:empty|no size|unsized|no estimate)/i);
+    expect(sizeScale).not.toContain("Size a standing or umbrella issue for one run");
+    expect(utility).toMatch(/(?:only|leaf)[^\n]{0,160}Tasks?[^\n]{0,40}Bugs?/i);
+    expect(utility).toMatch(
+      /size[^\n]{0,200}(?:Area|Feature)[^\n]{0,200}(?:empty|none|unsized|never)/i,
+    );
+  });
+
+  it("feature phase selection preserves later phases and child-only evidence", () => {
+    const utility = read(utilityPath);
+    const audit = read(issuesAuditPath);
+
+    expect(utility).toMatch(/feature-wide/i);
+    expect(utility).toMatch(/child-only/i);
+    expect(utility).toMatch(
+      /child[^\n]{0,200}(?:does not|never|cannot)[^\n]{0,120}(?:whole )?feature/i,
+    );
+    expect(utility).toMatch(
+      /(?:later|active) phase[^\n]{0,200}(?:preserve|keep|never (?:down|re)grade|not (?:down|re)grade)|(?:preserve|keep)[^\n]{0,120}(?:later|active) phase/i,
+    );
+    expect(utility).toMatch(/completed plan[^\n]{0,200}(?:later|downgrade|never)/i);
+    expect(audit).toMatch(/feature-wide/i);
+    expect(audit).toMatch(/child-only/i);
+  });
+
+  it("guide consultation preserves tracker utility mutation limits", () => {
+    const utility = read(utilityPath);
+
+    expect(utility).toContain(
+      "NEVER create, close, or reopen issues. NEVER comment on issues. NEVER create labels, milestones, or board fields.",
+    );
+    expect(utility).toContain("NEVER remove a parent or blocked-by link.");
+    expect(utility).toMatch(
+      /(?:local guide|How to organise work in the tracker)[^\n]{0,400}(?:does not|never|cannot|no)[^\n]{0,120}authori[sz]e[^\n]{0,240}(?:creat|clos)/i,
+    );
+    expect(utility).toMatch(
+      /(?:local guide|How to organise work in the tracker)[^\n]{0,500}(?:parent removal|remov\w+ (?:a |any )?parent)/i,
+    );
+  });
+});
+
+describe("Linear and Jira filing-to-closure walkthroughs (#1079)", () => {
+  const trackersPath = path.join(getBkitDocsRoot(), "trackers.md");
+
+  /** Body of the heading that names the provider's walkthrough, up to the next heading of the same or a higher level. */
+  function walkthroughSection(doc: string, provider: "Linear" | "Jira"): string {
+    const lines = normalizeQuotes(doc).split("\n");
+    const startIdx = lines.findIndex((l) =>
+      new RegExp(
+        `^#{2,5} .*\\b${provider}\\b.*walkthrough|^#{2,5} .*walkthrough.*\\b${provider}\\b`,
+        "i",
+      ).test(l),
+    );
+    if (startIdx === -1) return "";
+    const level = /^(#+)/.exec(lines[startIdx]!)![1]!.length;
+    const out = [lines[startIdx]!];
+    for (const line of lines.slice(startIdx + 1)) {
+      const m = /^(#+) /.exec(line);
+      if (m && m[1]!.length <= level) break;
+      out.push(line);
+    }
+    return out.join("\n");
+  }
+
+  it("Linear walkthrough uses the required blocker direction and workflow states", () => {
+    const section = walkthroughSection(fs.readFileSync(trackersPath, "utf-8"), "Linear");
+
+    expect(section).not.toBe("");
+    expect(section).toMatch(/feature/i);
+    expect(section).toMatch(/blocked child|blocked task/i);
+    expect(section).toMatch(/audit finding|finding/i);
+    expect(section).toMatch(/parent/i);
+    expect(section).toMatch(/project/i);
+    expect(section).toMatch(/milestone/i);
+    expect(section).toMatch(/Blocked by[\s\S]{0,200}Blocks|Blocks[\s\S]{0,200}Blocked by/);
+    expect(section).toMatch(/In Progress|started/);
+    expect(section).toMatch(/In Review/);
+    expect(section).toMatch(/Done|completed/);
+    expect(section).toMatch(
+      /without (?:installed )?(?:filing )?templates|no (?:installed )?(?:filing )?templates/i,
+    );
+  });
+
+  it("Jira walkthrough preserves hierarchy limits fields and workflow states", () => {
+    const section = walkthroughSection(fs.readFileSync(trackersPath, "utf-8"), "Jira");
+
+    expect(section).not.toBe("");
+    expect(section).toMatch(/feature/i);
+    expect(section).toMatch(/blocked child|blocked task/i);
+    expect(section).toMatch(/audit finding|finding/i);
+    expect(section).toMatch(/Epic/);
+    expect(section).toMatch(
+      /hierarch(?:y|ies)[\s\S]{0,200}(?:limit|level|fallback)|(?:limit|level|fallback)[\s\S]{0,200}hierarch(?:y|ies)/i,
+    );
+    expect(section).toMatch(/fix ?version|release/i);
+    expect(section).toMatch(/inwardIssue/);
+    expect(section).toMatch(/outwardIssue/);
+    expect(section).toMatch(/is blocked by/);
+    expect(section).toMatch(/transition/i);
+    expect(section).toMatch(/In Progress/);
+    expect(section).toMatch(/In Review/);
+    expect(section).toMatch(/Done/);
+    expect(section).toMatch(
+      /without (?:installed )?(?:filing )?templates|no (?:installed )?(?:filing )?templates/i,
+    );
+  });
+
+  it("provider walkthrough CLI rejects build while a prerequisite is open", () => {
+    const doc = fs.readFileSync(trackersPath, "utf-8");
+    for (const provider of ["Linear", "Jira"] as const) {
+      const section = walkthroughSection(doc, provider);
+      expect(section, provider).not.toBe("");
+      expect(section, provider).toContain("issues blocked-by");
+      expect(section, provider).toMatch(/`open`|open count/i);
+      expect(section, provider).toMatch(/exit(?:s)? (?:0|OK|successfully)|succe\w+/i);
+      expect(section, provider).toMatch(/\/bkit-build/);
+      expect(section, provider).toMatch(/refus\w+|stops?|rejects?/i);
+      expect(section, provider).toMatch(
+        /(?:open|positive|greater than 0|> ?0)[\s\S]{0,200}(?:refus|stop|reject)|(?:refus|stop|reject)[\s\S]{0,200}(?:open|positive|> ?0)/i,
+      );
+    }
+  });
+
+  it("tracker fallback preserves supplied Markdown and machine markers", () => {
+    const doc = fs.readFileSync(trackersPath, "utf-8");
+    for (const provider of ["Linear", "Jira"] as const) {
+      const section = walkthroughSection(doc, provider);
+      expect(section, provider).not.toBe("");
+      expect(section, provider).toMatch(/exit 80/);
+      expect(section, provider).toContain("tracker.done");
+      expect(section, provider).toMatch(/byte-for-byte/);
+      expect(section, provider).toContain("###### bkit:generated");
+      expect(section, provider).toContain("###### bkit:ignore-earlier");
+      expect(section, provider).toMatch(/commentFile|supplied (?:Markdown|payload)/);
+    }
+  });
+
+  it("Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule", () => {
+    const section = walkthroughSection(fs.readFileSync(trackersPath, "utf-8"), "Jira");
+
+    expect(section).not.toBe("");
+    expect(section).not.toMatch(/cannot parent/i);
+    expect(section).toMatch(/hierarchy level/i);
+  });
+
+  it("guide uses work type for Jira and links the Linear issue-property page", () => {
+    const doc = normalizeQuotes(fs.readFileSync(trackersPath, "utf-8"));
+    const section = walkthroughSection(doc, "Jira");
+
+    expect(section).not.toBe("");
+    expect(section).toMatch(/work type/i);
+    expect(doc).not.toMatch(/Jira has none, because the issue type/);
+    expect(doc).not.toContain("issue-properties-home");
+    expect(doc).toContain("https://linear.app/docs/issue-property)");
+  });
+});
diff --git a/.bkit/core/engine/commands/install/install.integration.test.ts b/.bkit/core/engine/commands/install/install.integration.test.ts
index dd10ed879..5d8bab4aa 100644
--- a/.bkit/core/engine/commands/install/install.integration.test.ts
+++ b/.bkit/core/engine/commands/install/install.integration.test.ts
@@ -406,10 +406,18 @@ describe("#507 — full install writes core/ and shared/, never a template or a
     expect(missing, "payload files the install did not write").toEqual([]);
 
     const templates = relFiles(getTemplatesRoot()).filter((rel) => !rel.startsWith("context"));
-    const writtenTemplates = templates.filter((rel) =>
-      fs.existsSync(path.join(tmpDir, remapTemplateDest(rel))),
-    );
+    const writtenTemplates = templates
+      .filter((rel) => rel !== "docs/areas.md")
+      .filter((rel) => fs.existsSync(path.join(tmpDir, remapTemplateDest(rel))));
     expect(writtenTemplates, "templates written into the repo").toEqual([]);
+    const installedStarter = path.join(tmpDir, ".bkit", "templates", "docs", "areas.md");
+    expect(fs.existsSync(installedStarter), "starter map under .bkit/templates").toBe(true);
+    const canonicalMap = fs.readFileSync(path.join(tmpDir, "docs", "areas.md"), "utf-8");
+    expect(canonicalMap, "docs/areas.md is the starter map, not a migrated map").toBe(
+      fs.readFileSync(path.join(getTemplatesRoot(), "docs", "areas.md"), "utf-8"),
+    );
+    expect(canonicalMap).toBe(fs.readFileSync(installedStarter, "utf-8"));
+    expect(canonicalMap).toMatch(/Starter document/);
     for (const rel of templates) {
       expect(fs.existsSync(path.join(tmpDir, ".bkit", "templates", rel)), rel).toBe(true);
     }
@@ -1762,3 +1770,118 @@ describe("#864 — project document starters and their index", () => {
     expect(combinedOutput(third)).toContain(".agents/docs.md");
   });
 });
+
+// ---------------------------------------------------------------------------
+// #1079 — the built package carries the tracker guide, the canonical area map
+// and the three renamed form starters, and keeps the project's own choices
+// ---------------------------------------------------------------------------
+
+describe("#1079 — built package footprint for the guide, area map and form starters", () => {
+  const builtCli = path.resolve(
+    path.dirname(new URL(import.meta.url).pathname),
+    "../../../../../dist/cli.js",
+  );
+  const FORMS = ["bkit-bug.yml", "bkit-feature.yml", "bkit-task.yml"];
+
+  function run(...args: string[]) {
+    return spawnSync(process.execPath, [builtCli, ...args], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env: { ...process.env, NODE_NO_WARNINGS: "1" },
+      timeout: 120_000,
+    });
+  }
+
+  function seedConsumer(): void {
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+  }
+
+  const read = (rel: string): string => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
+  const exists = (rel: string): boolean => fs.existsSync(path.join(tmpDir, rel));
+
+  it("built package installs the guide canonical map and three renamed form starters", () => {
+    expect(fs.existsSync(builtCli), `${builtCli} missing; run pnpm build`).toBe(true);
+    seedConsumer();
+    const r = run("install", "--claude", "--cursor");
+    expect(r.status, combinedOutput(r)).toBe(0);
+
+    expect(read(".bkit/trackers.md")).toContain("How to organise work in the tracker");
+    expect(exists("docs/areas.md")).toBe(true);
+    expect(exists("docs/components.md")).toBe(false);
+    expect(exists(".bkit/templates/docs/areas.md")).toBe(true);
+    expect(exists(".bkit/templates/docs/components.md")).toBe(false);
+
+    const formDir = path.join(tmpDir, ".bkit", "templates", ".github", "ISSUE_TEMPLATE");
+    expect(fs.readdirSync(formDir).sort()).toEqual(FORMS);
+    for (const form of FORMS) {
+      expect(fs.readFileSync(path.join(formDir, form), "utf-8"), form).toMatch(/^name:/m);
+    }
+
+    const check = run("check");
+    expect(check.status, combinedOutput(check)).toBe(0);
+  });
+
+  it("built package upgrade preserves customised maps and form copies", () => {
+    expect(fs.existsSync(builtCli), `${builtCli} missing; run pnpm build`).toBe(true);
+    seedConsumer();
+    expect(run("install", "--claude", "--cursor").status).toBe(0);
+
+    // A project that still keeps its map under the retired name, plus its own form copy.
+    const customMap = "# Areas\n\nOur own responsibility map, written by the team.\n";
+    fs.rmSync(path.join(tmpDir, "docs", "areas.md"), { force: true });
+    fs.writeFileSync(path.join(tmpDir, "docs", "components.md"), customMap, "utf-8");
+    const customForm = "name: Our own feature form\ndescription: kept by the team\nbody: []\n";
+    fs.mkdirSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml"),
+      customForm,
+      "utf-8",
+    );
+
+    const up = run("upgrade");
+    expect(up.status, combinedOutput(up)).toBe(0);
+
+    expect(read("docs/areas.md")).toContain("Our own responsibility map, written by the team.");
+    expect(read(".github/ISSUE_TEMPLATE/bkit-feature.yml")).toBe(customForm);
+    const formDir = path.join(tmpDir, ".bkit", "templates", ".github", "ISSUE_TEMPLATE");
+    expect(fs.readdirSync(formDir).sort()).toEqual(FORMS);
+  });
+
+  it("built package reinstall preserves host tracker and guide choices", () => {
+    expect(fs.existsSync(builtCli), `${builtCli} missing; run pnpm build`).toBe(true);
+    seedConsumer();
+    expect(run("install", "--claude", "--tracker=linear").status).toBe(0);
+
+    const rulesPath = path.join(tmpDir, ".agents", "rules.md");
+    const pointer =
+      "\n- **Tracker guide:** Follow the local `How to organise work in the tracker` issue.\n";
+    fs.appendFileSync(rulesPath, pointer, "utf-8");
+    const areas = "# Areas\n\nOur chosen areas stay as written.\n";
+    fs.writeFileSync(path.join(tmpDir, "docs", "areas.md"), areas, "utf-8");
+    const rowsBefore = read(".agents/docs.md")
+      .split("\n")
+      .filter((line) => line.startsWith("| `docs/areas.md` |")).length;
+
+    const again = run("install", "--claude");
+    expect(again.status, combinedOutput(again)).toBe(0);
+
+    const pkg = JSON.parse(read("package.json")) as { bkit: { tracker: { default?: string } } };
+    expect(pkg.bkit.tracker.default).toBe("linear");
+    expect(read(".agents/rules.md").split(pointer).length - 1).toBe(1);
+    expect(read("docs/areas.md")).toBe(areas);
+    expect(exists("docs/components.md")).toBe(false);
+    const rowsAfter = read(".agents/docs.md")
+      .split("\n")
+      .filter((line) => line.startsWith("| `docs/areas.md` |")).length;
+    expect(rowsAfter).toBe(Math.max(rowsBefore, 1));
+    expect(rowsAfter).toBeLessThanOrEqual(1);
+
+    const check = run("check");
+    expect(check.status, combinedOutput(check)).toBe(0);
+  });
+});
diff --git a/.bkit/core/engine/install/project-docs.test.ts b/.bkit/core/engine/install/project-docs.test.ts
index 275622a22..2a6a55679 100644
--- a/.bkit/core/engine/install/project-docs.test.ts
+++ b/.bkit/core/engine/install/project-docs.test.ts
@@ -16,6 +16,7 @@ import {
   legacyStarterTopic,
   projectDocRow,
   syncProjectDocs,
+  type AreaMapMigrationReport,
   type ProjectDocTopic,
 } from "./project-docs";
 
@@ -820,16 +821,6 @@ interface AreaMapMigrationOptions {
   failAtStep?: "after-dest" | "after-link" | "before-delete";
 }
 
-interface AreaMapMigrationReport {
-  outcome: "migrated" | "preserved" | "starter-created" | "conflict" | "unsafe" | "incomplete";
-  written: string[];
-  deleted: string[];
-  linksUpdated: string[];
-  registered: boolean;
-  conflicts: string[];
-  errors: string[];
-}
-
 type SyncAreaMapFn = (root: string, opts: AreaMapMigrationOptions) => AreaMapMigrationReport;
 
 const projectDocsExports: Record<string, unknown> = projectDocsModule;
diff --git a/.bkit/core/engine/install/project-docs.ts b/.bkit/core/engine/install/project-docs.ts
index 3b1ad3b0e..3ec1b81c4 100644
--- a/.bkit/core/engine/install/project-docs.ts
+++ b/.bkit/core/engine/install/project-docs.ts
@@ -11,6 +11,7 @@
 import * as crypto from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { spawnSync } from "node:child_process";
 import { LOG_PREFIX } from "../shared/log-prefix.js";
 import { getTemplatesRoot } from "../shared/package-roots.js";
 import { findLineAnchoredMarkers, stripManagedWrapper } from "./managed-block.js";
@@ -691,6 +692,7 @@ export interface AreaMapMigrationReport {
   registered: boolean;
   conflicts: string[];
   errors: string[];
+  skipped: string[];
 }
 
 const OLD_AREA_MAP_PATH = "docs/components.md";
@@ -915,11 +917,36 @@ function isRevisionPinnedRef(rev: string): boolean {
   return false;
 }
 
-function rewriteMapHref(fromRel: string, href: string): string | null {
+function parseRepoSlug(url: string): string | null {
+  const m =
+    /^(?:[a-z+]+:\/\/(?:[^@/]+@)?[^/:]+(?::\d+)?\/|[^@/\s]+@[^:/\s]+:)([^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/i.exec(
+      url.trim(),
+    );
+  return m ? m[1]!.toLowerCase() : null;
+}
+
+function readOriginSlug(root: string): string | null {
+  const res = spawnSync("git", ["config", "--get", "remote.origin.url"], {
+    cwd: root,
+    encoding: "utf-8",
+  });
+  if (res.status === 0 && res.stdout.trim() !== "") return parseRepoSlug(res.stdout);
+  try {
+    const cfg = fs.readFileSync(path.join(root, ".git", "config"), "utf-8");
+    const sec = /\[remote "origin"\]([^[]*)/.exec(cfg);
+    const url = sec ? /^\s*url\s*=\s*(.+)$/m.exec(sec[1]!) : null;
+    return url ? parseRepoSlug(url[1]!) : null;
+  } catch {
+    return null;
+  }
+}
+
+function rewriteMapHref(fromRel: string, href: string, ownSlug: string | null): string | null {
   const remoteMatch =
-    /^(https?:\/\/[^/]+\/[^/]+\/[^/]+\/(?:blob|tree)\/)([^/]+)\/docs\/components\.md$/.exec(href);
+    /^(https?:\/\/[^/]+\/([^/]+\/[^/]+)\/(?:blob|tree)\/)([^/]+)\/docs\/components\.md$/.exec(href);
   if (remoteMatch) {
-    const [, prefix, rev] = remoteMatch;
+    const [, prefix, slug, rev] = remoteMatch;
+    if (ownSlug === null || slug!.toLowerCase() !== ownSlug) return null;
     if (isRevisionPinnedRef(rev!)) return null;
     return `${prefix}${rev}/docs/areas.md`;
   }
@@ -934,6 +961,7 @@ function rewriteMapHref(fromRel: string, href: string): string | null {
 function rewriteMarkdownLinksToAreaMap(
   rel: string,
   content: string,
+  ownSlug: string | null,
 ): { updated: string; referencedFragments: string[] } | null {
   const eol = content.includes("\r\n") ? "\r\n" : "\n";
   const lines = content.replace(/\r\n?/g, "\n").split("\n");
@@ -954,7 +982,7 @@ function rewriteMarkdownLinksToAreaMap(
     let out = line.replace(
       /(\[[^\]]*\]\(\s*<?)([^)\s>#]+)(#[^)\s>]*)?(>?(?:\s+"[^"]*")?\s*\))/g,
       (full, pre: string, href: string, frag: string | undefined, post: string) => {
-        const nextHref = rewriteMapHref(rel, href);
+        const nextHref = rewriteMapHref(rel, href, ownSlug);
         if (nextHref === null) return full;
         changed = true;
         if (frag && frag.length > 1) referencedFragments.push(frag.slice(1));
@@ -964,7 +992,7 @@ function rewriteMarkdownLinksToAreaMap(
     out = out.replace(
       /^(\s*\[[^\]]+\]:\s*<?)([^\s>#]+)(#[^\s>]*)?(>?(?:\s+"[^"]*")?\s*)$/,
       (full, pre: string, href: string, frag: string | undefined, post: string) => {
-        const nextHref = rewriteMapHref(rel, href);
+        const nextHref = rewriteMapHref(rel, href, ownSlug);
         if (nextHref === null) return full;
         changed = true;
         if (frag && frag.length > 1) referencedFragments.push(frag.slice(1));
@@ -978,7 +1006,7 @@ function rewriteMarkdownLinksToAreaMap(
   return { updated: nextLines.join(eol), referencedFragments };
 }
 
-function listConsumerMarkdownFiles(root: string): string[] {
+function listConsumerMarkdownFiles(root: string, skipped: string[]): string[] {
   const skip = new Set<string>(LINK_SCAN_SKIP_DIRS);
   const out: string[] = [];
   const walk = (sub: string): void => {
@@ -990,8 +1018,11 @@ function listConsumerMarkdownFiles(root: string): string[] {
       return;
     }
     for (const ent of entries) {
-      if (ent.isSymbolicLink()) continue;
       const rel = sub === "" ? ent.name : `${sub}/${ent.name}`;
+      if (ent.isSymbolicLink()) {
+        if (ent.name.endsWith(".md")) skipped.push(rel);
+        continue;
+      }
       if (ent.isDirectory()) {
         if (!skip.has(ent.name)) walk(rel);
       } else if (ent.isFile() && ent.name.endsWith(".md")) {
@@ -1003,6 +1034,7 @@ function listConsumerMarkdownFiles(root: string): string[] {
           continue;
         }
         if (inspectRepoFile(root, rel) === "regular") out.push(rel);
+        else skipped.push(rel);
       }
     }
   };
@@ -1094,6 +1126,7 @@ export function syncAreaMap(root: string, opts: AreaMapMigrationOptions): AreaMa
     registered: false,
     conflicts: [],
     errors: [],
+    skipped: [],
   };
   const tag = opts.dryRun ? "[dry-run] " : "";
 
@@ -1161,19 +1194,26 @@ export function syncAreaMap(root: string, opts: AreaMapMigrationOptions): AreaMa
 
   const linkWrites: Array<{ rel: string; content: string }> = [];
   const referencedFragments = new Set<string>();
-  for (const rel of listConsumerMarkdownFiles(root)) {
+  const ownSlug = readOriginSlug(root);
+  for (const rel of listConsumerMarkdownFiles(root, report.skipped)) {
     try {
       const content = fs.readFileSync(path.join(root, rel), "utf-8");
-      const rewritten = rewriteMarkdownLinksToAreaMap(rel, content);
+      const rewritten = rewriteMarkdownLinksToAreaMap(rel, content, ownSlug);
       if (rewritten !== null) {
         expectedHashes.set(rel, sha256Text(content));
         linkWrites.push({ rel, content: rewritten.updated });
         for (const frag of rewritten.referencedFragments) referencedFragments.add(frag);
       }
     } catch {
-      // Skip unreadable unrelated files during link scan.
+      report.skipped.push(rel);
     }
   }
+  report.skipped.sort();
+  if (report.skipped.length > 0) {
+    console.warn(
+      `${LOG_PREFIX} ${tag}area migration skipped ${report.skipped.length} Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to ${OLD_AREA_MAP_PATH}: ${report.skipped.join(", ")}`,
+    );
+  }
 
   let plannedOutcome: AreaMapMigrationReport["outcome"];
   let destContent: string | null = null;
diff --git a/.bkit/core/prompts/bkit-utility-update-tracker.md b/.bkit/core/prompts/bkit-utility-update-tracker.md
index d9936e7c8..aed09e9aa 100644
--- a/.bkit/core/prompts/bkit-utility-update-tracker.md
+++ b/.bkit/core/prompts/bkit-utility-update-tracker.md
@@ -103,7 +103,7 @@ autoCompactWindow: 300000
    <!-- bkit:tracker github start -->
    - Issues: `mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })` → for each issue, `mcp__github__issue_read({ method: "get", owner: "{OWNER}", repo: "{REPO}", issue_number: {N} })` for title, labels, body, milestone, and `method: "get_sub_issues"` for children.
    - Repo labels → `mcp__github__list_label({ owner: "{OWNER}", repo: "{REPO}" })`. **If** the MCP call fails → fall back to `gh label list --json name --limit 500`.
-   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"` (fallback: the GitHub MCP has no milestone read).
+   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"`.
    - **If** `BOARD` is non-empty:
      - Board items → `mcp__github__projects_list({ method: "list_project_items", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })`.
      - Fields → `mcp__github__projects_list({ method: "list_project_fields", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })` → the numeric field id and option ids of the `Status`, priority, and size single-select fields, by name.
@@ -123,9 +123,10 @@ autoCompactWindow: 300000
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
      - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*`, from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
+     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
        - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
        - An existing single `next:*` stands unless `REPORT` corrects it.
+     - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
@@ -133,7 +134,6 @@ autoCompactWindow: 300000
      - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
      - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
      - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
-     - NEVER the option named `Done`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
      <!-- bkit:tracker github end -->
@@ -147,17 +147,18 @@ autoCompactWindow: 300000
      - **If** a workflow label is present → `{PROGRESS_STATE}`.
      - **If** `bkit:merged` is present → `{REVIEW_STATE}`.
      - **If** no offered transition reaches it → `Unapplied`.
-     - NEVER a status of category `done`.
      <!-- bkit:tracker jira end -->
-     - **If** the issue is in progress or review with no workflow label → `Proposed`, not written.
+     - **If** the issue is in progress or review with no workflow label → `Proposed`.
+   - **Phase:** Use feature-wide evidence; child-only evidence never changes the feature. Keep later phases: a completed plan never downgrades one.
    - **Priority / size:** `REPORT` `Proposal`, then `Ranking Rules` and `Size Scale` applied to the body, labels, links, and in-flight neighbours.
+     - Size only leaf Tasks and Bugs; Area and Feature stay unsized.
      - **If** the set value differs from a `REPORT` value → overwrite it.
-     - **If** the set value differs from your own judgement only → `Proposed`, not written.
+     - **If** the set value differs from your own judgement only → `Proposed`.
    - **Milestone:** `REPORT`, then the parent's milestone when the child has none, then the milestone named in the body or title.
      - **If** the milestone is not open<!-- bkit:tracker github start --><!-- bkit:tracker github end --><!-- bkit:tracker linear start -->, lies outside the issue's project, or the issue has no project<!-- bkit:tracker linear end --><!-- bkit:tracker jira start --><!-- bkit:tracker jira end --><!-- bkit:tracker false start --><!-- bkit:tracker false end --> → `Unapplied`.
    - **Parent:** `REPORT`, then the parent named in the body, or the child listed in the parent body with no link.
    - **Blocked-by:** `REPORT`, then body prose (`blocked by #N`, `after #N`, `depends on #N`), then roadmap `Groupings` stating one item blocks another.
-     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`, not written.
+     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`.
 9. For each issue with a change, re-read the issue immediately before writing:
    - Build the writes from that read.
    - NEVER drop a value the read holds and this run does not change.
@@ -174,7 +175,7 @@ autoCompactWindow: 300000
    <!-- bkit:tracker linear start -->
    - One `mcp__linear__save_issue({ id: "{ISSUE_ID}", ... })` carrying only the changed fields:
      - `title`
-     - Change labels with `addLabels` and `removeLabels`, NEVER `labels`. `labels` replaces the issue's whole label set.
+     - Change labels with `addLabels` and `removeLabels`, NEVER `labels`.
      - `state` (state name)
      - `priority` (`Urgent|High|Medium|Low` = 1-4)
      - `estimate` (`XS|S|M|L|XL` = 1, 2, 3, 5, 8)
@@ -184,12 +185,11 @@ autoCompactWindow: 300000
    <!-- bkit:tracker linear end -->
    <!-- bkit:tracker jira start -->
    - Title, labels → `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{key}", fields: { summary, labels: [full set] } })` with only the changed fields:
-     - `labels` replaces the set, so pass the re-read set plus this run's changes.
      - Skip type labels: the issue type carries the type.
    - Priority, parent, milestone → one `mcp__jira__editJiraIssue` per field (one rejected field rejects the whole call): `priority: { name }` (`Urgent|High|Medium|Low` = `Highest|High|Medium|Low`), `parent: { key }`, `fixVersions: [{ name }]` (a version in the issue's project).
      - **If** a field is rejected → `Unapplied`.
    - Status → `mcp__jira__executeRead({ cloudId: "{TRACKER_SITE}", name: "listJiraIssueTransitions", inputs: { issueIdOrKey: "{key}" } })` → transition whose `to.name` = target → `mcp__jira__transitionJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{key}", transitionId })`.
-   - Blocked-by → `mcp__jira__executeWrite({ cloudId: "{TRACKER_SITE}", name: "createJiraIssueLink", inputs: { linkType: "Blocks", inwardIssue: "{blocker key}", outwardIssue: "{key}" } })`, where `inwardIssue` is the blocker.
+   - Blocked-by → `mcp__jira__executeWrite({ cloudId: "{TRACKER_SITE}", name: "createJiraIssueLink", inputs: { linkType: "Blocks", inwardIssue: "{blocker key}", outwardIssue: "{key}" } })`.
    - Size → `Unapplied`: Jira has no standard size field.
    <!-- bkit:tracker jira end -->
    - **If** a write fails → retry it once after 5s.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 926106f6e..ae9d67833 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -26,3 +26,7 @@
 {"schema":3,"ts":1795583314477,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"2fa3c402b5dd5e8b6637a36a686dfad63d87b394"},"recurrenceCount":36,"lastConfirmed":1795583314477}
 {"schema":3,"ts":1796176703769,"kind":"friction","key":"1079-plan-current-tasks-currency-duplicate-hunks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-current"},"references":["1079-feature-ship-opt","1079",".bkit/core/engine/commands/workflow/tasks.ts"],"category":"agent-rework","scope":"bkit-repo","severity":"MEDIUM","summary":"bkit tasks currency duplicates shared-file diff hunks per task across 13-task plans, stalling bkit-build-plan-current past the 20-minute helper window.","description":"In /bkit-build Step 5 on #1079 (13 tasks, 1058 landed commits since baseSha), bkit tasks currency emitted 22,698 lines because shared paths like .bkit/core/.bkit/trackers.md and docs/testing.md repeated their full diff hunks for every referencing task, leaving plan-current-1079 at Verdict: PENDING after 20 minutes and requiring one retry with per-unique-path diffs.","remediation":"Deduplicate shared-path diff hunks once per unique file in bkit tasks currency output and reference them by path from each matching task entry.","status":"OPEN"}
 {"schema":3,"ts":1796251684204,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"updates in-tree map links and registers one canonical index row\", `.bkit/core/engine/install/project-docs.test.ts` \"rejects symlink escape unreadable and concurrently changed migration inputs\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a4ab502607abb760c9e038e8e277c3fa170d3184"},"recurrenceCount":1}
+{"schema":3,"ts":1796263976970,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"eae5b410f280a8f9f6d25f26440a5237957382a1"},"recurrenceCount":2,"lastConfirmed":1796263976970}
+{"schema":3,"ts":1796264402914,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":4,"lastConfirmed":1796264402914}
+{"schema":3,"ts":1796264926435,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":5,"lastConfirmed":1796264926435}
+{"schema":3,"ts":1796267339642,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":6,"lastConfirmed":1796267339642}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 4c6b601b6..a653cd3f5 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12411,7 +12411,7 @@ Read the `docs/roadmap.md` `roadmap-analysis` block, and hold its `Next Containe
 Read the open issues, never their comments, in full pages until the tracker reports no next page. Assert that the count is below the page limit:
 [command-output; tracker-mcps] Issues: `mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })` → for each issue, `mcp__github__issue_read({ method: "get", owner: "{OWNER}", repo: "{REPO}", issue_number: {N} })` for title, labels, body, milestone, and `method: "get_sub_issues"` for children.
 Repo labels → `mcp__github__list_label({ owner: "{OWNER}", repo: "{REPO}" })`. **If** the MCP call fails → fall back to `gh label list --json name --limit 500`.
-Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"` (fallback: the GitHub MCP has no milestone read).
+Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"`.
 **If** `BOARD` is non-empty:
 Board items → `mcp__github__projects_list({ method: "list_project_items", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })`.
 Fields → `mcp__github__projects_list({ method: "list_project_fields", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })` → the numeric field id and option ids of the `Status`, priority, and size single-select fields, by name.
@@ -12426,16 +12426,16 @@ For each issue, build target values from the sources in the order listed. The fi
 [tracker-issue-settings] **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
 **Labels:**
 **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-[tracker-next-labels] **Else** → exactly one `next:*`, from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
+[tracker-next-labels] **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
 Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
 An existing single `next:*` stands unless `REPORT` corrects it.
+The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
 **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
 **If** a label is not in the repo or team labels → `Unapplied`.
 **Status:**
 **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
 **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
 **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
-NEVER the option named `Done`.
 **If** `BOARD` is empty → `Unapplied` once.
 **If** the target option is not on the board → `Unapplied`.
 **If** a workflow label is present → `{PROGRESS_STATE}`.
@@ -12443,16 +12443,17 @@ NEVER the option named `Done`.
 **If** the target state is not in the team states → `Unapplied`.
 NEVER a state of type `completed|canceled|duplicate`.
 **If** no offered transition reaches it → `Unapplied`.
-NEVER a status of category `done`.
-**If** the issue is in progress or review with no workflow label → `Proposed`, not written.
+**If** the issue is in progress or review with no workflow label → `Proposed`.
+**Phase:** Use feature-wide evidence; child-only evidence never changes the feature. Keep later phases: a completed plan never downgrades one.
 [tracker-issue-settings] **Priority / size:** `REPORT` `Proposal`, then `Ranking Rules` and `Size Scale` applied to the body, labels, links, and in-flight neighbours.
+Size only leaf Tasks and Bugs; Area and Feature stay unsized.
 **If** the set value differs from a `REPORT` value → overwrite it.
-**If** the set value differs from your own judgement only → `Proposed`, not written.
+**If** the set value differs from your own judgement only → `Proposed`.
 **Milestone:** `REPORT`, then the parent's milestone when the child has none, then the milestone named in the body or title.
 **If** the milestone is not open<!-- bkit:tracker github start --><!-- bkit:tracker github end --><!-- bkit:tracker linear start -->, lies outside the issue's project, or the issue has no project<!-- bkit:tracker linear end --><!-- bkit:tracker jira start --><!-- bkit:tracker jira end --><!-- bkit:tracker false start --><!-- bkit:tracker false end --> → `Unapplied`.
 **Parent:** `REPORT`, then the parent named in the body, or the child listed in the parent body with no link.
 [tracker-issue-settings] **Blocked-by:** `REPORT`, then body prose (`blocked by #N`, `after #N`, `depends on #N`), then roadmap `Groupings` stating one item blocks another.
-**If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`, not written.
+**If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`.
 [read-files-first; other-parallel-agents] For each issue with a change, re-read the issue immediately before writing:
 Build the writes from that read.
 NEVER drop a value the read holds and this run does not change.
@@ -12466,7 +12467,7 @@ Hold the numeric item `id` from `list_project_items` with `query: "{N}"` as `ITE
 For each of status, priority, size, update the field with `mcp__github__projects_write({ method: "update_project_item", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER}, item_id: {ITEM_ID}, updated_field: { id: {FIELD_ID}, value: "{OPTION_ID}" } })`, where `value` = the option id, never the option name.
 One `mcp__linear__save_issue({ id: "{ISSUE_ID}", ... })` carrying only the changed fields:
 `title`
-Change labels with `addLabels` and `removeLabels`, NEVER `labels`. `labels` replaces the issue's whole label set.
+Change labels with `addLabels` and `removeLabels`, NEVER `labels`.
 `state` (state name)
 `priority` (`Urgent|High|Medium|Low` = 1-4)
 `estimate` (`XS|S|M|L|XL` = 1, 2, 3, 5, 8)
@@ -12474,12 +12475,11 @@ Change labels with `addLabels` and `removeLabels`, NEVER `labels`. `labels` repl
 `parentId`
 `blockedBy`
 Title, labels → `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{key}", fields: { summary, labels: [full set] } })` with only the changed fields:
-`labels` replaces the set, so pass the re-read set plus this run's changes.
 Skip type labels: the issue type carries the type.
 Priority, parent, milestone → one `mcp__jira__editJiraIssue` per field (one rejected field rejects the whole call): `priority: { name }` (`Urgent|High|Medium|Low` = `Highest|High|Medium|Low`), `parent: { key }`, `fixVersions: [{ name }]` (a version in the issue's project).
 **If** a field is rejected → `Unapplied`.
 Status → `mcp__jira__executeRead({ cloudId: "{TRACKER_SITE}", name: "listJiraIssueTransitions", inputs: { issueIdOrKey: "{key}" } })` → transition whose `to.name` = target → `mcp__jira__transitionJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{key}", transitionId })`.
-Blocked-by → `mcp__jira__executeWrite({ cloudId: "{TRACKER_SITE}", name: "createJiraIssueLink", inputs: { linkType: "Blocks", inwardIssue: "{blocker key}", outwardIssue: "{key}" } })`, where `inwardIssue` is the blocker.
+Blocked-by → `mcp__jira__executeWrite({ cloudId: "{TRACKER_SITE}", name: "createJiraIssueLink", inputs: { linkType: "Blocks", inwardIssue: "{blocker key}", outwardIssue: "{key}" } })`.
 Size → `Unapplied`: Jira has no standard size field.
 [polls-loops] **If** it still fails → `Unapplied`.
 **Else** → re-read the issue.
@@ -14479,6 +14479,7 @@ Order the issues inside each band. Tracker fields do not store order.
 Propose a size and a priority for each issue. This run does not write them.
 Record a finding for board membership, a parent, a milestone or a blocked-by link that is missing, stale or contradicting.
 **Rule 1 — what kind of work it is:** security issues come first, then error fixing, then design issues, then everything else.
+**If** `Project Rules` links the local guide → rank each role as the guide's `Rank and close issues` section says, instead of by Rule 1 alone:
 **Rule 2 — when it can be done:** in-flight neighbours move up, and lifecycle-later work moves down.
 **Blockers:** a blocker takes the band of what it blocks, when that band is higher than its own. A non-security blocker of an `Urgent` issue stops at `High`, and goes first in the `High` order (Step 8).
 Non-security work does not reach `Urgent`, however hot. No up-move and no blocker lifts it past `High`. The exception: a defect that loses or silently corrupts user data may be `Urgent`.
@@ -14498,7 +14499,8 @@ A `CRITICAL`-`LOW` finding in another audit does not set priority; the two rules
 For blocked-by, read all three sources: structured links (`Link API`), the body block the build gates on (e.g., GitHub `###### bkit:blocked-by start` / `end`), and body prose ("blocked by #N", "after #N").
 Flag these:
 (1) Parent: a child listed in the parent body with no link, or the reverse; an open child with a closed parent.
-**If** an open non-standing parent has all its children closed → put it in `Judgement Calls`.
+**If** an open non-standing parent has all its children closed → put it in `Judgement Calls`. A Feature closes only when every child is closed and its acceptance criteria hold; standing records stay open.
+**If** the local guide applies → also flag a Feature without one Area parent or without one delivery milestone, a child whose milestone differs from its Feature's, and an audit finding filed under the audit instead of under its delivery Feature.
 (2) Milestone: a closed or past-due milestone with open issues; a body or title that names a milestone while the field is empty; a milestone that breaks how the repo assigns them, read from open and recently closed issues.
 **If** there is no clear pattern → do not flag it.
 (3) Blocked-by: a link in prose only; a structured link and a body block that disagree; a closed blocker still listed; a blocked issue in a ready or later lane while its blocker is open; an off-board blocker; a cycle.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 097d13d53..8d9bff73d 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -410,7 +410,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | `bkit-audit-failures` | Failures Triage | Open failure → reachable / already fixed / mis-framed / unconfirmed / repeat of a known defect. |
 | `bkit-audit-flakes` | Flake Triage | Pass-on-retry or fail-on-one-surface; the change that removes each. |
 | `bkit-audit-gates` | Gate Candidates | Detective sweeps → preventive gates, order, which stay audits. |
-| `bkit-audit-issues` | Issue Prioritisation | Size + priority per open tracker issue; two rules a later run re-applies identically; board membership, parent, milestone, blocked-by links. |
+| `bkit-audit-issues` | Issue Prioritisation | Priority per open tracker issue (two rules, or the local guide's six-role ranking), size for Tasks and Bugs only; board membership, parent, milestone, blocked-by links; standing `area`/`audit`/`manage` and guide records exempt from `next:*` readiness labels; Feature phase judged on feature-wide evidence. |
 | `bkit-audit-llm` | LLM Audit | Per model call — effect, stop on hostile input: prompts, tool bounds, output checks, job scope, limits, evals. |
 | `bkit-audit-logs` | Log Triage | Error-tracker stream + logs it misses — real issue, wrong level, failure that never arrived. |
 | `bkit-audit-models` | Model Audit | Call site = latest capable fit; model + fallbacks still live; one registry. |
@@ -434,7 +434,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS` and unresolved locators are left. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-knowledge` | Fold `docs/knowledge.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS`. An entry about upstream behaviour is never retracted from absence of local evidence. `OBSOLETE` appends same-`key` `SUPERSEDED`; `CONTRADICTED` appends the corrected lesson `ACTIVE`. Same locator and `summary` check / same-`key` repair. Same doc-sentence edit; implementation code is not. Same cross-ledger impact report. Same closing compact, on `knowledge`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-roadmap` | Rank next best steps from the board, both `Notes` blocks, `.bkit/issues.jsonl` and open deferrals / failures. When a tracker is wired, always names the next milestone and the next distinct umbrella; a child is included only when open, unblocked, and able to start now. Those containers stay visible and enter the list only by priority, one row each, action = those children. List length is `package.json` `bkit.prompts.roadmapNext` (positive integer; absent or invalid → 25). Due audits compete by priority (risk covered first, then how overdue) for at most 3 rows. The length hint sits in the generated `roadmap-status` header. The full workflow is the default recommendation. An item with no tracker issue (ledger row, due audit) gets a file-an-issue-first recommendation, shaped per `.bkit/trackers.md` § Issue shapes, when a tracker is wired. Rewrites only the `roadmap-analysis` block; bugs and deferrals it finds go under `Found Bugs` in its output for the caller to record. Appends no ledger rows; its one ledger write is a closing best-effort `bkit ledgers compact --ledger=issues` (`.bkit/jsonl.md` § Compaction), which removes superseded `feature` rows and adds none — `.bkit/issues.jsonl` has no updater of its own, and this is the utility that already folds it. |
-| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label, board status from the workflow label, priority and size, milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
+| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from the workflow label, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
 | `bkit-utility-compress-markdown` | Token-optimize a single markdown file; preserve 100 % load-bearing tokens. **Destructive** (overwrites target). |
 | `bkit-utility-update-documentation` | Sync every doc in `.agents/docs.md` with system state — drift cleanup across multiple plans. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. |
 
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index e70415d6f..f928daa30 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -275,7 +275,7 @@ While bkit's GitHub blocker check reads the issue body, include this block in B
 
 ## Rank and close issues
 
-Set priority and size separately in the tracker's fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-properties-home) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)
+Set priority and size separately in the tracker's fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-property) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)

<!-- prettier-ignore -->
 | Role | Priority |
 | --- | --- |
@@ -303,6 +303,40 @@ Substitute this local guide's actual tracker key and URL (`<GUIDE_KEY>` and `<GU
 
 Update this guide and every affected description together whenever a filing rule changes.
 
+## Linear walkthrough: filing to closure
+
+One feature, one blocked child and one audit finding, filed and closed without installed filing templates (no filing templates on the team). Do the shared actions first, then the Linear specifics.
+
+1. Create or reuse the Area parent, then create the feature under it. The feature is a Linear parent issue in one project with one project milestone.
+2. Create the blocked child task with the feature as its parent (`parentId`) and the same project milestone. Add the prerequisite under **Blocked by**, which shows **Blocks** on the prerequisite. Linear sets no issue type; use the `task` label.
+3. File the audit finding as a Task or Bug under its delivery feature (never under the audit), citing the audit and report with a plain reference.
+4. Size only the child task and the finding. Leave the feature and area unsized. Give each unstarted delivery issue one `next:*` label (Linear issue label): `next:build` for the settled feature, the finding and the child task by default, and `next:plan` only when a planning trigger applies (see Route and hand off work). The area and audit records take no `next:*` label.
+5. Check readiness before building: `bkit issues blocked-by` exits 0 (successfully) and prints `blockers` plus an `open` count. While `open` is greater than 0, `/bkit-build` refuses and stops; it is the workflow that rejects, not the verb.
+6. Move state: `/bkit-build` start sets the active state (`In Progress`, type started), the ship hand-off sets `In Review`, and the owner moves the issue to `Done` (type completed) after verifying acceptance. Close the feature only when every child is closed.
+
+Linear specifics:
+
+- Write labels and state in separate `save_issue` calls, labels first, because one missing name rejects the whole call.
+- Link order matters: create the prerequisite before the child that it blocks.
+- The default team has no `In Review` state; create it first or the hand-off is `Unapplied`.
+- On exit 80 or `tracker.done: false`, repeat the operation through the Linear MCP. For a supplied `commentFile` payload (supplied Markdown), post it byte-for-byte, with no edits. Keep the literal markers: `###### bkit:generated {hash}` (dropped on read, deduplicated by hash) and `###### bkit:ignore-earlier` (human-placed, drops earlier content, kept as written).
+
+## Jira walkthrough: filing to closure
+
+The same feature, blocked child and audit finding, without installed filing templates (no filing templates in the project).
+
+1. Create or reuse the Area, then the feature. Jira hierarchy limits decide the shape: a feature is an Epic, and a child Task or Bug sits under it with `parent: { key }`. Where the project hierarchy has no level for the child (only subtasks are child-only; any other work type can be a parent or a child, but the project's hierarchy levels decide which parent levels exist), use the permitted parent and work type fallback: keep the child directly under the Epic and drop the extra hierarchy level rather than inventing one.
+2. Set the delivery milestone as a release: `fixVersions: [{ name }]`, a version that already exists in the project. A rejected field is `Unapplied`; one `editJiraIssue` call per field.
+3. Link the blocker with `createJiraIssueLink` using link type `Blocks`: `inwardIssue` is the blocker and `outwardIssue` is the blocked child, so the child shows **is blocked by**.
+4. File the audit finding as a Task or Bug under the feature Epic, citing the audit and report. Jira has no standard size field, so size stays `Unapplied`. Give the feature, the blocked child and the finding one `next:*` label each: `next:build` by default, `next:plan` only when a planning trigger applies (see Route and hand off work). The Area and the standing audit record take no `next:*` label.
+5. Check readiness: `bkit issues blocked-by` exits 0 (successfully) and prints `blockers` and an `open` count read from the is-blocked-by links. While `open` is positive, `/bkit-build` refuses and stops.
+6. Move status by transition: list transitions, then `transitionJiraIssue` with the transition whose `to.name` is the target: `In Progress` at build start, `In Review` at hand-off, and `Done` by the owner after acceptance. If no offered transition reaches the target, report it `Unapplied`.
+
+Jira specifics:
+
+- Comments are stored as ADF and read back as Markdown with the same meaning, not the same bytes.
+- On exit 80 or `tracker.done: false`, repeat the operation through the Jira MCP. For a supplied `commentFile` payload (supplied Markdown), post it byte-for-byte. Keep the literal markers: `###### bkit:generated {hash}` (Jira HTML `<h6>bkit:generated {hash}</h6>`) and `###### bkit:ignore-earlier`.
+
 ## Practice behind these rules
 
 | Practice                                                                                  | Source                                                                                                                                                      |
@@ -490,7 +524,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 | `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
 | `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |
 
-**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the issue type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
+**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the work type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
 
 **Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:
 
@@ -576,7 +610,7 @@ For an authentication failure:
 - Labels: `getJiraIssue` returns them only with `view: "evidence"` (or `"full"`). `editJiraIssue` replaces the whole set. Jira creates a label on first use. Stored labels are case-sensitive, and JQL search is not.
 - Comments are posted as markdown, stored as Atlassian Document Format, and read back as markdown with the same meaning but not the same bytes (`-` bullets → `*`, `*em*` → `_em_`, extra blank lines; checkboxes and `> [!NOTE]` alerts come back escaped). One comment that Jira cannot express in markdown (a mention, an image, a panel) turns its whole page to HTML (`appliedContentFormat: "html"`), so reads by the engine and by the MCP fallback re-read that page one comment per call. A comment holds at most 32,767 characters, so the engine splits a longer one at line breaks into consecutive comments, each opening with `###### bkit:generated` and then `_(part i/n)_`.
 - Blockers use the native `Blocks` link. `createJiraIssueLink` reads backwards: `inwardIssue` = the blocker, and `outwardIssue` = the blocked issue.
-- No type labels exist: the issue type (Bug / Task / Story) carries the type.
+- No type labels exist: the work type (Bug / Task / Story) carries the type.
 
 <!-- prettier-ignore -->
 | Symptom | Fix |
diff --git a/.bkit/version b/.bkit/version
index d93cedbcd..de4a0d716 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -194,7 +194,7 @@
     "docs/templates/bkit-audit-failures.md": "4540790710f82656635d2d71d262318b51f981ac4754258fe4ded0444164247b",
     "docs/templates/bkit-audit-flakes.md": "3b9b7a447b0c6b9830913444514e29bae41765278f319b13f55d5cc459c721a9",
     "docs/templates/bkit-audit-gates.md": "1b0e51656b53afadbf15ac12514d8846a6b5b54755c34f3152866e05b2e4a0d9",
-    "docs/templates/bkit-audit-issues.md": "96603661af7fe1a007a7db9d524c45b4506da0b39d3565995270df8d7e3d0ee4",
+    "docs/templates/bkit-audit-issues.md": "efed3cac0e92b3dd4cb5c064987971aa9f17f72a0ef60a0fb10ebcd285693eb3",
     "docs/templates/bkit-audit-logs.md": "9116038703b9083d96baefa6424393e5c43ab0c3b2927d243545f51ec331259d",
     "docs/templates/bkit-audit-models.md": "d1fb36bde896555e0d6897046e1c624e1ab44ebaf632e84a82de0dceacf514ef",
     "docs/templates/bkit-audit-reliability.md": "a9a1cfd2dede916fc21ef4ec41bf3b009e56745b8d40b556760b5638d1ef7557",
@@ -209,8 +209,8 @@
     ".bkit/install.md": "5c65198287a431a43a77db1a18ce78efcb9ed6d4847e41f47516c3bcb16b8c4a",
     ".bkit/jsonl.md": "c4133f4ddce403c9b47daad216720882a674f63b36da514a4e6885af11b27009",
     ".bkit/providers.md": "2434def313378c0bd9e7a59a44f93e48f4db031547357c7a3fb44bbe14dd71d5",
-    ".bkit/prompts.md": "7c51848c56a265746371114015790aba7728e0f20f52935648133c42d22f2a7d",
-    ".bkit/trackers.md": "a344c15e20f739aa9d60821f2611d3a95d299e0c3f1341d1d9b18f042a421cf4",
+    ".bkit/prompts.md": "1ae2b665b459884ba2e8ef1e8170a8c946156dd5f4c60593b1448c362b62c6a7",
+    ".bkit/trackers.md": "c7a3ead905c4f76a68de9fba1555d1528fe079081feaf0b8074c232889b11e3d",
     ".bkit/workflows.md": "9f393216a610778bbb6b8c0bedc60260cb649177e2850b7643d7527d024e8223",
     ".bkit/README.md": "0e96b6c5413380bdaa8c2cfb64639a33c5743dd2b3c5a44dbd9a7b593730ab1d",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
@@ -235,10 +235,10 @@
     ".opencode/agents/bkit-debug-failure-reproduce.md": "7445d2c0e0bb86027c6a27034316a78a956cf254e3a9f5ee568e4666a119a87b",
     ".codex/agents/bkit-debug-failure-reproduce.toml": "d16219a78e257156ace458218906456e44b0a3de2894e0de4aa8dbb1b26f083d",
     ".bkit/allowlist.json": "79268cabd25db8488d631c42fe8e9f011f06ce365cf807084aef9fa0cafb5b3c",
-    ".claude/agents/bkit-utility-update-tracker.md": "c1ec401010cd42d243bbc44476f92a663fdcf48dc134a999c83eefc307c29b00",
-    ".cursor/agents/bkit-utility-update-tracker.md": "0e3eadfd0ab4b1e82357ddf44080efde69801c77469abfc29e99b483cc3ec381",
-    ".opencode/agents/bkit-utility-update-tracker.md": "348eecd543e12c406e783cf0a8c4c2f5a40e2bd00d5d3c3b9e76b6b4159cc50a",
-    ".codex/agents/bkit-utility-update-tracker.toml": "791d81cbff0b55e25d6118d93ebc9cd093d15e8e2fd92560f3e7a38496e0ef88",
+    ".claude/agents/bkit-utility-update-tracker.md": "edd940719f9199943f754e1bcb41e68b2cd7a400b1f8764ebca46328adce2bed",
+    ".cursor/agents/bkit-utility-update-tracker.md": "4ce930f8d75d01185a5880abafe85b99485f77e649aeab7619fd5880c63d915f",
+    ".opencode/agents/bkit-utility-update-tracker.md": "7639234235704367f82ef59bf77177ce96c35004217ce78d4c56a46043c22c79",
+    ".codex/agents/bkit-utility-update-tracker.toml": "e790f5ee8c96bc843aa2786f41442f88d915016316c7232b9056667ffbe014b2",
     ".claude/agents/bkit-plan-scope-check.md": "d5495522c1d273cb237dfbc3b9631f47a936d3b9ccfdfa96a907d923d3ef2aac",
     ".cursor/agents/bkit-plan-scope-check.md": "12f142f1f5a3c33faa3ffd8d26a465eca40d93c60f2af5229b2df5881bcd4249",
     ".opencode/agents/bkit-plan-scope-check.md": "ba21cf05f1f62f32884e27b7cee5b96413f0ba62a0c533f8f7704a25a6107171",
diff --git a/.claude/agents/bkit-utility-update-tracker.md b/.claude/agents/bkit-utility-update-tracker.md
index e0e394b8b..57569c44e 100644
--- a/.claude/agents/bkit-utility-update-tracker.md
+++ b/.claude/agents/bkit-utility-update-tracker.md
@@ -78,7 +78,7 @@ autoCompactWindow: 300000
 7. Read the open issues, never their comments, in full pages until the tracker reports no next page. Assert that the count is below the page limit:
    - Issues: `mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })` → for each issue, `mcp__github__issue_read({ method: "get", owner: "{OWNER}", repo: "{REPO}", issue_number: {N} })` for title, labels, body, milestone, and `method: "get_sub_issues"` for children.
    - Repo labels → `mcp__github__list_label({ owner: "{OWNER}", repo: "{REPO}" })`. **If** the MCP call fails → fall back to `gh label list --json name --limit 500`.
-   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"` (fallback: the GitHub MCP has no milestone read).
+   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"`.
    - **If** `BOARD` is non-empty:
      - Board items → `mcp__github__projects_list({ method: "list_project_items", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })`.
      - Fields → `mcp__github__projects_list({ method: "list_project_fields", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })` → the numeric field id and option ids of the `Status`, priority, and size single-select fields, by name.
@@ -87,27 +87,29 @@ autoCompactWindow: 300000
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
      - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*`, from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
+     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
        - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
        - An existing single `next:*` stands unless `REPORT` corrects it.
+     - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
      - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
      - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
      - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
-     - NEVER the option named `Done`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
-     - **If** the issue is in progress or review with no workflow label → `Proposed`, not written.
+     - **If** the issue is in progress or review with no workflow label → `Proposed`.
+   - **Phase:** Use feature-wide evidence; child-only evidence never changes the feature. Keep later phases: a completed plan never downgrades one.
    - **Priority / size:** `REPORT` `Proposal`, then `Ranking Rules` and `Size Scale` applied to the body, labels, links, and in-flight neighbours.
+     - Size only leaf Tasks and Bugs; Area and Feature stay unsized.
      - **If** the set value differs from a `REPORT` value → overwrite it.
-     - **If** the set value differs from your own judgement only → `Proposed`, not written.
+     - **If** the set value differs from your own judgement only → `Proposed`.
    - **Milestone:** `REPORT`, then the parent's milestone when the child has none, then the milestone named in the body or title.
      - **If** the milestone is not open → `Unapplied`.
    - **Parent:** `REPORT`, then the parent named in the body, or the child listed in the parent body with no link.
    - **Blocked-by:** `REPORT`, then body prose (`blocked by #N`, `after #N`, `depends on #N`), then roadmap `Groupings` stating one item blocks another.
-     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`, not written.
+     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`.
 9. For each issue with a change, re-read the issue immediately before writing:
    - Build the writes from that read.
    - NEVER drop a value the read holds and this run does not change.
diff --git a/.codex/agents/bkit-utility-update-tracker.toml b/.codex/agents/bkit-utility-update-tracker.toml
index 69ad5f4ef..3983d3012 100644
--- a/.codex/agents/bkit-utility-update-tracker.toml
+++ b/.codex/agents/bkit-utility-update-tracker.toml
@@ -60,7 +60,7 @@ developer_instructions = """
 7. Read the open issues, never their comments, in full pages until the tracker reports no next page. Assert that the count is below the page limit:
    - Issues: `mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })` → for each issue, `mcp__github__issue_read({ method: "get", owner: "{OWNER}", repo: "{REPO}", issue_number: {N} })` for title, labels, body, milestone, and `method: "get_sub_issues"` for children.
    - Repo labels → `mcp__github__list_label({ owner: "{OWNER}", repo: "{REPO}" })`. **If** the MCP call fails → fall back to `gh label list --json name --limit 500`.
-   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"` (fallback: the GitHub MCP has no milestone read).
+   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"`.
    - **If** `BOARD` is non-empty:
      - Board items → `mcp__github__projects_list({ method: "list_project_items", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })`.
      - Fields → `mcp__github__projects_list({ method: "list_project_fields", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })` → the numeric field id and option ids of the `Status`, priority, and size single-select fields, by name.
@@ -69,27 +69,29 @@ developer_instructions = """
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
      - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*`, from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
+     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
        - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
        - An existing single `next:*` stands unless `REPORT` corrects it.
+     - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
      - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
      - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
      - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
-     - NEVER the option named `Done`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
-     - **If** the issue is in progress or review with no workflow label → `Proposed`, not written.
+     - **If** the issue is in progress or review with no workflow label → `Proposed`.
+   - **Phase:** Use feature-wide evidence; child-only evidence never changes the feature. Keep later phases: a completed plan never downgrades one.
    - **Priority / size:** `REPORT` `Proposal`, then `Ranking Rules` and `Size Scale` applied to the body, labels, links, and in-flight neighbours.
+     - Size only leaf Tasks and Bugs; Area and Feature stay unsized.
      - **If** the set value differs from a `REPORT` value → overwrite it.
-     - **If** the set value differs from your own judgement only → `Proposed`, not written.
+     - **If** the set value differs from your own judgement only → `Proposed`.
    - **Milestone:** `REPORT`, then the parent's milestone when the child has none, then the milestone named in the body or title.
      - **If** the milestone is not open → `Unapplied`.
    - **Parent:** `REPORT`, then the parent named in the body, or the child listed in the parent body with no link.
    - **Blocked-by:** `REPORT`, then body prose (`blocked by #N`, `after #N`, `depends on #N`), then roadmap `Groupings` stating one item blocks another.
-     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`, not written.
+     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`.
 9. For each issue with a change, re-read the issue immediately before writing:
    - Build the writes from that read.
    - NEVER drop a value the read holds and this run does not change.
diff --git a/.cursor/agents/bkit-utility-update-tracker.md b/.cursor/agents/bkit-utility-update-tracker.md
index 2d733008b..301938eba 100644
--- a/.cursor/agents/bkit-utility-update-tracker.md
+++ b/.cursor/agents/bkit-utility-update-tracker.md
@@ -75,7 +75,7 @@ tools:
 7. Read the open issues, never their comments, in full pages until the tracker reports no next page. Assert that the count is below the page limit:
    - Issues: `mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })` → for each issue, `mcp__github__issue_read({ method: "get", owner: "{OWNER}", repo: "{REPO}", issue_number: {N} })` for title, labels, body, milestone, and `method: "get_sub_issues"` for children.
    - Repo labels → `mcp__github__list_label({ owner: "{OWNER}", repo: "{REPO}" })`. **If** the MCP call fails → fall back to `gh label list --json name --limit 500`.
-   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"` (fallback: the GitHub MCP has no milestone read).
+   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"`.
    - **If** `BOARD` is non-empty:
      - Board items → `mcp__github__projects_list({ method: "list_project_items", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })`.
      - Fields → `mcp__github__projects_list({ method: "list_project_fields", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })` → the numeric field id and option ids of the `Status`, priority, and size single-select fields, by name.
@@ -84,27 +84,29 @@ tools:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
      - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*`, from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
+     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
        - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
        - An existing single `next:*` stands unless `REPORT` corrects it.
+     - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
      - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
      - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
      - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
-     - NEVER the option named `Done`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
-     - **If** the issue is in progress or review with no workflow label → `Proposed`, not written.
+     - **If** the issue is in progress or review with no workflow label → `Proposed`.
+   - **Phase:** Use feature-wide evidence; child-only evidence never changes the feature. Keep later phases: a completed plan never downgrades one.
    - **Priority / size:** `REPORT` `Proposal`, then `Ranking Rules` and `Size Scale` applied to the body, labels, links, and in-flight neighbours.
+     - Size only leaf Tasks and Bugs; Area and Feature stay unsized.
      - **If** the set value differs from a `REPORT` value → overwrite it.
-     - **If** the set value differs from your own judgement only → `Proposed`, not written.
+     - **If** the set value differs from your own judgement only → `Proposed`.
    - **Milestone:** `REPORT`, then the parent's milestone when the child has none, then the milestone named in the body or title.
      - **If** the milestone is not open → `Unapplied`.
    - **Parent:** `REPORT`, then the parent named in the body, or the child listed in the parent body with no link.
    - **Blocked-by:** `REPORT`, then body prose (`blocked by #N`, `after #N`, `depends on #N`), then roadmap `Groupings` stating one item blocks another.
-     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`, not written.
+     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`.
 9. For each issue with a change, re-read the issue immediately before writing:
    - Build the writes from that read.
    - NEVER drop a value the read holds and this run does not change.
diff --git a/.opencode/agents/bkit-utility-update-tracker.md b/.opencode/agents/bkit-utility-update-tracker.md
index a819871a8..f00bd9399 100644
--- a/.opencode/agents/bkit-utility-update-tracker.md
+++ b/.opencode/agents/bkit-utility-update-tracker.md
@@ -76,7 +76,7 @@ tools:
 7. Read the open issues, never their comments, in full pages until the tracker reports no next page. Assert that the count is below the page limit:
    - Issues: `mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })` → for each issue, `mcp__github__issue_read({ method: "get", owner: "{OWNER}", repo: "{REPO}", issue_number: {N} })` for title, labels, body, milestone, and `method: "get_sub_issues"` for children.
    - Repo labels → `mcp__github__list_label({ owner: "{OWNER}", repo: "{REPO}" })`. **If** the MCP call fails → fall back to `gh label list --json name --limit 500`.
-   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"` (fallback: the GitHub MCP has no milestone read).
+   - Open milestones → `gh api "repos/{OWNER}/{REPO}/milestones?state=open"`.
    - **If** `BOARD` is non-empty:
      - Board items → `mcp__github__projects_list({ method: "list_project_items", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })`.
      - Fields → `mcp__github__projects_list({ method: "list_project_fields", owner: "{BOARD_OWNER}", owner_type: "{BOARD_OWNER_TYPE}", project_number: {BOARD_NUMBER} })` → the numeric field id and option ids of the `Status`, priority, and size single-select fields, by name.
@@ -85,27 +85,29 @@ tools:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
      - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*`, from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
+     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
        - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
        - An existing single `next:*` stands unless `REPORT` corrects it.
+     - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
      - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
      - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
      - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
-     - NEVER the option named `Done`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
-     - **If** the issue is in progress or review with no workflow label → `Proposed`, not written.
+     - **If** the issue is in progress or review with no workflow label → `Proposed`.
+   - **Phase:** Use feature-wide evidence; child-only evidence never changes the feature. Keep later phases: a completed plan never downgrades one.
    - **Priority / size:** `REPORT` `Proposal`, then `Ranking Rules` and `Size Scale` applied to the body, labels, links, and in-flight neighbours.
+     - Size only leaf Tasks and Bugs; Area and Feature stay unsized.
      - **If** the set value differs from a `REPORT` value → overwrite it.
-     - **If** the set value differs from your own judgement only → `Proposed`, not written.
+     - **If** the set value differs from your own judgement only → `Proposed`.
    - **Milestone:** `REPORT`, then the parent's milestone when the child has none, then the milestone named in the body or title.
      - **If** the milestone is not open → `Unapplied`.
    - **Parent:** `REPORT`, then the parent named in the body, or the child listed in the parent body with no link.
    - **Blocked-by:** `REPORT`, then body prose (`blocked by #N`, `after #N`, `depends on #N`), then roadmap `Groupings` stating one item blocks another.
-     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`, not written.
+     - **If** the blocker is closed, the blocker equals the issue, or the edge closes a cycle → `Proposed`.
 9. For each issue with a change, re-read the issue immediately before writing:
    - Build the writes from that read.
    - NEVER drop a value the read holds and this run does not change.
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 218eadc83..d2ae3edb5 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -6,6 +6,21 @@ Format: `## [version] — YYYY-MM-DD`
 
 ---
 
+## [Unreleased]
+
+### Added
+
+- **An opt-in tracker guide, `How to organise work in the tracker`, ships in `.bkit/trackers.md`.** It covers six roles (Area, Feature, Task, Bug, Audit, Manage), with Linear and Jira filing-to-closure walkthroughs. The tracker review and issues audit read the local guide when `Project Rules` links it: standing `area`, `audit` and `manage` records take no `next:*` label, only Tasks and Bugs are sized, and a child-only artifact never changes a feature's phase.
+- **Install writes the canonical area map `docs/areas.md` and three renamed issue form starters.** Upgrade keeps customised maps and form copies. Adopting the guide on a tracker stays a separate, owner-approved step.
+
+### Upgrade Notes
+
+- Run `bkit upgrade`. It moves `docs/components.md` to `docs/areas.md` (`# Components` becomes `# Areas`), keeps your text and anchors, rewrites current-checkout links to the old file, and registers one `docs/areas.md` row in `.agents/docs.md`. When both files exist with conflicting sections, it keeps both untouched and reports `conflict`; merge them by hand, then delete `docs/components.md`. `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" lists the cases.
+- The form starters `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` and `bkit-change.yml` are now `bkit-feature.yml` and `bkit-task.yml`. Upgrade reports the added and removed starters and leaves `.github/ISSUE_TEMPLATE/` alone. Where you adopted the forms, copy your customised fields into `bkit-feature.yml` and `bkit-task.yml`, then delete `bkit-idea.yml` and `bkit-change.yml` so the chooser lists each form once.
+- The plan-cap advisory (`bkit-tasks-form-stale`) reads both `.github/ISSUE_TEMPLATE/bkit-task.yml` and the older `bkit-change.yml`, so it keeps firing until you re-copy the renamed form or delete the old one.
+
+---
+
 ## [6.2.0] — 2026-11-17
 
 ### Breaking Changes
diff --git a/DETAILS.md b/DETAILS.md
index 7baed86fe..232bc121d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -348,7 +348,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2157 symbols · 59 files"]
-    n_bkit_core_engine_install["install<br/>392 symbols · 21 files"]
+    n_bkit_core_engine_install["install<br/>414 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>250 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -356,8 +356,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
   n_bkit_core_engine_commands -->|519| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|230| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|190| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|232| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|193| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|93| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
diff --git a/dist/install/project-docs.js b/dist/install/project-docs.js
index a23fc9829..37e3b614c 100644
--- a/dist/install/project-docs.js
+++ b/dist/install/project-docs.js
@@ -10,6 +10,7 @@
 import * as crypto from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { spawnSync } from "node:child_process";
 import { LOG_PREFIX } from "../shared/log-prefix.js";
 import { getTemplatesRoot } from "../shared/package-roots.js";
 import { findLineAnchoredMarkers, stripManagedWrapper } from "./managed-block.js";
@@ -762,10 +763,33 @@ function isRevisionPinnedRef(rev) {
         return true;
     return false;
 }
-function rewriteMapHref(fromRel, href) {
-    const remoteMatch = /^(https?:\/\/[^/]+\/[^/]+\/[^/]+\/(?:blob|tree)\/)([^/]+)\/docs\/components\.md$/.exec(href);
+function parseRepoSlug(url) {
+    const m = /^(?:[a-z+]+:\/\/(?:[^@/]+@)?[^/:]+(?::\d+)?\/|[^@/\s]+@[^:/\s]+:)([^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/i.exec(url.trim());
+    return m ? m[1].toLowerCase() : null;
+}
+function readOriginSlug(root) {
+    const res = spawnSync("git", ["config", "--get", "remote.origin.url"], {
+        cwd: root,
+        encoding: "utf-8",
+    });
+    if (res.status === 0 && res.stdout.trim() !== "")
+        return parseRepoSlug(res.stdout);
+    try {
+        const cfg = fs.readFileSync(path.join(root, ".git", "config"), "utf-8");
+        const sec = /\[remote "origin"\]([^[]*)/.exec(cfg);
+        const url = sec ? /^\s*url\s*=\s*(.+)$/m.exec(sec[1]) : null;
+        return url ? parseRepoSlug(url[1]) : null;
+    }
+    catch {
+        return null;
+    }
+}
+function rewriteMapHref(fromRel, href, ownSlug) {
+    const remoteMatch = /^(https?:\/\/[^/]+\/([^/]+\/[^/]+)\/(?:blob|tree)\/)([^/]+)\/docs\/components\.md$/.exec(href);
     if (remoteMatch) {
-        const [, prefix, rev] = remoteMatch;
+        const [, prefix, slug, rev] = remoteMatch;
+        if (ownSlug === null || slug.toLowerCase() !== ownSlug)
+            return null;
         if (isRevisionPinnedRef(rev))
             return null;
         return `${prefix}${rev}/docs/areas.md`;
@@ -780,7 +804,7 @@ function rewriteMapHref(fromRel, href) {
         return null;
     return href.replace(/components\.md$/, "areas.md");
 }
-function rewriteMarkdownLinksToAreaMap(rel, content) {
+function rewriteMarkdownLinksToAreaMap(rel, content, ownSlug) {
     const eol = content.includes("\r\n") ? "\r\n" : "\n";
     const lines = content.replace(/\r\n?/g, "\n").split("\n");
     let fence = null;
@@ -799,7 +823,7 @@ function rewriteMarkdownLinksToAreaMap(rel, content) {
         if (fence !== null)
             return line;
         let out = line.replace(/(\[[^\]]*\]\(\s*<?)([^)\s>#]+)(#[^)\s>]*)?(>?(?:\s+"[^"]*")?\s*\))/g, (full, pre, href, frag, post) => {
-            const nextHref = rewriteMapHref(rel, href);
+            const nextHref = rewriteMapHref(rel, href, ownSlug);
             if (nextHref === null)
                 return full;
             changed = true;
@@ -808,7 +832,7 @@ function rewriteMarkdownLinksToAreaMap(rel, content) {
             return `${pre}${nextHref}${frag ?? ""}${post}`;
         });
         out = out.replace(/^(\s*\[[^\]]+\]:\s*<?)([^\s>#]+)(#[^\s>]*)?(>?(?:\s+"[^"]*")?\s*)$/, (full, pre, href, frag, post) => {
-            const nextHref = rewriteMapHref(rel, href);
+            const nextHref = rewriteMapHref(rel, href, ownSlug);
             if (nextHref === null)
                 return full;
             changed = true;
@@ -822,7 +846,7 @@ function rewriteMarkdownLinksToAreaMap(rel, content) {
         return null;
     return { updated: nextLines.join(eol), referencedFragments };
 }
-function listConsumerMarkdownFiles(root) {
+function listConsumerMarkdownFiles(root, skipped) {
     const skip = new Set(LINK_SCAN_SKIP_DIRS);
     const out = [];
     const walk = (sub) => {
@@ -835,9 +859,12 @@ function listConsumerMarkdownFiles(root) {
             return;
         }
         for (const ent of entries) {
-            if (ent.isSymbolicLink())
-                continue;
             const rel = sub === "" ? ent.name : `${sub}/${ent.name}`;
+            if (ent.isSymbolicLink()) {
+                if (ent.name.endsWith(".md"))
+                    skipped.push(rel);
+                continue;
+            }
             if (ent.isDirectory()) {
                 if (!skip.has(ent.name))
                     walk(rel);
@@ -850,6 +877,8 @@ function listConsumerMarkdownFiles(root) {
                 }
                 if (inspectRepoFile(root, rel) === "regular")
                     out.push(rel);
+                else
+                    skipped.push(rel);
             }
         }
     };
@@ -938,6 +967,7 @@ export function syncAreaMap(root, opts) {
         registered: false,
         conflicts: [],
         errors: [],
+        skipped: [],
     };
     const tag = opts.dryRun ? "[dry-run] " : "";
     try {
@@ -1005,10 +1035,11 @@ export function syncAreaMap(root, opts) {
     }
     const linkWrites = [];
     const referencedFragments = new Set();
-    for (const rel of listConsumerMarkdownFiles(root)) {
+    const ownSlug = readOriginSlug(root);
+    for (const rel of listConsumerMarkdownFiles(root, report.skipped)) {
         try {
             const content = fs.readFileSync(path.join(root, rel), "utf-8");
-            const rewritten = rewriteMarkdownLinksToAreaMap(rel, content);
+            const rewritten = rewriteMarkdownLinksToAreaMap(rel, content, ownSlug);
             if (rewritten !== null) {
                 expectedHashes.set(rel, sha256Text(content));
                 linkWrites.push({ rel, content: rewritten.updated });
@@ -1017,9 +1048,13 @@ export function syncAreaMap(root, opts) {
             }
         }
         catch {
-            // Skip unreadable unrelated files during link scan.
+            report.skipped.push(rel);
         }
     }
+    report.skipped.sort();
+    if (report.skipped.length > 0) {
+        console.warn(`${LOG_PREFIX} ${tag}area migration skipped ${report.skipped.length} Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to ${OLD_AREA_MAP_PATH}: ${report.skipped.join(", ")}`);
+    }
     let plannedOutcome;
     let destContent = null;
     let deleteOld = false;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index e74e1ff99..5d60dd886 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2157 symbols · 59 files"]
-    n_bkit_core_engine_install["install<br/>392 symbols · 21 files"]
+    n_bkit_core_engine_install["install<br/>414 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>250 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -135,8 +135,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
   n_bkit_core_engine_commands -->|519| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|230| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|190| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|232| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|193| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|93| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
@@ -318,7 +318,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_cursor["cursor<br/>3 symbols · 1 files"]
         n_bkit_core_engine_install_modules_opencode["opencode<br/>10 symbols · 1 files"]
       end
-      n_bkit_core_engine_install_project_docs["project-docs<br/>35 symbols · 1 files"]
+      n_bkit_core_engine_install_project_docs["project-docs<br/>57 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>22 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
@@ -503,6 +503,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_cursor -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_template_copies -->|9| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_ledgers_journal -->|9| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_install_project_docs -->|8| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
@@ -512,7 +513,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install_manifest
-  n_bkit_core_engine_install_project_docs -->|7| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_checks_after_github -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_github -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_after_index -->|7| n_bkit_core_engine_checks_tips_index
@@ -871,7 +871,7 @@ flowchart LR
   linkStyle 165 stroke:#59636eb3,stroke-width:3px
   linkStyle 166 stroke:#59636eb3,stroke-width:3px
   linkStyle 167 stroke:#59636eb3,stroke-width:3px
-  linkStyle 168 stroke:#59636e80,stroke-width:2px
+  linkStyle 168 stroke:#59636eb3,stroke-width:3px
   linkStyle 169 stroke:#59636e80,stroke-width:2px
   linkStyle 170 stroke:#59636e80,stroke-width:2px
   linkStyle 171 stroke:#59636e80,stroke-width:2px
diff --git a/docs/templates/bkit-audit-issues.md b/docs/templates/bkit-audit-issues.md
index 633b747bc..f636af86e 100644
--- a/docs/templates/bkit-audit-issues.md
+++ b/docs/templates/bkit-audit-issues.md
@@ -73,6 +73,17 @@ Both rules are load-bearing. Rule 1 decides the band, and Rule 2 moves it one ba
 | Design | `Medium` | Layout, copy, icons, parity, accessibility, anything about how it looks or reads |
 | Everything else | `Low` | New features, test coverage, CI, and tooling, dependency debt, trackers, and milestones |
 
+**If** `Project Rules` links the local guide → rank each role as the guide's `Rank and close issues` section says, instead of by Rule 1 alone:
+
+<!-- prettier-ignore -->
+| Role | Priority |
+| --- | --- |
+| Area | By how early and how heavily core delivery depends on it |
+| Audit | By ongoing domain risk; its findings rank separately as delivery Tasks or Bugs |
+| Feature | Within its delivery milestone: required for the milestone objective, core capability or safeguard, supporting work, narrow improvement |
+| Task or Bug | Rules 1 and 2 |
+| Management thread | No priority |
+
 A defect label is a starting point, not the answer. Read the body, because presentation work and missing tests are often labelled as bugs. Record every override, because those rows are the most likely to be wrong. Name the label correction that matches the body (e.g., drop the defect label from presentation work).
 
 **Rule 2 — when it can be done:** in-flight neighbours move up, and lifecycle-later work moves down.
@@ -118,7 +129,13 @@ Size the work, not the issue body. A long evidence write-up can describe a one-f
 | `L` | Several packages, more than one client, or roughly a week |
 | `XL` | Milestone, full-product inventory, or subsystem not yet built |
 
-Never size a multi-client change as one. Size a standing or umbrella issue for one run, not for the series. Size a milestone for its contents.
+Only Tasks and Bugs, the leaf roles, take a size. Leave Area, Feature, Audit and Management issues unsized (no estimate), and size a milestone for its contents. Never size a multi-client change as one.
+
+### Readiness and Phase
+
+When `Project Rules` links the local guide `How to organise work in the tracker`, it governs roles and readiness. That guide exempts standing `area`, `audit` and `manage` records and the guide record itself from `next:*` readiness labels. Every other issue without a workflow label keeps one `next:*` label, and `next:build` is the default for a change with `Tasks` or settled single-PR work that meets no `/bkit-plan` trigger.
+
+Judge a Feature's phase on feature-wide evidence: its open and closed children, plan and milestone. Child-only evidence, such as one child's artifact, never changes the whole Feature.
 
 ### Pre-Flight / Dependencies
 
@@ -149,7 +166,8 @@ Never size a multi-client change as one. Size a standing or umbrella issue for o
   - For blocked-by, read all three sources: structured links (`Link API`), the body block the build gates on (e.g., GitHub `###### bkit:blocked-by start` / `end`), and body prose ("blocked by #N", "after #N").
   - Flag these:
     - (1) Parent: a child listed in the parent body with no link, or the reverse; an open child with a closed parent.
-      - **If** an open non-standing parent has all its children closed → put it in `Judgement Calls`.
+      - **If** an open non-standing parent has all its children closed → put it in `Judgement Calls`. A Feature closes only when every child is closed and its acceptance criteria hold; standing records stay open.
+      - **If** the local guide applies → also flag a Feature without one Area parent or without one delivery milestone, a child whose milestone differs from its Feature's, and an audit finding filed under the audit instead of under its delivery Feature.
     - (2) Milestone: a closed or past-due milestone with open issues; a body or title that names a milestone while the field is empty; a milestone that breaks how the repo assigns them, read from open and recently closed issues.
       - **If** there is no clear pattern → do not flag it.
     - (3) Blocked-by: a link in prose only; a structured link and a body block that disagree; a closed blocker still listed; a blocked issue in a ready or later lane while its blocker is open; an off-board blocker; a cycle.
diff --git a/docs/testing.md b/docs/testing.md
index 27eab29ca..aaad7af96 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -766,6 +766,7 @@ CI must catch every consumer `pnpm bkit install` hard-fail. Same `.bkit/core/eng
 1. **Unit test** — failure branch (bad input → exit).
 2. **Smoke spawn** — `bkit install --claude --cursor` on scratch consumer (`os.tmpdir()`, exit 0). `.bkit/core/engine/commands/install/install.integration.test.ts` § Scenario 5.
 3. **Stale-state spawn** — pre-seeded upgrade-skew consumer. Same file § Scenario 5.
+   3a. **Built-package footprint** — the built `dist/cli.js` installs, upgrades and reinstalls a scratch consumer. The same install file checks the canonical `docs/areas.md` map, the tracker guide and the three renamed form starters, and that customised maps, form copies and host or tracker choices survive. Live provider acceptance after publication is manual evidence on the feature issue.
 4. **Phase 3 blocker** — Scenario 6 (exit 1 + recovery) + 7 (`--auto-revert` → `runUninstall`).
 5. **Mid-failure rollback** — Scenario 9: post-first-module failure → `discardAllStaging`, byte-identical consumer.
 
