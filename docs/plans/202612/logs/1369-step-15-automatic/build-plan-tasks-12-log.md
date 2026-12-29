Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 36: Refresh `docs/capabilities.md` and `DETAILS.md` capability graph after Group 11 edits — `bkit-graphify.sh build` + `register` + `prettier` refreshed `docs/capabilities.md` (`test_proof -->|9| scrub_secrets`); `pnpm bkit:graph:check` exit 0 and `bkit ci prose` exit 0 with 0 errors (`docs/capabilities.md`, `DETAILS.md`)
DONE — TASK 37: Document `test-proof-apply` `malformed` boolean field and always-emitted semantics in schema docs and mirror — updated `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md`, refreshed `.bkit/jsonl.md` via `node dist/cli.js upgrade`, formatted with Prettier; `node dist/cli.js check` exit 0 (`0 write(s)`), `pnpm bkit:text:ceiling check` exit 0, `pnpm bkit:lint:prose` exit 0 (`0 errors`) (`docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/jsonl.md`)
