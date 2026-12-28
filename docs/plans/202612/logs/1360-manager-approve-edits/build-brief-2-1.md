# Brief: group 2 — Apply owner-approved word-ceiling update (Q225 A)

Plan: Let the Manager Approve Edits That Carry Out an Owner Decision Implementation Plan

## Why and what

### Context

In an active managed run, the owner makes a decision once and the manager approves the edits that carry it out, including protected-file edits and the word-limit raises caused solely by wording that delivers that decision. The owner is asked only about new, wider, risky, or strictly owner-only changes (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, or edits that loosen a guard or check).

**Related Issues:**

- [#1360 — Let the manager approve edits that carry out an owner decision (open)](https://github.com/cbartens/bkit/issues/1360)
- [#1335 — Plan review ignores its ask setting in managed runs and at ship (landed on `dev` at `8c5051e09`)](https://github.com/cbartens/bkit/issues/1335)
- [#1358 — Record owner answers from the manager chat with no Allow prompt (landed on `dev` at `a07940de5`)](https://github.com/cbartens/bkit/issues/1358)
- [#1300 — A manager's answer can only be recorded as headless or owner (closed)](https://github.com/cbartens/bkit/issues/1300)
- [#1307 — Let the manager approve check exceptions itself in managed runs (closed)](https://github.com/cbartens/bkit/issues/1307)
- [#1333 — Let the manager accept test exceptions it can prove (open)](https://github.com/cbartens/bkit/issues/1333)
- [#1362 — Let agents raise the word limit after the owner's yes in chat (closed)](https://github.com/cbartens/bkit/issues/1362)
- [#1073 — Prepare and install /bkit-manage across all five hosts (open; not yet landed, so Task 5 updates all five host `manage` prompts directly)](https://github.com/cbartens/bkit/issues/1073)

---

### Narrative

In a managed run (one chat, the manager, starts and watches the workflow sessions), the owner makes a decision once. The manager then approves the edits that carry it out, including edits to protected files and the word-limit raises they cause. The owner is asked only about something new, wider or risky.

A protected file is one that `Sensitive files` in `.agents/rules.md` covers: files that control checks, builds, releases, access, secrets or agent guards.

On 27 December 2026 the owner widened this issue from exact repeats to edits that carry out the owner's earlier decisions, word limits included, moved it to v6.4, confirmed the "Who approves what" boundary table (`"Split is right"`, [#1360#issuecomment-8106575762](https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762)), directed alignment with `#1358`'s owner-words display format, and pre-approved the exact protected-file edit list for Tasks 1–5 (`"Q199 A"`, [#1360#issuecomment-8116248218](https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218)). This narrows the owner's ruling of 26 December (`docs/decisions.jsonl` key `manager-answers-ask-true-points-escalates-only-when-unsure`).

#### Who approves what

<!-- prettier-ignore -->
| The manager approves | The owner still approves |
| --- | --- |
| An edit that does what an owner decision says, and no more | An edit that goes beyond the decision, or that no decision covers |
| The same file and the same change the owner already approved | CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access and branch protection |
| Matching tests, docs, comments, and installed or rendered copies of an approved edit | An edit that loosens a guard or a check, or changes what it does |
| One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
| A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |

When the manager is unsure which column applies, it asks the owner.

### Success Criteria

- In a managed run, a build or debug pause for a protected edit in the left column continues without a question to the owner.
- Each approval is recorded as `by: manager` with the owner's words and a link to the decision it carries out. An approval without both is refused.
- Everything in the right column still goes to the owner, and the engine refuses a manager approval that names a CI workflow or an environment file.
- A build that used one of these approvals ends `CONCERNS`, not `PASS`, and the run's report lists each one with its decision.
- The rules, the authority table, the workflows, the prompts and the five `manage` prompts say the same thing.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Test exceptions, accepted findings and accepted verify gaps | Exempt: stay with the owner; `#1333` covers test exceptions the manager can prove | [#1333](https://github.com/cbartens/bkit/issues/1333) |
| The plan's `Breaking Changes confirmed` box | Exempt: an agent never ticks a human-confirmation box | Standing owner-only rule |
| Standing permissions for changes that no owner decision covers | Exempt: manager approval requires a cited owner decision | Out of scope |
| Removing the Allow prompt for owner answers | Exempt: already delivered separately | [#1358](https://github.com/cbartens/bkit/issues/1358) (landed `a07940de5`) |
| Guard refusals that make the owner run a command, such as undoing an agent's own uncommitted edits | Exempt: guard refusal execution stays owner-run | Out of scope |

### Sensitive-file changes

**Sensitive-file changes:** Owner answered `"Q199 A"` in the manager chat on 2026-12-27 (`docs/decisions.jsonl` key `1360-sensitive-file-list-and-build-route-approved`, [#1360#issuecomment-8116248218](https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218)) approving the exact protected-file edits for `#1360` Tasks 1–5:

## Where it fits

- Group 1: Let the manager approve edits that carry out a decision — done
  - TASK 1: Record a manager approval that names its owner decision — done
  - TASK 2: Show each approval in the verdict and the summary — done
  - TASK 3: Say the same thing in the rules, the authority table, the workflows and the prompts — gaps carried by TASK 6 — done
  - TASK 4: Let the manager approve word-limit raises caused by approved wording — done
  - TASK 5: Update the `manage` prompts, then refresh the copies — done
- Group 2: Apply owner-approved word-ceiling update (Q225 A) — this group
  - TASK 6: Apply the owner-approved word-ceiling update to `scripts/gate/bkit-text-ceiling.json` — open

### Skills to read

None.

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Apply the owner-approved word-ceiling update to `scripts/gate/bkit-text-ceiling.json`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: run `pnpm bkit:text:ceiling update --reason '1360: manager carried-out-decision approvals across rules (+61), prompts (+480), and workflows (+120)' --approved rules=5899,prompts=88492,workflows=57796` (approved by owner Q225 A / `build-decision-1-2.md` Q2 `Fix now`)
  - **READ:** `docs/plans/202612/logs/1360-manager-approve-edits/build-decision-1-2.md`: owner-approved ceiling counts (`rules=5899`, `prompts=88492`, `workflows=57796`)
  - **DEPENDS ON:** 3, 5
  - **DONE WHEN:** `pnpm bkit:text:ceiling check` exits 0 (`rules 5899, prompts 88492, workflows 57796`) and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes (64/64)
  - **TEST FIRST:** n/a — owner-approved word-ceiling config update covered by existing `agent-text-ceiling.test.ts`

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Say the same thing in the rules, the authority table, the workflows and the prompts — gaps carried by TASK 6 — `.bkit/core/.agents/rules.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/.bkit/jsonl.md`, `docs/decisions.jsonl`
- TASK 5 (group 1, done): Update the `manage` prompts, then refresh the copies — `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`

## Deviations

Owner-approved Sensitive-file changes (Q199 A — docs/decisions.jsonl key `1360-sensitive-file-list-and-build-route-approved`, #1360#issuecomment-8116248218):
- Owner answered `Q199 A` in the manager chat on 2026-12-27 approving the exact protected-file edits for #1360 Tasks 1-5:
  - `scripts/gate/bkit-text-ceiling.mjs` (refusal text ONLY)
  - `.bkit/core/.agents/rules.md` (carried-out-decision exception + shared wording sync)
  - `.bkit/core/engine/commands/workflow/open-decision.ts`, `decisions.ts`, `summary.ts`, `status.ts` (keeping CI workflows, secrets, and environment files strictly owner-only)
  - `bkit-build.md`, `bkit-debug.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `workflows.md`, `jsonl.md`, the five `manage` prompts, `docs/decisions.jsonl`, `docs/testing.md`, plus regenerated `dist/`, mirrors, snapshots, and `.bkit/version`
- Still owner-only: `scripts/gate/bkit-text-ceiling.json` remains owner-only until #1360 lands (if word counts rise, stop and report exact printed old/new counts for owner approval; never trim filler to stay word-neutral).
