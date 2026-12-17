Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Delegating Group 4 workflow authorization bodies (`bkit-ship.md` `Confirm Assumed Items`, `bkit-build.md` `Sensitive files` gap / `APPROVED_SENSITIVE` / `Accept` / `TEST EXCEPTION`, `bkit-debug.md` `Sensitive file` approval, or hyphenated `managed-run` wording) bypasses the Group 4 non-delegation audit
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:906` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:98-99,906-952`; `.bkit/core/workflows/bkit-build.md:218-219,226,286-293,311,335-338,391,1258`; `.bkit/core/workflows/bkit-ship.md:387-392,400-411,424`; `.bkit/core/workflows/bkit-debug.md:623-638,684`; `.bkit/core/workflows/bkit-design.md:627,639`; `.bkit/core/workflows/bkit-plan.md:527,539`; `docs/security.md:21-22,127` · **Prior:** C1-7
  - **DONE WHEN:** `GROUP4_DELEGATION_RE` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` matches hyphenated `managed-run`, `standing-permission`, `run-start-grant`, and `bkit-outbox/manage` alongside existing delegation tokens, and `collectGroup4WorkflowSurfaces` scans the full authorization, approval, and application lines of every Group 4 workflow gate across `.bkit/core/workflows/*.md` — including the body and gate of `Confirm Assumed Items` in `bkit-ship.md` (`Ask the owner`, `**Owner only:**`, `decisions apply --by=owner`), `bkit-build.md` `Sensitive files` gap (`not named in the plan`, unticked task gap, and Step 14 `APPROVED_SENSITIVE`), `workflow:build.hard-blocker-accept` / `Accept` / `TEST EXCEPTION` owner-only application lines (`bkit-build.md:218-219,226,286-293,311,335-338,391,1258`), the `**Q1 — Sensitive file:**` / `SENSITIVE_APPROVED` approval block in `bkit-debug.md` (`623-638,683-685`), and the post-summary open-question answer blocks in `bkit-design.md` (`627-642`) and `bkit-plan.md` (`527-543`) — with synthetic negative controls proving manager delegation on those body lines fails CI (cross-checked against `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording` fails on `collectGroup4WorkflowSurfaces` missing `bkit-ship.md` `Confirm Assumed Items` body lines, `bkit-build.md` `Sensitive files` gap and `APPROVED_SENSITIVE` lines, `bkit-debug.md` sensitive-file approval lines, and `GROUP4_DELEGATION_RE` missing `managed-run` and `bkit-outbox/manage`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Swapping unpinned Group 4 security rules (`rule:production-merge`, `rule:pushes`, `rule:check-secrets-first`, `rule:major-changes`, or five other owner-only rules) with an unpinned Group 1 or Group 2 rule downgrades production-merge, `main`-push, or secret rules out of Group 4 and silently removes them from Group 4 non-delegation enforcement
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:44` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43-52,582-603,1109-1129,1205-1222`; `.bkit/core/.bkit/workflows.md:1091-1139`; `docs/security.md:44-57,150-189,206-244` · **Prior:** C1-2
  - **DONE WHEN:** `REQUIRED_GROUP4_POINTS` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` pins all 23 canonical Group 4 `Point` keys (including `rule:decision-order`, `rule:smallest-change`, `rule:scope-discipline`, `rule:major-changes`, `rule:sensitive-files`, `rule:plan-revisions`, `rule:tracker-context-cut`, `rule:pushes`, `rule:production-merge`, `rule:check-secrets-first`, `rule:project-rules-confirm`, `workflow:ship.confirm-assumed`, `workflow:build.test-exception`, `workflow:build.hard-blocker-accept`, `workflow:debug.sensitive-file`, and `workflow:post-summary.open-questions` alongside the existing 7 keys), `validateAuthorityTable` enforces every required Group 4 key (and Group 3 `manage-permission` attribution), and Group 4 rule non-delegation checks all pinned Group 4 `rule:*` IDs rather than relying only on the table's dynamic group label, with a synthetic negative control proving a Group 4 swap of `rule:production-merge`, `rule:pushes`, or `rule:check-secrets-first` with `rule:no-downgrades` fails CI with structured diagnostics (cross-checked against `docs/security.md` § Authorization, § Secrets, and § Release & Distribution)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4` fails on `validateAuthorityTable` returning no diagnostics when `rule:production-merge`, `rule:pushes`, or `rule:check-secrets-first` is swapped from Group 4 with an unpinned Group 1 rule (`rule:no-downgrades`) while keeping group counts at 8/17/1/23

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Adding an unclassified workflow pause with quoted `--field=reason="…"`, `**Q{n} — …:**` headings, digit-bearing `PAUSE_QUESTION`, prose combining `--type=owner-pause` and `reason=…`, or a `PAUSE_QUESTION` token colliding with English trigger words silently bypasses `findUnclassifiedWorkflowPauses`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:810` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:765-774,810-848`; `.bkit/core/workflows/bkit-design.md:306`; `.bkit/core/workflows/bkit-ship.md:388`; `docs/security.md:21-22` · **Prior:** C1-8
  - **DONE WHEN:** `findUnclassifiedWorkflowPauses` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` parses quoted and space-separated `--field=reason=` flags (`--field=reason="…"`, `--field="reason=…"`, `--field reason=…`), does not suppress prose `reason=` checks via `else if` when `--type=owner-pause` appears without `--field=reason=`, extracts `**Q{n} — <literal>:**` headings (excluding `{placeholder}` templates and mapping `Draft acceptance scenario` to `ask:design.grill`), accepts digit-bearing `PAUSE_QUESTION` tokens (`[A-Z][A-Z0-9_]*`), and restricts `hasRowForPauseQuestion` fallback matching to backticked `` `VALUE` `` tokens instead of unbackticked English words in row triggers, with synthetic negative controls proving each form yields structured unclassified-pause diagnostics (cross-checked against `docs/security.md` § Trust boundaries)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions` fails on `findUnclassifiedWorkflowPauses` returning `[]` for quoted `--field=reason=` values, `**Q{n} — Protected file:**`, digit-bearing `PAUSE_QUESTION` (`GATE_2`), prose-word collision (`HIGH`), and a prose wait line containing both `--type=owner-pause` and `reason=new-wait`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Internal `#NNNN` issue IDs, ledger keys, repo-only script references, bare `Recommended: none`, and repo-qualified issue refs placed in post-table prose or fenced blocks under `#### Managed-run ask-point authority` bypass `validateAuthorityTable` and ship to consumers unchecked
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:469` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:55,452-477`; `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts:70-73,152`; `docs/security.md:245-251` · **Prior:** C1-4
  - **DONE WHEN:** `validateAuthorityTable` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` runs `checkConsumerCleanProse` across every non-table line inside `#### Managed-run ask-point authority` (both before and after the table, including lines inside fenced blocks that ship verbatim to consumers), and `ISSUE_REF_RE` also catches repo-qualified `#NNNN` references and issue URLs (`owner/repo#NNNN`, `/issues/NNNN`), with synthetic negative controls proving post-table prose leaks, fenced-block leaks, and repo-qualified issue refs fail `validateAuthorityTable` with structured diagnostics (cross-checked against `docs/security.md` § Public repo content)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references` fails on `validateAuthorityTable` returning `[]` when `#1164`, an internal ledger key, `bkit:text:ceiling`, or a repo-qualified `owner/repo#1164` reference appears after the canonical table or inside a fenced block under `#### Managed-run ask-point authority`

<!-- bkit:task 4 end -->
