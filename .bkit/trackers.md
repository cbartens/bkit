# Trackers

<!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->

> [!CAUTION]
> **Purpose:** Reference for the opt-in tracker filing guide (§ Set up the tracker), the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`, shared per-tracker conventions, and the issue shapes workflows read (§ Issue shapes). The installer does not substitute from this file: per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds how to adopt the opt-in tracker guide (template: `.bkit/templates/tracker/bkit-tracker-guide.md`), the marker contract and the operational reference for each tracker.
> - This file ships to every project that installs bkit. Describe the current setup only.
> - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
> - The tracker takes one of four values: `github`, `linear`, `jira` or `none` (no tracker wired, the default).
> - To add a tracker:
>   - Add its value to the enum in `.bkit/core/engine/install/manifest.ts`.
>   - Document its MCP server under `mcpServers.<name>` in `.bkit/shared/.mcp.json` and `.bkit/shared/.cursor/mcp.json`.
>   - Add a `<!-- bkit:tracker <name> -->` block after the last tracker block at every call site, and extend `GROUP_RE` in `.bkit/core/engine/render/trackers.ts`.
> - No `none` marker exists. No-tracker content goes in a `false` block.

## Set up the tracker

Tracker organisation is opt-in. A team can decline adoption, or run without a tracker (`none`) while keeping its responsibility map in `docs/areas.md` and skipping remote setup and writes.

When a team connects GitHub, Linear or Jira (or upgrades with a tracker connected), paste this prompt to review the tracker in read-only mode first and adopt or align the local guide only after explicit approval:

```text
Follow `.bkit/trackers.md` § Set up the tracker to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
```

- Give the local guide issue the exact title `How to organise work in the tracker` on every provider, and substitute the actual key and URL the tracker assigns (`<GUIDE_KEY>` and `<GUIDE_URL>`) in `.agents/rules.md` (`Project Rules` → `Workflows & Process`), standing triage reviews, milestone and label descriptions, and filing forms.
- Keep the local guide issue open, unassigned and outside milestones. Reuse an existing guide's identity, local edits, links and discussion rather than opening a duplicate.
- On GitHub, reuse only a guide issue whose author (`author_association`) is `OWNER`, `MEMBER` or `COLLABORATOR`, and show the author in the read-only proposal. An issue by any other author with the same title is reported to the owner instead of reused. Every ordinary rerun repeats the author check before applying the guide and stops with a report when it fails. Lock the guide conversation after creation or reuse. Only owner or collaborator comments count as dated decisions; other comments are inventory.
- Once adopted, an owner can say "follow our tracker guide" for routine work or tracker alignment. An ordinary rerun reads and follows the local guide issue as written; on an aligned tracker it reports zero changes, performs zero writes and creates zero duplicates.
- `bkit upgrade` reports a changed guide template or filing-form starter like any other template. Adopt it during the upgrade's template adoption (`.bkit/install.md` § Upgrade — already installed):
  - Refresh the local guide issue from the changed template. Keep the issue's identity, its substituted `<GUIDE_KEY>` and `<GUIDE_URL>` values and its deliberate local edits.
  - Carry a changed form starter into the adopted `.github/ISSUE_TEMPLATE/` copies (`.bkit/templates.md` § Issue forms).

### How to organise work in the tracker

The guide's template is `.bkit/templates/tracker/bkit-tracker-guide.md`. Copy everything below its two opening comments as the complete, self-contained body of the `How to organise work in the tracker` issue.

## Workflow comment delivery

The engine may append routine reports to its own eligible progress comment. Ownership comes from an explicit repo-info session or an exact workflow run, never another active run. A later human or unrelated comment, missing ownership evidence, or a capacity rollover starts a new comment. Attention reports and terminal summaries always use new comments.

A session folder holds its random id, and the run's `workflow-started` row in `status.jsonl` holds the run's comment link, so a post after the run closed still joins its comment. The optional progress source cache lives under the repository's Git-common `bkit-outbox` directory, shared by linked worktrees. Losing it starts fresh. Remote text can confirm an owned comment, but never becomes the source of a replacement body. Reconciliation reads a bounded newest-created window, including paginated provider responses.

Preparation, delivery, reconciliation, receipt and friction failures are nonfatal. When `tracker.done` is false and `commentFile` exists, attempt one new MCP comment from that file byte-for-byte. MCP fallback never edits prior tracker content. Record best-effort redacted friction and continue substantive work even when the file or fallback is unavailable.

### Verified provider contracts

Live contract evidence version 1 verified the following boundaries through the production transports. Every selected body budget counts the complete Markdown source in UTF-16 code units, including markers and part labels. These budgets are conservative delivery ceilings, rather than promises of each provider's maximum.

<!-- prettier-ignore -->
| Provider | Selected body budget | Observed counting boundary | Inspection and edit contract |
| --- | --- | --- | --- |
| GitHub | 65,536 | 262,144 UTF-8 body bytes accepted; the next byte rejected for ASCII and non-BMP text. | REST create/edit and GraphQL read agree on numeric comment/author IDs, timestamps and Markdown fingerprints. `last`/`before` pagination retains newest-created order after an older edit. |
| Linear | 100,000 | 100,000 Unicode scalars accepted; the next scalar rejected for ASCII and non-BMP text. UTF-16 counting stays conservative. | GraphQL create/edit/read return stable comment/user IDs, timestamps and Markdown fingerprints. Cursor pages are sorted by creation time before selecting the newest comments. |
| Jira Rovo | 32,767 | The selected ASCII/non-BMP payloads pass. Markdown-to-ADF conversion changes the raw-source boundary; larger payloads can fail with `CONTENT_LIMIT_EXCEEDED`. No universal raw-source maximum is claimed. | Deployed tool schemas accept ID-based edits and `responseContentFormat: markdown`, `view: evidence`, creation ordering and offset pagination. Require returned Markdown format, stable author/comment IDs and matching fingerprints before editing. |

All three preserve the generated h6 marker on the tested bodies. Repeated reads remain stable, an external edit starts fresh progress, and a terminal report creates a separate comment. Discarded acknowledgments can be recognized by bounded reads; inconclusive recognition tries a new comment and can duplicate an accepted report. Exhausted writes produce real best-effort friction and allow later reporting to continue. These probes do not establish universal notification silence: GitHub and Linear subscriber settings and Jira project notification schemes still apply.

## Marker contract

Label replacement and unavailable-label fallback follow `.bkit/workflows.md` § Tracker Integration; each workflow's **Labels** header carries the provider call.

Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.

In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.

### Per-tracker group (`github` / `linear` / `jira`)

Every call site is one group of consecutive `github` → `linear` → `jira` blocks, optionally followed by a `false` block that holds a substantive no-tracker rendering. Without a `false` block, the no-tracker rendering is a generic message, written at resolution time.

```text
<!-- bkit:tracker github start -->
mcp__github__… call
<!-- bkit:tracker github end -->
<!-- bkit:tracker linear start -->
mcp__linear__… call
<!-- bkit:tracker linear end -->
<!-- bkit:tracker jira start -->
mcp__jira__… call
<!-- bkit:tracker jira end -->
```

Resolution:

- Each tracker → its own block.
- `none` → the group's trailing `false` block, or `_No tracker connected, skip step._` when the group has none.
- A list-number prefix (`3. `) before the group is kept on the kept block or stub.
- A block outside a full group is an orphan. Under `jira`, a group with no `jira` block stays whole, so its markers surface as orphans.

### Conditional blocks (`bkit:tracker true` / `bkit:tracker false`)

These blocks gate content that is the same for every tracker on whether a tracker is wired at all. They are the only markers for the no-tracker case, and there is no `none` marker.

- `<!-- bkit:tracker true start/end -->` — kept when a tracker is connected (`github`, `linear` or `jira`), and removed entirely under `none`, with no stub. It holds shared content, such as a comment's `{BODY}` fence, that is identical for every tracker.
- `<!-- bkit:tracker false start/end -->` — kept only under `none`, and removed when a tracker is wired. It holds substantive no-tracker behaviour (`issue-id-extraction`, `fid-format`, `pr-body-marker`, `pr-body-metadata`). A `false` block directly after a tracker group is that group's `none` rendering. A standalone `false` block is resolved on its own.

```text
<!-- bkit:tracker true start -->
… shared content (kept when wired; removed under none) …
<!-- bkit:tracker true end -->
```

Conditionals are resolved after the group pass, so a group nested inside a kept `true` block resolves first. A removed block consumes its leading newline and indentation, so it leaves no blank gap. An unbalanced `start`/`end` is an orphan.

**Inline form:** a `true` block may sit inside a line to add wired-only words to text `none` shares, e.g. `before<!-- bkit:tracker true start --> wired-only words<!-- bkit:tracker true end --> after`. A removed block also consumes the whitespace right before its marker, so keep exactly one separating space on each side of the inserted words: inside the block, with the `start` marker glued to the text before it, or before the marker, with a space after the `end` marker (`N. <start>words<end> rest` keeps its list number). A `false` block placed right after the `true` block carries the `none` wording when it differs. The `none` render then stays equal to the text outside the blocks (`render/trackers.test.ts` § none render baselines).

**Numbered-step rule:** Never wrap a numbered list item's number inside a `true` block, because under `none` the whole item vanishes and leaves a numbering gap (`1, 6, 7`). For a numbered step whose body is tracker-only:

- Keep `N.` outside the markers.
- Pair the `true` body with a trailing `false` stub.
- Put the `false` block on the same line as `true end`, with a single leading space before the stub, so the stub renders inline (`N. _stub_`) rather than as a dangling continuation:

```text
N. <!-- bkit:tracker true start -->
   … tracker-only body (tracker groups allowed inside) …
   <!-- bkit:tracker true end --><!-- bkit:tracker false start --> _No tracker connected, skip step._<!-- bkit:tracker false end -->
