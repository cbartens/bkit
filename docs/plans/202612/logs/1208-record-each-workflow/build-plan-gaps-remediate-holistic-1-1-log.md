Verdict: FAIL
Strategy: STANDARD
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: antigravityTranscripts kept its own ~/.gemini/antigravity fallback — it now takes only env and returns appDataDir only when ANTIGRAVITY_APP_DATA_DIR is set, so the close lets shared/chats.ts read all three Antigravity roots; the unused home parameter is gone (workflows.ts caller and the non-planned agentContextBlock partial-fields test drop the extra argument, assertions unchanged); describe("antigravityTranscripts") test rewritten and a test added that reads an antigravity-cli chat with the variable unset (.bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/run-facts.test.ts)
DONE — Gap 2: stale agentContextBlock doc comment — it now says the block covers Claude Code and Antigravity only because those are the hosts whose chats it reads for context peaks (.bkit/core/engine/commands/workflow/run-facts.ts)
DONE — Gap 3: docs/observability.md § [bkit-telemetry] prefix did not list the close lines `chats not listed` and `{host} chat not read` — both added with what each means for outcome.models (docs/observability.md)
DONE — Gap 4: chatFingerprint defined twice — the one definition, with its doc comment, stays in shared/chats.ts; run-facts.ts imports and re-exports it, so its callers and tests are unchanged, and its unused createHash import is gone (.bkit/core/engine/shared/chats.ts, .bkit/core/engine/commands/workflow/run-facts.ts)
BLOCKED — Holistic gate: exit 1 with 2 failures, both in .bkit/core/engine/commands/workflow/tests.test.ts > shipped task examples ("this repo's change form shows every plan cap with its settings default", "this repo's change form shows the caps this repo's package.json sets"); they read .github/ISSUE_TEMPLATE/bkit-change.yml, which this worktree lacks, are not this feature's and are not fixed by this round (run-manager direction: do not edit .github/); 195 of 196 test files and the typecheck passed (/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1208-record-each-workflow/build-plan-gaps-remediate-holistic-1-1-gate.log)
DONE — Flake recorded: shared-checkout.integration.test.ts "push from an ahead local dev lands only the run commits" failed once in bkit tests changed (git branch --show-current ran out of the test's time budget at load about 18) and passed on a rerun of the file with no code change; logged to docs/failures.jsonl (docs/failures.jsonl)
