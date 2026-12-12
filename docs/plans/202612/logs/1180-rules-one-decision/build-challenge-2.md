Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An owner decision recorded on `dev` after a build or debug worktree was cut is silently replaced when that worktree lands: its subagent revises the same `key`, `appendLedgerRows` checks only the worktree's own `docs/decisions.jsonl`, which lacks the owner row, and `unionLedgers` / `merge=union` then let the later agent row win the fold
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1996` · **Goal:** in
  - **DONE WHEN:** No agent revision becomes the winning row over a `decided.by: owner` row of the same key, including when the owner row reaches the ledger through `unionLedgers` (`.bkit/core/engine/commands/workflow/ledgers.ts:1586`, which appends fresh lines with no writer or attribution check), `branches rebase`, `branches sync` or `branches land`. No agent can settle this alone, because the Task 24 refusal is an append-time check on a branch-local file and closing the gap moves the policy to another layer. The owner must decide where the owner-row protection lives: (a) the decisions fold (`fold`, `ledgers query`, `ledgers compact`) never lets a `decided.by: agent` row win over an earlier `decided.by: owner` row of the same key; (b) a post-merge check (`branches land` or `bkit check`) refuses a ledger where an agent row follows an owner row on one key; or (c) the cross-branch gap is accepted and recorded as a deferral. Cross-reference: `docs/data-schema.md:42` derives `decided` at append time only; `docs/data-schema.md:50` and `.bkit/core/.bkit/jsonl.md:345` describe union merges that keep both sides; `docs/security.md:64` puts writer validation before append, and nothing re-validates after a union.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an agent revision unioned in after an owner decision on the same key never becomes the winner` fails on this sequence: checkout B appends key `K` through an orchestrator invocation (`decided.by: owner`); worktree A, whose ledger holds no row for `K`, then appends `K` through a `--agent=bkit-debug-failure-remediate` invocation and exits 0; `unionLedgers(A, B)` returns cleanly; and `ledgers query --ledger=decisions` in B returns A's `decided.by: agent` row as `K`'s winning row.

<!-- bkit:task 1 end -->
