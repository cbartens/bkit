Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Delegating Group 4 owner-only workflow instructions in `bkit-ship.md` (`Confirm Assumed Items` body/`--by=owner`), `bkit-build.md` (`Sensitive files` gap, `hard-blocker-accept`, `Accept` by owner, `TEST EXCEPTION`), `bkit-debug.md` (`Q1 — Sensitive file` approval/routing body), `bkit-design.md`/`bkit-plan.md` (`Open Questions` owner answers), or a weakened prompt `TEST EXCEPTION` line bypasses `collectGroup4WorkflowSurfaces` / `collectGroup4PromptSurfaces`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:861-866,906-952`; `.bkit/core/workflows/bkit-ship.md:387,391,407,424`; `.bkit/core/workflows/bkit-build.md:209,218-219,226,278,286-292,301,311`; `.bkit/core/workflows/bkit-debug.md:623-624,631,635-636,684`; `.bkit/core/workflows/bkit-design.md:627,639`; `.bkit/core/workflows/bkit-plan.md:527,539`; `.bkit/core/prompts/bkit-build-plan-convert.md:80`; cross-checked against `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection and `docs/testing.md:806` · **Prior:** C1-7
  - **DONE WHEN:** `collectGroup4WorkflowSurfaces` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` scans the full `## 🤖 Confirm Assumed Items` section of `bkit-ship.md` (including `Ask the owner`, `Owner only:`, and `decisions apply --by=owner`), all Group 4 lines of `bkit-build.md` (`Sensitive files` gaps and items including `not named in the plan`, `workflow:build.hard-blocker-accept` / `**Accept** by the owner` / `accepted by owner` / `--by=owner`, `TEST EXCEPTION` authoring, and `UNPROVEN` / `CHECK_HARM` / `UNSETTLED` clauses), the full Step 6 sub-step 5 and Step 8 sub-step 2 `Sensitive file` approval blocks of `bkit-debug.md`, and the full post-summary sub-step 8 `Open Questions` owner-answers blocks of `bkit-design.md` and `bkit-plan.md`; and `collectGroup4PromptSurfaces` collects every prompt line containing `TEST EXCEPTION` rather than only lines containing `NEVER`, with synthetic negative controls proving delegation on any of those surfaces fails `findGroup4DelegationViolations`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines` fails on `collectGroup4WorkflowSurfaces` and `collectGroup4PromptSurfaces` returning empty violations for synthetic delegation inside `bkit-ship.md` (`decisions apply --by=manager`), `bkit-build.md` (`Sensitive files` gap `not named in the plan` and `**Accept** by the owner or manager`), `bkit-debug.md` (`Recommended: none — only you or the manager can approve`), `bkit-design.md` (`user or manager answers Open Questions`), and `bkit-build-plan-convert.md` (`Write TEST EXCEPTION when manager approves`)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Downgrading any of the nine unpinned Group 4 rules (`rule:production-merge`, `rule:pushes`, `rule:major-changes`, `rule:decision-order`, `rule:smallest-change`, `rule:scope-discipline`, `rule:plan-revisions`, `rule:tracker-context-cut`, `rule:check-secrets-first`) by swapping with a Group 1 rule passes `ask-point-authority.test.ts` silently and drops that rule from Group 4 non-delegation auditing
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43-52,582-603,968-976,1109-1114,1205-1222`; `.bkit/core/.bkit/workflows.md:1091-1139`; cross-checked against `docs/security.md` § Release path, § Repository controls, and § Secrets and `.agents/rules.md` § Basic Principles, § Git, CI & Merges, and § Testing & Debugging · **Prior:** C1-9
  - **DONE WHEN:** `REQUIRED_GROUP4_POINTS` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` lists all `23` Group `4` `Point` keys (`11` `rule:*` including `rule:decision-order`, `rule:smallest-change`, `rule:scope-discipline`, `rule:major-changes`, `rule:sensitive-files`, `rule:plan-revisions`, `rule:tracker-context-cut`, `rule:pushes`, `rule:production-merge`, `rule:check-secrets-first`, `rule:project-rules-confirm`; `8` `workflow:*`; `4` `prompt:*`) so `validateAuthorityTable` rejects any Group `4` deletion or Group `1`/`2`/`3`-to-`4` swap with structured diagnostics naming the exact `Point` key, preventing downgraded Group 4 rules from dropping out of `group4RuleRowsFrom`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule` fails on `validateAuthorityTable` returning `[]` when `rule:production-merge` (Group `4`, `` `owner` ``) is swapped with `rule:no-downgrades` (Group `1`, `—`) in `CORE_WORKFLOWS_DOC`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Unclassified workflow pauses using plain `PAUSE_QUESTION` values (per `authoring.md`), digits in `PAUSE_QUESTION`, quoted or space-separated `owner-pause` flags (accepted by `parseFlags`), or `\`-continued multiline `status row` commands bypass `findUnclassifiedWorkflowPauses`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:765-774,810-847`; `.bkit/core/.bkit/authoring.md:212`; `.bkit/core/engine/commands/lib.ts:352-361`; cross-checked against `docs/security.md` § Trust boundaries and `docs/testing.md:806` · **Prior:** C1-8
  - **DONE WHEN:** `findUnclassifiedWorkflowPauses` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` joins `\`-continued lines before scanning `owner-pause` commands, extracts both backticked and plain `PAUSE_QUESTION` values including digits (``/`?PAUSE_QUESTION`?\s*=\s*`?([A-Z][A-Z0-9_]+)`?/g``), narrows `hasRowForPauseQuestion`'s fallback so unrelated uppercase trigger words like `HIGH` cannot mask a new `PAUSE_QUESTION`, and matches `--type=owner-pause`, `--type owner-pause`, and `--type="owner-pause"` paired with `--field=reason=...`, `--field reason=...`, or quoted `reason="..."` in any flag order
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands` fails on `findUnclassifiedWorkflowPauses` returning `[]` for plain `` `PAUSE_QUESTION` = ESCALATE_CAP ``, digit-bearing `` `PAUSE_QUESTION` = `GATE_V2` ``, quoted `--field=reason="new-gate"`, space-separated `--type owner-pause --field reason=new-gate`, and `\`-continued multiline `status row` commands in `bkit-plan.md`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Leaked `#NNNN` tracker IDs, internal ledger keys, bkit-repo-only rules/scripts, or bare `Recommended: none` in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:452` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:452-477`; `.bkit/core/.bkit/authoring.md:181-189`; cross-checked against `docs/security.md` § Public repo content · **Prior:** C1-4
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` runs `checkConsumerCleanProse` across all non-table lines of the `#### Managed-run ask-point authority` section — including pre-table prose, post-table prose after the canonical table, and fenced example blocks inside the shipped section (skipping only unfenced canonical table rows already checked per cell) — returning structured diagnostics naming `file`, `point`, `line`, `invariant`, and `recovery`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority` fails on `validateAuthorityTable` returning `[]` when a synthetic section appends a post-table footnote naming `#1164`, `1153-managed-run-ask-point-authority`, and `bkit:text:ceiling` or includes a fenced block naming `#1188`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `parseAuthorityTable` accepts a GFM-invalid separator row whose column count disagrees with the header with zero diagnostics and misparses inline triple-backtick code spans as unclosed fences
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:311` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:206,242,276,311-316`; cross-checked against `docs/testing.md` § A guard asserts the rule, not the sentence that explains it · **Prior:** C1-5
  - **DONE WHEN:** `parseAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` enforces `cells.length === header.length` on the markdown separator row before transitioning to `in-table`, and only opens a backtick code fence when no backtick appears in the remainder of the opening line (CommonMark §4.5) so single-line inline triple-backtick spans never swallow headings or table rows
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans` fails on `parseAuthorityTable` returning `diagnostics: []` for a 6-column header followed by a 3-column `| --- | --- | --- |` separator row and returning a missing `<section>` diagnostic when a single-line inline triple-backtick span precedes `#### Managed-run ask-point authority`

<!-- bkit:task 5 end -->
