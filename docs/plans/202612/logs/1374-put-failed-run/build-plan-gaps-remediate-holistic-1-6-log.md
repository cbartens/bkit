Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 1: TASK 7 `the push and the flush save the failure-handover row` — needs a planned-test rewrite, which TASK 18 writes. With the three shared-checkout checks expecting `[sharedRow]`, each place was shown to hold exactly that one row and the holistic gate passed; `steps finish` refused the edit and it is taken back, so the recorded test stands (.bkit/core/engine/commands/workflow/workflows.test.ts)
DONE — Gap 2: INTEGRATION `two concurrent syncs in one clone end level and never move dev backwards` — the git stand-in names the bare repository with `--git-dir`; no assertion changed; the test passes alone (.bkit/core/engine/commands/workflow/local-dev.test.ts)
DONE — Gap 3: TASK 11 packed run on the present `dist/` — `pnpm bkit:generate` exit 0 and `dist/` unchanged; packed from ecfc8d2034e07bc8f34093ad81ba24f4eabeaff2; npm pack, npm install, `bkit install --claude`, `upgrade`, `check`, `workflows start`, `fail`, `handover`, `input` all exit 0; `dist/commands/workflow/workflows.js` sha256 86c30b95cc3b45e66b49a3940bfe53e223774d6d9da9a5a90a4e57d83fea171c in the installed package and the worktree; the consumer has no Git remote, so `input` logs that it cannot read origin/dev; debug-input-1.md holds the handover under `## Handover — … — written 2026-12-31T13:53:36Z`; one `failure-handover` row (/private/tmp/claude-501/s/367419655980/scratchpad/pack6.eyoG0g)
DONE — Holistic gate: exit 0 (/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1374-put-failed-run/build-holistic-gate-6-fix.log); it ran with the Gap 1 test edit in place, which is since taken back
NOTE — planned-test rewrite: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the push and the flush save the failure-handover row` holds its recorded lines again; `steps finish` refused the edit and opened TASK 18, which rewrites 3 expectations and 1 comment in its tests step
