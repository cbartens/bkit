## Session Prompt — this run's, newer than everything below

/bkit-build #1335 publish=false

## Issue description — oldest

### Failing test or CI run

none yet

### What happened

`bkit.workflows.build.plan.ask` in `package.json` should decide whether a build stops for the owner's plan review. The build itself reads it. Three other places do not, so `ask: false` does not reliably mean "carry on", and an unreviewed plan can be asked about again after the build.

<!-- prettier-ignore -->
| Place | What it does today | Reads `ask`? |
| --- | --- | --- |
| Build, Step 4 plan review (`.bkit/core/workflows/bkit-build.md:626`, `:258-265`) | `ask: true` stops and asks. `ask: false` records `Accept (assumed)` and carries on. | Yes |
| Managed runs (`.bkit/core/.bkit/workflows.md:1136`) | `ask:build.plan` is in Group 4, "Owner only, always". Its note says plan acceptance and scope review "always require the owner", with no mention of the setting. | No |
| Ship (`.bkit/core/workflows/bkit-ship.md:386-436`, § Confirm Assumed Items) | In a session it asks `Confirm` / `Reject` for every unreviewed plan and every other assumed accept, then ends the turn and waits. It merges whichever way the owner answers, so the wait changes nothing about the merge. | No |
| Manual manager prompt ([#260 comment 7929068859](https://github.com/cbartens/bkit/issues/260#issuecomment-7929068859), lines 178, 344 and 424) | Asks the owner about every Group 4 point without looking at `ask`. Tells the manager to "Surface every open assumed acceptance to the owner before landing". | No |

The setting's other key, `build.plan.maxAttempts`, does nothing. It is seeded, read and saved with each run, but nothing compares against it. The plan review is asked once per build and has no retry loop, so the build reads only `ask` there (`bkit-build.md:258-261`).

### What should happen

The owner's rule, 2026-12-22: "we need to honour ask value, simple as that". The build is the only place that asks about a plan review. Landing and ship never ask.

<!-- prettier-ignore -->
| Place | `ask: true` | `ask: false` |
| --- | --- | --- |
| Build run by the owner | Asks once at plan review. | Records the plan as not reviewed by the owner and carries on. |
| Build in a managed run | The worker holds and tells the manager. The manager asks the owner. | Records the plan as not reviewed by the owner and carries on. The manager only reports it. |
| Manager landing on local `dev` | Never asks. Reports unreviewed plans and lands. | The same. |
| Ship | Never asks. Lists unreviewed plans in its summary and merges. | The same. |

- With `ask: true` in a managed run, only the owner can answer. The manager passes the question on and never answers it itself.
- Ship asks about no assumed item at all: "yes, ship just ships, no further ask". This also covers assumed accepts that are not plan reviews, such as unproven tests. They stay listed in the summary, and each still gets its `needs-decision` deferral, as a headless ship does today.
- A manager landing works the same way: "is the same as ship, never asks, just report and land". It reports every open assumed accept and does not hold the landing for one.
- `build.plan` holds `ask` only. `maxAttempts` is gone from the defaults, the install seed and the docs.
- The reminders stay: the plan summary posted on the issue, the `CONCERNS` verdict on a build from an unreviewed plan, and the count of unreviewed plans.
- Headless runs (GitHub Actions) do not change. Nobody can answer there, so they behave as `ask: false`.
- `ship.merge` keeps its own `ask` and `maxAttempts` for merge retries. This issue does not touch them.

### Steps to reproduce

Managed run:

1. Set `bkit.workflows.build.plan.ask` to `false`.
2. Read `ask:build.plan` in `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority. It still says the owner is always required.

Ship:

1. Set `bkit.workflows.build.plan.ask` to `false` and build an issue whose plan the owner has not reviewed. The build records `Accept (assumed)` and carries on.
2. Run `/bkit-ship` on it in a session, not in GitHub Actions.
3. Ship asks the owner to confirm the plan review and waits for a reply.

### How often

Every time

### Affected area

- `.bkit/core/workflows/bkit-ship.md` § Confirm Assumed Items and its gate
- `.bkit/core/workflows/bkit-build.md:305`, which says "Ship asks the owner to confirm it later"
- `.bkit/core/.bkit/workflows.md`: § Ask points (`:1042`), the `ask:build.plan` and `workflow:ship.confirm-assumed` rows, the ship step table (`:1244`), and `:1021` and `:1024`
- `.bkit/core/.bkit/README.md:41` and the `bkit-ship.md` example in `.bkit/core/.bkit/authoring.md:644-649`
- `.agents/rules.md` § Orchestrator Rules **Decide or ask**, where it reserves "confirming an assumed accept" to the owner
- `.bkit/core/engine/commands/workflow/summary.ts:492-539`, `:821` and `:940`, which print "Needs your confirmation: ship asks."
- `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, which pins both rows as Group 4
- For `maxAttempts`: `.bkit/core/engine/shared/settings.ts:140` (`limitKey`), `:254`, `:378` and `:446-449`; the seed in `.bkit/core/engine/install/modules/core.ts:663-669`; the default printed by `.bkit/core/engine/checks/before/repo.ts:249-250`; the limits saved at start in `.bkit/core/engine/commands/workflow/workflows.ts:3220`; `pointLimit` in `.bkit/core/engine/commands/workflow/counters.ts:876`; and this repo's `package.json:228-231`
- The manual manager prompt on #260, posted as a new version

### Where and when

Local `dev` at `7c5d9cf34`, bkit 6.3.0, read on 2026-12-22. The managed-run row landed in `cb482a46d` on 2026-12-17.

### Evidence

- Four builds in a consumer's managed run passed Step 4 Plan Convert and then parked, described by their manager as "the mandatory owner-only PLAN_REVIEW gate". Those builds had `ask: true`, so holding was correct under the rule above. The word "mandatory" is the defect: nothing in the managed-run text says the setting decides.
- Decision `909-plan-review-reminders-not-a-stop` (2026-12-10) says "No workflow point waits for the owner's plan review."
- Decision `909-plan-review-q1-q3-defaults-confirmed` (2026-12-14) then set the default to `ask: true`. The option the owner approved said unattended runs would still record `Accept (assumed)` "without waiting".
- The Group 4 row was recorded as an owner decision in [#1153 comment 7793678317](https://github.com/cbartens/bkit/issues/1153#issuecomment-7793678317), which does not quote the owner. It was not in the 43-row table the owner confirmed in the #1153 plan.

### Smallest fix

1. **Managed runs:** make the `ask:build.plan` row depend on the setting. `ask: true` means the owner answers, through the manager. `ask: false` means it is not a question, only a line in the report.
2. **Ship:** remove the question and the wait from § Confirm Assumed Items. Every ship takes the route a headless ship takes today: list the items, write the deferrals, merge. Remove the `workflow:ship.confirm-assumed` row, and correct each "ship asks" text listed above.
3. **Manager prompt:** post a new version on #260. It reads `build.plan.ask` before holding a build for a plan review, and it reports open assumed accepts at landing without asking or holding.
4. **`maxAttempts`:** remove it from `build.plan` everywhere listed above. `bkit counters max --point=build.plan` still has to print `ask`, because the build's Decision Pause reads it there. A run already in progress has the old limit saved in its `workflow-started` row, so its `ask` must still be read. No migration is expected: once nothing reads the key, one left in a `package.json` has no effect.
5. **Decision rows:** record the owner's 2026-12-22 rule in `docs/decisions.jsonl`, and update the rows it replaces: `909-plan-review-reminders-not-a-stop`, the "(max 1)" in `909-plan-review-q1-q3-defaults-confirmed`, and the part of `671-ask-points-hard-limits-assumed-accepts` that has ship ask.

Tests:

- A ship in a session with an unreviewed plan writes no `owner-pause` row with `reason=assumed` and still lists the plan.
- The authority audit accepts `ask:build.plan` as owner-only only when `ask` is true.
- A fresh install seeds `build.plan` with `ask` and no `maxAttempts`.
- `counters max --point=build.plan` prints the right `ask` for a new run, for a run that saved the old limit, and for a `package.json` that still holds the old key.

This leaves out who may answer the other ask points, and how a manager's answer is recorded ([#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)). What it gives up: nobody is prompted at ship or at a manager landing to confirm an assumed accept, so the summary, the report and the deferrals are the only reminders left there.

Why `next:plan`: the fix changes what build hands to ship, across two workflows, a rule, the engine's settings and summary text, and the manager prompt.

### How it was found

The owner asked why builds in a managed run were parked at plan review, and why ship asks about plan reviews at all. The parked builds were seen on a real run. The ship and managed-run behaviour was found by reading the workflows, the settings and the decision rows. Nothing was run to reproduce it.

### References

- [#909 — Build ignores the plan's unticked human-confirmation boxes](https://github.com/cbartens/bkit/issues/909): added the plan review, its settings and the ship listing
- [#671 — Decision Pause: per-point ask and limits; headless goes ahead](https://github.com/cbartens/bkit/issues/671): added ship's question about assumed accepts
- [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153): added the four groups
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): holds the manual manager prompt
- [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300): edits the same authority table
- [#1211 — Unattended runs wait on open questions instead of failing](https://github.com/cbartens/bkit/issues/1211): what a run does when nobody can answer
- Ledger: `docs/decisions.jsonl` keys `909-plan-review-reminders-not-a-stop`, `909-plan-review-q1-q3-defaults-confirmed`, `671-ask-points-hard-limits-assumed-accepts`, `1136-non-grill-ask-defaults-false`, `1153-managed-run-ask-point-authority`

## Issue comment — posted 2026-12-21T23:15:34.000Z

The owner made two decisions on 2026-12-22, and the description now holds both.

### Changed items

- **Manager landing on local `dev`:** it never asks and never holds, whatever `ask` says. It reports unreviewed plans and other open assumed accepts, then lands. Owner: "is the same as ship, never asks, just report and land". Before, `ask: true` held the landing.
- **`build.plan.maxAttempts`:** it is removed in this same bug. Owner: "remove build.plan.maxAttempts if not used in same bug". A search of the engine and workflows found no code that compares against it. The description now lists where it is seeded, read and saved, and the tests for removing it.

### Dropped

- **Open question Q1** (remove or keep `maxAttempts`): settled by the second decision above.

No code has changed.

## Issue comment — posted 2026-12-22T02:35:46.000Z

**Answered: Q46 A, Q47 A and Q48 A · Adopt the contract, scoped protected changes and ask-only output at a2a84ed73. All three sections confirmed. No additional protected edits or manager prompt publication. By owner in the worker chat, 22 December 2026 at 02:44 UTC.**

## Q46–Q48 · Reply in the linked Codex chat

**One reply covers three choices.** Q46 A adopts the stated outcome and five criteria. Q47 A approves the exact policy changes and files. Honor the saved plan-review setting at build time. Report assumed acceptances at landing and ship, preserve required deferrals, and retain independent merge checks and owner-only exceptions. Step 1 requires your approval for the policy change. Q48 A follows at step 3 because a yes/no review has no retry counter. Read the saved boolean even when a retired field exists. Use existing usage errors for invalid numeric operations, without migration or a dummy limit. The worker defaults Q48 to A. It is not a separate reason to stop.

### Scope and options

[#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335)

**Q46–Q48 — Approve the review contract and bounded changes**

The [reviewed draft](https://github.com/cbartens/bkit/issues/1335#issuecomment-7933206642) passed structure and file checks with five tasks and 18 planned tests. The review stopped at Step 6 with one unresolved finding, P1-9. The bug report has examples but lacks two required fields, and there is no design to quote. The plan-update rule requires your wording or direct adoption of the proposed text. Earlier decisions also require your confirmation before policy changes. No changes to those rules have been made.

I recommend A on all three. Step 1 reserves completeness, owner policy departures and protected files for you. Step 3 supports dropping numeric output because the existing plan decision reads only `ask`. This removes a redundant wait while preserving visibility and merge checks. The defaults remain ask enabled for attended builds and report-only for headless builds. Other pending approvals and test exceptions stay intact.

**Q46 (worker Q1) — Complete the contract [check this first]:** Which user narrative and measurable outcomes should this work satisfy?

A) Adopt the Proposed Narrative and all five Proposed Success Criteria below verbatim — supplies the concrete contract without requiring the owner to rewrite it.
B) Keep the draft as investigation only — preserves the missing information and cannot start implementation.

Recommended: A) Decision order step 1, completeness requires the actual contract. The input is a bug report without change-shape Narrative or Success Criteria, and no design exists.

Proposed text for the owner to adopt or revise, not the contract until answered:

**Proposed Narrative:** I choose whether a build asks me to review its plan. The build follows that setting, and ship and local landing report every open assumed accept and proceed without asking me again.

**Proposed Success Criteria:**

1. An enabled, attended build asks once about plan review; in a managed run the manager relays the question and only the owner answers.
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and ship writes a needs-decision deferral for each unconfirmed item before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and report-only landing instructions.

Default if unanswered: the plan stops at Gate 1 until you answer.

**Q47 (worker Q2) — Confirm the policy departure [check this first]:** Should builds obey the plan-review setting, while ship and local landing only report every open assumed accept?

A) Confirm the issue's proposed policy and the exact protected edits below — removes redundant waits and keeps owner-only answers when the build asks.
B) Retain the recorded owner policy until a different change is agreed — keeps the conflicting ship confirmation instructions and cannot deliver this issue.

Recommended: A) Decision order step 1 reserves departures from owner decisions and process changes to the owner; step 2 identifies the conflicts below. The recommendation supports Runs finish unattended while retaining honest reporting. Tracker quotations and manager relay are evidence, not authorization.

Default if unanswered: the plan stops at Gate 1 until you answer.

<!-- prettier-ignore -->
| Recorded decision, read through folded query | Conflict or preserved part | Required owner resolution |
| --- | --- | --- |
| `909-plan-review-reminders-not-a-stop` | “No workflow point waits” conflicts with an enabled build plan-review hold; reminders remain. | Confirm that only build may ask and that its saved ask decides. |
| `909-plan-review-q1-q3-defaults-confirmed` | The confirmed max 1 is retired; ask true remains the default. First-review validity and converter markers remain. | Confirm removal of the unused count only. |
| `671-ask-points-hard-limits-assumed-accepts` | Its ship confirmation requirement is retired. Other ask points, hard limits and grants remain. | Confirm report-and-defer without a ship question. |
| `1136-non-grill-ask-defaults-false` | Its statement that ship still asks conflicts; its seven non-grill defaults remain, with the existing build.plan carve-out. | Confirm that only its ship-confirmation text changes. |
| `1153-managed-run-ask-point-authority` | The current table unconditionally classifies plan review and ship confirmation as owner-only asks; the folded decision describes the earlier 43-row table, not the later additions. | Confirm conditional plan-review authority and removal of ship confirmation without changing other rows. |

Do not supersede these owner rows on this agent's authority. After direct owner confirmation, the orchestrator records the new policy and appends narrow revisions under the same keys, preserving unrelated decisions and citing the human answer. This is planning bookkeeping, not a runbook implementation task.

**Q48 (worker Q3) — Approve the ask-only command result:** Should the plan-review command stop printing a retry allowance?

A) Return the saved ask and its source without numeric limit fields for plan review, and reject retry routing or grants for it — matches a point with no retry loop.
B) Keep a dummy numeric limit in command output — retains an unused contract and risks consumers treating it as a real budget.

Recommended: A) Decision order step 3: the build Decision Pause in `.bkit/core/workflows/bkit-build.md` reads only `ask`; numeric route and grant in `.bkit/core/engine/commands/workflow/counters.ts:1098-1185` require a real numeric limit and must reject the ask-only point with their existing usage-error mechanism. All-points max retains its map with an ask-only plan entry. `counters.ts` currently derives its numeric fields from a limit the issue says is unused. This is the agent recommendation `1335-ask-only-plan-and-reporting-recommendation`, not owner approval.

Default if unanswered: the plan assumes A.

<details>
<summary>Exact protected files and changes at local commit a2a84ed73340c213fe35f50b01f69722c6391519</summary>

## 👤 ⚠️ Breaking Changes & Naming Review
Plan review becomes an ask-only point. For `counters max --point=build.plan`, the proposed output retains `ask` and `limitsFrom` and omits `value`, `allowance` and `grants`; numeric loop-point output is unchanged. New run rows omit only the plan max. Existing package keys and status rows need no rewrite.

Ship and local manager landing stop asking about assumed accepts. The review summary, counts, CONCERNS and needs-decision deferrals remain. These are owner policy changes, awaiting Q2.

**Sensitive-file changes:** All entries are proposals awaiting direct owner approval of the exact file/change; nothing here grants execution permission.

