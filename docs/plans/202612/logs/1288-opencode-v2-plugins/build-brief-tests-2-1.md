# Brief: group 2 — Keep new top-level names out of the OpenCode managed blocks (tests)

Plan: OpenCode v2 plugins: read path, repo cwd and compaction Implementation Plan

## Why and what

### Context

Three defects in bkit's OpenCode plugin drivers under `opencode serve --service` (OpenCode v2.6.5): `guardRead` ignores the v2 `input.path` key, the detached server's `process.cwd()` breaks repo-relative checks in `bkit-guardrails.js` and `bkit-gateguard.js`, and `bkit-rules.js` never re-arms the post-compaction advisory after `/compact`. Issue: [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288). Found during [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282).

**Related Issues:**

- #1288 — OpenCode v2 plugins miss read path, repo cwd and compaction — https://github.com/cbartens/bkit/issues/1288
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282
- #1101 — Area: Agent permissions and tool safety

---

### Narrative

An agent on OpenCode v2.6.5 under the background server gets the same protection as on every other host: a `read` of `.env` or a `*.pem` key is held or denied, `webfetch` and `write` checks find the repository's own files, and after `/compact` the next tool result carries the rules-read advisory again.

### Success Criteria

- `guardRead` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` reads `input.path ?? input.filePath ?? input.file_path`, holding `read` on `.env` once and hard-denying `read` on `*.pem` under both OpenCode v2 (`{ path }`) and v1 (`{ filePath }`) payloads.
- Both `bkit-guardrails.js` and `bkit-gateguard.js` resolve the project root (explicit `input.workdir` first, then the event or setup directory, then the plugin file's own location two levels up) and pass it as `cwd`, so with `process.cwd() === os.homedir()`: `webfetch https://github.com` is allowed on the first call using the repo's `.bkit/allowlist.json`; `write tmp/<file>` emits no GateGuard checklist; `write ../<file>` outside the repo is held once by `refuseEditTier`.
- `bkit-rules.js` re-arms the post-compaction rules-read advisory on OpenCode v2.6.5 `/compact` (against v2.6.5's real event name and payload shape, with unit coverage).
- `bkit upgrade` refreshes the `.opencode/plugin/*.js` mirrors cleanly, and `pnpm build` runs clean.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `sed -i ''` shell-edit hold | `Exempt`: verified working on current `dev` (reproduced in Node on 2026-12-20), nothing to fix | none |
| `bkit-readguard.js` changes | `Exempt`: already supports both `path` and `filePath`; the issue does not ask for a change | follow-up if the same cwd issue shows |

### Sensitive-file changes

**Sensitive-file changes:** APPROVED by the owner (via manager, 2026-12-21): "Approve both"

## Where it fits

- Group 1: Fix OpenCode v2 read path, detached-daemon cwd and compaction re-arm — done
  - TASK 1: Support OpenCode v2 `input.path` and a derived project root in `bkit-guardrails.js` — done
  - TASK 2: Derive the project root in `bkit-gateguard.js` so the `tmp/` skip and the outside-repo hold work under a detached server — done
  - TASK 3: Re-arm the post-compaction advisory on OpenCode v2.6.5 in `bkit-rules.js` — done
  - TASK 4: Update the docs and refresh the mirrors — done
  - TASK 5: Retire the 6.3.0 and pre-fix dev OpenCode drivers so installed consumers get the fix on upgrade — done
- Group 2: Keep new top-level names out of the OpenCode managed blocks — this group
  - TASK 6: Resolve the plugin folder without a managed-block import, so an upgraded edited driver still loads — open
  - TASK 7: Type the child environment in the Task 2 test so the project typecheck passes — done
- Group 3: Planned tests the build took over — next
  - TASK 8: Take over `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` from TASK 2 — open

## The work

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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Support OpenCode v2 `input.path` and a derived project root in `bkit-guardrails.js` — `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`
- TASK 2 (group 1, done): Derive the project root in `bkit-gateguard.js` so the `tmp/` skip and the outside-repo hold work under a detached server — `.bkit/core/.opencode/plugin/bkit-gateguard.js`, `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts`
- TASK 5 (group 1, done): Retire the 6.3.0 and pre-fix dev OpenCode drivers so installed consumers get the fix on upgrade — `.bkit/core/engine/install/write.ts`, `docs/migrations.md`, `.bkit/core/engine/install/write.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Upgrade replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |
| Upgraded OpenCode guardrails and gateguard plugins load from a 6.3.0 driver and from an edited driver that imports `fileURLToPath` | Unit | `.bkit/core/engine/install/write.test.ts` | 6 |
