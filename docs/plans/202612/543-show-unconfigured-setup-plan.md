<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS

<!-- verdict:end -->

# Host setup detection parity Implementation Plan

> [!CAUTION]
> **Purpose:** The residual implementation plan for host setup guidance and output-reader detection.
> **Rules:** Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs. Human confirmation boxes stay unchecked, except `Breaking Changes confirmed`, which the owner confirmed on 27 December 2026.

## Context

Prerequisite workstreams: None. Coordinate with #1041's shared MCP detection work already present on this branch; do not duplicate it.

The original tips system is implemented. This plan covers only the residual changes from the latest scope revision in the supplied input: tracker guidance and output-reader discovery across five hosts. The existing GitHub guidance already names all five hosts, and shared token detection deliberately excludes Antigravity plugin configuration. Preserve that contract and the existing transport. The supplied canonical plan does not exist, so there is no older plan to carry forward.

Working directory: `.worktrees/543-show-unconfigured-setup`; branch: `feat/543-show-unconfigured-setup`. Invocation: `inv-603935ba4b9ec258228c2ecec8dc5411`. Caps: 5 tasks and 25 TEST FIRST cases per group; 10 cases across 3 files per task. No workstream restriction beyond the supplied residual scope.

**Related Issues:**

- #543 — Show unconfigured setup and adoption tips at workflow close (In progress) — https://github.com/cbartens/bkit/issues/543
- #1041 — Host-neutral install and checks sit in the Claude and Cursor parts (reopened in input) — https://github.com/cbartens/bkit/issues/1041
- #1283 — Feature: Close host parity gaps and gate them pre-release (state not supplied) — https://github.com/cbartens/bkit/issues/1283

Other historical tracker references in the supplied discussion are context only; their current titles and states require the orchestrator's related-issues inventory.

## 👤 ⚠️ Acceptance Scenario

### Narrative

bkit already detects configuration and adoption gaps: `bkit install` / `bkit check` / `bkit doctor` run a detector engine (`.bkit/core/engine/checks/`) and write `.bkit/advisories.md` — pre-written `Detect:` / `Action:` items covering tracker, MCP/token, env, branch protection, CI drift, cloud, and more.

Source: issue description, Narrative / Context. This is the source's wording; its old statement that no workflow surfaces tips is superseded by the later landed-work comments.

### Success Criteria

The latest scope revision supersedes the original request to introduce a tips system. Its changed items are retained verbatim:

- **Keep all three `catalogue.ts` tip wording/detection fixes:** `tracker` (`:370`), `gh-mcp` (`:382-388`, coordinated with [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) item 3), and `bkit-output-json` (`:818`).
- **Add `OUTPUT_READER_DIRS` in `.bkit/core/engine/checks/tips/detect.ts:766`:** today `OUTPUT_READER_DIRS` scans only `[".claude/hooks", ".husky", ".github/workflows", "scripts"]`, leaving `readsBkitText` Claude-only in code even after updating the prose in `catalogue.ts:818`. Expand `OUTPUT_READER_DIRS` (and its tests in `detect.test.ts`) to scan all five hosts' hook directories: `.claude/hooks`, `.cursor/hooks`, `.codex/hooks`, `.opencode/plugin`, and `.agents/plugins/bkit/hooks`.

### Process Sketch

- **WHEN** a tracker is unconfigured → **THEN** its setup tip describes the selected hosts' setup without claiming every host receives `.mcp.json`.
- **WHEN** a Cursor hook reads a plain-text bkit reply through `jq` → **THEN** the output-reader tip identifies the missing `--json` contract.
- **WHEN** the equivalent reader lives in any of the other four hosts' hook directories → **THEN** it is detected too.
- **WHEN** the bkit call already requests JSON → **THEN** the reader does not trigger this tip.
- **WHEN** GitHub MCP is configured on a supported host → **THEN** the existing host-specific token checks and Antigravity distinction remain intact.

### Concrete Example

**Setup:** A consumer maintainer uses Cursor and has a hook that pipes a bkit call to `jq` without `--json`.

**Steps:**

1. The maintainer runs the existing tips command with other tips silenced in the scratch consumer.
2. bkit finds the hook in `.cursor/hooks/` and returns the existing `bkit-output-json` tip.
3. The maintainer adds `--json` to that call and runs the command again.

**Outcome:** The output-reader tip disappears. No new tip mechanism or token transport is introduced.

### Edge Cases

