Verdict: CONCERNS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run {26 test files that name workflows.md or trackers.md}
DONE — Gap 1: INTEGRATION groups 1 and 6, what ship writes to `prompt.md` — the Step 1 sentence now says that ship writes only its `/bkit-ship` command with its arguments (`.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`)
DONE — Gap 2: INTEGRATION groups 1 and 6, when an issue id counts — both guides now name the bare word that needs no feature row (`.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md` and the installed copies)
NOTE — Found by the same search and fixed: `workflows.md` § Issue from the branch (the same exception); § Branch eligibility summary, which said that ship asks when the prompt does not name one branch, although a prompt that names none starts without a question; and `trackers.md` line 134, where ship asks for a lone bare number before it reads a `FID` or branch.
NOTE — Found outside the allowed files, not changed: `.bkit/core/engine/commands/workflow/workflows.ts:747` says that ship asks about "any other word", but a bare number that is the issue of a named feature is also known (lines 802-803).
NOTE — Checks, all exit 0: prettier on the changed markdown, `bkit:lint:prose`, `bkit:text:ceiling check`, `tools/instructions.ts`, `node dist/cli.js check` (0 writes), and 26 test files that name either guide (2525 passed, 3 skipped).
NOTE — Not run, by the caller's limits: `bkit tests changed`, `bkit:generate`, `workflows.test.ts` and every gate.
