# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 3: Challenge round 1 findings — done
  - TASK 7: `whoMayAnswer` unlocks `--by=manager` `Fix now` on non-sensitive owner-only hard blockers (`Fixable: false` architectural findings, `No downgrades`/`Fix code not gates` `forbids it`, `test-loosened`, `exception-refused`, `no-test-first`) whenever item text mentions `sensitive file` or `protected file` — done
  - TASK 8: `OWNER_ONLY_PROTECTED_PATH` fails to refuse `.envrc`, `.env-*`/`.env_*`, bare `.env` or `.env.local` before sentence/markdown punctuation (`.env.`, `.env?`, `**.env**`, `.env.local?`), Windows `.github\workflows\...`, and bare `.github/workflows` — done
  - TASK 9: `decisions apply --by=manager` reuses settle-point `validateEvidence`, accepting `ladder:*`, `goal:*`, and `decided.by: "agent"` `docs/decisions.jsonl` keys as owner-decision `--evidence` — done
  - TASK 10: Broad `SENSITIVE_FILE_REF` scan over `item.text` lets `--by=manager --words --evidence` unlock `Fix now` on unrelated Group 4 hard blockers (`Fix code not gates` gate opt-outs, `No downgrades`, `exception-refused`, `test-loosened`, and `Fixable: false` architectural findings) whose prose mentions a sensitive or protected file — done
  - TASK 11: `strictlyOwnerPath` runs only inside `isSensitiveTitle || isSensitiveBlocker`, so a recommended `CHALLENGE` or `VERIFY_GAPS` `Fix now` item naming `.github/workflows/*` or `.env*` without `Sensitive files` in its title bypasses the CI-workflow and environment-file hard denial — done
