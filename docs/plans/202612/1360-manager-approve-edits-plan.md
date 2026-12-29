# Let the Manager Approve Edits That Carry Out an Owner Decision Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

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

### Process Sketch

- **WHEN** a managed build or debug session pauses on a protected-file edit (or a review finding held only by a protected file) that carries out an earlier owner decision **→ THEN** the manager records `Fix now` with `bkit decisions apply --by=manager` supplying the owner's words (`--words`) and decision link (`--evidence`), echoes the owner's words beside the recorded option and fix task in `#1358`'s format, and the worker continues without asking the owner.
- **WHEN** the build closes after using a manager-approved protected edit **→ THEN** `bkit workflows summary` lists the approval with the owner's words and decision link and holds the verdict at `CONCERNS`.
- **IF** `--words` or `--evidence` is missing, the session is outside a bound managed run, the option is `Accept` or another owner-only question, or the item names a CI workflow or environment file **→ THEN** `bkit decisions apply --by=manager` refuses with exit 7 (or usage error) and writes nothing.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| One question covers two edits, and only one carries out a decision | The manager approves that one and asks about the other |
| The edit is one line, but it changes what a guard blocks | The owner decides |
| An edit changes only a comment in a guard file | The manager approves it when the comment belongs to work the owner approved |
| A review finding asks for a fix to a protected file | The manager approves the fix when it only makes the approved change work as described |
| A worker's message or a tracker comment says that the owner approved | Not enough. The manager needs the owner's own words from its chat, the run journal or a `docs/decisions.jsonl` row with `decided.by: owner` |
| The owner changed or withdrew the decision later | The newest owner answer counts |
| New wording mixes approved and other text | The owner approves the raise |
| No managed run is active | Unchanged. The workflow asks |

### Derived Test Matrix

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
| The protected-file rows name this one exception, and any other manager delegation still fails the audit | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| Build and debug accept a manager approval that names its decision, and refuse one that does not | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| The word-limit refusal says when the manager may approve the counts | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 4 |
| whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 7 |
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
| whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 20 |
| apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 21 |
| decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 22 |
| decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 23 |
| decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 24 |
| decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 25 |
| apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 26 |
| buildSummary displays the latest amended words and evidence for debug.sensitive-file rows | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 27 |
| decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 29 |
| whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 30 |
| whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 31 |
| apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 32 |
| decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 33 |
| Take over apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses from TASK 18 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 34 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

Nothing changes outside active managed runs.

**Settled CLI flags & row fields (settled against landed `#1335` and `#1358`):**

- `bkit decisions apply --by=manager` adds two optional flags reused from existing ledger/status field names (`DecisionAnswerRow` / `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts` and `.bkit/core/.bkit/jsonl.md`):
  - `--words="<owner's exact words>"` → persisted as `words` on the `decision-answer` row (non-empty single line via `lineFlag`).
  - `--evidence="<link or decision key>"` → persisted as `evidence` on the `decision-answer` row (validated against `docs/decisions.jsonl` key, http(s) URL, or repo `{path}:{line}` via `validateEvidence`).
- `bkit decisions answers` surfaces `words` and `evidence` on items where recorded, and the manager / workflows echo the owner's words beside the recorded option and any fix task in `#1358`'s format (for example `Q156 B.1 → Fix now, task 10`).

