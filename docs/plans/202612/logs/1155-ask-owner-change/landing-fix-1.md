# Landing fix 1

The engine paths below are relative to `.bkit/core/engine/commands/workflow/` unless they start with a folder.

## F1

- **Change:** `plan-blocks.ts` now takes each label's text as written, up to the next label, the `Breaking Changes confirmed` box, the `Human Confirmation` heading or the section's end. A bulleted label also ends at a bullet of its indent or lower. A label may carry a suffix. The parsing branches for blank lines, tables and lists are removed.
- **Change:** `open-decision.ts` `planReviewSensitiveChanges(itemText, whole)` returns the plan's text only when the question holds all of its lines in order and its line reader finds nothing else. `decisions check` and `approvedPlanReviewSensitiveChanges` require that. A narrower question now approves nothing.
- **Harvest script:** `scripts/harvest/bkit-harvest.mjs` is unchanged, because the fence reading is unchanged.
- **Files:** `plan-blocks.ts`, `open-decision.ts`, and the `dist/` output of both.
- **Tests, red before the fix:**
  - `plan-blocks.test.ts` `extractSensitiveChanges returns the whole list text, fences, comments and subheadings included` (red: the diff was missing).
  - `plan-blocks.test.ts` `extractSensitiveChanges reads a suffixed label and a label followed by a heading` (red: `''`).
  - `open-decision.test.ts` `sensitive-file list shown whole`, three cases (red: the diff, the subheading and the comment were missing).
  - `decisions.test.ts` `refuses a question that omits a fenced diff` (red: `decisions check` exited 0, expected 6).
- **Leftover-case test:** `plan-blocks.test.ts` `extractSensitiveChanges ends a bulleted label's list at a bullet of the same indent`. It passed before the fix too, so it has no red.
- **Probe:** a copy of `tmp/review-1155/probe.ts` cases 2 and 3 now shows the whole diff and the subheading list in `approvedSensitive`.
- **Limit:** the decision file parser reads some list lines as its own. A line like `A) ci.yml: drop the job` passed and was approved whole, a bare `A) x` was refused, and a `Decision:` line is refused.

## F2

- **Change:** `isNoSensitiveChange` in `plan-blocks.ts` is shared by the plan reader and the question reader.
- **Tests, red before the fix:**
  - `plan-blocks.test.ts` `extractSensitiveChanges treats an explained None as none unless it holds more structure`.
  - `decisions.test.ts` `lets a worker accept a plan whose list is an explained None` (red: the worker `apply` was refused).
- **Exceptions:** a text that starts with `None` and names an exception (`except`, `apart from`, `aside from`, `other than`, `besides`, any case) is a listed change in both readers.
  - `plan-blocks.test.ts` `extractSensitiveChanges lists a None that names an exception` (red: `expected '' to be 'None — except `ci.yml`: drop a job'`).
  - `open-decision.test.ts` `planReviewSensitiveChanges lists a None that names an exception` (red: `expected null to be 'None — except `ci.yml`: drop a job'`).
  - After the fix, `pnpm build` passed, and `plan-blocks.test.ts` 45, `open-decision.test.ts` 112, `plans.test.ts` 34 and `decisions.test.ts` 316 tests passed. The full gate was not rerun.

## N1

- **Change:** `EXCEPTION` in `plan-blocks.ts` also matches `only`, `but`, `however`, `save for` and `exception`. `only` and `but` count only straight after the leading `None`, so `None — docs only (no CI)` stays none. The other words count anywhere in the text.
- **`only` and `but` tests, red before the fix:** `plan-blocks.test.ts` `extractSensitiveChanges reads only and but later in an explanation as none` and `open-decision.test.ts` `planReviewSensitiveChanges reads only and but later in an explanation as none`. All four phrases were red in both readers: `None — docs only (no CI)`, `None (docs-only change)`, `None. The plan edits only prompts and docs.` and ``None — the plan reads `ci.yml` but does not edit it.``
- **`only` and `but` survey:** 183 plans read, 29 with a non-empty list, before and after. No result differs.
- **`only` and `but` results:** `pnpm build` passed, and `plan-blocks.test.ts` 47, `open-decision.test.ts` 114 and `decisions.test.ts` 316 tests passed. The full gate was not rerun.
- **Tests, red before the fix:**
  - `plan-blocks.test.ts` `extractSensitiveChanges lists a None that goes on to limit itself` (red: `expected '' to be 'None — only ci.yml: drop the job'`).
  - `open-decision.test.ts` `planReviewSensitiveChanges lists a None that goes on to limit itself` (red: `expected null to be 'None — only ci.yml: drop the job'`).
