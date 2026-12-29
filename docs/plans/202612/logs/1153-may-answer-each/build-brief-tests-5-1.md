# Brief: group 5 — Challenge round 2 findings (tests)

Plan: Managed-Run Ask-Point Authority Implementation Plan

## Why and what

### Context

**Workstreams covered:** `WS-1`, `WS-2`, `WS-3`, `WS-4` (single `P-1` plan from `docs/plans/202612/1153-may-answer-each-design.md`). **Workstream dependencies:** `WS-1` requires `[]`; `WS-2` requires `[WS-1]`; `WS-3` requires `[WS-1, WS-2]`; `WS-4` requires `[WS-1]`.

Rules in `.agents/rules.md`, workflows in `.bkit/core/workflows/*.md`, and prompts in `.bkit/core/prompts/*.md` bind every agent, including the `/bkit-manage` manager. Several rules already allow orchestrator action inside `/bkit-*` workflows, while others ask a human with no managed-run clause, and paired build/debug prompt clauses still hardcode `by` = `owner`. This plan settles every ask-the-human point into one canonical four-group table (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only) inside `.bkit/core/.bkit/workflows.md`, applies the owner's settled design decisions (`Q1:A` and `Q2:A`), updates only Group 2 and Group 3 rules plus paired Group 2 prompt clauses word-neutrally across all five host mirrors, adds a CI Vitest parity audit registered in `docs/testing.md`, and reconciles `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` with zero runtime `dist/` code.

**Related Issues:**

- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (open, referenced) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (open, referenced) — https://github.com/cbartens/bkit/issues/1073
- #1074 — Local landing and batch push for managed runs (open, referenced) — https://github.com/cbartens/bkit/issues/1074
- #1143 — Guard: refuse once instead of asking; manager reviews retries (closed, prerequisite landed on `dev`) — https://github.com/cbartens/bkit/issues/1143
- #1151 — Rules: say what to do in a workflow when a rule asks a person (closed, prerequisite landed on `dev`) — https://github.com/cbartens/bkit/issues/1151
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open, downstream consumer of this table) — https://github.com/cbartens/bkit/issues/1164
- #1180 — Rules: one decision order for all agents, Project Goals break ties (closed, prerequisite landed on `dev`) — https://github.com/cbartens/bkit/issues/1180
- #1193 — Status rows: one set of types for owner and manager directions (closed, settled attribution schema landed on `dev`) — https://github.com/cbartens/bkit/issues/1193

---

### Narrative

As the repository owner running `/bkit-manage` across multiple issues, I want every ask-the-human rule and pause across `.agents/rules.md`, the workflows, and the prompts to state clearly whether the manager may answer it (as its own assumption or under a run-start standing permission) or whether it always requires me. Workers and the manager can then keep multi-issue runs moving without contradicting the written rules or crossing owner-only boundaries, while ad hoc sessions and standalone `/bkit-*` runs keep their exact current behaviour.

### Success Criteria

