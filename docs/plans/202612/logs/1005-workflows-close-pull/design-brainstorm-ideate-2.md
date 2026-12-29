# Design Brainstorm & Ideas

Lens: Optimal trade-off — best long-term shape, legacy constraints set aside.

Grounding read for this brainstorm (all in this worktree, which is at `dev` plus the grill commits):

- `.bkit/core/workflows/bkit-debug.md` Step 11 (`:770-980`) and the Loop Question (`:140-160`).
- `.bkit/core/workflows/bkit-build.md` Step 16 (`:1365-1547`).
- `.bkit/core/workflows/bkit-ship.md` Step 2 (`:263-361`).
- `.bkit/core/workflows/bkit-auto.md` `:123-170`.
- `.bkit/core/engine/commands/workflow/status.ts:261-345` (`status route`) and `prs.ts` (`probe`, `open --existing=fail|reuse`, exits 3 / 7 at `:331-336`).
- `runs.ts:2954-2960` (the `runs context` exits 3, 7, 8, 9 that auto has no route for).
- The `related-decisions.md` ledger rows.

Facts that shape every approach below:

- **Debug Step 11 and build Step 16 already print values.** They are long because of what surrounds the commands: a `Route:` list per command, the MCP fallback for exit 80, "end turn and re-run" for exit 81, and the same tracker re-read and label-write block repeated four times in Step 16.
- **`prs open` already has `--existing=fail|reuse`.** The three workflows that probe-then-open differ only in that flag:
  - build Step 16 sub-steps 1 and 4: fail when a PR exists.
  - debug Step 11 sub-steps 1 and 5: reuse.
  - ship Step 2: reuse, and also report the check verdict.
- **A decision row newer than the issue text already covers debug Step 3.** `1013-debug-test-routing-shares-loops-next` says debug test-round routing shares `bkit loops next` (`loops.ts` exists) with #1000, and that no separate debug-only routing command is added. The issue text (2026-11-17) says `bkit status route --next`. The row is newer, so it stands (Decision order step 2).

## Approach A — Per-step route commands on one shared route contract ⭐ Recommended

Build each command the issue names (or reuse the existing home), but make them all print the same shape. The first line of output is `route: <name>`, taken from a closed list the command declares. The values the step needs follow it. The workflow prose shrinks to a "route → next step" list with no `**If**` ladders over exit codes. Exit codes keep their present meaning: 80 = use the MCP fallback, 81 = end the turn and re-run, 10 = foreign path. That keeps behaviour identical (Q6).