The input contains no formal Key Edge Cases table. These validation and boundary cases follow its residual scope.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A host hook reads bkit output without `--json`. | The existing detector reports its exact relative path on each of the five hosts. |
| A host hook already passes `--json`. | It is not reported. |
| Shared `.husky`, `.github/workflows` or `scripts` reader. | Existing detection remains active. |
| Host directory missing, or contains no matching reader. | No matching path and no output-reader tip. |
| Nested `node_modules` or files beyond the existing traversal depth. | Existing exclusion and depth limits remain intact. |
| GitHub MCP uses OpenCode or Codex. | Existing active-server and token logic remains intact. |
| Antigravity uses a plugin or user-global MCP file. | Preserve its existing distinction from shell-expanded token configuration; setup text points to the documented Antigravity route. |
| Tracker explicitly selected or disabled. | Existing tracker detection and opt-out remain intact; guidance uses `bkit.tracker.default`. |

### Derived Test Matrix

`Type` uses `docs/testing.md` tier names and its existing single-module filesystem-test practice. Real temporary filesystem fixtures exercise discovery; the Integration rows reach the real CLI/filesystem boundary and assert the actual tip appears then clears. Named retained checks and passing guard baselines verify existing behavior without claiming new red cases.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Tracker setup guidance covers the five host routes and uses the current opt-out key. | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 1 |
| GitHub guidance preserves the documented five-host routes and existing token contract. | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 1 |
| Output-reader guidance names all five hook directories and the shared locations. | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 1 |
| Claude discovery remains covered by `finds .claude/hooks/bkit-cloud-bootstrap.sh reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Cursor discovery is covered by `finds .cursor/hooks/bkit-reader.sh reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Codex discovery is covered by `finds .codex/hooks/bkit-reader.cjs reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| OpenCode discovery is covered by `finds .opencode/plugin/bkit-reader.js reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Antigravity discovery is covered by `finds .agents/plugins/bkit/hooks/bkit-reader.cjs reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Shared scripts discovery remains covered by `finds scripts/cleanup/bkit-disk-prune.mjs reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Workflow discovery remains covered by `finds .github/workflows/ci.yml reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Husky discovery remains covered by `finds .husky/pre-push reading bkit output without --json`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| JSON readers remain excluded by `leaves .claude/hooks/bkit-cloud-bootstrap.sh alone` and `leaves scripts/cleanup/bkit-disk-prune.mjs alone`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Unrelated commands remain excluded by `leaves .husky/pre-push alone`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Nested dependencies remain excluded by `leaves scripts/x/node_modules/y.mjs alone`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Absent host roots return no paths in the passing baseline `ignores absent output-reader roots`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| A matching file beyond the current traversal depth returns no paths in the passing baseline `ignores output readers beyond the traversal depth`. | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| Existing Claude CLI behavior fires and clears in the passing baseline `tips reports and clears the output reader for claude`. | Integration | `.bkit/core/engine/commands/tips.integration.test.ts` | 2 |
| Cursor CLI behavior fires and clears in `tips reports and clears the output reader for cursor`. | Integration | `.bkit/core/engine/commands/tips.integration.test.ts` | 2 |
| Codex CLI behavior fires and clears in `tips reports and clears the output reader for codex`. | Integration | `.bkit/core/engine/commands/tips.integration.test.ts` | 2 |
| OpenCode CLI behavior fires and clears in `tips reports and clears the output reader for opencode`. | Integration | `.bkit/core/engine/commands/tips.integration.test.ts` | 2 |
| Antigravity CLI behavior fires and clears in `tips reports and clears the output reader for antigravity`. | Integration | `.bkit/core/engine/commands/tips.integration.test.ts` | 2 |

### 👤 ✅ Human Confirmation

- [ ] Acceptance Scenario confirmed.

## 👤 ⚠️ Breaking Changes & Naming Review

None — no public signature, tip id, config schema or transport changes. The tracker guidance corrects its legacy opt-out example to the already-supported `bkit.tracker.default` shape. New test filename follows the existing commands directory and `.integration.test.ts` convention.

**Sensitive-file changes:**

- **Owner approval:** The owner approved the four changes listed here on 27 December 2026, and only these edits.
- `.bkit/core/engine/checks/tips/catalogue.ts`: rewrite only the `tracker` ask to distinguish installer-managed tracker entries for Claude (`.mcp.json`), Cursor (`.cursor/mcp.json`) and OpenCode (`.opencode/opencode.json`, preserving consumer extras) from consumer-managed Codex configuration and Antigravity's documented setup route; correct its opt-out example to `bkit.tracker.default = "none"`. Expand `bkit-output-json.steps` to list `.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.opencode/plugin/`, `.agents/plugins/bkit/hooks/` and the existing shared locations. Preserve `gh-mcp` implementation and already-correct routes.
- `.bkit/core/engine/checks/tips/detect.ts`: add `.cursor/hooks`, `.codex/hooks`, `.opencode/plugin` and `.agents/plugins/bkit/hooks` to `OUTPUT_READER_DIRS`; retain `.claude/hooks`, `.husky`, `.github/workflows`, `scripts`, traversal depth, `node_modules` exclusion and detection expressions.
- `dist/checks/tips/catalogue.js`: compiler-generated equivalent of the approved catalogue source edits, produced only with `pnpm build`.
- `dist/checks/tips/detect.js`: compiler-generated equivalent of the approved directory-list source edits, produced only with `pnpm build`.

No host settings, environment files, CI config, hook registration, installer, token transport or permission file is authorized for modification by this plan.

### 👤 ✅ Human Confirmation

- [x] Breaking Changes confirmed. _(Confirmed by owner on 2026-12-27)_

## 👤 ⚠️ Open Questions & Assumptions

- **Assumption [check this first]:** The supplied latest revision is the authoritative remaining scope. If it is wrong, the plan could rebuild already-landed work or omit a later owner requirement. Source: session prompt and scope revision at https://github.com/cbartens/bkit/issues/543#issuecomment-7856453429; Decision order step 2.
- **Assumption:** The shared GitHub checks keep their existing host-specific behavior. If this is wrong, Antigravity users can receive a token-loading instruction that cannot fix their host. Source: decision `1041-mcp-checks-read-every-host-config`, queried from the ledger; Decision order step 2.
- **Q1 — Approve the exact check-source edits [check this first]:** Should the build change the existing setup instructions and extend the scan to the remaining hosts? The owner resolves this because the files control checks and setup guidance.
  - A) Approve the two bounded source changes listed below — closes the residual parity gaps while preserving shared token behavior.
  - B) Keep the current sources — leaves the misleading tracker claim and incomplete scan in place.
  - Recommended: A — Decision order step 1 requires owner approval for sensitive files; step 3 establishes the missing paths and incorrect installer claim from the current code and host catalog. No goal overrides approval.
  - Owner answer (Owner, 27 December): A — only the tip text in `catalogue.ts` and the folder list in `detect.ts`, plus their built copies in `dist/`.

The exact edits are in `catalogue.ts` for the tracker guidance and output-reader directory list, and `detect.ts` for `OUTPUT_READER_DIRS`, as detailed in Sensitive-file changes. The existing `gh-mcp` route and token implementation stay as read-only regression coverage. The historical original Narrative is not a fresh description of the consumer experience; the owner reviews that source mismatch with the acceptance section.

### 👤 ✅ Human Confirmation

- [ ] Open Questions & Assumptions confirmed.

## Alternative Approaches & Recommendations

1. **Smallest complete approach — taken:** Follow the owner scope revision https://github.com/cbartens/bkit/issues/543#issuecomment-7856453429 and the session's residual-only instruction. Extend the existing catalogue and directory list, with current tests plus real-filesystem CLI coverage. It leaves the original tips system and shared token logic intact, gives up no safeguard or observability, and introduces no runtime component. Decision order step 2 follows the owner scope; step 3 confirms what remains in the current code.
2. **Rebuild MCP detection or generalize all setup tips — rejected:** The shared reader already covers current repo-local host shapes. Another implementation duplicates the same contract and exceeds scope. Decision order step 1 eliminates scope expansion; step 2 preserves the recorded Antigravity decision.
3. **Prose-only fix — rejected:** It leaves four host directories undiscoverable and fails the latest scope revision. Decision order step 1 eliminates the incomplete outcome.

No new architecture or technology decision is introduced. Existing decisions are cited, not rewritten as new decisions.

## Out of Scope

The issue's Non-goals are copied word for word. They are explicit exclusions, not work silently parked from the runbook.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Replacing `.bkit/advisories.md` or the `install` / `check` / `doctor` detectors. | Exempt — owner scope keeps the existing system. | A separate owner-scoped redesign; deferral `543-oos-replace-advisories`. |
| Gating anything — `bkit tips` exits 0 always. | Exempt — parity does not make tips a gate. | A separate owner decision; deferral `543-oos-tip-gating`. |
| Detecting cloud/dashboard state beyond the local artifact (see Detection). | Exempt — local detection only. | A separate boundary design and live-test plan; deferral `543-oos-cloud-state`. |

## Suggested Scope Expansion

Candidates only; none joins the runbook without a human scope decision. Ledger inventory used matching keys/summaries; it is not a claim to have audited every row.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Codex consumers using an alternative token variable receive a `BKIT_GH_TOKEN` advisory. | `docs/deferrals.jsonl`, `1041-host-neutral-install-challenge-low-bkit-core-engine-checks-after-auth-ts-40-7879085e` (OPEN) | Shared GitHub token checks | Keep deferred; changing credential semantics exceeds the explicit preservation scope. |
| Automatic Codex and Antigravity tracker MCP installation. | `1041-codex-antigravity-tracker-mcp-install` (TRIAGED), `1123-bkit-install-no-auto-write-codex-or-antigravity-mcp-config` (OPEN) | Tracker setup wording | Keep deferred; describe the current manual routes accurately. |
| Antigravity global board-sync detection and header guidance. | `1041-board-sync-toolset-reads-no-antigravity-global-config`, `1041-trackers-md-antigravity-board-sync-header-global-path` (OPEN) | Shared MCP surfaces | Keep deferred; no board-sync changes here. |
| Antigravity user-level plugin enable overrides and empty URL fallback. | `1123-antigravity-user-config-json-plugin-enabled-override`, `1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-detect-ts-146` (OPEN) | `detect.ts` MCP readers | Keep deferred; independent MCP semantics. |
| Existing project-goal and pre-push tip false positives. | `1011-rules-ship-project-challenge-low-bkit-core-engine-checks-tips-detect-ts-242`, `1011-rules-ship-project-challenge-low-bkit-core-engine-checks-tips-detect-ts-244`, `922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-475`, `922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-480` (OPEN) | Same catalogue/detector modules | Keep deferred; unrelated tip behaviors. |
| Wider host-parity work. | #1041 and #1283 | Host settings and shared checks | Coordinate current paths and preserve their decisions; do not broaden this run. |
| Manage-start host-readiness tips. | #1279; `plan-related-issues.md:582` | `catalogue.ts`, catalogue tests and tips command | Coordinate shared edits; keep its new workflow context outside this residual plan. |
| Smooth-run host settings and missing Codex tracker-table detection. | #1282; `plan-related-issues.md:733`, lines 875–884 | Both edited tip modules and their tests | Coordinate shared files; retain its independent settings and approval scope. |
| Antigravity compaction guidance. | #1132; `plan-related-issues.md:2885` | `catalogue.ts` and host catalog | Check remaining work against supplied compaction decisions before considering expansion; keep it outside tracker/output-reader work. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. Existing filesystem inputs stay local and existing traversal rules remain intact. Tests use isolated temporary directories and dummy values; they do not read the real user-global Antigravity config or print credentials. Existing token transport, plugin exclusions and pre-push token suppression remain unchanged. Consult `docs/security.md` § Trust boundaries and § Secrets.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and the existing installed local tools are accessible. No dependency or lockfile edit is planned; the build's existing frozen-install gate verifies synchronization.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` ran and exited 1 listing 10 packages. Installed → latest: coverage-v8 5.1.0 → 5.1.2; oxlint-tsgolint 7.0.2006 → 7.0.2009; tsx 4.23.15 → 4.23.16; vitest 5.1.0 → 5.1.2; lint-staged 17.6.0 → 17.7.0; oxlint 1.92.0 → 1.97.0; prettier 3.9.10 → 3.10.3; @types/node 24.19.2 → 26.6.12; cross-spawn 7.1.2 → 8.0.0; vite 6.4.6 → 8.4.2. None is a demonstrated blocker for this scope. No upgrade is part of the plan.
- [x] **Toolchain:** Node v24.22.0, pnpm 10.34.9, TypeScript 7.0.2, Git 2.56.0 and gh 2.102.0 are present. Node meets `>=24`; pnpm matches the manifest. Local bkit executes; its unsupported `--version` returned `[bkit] Unknown flag: --version. Run \`bkit help\` for usage.` Package version is 6.3.0. No backend CLI version pairing is introduced.
- [x] **Existing-Solution Search:** See Reuse Inventory.
- [x] **User Context:** Exact worktree paths and branch verified. Superseded canonical plan is absent. No credentials or user-global file contents were read.
- [x] **Project Context:** Queried decisions `1041-mcp-checks-read-every-host-config` and `1123-antigravity-mcp-detection-and-env-isolated-global-path`; queried knowledge `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`. The bounded ledger text inventory covered matching keys and summaries, not every ledger row.
- [x] **Project Documents:** Four mandatory topics assessed and applicable sections read; see Documentation Consultation.
- [ ] **Prerequisite Plans:** None must finish first; #1041 shared reader is present. The owner approved the exact sensitive edits on 27 December 2026 (`Sensitive-file changes`).

