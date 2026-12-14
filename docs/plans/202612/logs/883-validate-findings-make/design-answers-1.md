## Owner answers

Answered by the owner in the design chat on 14 December 2026.

### Question 1. In a run with nobody to answer (headless), what happens to a High or Critical finding still unsettled after round 2?

Answer: no, I think I want this to just stop and wait for human to grant additional rounds, maybe later we give manager the right to add more rounds but not now, two rounds should be enough to fix everything so let make process stop if 2 not enough to make this visible and we work on making 2 rounds enough and if not human grants more or maybe manager in bkit-manage later ... letting this finish just postpones the issue to ship ... that is not right so maybe we also need to refine our project goals ... if something is not right i.e. critical or high it needs fixing simple as that, continuing an unattended run despite it is not the right path

Meaning, applied to the design: none of the listed options. After round 2, a still-unsettled High or Critical finding stops the run, attended or headless, and the run waits until a human grants more rounds. Nothing is recorded as `Accept (assumed)` and nothing is left for ship to confirm. The manager gets no right to grant rounds in this design; a manager grant under `/bkit-manage` is a possible later change, not part of this design. The owner's remark on refining the `Runs finish unattended` project goal is a proposal outside #883: the design notes it and does not change `.agents/rules.md`.

Decision: 883-unsettled-high-after-round-two-stops-for-human-rounds

### Question 2. Which words does the confidence field use?

Answer: ok (A: `proven | likely | possible`)

Decision: 883-confidence-words-proven-likely-possible

### Question 3. How do we learn whether reviewers actually write the new confidence, evidence and prior-finding lines where the engine looks for them?

Answer: ok (C: land it and watch, plus the reader also accepts the fields on the item's first line)

Decision: 883-finding-fields-read-from-first-line-too

### Question 4. In a consumer repository with no single-test script, what does the orchestrator use to try to reproduce a finding?

Answer: ok (A: fall back to a read-only command; test-only findings stay unsettled)

Decision: 883-reproduce-without-test-file-script-read-only
