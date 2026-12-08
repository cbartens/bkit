Verdict: CONCERNS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 15 (b) hardcoded-secret example — restored "or a hardcoded secret to move into an env var" in .bkit/core/prompts/bkit-build-challenge-2.md:93, .bkit/core/.bkit/authoring.md:149 and .bkit/instructions.md:11523; the 6 words were paid in the same prompt with no vector or instruction dropped: :66 "challenge it too." -> "challenge it." (-1), :75 "Supply chain: for each new dependency, its CVEs" -> "Supply chain: each new dependency's CVEs" (-2), :116 placeholder "`Verdict` = `CONCERNS` **or** `FAIL`" -> "`Verdict` != `PASS`" (-2, same set since PASS = no findings), :112 Lens "data-access policies / tenancy" -> "data-access policies, tenancy" (-1, the comma-separated Lens shape); instructions.md entry hand-matched; mirrors re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`; text ceiling ok prompts 79615 workflows 56709, scripts/gate/bkit-text-ceiling.json unchanged; instructions.ts exit 0; `node dist/cli.js check` 0 writes; instructions-coverage, workflow-shape, verdict-vocabulary, catalog-parity, instructions tests 576 pass; render hosts, install hosts, trackers, models, challenge, steps tests 664 pass (.bkit/core/prompts/bkit-build-challenge-2.md)
DONE — bkit:generate: exit 0, no new outputs beyond the edited files (/private/tmp/claude-501/s/878575011575/scratchpad/g4r1-generate.log)
BLOCKED — bkit tests changed: not run, the caller forbade it this run; targeted runs only (11 test files, 1240 tests pass) and Context names no group gate, so the group gate stays with the caller