### Conditional

- **Secrets & Env Vars:** Not applicable. No new credentials, secret reads, writes or service-account roles.
- **Schema State:** Not applicable. No database or persistent schema changes.
- [x] **Architecture & UI:** Existing CLI modules and colocated test placement confirmed; no UI.
- **Observability:** Not applicable. No new logs, audit tables or traces; the existing tip is the user-visible diagnostic.
- **Deployments & Setup:** Existing local setup guidance is relevant; consult the host catalog and setup guide. No release, CI, host settings, hook driver or deployment file changes.
- **Notifications:** Not applicable. No alert or toast.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** A recorded owner decision-answer row confirms review.
- [ ] **Breaking Changes confirmed:** A recorded owner decision-answer row approves the exact sensitive-file changes.
- [ ] **Open Questions confirmed:** The owner resolves Q1 and accepts the assumptions.
- [x] **Security & Privacy checked:** No new credential or remote boundary.
- [x] **Reuse Inventory complete:** Every capability has searched candidates and a decision.
- [x] **Reuse reasons:** The one new integration test file has reason (a).
- [ ] **Gate 1 — Verified:** All applicable Core and Conditional items and owner approvals are complete. Planning has not satisfied this build gate.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | System context, Package boundaries, Consumer Integration Model, File placement; re-consulted Package boundaries and Install Lifecycle for review | Covered | Reuse existing engine files and colocated tests; read the existing OpenCode installer in Task 1 to preserve tracker-entry ownership and consumer extras. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output, Conventions | Covered | Rebuild generated `dist/`; no new technology. |
| Security | `docs/security.md` | Yes | Trust boundaries, Authentication, Authorization, Input validation, Secrets / `.bkit/.env` scope | Covered | Preserve token transport and use dummy fixture values only. |
| Testing | `docs/testing.md` | Yes | Stack, Tiers this project has, Test data, Running locally, Which tier does a behaviour need?, rows for tips tests; tier rubric and fixture practice re-consulted for review | Covered | Split matrix behaviors, retain guard baselines, require named five-host source CLI coverage and five-host built checks; Task 3 extends the test inventory. |
| Setup | `docs/setup.md` | Yes | Repository setup guide re-consulted; `.bkit/providers.md` § MCP config asymmetry — GitHub tracker re-consulted, especially entry ownership | Covered | Task 1 describes Claude, Cursor and OpenCode tracker entries as installer-managed while preserving consumer extras, and Codex/Antigravity as separate setup routes; no bootstrap change. Decision order step 3 settles this fact. |
| Data schema | `docs/data-schema.md` | No — no DB or persistent format change | None | Not applicable | None. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Observability | `docs/observability.md` | No — no new log or trace | None | Not applicable | Existing tip remains the diagnostic. |
| Deployments | `docs/deployments.md` | No — no CI or release behavior changes | None | Not applicable | Existing declared gates suffice. |
| Notifications | None indexed | No — no alert or toast | `.agents/docs.md` | Not applicable | None. |

