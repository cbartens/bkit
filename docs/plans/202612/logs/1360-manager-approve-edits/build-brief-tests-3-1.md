# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 2: Apply owner-approved word-ceiling update (Q225 A) — done
  - TASK 6: Apply the owner-approved word-ceiling update to `scripts/gate/bkit-text-ceiling.json` — done
- Group 3: Challenge round 1 findings — this group
  - TASK 7: `whoMayAnswer` unlocks `--by=manager` `Fix now` on non-sensitive owner-only hard blockers (`Fixable: false` architectural findings, `No downgrades`/`Fix code not gates` `forbids it`, `test-loosened`, `exception-refused`, `no-test-first`) whenever item text mentions `sensitive file` or `protected file` — open
  - TASK 8: `OWNER_ONLY_PROTECTED_PATH` fails to refuse `.envrc`, `.env-*`/`.env_*`, bare `.env` or `.env.local` before sentence/markdown punctuation (`.env.`, `.env?`, `**.env**`, `.env.local?`), Windows `.github\workflows\...`, and bare `.github/workflows` — open
  - TASK 9: `decisions apply --by=manager` reuses settle-point `validateEvidence`, accepting `ladder:*`, `goal:*`, and `decided.by: "agent"` `docs/decisions.jsonl` keys as owner-decision `--evidence` — open
  - TASK 10: Broad `SENSITIVE_FILE_REF` scan over `item.text` lets `--by=manager --words --evidence` unlock `Fix now` on unrelated Group 4 hard blockers (`Fix code not gates` gate opt-outs, `No downgrades`, `exception-refused`, `test-loosened`, and `Fixable: false` architectural findings) whose prose mentions a sensitive or protected file — open
  - TASK 11: `strictlyOwnerPath` runs only inside `isSensitiveTitle || isSensitiveBlocker`, so a recommended `CHALLENGE` or `VERIFY_GAPS` `Fix now` item naming `.github/workflows/*` or `.env*` without `Sensitive files` in its title bypasses the CI-workflow and environment-file hard denial — open
