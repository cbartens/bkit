Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** On a public GitHub repo a stranger pre-files an issue titled "How to organise work in the tracker"; adoption reuses it, the Project Rules pointer then makes every agent apply that stranger-editable body "as written" before tracker writes, and the stranger can rewrite the rules (including the untrusted-data clause) or add "decision" comments at any time
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/trackers.md:32`
  - **DONE WHEN:** `.bkit/core/.bkit/trackers.md` § Set up the tracker (reuse bullet at :32, apply step at :57) and the guide fence (:49-:50) require, on GitHub, reusing only a guide issue whose author is `OWNER`, `MEMBER` or `COLLABORATOR` (`author_association`), showing the author in the read-only proposal, and reporting any other same-titled issue to the owner instead of reusing it. Every ordinary rerun repeats the author check before applying the guide and stops with a report when it fails. The guide conversation is locked after creation or reuse, and only owner or collaborator comments count as dated decisions; other comments are inventory. The rendered `.bkit/trackers.md` and the README adoption text match. Cross-reference: `docs/security.md:123` (tracker bodies are unfenced task specification, so their authorship is the trust boundary) and `docs/security.md:283-287` (bkit already treats only collaborator-authored remote text as trusted and filters out fork PRs); the plan's § Security & Privacy "role-gated mutation" claim does not hold for guide reuse.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide reuses only a collaborator-authored guide issue and locks its conversation` fails on `.bkit/core/.bkit/trackers.md` § Set up the tracker and the guide fence carrying no `author_association` / owner-or-collaborator authorship requirement for reuse or reruns and no lock or collaborator-only rule for decision comments (a text search for `collaborator`, `author_association` and `lock` in that file finds none of them today)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A stranger opens an issue on a public GitHub repo that repeats `docs/templates/bkit-audit-security.md` in its title and body; the widened audit-parent search (bare `{TPL}` query, first open hit whose body contains the path) picks it, so the audit run posts its summary comment on the stranger's thread and the handoff files the findings as its sub-issues
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-audit-generate.md:220`
  - **DONE WHEN:** The GitHub arm of the audit-parent search in `.bkit/core/prompts/bkit-audit-generate.md` (:218-:220, with its mirrors and `.bkit/instructions.md` entry) accepts a hit only when it is open, its author is `OWNER`, `MEMBER` or `COLLABORATOR` (`author_association` requested in the search fields), and its body carries the standing-parent line `Standing parent for {TPL}` (or the `Manage: Audits` lookup row the guide defines); any other hit leaves `Parent` = `missing`. The diff replaced the old query, which also required the words "standing audit parent issue that runs", with the bare path, so far more issues now qualify. Linear and Jira need no change, because only workspace members can create issues there. Cross-reference: `docs/security.md:283-287` (only collaborator-authored remote text is trusted).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `audit parent search accepts only a collaborator-authored standing parent` fails on `.bkit/core/prompts/bkit-audit-generate.md:218-:220` accepting any open hit whose body contains `TPL`, with no `author_association` field or standing-parent line required

<!-- bkit:task 2 end -->