## Data Schema Integration

None — no database, migration or ledger schema changes.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

Text search: `rg -l 'OUTPUT_READER_DIRS|hasGithubMcpServer|readsBkitText' .bkit/core/engine docs/capabilities.md`, followed by capped matches in those files. Symbol lookup began with Serena; its worktree lookup was refused because the path is ignored, so worktree-local text reads supply the evidence. Framework/current-practice search used existing `SetupTip.resolve`, the Node `fs` traversal and Vitest parameterized scratch-file fixtures; no framework supplies bkit's host-specific directory registry.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Correct setup instructions | `.bkit/core/engine/checks/tips/catalogue.ts` | Capped `tracker`, `gh-mcp`, `bkit-output-json` matches; `SetupTip` and host target helpers read; `.bkit/providers.md` MCP config asymmetry | Existing three entries; correct shared `gh-mcp` routes already present | EXTEND | Modify the tracker and output-reader text; preserve the GitHub implementation. |
| Discover output readers across hosts | `.bkit/core/engine/checks/tips/detect.ts` | `readsBkitText` and `OUTPUT_READER_DIRS` references; read `filesUnder`, regexes and capabilities map | Existing bounded traversal | EXTEND | Add four directories; keep one detector. |
| Setup instruction regression checks | `.bkit/core/engine/checks/tips/catalogue.test.ts` | Read fixture helpers and existing tracker / GitHub cases | Existing catalogue tests | EXTEND | Add targeted executable setup-contract checks; keep existing token cases. |
| File discovery regression checks | `.bkit/core/engine/checks/tips/detect.test.ts` | Read `readsBkitText` parameterized positive and negative cases | Existing real temporary files | EXTEND | Extend existing cases across new directories; no parallel suite. |
| Tips command boundary test | `.bkit/core/engine/commands/tips.integration.test.ts` | `rg --files .bkit/core/engine/commands` filtered for tips and integration; read `tips.ts` and `commands/install/doctor.integration.test.ts` CLI subprocess practice | No tips CLI integration file; doctor tests cover a different verb | NEW | Reason (a): no existing tips integration candidate. This file tests the complete tips command against scratch files. |
| Record test coverage | `docs/testing.md` | Existing tips test rows and tier rubric | Existing test inventory | EXTEND | Update the detector row and register the new CLI integration file. |

