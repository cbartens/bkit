## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

None.

### Assumed, not confirmed

- Q1 Unexpected impact: The manager chose A. Expand immediately, require the full result and count its cost — step 6: Runs finish unattended while preserving coverage.
- Q2 Trial results: The manager chose A. Judge each review separately and retain full verification when evidence is incomplete — step 3: The issue sets distinct requirements for post-challenge review.
- Q3 Draft acceptance scenario: The manager chose A. Use the draft as the starting point — step 3: It follows the success criteria and both prior answers.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

#### Success Criteria

1. Every first group review retains full coverage, model and effort. All hosts preserve existing safeguards, gap reporting and decision pauses.
2. Post-fix reviews focus on prior gaps, the fix diff, associated planned checks and affected contracts or documentation. Post-challenge reviews cover new fix groups and their wider effects, reading only the logs needed for that assessment.
3. A separately coordinated trial compares both scopes on identical real changes using Opus 5.5 high. Independent assessment counts missed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full fallback reviews.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge narrowing also requires the mechanical gate to run first.
5. Weekly verification spend share falls without an increase in downstream challenge or test failures.

#### Key Edge Cases

A local correction, a fix that breaks an earlier criterion, a clean fix, a cross-group regression and stale documentation all need real cases. Missing evidence, uncertain impact or an unavailable routing prerequisite keeps full verification in place.

#### Process Sketch

- WHEN a group first reaches verification → THEN the full group is reviewed.
- WHEN a local fix resolves a gap → THEN the trial compares focused and full review on the same change.
- WHEN a fix has unexpected effects or its impact is unclear → THEN the reviewer expands immediately and requires the full result before passing.
- WHEN challenge fixes affect earlier contracts or documentation → THEN the comparison checks whether both reviews detect the regression.
- WHEN evidence for either review type is inconclusive → THEN that review retains full scope.
