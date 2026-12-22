## Session Prompt — this run's, newer than everything below

/bkit-plan #1335 publish=false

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