## Architecture & Component Changes

**Ledger rows:** `543-oos-replace-advisories`, `543-oos-tip-gating`, `543-oos-cloud-state`.

### Database Migrations

None.

### Components

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

Exists and was read. Apply the exact guidance changes listed in Sensitive-file changes. Describe manual host routes honestly; do not claim install writes MCP files for hosts where it does not. Keep `gh-mcp` routes, predicates, ids, advisories and token checks.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.ts`

Exists and was read. Extend only `OUTPUT_READER_DIRS` with the four missing hook roots. `readsBkitText` keeps its `string[]` contract and its current callers.

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.test.ts`

Exists and was read. Cover setup instruction contracts and retain existing GitHub behavior checks.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.test.ts`

Exists and was read. Extend the existing parameterized file discovery cases without duplicating Claude/shared cases.

#### [NEW] `.bkit/core/engine/commands/tips.integration.test.ts`

Reuse Inventory reason (a): no existing tips command integration file. Spawn the real CLI against fresh temporary consumer manifests and files, silence unrelated tips through current config, and assert the output-reader tip appears before and disappears after adding `--json`. Do not mock the filesystem, detector or collector. Use existing isolated subprocess practice.

#### [MODIFY] `docs/testing.md`

Exists and applicable sections were read. Extend the existing test inventory for these behaviors.

#### [MODIFY] `dist/checks/tips/catalogue.js` and `dist/checks/tips/detect.js`

Generated equivalents of the two source changes. Build them in the same task group; do not hand-edit generated output.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — existing behavior is extended in place. Existing `readsBkitText` cases remain useful and should be extended rather than duplicated. Replace obsolete assertions of Claude-only guidance in place if encountered; no whole test file or runtime artifact is replaced or retained under deprecation.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/testing.md` | Extend the detector coverage row to name all host hook directories and add the tips CLI integration row. |