**Sensitive-file changes:** Owner answered `"Q199 A"` in the manager chat on 2026-12-27 (`docs/decisions.jsonl` key `1360-sensitive-file-list-and-build-route-approved`, [#1360#issuecomment-8116248218](https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218)) approving the exact protected-file edits for `#1360` Tasks 1–5:

- `scripts/gate/bkit-text-ceiling.mjs` — refusal text ONLY (naming the manager for wording that carries out an owner decision; no check logic weakened).
- `.bkit/core/.agents/rules.md` — carried-out-decision exception in `Sensitive files` and `Owner-only questions` + shared wording sync (`pnpm instructions:sync`).
- `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, and `.bkit/core/engine/ledgers/status.ts` — `--by=manager` carried-out-decision recording and summary `CONCERNS` listing (keeping CI workflows, secrets, and environment files strictly owner-only).
- `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, the five `manage` prompts (`.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`), `docs/decisions.jsonl`, `docs/testing.md`, plus regenerated `dist/`, mirrors, snapshots, and `.bkit/version` via `pnpm build` and `bkit upgrade` only.
- **Remains owner-only (NOT approved here):** `scripts/gate/bkit-text-ceiling.json` remains owner-only until `#1360` lands (if word counts rise, stop and report exact printed old/new counts for owner approval; never trim filler to stay word-neutral).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows.

- **Assumption [check this first]:** The manager judges whether an edit only carries out an owner decision. The engine checks that `--words` and `--evidence` are both present and valid, that the run is a bound managed run, and that the item does not name a CI workflow or environment file; it cannot judge semantic scope. The `CONCERNS` verdict and summary listing are how the owner catches a bad call. → If the manager misclassifies a wider edit, the summary exposes it at close before landing/ship.
- **Assumption [check this first]:** One `by: manager` record format covers both exact repeats and carried-out decisions (replacing the earlier dropped design that recorded an exact repeat as the owner's own answer, and reusing `#1358`'s owner-words display line). → If any prompt still routes exact repeats through `--by=owner`, manager-approved repeats would be misattributed as owner answers.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (verbatim from issue, not taken):** Tasks 1, 3 and 5: the engine, the rules and the prompts. It leaves out the summary listing and word limits. Not taken, because the listing is how the owner spots a wrong approval, and the owner asked for word limits (`Decision order` step 1: owner decision).
- **How it was found (verbatim from issue):** Seen on two real managed runs on 26 December 2026. The owner asked why mechanical questions kept reaching them, and all the questions of one run and the latest questions of the other were sorted by cause.
- **Owner choices carried into this plan:**
  - 27 December 2026 scope revision: widened from exact repeats to edits carrying out earlier owner decisions, word-limit raises included, moved to v6.4; dropped recording exact repeats as `by: owner`, dropped blocking different files/changes that carry out a decision, and dropped never reusing/approving decision-driven word-limit raises (`Decision order` step 1).
  - 27 December 2026: owner confirmed the "Who approves what" table (`"Split is right"`, [#1360#issuecomment-8106575762](https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762)).
  - 27 December 2026: aligned with `#1358` (`a07940de5`) so the owner reads one owner-words format rather than two.
  - 27 December 2026: owner answered `"Q199 A"` ([#1360#issuecomment-8116248218](https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218)) pre-approving the exact protected-file list and routing straight to `/bkit-build`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Test exceptions, accepted findings and accepted verify gaps | Exempt: stay with the owner; `#1333` covers test exceptions the manager can prove | [#1333](https://github.com/cbartens/bkit/issues/1333) |
| The plan's `Breaking Changes confirmed` box | Exempt: an agent never ticks a human-confirmation box | Standing owner-only rule |
| Standing permissions for changes that no owner decision covers | Exempt: manager approval requires a cited owner decision | Out of scope |
| Removing the Allow prompt for owner answers | Exempt: already delivered separately | [#1358](https://github.com/cbartens/bkit/issues/1358) (landed `a07940de5`) |
| Guard refusals that make the owner run a command, such as undoing an agent's own uncommitted edits | Exempt: guard refusal execution stays owner-run | Out of scope |

## Security & Privacy

- [x] **Role-Gated Mutation** — `whoMayAnswer` and `decisions apply --by=manager` enforce active bound managed run, required `--words` and `--evidence`, `Fix now`-only scope, and hard denial of CI workflows (`.github/workflows/*`) and environment files (`.env*`).
- [x] **User Input** — `--words` is single-line validated via `lineFlag` and `--evidence` is validated via `validateEvidence` (no whitespace/control chars, no URL credentials, valid repo path/decision key/URL).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None; `READ` in Task 5 for `dist/` and mirror regeneration boundaries. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None; `READ` in Task 5 for `pnpm build` and mirror/prose conventions. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Word ceiling update | covered | None; `READ` in Task 1 (input validation) and Task 4 (word ceiling update contract). |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Text ceiling, § Counter derivation test coverage | covered | Task 4 updates **Text ceiling** in `docs/testing.md` to match the updated refusal text; `READ` in Task 1 and `UPDATE` in Task 4. |
| workflows & authority | `.bkit/core/.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority | covered | Task 3 updates Group 4 protected-file rows to name the single carried-out-decision exception. |
| jsonl schema | `.bkit/core/.bkit/jsonl.md` | yes | `.bkit/core/.bkit/jsonl.md` § Known exceptions | covered | Task 3 documents `words` and `evidence` on `decision-answer` rows. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` (`decisions`, `open-decision`, `summary` nodes) | covered | None; confirms single owners for decision routing and summary rendering. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Decide whether manager may answer a protected-file pause item | `.bkit/core/engine/commands/workflow/open-decision.ts` | `grep -n 'whoMayAnswer' .bkit/core/engine/commands/workflow/open-decision.ts`, `docs/capabilities.md` (`open-decision` node) | `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts` — classifies every build pause item and option | EXTEND | Extend `whoMayAnswer` to accept carried-out-decision `Fix now` on `Sensitive files` items and protected-file-only review findings while keeping CI workflows, env files, `Accept`, and other owner-only items owner-only. |
| Record manager approval with owner words and decision link | `.bkit/core/engine/commands/workflow/decisions.ts` | `grep -n 'validateEvidence\|--by=manager\|answers' .bkit/core/engine/commands/workflow/decisions.ts`, `docs/capabilities.md` (`decisions` node) | `decisionsCommand` (`apply` and `answers` verbs) and `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts` | EXTEND | Extend `apply --by=manager` with `--words` and `--evidence` reusing `lineFlag` and `validateEvidence`, enforce bound managed run and path guard, and surface `words` / `evidence` in `decisions answers`. |
| Typed `decision-answer` row fields for `words` and `evidence` | `.bkit/core/engine/ledgers/status.ts` | `grep -n 'DecisionAnswerRow\|DecisionRecordRow' .bkit/core/engine/ledgers/status.ts` | `DecisionAnswerRow` and `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts` | EXTEND | Add optional `words` and `evidence` to `DecisionAnswerRow` matching existing `DecisionRecordRow.evidence` and directed-row `words`. |
| List manager protected-edit approvals and hold verdict at `CONCERNS` | `.bkit/core/engine/commands/workflow/summary.ts` | `grep -n 'CONCERNS\|choiceLine\|managed-run' .bkit/core/engine/commands/workflow/summary.ts`, `docs/capabilities.md` (`summary` node) | `buildSummary` and `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts` | EXTEND | Extend `buildSummary` / `choiceLine` so each manager-approved protected edit lists the owner's `words` and `evidence` link and holds the verdict at `CONCERNS`. |
| Rules, authority table, workflows, build prompts, and JSONL schema for carried-out-decision exception | `.bkit/core/.agents/rules.md` | `grep -n 'Sensitive files\|Owner-only questions' .bkit/core/.agents/rules.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-{build,debug}.md`, `.bkit/core/prompts/bkit-build-plan-{tasks,gaps-remediate}.md`, `.bkit/core/.bkit/jsonl.md` | Existing canonical rule, authority table, workflow, prompt, and JSONL schema files | EXTEND | Update the existing canonical sources in place and run `pnpm instructions:sync` so rules, authority table, workflows, prompts, and schema stay aligned. |
| Word-limit refusal message naming manager for decision-driven wording | `scripts/gate/bkit-text-ceiling.mjs` | `grep -n 'RAISE\|owner approves' scripts/gate/bkit-text-ceiling.mjs`, `docs/testing.md` § Text ceiling | `scripts/gate/bkit-text-ceiling.mjs` (`RAISE` and `update` refusal message) and `docs/testing.md` | EXTEND | Update the refusal text ONLY in `scripts/gate/bkit-text-ceiling.mjs` and document it in `docs/testing.md` without altering check logic or `bkit-text-ceiling.json`. |
| Managed-run prompt instructions across all five hosts | `.claude/commands/manage.md` | `git ls-files` for `manage` prompts (`#1073` not yet landed), `grep -n 'same file\|Routine sign-off\|word-limit'` across all five host files | `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md` | EXTEND | Replace the exact-repeat steps in all five existing `manage` prompts with the "Who approves what" boundary, word-limit rule, reporting, and check-before-asking steps. |

## Architecture & Component Changes

**Ledger rows:** `1360-sensitive-file-list-and-build-route-approved`, `manager-answers-ask-true-points-escalates-only-when-unsure`

### Engine (`commands/workflow/` & `ledgers/`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** exists (`whoMayAnswer` at line 1240).
- Allow `by: "manager"` for `Fix now` on a `Sensitive files` item or a review finding whose only bar is a protected file when a carried-out owner decision (`words` and `evidence`) is provided; keep CI workflows (`.github/workflows/*`), secrets, environment files (`.env*`), `Accept`, and all other owner-only questions strictly `by: "owner"`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** exists (`decisionsCommand` and `validateEvidence` verified).
- Accept `--words` and `--evidence` on `bkit decisions apply --by=manager`, refuse a protected-file approval without both or outside a bound managed run or on a CI workflow / environment file with nothing written, persist `words` and `evidence` on the `decision-answer` row, and expose them from `decisions answers`.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** exists (`DecisionAnswerRow` at line 939, `DecisionRecordRow` at line 960).
- Add optional `words` and `evidence` fields to `DecisionAnswerRow`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** exists (`buildSummary` at line 547, `choiceLine` at line 508).
- List each manager-approved protected edit with its owner words and decision link in the summary and hold the verdict at `CONCERNS`.

### Rules, Workflows, Prompts, Gate Refusal & Docs

#### [MODIFY] `.bkit/core/.agents/rules.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/.bkit/jsonl.md`, `docs/decisions.jsonl`

- **Existence Check:** all 8 files exist and were opened.
- Add the carried-out-decision exception consistently across rules (plus `pnpm instructions:sync`), Group 4 authority table, build/debug workflows, build task/remediation prompts, JSONL schema, and decision ledger.

#### [MODIFY] `scripts/gate/bkit-text-ceiling.mjs`, `docs/testing.md`

- **Existence Check:** both files exist and were opened.
- Update refusal text ONLY in `scripts/gate/bkit-text-ceiling.mjs` and the **Text ceiling** entry in `docs/testing.md`.

#### [MODIFY] `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`

- **Existence Check:** all 5 files exist and were opened.
- Update all five `manage` prompts with the settled boundary table, word-limit approval rule, next-report listing, `#1358` owner-words echo, and check-before-asking rule, then rebuild `dist/` and re-render mirrors via `bkit upgrade`.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Append the new carried-out-decision rule via `bkit ledgers append` and update `manager-answers-ask-true-points-escalates-only-when-unsure` which it narrows |
| `docs/testing.md` | Update the **Text ceiling** entry to describe when the manager may approve a decision-driven word-limit raise |
| `.bkit/core/.bkit/workflows.md` | Keep protected-file rows in Group 4 of § Managed-run ask-point authority and name the carried-out-decision exception |
| `.bkit/core/.bkit/jsonl.md` | Describe `words` and `evidence` on `decision-answer` rows |
| `.bkit/core/.agents/rules.md` | Add the carried-out-decision exception to `Sensitive files` and `Owner-only questions` and sync shared wording |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Let the manager approve edits that carry out a decision

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Record a manager approval that names its owner decision
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: allow the manager's `Fix now` on a protected edit when the carried-out owner decision (`words` and `evidence`) is given, both for a `Sensitive files` item and for a review finding whose only bar is the protected file; keep CI workflows, secrets, environment files, `Accept`, and every other owner-only question strictly owner-only
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: accept `--words` and `--evidence` on `bkit decisions apply --by=manager` (reusing `lineFlag` and `validateEvidence`), refuse a protected-file approval without both or outside a bound managed run or on a CI workflow / environment file with nothing written, persist `words` and `evidence` on the `decision-answer` row, and expose them from `decisions answers` aligned with `#1358`'s owner-words display
  - **UPDATE:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: add optional `words` and `evidence` fields matching `DecisionRecordRow` and directed status rows
  - **READ:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: reuse the existing `evidence` and `words` field names
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: existing `apply --by=manager` unit tests and checkout fixtures
  - **READ:** `docs/security.md`: § Input validation and § Trust boundaries
  - **READ:** `docs/testing.md`: § Tiers this project has and § Where tests live
  - **DONE WHEN:** all six `.bkit/core/engine/commands/workflow/decisions.test.ts` rows of the `Derived Test Matrix` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a protected edit that carries out an owner decision` fails on today's exit 7
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a protected edit without the owner's words or the link` fails because nothing checks them
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a carried-out decision outside a bound managed run` fails because the input does not exist
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a CI workflow or environment file even with a decision` fails because nothing checks the path
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes a review finding held only by the protected file` fails on today's exit 7
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a carried-out decision never unlocks Accept or another owner-only question` fails because the input does not exist

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Show each approval in the verdict and the summary
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: list each manager-approved protected edit with its owner `words` and `evidence` decision link in the summary and hold the verdict at `CONCERNS`
  - **READ:** `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts`: `## Decisions Taken Without You` row rendering
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: existing `buildSummary` manager-answer and `CONCERNS` tests
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the `.bkit/core/engine/commands/workflow/summary.test.ts` row of the `Derived Test Matrix` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-approved protected edit is listed and gives CONCERNS` fails because the summary does not know the row

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Say the same thing in the rules, the authority table, the workflows and the prompts — gaps carried by TASK 6
  - **UPDATE:** `.bkit/core/.agents/rules.md`: add the carried-out-decision exception to `Sensitive files` and `Owner-only questions`, then sync the shared wording with `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: keep the protected-file rows in Group 4 of § Managed-run ask-point authority and name this one carried-out-decision exception
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: accept the manager's approval (naming the owner's words and decision link) where build pauses on a protected file, and pass it to the fixing step
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: accept the manager's approval (naming the owner's words and decision link) at `**Q1 — Sensitive file:**` (Step 6 sub-step 5 and Step 8) and pass it into `SENSITIVE_APPROVED`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: accept a `Fix now` by `manager` that names its owner decision (`words` and `evidence`), not only one by `owner`, while refusing any claim without both
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: accept a `Fix now` by `manager` that names its owner decision (`words` and `evidence`), not only one by `owner`, while refusing any claim without both
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: describe the recorded `words` and `evidence` fields on `decision-answer` rows
  - **UPDATE:** `docs/decisions.jsonl`: record the new carried-out-decision rule through `bkit ledgers append`, and update `manager-answers-ask-true-points-escalates-only-when-unsure` which it narrows
  - **READ:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: Group 4 parity audit assertions
  - **READ:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: build and debug sensitive-file audit assertions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` and `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` rows of the `Derived Test Matrix` pass, and `pnpm bkit:text:ceiling check` passes (or pauses for owner approval if counts rise; never edit `scripts/gate/bkit-text-ceiling.json` without owner approval)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `protected-file rows name the carried-out-decision exception and no other delegation` fails while the table has no exception
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build and debug accept a manager approval only when it names its decision` fails while they accept only the owner

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Let the manager approve word-limit raises caused by approved wording
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: change the refusal text ONLY to say that in a managed run the manager may approve the counts when all the added wording carries out an owner decision, and that `--reason` then names that decision
  - **UPDATE:** `docs/testing.md`: update the **Text ceiling** entry to match the refusal text and manager approval boundary
  - **READ:** `docs/security.md`: § Word ceiling update
  - **READ:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: existing word-ceiling refusal-text assertions
  - **DONE WHEN:** the `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` row of the `Derived Test Matrix` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `the update refusal names the owner, and the manager for wording that carries out a decision` fails on today's text

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Update the `manage` prompts, then refresh the copies
  - **UPDATE:** `.claude/commands/manage.md`: replace the "same file and the same change" steps with the "Who approves what" table, record approvals via `bkit decisions apply --by=manager` with `--words` and `--evidence` (echoing the owner's words in `#1358`'s format), let the manager approve word-limit raises caused solely by approved wording, list each approval in the next report, and check the disk, CLI tools and earlier answers before saying a person is needed (never asking for anything the prompt already allows)
  - **UPDATE:** `.cursor/commands/manage.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **UPDATE:** `.opencode/commands/manage.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: apply the same managed-run protected-edit, word-limit, reporting, and check-before-asking updates
  - **READ:** `docs/architecture.md`: § Package boundaries and § File placement for `dist/` and host mirror regeneration
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions for `pnpm build` and `bkit upgrade`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** all five `manage` prompts, the rules, and the authority table agree, `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` have refreshed `dist/`, mirrors, snapshots, and `.bkit/version`, and `bkit check` reports no drift
  - **TEST FIRST:** n/a — prompt text and generated files

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Apply owner-approved word-ceiling update (Q225 A)

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Apply the owner-approved word-ceiling update to `scripts/gate/bkit-text-ceiling.json`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: run `pnpm bkit:text:ceiling update --reason '1360: manager carried-out-decision approvals across rules (+61), prompts (+480), and workflows (+120)' --approved rules=5899,prompts=88492,workflows=57796` (approved by owner Q225 A / `build-decision-1-2.md` Q2 `Fix now`)
  - **READ:** `docs/plans/202612/logs/1360-manager-approve-edits/build-decision-1-2.md`: owner-approved ceiling counts (`rules=5899`, `prompts=88492`, `workflows=57796`)
  - **DEPENDS ON:** 3, 5
  - **DONE WHEN:** `pnpm bkit:text:ceiling check` exits 0 (`rules 5899, prompts 88492, workflows 57796`) and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes (64/64)
  - **TEST FIRST:** n/a — owner-approved word-ceiling config update covered by existing `agent-text-ceiling.test.ts`

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** `whoMayAnswer` unlocks `--by=manager` `Fix now` on non-sensitive owner-only hard blockers (`Fixable: false` architectural findings, `No downgrades`/`Fix code not gates` `forbids it`, `test-loosened`, `exception-refused`, `no-test-first`) whenever item text mentions `sensitive file` or `protected file`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1273` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer` classifies a non-`Sensitive files`-titled hard blocker as `isSensitiveBlocker` only when its `Recommended: none — {why}` reason (`item.reason`) names the protected-file bar, the item carries no other hard-blocker kind (`forbids it`, `No downgrades`, `Fix code not gates`, `test exception`, `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `Fixable: false`), and for a `CHALLENGE` task its plan block does not mark `**Fixable:** false` (returning `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` for all other hard blockers).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files` fails on `whoMayAnswer` returning `{ by: "manager", point: "workflow:build.sensitive-file" }` instead of `{ by: "owner", point: "workflow:build.hard-blocker-accept" }`

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** `OWNER_ONLY_PROTECTED_PATH` fails to refuse `.envrc`, `.env-*`/`.env_*`, bare `.env` or `.env.local` before sentence/markdown punctuation (`.env.`, `.env?`, `**.env**`, `.env.local?`), Windows `.github\workflows\...`, and bare `.github/workflows`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1238` · **Round:** 1
  - **DONE WHEN:** `OWNER_ONLY_PROTECTED_PATH` matches `.github/workflows` and `.github\workflows` (with or without a trailing slash/filename) and any `.env*` filename token (`.env`, `.envrc`, `.env-prod`, `.env_local`, `.env.local`, etc.) including markdown-wrapped (`**.env**`) and sentence-terminated (`.env.`, `.env?`, `.env.local?`, `.env!`, `.env—`) forms, so `whoMayAnswer` and `bkit decisions apply --by=manager` refuse all of them with `EXIT_OWNER_ONLY` (7) and write nothing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths` fails on exit `0` instead of `EXIT_OWNER_ONLY` (7)

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** `decisions apply --by=manager` reuses settle-point `validateEvidence`, accepting `ladder:*`, `goal:*`, and `decided.by: "agent"` `docs/decisions.jsonl` keys as owner-decision `--evidence`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1711` · **Round:** 1
  - **DONE WHEN:** `--by=manager --evidence` accepts only `http(s)://` URLs, repo `{path}:{line}` paths, or `ACTIVE` `docs/decisions.jsonl` decision keys whose winning row has `decided.by === "owner"`, refusing `ladder:*`, `goal:*`, and agent-decided ledger keys with exit `2`, an error naming only the allowed forms, and nothing written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence` fails on exit `0` instead of exit `2`

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Broad `SENSITIVE_FILE_REF` scan over `item.text` lets `--by=manager --words --evidence` unlock `Fix now` on unrelated Group 4 hard blockers (`Fix code not gates` gate opt-outs, `No downgrades`, `exception-refused`, `test-loosened`, and `Fixable: false` architectural findings) whose prose mentions a sensitive or protected file
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1273` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer` classifies a `Recommended: none` item as a sensitive-file blocker only when its `Recommended:` reason (`item.reason`) names a sensitive or protected file as the sole bar, never when the item or title names another hard-blocker rule (`Fix code not gates`, `No downgrades`, `forbids it`, `exception-refused`, `test-loosened`, `no-test-first`, `test-first-malformed`, `test-first-unread`, `test exception`), and never for a `CHALLENGE` item whose plan task block carries `**Fixable:** false` or `**Class:** architectural`; all such items remain `by: "owner"` (`workflow:build.hard-blocker-accept`) even when `--words` and `--evidence` are supplied
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files` fails on `decisions apply --by=manager` exiting 0 instead of exit 7 (`EXIT_OWNER_ONLY`) and recording `by: "manager"` on those hard blockers

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** `strictlyOwnerPath` runs only inside `isSensitiveTitle || isSensitiveBlocker`, so a recommended `CHALLENGE` or `VERIFY_GAPS` `Fix now` item naming `.github/workflows/*` or `.env*` without `Sensitive files` in its title bypasses the CI-workflow and environment-file hard denial
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1269` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer` checks `strictlyOwnerPath` before allowing any manager `Fix now` (and whenever `carriedOut` is supplied) regardless of whether `item.title` contains `Sensitive files` or `item.recommended` is `null`, returning `{ by: "owner", point: "workflow:build.sensitive-file" }` and causing `decisions apply --by=manager` to exit 7 (`EXIT_OWNER_ONLY`) with nothing written
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file` fails on `decisions apply --by=manager` exiting 0 instead of exit 7 (`EXIT_OWNER_ONLY`) for a recommended `CHALLENGE` item at `.github/workflows/bkit-ci.yml` and a recommended `VERIFY_GAPS` item referencing `.env.local`

<!-- bkit:task 11 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 12 start -->

- [x] **TASK 12:** `OWNER_ONLY_PROTECTED_PATH` misses `.envrc` (the repo's tracked direnv file), `.env-*`/`.env_*`, sentence-punctuated `.env` paths, backslash or directory CI workflow paths, and secrets files (`scripts/secrets/*`, `.{claude,cursor,codex}/bkit-cloud.md`), letting `--by=manager --words --evidence` approve strictly owner-only files
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1238` · **Round:** 1
  - **DONE WHEN:** `OWNER_ONLY_PROTECTED_PATH` matches `.github/workflows` with `/` or `\` separators (with or without a trailing separator), all `.env*` filenames including `.envrc`, `.envrc.*`, `.env-*`, `.env_*`, and `.env` / `.env.*` followed by sentence punctuation (`.`, `?`, `!`), and secrets paths (`scripts/secrets/*`, `.claude/bkit-cloud.md`, `.cursor/bkit-cloud.md`, `.codex/bkit-cloud.md`) without falsely matching `process.env`; `decisions apply --by=manager` refuses all of them with exit 7 (`EXIT_OWNER_ONLY`) and writes nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files` fails on `decisions apply --by=manager` exiting 0 instead of exit 7 (`EXIT_OWNER_ONLY`) for `.envrc`, `.env?`, `.env.`, `.github\workflows\bkit-ci.yml`, `scripts/secrets/bkit-secrets.mjs`, and `.claude/bkit-cloud.md`

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `decisions apply --by=manager` reuses `validateEvidence` verbatim, accepting `ladder:*`, `goal:*`, and `docs/decisions.jsonl` keys whose active row has `decided.by !== "owner"` (such as agent-assumed decisions) as valid owner-decision evidence for protected-file approvals
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1711` · **Round:** 1
  - **DONE WHEN:** `decisions apply --by=manager` validates `--evidence` with a dedicated carried-out-decision validator that accepts only `http(s)://` URLs (without credentials or whitespace/control chars), repo-internal `{path}:{line}` references, and `ACTIVE` `docs/decisions.jsonl` decision keys whose folded winner has `decided.by === "owner"`, refusing `ladder:*`, `goal:*`, and non-owner decision keys with exit 2 and writing nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence` fails on `decisions apply --by=manager` exiting 0 instead of exit 2 when `--evidence` is `ladder:speed`, a `goal:` project goal, or an active `decided.by: "agent"` key in `docs/decisions.jsonl`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `/bkit-debug` permits inline manager approval of protected-file edits with zero engine enforcement, records the approval as `--type=owner-answer`, and closes `debug-summary.md` with `Verdict: PASS` and no approval listing — gaps carried by TASK 19
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-debug.md:651` · **Round:** 1
  - **DONE WHEN:** Per owner direction (`"Q226 B.1"`): add an engine-enforced `bkit` command (or sub-flag on an existing engine verb) for `/bkit-debug` sensitive-file manager approvals that validates active managed run binding, `--words`, `--evidence` (owner-decided evidence only, rejecting `ladder:*`, `goal:*`, and `decided.by: "agent"`), and CI/env/secrets path refusal; records a `by: "manager"` `decision-answer` row; wires `.bkit/core/workflows/bkit-debug.md` Step 6 sub-step 5 and Step 8 to call it (removing the unvalidated inline bypass); and surfaces it as `CONCERNS` in `debug-summary.md` under `## Decisions Taken Without You` (both `TEST FIRST` tests pass)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug Step 6 and Step 8 do not record a manager sensitive-file approval via bare --type=owner-answer without engine enforcement` fails on `bkit-debug.md` Step 6 sub-step 5 and Step 8 accepting manager `Approve` while recording only `--type=owner-answer` with no engine `by=manager` `words`/`evidence` check
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval` fails on `buildSummary` returning `PASS` and `None` under `## Decisions Taken Without You`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `buildSummary` inspects raw unfolded `ownChoices` (first-row-wins), producing false `CONCERNS` after an owner overrides a manager protected-edit approval and printing stale `words`/`evidence` after a manager amends its answer
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:839` · **Round:** 1
  - **DONE WHEN:** For file-backed `decision-answer` rows, `summary.ts` folds to the latest winning row per `(file, q)`: `buildSummary` skips superseded `by: "manager"` rows whose folded item in `read(file)` is no longer `by === "manager"`, `choiceRowsOf` keeps the last row per `(workflow, file, q)` so amended `words`/`evidence` render accurately, and `choiceLine` omits `owner words: ""` when `words` is undefined.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence` fails on false `CONCERNS` after owner override and stale first-row `words`/`evidence` after amendment

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Multi-question `decisions apply --by=manager` with `--words` and `--evidence` stamps carried-out-decision fields onto unrelated questions (`Q1` loop `Decide`, ordinary gaps) in the same call
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1835` · **Round:** 1
  - **DONE WHEN:** `decisions apply --by=manager` attaches `words` and `evidence` only to questions in `picked` whose `whoMayAnswer` point is `workflow:build.sensitive-file`, leaving loop questions (`Q1`) and non-sensitive items in the same call without `words` or `evidence`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause` fails on `Q1` (loop `Decide`) and a non-sensitive gap receiving `words` and `evidence` in `status.jsonl` and `decisions answers`

<!-- bkit:task 16 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Apply owner-approved workflows ceiling update (Q228 B)

<!-- bkit:task 19 start -->

- [x] **TASK 19:** Apply the owner-approved `workflows` word-ceiling update to `scripts/gate/bkit-text-ceiling.json`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: run `pnpm bkit:text:ceiling update --reason '1360: Task 14 Q226 B.1 engine-enforced debug sensitive-file manager approval (+71 in bkit-debug.md)' --approved workflows=57867` (approved by owner Q228 B / `build-decision-1-4.md` Q1 `Fix now`)
  - **READ:** `docs/plans/202612/logs/1360-manager-approve-edits/build-decision-1-4.md`: owner-approved ceiling count (`workflows=57867`)
  - **DEPENDS ON:** 14
  - **DONE WHEN:** `pnpm bkit:text:ceiling check` exits 0 (`rules 5899, prompts 88492, workflows 57867`) and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes (64/64)
  - **TEST FIRST:** n/a — owner-approved word-ceiling config update covered by existing `agent-text-ceiling.test.ts`

<!-- bkit:task 19 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 17 start -->

- [x] **TASK 17:** `whoMayAnswerParts` omits `carriedOut` probing and prints `Q{n}: owner only (workflow:build.sensitive-file).` in `PAUSE_SHOW` for manager-eligible protected edits
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:322` · **Round:** 1
  - **DONE WHEN:** For any `workflow:build.sensitive-file` option where `whoMayAnswer(readAt, file, it, option, { words: "_", evidence: "_" }).by === "manager"`, `whoMayAnswerParts` reports in `Who may answer:` that the manager may answer that `Fix now` option with `--words` and `--evidence` when carrying out an earlier owner decision (while keeping `.github/workflows/*` and `.env*` strictly `owner only`), and shows `--words`/`--evidence` on the printed `Manager command:` when such an item is present.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items` fails on `show` printing bare `owner only (workflow:build.sensitive-file).` for `scripts/gate/bkit-text-ceiling.mjs`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** `decisions apply --by=manager` stamps `--words` and `--evidence` onto every answered question in the call — including non-sensitive items and routine `Accept (assumed)` answers — falsifying owner-decision provenance in `status.jsonl`, `decisions answers`, and `build-summary.md`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1835` · **Round:** 1
  - **DONE WHEN:** `decisions apply --by=manager` attaches `words` and `evidence` only to answers whose `whoMayAnswer` point is `workflow:build.sensitive-file`, and exits 2 with nothing written if `--words`/`--evidence` are supplied on a call where no answered item is a `workflow:build.sensitive-file` `Fix now`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses` fails on `decisions apply --by=manager` writing `words` and `evidence` onto a routine `Accept` / non-sensitive answer in the same call or on a `PLAN_REVIEW` pause

<!-- bkit:task 18 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 20 start -->

- [x] **TASK 20:** `whoMayAnswer` still unlocks `--by=manager` `Fix now` on `**Fixable:** false` / `**Class:** architectural` findings and `Fix code not gates` / `No downgrades` / `test-loosened` / `exception-refused` hard blockers when `item.title` contains `Sensitive files` or `item.text` uses markdown-bold `**Fixable:** false`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1295` · **Round:** 2
  - **DONE WHEN:** `OTHER_HARD_BLOCKER` matches both plain and markdown-bold `**Fixable:** false` and `Class: architectural` / `**Class:** architectural`, and `whoMayAnswer` never grants `{ by: "manager", point: "workflow:build.sensitive-file" }` when `hasOtherHardBlocker || isNonFixableChallenge` is true (even when `isSensitiveTitle` is true), returning `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` instead.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only` fails on `whoMayAnswer` returning `{ by: "manager", point: "workflow:build.sensitive-file" }` instead of `{ by: "owner", point: "workflow:build.hard-blocker-accept" }`

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** `whoMayAnswer` still unlocks `--by=manager` `Fix now` on `Sensitive files`-titled Group 4 hard blockers (`Fix code not gates`, `No downgrades`, `exception-refused`, `test-loosened`, `Fixable: false` architectural findings) and on untasked `CHALLENGE` overflow architectural items mentioning a protected file
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1289` · **Round:** 2
  - **DONE WHEN:** `whoMayAnswer` refuses manager `Fix now` (`by: "owner"`, `workflow:build.hard-blocker-accept`) whenever `hasOtherHardBlocker` or `isNonFixableChallenge` holds — including when `isSensitiveTitle` is true — and treats `CHALLENGE` items lacking a resolved fixable plan block (overflow items or missing plan) as well as items naming an architectural hard blocker in `item.reason` / `item.text` as owner-only even when `--words` and `--evidence` are supplied
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files` fails on `decisions apply --by=manager` exiting 0 instead of exit 7 (`EXIT_OWNER_ONLY`) and writing `by: "manager"` rows

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** `decisions record --by=manager`, `decisions apply --by=manager`, and `decisions answers` resolve `managedRunFor` (and `decisions record` resolves `top` for `validateEvidence` and skips checkout containment on `--file`) from `ctx.cwd` instead of the target file's checkout, permitting cross-repo/outside-checkout manager writes and acceptance of worktree-superseded owner decisions
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1387` · **Round:** 2
  - **DONE WHEN:** `decisions record --by=manager`, `decisions apply --by=manager`, and `decisions answers` derive `targetDir = path.dirname(target)` and check `managedRunFor(targetDir, fid)` against the target file's own repository outbox, `decisions record --by=manager` resolves `top` from `targetDir` before calling `validateEvidence(top, f.evidence, true)` and `relArtifact`, and both `--by=manager` write paths reject any `--file` that does not resolve (after `fs.realpathSync`) inside `top` with exit 2 and nothing written
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions` fails on `dist/cli.js` exiting 0 (`recorded: 1` / `DECIDED`) for cross-repo unmanaged files, outside-checkout files, and a worktree-superseded `docs/decisions.jsonl` key invoked from the main checkout

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** `/bkit-debug` leaves `owner-pause` permanently unclosed after manager sensitive-file `Approve`, distorting `ownerStops` and turning subsequent remediation and test time into `ownerWait`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:653` · **Round:** 2
  - **DONE WHEN:** When `decisions record --workflow=debug --by=manager` succeeds on a `status.jsonl` whose active `debug` run has an open `owner-pause` row (no subsequent `owner-answer`), it appends `{ type: "owner-answer", workflow: "debug", at, by: "manager" }` atomically alongside the `decision-answer` row (writing nothing on exit 2 or 7 refusal, and skipping when no open `owner-pause` exists), so `ownerStops` and `ownerWaitSpans` close the pause at the approval timestamp.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal` fails on `status.jsonl` holding no `owner-answer` row after `decisions record --by=manager` exits 0 and `ownerStops` reporting `open: true`

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** `decisions record --workflow=debug --by=manager` resolves `top` from `ctx.cwd` instead of `path.dirname(status)`, rejecting valid branch-local `--evidence` when run from the main checkout against a worktree's `status.jsonl`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1387` · **Round:** 2
  - **DONE WHEN:** `decisions record` resolves `top` from `git(path.dirname(status), ["rev-parse", "--show-toplevel"]) ?? git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd` (and resolves `managedRunFor` against `path.dirname(status)` with fallback to `ctx.cwd`), so `--evidence` (`{path}:{line}` and `docs/decisions.jsonl` owner keys) and `--artifact` validate against the worktree that holds `--file`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout` fails on exit 2 (`file does not exist` / unknown owner decision key) instead of exit 0

<!-- bkit:task 24 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Challenge round 2 findings

<!-- bkit:task 25 start -->

- [x] **TASK 25:** `decisions record --workflow=debug --by=manager` skips `--chose` validation and `OWNER_ONLY_PROTECTED_PATH` checks on `--chose`, recording non-`Approve` or CI/env-naming choices as manager-approved protected edits
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1430` · **Round:** 2
  - **DONE WHEN:** `decisions record --workflow=debug --by=manager` checks `OWNER_ONLY_PROTECTED_PATH.test(chose)` alongside `question`, `reason`, and `artifact` (exiting `EXIT_OWNER_ONLY` (7) with nothing written on a match) and requires the bare option name of `--chose` to be `Approve`, refusing `Stop`, `Accept`, or other values with exit 2 and nothing written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose` fails on exit 0 (`recorded: 1`) instead of exit 2 for `--chose="B) Stop"` and exit 7 (`EXIT_OWNER_ONLY`) for `--chose="A) Approve .github/workflows/bkit-ci.yml"`

<!-- bkit:task 25 end -->
<!-- bkit:task 26 start -->

- [x] **TASK 26:** `OWNER_ONLY_PROTECTED_PATH` misses `:`, `=`, `,`, `{`, `<` leading delimiters and `/`, `\`, `}`, `>` trailing delimiters, letting `Sensitive file:.env`, `file=.env`, `foo.ts,.env`, `foo/.env/bar`, `Sensitive file:scripts/secrets/...`, and `Sensitive file:.claude/bkit-cloud.md` bypass refusal
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1238` · **Round:** 2
  - **DONE WHEN:** `OWNER_ONLY_PROTECTED_PATH` uses `(?:^|[^A-Za-z0-9$])` before `.env*`, `scripts/secrets`, and `.{claude,cursor,codex}/bkit-cloud.md` and `(?=$|[^A-Za-z0-9_-])` after `.env*` and `bkit-cloud.md`, refusing colon-, equals-, comma-, brace-, angle-bracket-, and slash-delimited forms with `EXIT_OWNER_ONLY` (7) while continuing to return `false` for `process.env` and `import.meta.env`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths` fails on exit 0 instead of `EXIT_OWNER_ONLY` (7) for `Sensitive file:.env`, `foo.ts,.env`, `foo/.env/bar`, `Sensitive file:scripts/secrets/bkit-secrets.mjs`, and `Sensitive file:.claude/bkit-cloud.md`

<!-- bkit:task 26 end -->
<!-- bkit:task 27 start -->

- [x] **TASK 27:** `choiceRowsOf` keeps the first row instead of the latest for non-file-backed `debug.sensitive-file` rows, dropping amended `words`/`evidence` and later-round approvals on the same sensitive file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:411` · **Round:** 2
  - **DONE WHEN:** `choiceRowsOf` updates `out[prev] = r` on matching non-file-backed `debug.sensitive-file` rows (keeping the latest row rather than the first), so `buildSummary` surfaces the latest amended `words`, `reason`, and `evidence` in both `summary.reasons` and `## Decisions Taken Without You`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary displays the latest amended words and evidence for debug.sensitive-file rows` fails on `summary.reasons` and `## Decisions Taken Without You` displaying the first row's stale `words` and `evidence` instead of the later row's values

<!-- bkit:task 27 end -->
<!-- bkit:task 28 start -->

- [x] **TASK 28:** `decisions record --workflow=debug --by=manager` accepts arbitrary `--chose` strings without enforcing an `Approve` choice or scanning `--chose` with `OWNER_ONLY_PROTECTED_PATH`, allowing non-approval choices (`Accept`) or CI/env/secrets paths placed in `--chose` to be recorded as manager approvals
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1430` · **Round:** 2
  - **DONE WHEN:** `decisions record --workflow=debug --by=manager` rejects any `--chose` that is not an `Approve` option (e.g. `Approve` or `A) Approve`) with exit 2 and checks `OWNER_ONLY_PROTECTED_PATH.test(chose)` alongside `question`, `reason`, and `artifact` (returning `EXIT_OWNER_ONLY` with nothing written when matched)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose` fails on `decisions record --workflow=debug --by=manager` exiting 0 (`recorded: 1`) for an `Accept` choice and for a CI workflow path in `--chose`

<!-- bkit:task 28 end -->
<!-- bkit:task 29 start -->

- [x] **TASK 29:** `OWNER_ONLY_PROTECTED_PATH` misses unnormalized path separators (repeated slashes or `/./` segments) and compact `:`/`=`/`{`/`<` prefixes or `~`/`/` suffixes on CI workflow, environment, and secrets paths, letting `--by=manager` approve strictly owner-only files
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1238` · **Round:** 2
  - **DONE WHEN:** `OWNER_ONLY_PROTECTED_PATH` matches repeated separators and `/./` segments between path components (`[/\\]+(?:\.[/\\]+)*`) for `.github/workflows`, `scripts/secrets`, and `.{claude,cursor,codex}/bkit-cloud.md`, includes `:`, `=`, `{`, `<` in the leading boundary class, and includes `}`, `>`, `~`, `/`, `\` in the trailing boundary class without falsely matching `process.env` or `import.meta.env`, so both `decisions apply --by=manager` and `decisions record --by=manager` exit 7 (`EXIT_OWNER_ONLY`) with nothing written
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths` fails on `decisions apply --by=manager` and `decisions record --by=manager` exiting 0 instead of `EXIT_OWNER_ONLY` (7)

<!-- bkit:task 29 end -->
<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 3 findings

<!-- bkit:task 30 start -->

- [x] **TASK 30:** `whoMayAnswer` unlocks `--by=manager` `Fix now` on `Sensitive files`-titled `CHALLENGE` overflow items (and missing-plan overflow items) lacking a resolved fixable plan block
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1300` · **Round:** 3
  - **DONE WHEN:** `open-decision.ts:1300` checks `if (hasOtherHardBlocker || isNonFixableChallenge || isUnresolvedChallenge)` (dropping `&& task !== null`), so any `CHALLENGE` item lacking a resolved fixable plan block — overflow items (`task === null`) and missing-plan pauses included — returns `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` even when `item.title` contains `Sensitive files` and `--words` / `--evidence` are supplied.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only` fails on `whoMayAnswer` returning `{ by: "manager", point: "workflow:build.sensitive-file" }` instead of `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` for a `Sensitive files`-titled `CHALLENGE` overflow item without literal `Fixable: false` prose (both with a plan file and with a missing plan file)

<!-- bkit:task 30 end -->
<!-- bkit:task 31 start -->

- [x] **TASK 31:** `whoMayAnswer` still unlocks `--by=manager` `Fix now` on untasked `CHALLENGE` overflow items titled with `Sensitive files` and on `Sensitive files`-titled hard blockers using alternate markdown `Fixable` or `Class` markers
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1299` · **Round:** 3
  - **DONE WHEN:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts` treats every `isUnresolvedChallenge` item as `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` regardless of `task` (removing `&& task !== null`), and `OTHER_HARD_BLOCKER` matches colon-outside-bold and backticked `Fixable: false` and `Class: architectural` forms, so both `whoMayAnswer` and `decisions apply --by=manager` refuse them with exit 7 (`EXIT_OWNER_ONLY`) and write nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only` fails on `whoMayAnswer` returning `{ by: "manager", point: "workflow:build.sensitive-file" }` instead of `{ by: "owner", point: "workflow:build.hard-blocker-accept" }`

<!-- bkit:task 31 end -->
<!-- bkit:task 32 start -->

- [x] **TASK 32:** `validateEvidence` with `ownerOnly = true` accepts `--evidence=docs/decisions.jsonl:{line}` pointing to `decided.by: "agent"` or `SUPERSEDED` rows, bypassing `hasOwnerDecisionKey` enforcement in `decisions apply --by=manager` and `decisions record --by=manager`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:914` · **Round:** 3
  - **DONE WHEN:** When `ownerOnly` is `true` and `realRel` normalizes to `docs/decisions.jsonl`, `validateEvidence` parses the referenced line and verifies it is a `kind: "decision"` row with `decided.by === "owner"` whose `key` folds in `docs/decisions.jsonl` to an `ACTIVE` `decided.by === "owner"` winner matching that row's `ts`, refusing agent-decided, malformed, legacy non-owner, and superseded or outdated ledger lines with exit 2 and nothing written in both `decisions apply --by=manager` and `decisions record --by=manager`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows` fails on `decisions apply --by=manager` and `decisions record --workflow=debug --by=manager` exiting `0` instead of exit `2` when `--evidence` cites an agent-decided or superseded line of `docs/decisions.jsonl`

<!-- bkit:task 32 end -->
<!-- bkit:task 33 start -->

- [x] **TASK 33:** `decisions apply --by=manager` reads outside-checkout files via `pauseOf(file)` before `assertInsideCheckout` and never checks the sibling `status.jsonl` written by `appendRow` for symlink escape (and `decisions answers` resolves `managedRunFor` on the unresolved symlink directory)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1882` · **Round:** 3
  - **DONE WHEN:** `decisions apply --by=manager` runs `assertInsideCheckout` on both `file` and its sibling `status.jsonl` before `pauseOf(file)` reads either file (exiting 2 with nothing written on any outside-checkout path or symlink escape), and `decisions answers` resolves `fs.realpathSync` on `file` and its sibling `status.jsonl` before checking `managedRunFor` against the resolved target checkout (flagging any manager row whose resolved file escapes the bound checkout)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf` fails on `decisions apply --by=manager` exiting `0` and appending to an external symlinked `status.jsonl` and exiting `3` instead of `2` on an outside-checkout file beside a malformed `status.jsonl`

<!-- bkit:task 33 end -->
<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Planned tests the build took over

<!-- bkit:task 34 start -->

- [x] **TASK 34:** Take over `apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses` from TASK 18
  - **DEPENDS ON:** 33
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses` fails until TASK 33's code exists: build-plan-tasks in group 9 changed the recorded planned test from TASK 18 at blob 7bc3b8443494e7766f5354be52885a5e39847d34

<!-- bkit:task 34 end -->

<!-- bkit:group 10 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Unit (`decisions.test.ts`, `summary.test.ts`):** all 7 engine unit tests in `Derived Test Matrix` pass.
- [ ] **Unit audits (`ask-point-authority.test.ts`, `sensitive-files.test.ts`, `agent-text-ceiling.test.ts`):** all 3 audit tests in `Derived Test Matrix` pass.
- [ ] **Shared wording & ceiling checks:** `pnpm instructions:sync`, `pnpm bkit:lint:prose`, and `pnpm bkit:text:ceiling check` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output or CLI result).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run a real dogfood build (`pnpm build` → `node dist/cli.js check`) and verify a managed-run protected-edit `Fix now` with `--words` and `--evidence` records cleanly and yields `CONCERNS` in `bkit workflows summary`.
