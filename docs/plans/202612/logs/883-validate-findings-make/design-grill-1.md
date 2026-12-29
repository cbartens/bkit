## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 Scope of this design: design the common findings contract and bounded re-review; keep the two-round build challenge limit (`bkit.workflows.build.challenge.maxAttempts` = 2). Independent review checks uncertain high-impact findings (owner, 9 December 2026, issue comment).
- Q2 Uncertain High or Critical finding: if an in-scope High or Critical finding is still uncertain after independent checking and the second review round, keep it open; finish the safe routine checks, then present the finding, their results and the remaining uncertainty to the owner before accepting the build. If a check could cause the suspected harm, pause before running it. A passing routine check does not by itself resolve the finding. The two-round limit still applies (owner, 9 December 2026 06:06Z, issue comment).
- Q3 Which review steps take the shared format: re-asked as Q8 after the owner questioned including audit and asked about build verify.
- Q4 Which findings get the independent check: re-asked as Q9 after the owner asked whether a new agent is needed and proposed the orchestrator.
- Q5 How the trial is run: no measured trial; implement directly. The issue's evaluation success criterion is dropped by this answer (owner, 13 December 2026), and the design claims no measured improvement.
- Q6 Hand "came back" findings to #1192: A) yes — the re-review's split between new findings and findings that came back is exposed for #1192 (Fix loops raise model or effort when a round does not help).
- Q7 Draft acceptance scenario (first draft): superseded by the revised draft, asked as Q10.
- Q8 Which steps get the shared format: A) build challenge, plan review (with its scope check, `bkit-plan-scope-check`) and design review. Audit, build verify and ship deferred sweep keep their current formats.
- Q9 Who checks an uncertain High or Critical finding: A) the orchestrator; it first tries a test or command that reproduces the problem, then judges from the evidence. No new agent; under `/bkit-manage` the manager receives what stays uncertain.
- Q10 Draft acceptance scenario: A) yes — the revised draft below is the design's starting point.

### Assumed, not confirmed

None.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding is uncertain, the orchestrator checks it before a fix is built; a re-review looks only at changed code plus open findings, so rounds end, and a check that never ran never counts as a pass.

#### Success Criteria

1. The three steps write findings in the shared format: a stable id, severity, confidence, evidence, status, and the in-goal mark (#1177). Older reports still read correctly.
2. No finding is lost when reports are merged or a review runs again; open High and Critical findings carry over to the next round.
3. The orchestrator checks an uncertain High or Critical finding before a fix is built, using a reproducing test or command first. If the finding is still uncertain after round 2, it goes to the owner with the results (Q2).
4. A re-review covers changed code plus open findings, marks each finding as new or came back (exposed to #1192), and widens again when a change makes earlier evidence wrong. A used-up budget or missing evidence never gives a PASS.

No measured trial (Q5): the design claims no measured improvement.

#### Key Edge Cases

- Reviewers report different problems on the same line (the challenge merge now keys on location, severity and title; an accepted location still drops every finding at that location).
- A fixed finding is raised again in round 2.
- A later change makes earlier "confirmed" evidence wrong.
- Running the check could itself cause the suspected harm; the run pauses first.
- Old reports have no confidence field.
- Reviewers disagree on a Critical finding; a majority vote never dismisses it.
- The round limit is reached while an uncertain High finding is still open.

#### Process Sketch

- WHEN a reviewer reports a finding → THEN it carries severity, confidence, evidence and a status, and merging keeps every distinct finding.
- WHEN a High or Critical finding is uncertain → THEN the orchestrator tries to reproduce it before a fix is planned.
- WHEN the check confirms or disproves it → THEN it becomes "confirmed" or "rejected" with the reason kept.
- WHEN round 2 runs → THEN it reviews changed code plus open findings, and marks each one as new or came back.
- WHEN round 2 ends with an uncertain High or Critical finding → THEN the safe checks finish and the owner gets the finding, the results and what is still unknown, before the build is accepted.
- WHEN evidence is missing or the budget is spent → THEN the verdict is not PASS.