No topology, technology, schema, notification, observability or cron documentation changes. `.agents/docs.md` already indexes `docs/testing.md`; no index edit is needed. Out-of-scope ledger rows are written during planning, not by a build task.

## Rollback Strategy

Code-only — `git revert` sufficient. Revert the source, associated tests and generated distribution together. There is no migration, persistent-state rewrite or deployment ordering window. The rollback restores the prior directory coverage and guidance.

## Agent Execution Runbook

**Integration Shape:** One local branch and one reviewable change containing source, tests, documentation and generated output is sufficient. Commit sequencing is advice, not a gate. The caller owns commits and landing. This plan author stops after drafting and does not implement any task.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Finish host setup parity

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Correct setup guidance for the installed hosts.
  - **READ:** `docs/architecture.md`: existing engine and generated-file boundaries.
  - **READ:** `docs/technology.md`: TypeScript and generated distribution conventions.
  - **READ:** `docs/security.md`: preserve credential and trust boundaries.
  - **READ:** `docs/testing.md`: Unit tiers and isolated fixtures.
  - **READ:** `docs/setup.md`: local setup and environment conventions.
  - **READ:** `.bkit/providers.md`: MCP config asymmetry and current Antigravity setup route.
  - **READ:** `hasGithubMcpServer` in `.bkit/core/engine/checks/after/auth.ts`: preserve the shared host-server contract.
  - **READ:** `detectGhMcpToken` in `.bkit/core/engine/checks/after/auth.ts`: preserve the shared host-token contract.
  - **READ:** `.bkit/core/engine/install/modules/opencode.ts`: tracker-entry render and reconciliation preserve consumer extras; this installer contract settles OpenCode ownership.
  - **UPDATE:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: apply only the approved tracker ask/opt-out and output-reader steps changes listed in Sensitive-file changes; preserve existing gh-mcp behavior and routes.
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: add two setup-contract regressions and retain existing tracker firing, OpenCode/GitHub, Antigravity-route and pre-push suppression cases. Assert that Claude, Cursor and OpenCode tracker entries are installer-managed, consumer extras remain owned by the consumer, and Codex and Antigravity have their separate routes; avoid a whole prose snapshot. The shared catalogue is a high-risk surface reused by workflow-close output, installation checklists and advisories; retain existing catalogue and renderer checks in the full local gate.
  - **DEPENDS ON:** None.
  - **DONE WHEN:** The two planned setup-contract tests pass; the existing tracker firing and GitHub host/token cases pass; tracker guidance uses the current opt-out key and accurately distinguishes installer-managed paths from manual host routes; output-reader steps list all five host roots and the existing shared roots.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `tracker guidance matches host MCP ownership and current opt-out` fails on guidance claiming every host receives .mcp.json and recommending a legacy opt-out key.
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `output reader guidance covers every host hook directory` fails on the guidance omitting four supported host hook roots.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Extend output-reader discovery and exercise the real tips command.
  - **READ:** `docs/architecture.md`: colocated engine test placement.
  - **READ:** `docs/technology.md`: Node filesystem and TypeScript conventions.
  - **READ:** `docs/security.md`: local files and credential isolation.
  - **READ:** `docs/testing.md`: Unit and Integration tiers, subprocess isolation and test naming.
  - **READ:** `.bkit/core/engine/commands/tips.ts`: current command contract.
  - **READ:** `.bkit/core/engine/commands/install/doctor.integration.test.ts`: existing real CLI subprocess fixture practice.
  - **READ:** `tipsBase` in `.bkit/core/engine/checks/tips/index.ts`: real consumer-root selection.
  - **READ:** `collectTips` in `.bkit/core/engine/checks/tips/index.ts`: existing suppression flow.
  - **UPDATE:** `OUTPUT_READER_DIRS` in `.bkit/core/engine/checks/tips/detect.ts`: add the four approved roots while keeping the existing scanner and matching rules.
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: extend the existing parameterized positive cases with one real hook file in each added root. Retain Claude/shared positives and explicit JSON / node_modules negatives unchanged. Add named baseline checks `ignores absent output-reader roots` and `ignores output readers beyond the traversal depth` using actual scratch directories and files. These guard checks verify existing behavior and pass before the root change; they are not red cases. The shared filesystem detector is a high-risk surface; retain its depth bound, node_modules exclusion and matching rules. If a retained assertion changes, name that test in TEST FIRST before changing production behavior.
  - **CREATE:** `.bkit/core/engine/commands/tips.integration.test.ts`: Reuse Inventory reason (a), no existing tips command integration file. For each host, spawn the real source CLI in a scratch consumer, assert the output-reader tip appears for a non-JSON reader and disappears after that same file requests JSON. Include `tips reports and clears the output reader for claude` as an explicit passing baseline for existing Claude behavior; the four added hosts have the red cases below. Silence unrelated tips with the current `bkit.advisories.ignore` shape; isolate user-global config and use no network.
  - **DEPENDS ON:** 1.
  - **DONE WHEN:** All new discovery and CLI parameter cases pass, including the explicit Claude CLI baseline; existing scanner positive/negative cases and both named guard baseline checks pass; the real CLI output changes from the output-reader tip to its absence after fixing each scratch hook for all five hosts. The scanner still ignores missing directories, nested node_modules and files outside its depth bound.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `finds .cursor/hooks/bkit-reader.sh reading bkit output without --json` fails on the real Cursor hook file being omitted from discovery.
    - `.bkit/core/engine/checks/tips/detect.test.ts` `finds .codex/hooks/bkit-reader.cjs reading bkit output without --json` fails on the real Codex hook file being omitted from discovery.
    - `.bkit/core/engine/checks/tips/detect.test.ts` `finds .opencode/plugin/bkit-reader.js reading bkit output without --json` fails on the real OpenCode plugin file being omitted from discovery.
    - `.bkit/core/engine/checks/tips/detect.test.ts` `finds .agents/plugins/bkit/hooks/bkit-reader.cjs reading bkit output without --json` fails on the real Antigravity hook file being omitted from discovery.
    - `.bkit/core/engine/commands/tips.integration.test.ts` `tips reports and clears the output reader for cursor` fails on the real CLI not reporting the broken Cursor reader.
    - `.bkit/core/engine/commands/tips.integration.test.ts` `tips reports and clears the output reader for codex` fails on the real CLI not reporting the broken Codex reader.
    - `.bkit/core/engine/commands/tips.integration.test.ts` `tips reports and clears the output reader for opencode` fails on the real CLI not reporting the broken OpenCode reader.
    - `.bkit/core/engine/commands/tips.integration.test.ts` `tips reports and clears the output reader for antigravity` fails on the real CLI not reporting the broken Antigravity reader.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Synchronize the test inventory and generated distribution.
  - **READ:** `docs/architecture.md`: generated output boundary.
  - **READ:** `docs/technology.md`: Build & Output.
  - **READ:** `docs/testing.md`: existing test inventory and local gate commands.
  - **UPDATE:** `docs/testing.md`: extend the existing tips detector coverage row and add the tips CLI integration test row.
  - **UPDATE:** `dist/checks/tips/catalogue.js`: generate the approved catalogue changes with `pnpm build`.
  - **UPDATE:** `dist/checks/tips/detect.js`: generate the approved scanner changes with the same build.
  - **DEPENDS ON:** 1, 2.
  - **DONE WHEN:** `pnpm build`, `pnpm bkit:check:dist`, `pnpm bkit:gate:static-unit-integration` and the local `node_modules/.bin/bkit check` pass; the testing inventory matches the new cases; a built `dist/cli.js tips --all` run in a fresh scratch consumer shows then clears the output-reader tip for each of the five host roots and leaves the scratch hook bytes unchanged. Any unrelated existing failures are reported, not bypassed.
  - **TEST FIRST:** n/a — documentation and generated build output only; behavior tests land with Tasks 1 and 2.

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

