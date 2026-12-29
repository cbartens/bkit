## Session Prompt — this run's, newer than everything below

/bkit-build 1288 publish=false

## Issue description — oldest

### Narrative

Field testing OpenCode `v2.6.5` (and reproducing directly against current `dev` plugins in Node) for [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) ([comment 7878688183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183)) surfaced three defects in bkit's OpenCode plugin drivers under `opencode serve --service`:

1. **`guardRead` ignores OpenCode v2's `input.path` key.** `.bkit/core/.opencode/plugin/bkit-guardrails.js:70` calls `classifyRead(input.filePath)` instead of `classifyRead(input.path ?? input.filePath ?? input.file_path)` (unlike `bkit-readguard.js` and `bkit-gateguard.js`, which already support both v2 `path` and v1 `filePath`). As a result, OpenCode v2 `read` calls on `.env` and private keys (`*.pem`) bypass `bkit-guardrails.js` completely (`guardRead` sees `undefined`).
2. **Detached daemon `process.cwd()` breaks repo-relative checks in `bkit-guardrails.js` and `bkit-gateguard.js`.** OpenCode `v2.6.5` runs a single background server (`opencode serve --service`) whose `process.cwd()` is not the project directory. Neither plugin derives the project root from `ctx.directory`, `event.directory`, or the plugin file's own location (`path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")`), so `hookContext({})`, `editTierGate(..., undefined, ...)`, and `prepareAdvice` fall back to `process.cwd()`. Reproduced on `dev` with `process.chdir(os.homedir())`:
   - `webfetch https://github.com` is falsely held once as off-list because `.bkit/allowlist.json` is not found in `process.cwd()`.
   - `write tmp/opencode-probe.txt` falsely emits the `[bkit GateGuard]` checklist because `isScratchPath` cannot locate the repo root.
   - `write ../outside-repo.txt` bypasses `editTierGate`'s outside-repo hold.
3. **`bkit-rules.js` post-compaction advisory never fires after `/compact` on OpenCode `v2.6.5`.** `.bkit/core/.opencode/plugin/bkit-rules.js:99` subscribes only to `session.compaction.ended` (`ev?.sessionID ?? ev?.properties?.sessionID`), which did not re-arm the post-compaction rules-read advisory after `/compact` during live `v2.6.5` testing.

### Success Criteria

- `guardRead` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` reads `input.path ?? input.filePath ?? input.file_path`, holding `read` on `.env` once and hard-denying `read` on `*.pem` under both OpenCode v2 (`{ path }`) and v1 (`{ filePath }`) payloads.
- Both `.bkit/core/.opencode/plugin/bkit-guardrails.js` and `.bkit/core/.opencode/plugin/bkit-gateguard.js` resolve the project root (`event?.directory ?? ctxDirectory ?? pluginProjectRoot`) and pass it as `cwd` whenever tool args omit `workdir`, so running under a detached server (`process.cwd() === os.homedir()`):
  - `webfetch https://github.com` is allowed on the first call using the repo's `.bkit/allowlist.json`;
  - `write tmp/<file>` emits no GateGuard checklist (`isScratchPath` matches);
  - `write ../<file>` outside the repo is held once by `refuseEditTier`.