- Group 4: Challenge round 1 findings — next
  - TASK 12: `OWNER_ONLY_PROTECTED_PATH` misses `.envrc` (the repo's tracked direnv file), `.env-*`/`.env_*`, sentence-punctuated `.env` paths, backslash or directory CI workflow paths, and secrets files (`scripts/secrets/*`, `.{claude,cursor,codex}/bkit-cloud.md`), letting `--by=manager --words --evidence` approve strictly owner-only files — open
  - TASK 13: `decisions apply --by=manager` reuses `validateEvidence` verbatim, accepting `ladder:*`, `goal:*`, and `docs/decisions.jsonl` keys whose active row has `decided.by !== "owner"` (such as agent-assumed decisions) as valid owner-decision evidence for protected-file approvals — open
  - TASK 14: `/bkit-debug` permits inline manager approval of protected-file edits with zero engine enforcement, records the approval as `--type=owner-answer`, and closes `debug-summary.md` with `Verdict: PASS` and no approval listing — open
  - TASK 15: `buildSummary` inspects raw unfolded `ownChoices` (first-row-wins), producing false `CONCERNS` after an owner overrides a manager protected-edit approval and printing stale `words`/`evidence` after a manager amends its answer — open
  - TASK 16: Multi-question `decisions apply --by=manager` with `--words` and `--evidence` stamps carried-out-decision fields onto unrelated questions (`Q1` loop `Decide`, ordinary gaps) in the same call — open
- Group 5: Challenge round 1 findings — later
  - TASK 17: `whoMayAnswerParts` omits `carriedOut` probing and prints `Q{n}: owner only (workflow:build.sensitive-file).` in `PAUSE_SHOW` for manager-eligible protected edits — open
  - TASK 18: `decisions apply --by=manager` stamps `--words` and `--evidence` onto every answered question in the call — including non-sensitive items and routine `Accept (assumed)` answers — falsifying owner-decision provenance in `status.jsonl`, `decisions answers`, and `build-summary.md` — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `whoMayAnswer` unlocks `--by=manager` `Fix now` on non-sensitive owner-only hard blockers (`Fixable: false` architectural findings, `No downgrades`/`Fix code not gates` `forbids it`, `test-loosened`, `exception-refused`, `no-test-first`) whenever item text mentions `sensitive file` or `protected file`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1273` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer` classifies a non-`Sensitive files`-titled hard blocker as `isSensitiveBlocker` only when its `Recommended: none — {why}` reason (`item.reason`) names the protected-file bar, the item carries no other hard-blocker kind (`forbids it`, `No downgrades`, `Fix code not gates`, `test exception`, `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `Fixable: false`), and for a `CHALLENGE` task its plan block does not mark `**Fixable:** false` (returning `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` for all other hard blockers).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files` fails on `whoMayAnswer` returning `{ by: "manager", point: "workflow:build.sensitive-file" }` instead of `{ by: "owner", point: "workflow:build.hard-blocker-accept" }`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** `OWNER_ONLY_PROTECTED_PATH` fails to refuse `.envrc`, `.env-*`/`.env_*`, bare `.env` or `.env.local` before sentence/markdown punctuation (`.env.`, `.env?`, `**.env**`, `.env.local?`), Windows `.github\workflows\...`, and bare `.github/workflows`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1238` · **Round:** 1
  - **DONE WHEN:** `OWNER_ONLY_PROTECTED_PATH` matches `.github/workflows` and `.github\workflows` (with or without a trailing slash/filename) and any `.env*` filename token (`.env`, `.envrc`, `.env-prod`, `.env_local`, `.env.local`, etc.) including markdown-wrapped (`**.env**`) and sentence-terminated (`.env.`, `.env?`, `.env.local?`, `.env!`, `.env—`) forms, so `whoMayAnswer` and `bkit decisions apply --by=manager` refuse all of them with `EXIT_OWNER_ONLY` (7) and write nothing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths` fails on exit `0` instead of `EXIT_OWNER_ONLY` (7)

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** `decisions apply --by=manager` reuses settle-point `validateEvidence`, accepting `ladder:*`, `goal:*`, and `decided.by: "agent"` `docs/decisions.jsonl` keys as owner-decision `--evidence`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1711` · **Round:** 1
  - **DONE WHEN:** `--by=manager --evidence` accepts only `http(s)://` URLs, repo `{path}:{line}` paths, or `ACTIVE` `docs/decisions.jsonl` decision keys whose winning row has `decided.by === "owner"`, refusing `ladder:*`, `goal:*`, and agent-decided ledger keys with exit `2`, an error naming only the allowed forms, and nothing written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence` fails on exit `0` instead of exit `2`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Broad `SENSITIVE_FILE_REF` scan over `item.text` lets `--by=manager --words --evidence` unlock `Fix now` on unrelated Group 4 hard blockers (`Fix code not gates` gate opt-outs, `No downgrades`, `exception-refused`, `test-loosened`, and `Fixable: false` architectural findings) whose prose mentions a sensitive or protected file
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1273` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer` classifies a `Recommended: none` item as a sensitive-file blocker only when its `Recommended:` reason (`item.reason`) names a sensitive or protected file as the sole bar, never when the item or title names another hard-blocker rule (`Fix code not gates`, `No downgrades`, `forbids it`, `exception-refused`, `test-loosened`, `no-test-first`, `test-first-malformed`, `test-first-unread`, `test exception`), and never for a `CHALLENGE` item whose plan task block carries `**Fixable:** false` or `**Class:** architectural`; all such items remain `by: "owner"` (`workflow:build.hard-blocker-accept`) even when `--words` and `--evidence` are supplied
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files` fails on `decisions apply --by=manager` exiting 0 instead of exit 7 (`EXIT_OWNER_ONLY`) and recording `by: "manager"` on those hard blockers

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** `strictlyOwnerPath` runs only inside `isSensitiveTitle || isSensitiveBlocker`, so a recommended `CHALLENGE` or `VERIFY_GAPS` `Fix now` item naming `.github/workflows/*` or `.env*` without `Sensitive files` in its title bypasses the CI-workflow and environment-file hard denial
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1269` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer` checks `strictlyOwnerPath` before allowing any manager `Fix now` (and whenever `carriedOut` is supplied) regardless of whether `item.title` contains `Sensitive files` or `item.recommended` is `null`, returning `{ by: "owner", point: "workflow:build.sensitive-file" }` and causing `decisions apply --by=manager` to exit 7 (`EXIT_OWNER_ONLY`) with nothing written
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file` fails on `decisions apply --by=manager` exiting 0 instead of exit 7 (`EXIT_OWNER_ONLY`) for a recommended `CHALLENGE` item at `.github/workflows/bkit-ci.yml` and a recommended `VERIFY_GAPS` item referencing `.env.local`

<!-- bkit:task 11 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A manager `Fix now` on a protected edit is recorded with the owner's words and the link | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| It is refused without the words or the link, and writes nothing | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| It is refused outside an active managed run bound to the FID | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| It is refused when the item names a CI workflow or an environment file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| It is accepted on a review finding whose only bar is the protected file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `Accept` on a protected-file item, and every other owner-only question, stay owner-only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 7 |
| apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 16 |
| counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 17 |
| apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |

## Deviations

Owner-approved Sensitive-file changes (Q199 A — docs/decisions.jsonl key `1360-sensitive-file-list-and-build-route-approved`, #1360#issuecomment-8116248218):
- Owner answered `Q199 A` in the manager chat on 2026-12-27 approving the exact protected-file edits for #1360 Tasks 1-5:
  - `scripts/gate/bkit-text-ceiling.mjs` (refusal text ONLY)
  - `.bkit/core/.agents/rules.md` (carried-out-decision exception + shared wording sync)
  - `.bkit/core/engine/commands/workflow/open-decision.ts`, `decisions.ts`, `summary.ts`, `status.ts` (keeping CI workflows, secrets, and environment files strictly owner-only)
  - `bkit-build.md`, `bkit-debug.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `workflows.md`, `jsonl.md`, the five `manage` prompts, `docs/decisions.jsonl`, `docs/testing.md`, plus regenerated `dist/`, mirrors, snapshots, and `.bkit/version`
- Still owner-only: `scripts/gate/bkit-text-ceiling.json` remains owner-only until #1360 lands (if word counts rise, stop and report exact printed old/new counts for owner approval; never trim filler to stay word-neutral).