Group total: 3 tasks, 10 planned TEST FIRST cases across 3 files. Task 2 has 8 red cases across 2 files, plus three passing baseline checks for existing Claude CLI, missing-directory and depth behavior. Task 3 also verifies all five roots through the built CLI. Passing baselines do not represent new production behavior or a TEST EXCEPTION.

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** Every new file has a NEW reuse row.
- [ ] **Extensions landed:** Every EXTEND changes its named existing artifact.
- [ ] **No gate weakened:** Existing checks remain intact.
- [ ] **Red before code:** Planned cases were recorded red or as updated existing tests before their code change.
- [ ] **Tests unchanged:** Planned test identities and red evidence match.
- [ ] **Unproven tests:** Only an owner-committed TEST EXCEPTION can clear a case without proven red.
- [ ] **Gate 2 — Verified:** Every item above is checked in the build.
      **Mandatory Tasks (Testing & Documentation):**
- [ ] Derived Test Matrix rows are accounted for by their task DONE WHEN fields.
- [ ] Existing affected tests are fixed and new planned tests pass.
- [ ] Existing tip diagnostics remain visible; no new logging path was introduced.
- [ ] Task 3 updates the testing documentation and generated output.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** The testing inventory reflects the implemented cases.
- [ ] **Docs index accurate:** Existing index entries still point to canonical docs.
- [ ] **Gate 3 — Verified:** Every item above is checked in the build.

