Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Support OpenCode v2 input.path and a derived project root in bkit-guardrails.js — three tests pass; root is workdir, then event or setup directory, then the plugin's own repo when installed at .opencode/plugin/ (.bkit/core/.opencode/plugin/bkit-guardrails.js)
DONE — TASK 2: Derive the project root in bkit-gateguard.js — new test and every existing test in gateguard-opencode.test.ts pass (.bkit/core/.opencode/plugin/bkit-gateguard.js)
DONE — TASK 3: Re-arm the post-compaction advisory on OpenCode v2.6.5 in bkit-rules.js — four listed tests plus the new one pass; setup does not wait on the stream (.bkit/core/.opencode/plugin/bkit-rules.js)
BLOCKED — TASK 4: Update the docs and refresh the mirrors — docs, mirrors and pnpm build done; the live /compact check on OpenCode v2.6.5 was not run in this session (needs a running OpenCode). The ReadGuard table row was left unchanged because bkit-readguard.js is out of scope and still has no compaction subscription.
DONE — TASK 5: Retire the 6.3.0 and pre-fix dev OpenCode drivers — six hashes added, docs/migrations.md row added, write.test.ts passes including the idempotence test (.bkit/core/engine/install/write.ts)
