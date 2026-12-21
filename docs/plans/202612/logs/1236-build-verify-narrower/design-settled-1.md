## Settled questions

- When should either scope be adopted after measurement?
  - Settled: Consider each scope separately only after complete real cases show zero missed confirmed defects and lower completion tokens, with all prerequisites met. Adoption needs separate approval.
  - Step: 3
  - Reason: The accepted design starting point sets separate qualification conditions and requires the mechanical gate first for post-challenge review.
  - Evidence: docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md:146

- How should an interrupted wider review resume without losing its obligation?
  - Settled: Persist the full review obligation before expansion and resume it until complete within existing limits. Require a full restart if the evidence is uncertain.
  - Step: 6
  - Goal: Runs finish unattended
  - Reason: Recoverable state preserves full coverage without requiring manual reconstruction or routine restarts.
  - Evidence: goal:Runs finish unattended

- What should happen when later weekly evidence is missing or a verifier miss is confirmed?
  - Settled: Restore full review immediately for the affected type and require the designated maintainer to verify the restoration before narrowing can resume.
  - Step: 6
  - Goal: Runs finish unattended
  - Reason: Full verification protects coverage while allowing builds to proceed during recovery.
  - Evidence: goal:Runs finish unattended

- When is the later comparison ready to schedule?
  - Settled: Require exact complete usage records, isolated real cases with independent outcomes and preregistered repetitions within separately authorized resources. The comparison remains unscheduled.
  - Step: 3
  - Reason: The requested comparison measures total tokens through completion and actual missed defects. Estimated output and unverified historical snapshots cannot establish either outcome.
  - Evidence: docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md:24
