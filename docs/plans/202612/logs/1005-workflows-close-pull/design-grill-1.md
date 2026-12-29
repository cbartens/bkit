## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 How to split into pull requests: C) One plan — all six items' workflow edits in one plan and one pull request, so the workflow files do not diverge across parallel builds (owner: "one single plan: all workflow edits in one, otherwise we get divergence").
- Q6 Behaviour stays: A) Yes — refactor only; every existing route, pause, limit and safety check is kept verbatim; no route is added, removed or changed.
- Q7 Draft acceptance scenario: A) Yes — the draft becomes the design's starting point.

### Assumed, not confirmed

- Q2 Item 4 and #1137: A) Wait for #1137 — with one plan, the whole plan is blocked by #1137 (it rewrites the same plan/design Step 12 owner-answers sub-step) and builds on top of it after it lands — step 3: building on code that is about to change means doing the work twice.
- Q3 Does the new answers command push: A) Keep it — commit to local `dev` only, never push; the command replaces the prose without changing what it does — step 2: the push rule exists on purpose, and the local-landing work in #849 and #924 owns how pushing changes.
- Q4 Item 3, the hand-written facts files: A) Leave the MCP-fallback facts files as they are; item 3 only merges find-or-open and the check verdict into one command — step 3: the files exist only because the engine cannot reach MCP, and changing them is #1014's scope.
- Q5 Item 5, build Step 16: A) The design reads it and decides; if the shape does not fit, it records a deferral and suggests a follow-up issue — step 3: that is what the issue asks, and Step 16 has the most condition lines (40) of the six steps.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

An orchestrator, whatever the model or host, reaches the close or pull-request step of debug, ship, plan, design, build or auto. It runs one engine command and follows the route that command prints, instead of reading dozens of `**If**` / `**Else**` lines and deciding for itself. The owner sees the same pauses, pushes and results as today; runs stop going wrong where the prose was misread.

#### Success Criteria

1. Each of the six named steps routes on a value printed by an engine command, and every printed value has a unit test.
2. Each named step has fewer condition lines than at `138a8e9e1`, held by a ceiling test in the workflow audits (the same kind of test the build Decision Pause already has in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`).
3. Every existing route, pause, limit and safety check stays; no step pushes where it does not push today.
4. `pnpm bkit:gate:static-unit-integration` is green and the mirrors are re-rendered.
5. The work is one plan, built after #1137 lands.

#### Key Edge Cases

- Resume: a run interrupted mid-close takes its route from the status log, not from what the agent remembers.
- No `gh`: the MCP fallback still works, and its facts files stay (Q4).
- Answers after close: when local `dev` lacks the run's status log, the answers command refuses, replacing the `test -f` guards (`bkit-plan.md:530`, `bkit-design.md:630`).
- Auto: `runs context` exits 3, 7, 8 and 9 each get a route.
- Build Step 16: if the shape does not fit, a deferral row and a suggested follow-up issue (Q5).
- In-flight overlap: #1137 rewrites plan/design Step 12 sub-step 8; #1188 adds lines to every workflow file and changes `workflows.ts` / `status.ts`; #1153 changes `status.ts` and `counters.ts`.

#### Process Sketch

- WHEN debug reaches close → THEN one command prints `pushMode`, `triggerPr` and the CI check, waits on it, and the agent follows what it prints.
- WHEN debug's tests finish → THEN `status route --next` prints the next step and the `LOOP_*` values.
- WHEN ship enters Verify PR → THEN one command finds or opens the pull request and prints `prNumber`, `state`, `opened` and the check verdict.
- WHEN the owner answers open questions after a design or plan close → THEN one answers command records, applies, checks and commits the answers on local `dev`, without pushing (Q3).
- WHEN auto's `runs context` exits non-zero → THEN a printed route says where the run goes.