## Verification Plan

### Automated Tests

Advisory build checklist; the Task 3 DONE WHEN commands carry required verification.

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and local `node_modules/.bin/bkit check` pass.
- [ ] **Test Synchronization:** Existing tracker, GitHub-token and scanner tests continue to pass; no E2E tier applies to this CLI.
- [ ] **Build Configuration:** Existing TypeScript production/test separation excludes tests from distributed runtime output; `pnpm bkit:check:dist` passes after building.
- [ ] **Unit:** Catalogue setup contracts and real-file detector cases pass, including shared roots, explicit JSON calls and ignored directories.
- [ ] **Integration:** The source CLI reaches the actual scratch filesystem and emits then clears the output-reader tip on each newly covered host.
- [ ] **Migrations:** None.
- [ ] **Built CLI dogfood:** Run `node /absolute/path/to/this/worktree/dist/cli.js tips --all` from a fresh scratch consumer with a dummy package manifest. For each of the five host roots, seed one reader, inspect its bytes, confirm the tip, add `--json`, confirm the tip is absent and the CLI did not rewrite the hook. Task 3 requires all five checks.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Automated build checks have recorded output. These advisory boxes do not independently gate a merge.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** Unticked boxes block neither approval nor merge.

- [ ] Review the tracker tip in a non-Claude scratch consumer: it describes the actual host setup route and current opt-out key.
- [ ] Inspect the Antigravity instructions against `.bkit/providers.md` § MCP config asymmetry without registering a server or exposing a real token.
- [ ] Inspect the existing output-reader tip with a hook from each host, then confirm it clears when `--json` is added.
