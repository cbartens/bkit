## Owner answers

Owner answers given 17 December 2026 and relayed by the v6.5 preparation session. The owner took route "no re run fix manually what needs fixing": the reviewed v3 design is promoted by hand over the run's spike FAIL. Decision row: `397-owner-accepts-reviewed-v3-design-over-spike-fail`.

- **Question:** May the router's own lint config switch off one actionlint error for this one file? (grill Q2, previously assumed)
  **Answer:** A, the one-file, one-message actionlint ignore for `queue` in `bkit-cloud.yml`, plus the existing retire deferral.
  Decision: none
- **Question:** Two runs for the same issue (grill Q3, previously assumed)
  **Answer:** A, newer wins within an issue, except a running ship.
  Decision: none
- **Question:** When a ship arrives while a debug or build for the same issue is still running, should the ship cut it off? (D8)
  **Answer:** A, a ship replaces a running debug or build run for the same issue.
  Decision: none
- **Question:** What should a CI-started ship run be called in the Actions list? (D7)
  **Answer:** A, the run name `bkit auto ship(<branch>) <commit message>`.
  Decision: none
- **Question:** Who builds the "find the open PR for this issue" lookup, this issue or #983?
  **Answer:** A, whichever of #397 and #983 builds first adds one shared open-PR lookup helper on top of `probePr`, and the other reuses it.
  Decision: none
- **Question:** Should this change wait for the owner's live check before it reaches consumers? (Spike C1)
  **Answer:** A, build and merge now. #397 still closes on merge. The release that ships it waits for the owner's live cloud check.
  Decision: none
- **Question:** What if a ship run does not show as "in progress" for its whole life? (Spike C4)
  **Answer:** A, the single in-progress check, confirmed in the owner's live run.
  Decision: none
- **Question:** Does a job skipped by its `if:` still take part in its concurrency group? (Spike C5)
  **Answer:** A, only the selected job joins the issue's line, with a private per-run name for the others.
  Decision: none
- **Question:** Is a job cancelled when its group name equals its own run's workflow-level group? (Spike C6)
  **Answer:** A, the job-level fallback group name is `bkit-job-{run_id}-{agent}`.
  Decision: none