- **Survey:** `extractSensitiveChanges` over the 183 `-plan.md` files under `docs/plans/`, 29 of them with a non-empty list, before and after. No result differs.

## N4

- **Change:** `bkit-build-plan-verify.md` requires the `Fix now` to be titled with that file and to match the change approved in its question. The per-prompt entry in `.bkit/instructions.md` matches, and `tools/instructions.ts` reports nothing.
- **Red:** none, because no test covers this wording.
- **Words:** `pnpm bkit:text:ceiling check` reports prompts at 89867, 8 over the 89859 ceiling.

## N6

- **Change:** the `sensitive-files.test.ts` row in `docs/testing.md` says a `Fix now` counts by `owner`, or by `manager` with `words` and `evidence`, and limits the non-owner refusal to `PLAN_REVIEW` claims. The F1 limit line above is corrected.
- **Red:** none, because it is a doc change.

## Results after N1, N4 and N6

`pnpm build` and `upgrade` ran. `plan-blocks.test.ts` 46, `open-decision.test.ts` 113, `plans.test.ts` 34, `decisions.test.ts` 316 and `sensitive-files.test.ts` 37 tests passed. The full gate was not rerun.

## Verify and tests prompts

- **Tests prompt:** `bkit-build-plan-tests.md` carries the `sensitive-file-fix-now` clause sentence, and `.bkit/instructions.md` lists it as a carrier again.
- **Verify prompt:** `bkit-build-plan-verify.md` now accepts a valid `Fix now`. The clause does not fit there, because it binds the approval to the agent's own `fixTask` and a verifier has none.
- **Instructions:** the two per-prompt entries are updated by hand. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` then reported nothing, so `instructions:sync` was not run.
- **Test, red before the fix:** `audits/workflows/sensitive-files.test.ts` `build prompts let a manager Fix now carrying words and evidence approve a sensitive file` (red on the tests prompt).
- **Engine proof, existing tests in `decisions.test.ts`, no test added:**
  - `apply --by=manager records a protected edit that carries out an owner decision`.
  - `apply --by=manager refuses a protected edit without the owner's words or the link`.
  - `apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses` (reads them back through `decisions answers`).

## F4

- **Change:** the three rows in `.bkit/core/.bkit/workflows.md` and the one line in each of the five `manage` files say that listed unconfirmed sensitive-file changes go to the owner.
- **Source:** the five `manage` files are tracked separately and have no single generator source in `.bkit/core/`, so each was edited.
- **Files:** `.agents/plugins/bkit/skills/manage/SKILL.md`, `.agents/skills/manage/SKILL.md`, `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`.

## F5

- **Change:** `.bkit/core/.bkit/workflows.md` says in one sentence that a sensitive-file answer at a pause approves for one build run. No search of earlier runs was built.

## F6

- **Status:** fixed. `@bkit-utility-update-decisions` appended the updated row for key `1155-sensitive-files-simple-plan-rule`, and it reads back as `decided.by: agent`, step 3.
- **What happened first:** `bkit ledgers append` with a standalone utility invocation wrote the row with `decided.by: owner`, which presented the text as the owner's. The engine derives `agent` only from a listed decision subagent, and the writing agent is not one. The ledger guard refused a shell removal, and the engine refused an agent's correction of an owner row.
- **How the false row went:** the manager reports that the owner discarded it with `git restore docs/decisions.jsonl` on 2026-12-29. It was never committed.
- **Text:** new `summary`: "Sensitive-file changes are asked about in the plan and approved with it, build asks only about changes the plan does not name, no path list or scan enforces this, and the one engine check is that only the owner answers a plan review listing unconfirmed sensitive-file changes." Added to `description`: "The one engine check is the owner-only plan review of those listed changes."

## Commands and results