- Group 4: Challenge round 1 findings — this group
  - TASK 12: `OWNER_ONLY_PROTECTED_PATH` misses `.envrc` (the repo's tracked direnv file), `.env-*`/`.env_*`, sentence-punctuated `.env` paths, backslash or directory CI workflow paths, and secrets files (`scripts/secrets/*`, `.{claude,cursor,codex}/bkit-cloud.md`), letting `--by=manager --words --evidence` approve strictly owner-only files — open
  - TASK 13: `decisions apply --by=manager` reuses `validateEvidence` verbatim, accepting `ladder:*`, `goal:*`, and `docs/decisions.jsonl` keys whose active row has `decided.by !== "owner"` (such as agent-assumed decisions) as valid owner-decision evidence for protected-file approvals — open
  - TASK 14: `/bkit-debug` permits inline manager approval of protected-file edits with zero engine enforcement, records the approval as `--type=owner-answer`, and closes `debug-summary.md` with `Verdict: PASS` and no approval listing — open
  - TASK 15: `buildSummary` inspects raw unfolded `ownChoices` (first-row-wins), producing false `CONCERNS` after an owner overrides a manager protected-edit approval and printing stale `words`/`evidence` after a manager amends its answer — open
  - TASK 16: Multi-question `decisions apply --by=manager` with `--words` and `--evidence` stamps carried-out-decision fields onto unrelated questions (`Q1` loop `Decide`, ordinary gaps) in the same call — open
- Group 5: Challenge round 1 findings — next
  - TASK 17: `whoMayAnswerParts` omits `carriedOut` probing and prints `Q{n}: owner only (workflow:build.sensitive-file).` in `PAUSE_SHOW` for manager-eligible protected edits — open
  - TASK 18: `decisions apply --by=manager` stamps `--words` and `--evidence` onto every answered question in the call — including non-sensitive items and routine `Accept (assumed)` answers — falsifying owner-decision provenance in `status.jsonl`, `decisions answers`, and `build-summary.md` — open

### Skills to read

None.

## The work

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** `OWNER_ONLY_PROTECTED_PATH` misses `.envrc` (the repo's tracked direnv file), `.env-*`/`.env_*`, sentence-punctuated `.env` paths, backslash or directory CI workflow paths, and secrets files (`scripts/secrets/*`, `.{claude,cursor,codex}/bkit-cloud.md`), letting `--by=manager --words --evidence` approve strictly owner-only files
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1238` · **Round:** 1
  - **DONE WHEN:** `OWNER_ONLY_PROTECTED_PATH` matches `.github/workflows` with `/` or `\` separators (with or without a trailing separator), all `.env*` filenames including `.envrc`, `.envrc.*`, `.env-*`, `.env_*`, and `.env` / `.env.*` followed by sentence punctuation (`.`, `?`, `!`), and secrets paths (`scripts/secrets/*`, `.claude/bkit-cloud.md`, `.cursor/bkit-cloud.md`, `.codex/bkit-cloud.md`) without falsely matching `process.env`; `decisions apply --by=manager` refuses all of them with exit 7 (`EXIT_OWNER_ONLY`) and writes nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files` fails on `decisions apply --by=manager` exiting 0 instead of exit 7 (`EXIT_OWNER_ONLY`) for `.envrc`, `.env?`, `.env.`, `.github\workflows\bkit-ci.yml`, `scripts/secrets/bkit-secrets.mjs`, and `.claude/bkit-cloud.md`

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** `decisions apply --by=manager` reuses `validateEvidence` verbatim, accepting `ladder:*`, `goal:*`, and `docs/decisions.jsonl` keys whose active row has `decided.by !== "owner"` (such as agent-assumed decisions) as valid owner-decision evidence for protected-file approvals
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1711` · **Round:** 1
  - **DONE WHEN:** `decisions apply --by=manager` validates `--evidence` with a dedicated carried-out-decision validator that accepts only `http(s)://` URLs (without credentials or whitespace/control chars), repo-internal `{path}:{line}` references, and `ACTIVE` `docs/decisions.jsonl` decision keys whose folded winner has `decided.by === "owner"`, refusing `ladder:*`, `goal:*`, and non-owner decision keys with exit 2 and writing nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence` fails on `decisions apply --by=manager` exiting 0 instead of exit 2 when `--evidence` is `ladder:speed`, a `goal:` project goal, or an active `decided.by: "agent"` key in `docs/decisions.jsonl`

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** `/bkit-debug` permits inline manager approval of protected-file edits with zero engine enforcement, records the approval as `--type=owner-answer`, and closes `debug-summary.md` with `Verdict: PASS` and no approval listing
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-debug.md:651` · **Round:** 1
  - **DONE WHEN:** Per owner direction (`"Q226 B.1"`): add an engine-enforced `bkit` command (or sub-flag on an existing engine verb) for `/bkit-debug` sensitive-file manager approvals that validates active managed run binding, `--words`, `--evidence` (owner-decided evidence only, rejecting `ladder:*`, `goal:*`, and `decided.by: "agent"`), and CI/env/secrets path refusal; records a `by: "manager"` `decision-answer` row; wires `.bkit/core/workflows/bkit-debug.md` Step 6 sub-step 5 and Step 8 to call it (removing the unvalidated inline bypass); and surfaces it as `CONCERNS` in `debug-summary.md` under `## Decisions Taken Without You` (both `TEST FIRST` tests pass)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug Step 6 and Step 8 do not record a manager sensitive-file approval via bare --type=owner-answer without engine enforcement` fails on `bkit-debug.md` Step 6 sub-step 5 and Step 8 accepting manager `Approve` while recording only `--type=owner-answer` with no engine `by=manager` `words`/`evidence` check
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval` fails on `buildSummary` returning `PASS` and `None` under `## Decisions Taken Without You`

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** `buildSummary` inspects raw unfolded `ownChoices` (first-row-wins), producing false `CONCERNS` after an owner overrides a manager protected-edit approval and printing stale `words`/`evidence` after a manager amends its answer
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:839` · **Round:** 1
  - **DONE WHEN:** For file-backed `decision-answer` rows, `summary.ts` folds to the latest winning row per `(file, q)`: `buildSummary` skips superseded `by: "manager"` rows whose folded item in `read(file)` is no longer `by === "manager"`, `choiceRowsOf` keeps the last row per `(workflow, file, q)` so amended `words`/`evidence` render accurately, and `choiceLine` omits `owner words: ""` when `words` is undefined.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence` fails on false `CONCERNS` after owner override and stale first-row `words`/`evidence` after amendment

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Multi-question `decisions apply --by=manager` with `--words` and `--evidence` stamps carried-out-decision fields onto unrelated questions (`Q1` loop `Decide`, ordinary gaps) in the same call
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1835` · **Round:** 1
  - **DONE WHEN:** `decisions apply --by=manager` attaches `words` and `evidence` only to questions in `picked` whose `whoMayAnswer` point is `workflow:build.sensitive-file`, leaving loop questions (`Q1`) and non-sensitive items in the same call without `words` or `evidence`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause` fails on `Q1` (loop `Decide`) and a non-sensitive gap receiving `words` and `evidence` in `status.jsonl` and `decisions answers`

<!-- bkit:task 16 end -->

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
| A build with such an approval ends `CONCERNS` and lists it | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| Build and debug accept a manager approval that names its decision, and refuse one that does not | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| debug Step 6 and Step 8 do not record a manager sensitive-file approval via bare --type=owner-answer without engine enforcement | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 14 |
| a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 14 |
| buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 15 |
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
