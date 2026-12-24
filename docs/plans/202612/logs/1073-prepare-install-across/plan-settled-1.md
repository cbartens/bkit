## Settled questions

- Q1 — How a local run lands work before #924 exists
  - Settled: A) Land only through `/bkit-ship`; a local run with no #924 local mode reports the gap at kickoff and does not land locally.
  - Step: 3
  - Reason: The newer issue text says work lands through review and /bkit-ship and the manager adds no landing routine of its own, which supersedes the older #260 hand-run squash workaround.
  - Evidence: docs/plans/202612/logs/1073-prepare-install-across/plan-input-1.md:31
- Q4 — How a local run checks for #924's local mode with no new command
  - Settled: A) The manager reads the installed .bkit/workflows.md § /bkit-ship and treats local mode as available only when that section describes landing on local dev without a push.
  - Step: 5
  - Reason: It asks the owner nothing and adds no new part, beating B on usability and C on speed, and #924 rewrites the section A reads when it lands.
  - Evidence: .bkit/core/.bkit/workflows.md:1195
