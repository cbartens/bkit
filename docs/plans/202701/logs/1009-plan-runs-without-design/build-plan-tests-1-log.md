Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SOURCE — TASK 1: ref `origin/dev`, else `dev` from .bkit/core/engine/commands/workflow/fids.ts:252
SOURCE — TASK 1: exit 7 (EXIT_NO_FILE) from .bkit/core/engine/commands/workflow/fids.ts:112
SOURCE — TASK 1: output keys fid, month, path, promoted, parent*, auditPaths from .bkit/core/engine/commands/workflow/fids.ts:1141
SOURCE — TASK 1: FID 101-export-csv-report from .bkit/core/engine/commands/workflow/workflows.test.ts:8552
SOURCE — TASK 1: plan start runs git fetch origin dev before the design lookup from .bkit/core/engine/commands/workflow/workflows.ts:911
SOURCE — TASK 2: advisories output list from .bkit/core/engine/commands/workflow/workflows.ts:898
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns its own design from origin/dev when local dev is behind`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns a linked design and a named audit path from origin/dev`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan prints one line only when no design was found`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns its own design from origin/dev when local dev is behind`
