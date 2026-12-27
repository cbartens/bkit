## Settled questions

- How should the engine decide when isolated pre-fix replay is unsafe against a shared local database or service stack, without adding a standalone opt-out flag?
  - Settled: Option A — skip replay automatically for non-unit test tiers only when the repository specifically signals a shared local database or service stack, while replaying unit tests everywhere and replaying all tiers in stack-free repositories
  - Step: 5
  - Reason: Option A dominates Option B by preserving integration replay in stack-free repositories and dominates Option C by avoiding cross-commit corruption of shared local databases, with zero new flags
  - Evidence: ladder:usability

- How should pre-fix replay handle configured worktree copy entries that point at compiled build outputs?
  - Settled: Option A — copy only environment and configuration entries from the worktree copy list during pre-fix replay, skipping gitignored build-output directories and letting the mechanical floor reject red-not-loaded
  - Step: 5
  - Reason: Option B leaks candidate compiled code into pre-fix replay and causes false passes, while Option C couples replay to a build script and adds per-checkout build overhead; Option A avoids both with fewest moving parts
  - Evidence: ladder:maintainability
