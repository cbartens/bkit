Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A commenter on an enrolled issue posts an `Out of Scope` list naming a control `docs/security.md` requires (say, authorization on a new route); under `Input dates` the newer text wins, the plan writer copies the item word for word as an `Exempt` row, every build brief then lists the control as out of scope, and a deferral of the missing control clears triage as pre-declared
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-plan-generate.md:50`
  - **DONE WHEN:** The owner has chosen, because no agent can settle it: the fix narrows #1178 Success Criterion 1 (copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row) for security items, and the open deferral `1178-plans-carry-issue-challenge-security-nongoal-exempt` (`reason` `needs-decision`) already asks for that choice. Options: A) keep the rule and accept that issue text can waive a `docs/security.md` control; B) the `plan-out-of-scope` clause (`.bkit/instructions.md:4140`, synced to `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check` and `bkit-plan-update`) never copies as `Exempt` an item that would switch off a control `docs/security.md` requires, and raises it as an open question whose `Default if unanswered` keeps the control in scope; `.bkit/core/prompts/bkit-plan-scope-check.md` step 11 (`:77`) reports an `Exempt` row that waives such a control as `CRITICAL`. For B, both tests below pass. Why the round-2 text still leaves it open: the carve-out TASK 3 added (`except what a Success Criteria, Derived Test Matrix row or design item needs`) names no security source. The plan input carries every non-generated issue comment with no author (`issueParts`, `.bkit/core/engine/commands/workflow/issues.ts:165-170`; `## Issue comment — posted {at}` headings, `.bkit/core/engine/commands/workflow/workflows.ts:2515`), and `bkit-plan-generate.md:33` lets the newer section win, so anyone who can comment on the issue, or its author editing the body after enrollment, supplies the items. A copied row reaches every build agent through the brief (`BRIEF_SECTIONS`, `.bkit/core/engine/commands/workflow/context.ts:1045`). `declares()` (`.bkit/core/engine/commands/workflow/ledgers.ts:2885-2902`) counts a deferral reference that contains any backticked span of 8 or more characters from that row (for example `src/server` inside `src/server/auth.ts`) as pre-declared, so the `own-declaration` test (`:2993`) fails and the deferral never buckets `Lazy`. Severity stays MEDIUM under `.agents/rules.md` § Threat model: an outside party or loose owner wording triggers it, with no deliberate bypass. Cross-reference: `docs/security.md` § Untrusted Content & Prompt Injection says tracker bodies go unfenced as the task specification and prose is only defence-in-depth; the plan's Documentation Consultation marks security `no — ... no input ... path moves`, which this path contradicts.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows` fails on `clause("plan-out-of-scope").texts[0]` holding no `docs/security.md`, so an issue non-goal that switches off a required control is still copied as an `Exempt` row
    - `.bkit/core/engine/tools/instructions.test.ts` `bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL` fails on `.bkit/core/prompts/bkit-plan-scope-check.md` holding no `docs/security.md` anywhere, since step 11 checks `Out of Scope` rows only against the clause

<!-- bkit:task 1 end -->
