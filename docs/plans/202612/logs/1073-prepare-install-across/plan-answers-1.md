## Owner answers

- Question: Q2 — When and where the five live host runs happen (posted on the issue as Q121)
  - Owner's answer (the owner quoted the manager's line "Group 2 (Task 6) proves the command really works by running a real managed run on each host."): "Drop that, I will do myself over time not part of scope"
  - Applied as: drop Group 2 / Task 6 and the five live host runs from scope, including Success Criterion 5 and every test-matrix row, Concrete Example part and Manual Verification step that needs a live host run. Add one Out of Scope row: the owner runs the hosts himself over time.
  - Decision: none
- Question: Q5 — Which parent issues the live runs use (posted on the issue as Q123)
  - Owner's answer: "Drop that, I will do myself over time not part of scope"
  - Applied as: settled by the Q2 answer; no parents or children are filed.
  - Decision: none
- Question: Q1 — How a local run lands work before #924 exists
  - Owner's answer: "everything lands through bkit-ship in either local or remote mode"
  - Applied as: the owner confirms the assumed answer A (land only through `/bkit-ship`). Local mode comes from #924, which is still open.
  - Decision: 1073-bkit-manage-non-step-workflow-on-existing-commands
