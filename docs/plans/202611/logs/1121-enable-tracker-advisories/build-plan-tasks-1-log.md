Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 1: Gate tracker and board-sync advisories on any installed host instead of Claude/Cursor only — gated buildTrackerSetupAdvisory and buildGithubProjectAdvisory on detectInstalledHostModules(cwd).size > 0 and updated bare .claude/.cursor fixtures (.bkit/core/engine/checks/after/github.ts)
DONE — TASK 2: Add Google model pin summary to `bkit status` and Antigravity diagnostics to `bkit doctor` — generalized agent model pin summary for .agents/plugins/bkit/agents and added agy binary + hooks.json diagnostics in runDoctor (.bkit/core/engine/commands/install/doctor.ts)
DONE — TASK 3: Add Antigravity session setup table in `prompts.md`, refresh stale `manifest.ts` / `antigravity.ts` text, and re-render mirrors — added Antigravity session setup table, updated ANTIGRAVITY_MANIFEST and antigravity-setup advisory, rebuilt dist, mirrors, and docs/capabilities.md (.bkit/core/.bkit/prompts.md, .bkit/core/engine/install/manifest.ts, .bkit/core/engine/install/modules/antigravity.ts)