See the end of this file.
- `vitest run` on `plan-blocks.test.ts` 44 passed, `open-decision.test.ts` 111, `plans.test.ts` 34, `decisions.test.ts` 316, `workflows.integration.test.ts` 23, `render/trackers.test.ts` 110 (snapshot unchanged), `instructions.test.ts` with `sensitive-files.test.ts` 191.
- `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` ran. `upgrade` re-pinned `.bkit/version`.
- `pnpm typecheck` passed. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings.
- `bkit tests changed --fallback=bkit:gate:static-unit` exited 1 (`named`, `format`, `graph`). The format failure was `sensitive-files.test.ts`, then formatted.
- Holistic gate: exit 1 (`related`, `named`, `graph`). Only `agent-text-ceiling.test.ts` failed, plus the expected stale graph.
- `pnpm bkit:text:ceiling check`, exact output:

```text
> @cbartens/bkit@6.3.0 bkit:text:ceiling /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> node scripts/gate/bkit-text-ceiling.mjs check
[bkit:text:ceiling] FAIL
prompts: 89859 words is above the ceiling of 89819, over the ceiling by 40 words. Files that grew most:
    .bkit/core/prompts/bkit-build-plan-verify.md (+28, 2815 words)
    .bkit/core/prompts/bkit-build-plan-tests.md (+18, 3363 words)
    .bkit/core/prompts/bkit-build-plan-gaps-remediate.md (+1, 3893 words)
  Shorten the text, or ask for a raise. Only the owner approves a raise. For the counts to show the owner, and the command to run after the owner's yes in chat, run: pnpm bkit:text:ceiling update --reason
Check that each edited workflow, prompt or rules file follows the applicable rules in .bkit/authoring.md.
 ELIFECYCLE  Command failed with exit code 1.
```

Added words behind the overage:

- `bkit-build-plan-tests.md`: "— or by `manager` with both `words` and `evidence` naming the carried-out owner decision —".
- `bkit-build-plan-verify.md`: ", or a `Fix now` by `owner` — or by `manager` with both `words` and `evidence` naming the carried-out owner decision — titled with that file,", and "non-owner claims" became "other claims".

## F3

Approved by the owner as Q235 A (https://github.com/cbartens/bkit/issues/1155#issuecomment-8170719047).

- Change: `.bkit/core/prompts/bkit-build-plan-convert.md` line 34 now copies the list from an existing plan as written and without ticking `Breaking Changes confirmed`; line 72 no longer resets it. The same two edits are in `.bkit/instructions.md`. The installed copies were re-rendered by `bkit upgrade`, which re-pinned `.bkit/version`. `docs/testing.md:818` is corrected.
- Red: a new test failed before the edit on line 34 (1 failed, 37 passed). After the manager's answer it was folded into the two old tests and removed, so the rule is tested without a copy. Both updated tests then failed before the edit (2 failed, 35 passed).

Test 1, renamed from "build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan" to "build-plan-convert Process step 3 keeps an existing plan's Sensitive-file changes list as written". Test 2, "build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans", keeps its name. The new-plan assertions in both are unchanged.

<!-- prettier-ignore -->
| Old assertions on the existing-plan line (both tests) | New assertions (both tests) |
| --- | --- |
| contains `Sensitive-file changes` | the list bullet contains "only from an existing plan, as written and without ticking `Breaking Changes confirmed`" |
| contains `Breaking Changes confirmed` | the list bullet contains "never from issue or comment text" |
| contains `None` | the existing-plan line contains "keep non-runbook sections as written" |
|  | the existing-plan line does not match `/Sensitive-file changes\|reset/i` |

Proof in a scratch copy under `tmp/f3-proof/`, removed afterwards; the real prompt was not changed back:

<!-- prettier-ignore -->
| Old lines put back | Tests that fail |
| --- | --- |
| 34 and 72 | both updated tests (on the list bullet) |
| 34 only | both updated tests (on the list bullet) |
| 72 only | both updated tests (on the reset) |

Results after the edits:

<!-- prettier-ignore -->
| Test file | Passed | Failed |
| --- | --- | --- |
| `audits/workflows/sensitive-files.test.ts` | 37 | 0 |
| `audits/workflows/ask-point-authority.test.ts` | 36 | 0 |
| `audits/workflows/workflow-shape.test.ts` | 440 | 0 |
| `tools/instructions.test.ts` | 154 | 0 |
| `audits/templates/template-shape.test.ts` | 14 | 0 |
| `audits/repo/agent-text-ceiling.test.ts` | 63 | 1 |

No render snapshot renders this prompt. The one failure is "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings": `prompts: 89857 words is below the ceiling of 89867`. The ceiling has to be lowered with `pnpm bkit:text:ceiling lower`, which this round may not run. `pnpm bkit:text:ceiling check` flags no other count.