- **Shared helper.** One small function in `.bkit/core/engine/commands/workflow/` takes the route list and the values and prints the line. Every command's unit test then asserts one row per declared route (the "unit tests for every value" criterion).
- **Shared `prs ensure`.** One command with `--existing=fail|reuse` and an optional `--checks` flag. It finds or opens the pull request and prints `prNumber`, `state`, `opened` and the check verdict. Ship Step 2, debug Step 11 sub-steps 1 and 5, and build Step 16 sub-steps 1 and 4 all call it. The hand-written facts file (Q4) stays: `--facts-file` keeps working on the exit-80 path.
- **Debug.** Step 11 gets one command that prints `pushMode`, `triggerPr` and the CI check, and waits with `runs gate --wait`. Step 3 uses `loops next` (decision `1013-debug-test-routing-shares-loops-next`). `status route` already prints the verdict, so `loops next` adds the `LOOP_*` values and the `counters progress` recommendation, and the `REPEAT_TESTS` `none` default.
- **Plan and design Step 12/8 answers.** One `answers apply` command records, checks and lands the owner's answers on local `dev`, never pushing (Q3). It refuses when the run's status log is missing from local `dev`, which replaces the two `test -f` guards (`bkit-plan.md:530`, `bkit-design.md:630`). This is the only piece that waits for #1137.
- **Build Step 16 (item 5).** Read and decide now, with the recommendation to apply the shape to the parts that fit: `prs ensure` (sub-steps 1 and 4) and the exit-code `Route:` lists. Leave the four copies of the tracker re-read and label-write block, because they are shared with every workflow and are not close-specific. Record a deferral row and suggest a follow-up issue for them (Q5).
- **Auto.** `runs context` prints a `route` for exits 3, 7, 8 and 9, and the step maps each route to a line.
- **One ceiling test.** A single table in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` lists each step and its maximum number of `**If**` / `**Else if**` / `**Else**` lines, set lower than at `138a8e9e1` (Success Criterion 2). The ceiling can only be lowered by later changes.

**Complexity:** MEDIUM. Six commands plus one helper and one test table, in one plan with groups ordered helper first, then ship / debug / build / auto, then the answers command last.

**Extensibility:** Good. A later step (for example ship Step 12, or the merge gate in #1003) adds a route list and a test row. #910 and #1014 can read `route` without learning a new output shape per command.

**Risk:** The shared shape is invented before the third caller exists, so it may fit one command awkwardly. The mitigation is to keep it to one printed line plus ordinary JSON fields, and to let a command add fields freely. The second risk is that `route` and the exit code disagree. The helper prevents this by deriving the exit code from the route in the same call.

**Maintenance:** Low. Each route is declared once and tested once, and the workflow prose only maps route names to steps. The ceiling table is one place to look.

**Friction vs ideal:**
- Touches `prs.ts`, `runs.ts`, `status.ts`, `loops.ts`, `counters.ts`, `workflows.ts`, the six workflow sources, `workflow-shape.test.ts`, `.bkit/core/.bkit/workflows.md`, the mirrors, `docs/migrations.md` (none needed: only agents read the old wording).
- Overlap with in-flight v6.4 work:
  - #1137 rewrites the plan/design owner-answers sub-step (the answers command waits for it).
  - #1188 adds lines to every workflow file and changes `workflows.ts` and `status.ts`.
  - #1153 changes `status.ts` and `counters.ts`.
  - Expect rebase conflicts in the workflow sources and `status.ts`.
- Nothing breaks if built after #1137 lands. The plan needs a re-read of current `dev` at build start.

## Approach B — The six commands exactly as the issue lists them, no shared contract

Add `runs gate --wait` and a debug close command, a `status route --next` (or `loops next`), `prs ensure --ship-entry`, an answers command and an `runs context` route, each with its own output fields. Rewrite each step around its own command, with no shared helper and one ceiling test per step.

**Complexity:** LOW to MEDIUM. It is the smallest per-command design, and matches how the issue is written.

**Extensibility:** Weak. Each command invents its own way to say "which route". The orchestrator model must learn six dialects, and #910 and #1014 each add a seventh.

**Risk:** `prs ensure --ship-entry` is ship-only, so debug and build keep their own probe-then-open prose and the duplicated condition lines stay. The count for Step 16 then barely drops, and item 5 ends as a deferral by default.

**Maintenance:** Medium. Six places define what a route is, and drift between them is only caught by reading.

**Friction vs ideal:** Lowest in the short term (each item is closest to its issue wording). It leaves the biggest duplication in place, which the owner's "one plan to avoid divergence" decision (Q1) was meant to avoid.

## Approach C — A stateless close driver: `bkit workflows next --phase=close`

Instead of a command per step, the engine reads `status.jsonl` and prints the next close action (what to run, which fallback applies, whether to end the turn). The workflow's close step becomes "run `next`, do what it prints, repeat until it prints `done`". Resume is free, because the next action is always computed from the log (the draft scenario's resume edge case).

**Complexity:** HIGH. The engine has to model every close sequence for debug, build, plan, design and ship, including the agent-only actions (MCP fallbacks, turn-ends, the foreign path).

**Extensibility:** Best long-term for model independence: the prose could shrink to a few lines per workflow. It also becomes the natural home for the merge gate (#1003) and the start step (#1004).

**Risk:** The close sequences differ per workflow and carry safety checks (the HEAD-Subject Assertion, the No-leak Assertion, the lock release order). Rewriting them as an engine state machine in one step risks changing a route or a pause, which Q6 forbids ("no route is added, removed or changed"). It would also be hard to review as a refactor-only change.

**Maintenance:** Low once built, one state machine instead of prose in six places. But a bug there stops every close at once.

**Friction vs ideal:** Highest. It rewrites all six steps and the `status.jsonl` row types at once, and collides head-on with #1137 and #1188. Better as a later release once Approach A's route names exist and the close sequences are stable.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Approach A: per-step route commands on one shared route contract, in one plan (Decision order step 2, owner Q1 one plan, Q6 behaviour stays; goals "Engine over agents", then "Fewer tokens") | B: six independent commands; C: stateless close driver | Q1 settles one plan. A removes the duplicated probe-then-open prose that B leaves, and avoids C's all-at-once rewrite, which would put every route and safety check at risk (Q6). Step 5 of the Decision order: no other option beats A on maintainability without losing on risk. |
| Debug Step 3 routes through `bkit loops next`, not a new `status route --next` (step 2: decision `1013-debug-test-routing-shares-loops-next` is newer than the issue text) | New `status route --next` as written in the issue | The ledger row says one shared command, not a debug-only second one. Flag for the design doc: this changes the issue's wording, not its outcome. The plan must check that `loops next` can print the `LOOP_*` values and the `counters progress` recommendation. |
| One `prs ensure` with `--existing=fail\|reuse`, shared by ship, debug and build, keeping exit 80 and `--facts-file` (Q4 assumed, step 3: repo shows `prs open` already has that flag) | Ship-only `prs ensure --ship-entry` | The three workflows differ only in that flag. A shared command is what lets build Step 16 shrink at all. Changing the MCP-fallback facts files stays with #1014. |
| Answers command lands on local `dev` and never pushes (Q3 assumed); refuses when the run's status log is missing, replacing the two `test -f` guards | Push after landing; keep the guards | Q3 follows the push rule that #849 and #924 own. The refusal is the check the guards approximate, and it is the same one `status invocation` lacks today. |
| Whole plan builds after #1137 lands (Q2 assumed, step 3) | Build items 1, 2, 3, 5, 6 first and item 4 after #1137 | Only item 4 overlaps #1137's sub-step; the others do not. The assumed answer still stands, so the design follows it. Flag for the owner: splitting the build order inside one plan would not break Q1 and would unblock #910 and #1014 earlier. The owner can override Q2 at design review. |
| Build Step 16: apply `prs ensure` and the exit-code `Route:` lists, defer the four copies of the tracker re-read / label-write block; record a deferral and suggest a follow-up issue (Q5 assumed) | Apply the shape to all of Step 16; defer all of Step 16 | The tracker block is repeated across workflows and is not close-specific, so folding it here widens scope (`Scope discipline`). The rest of Step 16 fits the shape. |
| One ceiling table in `workflow-shape.test.ts`, one row per named step, each set below its `138a8e9e1` count | One test file per step; no ceiling | Success Criterion 2 needs a held count. A single table is one place to lower later. |
| Auto: `runs context` prints a `route` for exits 3, 7, 8 and 9; the step maps each route (Success Criterion 1) | A new route table in `bkit-auto.md` only | Routes belong in the engine ("Engine over agents"). The exit constants already exist at `runs.ts:2954-2960`. |