<!-- prettier-ignore -->
| File | Exact proposed protected change |
| --- | --- |
| `.bkit/core/engine/shared/settings.ts` | Plan ask-only type/default/validation/reader; no other point's policy change. |
| `.bkit/core/engine/commands/workflow/status.ts` | Accept saved plan boolean without max; retain other frozen-setting validation. |
| `.bkit/core/engine/commands/workflow/counters.ts` | Plan ask-only result; retain merge retry counts, grants and limits. |
| `.bkit/core/engine/checks/before/repo.ts` | Print plan ask-only advisory default. |
| `.bkit/core/engine/install/modules/core.ts` | Seed only plan ask, align its explanatory comment. |
| `.bkit/core/engine/commands/workflow/workflows.ts` | Persist new plan ask-only settings at run start; preserve resume state. |
| `.bkit/instructions.md` | Narrow Decide or ask shared clause and hand-delete/rewrite obsolete build/ship Local Instructions entries for the removed question, wait, reply and confirmation gate. |
| `.bkit/core/.agents/rules.md` | Render that same clause while preserving owner-only acceptance/test exceptions. |
| `.bkit/core/.bkit/workflows.md` | Conditional plan authority; remove ship confirmation point; report-only local landing; matched step and settings tables. |
| `.bkit/core/workflows/bkit-build.md` | Remove future ship-confirmation promises only. |
| `.bkit/core/workflows/bkit-ship.md` | Remove confirm/reject question, owner-pause/answer and confirm/reject commands; list/defer every assumed item with failure checking. |
| `package.json` | Delete only build.plan.maxAttempts; preserve ship.merge ask and maxAttempts and all scripts. |
| `.bkit/core/.bkit/authoring.md` | Replace stale ship confirmation gate example with listing/defer example. |
| `.bkit/core/.bkit/README.md` | Correct operator policy. |
| `.bkit/core/.bkit/cli.md` | Regenerate the ask-only max and numeric-only route/grant output/help contracts. |
| `.bkit/core/engine/shared/settings.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/counters.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/checks/before/repo.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/install/modules/core.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/summary.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/summary.ts` | Retain unreviewed concerns and counts while removing future ship-question promises. |
| `docs/testing.md` | Update authority/counter coverage, advisory/numeric regressions and separate authorized live verification. |
| `docs/data-schema.md` | Document ask-only saved plan settings without rewriting old records. |
| `docs/observability.md` | Report all unconfirmed assumptions without ship/landing waits. |
| `dist/shared/settings.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/status.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/counters.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/summary.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/workflows.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/checks/before/repo.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/install/modules/core.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/rules.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/README.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/authoring.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/cli.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/workflows.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/skills/bkit-build/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/skills/bkit-ship/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/plugins/bkit/skills/bkit-build/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/plugins/bkit/skills/bkit-ship/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.claude/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.claude/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.cursor/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.cursor/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.opencode/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.opencode/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` | Review the approved workflow rendering diff, then refresh only this no-tracker baseline through the targeted existing snapshot test; rerun without update mode. |
| `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` | Review the approved workflow rendering diff, then refresh only this no-tracker baseline through the targeted existing snapshot test; rerun without update mode. |
| `.bkit/version` | Update canonicalHashes only for matching already tracked `.bkit/README.md`, `.bkit/authoring.md`, `.bkit/cli.md`, `.bkit/workflows.md`, `.claude/commands/bkit-build.md`, `.claude/commands/bkit-ship.md`, `.cursor/commands/bkit-build.md`, `.cursor/commands/bkit-ship.md`, `.opencode/commands/bkit-build.md` and `.opencode/commands/bkit-ship.md` keys; preserve all other fields and keys. |

Stop before any generated path or change outside this exact list until the owner approves it. No CI workflow, permission setting, hook, environment, credential or branch protection change is proposed. Task 5 prepares the local manager prompt and hands publication/read-back to the separately authorized manager.

</details>

The existing review, test and retry limits apply. Keep both snapshots restricted to the approved rendering changes. Rerun each without update mode. No broad snapshot refresh. Stop before any extra protected change or changed behavior. The manager prompt may be prepared locally. Its publication remains separate.

