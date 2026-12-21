# Open Review Findings (plan-review, round 1)

## Open Findings

- **P1-1** [CRITICAL] `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:79` — Correct OpenCode's tracker ownership before implementing the guidance. The sensitive-change specification groups OpenCode with Codex as consumer-managed configuration, and Task 1 requires implementing that specification and testing its ownership claim.
  - **Status:** open
- **P1-2** [CRITICAL] `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:79` — Task 1's OpenCode ownership contract contradicts the installer. The bounded edit at line 79 requires treating OpenCode configuration as consumer-managed alongside Codex, while Task 1's DONE WHEN requires guidance that matches actual host ownership.
  - **Status:** open
- **P1-3** [OPTIONAL] ``docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md`, Task 1.` — Flag the shared catalogue as a high-risk surface. Its strings are reused by workflow-close output, installation checklists and advisory files.
  - **Status:** open
- **P1-4** [OPTIONAL] ``docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md`, Task 2.` — Flag the shared filesystem detector as a high-risk surface. Adding roots increases the files examined by every caller of the tip catalogue.
  - **Status:** open
- **P1-5** [CRITICAL] `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:244` — Task 1 has an invalid READ reference. Split its two symbols into separate reference lines.
  - **Status:** open
- **P1-6** [CRITICAL] `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:262` — Task 2 has an invalid READ reference. Split its two symbols into separate reference lines.
  - **Status:** open
- **P1-7** [CRITICAL] ``docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md` § Derived Test Matrix and Task 2` — The test matrix does not give each testable behavior its own traceable row. Split discovery, JSON exclusion, missing-directory, depth and node_modules behaviors into individual rows; reconcile the promised five-host CLI coverage with the four named integration cases and the scratch check that only requires a new host.
  - **Status:** open