```

This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected, skip step._` under `none`, so the number survives on one line. The bare-`true` "removed, no stub" form is for checklist `- [ ]` gate items, where vanishing is correct because a stub bullet would be noise.

## Interaction catalog

`.bkit/workflows.md` refers to the per-tracker call sites by these names. Each one is an inline `github` / `linear` / `jira` group, and the authoritative bodies are inline in the workflows. In the `none` column, most sites collapse to the generic `_No tracker connected, skip step._`. A few carry a substantive trailing `false` block, shown in the table, for their no-tracker function.

<!-- prettier-ignore -->
| Interaction | Purpose | github | linear | jira | none |
| --- | --- | --- | --- | --- | --- |
| `rule-block` | CAUTION-block tracker/labels/comments rules | rules prose | rules prose | rules prose | "not configured" stub |
| `issue-id-extraction` | Step 1 `ISSUE_ID` resolution inside `bkit workflows start`: it reads the session prompt. Several issues → asks which one. No match → it reads the named `FID` / `feat/{FID}` branch (issue id counts only with a `.bkit/issues.jsonl` feature row, except for a bare word that only its `feat/{word}` branch makes a `FID`); none → `ISSUE_ID=""`, no-issue warning, issue-tied calls skipped, but a prompt with only a bare number → asks for the issue (ship asks before it reads any `FID` or branch); non-slug branch suffix with no named `FID` → asks for a rename. In a GitHub Actions run each of these questions stops the run instead. Never creates an issue | `<id>`, `<github_issue>`, `GitHub issue:`, `ISSUE-N`, `#N`, `owner/repo#N` and `/issues/N` links into the `origin` repo; then FID / branch recovery | `<id>`, `<linear_issue>`, `Linear issue:`, `issue KEY`, `ISSUE-KEY`, `/issue/KEY` links with the `bkit.tracker.linear.team` prefix, a bare key only with `bkit.tracker.linear.team` set; then FID / branch recovery | `<id>`, `<jira_issue>`, `Jira issue:`, `issue KEY`, `ISSUE-KEY`, `/browse/KEY` links on the `bkit.tracker.jira.site` host with the `bkit.tracker.jira.project` prefix, a bare key only with `bkit.tracker.jira.project` set; then FID / branch recovery | no issue; `ISSUE_ID=""` |
| `fid-format` | FID slug regex assertion. `ISSUE_ID` empty (any tracker) → any lowercase slug; a minted FID has no all-digit word; a finished minted name repeats as `-b`, `-c`, … (`bkit fids resolve`) | `^[0-9]+-[a-z0-9-]+$` | `^[a-z]+-[0-9]+-[a-z0-9-]+$` | `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` | no strict assert |
| `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
| `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
| `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`, `bkit:question`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
| `issue-update-review` | Close hand-off keeps phase, sets `next:*` where applicable and clears `bkit:question`. Printed `labels: null` (failed engine read) → one MCP read of the labels, then write them plus `add` minus `remove`; the read failing → write Step 1 `LABELS` plus `add` minus `remove` | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
| `issue-update-failed` | Additive `bkit:failed` (clears `bkit:question`); `next:debug` only for an explicit debug target, otherwise clears `next:*` after the lock and keeps the waiting `next:*` before it. Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
| Waiting handover (`--question`) | Additive `bkit:question` while keeping the phase label and clearing `bkit:failed` and `next:*`; `workflows handover --post --question` writes labels and review state (printed `labelsWrite.done: false` → same one-read MCP fallback as `issue-update-failed`) | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
| `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes). Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove` | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
| `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
| `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
| `issue-blockers-check` | Gate on open blockers | parse body marker → read states | `get_issue` relations | JQL `linkedIssues(KEY, "is blocked by") AND statusCategory != Done` | skip |
| `kill-switch-check` | Re-read the labels after the push (build Step 16, debug Step 11); the run is already finished, so an absent `bkit:auto` stops nothing and only adds a line to the final message; skipped when `ISSUE_ID` empty | label check | label check | label check | inactive |
| `pr-body-metadata` | Parse PR-body issue / FID marker; FID-only marker (no issue) → `issueId: null`, `/bkit-auto` fails closed | `pull_request_read` + parse | same (GitHub PR) | same (GitHub PR) | FID-only, no fail-closed |
| `pr-body-marker` | Literal PR-body marker line; no issue → `<!-- bkit:fid={FID} -->` alone | `<!-- bkit:issue=#{ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:fid={FID} -->` |

