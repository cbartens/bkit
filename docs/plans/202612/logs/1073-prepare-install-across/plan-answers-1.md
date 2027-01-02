## Owner answers

- Question: Q2 — When and where the five live host runs happen (posted on the issue as Q121)
  - Owner's answer (the owner quoted the manager's line "Group 2 (Task 6) proves the command really works by running a real managed run on each host."): "Drop that, I will do myself over time not part of scope"
  - Applied as: drop Group 2 / Task 6 and the five live host runs from scope, including Success Criterion 5 and every test-matrix row, Concrete Example part and Manual Verification step that needs a live host run. Add one Out of Scope row: the owner runs the five live host runs over time, outside this issue.
  - Decision: none
- Question: Q5 — Which parent issues the live runs use (posted on the issue as Q123)
  - Owner's answer: "Drop that, I will do myself over time not part of scope"
  - Applied as: settled by the Q2 answer; no parents or children are filed.
  - Decision: none
- Question: Q1 — How a local run lands work before #924 exists
  - Owner's answer: "everything lands through bkit-ship in either local or remote mode"
  - Applied as: the owner confirms the assumed answer A (land only through `/bkit-ship`). Local mode comes from #924, which is still open.
  - Decision: 1073-bkit-manage-non-step-workflow-on-existing-commands

- Question: Q3 — Raising the word ceiling (posted on the issue as Q122)
  - Owner's answer: "Q122-A"
  - Applied as: option A. The owner runs `pnpm bkit:text:ceiling update --reason "bkit-manage workflow (#1073)"` once, after the last workflow-text edit in Group 1, with no cuts elsewhere. The build pauses for that command. Move Q3 from open questions to an owner-answered assumption.
  - Decision: none
- Question: Q124 — The manager's trim proposal (https://github.com/cbartens/bkit/issues/1073#issuecomment-8034752582; item 7 withdrawn in https://github.com/cbartens/bkit/issues/1073#issuecomment-8035231527), relayed via the manager
  - Owner's answer: "Q124 A (items 1, 2, 4, 5, 6; keep 3)"
  - Applied as:
    1. Task 2: drop the Step 1 Manager Rules guard (the "no `### Manager Rules` section → stop and name `bkit upgrade`" step) and its test.
    2. Task 2: merge the prose-matching tests ("lands only through bkit-ship" with its 6 conditions, "prep stops", "points to both sections") into one test. Keep the restate, real-command and report tests.
    4. Task 1: merge test 7 ("no render path keeps a marker") into test 4.
    5. Task 5: keep the integration test and one packed-tarball dogfood run. Drop Manual Verification Step 1.
    6. Task 5's DONE WHEN and the Verification Plan name the affected test files (`Local tests` rule) instead of `pnpm bkit:gate:static-unit-integration`, `pnpm test` or `pnpm test:integration`.
    - KEEP item 3: the "smaller fix" step in Task 2 (deferral `885-oos-manager-row-six`).
    - Item 7 is withdrawn: the workflow stays self-contained per `.bkit/core/.bkit/authoring.md` § (the self-contained workflow rule), with shared sentences in `.bkit/instructions.md` § Clauses. Change nothing for item 7.
    - While revising, name by content (section, heading or symbol) any `path:line` reference whose line moved on local `dev` since `36fd28bc7`, instead of a stale line number.
  - Decision: none
- Question: Wording of the Out of Scope row for the live host runs (manager wording fix, not an owner answer)
  - Applied as: write the row as "The owner runs the five live host runs over time, outside this issue", with no pronoun. Remove the gendered pronoun from that row and from the other plan lines that describe the live runs, and from deferral `1073-oos-owner-live-host-runs` (append an update with the same key). The owner's quoted words stay verbatim.
  - Decision: none
