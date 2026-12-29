Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Pin Cursor's event list and fix the template — CURSOR_HOOK_EVENTS (21 events) in manifest.ts, re-exported by modules/cursor.ts, template renamed to sessionEnd; both tests pass (.bkit/core/engine/install/manifest.ts)
DONE — TASK 2: Migrate sessionStop echo entry on upgrade — object-entry retired rows in write.ts, docs/migrations.md row; five planned tests pass (.bkit/core/engine/install/write.ts)
DONE — TASK 3: Report unknown Cursor event keys in bkit check — detectCursorHooksUnknownEvent in checks/before/files.ts, called from runPreflight; both planned tests pass (.bkit/core/engine/checks/before/files.ts)
DONE — TASK 4 (non-live part): providers.md/install.md current-state edits, deferral 1198-cursor-hooks-sessionstop-event-unknown closed, pnpm build + upgrade rewrote .cursor/hooks.json (no sessionStop), dist rebuilt (not git-added: no-git-add rule, caller stages); scratch dogfood on disk: fresh install gives sessionEnd, upgrade from da97be38 file drops sessionStop and prints one removed line, bkit check reports no cursor-hooks-unknown-event. PENDING LIVE CHECK (orchestrator/owner): open /private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh and /private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded in Cursor IDE, confirm Customize -> Hooks lists the hooks from .cursor/hooks.json (the shipped file registers 7 hook entries) and that git push --force is hard-denied there
BLOCKED — TASK 5: Re-test owner answers on Cursor — live Cursor IDE/CLI probes cannot be driven here; manager Deviations also forbid editing guardrails-tiers.js and wait on Q97 and #1234 landing on dev. Pending steps: in /private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh and dogfood-upgraded run the six probes of #1282 comment 7879524096 in Cursor IDE (managed run, then plain chat) and Cursor CLI, then replace the Cursor owner-answer verdict in .bkit/core/.bkit/providers.md (lines 322 and 352) and .bkit/core/.bkit/prompts.md:488, which still say Cursor runs no bkit hook because of sessionStop, and run pnpm tsx .bkit/core/engine/cli.ts upgrade