- `.bkit/core/.opencode/plugin/bkit-rules.js` re-arms the post-compaction rules-read advisory on OpenCode `v2.6.5` `/compact` (verified against `v2.6.5`'s actual compaction event name and payload shape, plus unit coverage).
- `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refresh `dist/` and `.opencode/plugin/*.js` mirrors cleanly.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| OpenCode v2 `read` tool called with `{ path: ".env" }` under detached daemon (`process.cwd() !== repoRoot`) | Refused once on 1st call by `bkit-guardrails.js`, runs on identical retry, logged in `<git-common>/bkit-outbox/guard/retries.jsonl` |
| OpenCode v1 `read` tool called with `{ filePath: "probe.pem" }` | Still hard-denied every time (backwards-compatible with v1 key) |
| `webfetch` to allowlisted `https://github.com` vs off-list `https://example.com` when `process.cwd() === os.homedir()` | `github.com` allowed immediately; `example.com` refused once then allowed on retry |
| `write` to `tmp/probe.txt` vs `../sibling.txt` when `process.cwd() === os.homedir()` | `tmp/probe.txt` gets no GateGuard checklist; `../sibling.txt` is held once by `refuseEditTier` |
| `shell` tool passes explicit `input.workdir` (e.g. a linked worktree) | Explicit `input.workdir` takes precedence over the plugin's derived repo root |
| `/compact` runs in OpenCode `v2.6.5` and then the agent makes a tool call | Next deliverable tool result appends `RULES_COMPACT_ADVISORY` once for that session |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `bkit-guardrails.js` refuses `.env` once and denies `probe.pem` for both OpenCode v2 `{ path }` and v1 `{ filePath }` payloads | integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` |
| `bkit-guardrails.js` allows allowlisted `webfetch https://github.com` and holds off-list `https://example.com` when `process.cwd()` is outside the repo | integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` |
| `bkit-gateguard.js` skips `tmp/` checklist and holds outside-repo `write` once when `process.cwd()` is outside the repo | unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` |
| `bkit-rules.js` re-arms `RULES_COMPACT_ADVISORY` on OpenCode `v2.6.5` compaction event payload shapes | integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Fix OpenCode v2 read path, detached-daemon cwd, and compaction re-arm
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Support OpenCode v2 `input.path` and derived project root in `bkit-guardrails.js`
  - **UPDATE:** `guardRead`, `guardFetch`, `bkitGuardrails`, and `setup(ctx)` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: extract `input.path ?? input.filePath ?? input.file_path` in `guardRead`; derive `pluginProjectRoot` from `fileURLToPath(import.meta.url)` (`../..`, overridden by `ctx?.directory` / `event?.directory` / explicit `input.workdir`) and pass it to `hookContext({ cwd })` in `guardRead`, `guardFetch`, and `bkitGuardrails`
  - **DONE WHEN:** both new OpenCode guardrails tests in `guardrails-parity.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardRead handles v2 path key for .env and private keys` fails because `{ path: ".env" }` is currently allowed
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardFetch resolves repo allowlist when process.cwd is outside the repo` fails because `https://github.com` is falsely held once when `process.cwd()` is outside the repo
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Derive project root in `bkit-gateguard.js` so `tmp/` skip and outside-repo hold work under detached daemon
  - **UPDATE:** `refuseEditTier`, `advisoryFor`, `bkitGateGuardBeforeV2`, `bkitGateGuardAfterV2`, and `setup(ctx)` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: resolve `cwd` from `event?.directory ?? ctxDirectory ?? pluginProjectRoot` and pass it to `editTierGate` and `prepareAdvice` (and `firstTouchAdvice` / `isScratchPath`)
  - **READ:** `.bkit/core/hooks/gateguard-engine.js`: `prepareAdvice` and `editTierGate` `cwd` parameter signatures
  - **DONE WHEN:** `gateguard-opencode.test.ts` passes with `process.cwd()` outside the repo
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` fails because `tmp/` emits a checklist and outside-repo write is allowed
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Fix `bkit-rules.js` post-compaction subscription for OpenCode `v2.6.5`, rebuild and refresh mirrors
  - **UPDATE:** `setup(ctx)` in `.bkit/core/.opencode/plugin/bkit-rules.js`: inspect OpenCode `v2.6.5`'s actual compaction event name and payload shape (check `ctx.event.subscribe` wildcard or v2.6.5 event name such as `session.compacted` / `session.compaction.ended` and nested `sessionID` / `sessionId` / `session.id` fields) so `/compact` reliably calls `rearmRulesCompactAdvice(sessionId)`
  - **UPDATE:** run `pnpm tsx .bkit/core/engine/cli.ts upgrade` to refresh `.opencode/plugin/bkit-guardrails.js`, `.opencode/plugin/bkit-gateguard.js`, and `.opencode/plugin/bkit-rules.js`, and verify `/compact` live in OpenCode `v2.6.5`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `session-rules-advisory.integration.test.ts` passes and live `/compact` in OpenCode `v2.6.5` emits `RULES_COMPACT_ADVISORY` on the next tool call
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events` fails for the v2.6.5 event name/payload shape
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Verified not needed (`sed -i`):** `sed -i ''` on `src/example.ts` failed only on `bkit 6.3.0` in the scratch consumer and already triggers the shell-edit hold cleanly on current `dev` (reproduced in Node on 2026-12-20).
- **Default for `pluginProjectRoot`:** derive from `path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")` (since the installed plugin lives at `<repo>/.opencode/plugin/*.js`), preferring `input.workdir` or `event?.directory` or `ctx?.directory` when provided so linked worktrees keep their own working directory.

### Breaking Changes & Naming

- No breaking changes for consumers; `bkit upgrade` refreshes `.opencode/plugin/*.js`.
- **Sensitive-file changes (PENDING owner approval at build pause):**
  - `.bkit/core/.opencode/plugin/bkit-guardrails.js` (read path key + project `cwd` resolution)
  - `.bkit/core/.opencode/plugin/bkit-gateguard.js` (project `cwd` resolution)
  - `.bkit/core/.opencode/plugin/bkit-rules.js` (v2.6.5 compaction event subscription)
  - Generated mirrors refreshed via `bkit upgrade` (`.opencode/plugin/bkit-*.js`)

### Smallest fix

Add `input.path` fallback in `guardRead`, pass a derived project `cwd` in both `bkit-guardrails.js` and `bkit-gateguard.js`, and fix the compaction event listener in `bkit-rules.js`.

### How it was found

Observed live during the [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) OpenCode `v2.6.5` field tests on 2026-12-20 and reproduced directly against current `dev` plugins in Node (`guardRead` allowed `{ path: ".env" }`; under `process.chdir(os.homedir())`, `webfetch https://github.com` threw off-list, `write tmp/...` emitted GateGuard checklist, and `write ../outside` bypassed `refuseEditTier`).

### References

- #1282 — Ship aligned smooth-run host settings across all five hosts ([comment 7878688183](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878688183), [comment 7878897406](https://github.com/cbartens/bkit/issues/1282#issuecomment-7878897406))
- #1101 — Area: Agent permissions and tool safety

## Issue comment — posted 2026-12-20T22:25:03.000Z

Plan revision for `docs/plans/202612/1288-opencode-v2-plugins-plan.md` (branch `feat/1288-opencode-v2-plugins`), after the owner's answer "Approve both", relayed by the v6.4 run manager on 2026-12-21.

Changed items:

- **Sensitive-file changes:** was `None`; now an APPROVED entry naming the three OpenCode plugin guards in `.bkit/core/.opencode/plugin/` (`bkit-guardrails.js`, `bkit-gateguard.js`, `bkit-rules.js`), their `.opencode/plugin/` mirrors and `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`, each with its change, quoting the owner. No box is ticked on the owner's behalf.
- **Q1 (consumer migration):** answered A (ship the migration).
- **New Task 5:** retire the 6.3.0 and pre-fix dev drivers of the three OpenCode plugins in `RETIRED_DRIVER_HASHES`, so `bkit upgrade` replaces an unedited installed copy whole. Adds a row to `docs/migrations.md` and a test-first test in `.bkit/core/engine/install/write.test.ts`. The existing "no retired hash matches the driver of the template bkit ships today" test keeps it idempotent. In this repo it rewrites 1 file: `.opencode/plugin/bkit-rules.js`.
- **Task 4:** the hand sync of the driver text in `.opencode/plugin/bkit-guardrails.js` and `bkit-gateguard.js` is now explicit, because both copies have drifted from their sources and match no retired hash.
- **Smallest fix, Files and Derived Test Matrix:** updated to match (one new matrix row for Task 5).

### Dropped

- Out of Scope row "Consumer migration for installed drivers": the migration is now in scope as Task 5.

Plan check after the revision: 0 problems.

## Issue comment — posted 2026-12-20T23:11:42.000Z

Plan revision 2 for `docs/plans/202612/1288-opencode-v2-plugins-plan.md`, directed by the v6.4 run manager on 2026-12-21.

Changed items:

- **New Task 6, in new group 2:** the OpenCode guardrails and gateguard plugins find their own folder without adding an import to the managed block. Group 1 added `import { fileURLToPath } from "node:url"` inside `bkit:start` / `bkit:end`. An installed copy that keeps its own edited driver text and already imports `fileURLToPath` then gets the import twice after `bkit upgrade`, and the plugin fails to load. The test-first test in `.bkit/core/engine/install/write.test.ts` upgrades a 6.3.0-shape copy and an edited copy that imports `fileURLToPath`, then imports each result. The bug is recorded in `docs/failures.jsonl` as `opencode-managed-block-import-collides-with-edited-driver` until Task 6 closes it.
- **Derived Test Matrix:** one new row for Task 6.
- **Architecture & Component Changes:** the guardrails and gateguard entries no longer list a `fileURLToPath` import in the managed block.

No task was renumbered or dropped. Plan check after the revision: 0 problems.

## Plan — docs/plans/202612/1288-opencode-v2-plugins-plan.md — last committed 2026-12-20T23:28:20.000Z

# OpenCode v2 plugins: read path, repo cwd and compaction Implementation Plan

## Context

Three defects in bkit's OpenCode plugin drivers under `opencode serve --service` (OpenCode v2.6.5): `guardRead` ignores the v2 `input.path` key, the detached server's `process.cwd()` breaks repo-relative checks in `bkit-guardrails.js` and `bkit-gateguard.js`, and `bkit-rules.js` never re-arms the post-compaction advisory after `/compact`. Issue: [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288). Found during [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282).

**Related Issues:**

- #1288 — OpenCode v2 plugins miss read path, repo cwd and compaction — https://github.com/cbartens/bkit/issues/1288
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282
- #1101 — Area: Agent permissions and tool safety

---

## Acceptance Scenario

### Narrative

An agent on OpenCode v2.6.5 under the background server gets the same protection as on every other host: a `read` of `.env` or a `*.pem` key is held or denied, `webfetch` and `write` checks find the repository's own files, and after `/compact` the next tool result carries the rules-read advisory again.

### Success Criteria

- `guardRead` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` reads `input.path ?? input.filePath ?? input.file_path`, holding `read` on `.env` once and hard-denying `read` on `*.pem` under both OpenCode v2 (`{ path }`) and v1 (`{ filePath }`) payloads.
- Both `bkit-guardrails.js` and `bkit-gateguard.js` resolve the project root (explicit `input.workdir` first, then the event or setup directory, then the plugin file's own location two levels up) and pass it as `cwd`, so with `process.cwd() === os.homedir()`: `webfetch https://github.com` is allowed on the first call using the repo's `.bkit/allowlist.json`; `write tmp/<file>` emits no GateGuard checklist; `write ../<file>` outside the repo is held once by `refuseEditTier`.
- `bkit-rules.js` re-arms the post-compaction rules-read advisory on OpenCode v2.6.5 `/compact` (against v2.6.5's real event name and payload shape, with unit coverage).
- `bkit upgrade` refreshes the `.opencode/plugin/*.js` mirrors cleanly, and `pnpm build` runs clean.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| OpenCode v2 `read` tool called with `{ path: ".env" }` under detached daemon (`process.cwd() !== repoRoot`) | Refused once on 1st call by `bkit-guardrails.js`, runs on identical retry, logged in `<git-common>/bkit-outbox/guard/retries.jsonl` |
| OpenCode v1 `read` tool called with `{ filePath: "probe.pem" }` | Still hard-denied every time (backwards-compatible with v1 key) |
| `webfetch` to allowlisted `https://github.com` vs off-list `https://example.com` when `process.cwd() === os.homedir()` | `github.com` allowed immediately; `example.com` refused once then allowed on retry |
| `write` to `tmp/probe.txt` vs `../sibling.txt` when `process.cwd() === os.homedir()` | `tmp/probe.txt` gets no GateGuard checklist; `../sibling.txt` is held once by `refuseEditTier` |
| `shell` tool passes explicit `input.workdir` (e.g. a linked worktree) | Explicit `input.workdir` takes precedence over the plugin's derived repo root |
| `/compact` runs in OpenCode `v2.6.5` and then the agent makes a tool call | Next deliverable tool result appends `RULES_COMPACT_ADVISORY` once for that session |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit-guardrails.js` refuses `.env` once and denies `probe.pem` for both OpenCode v2 `{ path }` and v1 `{ filePath }` payloads | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-guardrails.js` allows allowlisted `webfetch https://github.com` and holds off-list `https://example.com` when `process.cwd()` is outside the repo | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-guardrails.js` lets an explicit shell `input.workdir` win over the derived project root when `process.cwd()` is outside the repo | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| `bkit-gateguard.js` skips `tmp/` checklist and holds outside-repo `write` once when `process.cwd()` is outside the repo | Unit | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 2 |
| `bkit-rules.js` re-arms `RULES_COMPACT_ADVISORY` on OpenCode `v2.6.5` compaction event payload shapes | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 3 |
| Upgrade replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |
| Upgraded OpenCode guardrails and gateguard plugins load from a 6.3.0 driver and from an edited driver that imports `fileURLToPath` | Unit | `.bkit/core/engine/install/write.test.ts` | 6 |

### Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## Breaking Changes & Naming Review

No breaking changes for consumers and no new names. `bkit upgrade` refreshes the managed block of `.opencode/plugin/*.js`.

The three OpenCode plugin guards and their mirrors are agent guards, so they are sensitive files. The owner approved the changes below on 2026-12-21, relayed by the manager of the v6.4 managed run, in his own words: "Approve both" (answering "Do you approve the three guard-file changes for #1288, and should it ship the migration?").

**Sensitive-file changes:** APPROVED by the owner (via manager, 2026-12-21): "Approve both"

- `.bkit/core/.opencode/plugin/bkit-guardrails.js`: `guardRead` reads `input.path ?? input.filePath ?? input.file_path`; `guardRead`, `guardFetch` and the shell branch pass a derived project root (`workdir`, else the event or setup directory, else the plugin file's location two levels up) as `cwd` instead of `process.cwd()`.
- `.bkit/core/.opencode/plugin/bkit-gateguard.js`: `refuseEditTier`, `advisoryFor`, `denyFirstTouch`, `bkitGateguard` and `snapshotNewFile` pass the same derived project root to `editTierGate`, `prepareAdvice`, `firstTouchAdvice` and the new-file existence check.
- `.bkit/core/.opencode/plugin/bkit-rules.js`: `setup` subscribes with `ctx.event.subscribe({ types: ["session.compaction.ended"] })` and re-arms the post-compaction advisory from each stream event's `data.sessionID`.
- `.opencode/plugin/bkit-guardrails.js`, `.opencode/plugin/bkit-gateguard.js`, `.opencode/plugin/bkit-rules.js`: refreshed to match the sources, including a hand sync of the driver text outside `// bkit:start` / `// bkit:end` in `bkit-guardrails.js` and `bkit-gateguard.js`, which have drifted from their sources.
- `.bkit/core/engine/install/write.ts`: `RETIRED_DRIVER_HASHES` gains the 6.3.0 and pre-fix dev driver hashes of the three OpenCode plugins (Task 5).

### Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## Open Questions & Assumptions

- **Assumption [check this first]:** In OpenCode v2.6.5 the plugin `setup(ctx)` object has `ctx.event.subscribe({ types: [...] })` (an options object, not a name plus callback), which returns a stream the plugin reads with `for await`, and each compaction event looks like `{ type: "session.compaction.ended", data: { sessionID, ... } }`. Source: strings in the installed `opencode` binary (`event:{subscribe:(a)=>X(e.event.subscribe({types:a?.types})...` and `e.data.sessionID` in its own compaction handlers); the shipped plugin typings in `~/.opencode/node_modules` are 1.16.2 and do not describe it. The current `bkit-rules.js` calls `subscribe("session.compaction.ended", callback)`, which passes no `types`, so no callback ever fires. → If the shape differs, Task 3's live check fails and the subscription must be corrected before the build lands.
- **Assumption:** The v2.6.5 `setup(ctx)` carries the project folder as `ctx.location.directory` (the issue calls it `ctx.directory`), the v1 `server(input)` carries `input.directory`, and the v2 before/after hook events carry no directory. The plan reads `ctx.directory ?? ctx.location.directory` and `event.directory` when present, then falls back to the plugin file location (`<repo>/.opencode/plugin/*.js`, two levels up). → If a host passes none, the file-location fallback decides, which is right for the shipped layout and wrong only for a plugin installed outside the repo.
- **Q1 — Driver migration for installed consumers:** The root-passing code in `bkit-gateguard.js` and the subscription code in `bkit-rules.js` sit outside the `bkit:start` / `bkit:end` markers (the driver), so `bkit upgrade` replaces them only through a `RETIRED_DRIVER_HASHES` entry (`docs/migrations.md`, `.bkit/core/engine/install/write.ts`). → Owner decides.
  - A) Ship a retired-driver migration for all three drivers — consumers get the fix on upgrade; costs a hash entry, a `docs/migrations.md` row and tests, and rewrites exactly the files whose driver is byte-identical to today's.
  - B) No migration; the managed-block parts (including the project-root default in `bkit-guardrails.js`) reach consumers, the driver parts reach only new installs and this repo's mirrors — no extra code; consumers with an installed driver stay on the old subscription and root until they reinstall.
  - Recommended: A) — `Quality code out` and `Build on the host` favour the fix reaching existing installs; `bkit migrations` rule needs the owner's confirmation first.
  - **Answered: A** by the owner (via manager, 2026-12-21): "Approve both". Task 5 builds the migration. In this repo today it rewrites 1 file: `.opencode/plugin/bkit-rules.js`, whose driver is the 6.3.0 driver. The `bkit-gateguard.js` and `bkit-guardrails.js` mirrors match neither hash, so they are hand-synced in Task 4 instead.

### Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (taken):** Add `input.path` fallback in `guardRead`, pass a derived project `cwd` in both `bkit-guardrails.js` and `bkit-gateguard.js`, fix the compaction event listener in `bkit-rules.js`, and retire the old drivers so installed consumers get the fix on upgrade (Q1 answered A). It leaves out any change to `bkit-readguard.js` (already reads both keys). The plan takes it (`Scope discipline`).
- **Rejected:** `process.chdir(projectRoot)` inside the daemon — it changes the working directory for every other plugin and tool in the shared server, which breaks `Agents mean well` safe operation more than passing `cwd` explicitly.
- **Rejected:** Listening to every event with a wildcard `subscribe()` — it sends every event to the plugin and never filters by session; the `types` filter is the narrow form (`Fewer tokens`, `Checks over instructions`).
- **Recommendation for a later phase:** `bkit-readguard.js` already reads `path ?? filePath ?? file_path` but may share the cwd issue; check it in a follow-up (`Decision order` step: scope discipline; goal: `Quality code out`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `sed -i ''` shell-edit hold | `Exempt`: verified working on current `dev` (reproduced in Node on 2026-12-20), nothing to fix | none |
| `bkit-readguard.js` changes | `Exempt`: already supports both `path` and `filePath`; the issue does not ask for a change | follow-up if the same cwd issue shows |

## Security & Privacy

- [ ] **Guard change:** a path-key and project-root change to agent guards only; no new route, secret, input or PII. Fail-open behaviour of every plugin is kept: errors other than the plugin's own refusal are swallowed.

None else — no new routes, DB writes, secrets, or user input.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — file placement of mirrors | `docs/architecture.md` § File placement, § Consumer Integration Model (`.opencode/` is the OpenCode host dir) | covered | None |
| technology | `docs/technology.md` | yes — host adaptation | `docs/technology.md` § Execution Hosts, § Conventions | covered | None |
| security | `docs/security.md` | yes — guard behaviour | `docs/security.md` § Trust boundaries (host hooks), § Shell-Edit Inspection (GateGuard hooks) | covered | None; no rule changes, only which directory the guards read |
| testing | `docs/testing.md` | yes — new tests in three files | `docs/testing.md` § Test first, § Repository test patterns, file rows for `gateguard-opencode.test.ts`, `guardrails-parity.integration.test.ts`, `session-rules-advisory.integration.test.ts` | covered | Update the three file rows and the OpenCode rows in the host table (Task 4) |
| providers (host docs) | `.bkit/core/.bkit/providers.md` | yes — compaction row | `.bkit/core/.bkit/providers.md` § After a compaction (line 430), ReadGuard table (line 567) | partial | Both lines still say "On OpenCode 2.6.5 no advisory follows `/compact`"; Task 4 rewrites them |
| data-schema, design, observability, deployments, noise, setup | — | no — no DB, UI, logging, release or setup change | none | none | None |

Task 4 carries each doc update.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Read the v2 `path` key in the read guard | `.bkit/core/.opencode/plugin/bkit-guardrails.js` | `rg -n "filePath\|input.path" .bkit/core/.opencode/plugin/`; read `bkit-readguard.js` and `gateguard*` key handling; `classifyRead` in `.bkit/core/hooks/guardrails-read.js`; `docs/capabilities.md` | `bkit-gateguard.js` `gateGuardFilePath` (`path ?? filePath ?? file_path`) — same extraction, in a sibling plugin | EXTEND | Add the same three-key extraction to `guardRead`; no shared helper exists across plugin files, and each plugin is a standalone module |
| Project root for guardrails (`hookContext` cwd, hold key, retry log cwd) | `.bkit/core/.opencode/plugin/bkit-guardrails.js` | `rg -n "process.cwd\|hookContext\|workdir" .bkit/core/.opencode/plugin/ .bkit/core/hooks/guardrails-cmd.js .bkit/core/hooks/guardrails-context.js`; `hookContext({ cwd })` already takes a `cwd` | `bkitGuardrails` shell branch already passes `workdir` as `cwd` — the pattern to extend to `read` and `webfetch` | EXTEND | Generalise the shell branch's `workdir` to "workdir, else the project root" and use it in `guardRead`, `guardFetch` and the hold key |
| Project root for GateGuard (`editTierGate`, `prepareAdvice`, `firstTouchAdvice`, new-file snapshot) | `.bkit/core/.opencode/plugin/bkit-gateguard.js` | `rg -n "cwd" .bkit/core/hooks/gateguard-engine.js`; read `prepareAdvice`, `editTierGate`, `firstTouchAdvice`, `isScratchPath` | The engine functions already take a `cwd` parameter; the plugin never passes it | EXTEND | Pass the project root through `refuseEditTier`, `advisoryFor`, `denyFirstTouch`, `bkitGateguard` and resolve the new-file snapshot against it; no engine change |
| Post-compaction re-arm on v2.6.5 | `.bkit/core/.opencode/plugin/bkit-rules.js` | `rg -n "compaction\|compacted" .bkit/core .bkit/core/.bkit docs/migrations.md`; strings of the installed `opencode` v2.6.5 binary for `session.compaction.ended` and `event.subscribe`; `rearmRulesCompactAdvice` in `.bkit/core/hooks/session-rules-advisory.js` | The existing subscription block in `setup(ctx)` and `rearmRulesCompactAdvice` | EXTEND | Replace the `subscribe(name, callback)` call with the `subscribe({ types })` stream form; the re-arm function is unchanged |
| Test helper for the v2 compaction mock | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Read `setupV2WithEvents` and its five call sites | `setupV2WithEvents` mocks `subscribe(name, cb)` | EXTEND | Rewrite the mock to the v2.6.5 stream shape so every caller drives the real subscription |
| Docs for host behaviour and test rows | `.bkit/core/.bkit/providers.md`, `docs/testing.md` | `rg -n "2.6.5" .bkit/core/.bkit/providers.md`; `rg -n "gateguard-opencode\|guardrails-parity\|session-rules-advisory" docs/testing.md` | Existing rows and lines | EXTEND | Rewrite the stale lines; no new doc |

## Architecture & Component Changes

**Ledger rows:** None

### OpenCode plugins

#### [MODIFY] `.bkit/core/.opencode/plugin/bkit-guardrails.js`

- **Existence Check:** the file exists (219 lines).
- Inside the managed block: add `PLUGIN_PROJECT_ROOT`, derived from `import.meta.url` with no new import (Task 6), so an edited driver that declares `fileURLToPath` still loads after upgrade; `guardRead` extracts `input.path ?? input.filePath ?? input.file_path` and builds `hookContext({ cwd: root })`; `guardFetch` and the shell branch use `workdir ?? root` for `hookContext`, the hold key and the retry-log `cwd`; `bkitGuardrails(toolName, args, sessionID, projectRoot)` takes the driver's directory as an optional fourth argument.
- Driver: `setup(ctx)` and `server(input)` remember `ctx.directory ?? ctx.location.directory` / `input.directory`; the before hooks pass `event?.directory ?? remembered directory`.

#### [MODIFY] `.bkit/core/.opencode/plugin/bkit-gateguard.js`

- **Existence Check:** the file exists (311 lines).
- Inside the managed block: `PLUGIN_PROJECT_ROOT` derived as in the guardrails plugin with no new import (Task 6), and `bkitGateguard(tool, file, session, isNew, cwd)` passing `cwd` to `firstTouchAdvice`; the "does this path exist" test resolves a relative path against that `cwd`.
- Driver: `refuseEditTier`, `denyFirstTouch`, `advisoryFor` and `snapshotNewFile` take the project root and pass it to `editTierGate` / `prepareAdvice` / existence checks; `setup(ctx)` and `server(input)` remember the directory as in the guardrails plugin.

#### [MODIFY] `.bkit/core/.opencode/plugin/bkit-rules.js`

- **Existence Check:** the file exists (119 lines).
- Driver `setup(ctx)`: subscribe with `ctx.event.subscribe({ types: ["session.compaction.ended"] })`, read the returned stream in a background loop that is not awaited (so `setup` returns), take the session id from `ev.data.sessionID` (with `ev.properties.sessionID` and `ev.sessionID` kept as readers of the 1.x-style shapes), skip events whose `type` is another name, and swallow every error.

#### [MODIFY] `.opencode/plugin/bkit-guardrails.js`, `.opencode/plugin/bkit-gateguard.js`, `.opencode/plugin/bkit-rules.js`

- Generated mirrors; refreshed by `bkit upgrade` (Task 4). The managed block follows on its own. The driver text outside the markers of `bkit-guardrails.js` and `bkit-gateguard.js` has drifted from its source and is hand-synced; `bkit-rules.js` is replaced whole by the Task 5 migration or hand-synced the same way.

### Install engine

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** `RETIRED_DRIVER_HASHES` exists and already holds `.opencode/plugin/bkit-guardrails.js` (6.2.0) and `.opencode/plugin/bkit-rules.js` (6.1.0-6.2.0) entries.
- Add the driver sha256 of the 6.3.0 release and of pre-fix `dev` for each OpenCode plugin: `bkit-guardrails.js` `92942053f5836e85f0232fd1bc6ed1a5c796362f3f7d897ed087532ca1b5299a` (6.3.0) and `32893089c0b24793c0344e2d09b5a306e68044137476def8f80e7158cdc7efb3` (dev); `bkit-gateguard.js` `16e49cd01b7404e27a3308f664fbf8a24d17249cb505daccfbab4a2c05143613` (6.3.0 and dev); `bkit-rules.js` `b52025ac130e9267b129244a71d8658b8aedb3f45b32abfc6dc02c3654759d2e` (6.3.0) and `6b481eb5e296f6f713d60d7a58505f418f073518740a77a095893524e4f4c51d` (dev). These are `driverText` hashes of the source files; confirm each against a rendered install of that version before relying on it.

#### [MODIFY] `docs/migrations.md`

- One row: retired OpenCode guardrails, gateguard and rules drivers (6.3.0 and pre-fix dev) replaced whole on install / upgrade.

### Docs

#### [MODIFY] `.bkit/core/.bkit/providers.md` and `docs/testing.md`

- Rewrite the OpenCode compaction lines and refresh the three test-file rows (Task 4).

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | § After a compaction and the ReadGuard table: OpenCode 2.6.5 re-arms through the `{ types }` stream; the "no advisory follows `/compact`" sentence goes |
| `docs/testing.md` | Rows for `gateguard-opencode.test.ts`, `guardrails-parity.integration.test.ts` and `session-rules-advisory.integration.test.ts`, and the OpenCode rows of the host table: detached-server cwd and the v2 `path` key |
| `docs/migrations.md` | New row for the retired 6.3.0 and pre-fix dev OpenCode drivers (Task 5) |

## Rollback Strategy

Code-only — `git revert` sufficient. A consumer that already upgraded gets the old managed block back on its next `bkit upgrade`.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Fix OpenCode v2 read path, detached-daemon cwd and compaction re-arm

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Support OpenCode v2 `input.path` and a derived project root in `bkit-guardrails.js`
  - **UPDATE:** `guardRead` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: read `input.path ?? input.filePath ?? input.file_path` and build `hookContext({ cwd: root })`
  - **UPDATE:** `guardFetch` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: use `workdir ?? projectRoot` for `hookContext`, the hold key and the retry-log `cwd` instead of `process.cwd()`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: add an optional `projectRoot` fourth argument and use `workdir ?? projectRoot` in the shell branch
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: managed-block `fileURLToPath` import and `PLUGIN_PROJECT_ROOT` from `import.meta.url` (`../..`)
  - **UPDATE:** `setup` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: remember `ctx.directory ?? ctx.location.directory`; `bkitGuardrailsBeforeV2` passes `event?.directory ?? remembered directory`
  - **UPDATE:** `server` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: remember `input.directory`; `bkitGuardrailsBeforeV1` passes it on
  - **READ:** `readVerdict` in `.bkit/core/hooks/guardrails-read.js`: the read verdict contract
  - **READ:** `hookContext` in `.bkit/core/hooks/guardrails-cmd.js`: how `cwd` becomes the allowlist search dirs
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: add the three tests below; drive the plugin from a child Node process whose `cwd` is an empty folder outside the repo, with the plugin rendered at `<GENERATED>/.opencode/plugin/` for the file-location fallback
  - **DONE WHEN:** `bkitGuardrails` reads the three keys and no `process.cwd()` is left in `guardFetch` or the shell branch's hold key; the three tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardRead handles v2 path key for .env and private keys` fails on `{ path: ".env" }` and `{ path: "probe.pem" }` being allowed
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode guardFetch resolves repo allowlist when process.cwd is outside the repo` fails on `https://github.com` being held as off-list
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `opencode shell workdir takes precedence over the derived project root` fails on a command in a linked-worktree `workdir` being judged against the plugin's own repo

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Derive the project root in `bkit-gateguard.js` so the `tmp/` skip and the outside-repo hold work under a detached server
  - **UPDATE:** `bkitGateguard` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: take a `cwd` argument, pass it to `firstTouchAdvice`, and resolve the new-file existence test against it
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-gateguard.js`: managed-block `fileURLToPath` import and `PLUGIN_PROJECT_ROOT` from `import.meta.url` (`../..`)
  - **UPDATE:** `refuseEditTier` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: pass the root to `editTierGate`
  - **UPDATE:** `advisoryFor` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: pass the root to `prepareAdvice`
  - **UPDATE:** `denyFirstTouch` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: pass the root to `bkitGateguard`
  - **UPDATE:** `snapshotNewFile` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: resolve a relative path against the root
  - **UPDATE:** `setup` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: remember `ctx.directory ?? ctx.location.directory`; the V2 hooks resolve the root as `event?.directory ?? remembered directory ?? PLUGIN_PROJECT_ROOT`
  - **UPDATE:** `server` in `.bkit/core/.opencode/plugin/bkit-gateguard.js`: remember `input.directory`; the V1 hooks resolve the root the same way
  - **READ:** `editTierGate` in `.bkit/core/hooks/gateguard-engine.js`: its `cwd` parameter
  - **READ:** `prepareAdvice` in `.bkit/core/hooks/gateguard-engine.js`: its `cwd` parameter
  - **UPDATE:** `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts`: add the test below; run the hooks in a child Node process whose `cwd` is outside the repo
  - **DONE WHEN:** the test passes with `process.cwd()` outside the repo, and every existing test in the file still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` fails on `tmp/probe.txt` getting a checklist and `../sibling.txt` being allowed

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Re-arm the post-compaction advisory on OpenCode v2.6.5 in `bkit-rules.js`
  - **UPDATE:** `setup` in `.bkit/core/.opencode/plugin/bkit-rules.js`: subscribe with `ctx.event.subscribe({ types: ["session.compaction.ended"] })`, read the stream in a non-awaited background loop, take the session id from `ev.data.sessionID`, and fail open on every error
  - **UPDATE:** `setupV2WithEvents` in `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: mock `subscribe({ types })` as a stream and make each `compactListeners` entry push a v2.6.5-shaped `{ type, data: { sessionID } }` event; adapt the call sites that call `listener({ sessionID })`
  - **READ:** `rearmRulesCompactAdvice` in `.bkit/core/hooks/session-rules-advisory.js`: the re-arm function the loop calls
  - **DONE WHEN:** the new test and the four listed tests pass, and `setup` returns without waiting for the stream
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events` fails on no advisory following a `{ type: "session.compaction.ended", data: { sessionID } }` event
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended` fails on the 2.x half, now driven through the stream mock, getting no compact advisory
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `delivers compact advisory once when an existing session state file cannot be overwritten` fails on the stream-driven event not re-arming the second session
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks` fails on the stream-driven event not re-arming, so the compact advisory is never delivered

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Update the docs and refresh the mirrors
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § After a compaction (the OpenCode bullet) and the ReadGuard table row for OpenCode now say 2.6.5 re-arms through the `{ types }` stream; drop "On OpenCode 2.6.5 no advisory follows `/compact`"
  - **UPDATE:** `docs/testing.md`: the file rows for `gateguard-opencode.test.ts`, `guardrails-parity.integration.test.ts` and `session-rules-advisory.integration.test.ts`, and the OpenCode rows in the host table, name the new cases
  - **UPDATE:** `.opencode/plugin/bkit-guardrails.js`: refreshed by `pnpm tsx .bkit/core/engine/cli.ts upgrade`; hand-sync the text outside `// bkit:start` / `// bkit:end`, which has drifted from its source
  - **UPDATE:** `.opencode/plugin/bkit-gateguard.js`: refreshed and hand-synced the same way
  - **UPDATE:** `.opencode/plugin/bkit-rules.js`: refreshed the same way
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `pnpm build` exits 0, `bkit check` reports no drift, the mirrors match the sources, and a live `/compact` on OpenCode v2.6.5 followed by one tool call shows `RULES_COMPACT_ADVISORY` once, recorded in the build log
  - **TEST FIRST:** n/a — docs and generated mirrors only; the behaviour tests are in Tasks 1 to 3 and the mirror gate is `bkit check`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Retire the 6.3.0 and pre-fix dev OpenCode drivers so installed consumers get the fix on upgrade
  - **UPDATE:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: add the six hashes listed under § Install engine to the `.opencode/plugin/bkit-guardrails.js`, `.opencode/plugin/bkit-gateguard.js` and `.opencode/plugin/bkit-rules.js` keys, each with a version comment
  - **UPDATE:** `docs/migrations.md`: one row for the retired OpenCode drivers, naming the three paths, the 6.3.0 and dev hashes, the replacement and `write.test.ts`
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: add the test below
  - **READ:** `hasRetiredDriver` in `.bkit/core/engine/install/write.ts`: how a driver hash triggers a whole-file replace
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the new test passes; `no retired hash matches the driver of the template bkit ships today` still passes, so a second upgrade leaves the new drivers alone (idempotent); `pnpm build` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers` fails on a seeded 6.3.0 or pre-fix dev driver being kept below `// bkit:end` after upgrade

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Keep new top-level names out of the OpenCode managed blocks

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Resolve the plugin folder without a managed-block import, so an upgraded edited driver still loads
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: drop the managed-block `import { fileURLToPath } from "node:url"`; derive the plugin folder from `import.meta.url` with no new import or other new top-level name an edited driver could also declare
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-gateguard.js`: the same change
  - **READ:** `.bkit/core/.opencode/plugin/bkit-rules.js`: confirm its managed block adds no import or top-level name that 6.3.0 lacked
  - **READ:** `writeTier2Content` in `.bkit/core/engine/install/write.ts`: an edited driver keeps its text and gets the new managed block
  - **UPDATE:** `.opencode/plugin/bkit-guardrails.js`: refresh the managed block with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.opencode/plugin/bkit-gateguard.js`: refresh the managed block the same way
  - **UPDATE:** `docs/failures.jsonl`: close the `opencode-managed-block-import-collides-with-edited-driver` row through `bkit ledgers append` once the test passes
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: add the test below
  - **DEPENDS ON:** 1, 2, 5
  - **DONE WHEN:** the new test passes; every upgraded plugin in it loads; `pnpm build` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath` fails on the upgraded `bkit-gateguard.js` or `bkit-guardrails.js` throwing on import, from a 6.3.0-shape copy or from an edited copy that imports `fileURLToPath` below `// bkit:end`

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->