The set of phase labels, and how additive labels work, are in `.bkit/workflows.md` § Tracker Integration.

## Issue shapes

Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue's body uses one of three evidence shapes (`idea`, `change` or `bug`), chosen independently of its tracker role. People file issues through the shipped starters (`bkit-feature.yml`, `bkit-task.yml` and `bkit-bug.yml` in `.bkit/templates.md` § Issue forms). A `Feature` whose requirements are already settled or plan-ready can use the `change` headings while keeping `type: Feature` and label `feature`. An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.

- Settled single-PR work defaults to a `change`-shape issue with `### Tasks` blocks, `next:build` and `/bkit-build`. When unsure on a settled single-PR change of `<= 10` tasks with no multi-step handoff or migration trigger, choose `next:build`.
- Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
- Choose `/bkit-design` (`idea` shape, `next:design`) from the work alone (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never from whether a human is live (attended or unattended mode).
- When 1-3 bounded questions remain before a workflow starts, propose any obvious default, ask the human upfront, wait for the answers if needed, record the decisions in the issue, write `### Tasks` and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger above applies). Never defer 1-3 minor or obvious defaults to `/bkit-plan`.
- Every shape asks for `Smallest fix` (the smallest change that gives the outcome, what it leaves out and what it gives up) and `How it was found` (seen on a real run, or found only by reading code). Both are optional; workflows carry an answer forward and never ask again for one already given.
- Add no unscheduled mid-workflow pauses, while keeping scheduled decision points (such as `/bkit-design` Step 3 — Grill) as defined.