After review, send this in [plan 1335 · Honor plan review settings](codex://threads/01a29b46-f00a-76e1-8b30-8f07b3245064)

```text
Q1 A — Adopt the proposed Narrative and all five Success Criteria verbatim.
Q2 A — Approve the specified policy departures and exact protected source and generated changes listed in the reviewed plan at a2a84ed73340c213fe35f50b01f69722c6391519.
Q3 A — Approve ask-only plan output and rejection of numeric routing and grants for build.plan.
Confirm all three human-confirmation sections. Stop before any additional protected edit. Manager prompt publication requires separate authorization.
```

Or choose a different option for any item in that chat

```text
Q1 B
```

```text
Q2 B
```

```text
Q3 B
```

GitHub replies do not constitute approval.

<!-- manage-1094:question-46 -->

## Issue comment — posted 2026-12-22T03:14:16.000Z

**Answered: Q52 A — Approve only the three listed workflow test expectations, by owner in the worker chat, 22 December 2026 at 03:53:09 UTC.**

[#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335)

### Q52 — Align three existing assertions with the approved plan

[Q46–48](https://github.com/cbartens/bkit/issues/1335#issuecomment-7934571177) approved the named changes only. Independent review found one more protected test file. The plan omitted it because the same behavior already had coverage in settings and summary tests. The additional checks exercise it through workflow commands. The pending addendum at `f5b94eef4` names only `.bkit/core/engine/commands/workflow/workflows.test.ts`.

- Lines 320 and 332 should expect `{ ask: true }` for `build.plan`, dropping only the unused `max: 1`.
- Line 7134 should expect `1 item(s) accepted without the owner (assumed)` because ship reports and defers the item. The old message promises a confirmation question that ship will no longer ask.

**A — Approve** the plan addendum and those three assertion updates during the build. Preserve test names, owner and headless fixtures, ownership, explicit false and real merge retry checks. Verify the workflow tests, settings, installer, summary, report and deferral checks and normal gates. No extra attempts, changed limits, publication or other protected edits. Stop on additional scope.

**B — Hold** the addendum and keep the build paused.

**Recommended A** under Decision order step 1. The current assertions contradict the approved behavior. The Sensitive files rule and the earlier exact-file limit reserve this addition for the owner. An earlier search for the old output strings across the full test suite would have avoided a second request. Without a reply the change stays pending.

Send one line in the local **plan 1335 · Honor plan review settings** chat.

```text
Q52 A
```

```text
Q52 B
```

## Issue comment — posted 2026-12-22T05:21:11.000Z

[#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335)

The plan landed on local `dev` at `7e753f7e35296c8c310fafbd4a528bd3545b9403`. The issue stays open for build.

Five tasks and 18 planned tests cover the saved review setting, managed builds and reporting at ship. With review disabled, a managed run records the assumption and ship reports any unresolved plan review. An attended run with review enabled still needs the owner's answer. [Q52](https://github.com/cbartens/bkit/issues/1335#issuecomment-7935422974) covers exactly three existing test expectations. Publication of a separate manager prompt remains outside this landing.

The independent review passed. The integrated tree matches the local squash commit. All changed ledgers retained both histories in order. Plan formatting, table checks and the 153-file prose check passed. No implementation, push or remote CI run in this landing.

## Issue comment — posted 2026-12-22T10:36:30.000Z

**Answered: A — Accept revised plan `17d38048b` and relocation of five integration cases. Keep other approvals separate, by owner, 22 December 2026 at 23:25 UTC.**

[#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335)

### Q62 — Accept the plan to honor the saved review setting?

**Hold this version under Decision order step 1.** Keep Q46–48 and Q52. The conversion retained the protected list with the owner box at line 191 unchecked. Reconcile conversion against the owner-confirmed list before accepting. Route the real CLI and manifest cases at lines 108–111 to approved `*.integration.test.ts` destinations and update the test matrix. Keep `ask: true` as saved. If explicitly off, report assumptions at landing and ship. Keep owner-only exceptions and separate approval for manager prompt publication.

[Q46–48](https://github.com/cbartens/bkit/issues/1335#issuecomment-7934571177) and [Q52](https://github.com/cbartens/bkit/issues/1335#issuecomment-7935422974) settled the intended scope. The [plan summary](https://github.com/cbartens/bkit/issues/1335#issuecomment-7947420737) covers five tasks and 18 planned tests. The plan file is unchanged from local dev. The saved setting is `ask: true`, and the build reports `reviewed: false`. The installed `ask:build.plan` rule requires your direct answer at Step 4. The proposed change cannot apply to its own review.

**A) Accept — the item is recorded as accepted and the build moves on**

**B) Stop — the run stops and hands over; the next run resumes here**

The worker has reviewed these findings and also recommends holding this version. Under the project’s Plan revisions rule you can direct the correction in the manager chat before accepting. I recommend the following instruction. It changes the plan and test matrix only. The worker will publish a summary for renewed review. No approval, protected edit or implementation follows from this request.

```text
Revise Q62 as recommended and return it for review.
```

Leave the build decision open while revising. B stops the current run for handover. Only the owner may answer in [build 1335 · Plan review ignores its ask setting in managed runs and at ship](codex://threads/01a29d4e-5fe1-7dd3-9bfb-f2b4f444c4d1). Recheck the revised plan before accepting it.

```text
B
```

After correction and recheck only

```text
A
```

## Issue comment — posted 2026-12-22T23:23:26.000Z

### Q62 revision ready for owner review

The build remains at Step 4 with saved `ask: true` and `reviewed: false`. Under Decision order step 1, the manager relays the question and only the owner can accept or stop the build. Please review the revised Task 1 placement in the [build chat](codex://threads/01a29d4e-5fe1-7dd3-9bfb-f2b4f444c4d1) before answering [Q62](https://github.com/cbartens/bkit/issues/1335#issuecomment-7947442939).

Local commit `17d38048b` on `feat/1335-plan-review-ignores` changes only `docs/plans/202612/1335-plan-review-ignores-plan.md`.

- The protected table retains all 54 [Q46–48](https://github.com/cbartens/bkit/issues/1335#issuecomment-7934571177) entries verbatim and now includes the three [Q52](https://github.com/cbartens/bkit/issues/1335#issuecomment-7935422974) assertions in `workflows.test.ts` as its final row. No agent ticked an owner box.
- The matrix, file inventory, Task 1 and verification now put five cases in the already listed `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`. They cover saved booleans, all-points output, numeric route and grant rejection, and two manifest advisories. The revised placement is highlighted for owner confirmation. The existing merge and grant checks stay in place.
- The policy stands. Disabled or headless builds record the plan as unreviewed. Landing and ship report every open assumed acceptance without another question. Ship records each required `needs-decision` deferral and retains the merge checks. Owner-only exceptions and separate approval for manager prompt publication remain in force.

The plan and ledger checks found zero problems and zero missing references. Vitest discovered all three integration files. Five tasks and 18 planned tests remain, with no renumbering. No implementation, test execution or publication of the manager prompt occurred.

### Dropped

Removed the planned additions to `repo.test.ts` and the new integration cases from `counters.test.ts` because the integration runner selects `*.integration.test.ts`. All five cases remain in the plan. No tasks or tests were dropped.

## Issue comment — posted 2026-12-22T23:32:03.000Z

**Answered: A — Approve only the installer’s matching build comment and lower measured rules and workflow totals, retaining the separate list confirmation, by owner, 22 December 2026 at 23:34 UTC.**

[#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335)

### Q72 — Include two generated changes in the approved inventory?

[Q62](https://github.com/cbartens/bkit/issues/1335#issuecomment-7947442939) accepted the revised plan and its five integration cases. The [Step 5 review](https://github.com/cbartens/bkit/issues/1335#issuecomment-7971860017) found that upgrade copies the build explanation from the installer into `package.json`. The plan covers the source edit but only allows deleting `build.plan.maxAttempts` in that file. The word-count record is also missing from the list.

**A — Approve** updating only that generated comment to explain ask-only plan review, and lowering only the reduced workflow and rules totals in `scripts/gate/bkit-text-ceiling.json`. Preserve all other boundaries.

**B — Hold** implementation pending a different plan revision.

**Recommended A under Decision order step 1.** The Sensitive files rule needs the exact change. Include the matching `package.json` key `bkit.workflows.build.comments` from the approved installer text. The setting stays `ask: true`. Keep the separate approved removal of `bkit.workflows.build.plan.maxAttempts`, all other settings, scripts and merge limits intact.

Use `pnpm bkit:text:ceiling lower` only if the staged checks show a reduction. Limit the record to `rules.ceiling` below 5,591 and/or `workflows.ceiling` below 58,512, only to the measured totals. Preserve reasons and the 86,042 prompt limit. Stop on an increase or any extra change. No new test permission, publication or prompt setting.

Reply directly in [build 1335 · Plan review ignores its ask setting in managed runs and at ship](codex://threads/01a29d4e-5fe1-7dd3-9bfb-f2b4f444c4d1). Ask the worker to show the reconciled list before you personally tick its confirmation. No agent may check it. The worker waits without a reply.

```text
A — Approve only the generated bkit.workflows.build.comments text and the lower measured rules and workflow ceilings as scoped in Q72. Update the list for my confirmation. Preserve Q62 and all other limits.
```

```text
B
```

## Issue comment — posted 2026-12-22T23:35:06.000Z

### Q72 protected list ready for owner confirmation

Local commit `b517dd63d` updates only `docs/plans/202612/1335-plan-review-ignores-plan.md`. Please review lines 142–143 and personally tick **Breaking Changes confirmed** at line 194 if the list matches [Q72](https://github.com/cbartens/bkit/issues/1335#issuecomment-7971896462).

- Task 2 allows the installer’s generated `bkit.workflows.build.comments` text alongside the previously approved removal of `bkit.workflows.build.plan.maxAttempts`. The saved ask stays true. All other settings, scripts and merge limits stay unchanged.
- Task 4 allows only measured reductions with `pnpm bkit:text:ceiling lower` for staged rules below 5,591 words and workflows below 58,512. Preserve every reason and the 86,042-word prompt limit. Stop on any increase or extra change.
- [Q62](https://github.com/cbartens/bkit/issues/1335#issuecomment-7947442939) and the five relocated cases stand. All other approval boundaries remain, including separate permission for manager prompt publication.

Plan and ledger checks, formatting and whitespace checks passed. Five tasks and 18 planned tests remain. No renumbering, implementation or owner checkbox changes.

### Dropped

None.

## Issue comment — posted 2026-12-23T02:35:05.000Z

The automated workflow and its acceptance criteria are now tracked in [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. Existing links to prompt revisions and discussion still work.

## Issue comment — posted 2026-12-24T12:46:12.000Z

> **Answered by the owner in the manager chat, 24 Dec 2026:** "Q116 - A, everything lands through bkit-ship in either local or remote mode"

## Q116 · #1335 — Plan review ignores its ask setting in managed runs and at ship

**Background.** You asked the manager to check this plan against current `dev` before you sign the protected list at plan line 194 (Q72). The branch was cut from `dev` on 22 December, and `dev` has moved since (#1304, #1234, the rules limit raise, the #1300 plan). The check found three mismatches. The protected list itself still covers what the tasks need, except for the stale word limit in mismatch 1.

**Why only you can decide.** Each fix changes the plan's tasks (`Plan revisions`). Fix 2 also revises two of your decisions, and fix 1 changes your Q72 bound.

1. **Task 4's rules word bound no longer fits.** Your Q72 allows `lower` only below 5,591 rules words, but `dev` raised the rules limit to 5,751 for #1304 (`53e495d82`). The check fails when a total is below its limit as well as above it (`scripts/gate/bkit-text-ceiling.mjs:7`), so any word cut in Task 4 would block the worker. The workflows limit (58,512) is unaffected.
   - **Fix:** "only measured reductions below the `dev` limit at rebase (5,751 today)", in plan line 143 and the protected list.
2. **Two of your decisions still say ship asks.** `801-unproven-tests-asked-once-at-end` and `914-changed-tests-asked-once-at-step-15` both say a headless `Accept` stays assumed "for ship to confirm". Task 3 removes that confirmation. Neither is among the Q47 departures. The other five decisions the plan cites are already revised in the ledger.
   - **Fix:** add both decisions to the plan's table, and revise them under the same keys to "report and defer without asking", matching Task 3.
3. **Task 4 writes its own landing rule, but you decided there is one way to land.** Your 24 December entry on [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347) says every workflow, the manager included, lands through `/bkit-ship`. Task 4 writes a separate report-and-land rule into § Managed-run ask-point authority that repeats Task 3's route (`Improve over duplicate`). Plan line 27 also gives #260 its old title, from before #1347 took the automated workflow.
   - **Fix:** one sentence that points to ship's list-and-defer route. Retitle #260, and add #1347 to Related Issues.

**Options**
- **A — Revise the plan with all three fixes, including the two decision revisions (recommended).** The build's worker edits the plan in place and posts the change comment when the build resumes. After that, you tick line 194. Deciding step: `Decision order` step 1 (fix 1 makes Task 4 passable, fix 3 is `Improve over duplicate`) and step 2 (your #1347 and Q47 decisions).
- **B — Fix 1 and 3 only, and keep decisions 801 and 914 as they are.** Task 3 then contradicts two of your standing decisions.
- **C — Hold #1335.**

**Also worth knowing, no decision needed:**
- When the build resumes, it follows the #1300 plan's renames (`--by=headless` becomes `--by=worker`) if #1300 lands first, and it keeps `ask:build.plan` in Group 4.
- The authority-table counts moved with #1304: removing the ship row gives 28 Group 4 points, not 26.

```text
Q116 A
```

## Issue comment — posted 2026-12-24T22:56:17.000Z

**Answered: tick it for me, by owner, 24 Dec 2026 about 22:52 UTC ("ok you tick for me").**

## Q130 · #1335 — Plan review ignores its ask setting in managed runs and at ship

**Background.** The `/bkit-build` run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) revised the plan under your Q116 A (change comment https://github.com/cbartens/bkit/issues/1335#issuecomment-8038100046). The build waits on the `Breaking Changes confirmed` box at line 195 of `docs/plans/202612/1335-plan-review-ignores-plan.md`.

**Why only you can decide.** The box is your sign-off on the 56-file protected list.

**What a read-only review found:** ready. Q116 changed two rows and added none: the word limit may only go down, and the `workflows.md` row shrinks to one landing sentence. Nothing touches CI, hooks, permissions or secrets. Two loose ends sit outside the box: the 801/914 decision rows get written in phase 2, and Task 5 is aligned to "land through `/bkit-ship`".

**Options**
- **A — Tick the box (recommended).** The build resumes at Step 6. Deciding step: `Decision order` step 2, your Q116 A.
- **B — Hold it.**

```text
Q130 A
```

## Issue comment — posted 2026-12-25T00:13:17.000Z

**Answered: A (move the deletion to the landing), by owner, 25 Dec 2026 about 00:20 UTC.**

## Q135 — #1335 Plan review ignores its ask setting in managed runs and at ship

**Background.** One line of the approved plan can't be committed by the build itself. Task 2 deletes the setting `bkit.workflows.build.plan.maxAttempts` from `package.json`, and you approved that exact edit in the plan's Sensitive-file changes (line 143). But the engine refuses any build step whose commit changes a `bkit.workflows` limit (`.bkit/core/engine/commands/workflow/steps.ts:2141`: "A run never changes its own limits"). That guard is there so a run can't loosen its own retry caps mid-run. The plan never accounted for it.

The worker has restored the key and is finishing the code step with everything else in it. It's holding before Step 8 verify, which would otherwise report the missing deletion as a gap. Nothing else in #1335 waits on this.

**Why it's yours.** Where the deletion happens departs from an owner-approved plan row on a sensitive file (`Decision order` step 1: departures from an owner decision go to the human).

**Options**
- **A) Move the deletion to the landing.** The worker edits Task 2 in place (`Plan revisions`, with one change comment), so the key deletion becomes a landing chore: right after the squash-landing on `dev`, a helper commits only that one-line deletion, under your existing approval of that exact edit. The end state is what you approved, and the guard stays. The run is over by then, and other builds read their own `package.json`, so no running build changes its limits.
- **B) Keep the key and defer the deletion.** A `needs-decision` deferral row records the leftover key. Behaviour is the same, because the new reader ignores the key, but a dead setting stays in `package.json`.
- **C) Hold #1335** until the engine allows an approved limits edit in a build. That would need a new issue.

**Recommended: A.** `Decision order` step 1 keeps the guard, and the end state matches your approval (`End-state over diff-size`).

**What it unblocks.** #1335 resumes at Step 8 verify, with Task 2's DONE WHEN reading "deleted at landing". I'll also log the plan-versus-guard gap as friction.

## Issue comment — posted 2026-12-25T02:39:01.000Z

**Answered: Q138 A and Q139 B, by owner, 25 Dec 2026 about 07:48 UTC.**

## Q138 and Q139 — #1335 Plan review ignores its ask setting in managed runs and at ship

**Background.** Group 1's verify pause (`docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-2.md`, point `build.verify`, candidate `abb050534`) has four items. The run settled Q1 and Q4 itself as Fix now: the tests step rewrites the over-strict resume test, and a new task records a scratch install. The other two have no recommendation in the file, because only you can decide them. The pause's letters are kept exactly: A) Accept, B) Fix now, C) Stop.

### Q138 (file Q2) — Keep the shared plain-English sentence in ship's merge question?

Removing ship's confirm-or-reject question (approved) also removed ship's only copy of the shared clause `workflow-question-plain` (`.bkit/instructions.md`), which tells a workflow to explain each owner question in plain English: what you decide, what each option does, and why one is recommended. The clause's carrier list says it must appear in every workflow except `bkit-auto`. So the build put it back in ship's merge question, and in every rendered ship copy. That sentence isn't in the approved change for `.bkit/core/workflows/bkit-ship.md`, a sensitive file.
- **A) Accept:** approve keeping the sentence in the merge question.
- **B) Fix now:** another fix round, which needs your direction on what to change instead (for example, taking ship off the clause's list, which also changes a sensitive file).
- **C) Stop.**

**My recommendation: A.** `Decision order` step 2: your standing rule for shared clauses is to increase their use, never reduce it. The alternative removes a required clause from ship.

### Q139 (file Q3) — Authorize posting the new manager prompt on #260?

Task 5 is done only once a new manager prompt version is posted on [#260](https://github.com/cbartens/bkit/issues/260) and read back from GitHub. Posting needs your permission, which you haven't given. The draft is `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md` in #1335's worktree (`/Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores`). Following your rule for prompt versions (post a new version, never edit the old one, and fold in every comment since), the post must also fold in four #260 comments made after the 24 December prompts:
- 8025545253 (one paste per host)
- 8033043630 (phone access from the first turn)
- 8048771627 (re-read the prompt after compaction)
- 8050015882 (the CLI manager reads its own usage)

Options:
- **A) Accept:** Task 5 is recorded as accepted while the post still waits for your permission.
- **B) Fix now:** you authorize the post. One fix round posts the new version with those four comments folded in, as a new comment (never an edit), and reads it back.
- **C) Stop.**

**My recommendation: B.** `Decision order` step 1 (`Completeness over shortcuts`): the post is Task 5's own deliverable, and A leaves it unfinished. Before posting, I'll check the version against those four comments.

**What it unblocks.** Both answers let #1335 write its fix tasks and carry on to the next fix round. Nothing else waits on #1335.

## Issue comment — posted 2026-12-25T09:03:58.000Z

**Answered: Q142 A (scope the sentence by Publish mode), by owner, 25 Dec 2026 about 11:58 UTC.**

**Q142 — [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335): which runs does the new "land through `/bkit-ship`" sentence cover?**

**Background:** Task 7 posts the new manager prompt version on #260, which you authorized with Q139 B. I checked the five drafts against the 24 December prompts and the four newer #260 comments, and they match. One planned sentence conflicts with the rest of the same prompt.

The plan (Task 5) replaces § Review and land, step 1's last bullet with:

> Land each build through `/bkit-ship`, whose list-and-defer route reports every open assumed acceptance, unreviewed plans included. Never ask the owner to confirm one or hold the landing for one.

**The conflict:** under `Publish: local`, steps 6-10 of the same prompt still have the manager squash-land by hand. `/bkit-ship` can't land on local `dev` yet. That needs [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) and [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924), both open, and the index lists them as the `v6.5` change that removes the hand-run squash steps. So a local-mode manager would be told to do something it can't, in the step right before the steps that tell it to do the opposite.

**Why it's yours:** it's plan text you approved. Changing what the prompt says about landing departs from that (`Decision order` step 1, `Major changes`).

**Options:**
- **A:** scope it to the mode it works in. Under `Publish: remote`, the sentence as planned. Under `Publish: local`, keep today's sentence: "Report every open assumed acceptance, unreviewed plans included. Never ask the owner to confirm one or hold the landing for one."
- **B:** post it as planned. Local-mode managers keep squash-landing by hand per steps 6-10 until #938 lands.
- **C:** drop the sentence change from this version, and make it with #938.

**I recommend A.** It keeps the plan's point, that `/bkit-ship` reports assumed acceptances and never asks, where `/bkit-ship` runs. And it gives no local-mode manager an instruction it can't follow (`Decision order` step 1; goal `Runs finish unattended`).

**What it holds up:** only the #260 post (Task 7) and #1335's group 2 verify after it. The rest of the build is done.

```text
Q142 A
```

## Issue comment — posted 2026-12-25T12:00:41.000Z

### Plan revision: landing sentence scoped by publish mode (Q142 A)

The owner answered [Q142](https://github.com/cbartens/bkit/issues/1335#issuecomment-8061762385) with A. `/bkit-ship` has no local mode until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands, so one "land each build through `/bkit-ship`" sentence contradicted the local squash-land steps in the same manager prompt.

Changed in `docs/plans/202612/1335-plan-review-ignores-plan.md` (commit `8346865d5` on `feat/1335-plan-review-ignores`):

- **Task 5, `manager-prompt-next.md` CREATE:** under `Publish: remote`, each build lands through `/bkit-ship`, whose list-and-defer route reports every open assumed accept without asking or holding. Under `Publish: local`, the manager reports every open assumed accept without asking or holding.
- **Task 7, `manager-prompt-readback.md` UPDATE:** the second corrected behaviour the read-back proves is now "open assumed accepts are reported without asking or holding, through `/bkit-ship` under `Publish: remote` and by the manager under `Publish: local`".
- **§ Owner answers:** Q142 A is quoted with its source and what it changes.

No task was renumbered or dropped. The draft #260 prompts follow the same split in § Review and land, step 1. Nothing is posted on #260 yet.

Please review this revision.

## Issue comment — posted 2026-12-25T13:49:34.000Z

**Q145 — [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335): approve one changed check in `ship-invariants.test.ts`?**

**Background:** your approved change removes ship's confirm-or-reject question for assumed items. One existing test still expected that question's wording, so the whole-feature gate went red. The fix round (`d2bf5bafd`) replaced its two expectations, in the test `ship merge limit follows the Decision order when ask is false` (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`):

```diff
-    expect(ship).toContain("Recommended: none — only you can accept it");
-    expect(ship).toContain("Default if unanswered: written as a needs-decision deferral");
+    expect(ship, "assumed items are deferred, never asked").toContain(
+      "Ask nothing and wait for nothing",
+    );
+    expect(ship).toMatch(/decisions pending[^\n]*--defer/);
```

**What I checked:** both new expectations match text that exists in `.bkit/core/workflows/bkit-ship.md`: the "Ask nothing and wait for nothing" line, and the `decisions pending … --defer` command at line 398. So they check the approved new behaviour with the same strength as before: two expectations, one on "doesn't ask", one on "writes deferrals". No assertion is dropped. All 79 tests in the file pass, and the gate is green. The same commit re-pins `.bkit/version` for the re-rendered `.bkit/workflows.md`, which is routine.

**Why it's yours:** test files are checks, so they're sensitive files. This one isn't in the plan's approved list, and only you approve a sensitive-file change.

**Options** (the pause file's letters):
- **A) Accept:** approve this exact change. The build moves on to its review step.
- **B) Fix now:** one more fix round re-makes the same change as a recorded takeover task. It ends in the same place, with one extra round.
- **C) Stop.**

**I recommend A.** The change is the smallest one that matches what you approved, and it keeps the check's strength (`Decision order` step 1; goal `Quality code out`). B repeats the same edit through extra bookkeeping (goal `Fewer tokens`).

**What it holds up:** #1335's review step and its landing.

```text
Q145 A
```

## Issue comment — posted 2026-12-26T04:34:03.000Z

Answered: B.1 Fix now, local landing defers too, by owner, 2026-12-26 05:21 UTC

**Q156 — [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335): should a local landing write deferrals for assumed items, or only report them?** (challenge decision 4, `docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-4.md`)

**Background.** When a build accepts something without you (an "assumed" item, such as an unreviewed plan), ship now lists it and writes a `needs-decision` deferral (a recorded open item) for it with `decisions pending --defer`. In a managed run with `Landing: local`, ship doesn't run. The manager squash-lands the build on local `dev` itself. Two docs say that local landing also writes the deferral (`.bkit/core/.bkit/workflows.md:1156`, `docs/observability.md:42`), but no step does: the manager's landing line you approved in Q142 A only reports the items. The challenger rated the mismatch MEDIUM (Task 10).

**Why only you can decide.** The pause file recommends nothing, because your two earlier answers point different ways. Q116 A said "everything lands through bkit-ship in either local or remote mode", and ship defers. Q142 A scoped the manager's local landing line to reporting only.

**Options** (the pause file's letters, with B's two directions numbered):
- A) Accept: nothing changes. The two docs keep claiming a deferral that nothing writes.
- **B.1) Fix now, local landing defers too:** before a local landing, the manager runs `decisions pending --defer --root=<worktree>`, so every assumed item becomes a `needs-decision` deferral, exactly as at ship. The docs become true. The manager prompt's local landing line gains that one command, as a new #260 version.
- B.2) Fix now, local landing only reports: the two docs drop the deferral claim. In local mode an assumed item is then only mentioned in the landing report, and no ledger row tracks it.
- C) Stop.

**I recommend B.1.** Your Q116 A (`Decision order` step 2) says a landing should behave like ship in either mode. B.1 gives one behaviour in both modes, and every assumed item stays tracked as an open item rather than living only in a chat report (goal `Quality code out`). B.2 is smaller, but in local mode it loses the record you'd otherwise get at ship. Cost of B.1: one command line in the manager prompt, and the Task 10 test is written to match.

**Meanwhile:** #1335 waits at this pause. Task 9 (a failed deferral write still marking items as deferred) is fixed in the same fix round whichever you pick.

```text
Q156 B.1
```

## Issue comment — posted 2026-12-26T05:22:09.000Z

**Q157 — scope addition, answered A by the owner (2026-12-26, manager chat).** This is recorded as decision `manager-answers-ask-true-points-escalates-only-when-unsure` (local `dev` `d55144b4a`, not pushed yet).

**The rule this build now adds:**
- **The manager answers ask = true points, the plan review included:** in a managed run, it decides them itself by `Decision order` and `Project Goals`, and records each answer as a `by: manager` assumption.
- **It escalates only when unsure:** no option is recommended, `Decision order` step 7 leaves the choice open, the answer would depart from an owner decision or change scope, or the question can't be classified.
- **Safety items stay with the owner:** protected-file approvals, accepting a HIGH, CRITICAL or unfixable finding or a verify gap, test exceptions and word-limit raises. Only the build that needs one waits.
- **Verdicts:** any verdict built on a manager answer reads CONCERNS, not PASS.
- **Reporting:** ship and local landing report every assumption and write a `needs-decision` deferral for each (Q156 B.1), so nothing assumed holds up the run.

**What the build changes for it:**
- `.agents/rules.md` § Manager Rules (through its source): the plan review leaves the owner-only list.
- `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority.
- The verdict engine.
- The plan's line 40, and the affected tests, written test first.

All protected edits go into the plan's `Sensitive-file changes` as proposals, for the owner to approve at the next pause.

## Issue comment — posted 2026-12-26T05:27:16.000Z

## Plan revision — owner answers Q156 B.1 and Q157 A (26 Dec 2026)

The plan `docs/plans/202612/1335-plan-review-ignores-plan.md` on `feat/1335-plan-review-ignores` was revised in place. No task was renumbered or removed.

**Changed items**

- **Success Criterion 1:** in a managed run the manager now answers an enabled plan review by Decision order and Project Goals, recorded as a `by: manager` assumption, and asks the owner only when unsure (no recommended option, Decision order step 7 leaves it open, a departure from an owner decision or a scope change, or a question it cannot classify). Before, only the owner answered.
- **Success Criterion 3:** local landing now writes a needs-decision deferral for each unconfirmed assumed accept, like ship does (`bkit decisions pending --defer --root=<worktree>`).
- **Success Criterion 5:** the manager publishes the later #260 version that adds the manager-answered plan review and local landing's deferral command. This build does not publish it.
- **New Success Criterion 6:** the safety items stay owner-only: protected-file approvals, accepting a HIGH, CRITICAL or unfixable finding or a verify gap, test exceptions and word-limit raises. Any verdict built on a manager answer reads CONCERNS, never PASS.
- **Process Sketch:** the enabled managed plan review is answered by the manager, and goes to the owner only when the manager is unsure.
- **Task 10 (rewritten in place, Q156 B.1):** `.bkit/core/.bkit/workflows.md` and `docs/observability.md` name `decisions pending --defer --root=<worktree>` as the command local landing runs before it lands. Its test, `local landing claims a deferral only where a command writes it`, is written to that direction. The manager-prompt line belongs to the manager.
- **New group 4, Task 11 (Q157 A):** the `Owner-only questions` clause (in `.bkit/instructions.md`, which renders into `.agents/rules.md` § Manager Rules) drops the plan review and names when the manager must escalate and which safety items stay owner-only. In the `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority table, `ask:build.plan` moves from Group 4 (owner only) to Group 2 (manager answers). Task 11 takes over Task 4's test `plan review is owner-only only when saved ask is enabled`.
- **New group 4, Task 12 (Q157 A):** a build summary whose verdict rests on a `by: manager` decision answer reads CONCERNS and lists the item. New test: `a manager-answered item keeps the verdict at CONCERNS`.
- **New group 4, Task 13:** one committed gate log on this branch named another consumer's checkout path. It is replaced with "a consumer checkout", and the matching deferral row is closed as fixed (`.agents/rules.md` § Project Rules, Consumer names).
- **Breaking Changes:** a new **Proposed sensitive-file changes** table lists every protected edit that Tasks 10–12 need. **None of these edits is approved yet.** The owner approves the exact edits at the next pause.
- **Owner answers:** the owner's words for Q156 and Q157 are quoted, and the decision `manager-answers-ask-true-points-escalates-only-when-unsure` is added to the related-decisions table.
- **Derived Test Matrix and Documentation Updates:** rows added for Tasks 11 and 12 and the docs they change.

Please review the revised plan, especially the proposed sensitive-file changes table.

## Issue comment — posted 2026-12-26T07:38:15.000Z

**Clash with [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300), settled by the owner on 26 December 2026.** This build's Task 11 tells the manager to answer the plan review (Q157 A), but #1300's branch makes `bkit decisions apply --by=manager` refuse `build.plan`.

Whichever of the two builds lands second merges `dev` first and adds one task to its plan. The task moves `PLAN_REVIEW` to the manager-answer points as `build.plan`, makes `whoMayAnswer` return the manager for a plan review's `Accept`, turns round the matching tests and updates #1300's plan and docs. The owner approved these exact code and test changes. `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` stay owner-only.

Full change list: https://github.com/cbartens/bkit/issues/1300#issuecomment-8087431709. Decision row `engine-lets-the-manager-answer-the-plan-review` (local `dev` `8c4bf02d9`, not pushed yet).

## Issue comment — posted 2026-12-26T09:16:11.000Z

Answered: Q159 B Fix now, Q160 A Approve all these rows now, by owner, 2026-12-26 09:43 UTC

**Two approvals of protected-file edits for [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335).** Both edits carry out your own Q156 B.1 and Q157 A. The build is paused on Q159; Q160 stops the next group pausing the same way.

**Background.** Files that control checks and the workflow rules are protected, so the build may change one only once you approve that exact edit. The revised plan lists the edits for Q156 B.1 and Q157 A as "proposed, not approved" (`docs/plans/202612/1335-plan-review-ignores-plan.md:197-213`). Group 3 made Task 10's edits anyway, so its check failed on them. The build is now paused at `docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-5.md`, branch `feat/1335-plan-review-ignores` at `f6a1e4f89`.

**Why only you can decide.** Only the owner can approve a protected-file change.

---

**Q159 — Task 10's edits, already made (pause Q2):**
- **The local landing sentences:** in `.bkit/core/.bkit/workflows.md` (plus its rendered copy `.bkit/workflows.md` and the matching `.bkit/version` hash) and in `docs/observability.md`, they now say local landing runs `bkit decisions pending --defer --root=<worktree>` before it lands.
- **A new test:** `ask-point-authority.test.ts` gains `local landing claims a deferral only where a command writes it`. It fails if either doc claims a deferral without naming that command.

Options, in the pause file's wording:
- A) Accept: the item is recorded as accepted and the build moves on, keeping the edits as made.
- **B) Fix now:** one more fix round runs before the build moves on, and approves this change to these files.
- C) Stop: the run stops and hands over, and the next run resumes here.

The pause file names no recommendation, because only you can approve. **I recommend B.** It approves the edits and re-runs the check, so the fixed check confirms them instead of you accepting a failed one (`Decision order` step 2: the edits are your Q156 B.1 as written).

**Q160 — approve the rest of the table now, for Tasks 11 and 12 (Q157 A)?** These are the remaining rows of the same table:
- **Owner-only list:** in `.bkit/instructions.md`, take "a plan review whose `ask` is `true`" out of the `Owner-only questions` clause. Name the cases where the manager asks you because it's unsure, and the safety items that stay yours. Then sync it into `.bkit/core/.agents/rules.md` and `.agents/rules.md`, after a dry run that shows only that change.
- **Plan review moves to the manager:** in `.bkit/core/.bkit/workflows.md`, the `ask:build.plan` row moves from Group 4 (owner) to Group 2 (manager answers). The Group 2 text names the cases that go to you and says a verdict built on a manager answer reads CONCERNS.
- **Its test:** `ask-point-authority.test.ts` takes over `plan review is owner-only only when saved ask is enabled` to match, and sets `EXPECTED_GROUP4_COUNT` to the measured count.
- **CONCERNS verdict:** `summary.ts`, `summary.test.ts` and `dist/commands/workflow/summary.js` make a verdict resting on any `by: manager` answer read CONCERNS and list each one.
- **Docs and generated files:** the matching rows in `docs/observability.md` and `docs/testing.md`, and the regenerated `.bkit/workflows.md` and `.bkit/version`.
- **Word limits:** `scripts/gate/bkit-text-ceiling.json` may only be lowered. A raise still comes to you as a separate command.

- **A) Approve all these rows now:** the worker writes your words into the plan's approved list, and Group 4 runs without stopping.
- B) No: Group 4 stops on each edit, and I bring each one to you.

**I recommend A.** These rows are exactly what you asked for in Q157 A ("Ok make sure that happens"). This is separate from the `settings.ts` and `open-decision.ts` change you already approved for the #1300 clash.

**Meanwhile:** the other four builds keep going. Only #1335 waits.

```text
Q159 B, Q160 A
```

## Issue comment — posted 2026-12-26T09:43:50.000Z

## Plan revision — owner answers Q159 B, Q160 A, Q161 A (26 Dec 2026)

I revised the plan `docs/plans/202612/1335-plan-review-ignores-plan.md` on `feat/1335-plan-review-ignores` in place. No task was renumbered or removed.

**Changed items**

- **Breaking Changes, Sensitive-file changes:** the former "Proposed sensitive-file changes — NOT owner-approved" table is now **Sensitive-file changes for Tasks 10–12 — Approved by the owner (Q159 B and Q160 A, 26 December 2026)**. It has the same rows, with nothing added. Ceiling changes are only allowed to go down; any raise still goes to the owner.
- **Tasks 10, 11 and 12:** their protected-edit lines now point to the approved table, in place of the "stop and log a block" instruction.
- **Owner answers:** the owner's words "Q159 B, Q160 A, Q161 A" are quoted.
- **New Task 14, in group 3 (decision 5, Q1 B and Q2 B):**
  - **Task 9's test:** the planned test `a failed deferral keeps every item listed for the retry` read a plain table as if it were JSON, so it failed for the wrong reason. Task 14 takes that test over and fixes how it reads the listing, keeping every assertion. Task 9's code fix stays as is.
  - **Task 10's edits:** these edits are now approved, so Task 14 re-checks that they match the approved rows.
  - **Decision file:** Task 14 is recorded as the fix task for both Q1 and Q2 in `build-decision-1-5.md`.
- **Derived Test Matrix:** a row was added for Task 14's takeover of that test.

## Issue comment — posted 2026-12-26T15:08:50.000Z

Answered: Q175 B Fix now and Q176 A Accept, by owner, 2026-12-26 22:20 UTC

**Q175 and Q176 — [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335): challenge round 2 pause (decision 6). Routine sign-off.**

Groups 1-4 and the whole-feature check have passed. Challenge round 2 found 2 in-goal problems, as round 1 did, so the build asks before fixing. Neither item names a recommended option, because each needs your approval. The pause file's letters are kept.

**Q175 (pause Q1) — Task 15, `.bkit/core/.bkit/workflows.md:1156`.** The local landing command the docs now give, `bkit decisions pending --defer --root=<worktree>`, can't run as written: it also needs `--fid` and `--month`. A manager who copies it gets a usage error, no deferral is written, and the docs don't say the landing should stop. The fix:
- appends `--fid=<FID> --month=<YYYYMM>` to the command in `.bkit/core/.bkit/workflows.md` (both places) and `docs/observability.md`;
- adds "a non-zero exit stops the landing";
- adds the test `the local landing deferral command runs as documented` to `ship-verdict.integration.test.ts`.

The options:
- A) Accept: the documented command keeps failing as written.
- **B) Fix now:** you approve these exact edits.

**I recommend B.** It is the command you set in Q156 B.1, which the manager already runs with `--fid` and `--month` (`Decision order` step 3).

**Q176 (pause Q2) — Task 16, `.bkit/core/.bkit/workflows.md:1140`.** The rules now let the manager answer an enabled plan review, but no command can record an answer as the manager's yet. That writer, `--by=manager`, is #1300's. Your #1300 direction already covers it: whichever of #1335 and #1300 lands second merges `dev` and adds the engine change that lets the manager answer the plan review (decision `engine-lets-the-manager-answer-the-plan-review`). #1300 lands first, so #1335 picks the writer up when it merges `dev`.
- **A) Accept:** recorded as accepted; the writer change follows your #1300 direction at landing.
- B) Fix now: (a) this build adds its own `by: manager` writer, or (b) the plan review stays owner-only until #1300 lands.
- C) Stop.

**I recommend A.** It is exactly your #1300 direction (`Decision order` step 2). B.a would duplicate #1300's work, and B.b would undo your Q157 A.

**What it holds up:** #1335's last fix round and its landing.

```text
Q175 B, Q176 A
```

## Issue comment — posted 2026-12-26T22:35:14.000Z

### Plan revision after decision 6 (challenge round 2)

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md` on `feat/1335-plan-review-ignores`.

Changed items:

- **Task 15** (Group 5): kept as written. It is built in this fix round, under the owner's answer "175 B" (decision 6 Q1, Fix now).
- **Task 16** (Group 5): ticked and marked accepted by the owner (decision 6 Q2, "176 A"). The manager writer follows the #1300 direction. A `docs/decisions.jsonl` row records the acceptance, key `1335-manager-plan-review-writer-follows-1300`.
- **Breaking Changes:** there is a new table, **Sensitive-file changes for Task 15**, approved by the owner ("175 B", 26 December 2026). It covers the `--fid=<FID> --month=<YYYYMM>` flags and the sentence "a non-zero exit stops the landing" in `.bkit/core/.bkit/workflows.md` (both places) and `docs/observability.md`. It also covers the new test `the local landing deferral command runs as documented` in `ship-verdict.integration.test.ts`. The owner has not ticked a confirmation box for it.
- **Task 17** (new, Group 5, manager-directed): it removes a consumer checkout path that a later holistic-gate log recorded, and closes that log's out-of-goal deferral as fixed. It also removes four draft wordings that this branch's syncs left in the retired list of the `Owner-only questions` clause in `.bkit/instructions.md`.

No task was renumbered or dropped. Please review the revision.

## Issue comment — posted 2026-12-27T00:43:02.000Z

### Plan revision: Task 18 (the #1300 clash change)

#1300 (https://github.com/cbartens/bkit/issues/1300, "record the manager's answers as its own, and worker answers as worker") landed on `dev` first, so #1335 lands second. The branch has merged `dev` (merge commit `3785406c8`). Following the owner's direction in https://github.com/cbartens/bkit/issues/1300#issuecomment-8087431709, the plan gains one new task.

Changed items:

- **Task 18** (new **Group 6**): the engine lets the manager answer the plan review.
  - `PLAN_REVIEW` moves from `OWNER_ONLY_QUESTIONS` to `MANAGER_ANSWER_POINTS` as `build.plan`.
  - `whoMayAnswer` returns the manager for a plan review's `Accept`.
  - Two tests turn round and are renamed:
    - `a plan review is the owner's and names ask:build.plan` becomes `a plan review's Accept is the manager's and names ask:build.plan`.
    - `apply --by=manager refuses a plan review and names ask:build.plan` becomes `apply --by=manager records a plan review's Accept and names ask:build.plan`.
  - The test `the engine's who-may-answer points match the authority table groups` no longer lists `PLAN_REVIEW` as owner-only.
  - #1300's plan and docs stop calling `build.plan` owner-only.
  - `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` stay owner-only.
- **Breaking Changes:** a new table, **Sensitive-file changes for Task 18**, quotes the owner's approval: "I approve these exact code and test changes. CHECK_HARM, UNSETTLED, UNPROVEN and CHANGED_TESTS stay owner-only."
- **Derived Test Matrix:** three rows added for Task 18.
- **Task 16:** the gap it accepted (no command records a plan-review answer as the manager's) closes with Task 18, because `--by=manager` now exists.

No task was renumbered or dropped. Please review the revision.

## Plan — docs/plans/202612/1335-plan-review-ignores-plan.md — last committed 2026-12-27T00:42:49.000Z

<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest:
-->

Verdict: PASS
<!-- verdict:end -->

# Honour plan-review ask settings Implementation Plan

## Context

The build already reads its plan-review setting, but the managed authority table and ship instructions impose another owner stop. This plan aligns managed builds with that setting, makes ship report and defer all unconfirmed assumed accepts without another question, and removes only the unused plan retry count. The issue's latest comment adds unconditional report-and-land behavior for local manager landing.

**Dependencies:** No prerequisite workstream or plan. The owner answered Q1–Q3 directly in the worker chat. Manager prompt publication requires separate authorization. The plan keeps `--by=headless`; if #1300 lands first, the build follows its `--by=worker` rename.

**Source:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-input-1.md`. No design or canonical earlier plan exists. Invocation: `inv-0f0adfc951f576549f313f111cfefdb3`. Caps: 5 tasks and 25 tests per group; 10 tests across 3 files per task.

**Related Issues:**

- #1335 — Plan review ignores its ask setting in managed runs and at ship (open) — https://github.com/cbartens/bkit/issues/1335
- #909 — Build ignores the plan's unticked human-confirmation boxes (closed) — https://github.com/cbartens/bkit/issues/909
- #671 — Decision Pause: per-point ask and limits; headless goes ahead (closed) — https://github.com/cbartens/bkit/issues/671
- #1153 — Who may answer each ask-the-human rule in a managed run (closed) — https://github.com/cbartens/bkit/issues/1153
- #260 — Create and refine the bkit-manage prompt (open) — https://github.com/cbartens/bkit/issues/260
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1300 — A manager's answer can only be recorded as headless or owner (open) — https://github.com/cbartens/bkit/issues/1300
- #1211 — Unattended runs wait on open questions instead of failing (open) — https://github.com/cbartens/bkit/issues/1211

## 👤 ⚠️ Acceptance Scenario

### Narrative

I choose whether a build asks me to review its plan. The build follows that setting, and ship and local landing report every open assumed accept and proceed without asking me again.

### Success Criteria

1. An enabled, attended build asks once about plan review; in a managed run the manager answers it by `Decision order` and `Project Goals` as a `by: manager` assumption, and asks the owner only when unsure (no recommended option, `Decision order` step 7 leaves it open, a departure from an owner decision or a scope change, or a question it cannot classify).
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and both write a needs-decision deferral for each unconfirmed item (`bkit decisions pending --defer`, with `--root=<worktree>` at local landing) before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and the landing instructions. The manager publishes the later version that adds the manager-answered plan review and local landing's `decisions pending --defer --root=<worktree>`; this build does not.
6. Safety items stay owner-only in a managed run: protected-file approvals, accepting a `HIGH`, `CRITICAL` or unfixable finding or a verify gap, test exceptions and word-limit raises. Every verdict built on a manager answer reads CONCERNS, never PASS.

### Process Sketch

- WHEN a managed build reaches plan review with ask enabled → THEN the worker holds and the manager answers it by `Decision order` as a `by: manager` assumption, relaying it to the owner only when unsure.
- WHEN a managed build reaches plan review with ask disabled → THEN it records an assumed accept and continues without owner review.
- WHEN ship reaches unconfirmed assumed accepts → THEN it lists and defers each item and continues without another question.
- WHEN a manager lands locally → THEN it reports all open assumed accepts and lands without holding.
- WHEN an existing run resumes after upgrading → THEN its saved ask value still decides plan review.
- WHEN merge retries are exhausted → THEN the existing merge-specific ask and retry policy still applies.

### Concrete Example

**Setup:** The owner has a managed build with `build.plan.ask: false` and a plan without owner review, matching the issue's ship reproduction.

**Steps:**

1. The worker reaches build plan review and records `Accept (assumed)`.
2. The build continues and reports that the plan was not reviewed by the owner.
3. The owner runs ship in a session.
4. Ship lists the unreviewed plan, writes its `needs-decision` deferral and continues through the existing merge gates.

**Outcome:** There is no second owner question, and the plan remains visibly unreviewed.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Build run by the owner, ask true | Asks once at plan review. |
| Build run by the owner, ask false | Records the plan as not reviewed by the owner and carries on. |
| Build in a managed run, ask true | The worker holds and tells the manager. The manager asks the owner. |
| Build in a managed run, ask false | Records the plan as not reviewed by the owner and carries on. The manager only reports it. |
| Manager landing on local dev | Never asks. Reports unreviewed plans and lands. |
| Ship | Never asks. Lists unreviewed plans in its summary and merges. |
| Headless runs (GitHub Actions) | Nobody can answer there, so they behave as `ask: false`. |
| Older run saved a plan max alongside ask | Preserve the saved ask, ignore the unused max, and do not reread a changed package setting on resume. |
| Old package retains plan maxAttempts, including an invalid value | Ignore that retired field; validate ask independently. |
| No assumed items, or already owner-confirmed plan | Write no new deferral for it and ask no question. |
| Repeated ship listing | Reuse each item's deferral key, retain provenance and do not invent owner acceptance or a test exception. |
| Deferral command fails | Keep its nonzero failure route; do not silently proceed as though the deferral succeeded. |
| Numeric route or grant requested for plan | Return the existing usage error before numeric arithmetic; append no allowance row. |
| All-points max output | Keep plan ask-only and numeric limit fields for every loop point. |
| Malformed plan ask with an invalid retired limit | Report the malformed ask with the ask-only default; ignore the retired limit. |
| Merge retry setting | Preserve both `ship.merge.ask` and `ship.merge.maxAttempts`, including frozen values and allowance behavior. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A ship in a session with an unreviewed plan writes no `owner-pause` row with `reason=assumed` and still lists the plan. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| The authority audit accepts `ask:build.plan` as owner-only only when `ask` is true. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| A fresh install seeds `build.plan` with `ask` and no `maxAttempts`. | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| `counters max --point=build.plan` prints the right `ask` for a new run, for a run that saved the old limit, and for a `package.json` that still holds the old key. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Plan settings retain the true ask default, ignore retired limits, and still reject malformed ask through pure validation. | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| New workflow-started rows freeze plan ask only; resumed old and new rows keep their ask after package edits; headless overrides it to false. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Both existing build-start assertions require exactly `{ ask: true }` for the default plan entry. All other limits stay intact. | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| The plan counter reads the saved boolean from legacy and ask-only rows even when the manifest disagrees. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| Existing merge retry and grant checks continue to pass unchanged. | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| Build summaries retain CONCERNS and unreviewed-plan listing without promising another ship question, including legacy assumed rows. | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| An assumed build item counts once even with a historical owner answer at ship. Neither the build count nor the ship report promises a new question. | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A session ship with non-plan assumed accepts persists needs-decision deferrals without owner-pause, owner acceptance or TEST EXCEPTION; repeat listing reuses keys. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| Ship with no pending items writes no deferral; a deferral failure preserves the Failure Path. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| The managed authority contract retains owner-only answers when enabled, removes the retired ship question and reports all open assumptions at landing. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| After separately authorized publication, the new #260 prompt comment read from GitHub contains conditional build review and report-only landing, and its returned identity and URL match the posted revision. | @live (golden) | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` | 5 |
| The manifest-backed advisory for malformed plan ask prints an ask-only default and ignores an invalid retired limit. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| A valid plan ask with an invalid retired limit emits no preflight finding. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| All-points max returns ask-only plan fields alongside unchanged numeric loop entries, including the configured `ship.merge` settings. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| Numeric route and grant reject build.plan as a usage error without numeric results or allowance writes. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| The ship question-format audit requires reporting/defer and no removed confirmation choices or reply handling. | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 3 |
| The workflow-shape audit requires checked defer before unchanged merge gates, with no owner-apply requirement. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| new and resumed plan runs freeze ask independently of package edits and headless override | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| a failed deferral keeps every item listed for the retry | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 9 |
| a failed deferral keeps every item listed for the retry | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 14 |
| local landing claims a deferral only where a command writes it | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 10 |
| plan review is owner-only only when saved ask is enabled | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 11 |
| a manager-answered item keeps the verdict at CONCERNS | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 12 |
| the local landing deferral command runs as documented | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 15 |
| a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 16 |
| a plan review's Accept is the manager's and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 18 |
| apply --by=manager records a plan review's Accept and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |
| the engine's who-may-answer points match the authority table groups | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 18 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** The owner supplied and reviewed the missing Narrative and Success Criteria and reviewed the scenario, edge cases and matrix.

## 👤 ⚠️ Breaking Changes & Naming Review

Plan review becomes an ask-only point. For `counters max --point=build.plan`, the output approved in Q3 retains `ask` and `limitsFrom` and omits `value`, `allowance` and `grants`; numeric loop-point output is unchanged. New run rows omit only the plan max. Existing package keys and status rows need no rewrite.

Ship and local manager landing stop asking about assumed accepts. The review summary, counts, CONCERNS and needs-decision deferrals remain. The owner approved these policy changes in Q2.

**Sensitive-file changes:** Q47 (worker Q2) approved the 54 original rows at `a2a84ed73340c213fe35f50b01f69722c6391519`. Q52 covers only the three `workflows.test.ts` expectations below. Q62 accepted `17d38048b`, including the five Task 1 cases in `workflows.integration.test.ts`. Task 1 leaves `repo.test.ts` untouched. Q72 adds only the two generated changes marked below. Q116 replaces the Q72 rules word bound with the `dev` limit at rebase.

<!-- prettier-ignore -->
| File | Exact approved protected change |
| --- | --- |
| `.bkit/core/engine/shared/settings.ts` | Plan ask-only type/default/validation/reader; no other point's policy change. |
| `.bkit/core/engine/commands/workflow/status.ts` | Accept saved plan boolean without max; retain other frozen-setting validation. |
| `.bkit/core/engine/commands/workflow/counters.ts` | Plan ask-only result; retain merge retry counts, grants and limits. |
| `.bkit/core/engine/checks/before/repo.ts` | Print plan ask-only advisory default. |
| `.bkit/core/engine/install/modules/core.ts` | Seed only plan ask, align its explanatory comment. |
| `.bkit/core/engine/commands/workflow/workflows.ts` | Persist new plan ask-only settings at run start; preserve resume state. |
| `.bkit/instructions.md` | Narrow Decide or ask shared clause and hand-delete/rewrite obsolete build/ship Local Instructions entries for the removed question, wait, reply and confirmation gate. |
| `.bkit/core/.agents/rules.md` | Render that same clause while preserving owner-only acceptance/test exceptions. |
| `.bkit/core/.bkit/workflows.md` | Conditional plan authority; remove ship confirmation point; one landing sentence pointing to ship's list-and-defer route; matched step and settings tables. |
| `.bkit/core/workflows/bkit-build.md` | Remove future ship-confirmation promises only. |
| `.bkit/core/workflows/bkit-ship.md` | Remove confirm/reject question, owner-pause/answer and confirm/reject commands; list/defer every assumed item with failure checking. |
| `package.json` | Q135: `bkit.workflows.build.plan.maxAttempts` is deleted on `dev` by the manager in a separate commit right after the squash-landing; the build branch keeps the key. Q72 allows upgrade to copy the approved installer text about ask-only plan review into `bkit.workflows.build.comments`. Keep `bkit.workflows.build.plan.ask` true. Preserve all other settings, merge limits and scripts. |
| `scripts/gate/bkit-text-ceiling.json` | Q72 and Q116 allow `pnpm bkit:text:ceiling lower` only for measured reductions below the `dev` limit at rebase for `rules.ceiling` (5,751 today), or below 58,512 for `workflows.ceiling`. Lower each reduced ceiling to its measured total. Preserve all reasons and the 86,042-word prompt limit. Stop on any increase or extra change. |
| `.bkit/core/.bkit/authoring.md` | Replace stale ship confirmation gate example with listing/defer example. |
| `.bkit/core/.bkit/README.md` | Correct operator policy. |
| `.bkit/core/.bkit/cli.md` | Regenerate the ask-only max and numeric-only route/grant output/help contracts. |
| `.bkit/core/engine/shared/settings.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/counters.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/checks/before/repo.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/install/modules/core.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/summary.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/summary.ts` | Retain unreviewed concerns and counts while removing future ship-question promises. |
| `docs/testing.md` | Update authority/counter coverage, advisory/numeric regressions and separate authorized live verification. |
| `docs/data-schema.md` | Document ask-only saved plan settings without rewriting old records. |
| `docs/observability.md` | Report all unconfirmed assumptions without ship/landing waits. |
| `dist/shared/settings.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/status.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/counters.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/summary.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/workflows.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/checks/before/repo.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/install/modules/core.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/rules.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/README.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/authoring.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/cli.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/workflows.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/skills/bkit-build/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/skills/bkit-ship/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/plugins/bkit/skills/bkit-build/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/plugins/bkit/skills/bkit-ship/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.claude/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.claude/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.cursor/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.cursor/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.opencode/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.opencode/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` | Review the approved workflow rendering diff, then refresh only this no-tracker baseline through the targeted existing snapshot test; rerun without update mode. |
| `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` | Review the approved workflow rendering diff, then refresh only this no-tracker baseline through the targeted existing snapshot test; rerun without update mode. |
| `.bkit/version` | Update canonicalHashes only for matching already tracked `.bkit/README.md`, `.bkit/authoring.md`, `.bkit/cli.md`, `.bkit/workflows.md`, `.claude/commands/bkit-build.md`, `.claude/commands/bkit-ship.md`, `.cursor/commands/bkit-build.md`, `.cursor/commands/bkit-ship.md`, `.opencode/commands/bkit-build.md` and `.opencode/commands/bkit-ship.md` keys; preserve all other fields and keys. |
| `.bkit/core/engine/commands/workflow/workflows.test.ts` | Q52 A at `f5b94eef40c0501637977bbb9e298e65ecb4eec9` covers only the two default plan expectations at lines 320 and 332 and the build reason at line 7134 in Tasks 2 and 3. Preserve all three test names, historical fixtures, ownership checks and merge budgets. |

Stop before any generated path or change outside this exact list until the owner approves it. No CI workflow, permission setting, hook, environment, credential or branch protection change is proposed. Task 5 prepares the local manager prompt and hands publication/read-back to the separately authorized manager.

**Sensitive-file changes for Tasks 10–12 — Approved by the owner (Q159 B and Q160 A, 26 December 2026).** Tasks 10 and 11–12 (Q156 B.1 and Q157 A) make exactly the protected edits below and nothing beyond them. A ceiling change is a lowering only; a raise still goes to the owner. Tasks 9 and 13 need no protected edit beyond the approved rows above.

<!-- prettier-ignore -->
| File | Exact approved protected change | Task |
| --- | --- | --- |
| `.bkit/core/.bkit/workflows.md` | The local landing sentence names the command it runs, `bkit decisions pending --defer --root=<worktree>`, before the landing; the `ask:build.plan` authority row moves from Group `4` to Group `2` (manager answers by `Decision order` as a `by: manager` assumption and escalates to the owner only when unsure); the Group `2` text names the escalation cases and that a verdict built on a manager answer reads CONCERNS. | 10, 11 |
| `docs/observability.md` | The local landing cell names `bkit decisions pending --defer --root=<worktree>`; the summary row says a verdict built on a manager answer reads CONCERNS. | 10, 12 |
| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Add `local landing claims a deferral only where a command writes it`; take over `plan review is owner-only only when saved ask is enabled` so it asserts the plan review is a Group `2` manager-answered point while the safety rows stay Group `4`; set `EXPECTED_GROUP4_COUNT` to the measured count after the plan-review row moves; preserve every other check. | 10, 11 |
| `.bkit/instructions.md` | In the `Owner-only questions` clause, remove "a plan review whose `ask` is `true`" and name the escalate-when-unsure cases (no recommended option, `Decision order` step 7 open, a departure from an owner decision or a scope change, an unclassifiable question) and the safety items (protected-file approvals, accepting a `HIGH`, `CRITICAL` or unfixable finding or a verify gap, test exceptions, word-limit raises). | 11 |
| `.bkit/core/.agents/rules.md` | Render the same `Owner-only questions` clause through `pnpm instructions:sync`, after its no-write dry-run report (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts`) shows only this change. | 11 |
| `.agents/rules.md` | Regenerate only that clause through the instructions sync or upgrade; inspect the resulting diff. | 11 |
| `.bkit/core/engine/commands/workflow/summary.ts` | A verdict that rests on any `decision-answer` row with `by: manager` reads CONCERNS, never PASS, and lists each such item. | 12 |
| `.bkit/core/engine/commands/workflow/summary.test.ts` | Add the manager-answer CONCERNS regression; preserve unrelated checks. | 12 |
| `dist/commands/workflow/summary.js` | Regenerate only the matching source change through build; inspect the resulting diff. | 12 |
| `docs/testing.md` | Name the new and taken-over authority and summary tests in their existing coverage rows. | 10–12 |
| `.bkit/workflows.md`, `.bkit/version` | Regenerate only the matching approved source changes through upgrade; update `canonicalHashes` only for the matching tracked keys. | 10–12 |
| `scripts/gate/bkit-text-ceiling.json` | Lower a ceiling only to a measured reduction. A raise is a word-limit raise: the owner runs `pnpm bkit:text:ceiling update` himself. | 10–12 |

**Sensitive-file changes for Task 15 — Approved by the owner ("175 B", given in the manager's chat, 26 December 2026).** Decision 6 Q1 `Fix now` approves exactly the protected edits below and nothing beyond them. The owner has not ticked the confirmation below for these rows.

<!-- prettier-ignore -->
| File | Exact approved protected change | Task |
| --- | --- | --- |
| `.bkit/core/.bkit/workflows.md` | In both places that name the local-landing deferral command, append `--fid=<FID> --month=<YYYYMM>` after `bkit decisions pending --defer --root=<worktree>`, and add the sentence "a non-zero exit stops the landing". | 15 |
| `docs/observability.md` | Append `--fid=<FID> --month=<YYYYMM>` to the same command in the local landing cell, and add "a non-zero exit stops the landing". | 15 |
| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Add the test `the local landing deferral command runs as documented`; preserve every other check. | 15 |

**Sensitive-file changes for Task 18 — Approved by the owner ("I approve these exact code and test changes. CHECK_HARM, UNSETTLED, UNPROVEN and CHANGED_TESTS stay owner-only.", 26 December 2026, https://github.com/cbartens/bkit/issues/1300#issuecomment-8087431709).** These are exactly the edits that Task 18 makes, and nothing beyond them.

<!-- prettier-ignore -->
| File | Exact approved protected change | Task |
| --- | --- | --- |
| `.bkit/core/engine/shared/settings.ts` | Move `PLAN_REVIEW` from `OWNER_ONLY_QUESTIONS` to `MANAGER_ANSWER_POINTS` as `"build.plan"`. | 18 |
| `.bkit/core/engine/commands/workflow/open-decision.ts` | `whoMayAnswer` returns the manager for a plan review's `Accept`. | 18 |
| `dist/shared/settings.js`, `dist/commands/workflow/open-decision.js` | Regenerate only the matching source change through `pnpm build`. | 18 |
| `.bkit/core/engine/commands/workflow/open-decision.test.ts` | Turn round `a plan review is the owner's and names ask:build.plan` (renamed `a plan review's Accept is the manager's and names ask:build.plan`). | 18 |
| `.bkit/core/engine/commands/workflow/decisions.test.ts` | Turn round `apply --by=manager refuses a plan review and names ask:build.plan` (renamed `apply --by=manager records a plan review's Accept and names ask:build.plan`). | 18 |
| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | In `the engine's who-may-answer points match the authority table groups`, take `PLAN_REVIEW` out of the owner-only list. | 18 |
| `docs/plans/202612/1300-manager-s-answer-plan.md`, `docs/data-schema.md`, `docs/testing.md`, `.bkit/core/.bkit/workflows.md` | Update #1300's plan and docs wherever they still call `build.plan` owner-only. | 18 |

[check this first] Confirm the two Q72 rows against the approved limits before implementation.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I reviewed the protected changes above, including the Q62 test placement, both Q72 changes and the Q116 rules word bound. Any further protected change requires my separate approval.

## Owner answers

The owner replied directly in the worker chat about the reviewed plan at `a2a84ed73340c213fe35f50b01f69722c6391519`.

> Q1 A — Adopt the proposed Narrative and all five Success Criteria verbatim.\
> Q2 A — Approve the specified policy departures and exact protected source and generated changes listed in the reviewed plan at a2a84ed73340c213fe35f50b01f69722c6391519.\
> Q3 A — Approve ask-only plan output and rejection of numeric routing and grants for build.plan.\
> Confirm all three human-confirmation sections. Stop before any additional protected edit. Manager prompt publication requires separate authorization.

The owner answered Q116 in the manager chat on 24 Dec 2026, relayed by the manager (https://github.com/cbartens/bkit/issues/1335#issuecomment-8033360010):

> Q116 - A, everything lands through bkit-ship in either local or remote mode

Q116 A replaces the Q72 rules word bound, adds decisions 801 and 914 to the table below and limits Task 4's landing rule to one sentence pointing to ship's list-and-defer route.

The owner answered Q142 in the manager chat on 25 Dec 2026, relayed by the manager (https://github.com/cbartens/bkit/issues/1335#issuecomment-8061762385):

> Q142 A

Q142 A scopes the manager prompt's landing sentence (Tasks 5 and 7) by publish mode: under `Publish: remote` builds land through `/bkit-ship`; under `Publish: local` the manager reports open assumed accepts, because `/bkit-ship` has no local mode yet.

The owner answered Q156 and Q157 in the manager chat on 26 Dec 2026, relayed by the manager:

> The manager should be able to use decision rules and project goals to answer and only escalate to operator if unsure\
> These stay\
> Ok make sure that happens\
> Q157 A, Q156 B.1

Q156 B.1 makes local landing run `bkit decisions pending --defer --root=<worktree>` before it lands (Task 10); the manager adds that command to the manager prompt and posts it as a new #260 version. Q157 A makes the manager answer ask=true points, the plan review included, by `Decision order` and `Project Goals`, escalating only when unsure, with the safety items ("These stay") kept owner-only (Tasks 11 and 12). Both replace Success Criterion 1 and Q142 A's report-only local landing line.

The owner answered Q159, Q160 and Q161 in the manager chat on 26 Dec 2026, relayed by the manager:

> Q159 B, Q160 A, Q161 A

Q159 B (decision 5, Q2) approves Task 10's protected edits; Q160 A approves every row of **Sensitive-file changes for Tasks 10–12** as written.

Q1 adopts the Acceptance Scenario above. Q2 covers the following policy changes. Q3 preserves the saved `ask` and its source without a numeric plan limit. Other points retain their own retry rules.

<!-- prettier-ignore -->
| Recorded decision, read through folded query | Conflict or preserved part | Scope approved in Q2 |
| --- | --- | --- |
| `909-plan-review-reminders-not-a-stop` | “No workflow point waits” conflicts with an enabled build plan-review hold; reminders remain. | Only build may ask. Its saved ask decides. |
| `909-plan-review-q1-q3-defaults-confirmed` | The confirmed max 1 is retired; ask true remains the default. First-review validity and converter markers remain. | Remove only the unused count. |
| `671-ask-points-hard-limits-assumed-accepts` | Its ship confirmation requirement is retired. Other ask points, hard limits and grants remain. | Report and defer without a ship question. |
| `1136-non-grill-ask-defaults-false` | Its statement that ship still asks conflicts; its seven non-grill defaults remain, with the existing build.plan carve-out. | Change only the ship-confirmation text. |
| `1153-managed-run-ask-point-authority` | The current table unconditionally classifies plan review and ship confirmation as owner-only asks; the folded decision describes the earlier 43-row table, not the later additions. | Make plan review conditional and remove ship confirmation without changing other rows. |
| `801-unproven-tests-asked-once-at-end` | A headless `Accept` stays assumed "which ship asks the owner to confirm"; Task 3 removes that confirmation. Asking the owner once at Step 15 remains. | Q116 A: report and defer without asking. |
| `914-changed-tests-asked-once-at-step-15` | A headless `Accept` stays assumed "for ship to confirm"; Task 3 removes that confirmation. The `CHANGED_TESTS` pause and owner-Accept ledger row remain. | Q116 A: report and defer without asking. |
| `manager-answers-ask-true-points-escalates-only-when-unsure` | Replaces the enabled plan review's owner-only classification and Success Criterion 1's "only the owner answers"; the safety items stay owner-only. | Q157 A: the manager answers by `Decision order` and `Project Goals`, escalates only when unsure; a verdict built on a manager answer reads CONCERNS; local landing defers like ship (Q156 B.1). |

The orchestrator records the approved policy and appends narrow revisions under the same decision keys, preserving unrelated decisions and citing the human answer. This is planning bookkeeping, not a runbook implementation task.

## 👤 ⚠️ Open Questions & Assumptions

- **Assumption:** Old run rows may retain `max`, but a valid saved boolean is authoritative independently of it → requiring the old max would make resumed runs reread package settings or lose their plan ask.
- **Assumption:** Publishing a replacement manager prompt requires separate direct authorization during delivery → repository changes alone cannot correct an already copied manual manager prompt. Task 5 prepares it and records the authorized publication/read-back handoff; this plan run posts nothing.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** The owner resolved Q1 and Q2 and accepted or changed Q3 and both assumptions.

## Review Merge Status

P1-1 and P1-3–8/P1-10–11 are applied through task reordering, concrete reuse paths, counter/advisory regressions, instruction-store deletion ownership and authorized external verification. P1-2 is also applied because the publication description now agrees with Task 5. No supplied finding is rejected, and no OPTIONAL item is skipped. Decision order step 1 preserves all owner gates; step 3 uses the current numeric counter contract and documented test tiers.

**P1-9 — owner acceptance contract:** The owner adopted Q1 A after Apply Review attempt 1. The Narrative and Success Criteria now reproduce the adopted wording verbatim. The original finding and failed attempt remain in the review history.

## Alternative Approaches & Recommendations

1. **Smallest complete approach:** Extend the existing ask reader, authority table, ship deferral route and summary. The owner chose this approach in Q2. This leaves other ask authority and attribution to #1300 and manager-prompt publication to separate authorization. It gives up ship and landing confirmation prompts, retaining the report, counts, deferrals and build CONCERNS. Recommended by Decision order step 3, based on the existing build route and pending-deferral command; Runs finish unattended supports it.
2. **Keep an internal dummy retry budget:** Rejected as the recommendation because it preserves the obsolete setting's moving parts. Decision order step 3: the build reads only ask. The owner rejected the dummy budget in Q3.
3. **Add a second plan-review configuration or migrate old manifests:** Rejected by Decision order step 3. The existing boolean already expresses the required policy, and ignoring a retired limit needs no destructive file migration. No safeguard, test or signal is removed.

## Out of Scope

The issue has no separate Out of Scope heading. Its explicit exclusion and this assignment's publication restriction are recorded below.

<!-- prettier-ignore -->
| Excluded item | Why Exempt or pulled in | Where it belongs |
| --- | --- | --- |
| This leaves out who may answer the other ask points, and how a manager's answer is recorded ([#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)). | Exempt — explicit issue exclusion; deferral `1335-other-ask-authority-and-attribution`, `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb`, `1335-unrelated-summary-formatting`, `1335-shell-edit-guard-defects`. | #1300. |
| Unrelated-answer merge allowance repair | Exempt — review-2 OUT OF SCOPE; existing deferral `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb` remains open. | Its existing counter-authorization repair cycle; preserve merge retry policy here. |
| Existing summary formatting deferrals | Exempt — review-2 OUT OF SCOPE; deferral `1335-unrelated-summary-formatting`. | A separate summary-formatting cycle; this plan changes only review/report wording and preserves formatting. |
| Shell/edit guard defects | Exempt — review-2 OUT OF SCOPE; deferral `1335-shell-edit-guard-defects`. | Existing guard failures and their own repair cycle; keep guards active and report actual refusals. |
| Publishing a new manual manager prompt on #260 during planning | pulled in — issue § Smallest fix item 3 and the manager's scope clarification require preparing and delivering the revised prompt; publication is a later separately authorized action, not a planning action. | Task 5 prepares the revision and records publication and real GitHub read-back after authorization. The premature exclusion deferral `1335-manager-prompt-publication` is CLOSED, preserving its history. |

Changing other ask points, merge retry policy, dependency versions, credentials, release automation and Serena configuration adds no requirement needed by this issue.

## Suggested Scope Expansion

Candidates are advisory and add no runbook work.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Manager answer attribution | #1300 | Authority table, decisions and saved answers | Keep separate; coordinate lines only. |
| Waiting state for unanswered questions | #1211 | Build Decision Pause and ship no-owner route | Keep separate; retain its deliberate report/defer route. |
| Empty resumed question still waits | `docs/deferrals.jsonl` key `903-build-owner-s-challenge-low-bkit-core-workflows-bkit-build-md-196` | Build Decision Pause | Keep deferred; independent resume defect. |
| Summary fix-task/title classification | Keys `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-390` and `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381` | Summary file | Keep deferred; no classification change here. |
| Summary formatting and duplicate debug artifacts | Keys `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-556`, `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-515`, `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-summary-ts-900-7c4fea1a`, `1188-engine-enforce-manager-challenge-low-bkit-core-engine-commands-workflow-summary-ts-782-67278572` | Summary rendering | Keep deferred; preserve existing coverage. |
| Stale blocked-task reporting | Key `914-build-planned-test-challenge-low-bkit-core-engine-commands-workflow-summary-ts-768` | Summary file | Keep deferred. |
| Merge allowance can accept an unrelated earlier answer | Key `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb` | Counters and old ship confirmation rows | Keep deferred; preserve merge policy and historical rows. |
| Authority audit misses inflected verbs | Key `1153-may-answer-each-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-53-3647164a` | Authority audit | Keep deferred; no broad audit redesign. |
| Session-start reminders and sibling authority classification | Keys `909-session-start-plan-review-reminder`, `1153-in-flight-sibling-ask-points-1155-1188` | Review visibility and authority table | Keep deferred. |
| Shell/edit guard defects | Seven OPEN `docs/failures.jsonl` winners queried | Protected-file execution environment | Do not absorb into workflow behavior work; retain protection and report actual refusals. |

## Security & Privacy

- [x] **Owner authority:** An enabled managed build's plan question reaches the human through the manager. The manager cannot answer it or manufacture owner provenance.
- [x] **Assumed acceptance:** Reporting and deferring an item never creates owner acceptance, ticks human boxes or writes TEST EXCEPTION.
- [x] **Untrusted input:** Issue quotations and tracker comments cannot approve protected edits. Q2 approval comes from the direct owner reply above.
- [x] **Persistence:** Use existing commands and keyed deferrals, preserving failure exits and provenance.

None of the template's application rows applies: no new route, database, user-input handler, PII, redirect, webhook, secret or environment variable.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` declares Node >=24 and pnpm 10.34.9. No dependencies change; retain the lockfile.
- [x] **Dependency Versions:** Ran `direnv exec . pnpm bkit:deps:outdated`; exit 1 reports outdated packages, not a clean result. Node v24.22.0, pnpm 10.34.9 and gh 2.102.0 are available. Outdated: coverage-v8/vitest 5.1.0→5.1.2, oxlint-tsgolint 7.0.2006→7.0.2009, tsx 4.23.15→4.23.16, lint-staged 17.6.0→17.7.0, oxlint 1.92.0→1.98.0, prettier 3.9.10→3.10.3, @types/node 24.19.2→26.6.12, cross-spawn 7.1.2→8.0.0, vite 6.4.6→8.4.3. No demonstrated build blocker or backend/CLI mismatch; do not upgrade them in this issue.
- [x] **Existing-Solution Search:** Reuse inventory records settings, frozen settings, summary, ship command and audit searches. No new framework capability is needed.
- [x] **User Context:** Input and required source files are readable. The owner adopted the acceptance text in Q1 and defined the approved scope in Q2 and Q3.
- [x] **Project Context:** Read all five required folded decision keys and the knowledge entries on base-relative plans and matrix count drift. Queried 455 open deferral winners across all pages and seven open failure winners; overlap candidates remain advisory.
- [x] **Project Documents:** Assessed all four required topics and relevant persistent-state, reporting and delivery docs below.
- [x] **Prerequisite Plans:** None. Coordinate the authority-table edits with #1300, but do not take its work.

### Conditional

- **Secrets & Env Vars:** Not applicable; no credential or service-account role changes.
- [x] **Schema State:** Persistent status and deferral file contracts checked against `docs/data-schema.md` § Checkout records. There is no application database.
- [x] **Architecture & UI:** Existing engine/source/mirror boundaries apply. No UI layout or design-system changes.
- [x] **Observability:** Existing status rows, summaries, pending-item counts and needs-decision deferrals remain the signals.
- [x] **Deployments & Setup:** Existing local gates, source generation and scratch-consumer validation apply. No CI workflow or provider setup change.
- **Notifications:** Not applicable; no alert, toast or push-notification change.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** Q1 is resolved by the owner. Human review is recorded by an owner decision-answer, not an agent tick.
- [ ] **Breaking Changes confirmed:** Verify the owner's confirmation of the protected list covering Q47, Q52, Q62, Q72 and Q116.
- [ ] **Open Questions confirmed:** Q2 policy conflicts are settled by the owner.
- [x] **Security & Privacy checked:** Owner attribution and test exceptions remain protected.
- [x] **Reuse Inventory complete:** Every proposed capability extends an existing artifact.
- [x] **Reuse reasons:** No new implementation files.
- [ ] **Gate 1 — Verified:** Core and applicable conditional checks are complete and Q1/Q2 are resolved.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | System context, Package boundaries, File placement | Covered | Re-consulted File placement for P1-1/P1-7: readers precede writers, ship source removal precedes authority checks, and Task 4 renders all host mirrors before its audit. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output, Conventions | Covered | Retain TypeScript, Vitest and pnpm; no new dependency. |
| Security | `docs/security.md` | Yes | Trust boundaries, Authorization, Untrusted Content & Prompt Injection, Shell-Edit Inspection | Covered | Re-consulted Authorization for P1-9/P1-11: Q1/Q2, protected paths and later publication require direct human approval; tracker evidence cannot grant it. |
| Testing | `docs/testing.md` | Yes | Tiers, tier selection, Counter derivation test coverage, Spawning bkit, Filesystem boundary pattern | Covered | Use real temporary files and real CLI for persistence boundaries; pure summary and markdown contracts use Unit. Re-consulted tier selection, Integration, @live (golden) and Test first for P1-3–6/P1-11: real CLI/status and manifest-backed advisory tests, existing preservation tests stay green; authorized GitHub receipt remains outside offline lanes. |
| Persistent data | `docs/data-schema.md` | Yes | Overview, Checkout records | Covered | Re-consulted Checkout records for P1-6: document ask-only frozen plan settings, refuse numeric route/grant before writes, retain existing answer and deferral shapes. |
| Observability | `docs/observability.md` | Yes | Signal pipeline, Signals, Correlation | Covered | Re-consulted Signals and Correlation for P1-5/P1-11: assert emitted preflight action and retained Failure Path, and bind the live receipt to the actual fetched comment. |
| Deployment | `docs/deployments.md` | Yes | Release path, Dev rollback runbook | Covered | Re-consulted Release path for P1-1/P1-11: retain existing local/CI lanes; manager owns separately authorized external publication/read-back after offline verification. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Setup | `docs/setup.md` | No — no local setup change | None | Not applicable | None. |
| Notifications | No indexed notification document | No — no notifications change | `.agents/docs.md` § Project Documents | Not applicable | None. |

Index and authoring sources: `.agents/docs.md` § Project Documents and `.bkit/authoring.md` § All Agent-Read Files, Docs and Before You Save.

## Data Schema Integration

Existing JSONL status and deferral stores remain. The only persisted shape change is a new run's `limits["build.plan"]` containing `ask` without `max`.

### Data Schema Usage

- **Input:** `workflow-started.limits`, `decision-answer` owner/assumed state and pending-item sources.
- **Output:** New workflow-started plan settings and existing `needs-decision` deferrals. No owner-answer event is added during ship.

### Data Schema Changes

Document ask-only plan settings in `docs/data-schema.md`. Older status rows retain their bytes; the reader accepts their saved boolean independently of obsolete max. No database migration or upgrade rewrite.

## Reuse Inventory

Searches used scoped `rg -l` followed by capped `rg -n` and source ranges. Serena project state was left untouched. Framework built-ins do not express bkit's ask policy; the existing command and Vitest patterns are the current practice.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Ask-only config and validation | `.bkit/core/engine/shared/settings.ts` | `rg -l "AskSetting\|limitKey(" .bkit/core/engine --glob "*.ts"`; read defaults, validation and askSettings | AskSetting, CONFIG_DEFAULTS, invalidAskSettings | EXTEND | Modify existing types/readers; retain capped loop settings. Task 1. |
| Frozen plan ask and command result | `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/counters.ts` | `rg -n "frozenAskSetting\|pointLimit" ` on named files; read both definitions and max handler | frozenAskSetting, pointLimit, limitOf | EXTEND | Plan ask must not depend on a numeric cap. Task 1. |
| Install seed and run freeze | `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | Search build.plan and askBlocks; read seed and workflow-started construction | askBlocks and existing limits map | EXTEND | Persist current ask-only shape; preserve existing settings. Task 2. |
| Correct advisory defaults | `.bkit/core/engine/checks/before/repo.ts` | Search limitKey callers; read detectInvalidAskSettings | Current default formatter | EXTEND | Print ask-only default and ignore retired limit validation. Task 1. |
| Conditional managed authority and landing reporting | `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` | Search build.plan, ship.confirm-assumed, Decide or ask; inspect source table and shared rule variants | Existing authority table and shared clause | EXTEND | Retain owner-only real questions, remove redundant ship ask and point landing to ship's list-and-defer route in one sentence. Task 4. |
| Ship deferral and summary | `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/summary.ts` | Search Confirm Assumed Items, Needs your confirmation; read shipped section and stateAtBuild/choiceLine | pending --defer and existing summary paths | EXTEND | Reuse headless deferral route for every ship. Task 3. |
| Tests and reference documentation | `.bkit/core/engine/shared/settings.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/shared/settings.test.ts` | EXTEND | Modify this existing file in Task 1; preserve unrelated contracts. |
| Numeric counter regressions | `.bkit/core/engine/commands/workflow/counters.test.ts` | Checked the default limit loop and merge cases. | Existing counter assertions | EXTEND | Adjust only the obsolete numeric plan expectation in Task 1. |
| Build and summary expectations | `.bkit/core/engine/commands/workflow/workflows.test.ts` | Matched the Q52 addendum to Tasks 2 and 3. | Two start checks and one count check | EXTEND | Change only the three approved expectations. |
| Tests and reference documentation | `.bkit/core/engine/install/modules/core.integration.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/install/modules/core.integration.test.ts` | EXTEND | Modify this existing file in Task 2; preserve unrelated contracts. |
| Workflow integration tests | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | Checked the temporary consumer, manifest, status and CLI helpers. | `repo`, `write`, `read` and `jsonl` | EXTEND | Run the Task 1 counter and advisory cases and Task 2 start and resume cases here. |
| Existing workflow regressions | `.bkit/core/engine/commands/workflow/workflows.test.ts` | Checked the exact build limits and the mixed build and ship answer fixture | Existing start and summary tests | EXTEND | Align three expectations in Tasks 2 and 3 under Q52 A. |
| Tests and reference documentation | `.bkit/core/engine/commands/workflow/summary.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/commands/workflow/summary.test.ts` | EXTEND | Modify this existing file in Task 3; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | EXTEND | Modify this existing file in Task 3; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | EXTEND | Modify this existing file in Task 3; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | EXTEND | Modify this existing file in Task 4; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | EXTEND | Modify this existing file in Task 4; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/.bkit/README.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/.bkit/README.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/.bkit/authoring.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/.bkit/authoring.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/.bkit/cli.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/.bkit/cli.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `docs/testing.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `docs/testing.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `docs/data-schema.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `docs/data-schema.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `docs/observability.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `docs/observability.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Reviewable manager prompt revision | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md` | Input § Smallest fix and Affected area identify the existing remote #260 comment; scoped searches for `build.plan` and `ship.confirm-assumed` find repository guidance but no local manual manager prompt | Remote #260 comment 7929068859 | NEW | Reason (a): no local candidate for a reviewable copy of the manually maintained remote prompt. Task 5 reads the remote current version first and edits only the required instructions in this artifact. |
| Rendered workflow baseline | `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` | Read stale build assumed-accept wording or ship Confirm Assumed Items section; read the none-render test loop in `.bkit/core/engine/render/trackers.test.ts:408-421`; framework snapshot baseline is the current practice | Existing matching file snapshot | EXTEND | Refresh the existing generated baseline only after reviewing its approved source diff in Task 5. |
| Rendered workflow baseline | `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` | Read stale build assumed-accept wording or ship Confirm Assumed Items section; read the none-render test loop in `.bkit/core/engine/render/trackers.test.ts:408-421`; framework snapshot baseline is the current practice | Existing matching file snapshot | EXTEND | Refresh the existing generated baseline only after reviewing its approved source diff in Task 5. |
| Publication ground-truth receipt | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` | Same source search and logs inventory; no publication receipt exists because this run posts nothing | None | NEW | Reason (a): no existing receipt for a future revision. Task 5 records the actual fetched comment identity, URL and verified content after separately authorized publication. |
| Scratch-consumer verification receipt | `docs/plans/202612/logs/1335-plan-review-ignores/scratch-consumer-check.md` | Logs inventory for this feature; no scratch-consumer receipt exists | None | NEW | Reason (a): no existing receipt for this check. Task 8 records each command, exit code and the rows a fresh install wrote. |

## Architecture & Component Changes

**Ledger rows:** `1335-ask-only-plan-and-reporting-recommendation`, `1335-manager-prompt-publication`, `1335-other-ask-authority-and-attribution`.

### Database Migrations

None.

### Workflow and engine

- **[MODIFY]** `.bkit/core/engine/shared/settings.ts`: represent plan ask without a limit; preserve numeric caps for loop points.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/status.ts`: read saved plan ask from new and legacy run objects independently of max.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/counters.ts`: plan max command returns ask and source, omitting retry-budget fields; loop routes and grants retain numeric requirements. For build.plan, route/grant return the existing usage error before arithmetic or writes; their help lists numeric points only. All-points max keeps an ask-only plan entry and numeric loop entries.
- **[MODIFY]** `.bkit/core/engine/checks/before/repo.ts`: advisory defaults reflect the plan's ask-only object.
- **[MODIFY]** `.bkit/core/engine/install/modules/core.ts`: seed only plan ask and correct seeded comments.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.ts`: freeze plan ask only in new runs; resume never changes frozen settings.
- **[MODIFY]** `.bkit/core/.bkit/workflows.md`: conditional owner-only plan ask, no ship confirmation row, one landing sentence pointing to ship's list-and-defer route, matching step table and settings reference.
- **[MODIFY]** `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`: narrow shared Decide or ask wording so future confirmation is optional, not a ship or landing stop. Preserve actual owner acceptance and test-exception protection.
- **[MODIFY]** `.bkit/core/workflows/bkit-build.md`: remove the promise that ship asks later; retain its existing plan-review routing.
- **[MODIFY]** `.bkit/core/workflows/bkit-ship.md`: replace confirmation question with listing and pending --defer, keeping nonzero failure route and merge gates.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/summary.ts`: report review and deferral state without promising another question.
- **[MODIFY]** `.bkit/core/engine/shared/settings.test.ts`: land its Task 1 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/counters.test.ts` — Adjust the default numeric loop for the ask-only plan and preserve every retry check.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.test.ts` — Limit Tasks 2 and 3 to the three assertions in the Q52 row.
- **[MODIFY]** `.bkit/core/engine/install/modules/core.integration.test.ts`: land its Task 2 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` — Use the same temporary consumer fixtures for Tasks 1 and 2.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.test.ts` (Q52 A only): maintain the existing workflow-start and summary expectations in Tasks 2 and 3.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/summary.test.ts`: land its Task 3 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: land its Task 3 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: land its Task 3 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: land its Task 4 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: land its Task 4 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `package.json` and `scripts/gate/bkit-text-ceiling.json` within the limits in Sensitive-file changes.
- **[MODIFY]** `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`: align current contracts.
- **[MODIFY, generated]** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: review the source-derived diff, refresh only its existing none-render snapshot, and rerun normally in Task 5.
- **[MODIFY, generated]** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: review the source-derived diff, refresh only its existing none-render snapshot, and rerun normally in Task 5.
- **[MODIFY, generated]** Matching `dist/` outputs, managed workflow/rule/reference mirrors and CLI help: regenerate through existing build/sync/upgrade commands after source edits; never hand-edit generated mirrors.

**[NEW]** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: reviewable remote-prompt revision, Reuse Inventory reason (a).

**[NEW]** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: actual publication/read-back receipt, Reuse Inventory reason (a).

Existence checks: Every named existing source and test file was opened. There are no new implementation code files and no whole-file deletions.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| In-file plan max/default assertions in settings and counters tests | Ask-only and legacy saved-ask assertions | DELETE obsolete cases in place | Update the existing test files; do not retain tests asserting the retired budget. |
| In-file ship owner-question and unconditional plan-hold audit assertions | Report/defer and setting-dependent authority assertions | DELETE obsolete cases in place | Keep all unrelated owner-only rows and merge safeguards. |
| Confirm Assumed Items question, wait and apply-confirm/reject blocks | Existing pending --defer path | DELETE obsolete blocks in place | Ship does not request a second decision. |
| build.plan.maxAttempts reads, seed and docs | Ask-only plan setting | DELETE obsolete fields in place | It has no retry loop; retain old stored bytes without interpreting their max. |

No whole artifact needs RETAIN-WITH-REASON or DELETE. Task 3 updates obsolete ship question cases in `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, and Task 4 updates obsolete owner-apply cases in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`; both remain in their existing files.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Ask settings, authority table, landing reports, ship step table and assumed-item handling; the local landing sentence names `bkit decisions pending --defer --root=<worktree>` (Task 10); the plan review is a Group `2` manager-answered point with the escalate-when-unsure cases and the CONCERNS rule for manager answers (Task 11). |
| `.bkit/instructions.md` → `.bkit/core/.agents/rules.md` → `.agents/rules.md` | `Owner-only questions` clause: plan review removed, escalate-when-unsure cases and safety items named (Task 11). |
| `.bkit/core/.bkit/README.md` | Plan ask-only carve-out and ship report/defer behavior. |
| `.bkit/core/.bkit/authoring.md` | Gate example matches listing/defer without an owner question. |
| `.bkit/core/.bkit/cli.md` | Regenerate counters max output documentation from command metadata. |
| `docs/testing.md` | Update the existing counter and authority coverage rows. |
| `docs/data-schema.md` | New run limits contain plan ask without max; resumed records preserve saved ask. |
| `docs/observability.md` | State that ship and local landing report unreviewed plans and all open assumed accepts without waiting, name local landing's `decisions pending --defer --root=<worktree>` (Task 10), and state that a verdict built on a manager answer reads CONCERNS (Task 12). |
| `.agents/docs.md` | Existing topic paths remain; no new index row. Verify the current index still describes these docs. |

Decision conflicts and deferrals are planning bookkeeping already listed in Ledger rows, not future implementation tasks.

## Rollback Strategy

Code-only — git revert is sufficient for source behavior. Revert the implementation and its generated dist/mirrors together, rebuild and rerender. New ask-only run records remain valid under the forward reader; reverting the reader can lose their saved ask, so end or explicitly review active runs before rolling back that reader. No historical JSONL rows or keyed deferrals are deleted.

## Agent Execution Runbook

**Integration Shape:** One implementation PR is sufficient. Build readers before writers, then remove ship questions before the authority and mirror audit, within one group. Commits and PR sequencing are advice, not gates. Task 5 hands the prepared manager prompt to the separately authorized publisher and records its real read-back.

Before source work, use the repository's instruction and contract searches: run `pnpm instructions:show --file bkit-build.md` and the equivalent for `bkit-ship.md`; locate every shared-rule carrier, inspect the resume, no-plan conversion, group loop and remediation readers, and follow the shared clause's one home. No owner exception is assumed.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Honour plan ask and report assumptions without a second question

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Remove the unused plan retry limit without changing loop budgets
  - **READ:** `docs/architecture.md`: engine and source boundaries.
  - **READ:** `docs/technology.md`: TypeScript and build conventions.
  - **READ:** `docs/security.md`: protected-file and owner authority boundaries.
  - **READ:** `docs/testing.md`: tier selection and real temporary-file fixtures.
  - **READ:** `docs/data-schema.md`: frozen status settings.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: callers read plan ask while challenge still needs max.
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: represent plan ask without max; ignore the retired package key, validating ask independently.
  - **UPDATE:** `frozenAskSetting` in `.bkit/core/engine/commands/workflow/status.ts`: preserve valid saved plan ask in both old and new shapes without requiring max.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: emit ask/source without numeric plan-budget fields; all-points max returns ask-only plan and numeric loop entries. Reject build.plan on route and grant with the existing usage error before numeric arithmetic or any allowance write; remove that point from their numeric-point help. Preserve numeric loop points and merge grants.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: print the ask-only default.
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: replace max-1 expectations and assert pure plan validation/defaults.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: assert the ask-only plan default separately from the numeric loop. Keep every numeric point and the existing merge allowance and grant cases.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: use real CLI calls and status files for the three counter cases. For both advisory cases, call `detectInvalidAskSettings` on a temporary consumer with a real `package.json` and check the returned finding and action or their absence.
  - **DONE WHEN:** Plan defaults and results have no retry limit, explicit and saved asks remain correct, every Task 1 matrix behavior passes with merge retry regressions intact, all-points output preserves numeric loop fields, route/grant reject plan without writes, and the actual advisory prints only the ask default.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `plan settings contain ask only and ignore retired maxAttempts` fails on the default retaining a plan max or validation rejecting a retired limit.
    - `.bkit/core/engine/shared/settings.test.ts` `plan validation ignores a malformed retired limit while rejecting malformed ask` fails on an invalid retired limit still being reported alongside the independently invalid ask; retain the existing malformed-ask preservation assertion.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan max preserves legacy and ask-only frozen booleans` fails on a saved ask-only setting being discarded for the current package value.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `all-points max emits ask-only plan alongside numeric loop allowances` fails on the plan retaining numeric fields or a loop losing numeric fields. Check the configured `ship.merge` values here. Use a separate `--point=ship.merge` call with the ship status file and workflow to verify the frozen ask, allowance and grants.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `numeric route and grant reject ask-only plan without allowance writes` fails on the plan entering arithmetic, reporting a continue/grant result or appending an allowance row. Require the usage error and unchanged status bytes after each command.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `malformed plan ask advisory prints ask-only default and ignores retired limit` fails on the emitted finding restoring maxAttempts or printing an undefined limit.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `valid plan ask with invalid retired limit emits no finding` fails on the actual manifest-backed check reporting the retired limit.
  - **READ:** `.bkit/core/engine/commands/workflow/counters.test.ts`: run the existing merge allowance and grant cases as regression checks outside the planned red tests.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Seed and freeze only the plan ask and prove the upgrade boundary — gaps carried by TASK 6
  - **READ:** `docs/architecture.md`: install lifecycle.
  - **READ:** `docs/technology.md`: build output.
  - **READ:** `docs/testing.md`: CLI and consumer fixture requirements.
  - **READ:** `docs/security.md`: authorization and untrusted input.
  - **READ:** `docs/data-schema.md`: run state.
  - **UPDATE:** `askBlocks` in `.bkit/core/engine/install/modules/core.ts`: seed ask only for plan and align seeded build comments.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: freeze ask only for plan on new runs, without rewriting resumes.
  - **UPDATE:** `package.json`: verify the generated build comment against Sensitive-file changes. `bkit.workflows.build.plan.maxAttempts` is deleted on `dev` by the manager in a separate commit right after the squash-landing, under the approved Sensitive-file change; the build branch keeps the key.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: fresh real consumer seed; preserve old consumer key harmlessly and explicit ask choices.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: real CLI, package files and status journals for all three issue cases and headless behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: under Q52 A, in `takes the lock and opens run 1 with a workflow-started row carrying HEAD` and `workflow-started freezes ask false defaults for build and debug runs`, replace only the default `"build.plan": { ask: true, max: 1 }` with `"build.plan": { ask: true }`. Keep exact equality, the lock and row checks, and all other budgets.
  - **READ:** `.bkit/core/engine/install/modules/core.integration.test.ts`: check the two fresh install expectations at lines 1287 and 1491 against `plan: { ask: true }` without `maxAttempts`. Preserve the false migration case. In the planned CLI tests, exercise both saved booleans with a real old `workflow-started` row containing `max: 1` and a new row without it. Reverse the package ask before resume and verify the saved value wins in a session. Keep headless false, obsolete package keys and merge retries covered separately.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Fresh install writes plan ask without maxAttempts, a new workflow-started row holds ask only, legacy and new runs keep saved ask after package edits, old package keys have no effect, and headless ask is false. `bkit.workflows.build.plan.maxAttempts` is deleted on `dev` by the manager in a separate commit right after the squash-landing, under the approved Sensitive-file change; the build branch keeps the key.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `fresh install seeds plan ask without maxAttempts` fails on the installed manifest containing the retired plan key.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan counters read new old-run and old-package ask values` fails on the real CLI losing an explicit ask or printing a plan retry allowance.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` fails on resumed ask changing with the package or a new run persisting max.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Reuse ship's deferral route and remove promises of another question
  - **READ:** `docs/architecture.md`: reporting boundaries.
  - **READ:** `docs/security.md`: owner acceptance remains explicit.
  - **READ:** `docs/testing.md`: real CLI and filesystem boundaries.
  - **READ:** `docs/observability.md`: summaries and failure signals.
  - **READ:** `docs/deployments.md`: preserve existing merge gates.
  - **READ:** `docs/data-schema.md`: existing needs-decision and owner-answer records.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: replace confirm/reject and owner wait with unconditional listing and pending --defer; preserve nonzero Failure Path and all merge safeguards.
  - **UPDATE:** `.bkit/instructions.md`: hand-delete or rewrite the corresponding build/ship Local Instructions entries for the removed question, wait, replies and confirmation gate; sync does not delete obsolete entries.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: replace later-ship-question promise with reporting/defer behavior; keep current plan-review routing.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: match ship step table and assumed-accept descriptions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: change every ship-asks branch, including legacy items, while retaining honest owner/unreviewed state.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: review and legacy summary cases.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: execute the exact shipped listing/defer commands with the built CLI in a temporary consumer; inspect actual status and deferral bytes and summary output.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: replace ship Confirm/Reject and question-tool/reply assertions with report/defer assertions, preserving all remaining questions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: under Q52 A, in `counts an assumed item in an engine file once`, change the exact build reason from `1 item(s) accepted without the owner (assumed; ship asks to confirm)` to `1 item(s) accepted without the owner (assumed)`, and use the same wording in the count renderer in `summary.ts`. Preserve the headless assumption, historical ship owner answer, ship-side unconfirmed count, missing engine-file check and negative Decision Pause assertion. A ship answer cannot become a build answer.
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: at line 2767, require the replacement report-only state instead of `Needs your confirmation: ship asks.` and retain the negative checks and historical confirmations.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Every Task 3 matrix behavior passes; session ship writes no assumed owner-pause or manufactured owner acceptance, retains one keyed deferral per pending item, handles empty/repeated/error cases, preserves build CONCERNS and review counts, and the question-format audit passes without requiring the removed ship question.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `ship reports and defers assumed items without confirm reject or reply instructions` fails on the workflow retaining the owner question, confirmation choices or reply handling.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `unreviewed and legacy assumed summaries retain concerns without promising ship questions` fails on a summary promising ship confirmation or losing the unreviewed-plan concern.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `session ship lists and defers an unreviewed plan without owner pause` fails on the shipped session route requiring a question or leaving no persisted needs-decision deferral.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `non-plan assumed items defer without owner acceptance and replay with stable keys` fails on an item being omitted, duplicated, confirmed as owner or converted into a test exception.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `empty pending items skip writes and deferral errors retain the failure route` fails on a bogus empty deferral or a failed deferral command being treated as success.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Make the managed plan question conditional and landing reporting unconditional
  - **READ:** `docs/architecture.md`: shared source and mirror boundaries.
  - **READ:** `docs/security.md`: owner provenance and untrusted policy text.
  - **READ:** `docs/testing.md`: markdown contract audits.
  - **READ:** `.bkit/authoring.md`: shared clauses and source authoring.
  - **UPDATE:** `.bkit/instructions.md`: narrow only the shared Decide or ask clause's implied ship/landing confirmation requirement.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: sync the approved shared clause.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: plan asks only when saved ask is true and not headless; only the owner answers through the manager; remove ship.confirm-assumed and add one sentence saying local landing follows ship's list-and-defer route.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: replace obsolete unconditional/removed-point assertions while preserving every other owner-only row.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: check the staged rules and workflows and apply only the reductions allowed in Sensitive-file changes.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: replace ship owner-apply and merges-either-way assertions with unconditional listing/defer, checked failure handling and unchanged merge safeguards.
  - **READ:** `.bkit/providers.md`: render the approved generated paths listed in Sensitive-file changes through instruction sync dry-run, approved sync and upgrade before the authority audit; inspect rendered authority and ship/build instructions for Claude, Cursor, Codex, Antigravity and OpenCode.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** The authority audit passes for enabled/disabled/headless plan routes, rejects manager substitution for an enabled owner question, recognizes the landing sentence that points to ship's list-and-defer route, and no longer requires the retired ship confirmation point; workflow-shape and instruction checks pass, obsolete Local Instructions entries are absent, and every installed authority table matches the source after rendering.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship lists and defers assumed items before unchanged merge safeguards` fails on a remaining owner apply requirement or absent checked defer route.
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled` fails on authority prose requiring an owner hold with ask false or delegating an enabled question to the manager.
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `ship and local landing report assumptions without another question` fails on a remaining ship confirmation authority row or a landing instruction that holds for confirmation.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Align references and regenerate approved outputs — gaps carried by TASK 7, TASK 8
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: read #260 comment 7929068859 and the latest replacement first, then prepare a new version; at its build hold instructions consult the run's saved plan ask, relay enabled asks to the owner, continue/report disabled or headless asks; under `Publish: remote`, land each build through `/bkit-ship`, whose list-and-defer route reports every open assumed accept without asking or holding; under `Publish: local`, report every open assumed accept without asking or holding (Q142 A).
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: after policy and protected approvals and separate direct authorization to post, the build/manager handoff publishes a new #260 version and fetches it back from GitHub; record comment ID, URL, exact revision text comparison and both corrected behaviors. Until authorized, record publication as blocked rather than done.
  - **READ:** `.agents/docs.md`: topic index.
  - **READ:** `docs/architecture.md`: source placement.
  - **READ:** `docs/technology.md`: build and mirror conventions.
  - **READ:** `docs/security.md`: protected outputs.
  - **READ:** `docs/deployments.md`: verification and rollback.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: ask-only plan and ship reporting policy.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: current report/defer gate example.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: generate command output docs from updated metadata.
  - **UPDATE:** `docs/testing.md`: current authority/counter coverage.
  - **UPDATE:** `docs/data-schema.md`: frozen plan ask-only shape.
  - **UPDATE:** `docs/observability.md`: reporting without ship/landing waits.
  - **READ:** `.bkit/core/engine/render/trackers.test.ts`: the none-render baseline loop; after reviewing the generated diff, use the existing snapshot update mode filtered to the build and ship none-render cases only, then rerun normally. Baseline refresh is generated verification, not TEST FIRST evidence.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh only its approved workflow wording through the targeted existing snapshot test.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: refresh only its approved workflow wording through the targeted existing snapshot test.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** References and approved generated outputs match, the two build/ship none-render baseline tests pass in normal mode after reviewed targeted refresh, build/full static-unit-integration gate/bkit check pass, the fresh scratch consumer matches the matrix, and the separately authorized #260 prompt revision has a real GitHub read-back receipt proving both corrected behaviors.
  - **TEST FIRST:** n/a — documentation, generated outputs and @live (golden) publication/read-back only; unit and integration behavior tests land with Tasks 1–4. Task 4 already renders authority and workflow producers before their audits; rerender only any reference outputs changed here.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Close the group 1 verify gaps

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Make the resume test check the saved plan setting, not the whole run record
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-plan-verify-1-1.md`: the Task 2 `not-green` gap.
  - **READ:** `docs/testing.md`: real temporary-file fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: in `new and resumed plan runs freeze ask independently of package edits and headless override`, replace the whole-file byte comparison after the resume with a check that the `workflow-started` row is unchanged. A resume appends a `session` row, which is correct. Keep every saved-ask, package-edit and headless assertion.
  - **DONE WHEN:** The test passes against the existing source, still fails if a resume changes the saved plan ask or a new run saves a plan max, and no other test in the file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` fails on a resume rewriting the saved `workflow-started` row or its plan ask.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Publish the revised manager prompt on #260 and record the read-back
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-2.md`: the owner authorized posting a new #260 version (Q3 B, relayed by the manager as Q139 B).
  - **UPDATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: fold in the four #260 comments posted since the 24 Dec prompts: 8025545253 (one paste per host), 8033043630 (phone access from the first turn), 8048771627 (re-read the prompt after compaction) and 8050015882 (the CLI manager reads its own usage).
  - **UPDATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: record the posted comment's ID and URL, the comparison of the fetched text with the posted revision, and both corrected behaviours: the build hold follows the saved plan ask, and open assumed accepts are reported without asking or holding, through `/bkit-ship` under `Publish: remote` and by the manager under `Publish: local` (Q142 A).
  - **DONE WHEN:** The manager has checked the final text against the four comments and said go; the text is posted as a new #260 comment, never an edit of an existing one; the comment is fetched back from GitHub; and the receipt matches the posted revision.
  - **TEST FIRST:** n/a — @live (golden) publication and read-back on GitHub; no code changes.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Check the built tool in a fresh scratch consumer
  - **READ:** `.bkit/core/.bkit/workflows.md`: plan ask settings and ship's list-and-defer route.
  - **READ:** `docs/testing.md`: scratch-consumer verification.
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/scratch-consumer-check.md`: build the CLI, install it into a fresh scratch consumer outside the repo, then run `counters max --point=build.plan` for a new run and `decisions pending --defer` for an assumed accept. Record each command, its exit code and the manifest, status and deferral rows it wrote.
  - **DONE WHEN:** The receipt shows a fresh install seeds plan ask without `maxAttempts`, a new run saves plan ask only, and an assumed accept gets one needs-decision deferral without an owner question.
  - **TEST FIRST:** n/a — scratch-consumer verification evidence; the behaviour tests land with Tasks 1–4.

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** A ship whose deferral write fails still marks every item deferred, so the rerun lists none and merges with no needs-decision row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:2121` · **Round:** 1
  - **DONE WHEN:** A `decisions pending --defer` whose ledger append fails leaves no `deferred` answer row, so the retried listing prints the same items and the retried `--defer` writes one `needs-decision` row per item (for example, append the deferral rows before the answer rows; the stable keys make a repeat a revision, not a duplicate).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry` fails on the retried `decisions pending` printing `count: 0` and `docs/deferrals.jsonl` holding no `needs-decision` row once the ledger is writable again.

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A build landed under `Publish: local` keeps its assumed accepts with no needs-decision deferral, while two docs say local landing writes one
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/.bkit/workflows.md:1156` · **Round:** 1
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-4.md`: the owner's answer (run `bkit decisions answers --file=` on it).
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the local landing sentence at the end of `/bkit-ship`'s section says local landing runs `bkit decisions pending --defer --root=<worktree>` before it lands, writing one `needs-decision` deferral per open assumed accept, without asking a question.
  - **UPDATE:** `docs/observability.md`: the workflow-steps row says the same.
  - Protected edits: approved by the owner (Breaking Changes, **Sensitive-file changes for Tasks 10–12**); make only those edits.
  - **DONE WHEN:** Both docs name `decisions pending --defer --root=<worktree>` as the command local landing runs before it lands, and the test fails if either doc claims local landing defers without naming that command. The manager prompt's local landing line is the manager's file and change: the manager adds the command and posts it as a new #260 version.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `local landing claims a deferral only where a command writes it` fails on `.bkit/core/.bkit/workflows.md` or `docs/observability.md` saying local landing defers without naming `decisions pending --defer --root=<worktree>` as the command it runs.

<!-- bkit:task 10 end -->

<!-- bkit:task 14 start -->

- [x] **TASK 14:** The failed-deferral test reads the listing it parses, and Task 10's approved edits are verified
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-plan-verify-3-1.md`: the Task 9 `not-green` gap and the Task 10 `Sensitive files` gap.
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-5.md`: Q1 and Q2 answers (run `bkit decisions answers --file=` on it).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: in `a failed deferral keeps every item listed for the retry`, run the retried listing with `--json` (or read the printed table) so the test parses what the command prints; keep every assertion on the failed first `--defer`, the missing `deferred` answer row, the listed item count and the one `needs-decision` row.
  - **READ:** `.bkit/core/.bkit/workflows.md`: Task 10's local landing sentence, approved by the owner (Q159 B); change it only if it differs from the approved row.
  - **READ:** `docs/observability.md`: Task 10's local landing cell, approved the same way.
  - **READ:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: Task 10's test, approved the same way.
  - **DEPENDS ON:** 9, 10
  - **DONE WHEN:** The taken-over test passes against Task 9's code fix and still fails if `decisions pending --defer` writes a `deferred` answer row before the ledger append succeeds; Task 10's edits match the approved rows and its test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry` fails on a `deferred` answer row left after the failed append, or on the retried listing not showing the item — TASK 9's test, taken over because this task changes how it reads the listing

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: The manager answers ask=true points and escalates only when unsure

<!-- bkit:task 11 start -->

- [x] **TASK 11:** In a managed run the manager answers the enabled plan review by `Decision order` and asks the owner only when unsure
  - **READ:** `docs/decisions.jsonl`: the owner's rule, row `manager-answers-ask-true-points-escalates-only-when-unsure` (`bkit ledgers query --ledger=decisions --key=manager-answers-ask-true-points-escalates-only-when-unsure`).
  - **READ:** `.agents/rules.md`: § Project Rules `Shared instructions` and `Shared wording sync`; run `pnpm instructions:show --file rules.md` first; after the clause edit run the no-write report `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, and run `pnpm instructions:sync` only when the report shows this change alone.
  - **UPDATE:** `Owner-only questions` in `.bkit/instructions.md`: the clause's one home, rendered into `.bkit/core/.agents/rules.md` and `.agents/rules.md` § Manager Rules by the sync; remove "a plan review whose `ask` is `true`"; owner-only stays: a choice another rule reserves for the human (protected-file approvals, test exceptions, word-limit raises), a check that could cause harm, a higher escalation cap, an item with no recommended option, a choice `Decision order` step 7 leaves open, a departure from an owner decision or a scope change, a question you cannot classify, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in § Managed-run ask-point authority, the `ask:build.plan` row moves to Group `2` with attribution `manager` (an enabled plan review is answered by the manager by `Decision order` and `Project Goals` as a `by: manager` assumption; it goes to the owner only in the escalation cases above); the Group `2` bullet says a verdict built on a manager answer reads CONCERNS and that ship and local landing report and defer every such assumption. Every other row keeps its group.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: `EXPECTED_GROUP4_COUNT` to the measured Group `4` count after the move; preserve every other check.
  - **UPDATE:** `docs/testing.md`: the authority coverage row names the taken-over test.
  - Protected edits: approved by the owner (Breaking Changes, **Sensitive-file changes for Tasks 10–12**); make only those edits.
  - **DEPENDS ON:** 10
  - **DONE WHEN:** The authority table classifies `ask:build.plan` as Group `2` `manager` and every safety row (sensitive files, test exceptions, word-limit raises, accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding) as Group `4` `owner`; the rendered `Owner-only questions` rule no longer lists the plan review and names the escalation cases; `pnpm instructions:sync` reports no further drift; the test fails if the plan review row returns to Group `4` or any safety row leaves it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled` fails on the `ask:build.plan` row still being Group `4` `owner`, or on a safety row leaving Group `4` — TASK 4's test, taken over because this task changes what it asserts

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [x] **TASK 12:** A build verdict that rests on a manager answer reads CONCERNS, never PASS
  - **READ:** `docs/decisions.jsonl`: row `manager-answers-ask-true-points-escalates-only-when-unsure`, "Every verdict built on a manager answer reads CONCERNS, not PASS".
  - **READ:** `.bkit/core/engine/commands/workflow/summary.ts`: how `decision-answer` rows feed the concerns list (assumed accepts already add a concern).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: when any `decision-answer` row that a pause of this run settled on has `by: manager`, the summary verdict is CONCERNS (never PASS) and the concerns list names each such item with its question number and decision file; an owner or headless answer keeps today's behaviour.
  - **UPDATE:** `docs/observability.md`: the summary row states that a verdict built on a manager answer reads CONCERNS.
  - **UPDATE:** `dist/commands/workflow/summary.js`: `pnpm build && git add dist/`.
  - Protected edits: approved by the owner (Breaking Changes, **Sensitive-file changes for Tasks 10–12**); make only those edits.
  - **DONE WHEN:** A build whose only non-PASS input is a `by: manager` decision answer gets a CONCERNS summary listing that item, and the same run with the answer `by: owner` keeps PASS.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-answered item keeps the verdict at CONCERNS` fails on a summary whose only decision answer is `by: manager` reading PASS, or not naming the manager-answered item.

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [x] **TASK 13:** The committed holistic-gate log names another consumer's checkout path
  - **UPDATE:** `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md`: on line 10, replace the lock holder's checkout path with `a consumer checkout`; change nothing else in the line. Then `git grep -n -F` the same path prefix over this branch's changed files (`git diff --name-only dev...HEAD`) and replace any other hit the same way. Write the consumer's name nowhere: not in this plan, a log, a ledger row, a commit message or a tracker comment.
  - **UPDATE:** `docs/deferrals.jsonl`: append one row under the existing key `1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-1-md-10-8f796fde` that closes it as fixed (`bkit ledgers append`, `.bkit/jsonl.md` § Write Idiom).
  - **DONE WHEN:** No file this branch changes holds the other consumer's checkout path or name, and the deferral key's latest row is closed as fixed.
  - **TEST FIRST:** n/a — a committed log redaction under `.agents/rules.md` § Project Rules `Consumer names`; no behaviour changes, and the redaction is checked by the `git grep` above.

<!-- bkit:task 13 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** A manager that runs the local-landing deferral command exactly as documented gets a usage error and writes no deferral, and the docs name no route for a non-zero exit, so the build can land with its assumed accepts undeferred
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/workflows.md:1156` · **Round:** 2
  - **DONE WHEN:** Under owner decision `manager-answers-ask-true-points-escalates-only-when-unsure` (Q156 B.1: local landing runs `decisions pending --defer` like ship), every doc line naming the local-landing deferral command gives a form that runs as written: it adds `--fid=<FID> --month=<YYYYMM>` to `--root=<worktree>`. The landing sentence also says that a non-zero exit stops the landing, and the build does not land with its deferrals unwritten. If the edit keeps the substring `decisions pending --defer --root=<worktree>` (flags appended after it), the existing authority test stays valid; otherwise that test is taken over. The edit to `.bkit/core/.bkit/workflows.md` and `docs/observability.md` changes protected text beyond the approved Task 10 row, so it needs the owner's sensitive-file approval through the Decision Pause.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the local landing deferral command runs as documented` fails because the command taken from `.bkit/core/.bkit/workflows.md`'s local-landing line, with only its `<worktree>`, `<FID>` and `<YYYYMM>` placeholders filled for a temporary consumer holding one assumed accept, exits 2 (`missing required flag --fid`) and leaves no `needs-decision` row in `docs/deferrals.jsonl`.

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** In a managed run the manager answers an enabled plan review, but no command records a manager answer, so the worker's only answer line records it as the owner's: the plan reads as reviewed by the owner, the build verdict reads PASS and ship and local landing defer nothing — accepted by owner
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/.bkit/workflows.md:1140` · **Round:** 2
  - **DONE WHEN:** The owner has chosen how a manager-answered plan review gets recorded, and the build follows that choice: (a) this build adds a manager writer that records `by: manager` as an assumption, which takes part of #1300's recording work; (b) `ask:build.plan` stays Group `4` owner-only until #1300 lands a manager writer; or (c) the owner accepts that Success Criteria 1 and 6 hold only after #1300 lands. No agent can settle this, because the plan's Out of Scope and the owner's Q157 A conflict on it. Under (a) or (b), no plan review that the manager answered reaches a summary verdict of PASS, reads `Confirmed by you`, or drops out of `decisions pending`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS` fails on the built CLI refusing every `--by` value that names the manager, which leaves `by: owner` (plan read as owner-reviewed, verdict PASS, no `needs-decision` deferral) or `by: headless` as the only answers that can be recorded

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** A later holistic-gate log names another consumer's checkout path again, and the instruction sync left four draft wordings of the Owner-only clause in the retired list
  - **UPDATE:** `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-3.md`: on lines 5-11, replace the lock holder's checkout path with `a consumer checkout`; change nothing else in those lines. Then search this branch's added lines (`git diff dev...HEAD`) for any other checkout path under the owner's GitHub folder that is not bkit's, and replace each hit the same way. Write the consumer's name nowhere: not in this plan, a log, a ledger row, a commit message or a tracker comment.
  - **UPDATE:** `docs/deferrals.jsonl`: append one row under the existing key `1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-3-md-5-9b478540` that closes it as fixed (`bkit ledgers append`, `.bkit/jsonl.md` § Write Idiom).
  - **UPDATE:** `.bkit/instructions.md`: in the `Owner-only questions` clause's `retired` block, remove the four draft wordings this branch's syncs added (the lines after the first in the block that are not on `dev`: `git diff dev -- .bkit/instructions.md`), keeping `dev`'s earlier text "These are owner-only: …" as the only retired line, under Task 11's approved clause edit. Then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and confirm it reports no change.
  - **DONE WHEN:** No line this branch adds holds another consumer's checkout path or name, the deferral key's latest row is closed as fixed, and the `Owner-only questions` retired block holds only `dev`'s earlier wording with the instructions check clean.
  - **TEST FIRST:** n/a — a committed log redaction under `.agents/rules.md` § Project Rules `Consumer names` and a removal of retired draft wordings; no behaviour changes, and both are checked by the searches above and the instructions check.

<!-- bkit:task 17 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: The engine lets the manager answer the plan review (#1300 clash)

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** After #1300 landed on `dev`, its engine still treats the plan review as owner-only, so `bkit decisions apply --by=manager` refuses the plan review that this branch's authority table makes a Group 2, manager-answered point
  - Owner direction: https://github.com/cbartens/bkit/issues/1300#issuecomment-8087431709 ("Whichever of the two lands second merges dev first, then makes this change as an extra task in its plan"; "I approve these exact code and test changes. CHECK_HARM, UNSETTLED, UNPROVEN and CHANGED_TESTS stay owner-only."). #1335 lands second.
  - Protected edits: approved by the owner (Breaking Changes, **Sensitive-file changes for Task 18**); make only those edits.
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: move `PLAN_REVIEW` out of `OWNER_ONLY_QUESTIONS` into `MANAGER_ANSWER_POINTS` as `PLAN_REVIEW: "build.plan"`; `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` stay in `OWNER_ONLY_QUESTIONS`.
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: return `{ by: "manager", point: "ask:build.plan" }` for a plan review's `Accept`, as for its other options.
  - **UPDATE:** `dist/shared/settings.js`: regenerate through `pnpm build`; only the matching source change.
  - **UPDATE:** `dist/commands/workflow/open-decision.js`: regenerate through `pnpm build`; only the matching source change.
  - **UPDATE:** `docs/plans/202612/1300-manager-s-answer-plan.md`: where it calls `build.plan` owner-only or names a manager refusal of the plan review (Success Criteria 2, the Process Sketch owner-only list, Concrete Example steps 4-5, the Derived Test Matrix rows and the TEST FIRST lines naming the two turned tests), state that the manager answers the plan review, with the turned test names; leave its logs unchanged.
  - **UPDATE:** `docs/data-schema.md`: wherever it still calls `build.plan` owner-only, match the change; edit nothing else.
  - **UPDATE:** `docs/testing.md`: wherever it still calls `build.plan` owner-only or names the two old test names, match the change; edit nothing else.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: wherever it still calls `build.plan` owner-only, match the change; edit nothing else.
  - **DONE WHEN:** `bkit decisions apply --by=manager` on a `Question: PLAN_REVIEW` / `From: plan` decision file records the manager's answer (`by: manager`, assumed) for `Accept` and `Stop`, and refuses nothing for it; the four other owner-only questions still refuse `--by=manager`; the authority-table parity test passes with `build.plan` in Group 2; no doc still calls the plan review owner-only.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review's Accept is the manager's and names ask:build.plan` fails because `whoMayAnswer` returns `{ by: "owner", point: "ask:build.plan" }` for `Accept` and `Stop` on a `PLAN_REVIEW` pause; it turns round, and replaces, the `dev` test `a plan review is the owner's and names ask:build.plan` (owner-approved).
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a plan review's Accept and names ask:build.plan` fails because `apply --by=manager --answer=Q1=A --step=5` on a plan review exits 7 and writes no `decision-answer` row, where it must exit 0 and write one row with `by: manager`, `point: build.plan`, `assumed: true`; it turns round, and replaces, the `dev` test `apply --by=manager refuses a plan review and names ask:build.plan` (owner-approved).
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups` fails because `OWNER_ONLY_QUESTIONS` lists `PLAN_REVIEW`, so `ask:build.plan` must be a Group 4 row while the table holds it in Group 2; its owner-only key list drops `PLAN_REVIEW`.

<!-- bkit:task 18 end -->
<!-- bkit:group 6 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] Every extension lands in its inventory file; no unsearched new file.
- [ ] No owner safeguard, test or merge gate is weakened.
- [ ] The tests step proves planned cases red or records an updated existing case before implementation.
- [ ] Planned test bodies remain those captured by red evidence.
- [ ] Unproven cases require a real human exception; none is authored here.
- [ ] **Gate 2 — Verified:** The runbook DONE WHEN fields hold.
      **Mandatory Tasks (Testing & Documentation):**
- [ ] Every matrix behavior is covered by its task and passes.
- [ ] Existing broken and obsolete cases are fixed or removed in their owning task.
- [ ] Summary, count and deferral observability remain intact.
- [ ] Documentation matches the resulting contract.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] Documentation Updates rows are complete.
- [ ] Existing docs index remains accurate.
- [ ] **Gate 3 — Verified:** Documentation is complete.

## Verification Plan

### Automated Tests

- [ ] Run the named Vitest files through the repository's single-file runner and full static/unit/integration gate.
- [ ] Run `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.integration.test.ts` and verify that Vitest runs all five Task 1 integration cases and both Task 2 cases.
- [ ] Run `.bkit/core/engine/commands/workflow/workflows.test.ts` in full with the existing single-file runner. Verify both exact default objects and the mixed-ownership summary alongside the planned tests in Tasks 2 and 3. These three existing expectation updates are regression maintenance. Keep the planned red tests and their proof requirements unchanged.
- [ ] Build the CLI before tests that exercise dist and inspect real temporary files; no mocks replace the tested persistence boundary.
- [ ] Run instruction sync dry-run, approved sync, CLI doc sync, upgrade, pnpm build and bkit check; review generated diff for unrelated protected changes.
- [ ] Review the build/ship no-tracker render diffs and refresh only their exact baseline paths listed in Sensitive-file changes; rerun the corresponding existing snapshot tests normally. A refreshed baseline is not a TEST FIRST red.
- [ ] Run `pnpm bkit:gate:static-unit-integration` and `pnpm bkit:check:dist`.
- [ ] Install the built CLI into a fresh scratch consumer, exercise plan ask and report/defer commands, and inspect the actual manifest, status and deferral rows.

No UI or database migration is introduced. Existing Static, Unit and Integration lanes run the offline checks without network access; no CI configuration changes are required. Task 5 separately crosses GitHub's real external boundary at @live (golden), after direct authorization. The build worker hands the prepared revision to the manager, who owns authorized publication and fetches the new comment back. The receipt must bind its actual comment ID and URL to the posted revision and verify conditional build review and unconditional report-only landing. Offline green checks cannot close Task 5 while that receipt is blocked or absent. Task DONE WHEN fields remain the implementation gates.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Automated checks have recorded command output and observed artifact evidence.

### Manual Verification

Owner-run advisory checks only; unticked boxes block nothing.

- [ ] Review an enabled managed build: it asks the owner through the manager once.
- [ ] Review a disabled managed build and subsequent session ship: build continues as unreviewed and ship lists/defer items without another question.
- [ ] Inspect Task 5's separately authorized prompt publication and GitHub read-back receipt for conditional build review and report-and-land behavior; this plan run publishes nothing.
