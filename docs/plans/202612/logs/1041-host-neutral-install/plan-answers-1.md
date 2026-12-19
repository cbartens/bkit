## Owner answers

Owner's words (2026-12-19, relayed by the #1094 manager): "1041 as per your recommendations". The manager's recommendations he accepted are listed per question below.

- **Q1 — Narrative and Success Criteria**
  - Answer: A) Accept the draft as written. Copy the draft Narrative and Success Criteria into `### Narrative` and `### Success Criteria`, with criterion 1 dropping the Antigravity plugin config (Q4 B).
  - Decision: none
- **Q2 — Where item 8 lives once items 3 to 6 land**
  - Answer: A) Keep #1041 open after this change ships, and run `/bkit-plan #1041` again for item 8 once #1282 lands.
  - Decision: none
- **Q3 — The two tidy-up items in the issue**
  - Answer: A) Leave both out of this change; the two deferral rows stay open.
  - Decision: none
- **Q4 — Should an Antigravity plugin's GitHub server trigger the token warning?**
  - Answer: B) Count Antigravity plugin servers only for the toolset check, and leave them out of the token warning. Apply every change the plan lists under Q4 for B: draft criterion 1, Process Sketch line 1, the Antigravity Edge Cases row, the Task 1 `TEST FIRST` line becoming `returns false for a github server only in an Antigravity plugin`, `hasGithubMcpServer` skipping Antigravity plugin entries, and the `Breaking Changes` behaviour row, `gh-mcp` tip and `install.md` text.
  - Decision: 1041-mcp-checks-read-every-host-config
- **Q5 — Should the general GitHub setup advice name every host's file?**
  - Answer: A) Fix the `tracker-setup-github` action sentence inside Task 3 so it names every host's MCP config file, add a `TEST FIRST` line for it, and close deferral row `1041-tracker-setup-github-action-names-claude-cursor-only`.
  - Decision: 1041-tracker-setup-github-action-names-every-host
- **Sensitive-file changes**
  - Answer: the four check detector files listed under `Sensitive-file changes` are approved.
  - Decision: none
- **Human Confirmation boxes**
  - Answer: tick `Acceptance Scenario confirmed`, `Breaking Changes confirmed` and `Open Questions & Assumptions confirmed`; this answer covers all three.
  - Decision: none