<!-- prettier-ignore -->
| Shape | When | Next command | Sections (**required**) |
| --- | --- | --- | --- |
| idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, Smallest fix, How it was found, References |
| change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, Smallest fix, How it was found, References |
| bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, Smallest fix, How it was found, References |

**Change shape syntax** (the plan keeps it word for word):

- Success Criteria: <=5 bullets, each an observable outcome.
- Open Questions & Assumptions: record an owner's decision as `**Decided (owner, {YYYY-MM-DD}):** {decision}`. A plan converted at build start keeps each such line.
- Edge Cases: `| Scenario | Expected Behavior |`.
- Derived Test Matrix: `| Test description | Type | Target file |` in the issue; the plan form is the four columns `Test description | Type | Target file | Task`, with `Task` last. Type = the lowest tier that exercises the test, named as in `docs/testing.md`. Exactly one task covers each row.
- Tasks, in build order, as task group and task blocks (`docs/templates/bkit-plan.md` § Agent Execution Runbook), sized by `package.json` `bkit.workflows.plan.tasks`:
  - Pack tasks into the fewest groups where each group holds <= `bkit.workflows.plan.tasks.maxPerGroup` tasks (default 5) and <= `bkit.workflows.plan.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25), without splitting off a 0-test docs or rebuild tail group when the preceding group has room.
  - Each task has 1 to `bkit.workflows.plan.tasks.maxTestsPerTask` tests (default 10) across <= `bkit.workflows.plan.tasks.maxTestFilesPerTask` test files (default 3), or `n/a — {reason}` for docs, config, a pure refactor, or E2E / @live only.
  - The fields are the plan's: `CREATE` / `READ` / `UPDATE` / `DELETE` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `DEPENDS ON` (task numbers, in the same or an earlier group), `DONE WHEN`, `TEST FIRST`, and `TEST EXCEPTION` (owner only), which counts once it is committed alone in the plan.
  - An issue's `TEST EXCEPTION` is a request. Convert copies it word for word, `bkit tests green` refuses it (`exception-refused`, or its tests stay `unproven`), and the owner confirms it at the build's Decision Pause, where Accept rewrites it with the owner's reason and date. An honoured exception clears each named test's missing red. For a named test whose file was never written, it also clears the check that the test passes, and `bkit tests green` lists the test under the exception as accepted unwritten.
  - With a plan file, the build reads both. Where the issue and the plan disagree, the newer text wins, and comments posted after the plan's last commit send the build through convert before any code.

  The form `.github/ISSUE_TEMPLATE/bkit-task.yml` shows the same fields:

  ```text
  <!-- bkit:group 1 start -->
  ### TASK GROUP 1: {title}
  <!-- bkit:task 1 start -->
  - [ ] **TASK 1:** {change}
    - **UPDATE:** `{symbol}` in `{file}`: {what}
    - **READ:** `{file}`: {what}
    - **DONE WHEN:** {verifiable check}
    - **TEST FIRST:**
      - `{test file}` `{test name}` fails on {what goes wrong}
  <!-- bkit:task 1 end -->
  <!-- bkit:task 2 start -->
  - [ ] **TASK 2:** {change}
    - **CREATE:** `{new file}`: {what}
    - **DELETE:** `{symbol}` in `{file}`: {what}
    - **DEPENDS ON:** 1
    - **DONE WHEN:** {verifiable check}
    - **TEST FIRST:**
      - `{test file}` `{test name}` fails on {what goes wrong}
    - **TEST EXCEPTION:**
      - `{test file}` `{test name}` — {owner's reason}
  <!-- bkit:task 2 end -->
  <!-- bkit:group 1 end -->
  ```

- `/bkit-build` with no plan converts the issue into a plan first. Nothing ticks issue boxes.

**Machine-read lines** — exact syntax, anywhere in the body. Nothing else in References is fetched:

<!-- prettier-ignore -->
| Line | Read by | Effect |
| --- | --- | --- |
| `**Parent design:** [{FID}-design.md](https://github.com/{OWNER_REPO}/blob/dev/docs/plans/{YYYYMM}/{FID}-design.md)` | plan Step 1 | sets `PARENT_FID` → design = spec source; absent → the design made on the same issue (`bkit workflows start`) |
| `**Workstreams:** WS-1, WS-2` | plan Step 1 (`bkit workflows start`) | the `WS-N` ids the plan covers → plan-generate Context; plan scoped to those workstreams of the parent design; absent → the whole design |
| `**Audit reports:** docs/audits/{YYYYMM}/{slug}.md (findings {ids})` | plan Step 1 | each path → `AUDIT_PATHS`; path not a file → Failure Path |
| `###### bkit:blocked-by start` · `- #{N}` per line · `###### bkit:blocked-by end` | build `issue-blockers-check` (github; linear / jira → native relations) | any listed issue open → build stops |
| `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
| `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |

**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` queue label when waiting for another workflow, including alongside a completed phase (`.agents/rules.md` § Tracker next labels). Active or merged issues without `bkit:failed`, standing issues, and parents whose remaining work is all in sub-issues carry no queue label. The type label is the adopted tracker guide's role label (`feature`, `task` or `bug`, chosen per its § Choose Feature, Task or Bug and paired on github with the native issue type). Without the guide it is the tracker's own: `enhancement` / `bug` on github, and the team's labels on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the work type carries the type. Never add a phase label or a `bkit:*` label by hand, because workflows set them (`.bkit/workflows.md` § Tracker Integration).

**Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:

<!-- prettier-ignore -->
| Source | Shape | Carry |
| --- | --- | --- |
| audit run, tracker wired, no open audit parent for its template (`Parent: missing`) | audit parent (below) | template path line |
| audit `Suggested Issues` row | by `Next Step`: `/bkit-design` → idea; `/bkit-plan`, `/bkit-build` → change; `/bkit-debug` → bug; `manual` → plain task | `**Audit reports:**` line with the row's finding IDs; when `Project Rules` links a local `How to organise work in the tracker` guide, parent = the owning delivery `Feature` or `Area` issue and plain reference `#N — {title}` to the audit (NEVER `Closes #N`); without that guide, sub-issue of the template's audit parent (linear → `parentId`; jira → `parent`) |
| design `Suggested Plans` (`P-N`; 2+ → design summary next step; 1 → planned on the design's own issue) | one issue per plan, never per workstream; title = plan name; body = its deliverable and covered workstream scopes, spec left to design; filed in `Requires` order | `**Parent design:**` line; `**Workstreams:**` line = its `Covers` ids; blocked-by block = plan issues filed for its `Requires` (linear → `blockedBy` relation; jira → `Blocks` link, `inwardIssue` = blocker) |
| roadmap item with no issue (ledger row, audit candidate) | by recommended command, as audit row | ledger `key` / report path in References |

**Audit parent** — one standing issue per audit template, shared by every run of that template, including adopted `Manage: Audits` templates awaiting a first run. No audit parent is opened per run, and none spans templates.

<!-- prettier-ignore -->
| Field | Value |
| --- | --- |
| Title | template H1 in sentence case: first word and names capitalised, the rest lowercase (`Security audit`, `CI performance audit`) |
| Body | names `docs/templates/bkit-audit-{slug}.md` verbatim (`@bkit-audit-generate` finds the parent by this path); run line `@bkit-audit-generate docs/templates/bkit-audit-{slug}.md #{N}` (linear / jira `KEY-N`); report path `docs/audits/{YYYYMM}/{slug}.md` |
| Labels | adopted local guide → `audit` (no workflow, `next:*`, `bkit:*` or executable size); otherwise project's own (e.g. `maintenance`), with no workflow, `next:*` or `bkit:*` label — it runs no workflow |
| Milestone | project's own, the way the repo already assigns milestones; none fits → empty |
| State | stays open; runs NEVER close it; filed issues reference it as `#N — {title}`, NEVER `Closes #N` |
| Children | when `Project Rules` links `How to organise work in the tracker` → none (findings file under their delivery `Feature` or `Area` parent and cite `#N — {title}` + `**Audit reports:**`, NEVER `Closes #N`); without that guide → issues filed from its runs' `Suggested Issues` (github sub-issues; linear `parentId`; jira `parent`) |
| Comments | one `### Audit Summary: {slug}` comment per run — posted by the run when named or found; a newly filed parent gets the run's saved `parent-comment.md` as its first comment |

## github — Projects v2 board (optional)

`issue-update-status` reads `package.json` `bkit.tracker.github` = `{ project, progress, review }`, which is non-secret and committed, and has the same shape as `bkit.tracker.linear` / `bkit.tracker.jira`:

<!-- prettier-ignore -->
| Key | Value | Default |
| --- | --- | --- |
| `project` | Board URL as the browser shows it: `https://github.com/orgs/<org>/projects/<n>` or `https://github.com/users/<login>/projects/<n>`; a trailing `/views/<n>` is fine. `false` = board sync off (silences `github-project-board-sync-unconfigured`). | absent → board sync skipped |
| `progress` | Status option name set when a phase starts | `In progress` |
| `review` | Status option name set on hand-off | `In review` |

The defaults match GitHub's Kanban and Team planning board templates. A `/orgs/` URL → MCP `owner_type: "org"`, and a `/users/` URL → `"user"`.

Board sync needs the `projects` toolset in the GitHub MCP server's `X-MCP-Toolsets` header (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `~/.gemini/config/mcp_config.json` on Antigravity — see `.bkit/providers.md` § MCP config asymmetry — GitHub tracker) and a `BKIT_GH_TOKEN` that reaches the board:

- An org board needs a fine-grained PAT with org Projects R/W.
- A personal board, or a token spanning owners, needs a classic PAT with `project`.

`update_project_item` finds the item by `item_owner` / `item_repo` / `issue_number`, and sets Status by option name. The sync is best-effort and never gates: a failure is retried once after 5s, and then the workflow continues. `Done` is never written: the ship terminal sets `review`, and a human moves the item to Done on acceptance (§ `issue-update-merged` in `.bkit/workflows.md`).

## linear — notes

Linear `ISSUE_ID`s carry the team prefix (e.g. `TEAM-123`), and the FID inherits it (`team-123-slug`). GitHub FIDs are numeric-only (`123-slug`). With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. Cross-provider scripts must tolerate all three shapes. `bkit repo info` prints `trackerTeam` / `trackerProject` from `package.json` `bkit.tracker.linear.team` / `bkit.tracker.linear.project`. When they are null, the related search is unscoped. Linear has no separate project board: the issue state carries the status, so `issue-update-status` is a no-op.

Linear `save_issue` is all-or-nothing: one state or label name the team lacks rejects the whole call, valid fields included, and Linear never creates the missing name. A default team has states Backlog / Todo / In Progress / Done / Canceled / Duplicate and labels Improvement / Feature / Bug. Workflows therefore write labels and state in separate calls, labels first. Each label the transition adds (`add` from `bkit issues labels` / `bkit workflows fail`) is created first with `save_issue_label({ name })`, as a workspace label. An `already exists` answer counts as done. Phase start sets state `bkit.tracker.linear.progress` (default `started`, a state type every team has). Hand-off, Failure Path and ship terminal set state `bkit.tracker.linear.review` (default `In Review`); on a team without it the state call fails alone, is logged `Unapplied`, and the issue keeps its started state while `bkit:merged` / `bkit:failed` carry the hand-off. Label names resolve case-insensitively.

## jira — setup and notes

bkit supports Jira Cloud only. `ISSUE_ID` is the issue key (`PROJ-123`), which gives the FID `proj-123-slug`. With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. The MCP server `jira` is the Atlassian Rovo MCP at `https://mcp.atlassian.com/v2/mcp`, with the header `Authorization: Bearer ${BKIT_JIRA_API_KEY}`. The engine speaks to the same server over HTTP with the same key (`initialize` → `Mcp-Session-Id` → `tools/call`), through `getJiraIssue`, `executeRead`, `addOrEditJiraIssueComment`, `editJiraIssue`, `transitionJiraIssue` and `searchJiraIssuesUsingJql`. The `jira` MCP server is the fallback when a verb prints `tracker.done: false`. Workflows run locally, and no Jira-side trigger starts cloud runs.

<!-- prettier-ignore -->
| `package.json` `bkit.tracker.jira` key | Value |
| --- | --- |
| `site` | `https://<site>.atlassian.net` — every call's `cloudId`; bare `<site>` rejected |
| `project` | project key (`PROJ`); scopes related search + `bkit-utility-update-tracker`; absent → unscoped |
| `progress` | status phase start moves to; default `In Progress` |
| `review` | status hand-off, Failure Path and ship terminal move to; default `In Review` |

**Setup** (once):

1. An org admin opens https://admin.atlassian.com → the org that owns `<site>.atlassian.net` → **Rovo** → **Rovo MCP server** (or searches the admin for `mcp`) → **Authentication**, and turns **Allow API token authentication** on. Under **Permissions**, allow **Read**, **Write** and **Search**. **Delete** and **Manage** are not needed. **Connectors** is the wrong page, and **Domains** applies to OAuth only.
2. Each person opens https://id.atlassian.com/manage-profile/security/api-tokens → **Create API token with scopes** (not classic) → app **Atlassian MCP V2** (not **Jira**, not **Atlassian MCP**) → the Jira read / write / search scopes (`read:jira:agent-interface`, `write:jira:agent-interface`, `search:jira:agent-interface`). Copy the token, which is shown once, into `BKIT_JIRA_API_KEY` in `.bkit/.env`, then run `direnv allow`. The token works on MCP only, and the Jira REST API answers 401.
3. Run `bkit install --tracker=jira`, then set `bkit.tracker.jira.site` and `bkit.tracker.jira.project`. In Claude, approve the project `.mcp.json` once in an interactive `claude` session. Until then, `claude mcp list` shows "Pending approval".

### Authentication troubleshooting

The scoped **Atlassian MCP V2** token is a personal API token used as `Bearer` by bkit's Rovo transport. It needs no account email. The API-token management page alone does not identify the token's app or scopes. Jira REST guidance about `Basic` authentication with an email does not establish the authentication contract for this MCP endpoint.

For an authentication failure:

1. Read this section and the project's active `docs/knowledge.jsonl` entries before asking for credentials. Check related tracker decisions and comments when the owner says the setup worked previously.
2. Check that the running process loads `BKIT_JIRA_API_KEY` from the intended `.bkit/.env`, including in a linked worktree. After a credential update, compare the loaded and saved values without printing either value, and check for surrounding whitespace. Report presence and equality only.
3. Verify the setup above: the token's app and scopes, the org's API-token permission, the `/v2/mcp` endpoint, the `Bearer` header and a non-default `User-Agent`. A scripted probe must use the engine's `initialize` handshake before tool calls.
4. **If** initialization still returns HTTP 401 with `invalid_token` → record that the endpoint rejected the configured credential and which checks passed. Ask the owner to verify or replace the scoped token locally. Do not infer a missing email, switch to `Basic`, or add an email setting from this response. Tool schemas and write behaviour remain unverified until authentication succeeds.

**Behaviour workflows rely on:**

- Status changes only by transition. Workflows list the issue's transitions (`executeRead` `listJiraIssueTransitions`) and fire the one whose `to.name` = the target status. When none matches, the status change is `Unapplied`, and the labels still land. Basic team-managed boards may lack `In Review`, so set `bkit.tracker.jira.review` to a status the board has.
- Labels: `getJiraIssue` returns them only with `view: "evidence"` (or `"full"`). `editJiraIssue` replaces the whole set. Jira creates a label on first use. Stored labels are case-sensitive, and JQL search is not.
- Comments are posted as markdown, stored as Atlassian Document Format, and read back as markdown with the same meaning but not the same bytes (`-` bullets → `*`, `*em*` → `_em_`, extra blank lines; checkboxes and `> [!NOTE]` alerts come back escaped). One comment that Jira cannot express in markdown (a mention, an image, a panel) turns its whole page to HTML (`appliedContentFormat: "html"`), so reads by the engine and by the MCP fallback re-read that page one comment per call. A comment holds at most 32,767 characters, so the engine splits a longer one at line breaks into consecutive comments, each opening with `###### bkit:generated` and then `_(part i/n)_`.
- Blockers use the native `Blocks` link. `createJiraIssueLink` reads backwards: `inwardIssue` = the blocker, and `outwardIssue` = the blocked issue.
- No type labels exist: the work type (Bug / Task / Story) carries the type.

<!-- prettier-ignore -->
| Symptom | Fix |
| --- | --- |
| HTTP 401 with `invalid_token` during initialization | Follow § Authentication troubleshooting; the response alone does not identify why the credential was rejected. |
| Only 4 tools listed (`getTeamworkGraphContext` …), no Jira tools | URL `/v2/mcp`, not `/v1/mcp` |
| Every call: `Cloud id: … isn't explicitly granted by the user` | Scoped **Atlassian MCP V2** token sent as `Bearer`, not classic token or `Basic` |
| `missing the scope claim` | Classic token → create token with scopes |
| `Failed to fetch cloud ID for: <site>` | `bkit.tracker.jira.site` = full `https://<site>.atlassian.net` |
| `Request must be an initialize request if no session ID is provided` (scripted call) | `initialize` first, then send `Mcp-Session-Id` |
| HTTP 403 Cloudflare 1010 (scripted call) | Send a non-default `User-Agent` |