- Every ask-the-human point across `.agents/rules.md` (including rules added by `#1143`, `#1151`, and `#1180`), `.bkit/core/workflows/*.md`, and `.bkit/core/prompts/*.md` (including shared prompt clauses) is inventoried in one canonical table inside `.bkit/core/.bkit/workflows.md`, sorted into the four authority groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), and signed off by the owner before any rule wording changes land.
- The canonical table uses stable row keys and consumer-clean prose so `#1164` can append its one-time-pass column directly to the same table without duplicating the inventory or leaking internal identifiers.
- Only Group 2 and Group 3 rules (plus paired Group 2 prompt-body clauses in `.bkit/instructions.md` and two diagnosis/remediation prompts) gain managed-run exception wording, explicitly tied to an active managed run (`<git-common>/bkit-outbox/manage/*/active`), while Group 1 and Group 4 rules remain unweakened and standalone `/bkit-*` runs and ad hoc chats behave identically to today.
- The `#260` design document, `/bkit-manage` expectations, live `#1193` status row shapes (`owner-answer.by`, `directed-*` `by` / `via` / `words`, `decision-answer` `step` / `goal`), planned `#260` WS-5/WS-11 additions (`decisions apply --by=manager`, `manage-permission`), and the rules name the exact same manager-answerable points and attribution rules with no contradiction on paper, backed by an automated parity check.
- A `docs/decisions.jsonl` row (confirmed as `decided.by: owner`) records the four groups, who answers in each, the active-run boundary, and the bkit-repo-only Group 4 classifications (`bkit migrations` and `bkit:text:ceiling update`).

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Building the manager's answer command and downstream attribution readers (`bkit decisions apply --by=manager`, `owner-answer` / `DecisionAnswerRow` `via` / `words` validation, `summary.ts` `## Decisions Taken Without You`, `bkit-harvest.mjs` + `commands/workflow/status.ts` wait/friction separation, `docs/observability.md`) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals; `docs/deferrals.jsonl` key `1153-manager-answer-command-and-attribution-readers`) — `#1153` decides who may answer each ask point; `#260` WS-5, WS-14, and `#1073` implement the runtime command and attribution readers. | `#260` WS-5, WS-14, and `#1073` |
| Building the managed-run guard tier, permission verb, and stale-`active` diagnostics (`#260` WS-7 hook tier, `guardrails-tiers.js` diagnostics, `bkit manage record --permission` in WS-11, `bkit doctor` / `bkit check` stale-`active` check) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals; `docs/deferrals.jsonl` key `1153-managed-run-guard-tier-permission-verb-and-stale-active-diagnostics`) — base rules stay complete across all five hosts (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`); hook enforcement and permission commands belong to their own workstreams. | `#260` WS-7, WS-11, and `#1073` |
| Wiring managed-run ask-point flows into phase workflows (`.bkit/core/workflows/*.md`, `manage say`, retrospective post-startup `by: manager` attribution for Q2=A) | `Exempt` (`scope-declared` in design § Out of Scope; `docs/deferrals.jsonl` key `1153-wire-managed-run-ask-flows-into-phase-workflows`) — workflows already read `.agents/rules.md` at run time; wiring unbuilt `bkit manage` commands violates `Verify symbols first` and grows workflow word count. | `#260` WS-14 and `#1073` |
| One-time owner passes and their engine check (`One-time pass` 7th column: `` `pass\|manual\|hard-deny` ``) | `Exempt` (`scope-declared` in design § Out of Scope and issue § Constraints and non-goals; `docs/deferrals.jsonl` key `1153-one-time-owner-passes-and-engine-check`) — `#1164` builds pass verification directly on top of `#1153`'s canonical table in its own cycle. | `#1164` |
| Runtime TypeScript ask-policy registry in `.bkit/core/engine/shared/` | `Exempt` (`scope-declared` in design § Out of Scope; `docs/deferrals.jsonl` key `1153-runtime-typescript-ask-policy-registry`) — zero production callers exist until WS-5, WS-7, or `#1164` land (`489-no-code-without-a-production-caller`, `No speculative scope`). | Future `#260` WS-5 / WS-7 or `#1164` when a runtime caller exists |
| In-flight sibling ask points (`#1155` configured protected files, `#1188` escalate cap) | `Exempt` (`scope-declared` in design § Out of Scope; `docs/deferrals.jsonl` key `1153-in-flight-sibling-ask-points-1155-1188`) — neither has landed in `.bkit/core/workflows/*.md` on this branch yet; `ask-point-authority.test.ts` will require their Group 4 rows automatically when they merge. | `#1155` and `#1188` |
| Adding a managed-run guardrails hard-deny rule in `.bkit/core/hooks/guardrails-tiers.js` for `bkit status row --type=owner-answer --field=by=owner` | `Exempt` (`scope-declared` from `#1188` deferral re-pointed out of `#1153`'s zero-runtime-code policy scope; `docs/deferrals.jsonl` key `1188-guardrails-hard-deny-owner-answer-in-managed-run`) — hook-tier runtime additions belong to `#260` WS-7 rather than `#1153`. | `#260` WS-7 |

## Where it fits

- Group 1: Canonical Ask-Point Inventory, Group 2/3 Rule & Prompt Sync, Parity Audit & `#260` Reconciliation — done
  - TASK 1: Add the canonical managed-run ask-point authority inventory to `.bkit/core/.bkit/workflows.md` and create `ask-point-authority.test.ts` — done
  - TASK 2: Update Group 2 and Group 3 rules and paired prompt clauses word-neutrally and sync all five host mirrors — done
  - TASK 3: Register `ask-point-authority.test.ts` in `docs/testing.md` — done
  - TASK 4: Reconcile `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` across all twenty-four affected sites — done
- Group 2: Challenge round 1 findings — done
  - TASK 5: Adding an unclassified `PAUSE_QUESTION`, `**Q1 — ...:**` prompt, per-workflow `owner-pause`, or prose `reason=` wait passes the workflow authority audit silently — done
  - TASK 6: Deleting or swapping Group 4 `prompt:*` rows or writing `by: manager` attribution on a Group 4 row in `.bkit/core/.bkit/workflows.md` passes CI silently — done
  - TASK 7: Manager delegation added to `.bkit/core/prompts/bkit-build-plan-convert.md` (`TEST EXCEPTION` or `Sensitive-file changes`) bypasses the Group 4 prompt non-delegation check — done
  - TASK 8: Manager delegation added to `bkit-build-plan-convert.md` (`Sensitive-file changes` injection gate), `bkit-debug-failure-diagnose.md`, remediation/task `TEST EXCEPTION` lines, Group 4 workflow pauses, or any non-first matching prompt line bypasses the Group 4 non-delegation audit — done
  - TASK 9: A new owner-only workflow pause reusing `--field=reason=decision` (new `PAUSE_QUESTION`, `Q1`, or `Action needed` gate) or reordered `owner-pause` flags silently passes `ask-point-authority.test.ts` unclassified and risks Group 2 manager auto-answering — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: Deleting `prompt:sensitive-file-fix-now`, `prompt:plan-confirmation-boxes`, and `prompt:owner-decision-immutability` from the canonical authority table silently passes `ask-point-authority.test.ts` because Group 4 count allows `>= 20` on 23 rows and `hasSensitiveFilePromptRow` uses `.some(...)` — done
  - TASK 11: Prose-header leaks, backticked `#NNNN` issue IDs, non-`1153` ledger keys, and non-EOL `Recommended: none` phrases bypass `validateAuthorityTable` in shipped `.bkit/core/.bkit/workflows.md` — done
  - TASK 12: `parseAuthorityTable` and `splitEscapedPipeRow` miscompute line numbers after fenced duplicate headings, parse fenced pipe blocks as rows, swallow missing separator rows or closing pipes, and merge cells on `\\|` — done
  - TASK 13: Canonical authority resolution omits fail-closed (`unclassified` to Group 4) and Group 4 precedence over Group 2/3 while `rule:sensitive-files` omits build/check configs and the fail-closed default, letting a manager misclassify a sensitive gate-config opt-out or unclassified pause as Group 2 — done
  - TASK 14: Take over two Group 1 tests in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` to replace the loose `byGroup["4"].length >= 20` check and `hasGroup4Row` `.some(...)` regex substring checks with exact `EXPECTED_GROUP4_COUNT` (`23`) and exact `byPoint` lookups — done
- Group 4: Challenge round 2 findings — done
  - TASK 15: Delegating Group 4 owner-only workflow instructions in `bkit-ship.md` (`Confirm Assumed Items` body/`--by=owner`), `bkit-build.md` (`Sensitive files` gap, `hard-blocker-accept`, `Accept` by owner, `TEST EXCEPTION`), `bkit-debug.md` (`Q1 — Sensitive file` approval/routing body), `bkit-design.md`/`bkit-plan.md` (`Open Questions` owner answers), or a weakened prompt `TEST EXCEPTION` line bypasses `collectGroup4WorkflowSurfaces` / `collectGroup4PromptSurfaces` — done
  - TASK 16: Downgrading any of the nine unpinned Group 4 rules (`rule:production-merge`, `rule:pushes`, `rule:major-changes`, `rule:decision-order`, `rule:smallest-change`, `rule:scope-discipline`, `rule:plan-revisions`, `rule:tracker-context-cut`, `rule:check-secrets-first`) by swapping with a Group 1 rule passes `ask-point-authority.test.ts` silently and drops that rule from Group 4 non-delegation auditing — done
  - TASK 17: Delegating Group 4 workflow authorization bodies (`bkit-ship.md` `Confirm Assumed Items`, `bkit-build.md` `Sensitive files` gap / `APPROVED_SENSITIVE` / `Accept` / `TEST EXCEPTION`, `bkit-debug.md` `Sensitive file` approval, or hyphenated `managed-run` wording) bypasses the Group 4 non-delegation audit — done
  - TASK 18: Swapping unpinned Group 4 security rules (`rule:production-merge`, `rule:pushes`, `rule:check-secrets-first`, `rule:major-changes`, or five other owner-only rules) with an unpinned Group 1 or Group 2 rule downgrades production-merge, `main`-push, or secret rules out of Group 4 and silently removes them from Group 4 non-delegation enforcement — done
  - TASK 19: Unclassified workflow pauses using plain `PAUSE_QUESTION` values (per `authoring.md`), digits in `PAUSE_QUESTION`, quoted or space-separated `owner-pause` flags (accepted by `parseFlags`), or `\`-continued multiline `status row` commands bypass `findUnclassifiedWorkflowPauses` — done
- Group 5: Challenge round 2 findings — this group
  - TASK 20: Leaked `#NNNN` tracker IDs, internal ledger keys, bkit-repo-only rules/scripts, or bare `Recommended: none` in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable` — open
  - TASK 21: `parseAuthorityTable` accepts a GFM-invalid separator row whose column count disagrees with the header with zero diagnostics and misparses inline triple-backtick code spans as unclosed fences — open
  - TASK 22: Adding an unclassified workflow pause with quoted `--field=reason="…"`, `**Q{n} — …:**` headings, digit-bearing `PAUSE_QUESTION`, prose combining `--type=owner-pause` and `reason=…`, or a `PAUSE_QUESTION` token colliding with English trigger words silently bypasses `findUnclassifiedWorkflowPauses` — open
  - TASK 23: Internal `#NNNN` issue IDs, ledger keys, repo-only script references, bare `Recommended: none`, and repo-qualified issue refs placed in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable` and ship to consumers unchecked — open

## The work

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Leaked `#NNNN` tracker IDs, internal ledger keys, bkit-repo-only rules/scripts, or bare `Recommended: none` in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:452` · **Round:** 2
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` runs `checkConsumerCleanProse` across all non-table lines of the `#### Managed-run ask-point authority` section — including pre-table prose, post-table prose after the canonical table, and fenced example blocks inside the shipped section (skipping only unfenced canonical table rows already checked per cell) — returning structured diagnostics naming `file`, `point`, `line`, `invariant`, and `recovery`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority` fails on `validateAuthorityTable` returning `[]` when a synthetic section appends a post-table footnote naming `#1164`, `1153-managed-run-ask-point-authority`, and `bkit:text:ceiling` or includes a fenced block naming `#1188`

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** `parseAuthorityTable` accepts a GFM-invalid separator row whose column count disagrees with the header with zero diagnostics and misparses inline triple-backtick code spans as unclosed fences
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:311` · **Round:** 2
  - **DONE WHEN:** `parseAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` enforces `cells.length === header.length` on the markdown separator row before transitioning to `in-table`, and only opens a backtick code fence when no backtick appears in the remainder of the opening line (CommonMark §4.5) so single-line inline triple-backtick spans never swallow headings or table rows
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans` fails on `parseAuthorityTable` returning `diagnostics: []` for a 6-column header followed by a 3-column `| --- | --- | --- |` separator row and returning a missing `<section>` diagnostic when a single-line inline triple-backtick span precedes `#### Managed-run ask-point authority`

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** Adding an unclassified workflow pause with quoted `--field=reason="…"`, `**Q{n} — …:**` headings, digit-bearing `PAUSE_QUESTION`, prose combining `--type=owner-pause` and `reason=…`, or a `PAUSE_QUESTION` token colliding with English trigger words silently bypasses `findUnclassifiedWorkflowPauses`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810` · **Round:** 2
  - **DONE WHEN:** `findUnclassifiedWorkflowPauses` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` parses quoted and space-separated `--field=reason=` flags (`--field=reason="…"`, `--field="reason=…"`, `--field reason=…`), does not suppress prose `reason=` checks via `else if` when `--type=owner-pause` appears without `--field=reason=`, extracts `**Q{n} — <literal>:**` headings (excluding `{placeholder}` templates and mapping `Draft acceptance scenario` to `ask:design.grill`), accepts digit-bearing `PAUSE_QUESTION` tokens (`[A-Z][A-Z0-9_]*`), and restricts `hasRowForPauseQuestion` fallback matching to backticked `` `VALUE` `` tokens instead of unbackticked English words in row triggers, with synthetic negative controls proving each form yields structured unclassified-pause diagnostics (cross-checked against `docs/security.md` § Trust boundaries)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions` fails on `findUnclassifiedWorkflowPauses` returning `[]` for quoted `--field=reason=` values, `**Q{n} — Protected file:**`, digit-bearing `PAUSE_QUESTION` (`GATE_2`), prose-word collision (`HIGH`), and a prose wait line containing both `--type=owner-pause` and `reason=new-wait`

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** Internal `#NNNN` issue IDs, ledger keys, repo-only script references, bare `Recommended: none`, and repo-qualified issue refs placed in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable` and ship to consumers unchecked
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:469` · **Round:** 2
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` runs `checkConsumerCleanProse` across every non-table line inside `#### Managed-run ask-point authority` (both before and after the table, including lines inside fenced blocks that ship verbatim to consumers), and `ISSUE_REF_RE` also catches repo-qualified `#NNNN` references and issue URLs (`owner/repo#NNNN`, `/issues/NNNN`), with synthetic negative controls proving post-table prose leaks, fenced-block leaks, and repo-qualified issue refs fail `validateAuthorityTable` with structured diagnostics (cross-checked against `docs/security.md` § Public repo content)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references` fails on `validateAuthorityTable` returning `[]` when `#1164`, an internal ledger key, `bkit:text:ceiling`, or a repo-qualified `owner/repo#1164` reference appears after the canonical table or inside a fenced block under `#### Managed-run ask-point authority`

<!-- bkit:task 23 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Canonical `#### Managed-run ask-point authority` table in `.bkit/core/.bkit/workflows.md` has six columns, all 43 rows (`8` Group 1, `17` Group 2, `1` Group 3, `17` Group 4), unique `Point` keys, valid `Group` values (`1`-`4`), preserves literal `—` and escaped pipe characters, rejects leaked internal IDs (`#NNNN`, ledger keys, `bkit migrations`, `bkit:text:ceiling`), and emits structured CI diagnostics (file, `Point`, invariant, recovery) on malformed or leaky rows | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Every entry in `ASK_POINTS` (`settings.ts`), every `owner-pause` `--field=reason=<r>`, prose `reason=draft` (`bkit-design.md`), every `PRE_STATUS_WAIT` site (verified in lockstep with `owner-wait-rows.test.ts`), `workflow:debug.ci-run`, post-summary open-question passes, `UNPROVEN` / `TEST EXCEPTION`, and `Confirm Assumed Items` maps to a classified table row (with Q1=A `workflow:debug.foreign-path` and Q2=A `workflow:startup.pre-status` in Group 2) | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Every ask-bearing bullet in `.bkit/core/.agents/rules.md` maps to a `rule:<id>` row validated against `.bkit/instructions.md` `## Rules` (including Q1=A `rule:commit-only-your-files` in Group 2 while exempting the synthetic consumer fail-closed key `rule:project-rules-confirm` in Group 4 from `parseRuleEntries` lookup), and every non-ask allowlist entry (including `Other parallel agents` and `New worktree`) carries a phrase/content guard that fails if ask/confirm wording is added | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 1 |
| Rendered `.bkit/workflows.md` mirror matches `.bkit/core/.bkit/workflows.md` `#### Managed-run ask-point authority` rows identically after `bkit upgrade` | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| Group 2 and Group 3 rule bullets carry mechanism-anchored active-run scoping (`bkit-outbox/manage/*/active` and bound child-FID scoping on `Decide or ask`, `Auto-apply`, `Tracker issue creation`, and `Commit only your files`; `in an active managed run` on `Fix code not gates`), and paired Group 2 prompt clauses in `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, and `bkit-debug-failure-diagnose.md` accept the `owner` or `manager` union | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| Reading Group 4 rows from the rendered `.bkit/workflows.md` mirror created by `bkit upgrade`, no Group 4 rule bullet in rendered `.agents/rules.md` and no targeted Group 4 prompt clause (`TEST EXCEPTION`, human-confirmation checkboxes, `decided.by: owner` immutability — permitting the untouched owner-approved phrase `build orchestrator after the owner approves it`) delegates to `manager`, `orchestrator`, `standing permission`, `run-start grant`, `managed run`, or `manage-permission`, red-proofed with a synthetic Group 4 delegation fixture asserting structured CI diagnostics | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 2 |
| rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 5 |
| rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 6 |
| Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 7 |
| Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 8 |
| workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 9 |
| authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 10 |
| validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 11 |
| parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 12 |
| authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 13 |
| canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 14 |
| every ASK_POINTS entry and workflow wait maps to a classified row | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 14 |
| Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 15 |
| validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 16 |
| Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 17 |
| validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 18 |
| findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 19 |
| validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 20 |
| parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 21 |
| findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 22 |
| validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 23 |

## Deviations

Owner-approved inventory sync against landed `dev` (`build-plan-current.md`):
- Replace `rule:ci-edits` with `rule:sensitive-files` (Group 4, Owner only, matching `.bkit/core/.agents/rules.md` `- **Sensitive files:**` and `.bkit/instructions.md` `### sensitive-files`).
- Add Group 4 (Owner only) rows for the newly landed `#1155` sensitive-file waits and prompt clauses (`bkit-debug.md` `**Q1 — Sensitive file:**` / `workflow:debug.sensitive-file`, `bkit-build.md` `Sensitive files` Decision Pause items, `### sensitive-file-blocked` / `### sensitive-file-fix-now`) and `#1237` hard-blocker Decision Pause items (`CHECK_HARM` and `UNSETTLED` in `bkit-build.md`).
- Keep Groups 1, 2, and 3 unchanged (`8` Group 1, `17` Group 2, `1` Group 3) and apply the exact 5-rule + 2-clause wording updates (`### decision-record-owner-words` is currently 29 words `override the default approach`, so updating ``by `owner` `` to ``by `owner|manager` `` stays `29 → 29` words, exact `0` net delta).
- Extend Group 4 negative non-delegation assertions to cover `Sensitive files` and `### sensitive-file-blocked` / `### sensitive-file-fix-now` (keeping `sensitive-file-fix-now` untouched as `owner`-only).
- Maintain exact `0` net word delta under current `scripts/gate/bkit-text-ceiling.json` (`prompts: 85283`, `workflows: 56873`); do NOT edit `scripts/gate/bkit-text-ceiling.json`.
- Follow `.bkit/core/.bkit/authoring.md` (§ Which Sections Apply) strictly before editing any agent-read file: plain complete sentences, zero filler/duplication, one instruction per bullet (no `;` chaining), conditions on their own lines (never inside `()`), zero `#NNNN` / ledger-key / consumer references in shipped consumer docs.
- Check `uptime` (1-minute load) immediately before every test or static-check command; only run below 1-minute load 10.
