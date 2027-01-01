Verdict: PASS
Fixed: 91

<!-- verdict:end -->

# Plan Gaps

## Parts

<!-- prettier-ignore -->
| Part | Files | Result |
| --- | --- | --- |
| X | `.bkit/core/.bkit/workflows.md` | Wrong sentences in the guide corrected. |
| Y | `.bkit/core/.bkit/` guides, `docs/observability.md`, `docs/testing.md` | Wrong sentences corrected. The two ledger-row findings (D13, D14) are in `docs/failures.jsonl` and `docs/decisions.jsonl`. |
| Z | Engine sources and tests | Comments, help texts and test names corrected, and the Q2 code change and the Q4 rule deletion made. |
| W | Workflow files, `.bkit/instructions.md`, copies, checks | Three approved protected edits, shared-wording sync, copies, `dist/`, ceiling, checks and tests. |

## Approved changes

- Protected edit 1: the `exit 4` bullet of `bkit-debug.md` is deleted.
- Protected edit 2: `bkit-build.md` now reads "Route on the printed `resume`:".
- Protected edit 3: the Labels fallback in the five workflow files and its clause master now reads "else Step 1 `LABELS`".
- Q2: `step: first.step` became `step: first.step ?? null` in `workflows.ts`. The added assertion was red first with `AssertionError: expected { number: 3, …(14) } to match object { number: 3, step: null }`, then green.
- Q4: the replacement rule that matched nothing is deleted from `render/hosts.ts`, and its doc comment is updated.
- F6 (advisory text) is older than this build and is in the ledger row.

## Changed existing tests

- `tools/instructions.test.ts`: the patterns that stated "`--label` snapshot" now state "`LABELS`". The negative check of the Tracker Integration test now refuses the old words "`--label` snapshot". Prettier joined the shortened patterns.
- `render/__snapshots__/bkit-build.none.txt` and `bkit-debug.none.txt`: their diffs are exactly protected edits 2 and 1.
- `workflows.test.ts`: one assertion added for Q2.
- No renamed test is a planned test name of this build.

<!-- prettier-ignore -->
| Test file | Old name | New name |
| --- | --- | --- |
| `audits/workflows/owner-wait-rows.test.ts` | a pre-status wait sits before workflows start and names no owner-pause row | a pre-status wait sits on the ask route of workflows start and names no owner-pause row |
| `audits/workflows/owner-wait-rows.test.ts` | every pre-status wait in every workflow sits before workflows start and names no owner-pause row | every pre-status wait in every workflow sits on the ask route of workflows start and names no owner-pause row |
| `audits/workflows/question-option-format.test.ts` | the Step 1 issue question re-runs fids parse on the owner's answer file | the Step 1 issue question re-runs workflows start on the owner's answer file |
| `audits/workflows/ship-invariants.test.ts` | Step 1 resolves the status log through bkit status path, inside the worktree | Step 1 takes the status log from workflows start, inside the worktree |
| `audits/workflows/workflow-lock-snippet.integration.test.ts` | every phase workflow carries the lookup | every phase workflow starts through workflows start, which runs the lookup |
| `audits/workflows/workflow-lock-snippet.integration.test.ts` | every phase takes its feature lock through bkit locks acquire | every phase takes its feature lock through workflows start |
| `audits/workflows/workflow-shape.test.ts` | decides attempt, mode, repro and gates with one `status route --prompt-file` | decides attempt, mode, repro and gates with one `workflows start --prompt-file` |
| `audits/workflows/workflow-shape.test.ts` | plan reads the parent design and audit reports from `fids design` | plan reads the parent design and audit reports from `workflows start` |
| `audits/workflows/workflow-shape.test.ts` | resolves publish through status route | resolves publish through workflows start |
| `commands/workflow/progress.integration.test.ts` | workflow progress command wiring progress accepts the ship base-check regression guard gate | workflow progress command wiring progress accepts a ship gate whose --progress-number names a later step |
| `commands/workflow/workflows.test.ts` | --lock-held checks the lock is ours | the same session gets its own lock back; --lock-held and --token are refused |
| `commands/workflow/workflows.test.ts` | --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock | --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree |
| `commands/workflow/workflows.test.ts` | exits 3, not 7, when the setup refuses the checkout it would adopt | exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} |
| `commands/workflow/worktrees.test.ts` | serena-check refuses local overrides and ambiguous eligibility while allowing comment-only local files | the language-server check refuses local overrides and ambiguous eligibility while allowing comment-only local files |
| `commands/workflow/worktrees.test.ts` | serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd | the language-server check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd |
| `commands/workflow/worktrees.test.ts` | serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt | the language-server check refuses targets outside the repository and project.yml with non-empty initial_prompt |
| `tools/instructions.test.ts` | workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot | workflow-labels-transition fallback applies the delta to one MCP read, else Step 1 `LABELS` |
| `tools/instructions.test.ts` | workflow-labels-transition fallback writes only the rule additions from an empty snapshot | workflow-labels-transition fallback writes only the rule additions from empty `LABELS` |
| `tools/instructions.test.ts` | the fids parse routes: hit, no issue, non-slug STOP | the workflows start routes replace the fids parse routes |

## Entries left, or not wrong

The entries older than this build are in the ledger rows `guide-and-help-sentences-wrong-before-1004` and `workflow-sources-untrue-sentences-on-resume-locks-pushes-worktrees`.

<!-- prettier-ignore -->
| Part | Entry | File:line | Result |
| --- | --- | --- | --- |
| X | A2 | `.bkit/core/.bkit/workflows.md:117` | before and untouched |
| X | A3 | `.bkit/core/.bkit/workflows.md:162` | before and untouched |
| X | A4 (W:158) | `.bkit/core/.bkit/workflows.md:158` | before and untouched |
| X | A8 | `.bkit/core/.bkit/workflows.md:233` | before and untouched |
| X | A16 (W:521) | `.bkit/core/.bkit/workflows.md:521` | before and untouched |
| X | A17 (W:688) | `.bkit/core/.bkit/workflows.md:688` | before and untouched |
| X | A18 (W:498) | `.bkit/core/.bkit/workflows.md:498` | before and untouched |
| X | A19 | `.bkit/core/.bkit/workflows.md:749` | before and untouched |
| X | A21 | `.bkit/core/.bkit/workflows.md:137` | not wrong |
| X | A22 | `.bkit/core/.bkit/workflows.md:158` | before and untouched |
| X | B3 | `.bkit/core/.bkit/workflows.md:915` | before and untouched |
| X | B5 | `.bkit/core/.bkit/workflows.md:875` | before and untouched |
| X | B7 (962, 963, 967) | `.bkit/core/.bkit/workflows.md:962` | before and untouched |
| X | B11 (1723) | `.bkit/core/.bkit/workflows.md:1723` | before and untouched |
| X | B14 | `.bkit/core/.bkit/workflows.md:1801` | before and untouched |
| X | B15 (carry sentence) | `.bkit/core/.bkit/workflows.md:1952` | before and untouched |
| X | B16 | `.bkit/core/.bkit/workflows.md:2024` | before and untouched |
| X | B17 | `.bkit/core/.bkit/workflows.md:1651` | before and untouched |
| X | B unsure 1015 | `.bkit/core/.bkit/workflows.md:1015` | not wrong |
| X | B unsure 1137 | `.bkit/core/.bkit/workflows.md:1137` | not wrong |
| X | E6 | `.bkit/core/.bkit/workflows.md:875` | before and untouched |
| X | E7 | `.bkit/core/.bkit/workflows.md:281` | before and untouched |
| Y | C3 | R/README.md:221 | before and untouched (the build changed another sentence on the line) |
| Y | C4 | R/cli.md:37 | before and untouched |
| Y | C5 | R/cli.md:37 | before and untouched |
| Y | C6 | R/cli.md:37 | before and untouched |
| Y | C10 | R/README.md:32, DETAILS.md:256 | before and untouched |
| Y | C11 | R/cli.md:41 | before and untouched |
| Y | C12 | R/cli.md:27 | before and untouched |
| Y | C13 | R/trackers.md:212 | before and untouched |
| Y | C14 | R/cli.md:204 | before and untouched (generated region; nothing to regenerate) |
| Y | D4 | docs/observability.md:217 | before and untouched |
| Y | D5 | docs/observability.md:202 | before and untouched |
| Y | D11 | docs/testing.md:878 | before and untouched |
| Y | D12 | docs/deployments.md:683 | before and untouched |
| Y | D13 | docs/failures.jsonl:656 | handled by an updated row in that ledger |
| Y | D14 | docs/decisions.jsonl:1380 | handled by an updated row in that ledger |
| Y | D outside | A/runtime-prose-audit.test.ts:8 | fixer Z |
| Y | D unsure | docs/testing.md:890 (engine behaviour stated in an invariant row), docs/capabilities.md numbers | not wrong / not checked |
| Y | C unsure | R/providers.md:64, R/trackers.md:154,221,222 | before and untouched |
| Z | F6 | WF:669 | older than this build, in the ledger row |
| Z | F12 | WF:278 | before and untouched |
| Z | F14 | WF:5017, WF:4952 | before and untouched |
| Z | F15 | WF:4957 | before and untouched |
| Z | F16 | WF:4968, WF:5026 | before and untouched |
| Z | F17 | WF:4998 | before and untouched |
| Z | F18 | WF:1 | before and untouched |
| Z | F-unsure exit 2 / 13 | WF `route` help | not wrong |
| Z | G6 | checks/status-holes.ts:16 | before and untouched |
| Z | G12 name | same file:551 | before and untouched |
| Z | G-unsure comply.ts:130 | commands/comply.ts | not wrong |
| Z | G-unsure worktrees.ts:7, 2304 | commands/workflow/worktrees.ts | not wrong |
| Z | G-unsure tracker.ts:893 | commands/workflow/tracker.ts | not wrong |
| Z | G-unsure hosts.test.ts:1343 | render/hosts.test.ts | not wrong |
| W | E1 | `WF/bkit-build.md:50`, `WF/bkit-ship.md:48`; master `.bkit/instructions.md:2996` | before and untouched (caller's instruction) |
| W | E4 | `.bkit/instructions.md:11048`, guide | guide part, belongs to X and Y |
| W | E5 (protected half) | `WF/bkit-design.md:51`, `WF/bkit-plan.md:51`, `WF/bkit-build.md:80`, `WF/bkit-debug.md:58`, `WF/bkit-ship.md:50` | before and untouched (caller's instruction) |
| W | E6 | `.bkit/instructions.md:11196`, guide | guide part, belongs to X and Y |
| W | E7 | `WF/bkit-debug.md:59`, `WF/bkit-build.md:81` | before and untouched (caller's instruction) |
| W | E8 | `WF/bkit-ship.md:52`, `WF/bkit-design.md:53`, `WF/bkit-plan.md:53`, `WF/bkit-debug.md:60`, `WF/bkit-build.md:82` | before and untouched (caller's instruction) |
| W | E9 (guide, trackers.md) | guide, `.bkit/core/.bkit/trackers.md` | guide part, belongs to X and Y |

## Files

- Sources: the five workflow files, `.bkit/instructions.md`, `.bkit/core/.bkit/{README,pipeline,providers,trackers,workflows}.md`, `docs/observability.md`, `docs/testing.md`.
- Engine: `commands/comply.ts`, `commands/workflow/{fids,repo,workflows}.ts`, `render/hosts.ts`, their tests and the two snapshots.
- `dist/`: `commands/comply.js`, `commands/workflow/{fids,repo,workflows}.js`, `render/hosts.js`.
- Copies written by `upgrade`: the five workflow copies in each of `.claude/commands/`, `.cursor/commands/`, `.opencode/commands/`, `.agents/skills/` and `.agents/plugins/bkit/skills/`; `.bkit/{README,pipeline,providers,trackers,workflows}.md`; `.bkit/version`.
- Ceiling record: `scripts/gate/bkit-text-ceiling.json`, workflows 55281 → 55255. Rules stay at 6095 and prompts at 89840.
- Ledgers and run records: `docs/decisions.jsonl`, `docs/failures.jsonl`, `build-start-conditions.md`, `status.jsonl` (not edited by W).
- The CLI doc did not change.

## Commands

<!-- prettier-ignore -->
| Command | Exit |
| --- | --- |
| `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, before the sync | 1 |
| `pnpm instructions:sync` (left the two stale local entries, edited by hand) | 1 |
| the instructions report, after the hand edit | 0 |
| `pnpm bkit:generate` | 0 |
| `pnpm build` | 0 |
| `pnpm tsx .bkit/core/engine/cli.ts upgrade` | 0 |
| `pnpm bkit:text:ceiling check`, before lowering (below the ceiling) | 1 |
| `pnpm bkit:text:ceiling lower --worktree` | 0 |
| `pnpm bkit:text:ceiling check` | 0 |
| `pnpm bkit:lint:prose` (0 errors, 3 warnings) | 0 |
| `pnpm format:tables:check` | 0 |
| `prettier --check` on the changed files outside `dist/` | 0 |
| `pnpm run typecheck` | 0 |
| `node dist/cli.js check` (advisories only) | 0 |

Each test file below ran by name through `scripts/ci/bkit-test-powers.mjs vitest run {file}`: 104 files, 9104 tests passed, 12 skipped, 0 failed.

<!-- prettier-ignore -->
| Test file | Exit |
| --- | --- |
| `.bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 0 |
| `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/check-dist.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/ledger-integrity.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/package-json.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/readme-models.test.ts` | 0 |
| `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/compaction-parity.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/insert-ignore.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/template-no-userpath.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/template-path-refs.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/template-shape.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/templates-content.test.ts` | 0 |
| `.bkit/core/engine/audits/templates/templates.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/block-locality-audit.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/generated-marker.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/model-presets-parity.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` | 0 |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 0 |
| `.bkit/core/engine/checks/after/auth.test.ts` | 0 |
| `.bkit/core/engine/checks/after/github.test.ts` | 0 |
| `.bkit/core/engine/checks/after/index.test.ts` | 0 |
| `.bkit/core/engine/checks/after/managed.test.ts` | 0 |
| `.bkit/core/engine/checks/after/tools.test.ts` | 0 |
| `.bkit/core/engine/checks/before/files.test.ts` | 0 |
| `.bkit/core/engine/checks/tips/catalogue.test.ts` | 0 |
| `.bkit/core/engine/checks/tips/detect.test.ts` | 0 |
| `.bkit/core/engine/commands/comply.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/comply.test.ts` | 0 |
| `.bkit/core/engine/commands/install/check.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/install/check.test.ts` | 0 |
| `.bkit/core/engine/commands/install/doctor.test.ts` | 0 |
| `.bkit/core/engine/commands/install/install.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/install/uninstall.test.ts` | 0 |
| `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/land.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/branches.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/context.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/decisions.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/plans.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/plans.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/runs.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/skills.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/steps.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/summary.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/tests.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/tracker.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/workflows.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 0 |
| `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 0 |
| `.bkit/core/engine/install/cloud-env.integration.test.ts` | 0 |
| `.bkit/core/engine/install/cloud-env.test.ts` | 0 |
| `.bkit/core/engine/install/hosts.test.ts` | 0 |
| `.bkit/core/engine/install/manifest.test.ts` | 0 |
| `.bkit/core/engine/install/modules/antigravity.test.ts` | 0 |
| `.bkit/core/engine/install/modules/core.integration.test.ts` | 0 |
| `.bkit/core/engine/install/modules/core.test.ts` | 0 |
| `.bkit/core/engine/install/modules/index.integration.test.ts` | 0 |
| `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 0 |
| `.bkit/core/engine/install/project-docs.test.ts` | 0 |
| `.bkit/core/engine/install/template-copies.integration.test.ts` | 0 |
| `.bkit/core/engine/install/template-copies.test.ts` | 0 |
| `.bkit/core/engine/install/write.test.ts` | 0 |
| `.bkit/core/engine/render/hosts.test.ts` | 0 |
| `.bkit/core/engine/render/models.test.ts` | 0 |
| `.bkit/core/engine/render/parts.test.ts` | 0 |
| `.bkit/core/engine/render/trackers.test.ts` | 0 |
| `.bkit/core/engine/shared/chats.test.ts` | 0 |
| `.bkit/core/engine/shared/protected-paths.test.ts` | 0 |
| `.bkit/core/engine/tools/cli-doc.test.ts` | 0 |
| `.bkit/core/engine/tools/instructions-coverage.test.ts` | 0 |
| `.bkit/core/engine/tools/instructions-sources.test.ts` | 0 |
| `.bkit/core/engine/tools/instructions.test.ts` | 0 |

## Remediation Log

DONE — Gap 1: X A1 — 'Step 1's rebase onto origin/dev rewrites SHAs' -> 'Step 1 rebases a resumed design, plan or build worktree onto its base, which rewrites SHAs' (`.bkit/core/.bkit/workflows.md:117`)
DONE — Gap 2: X A4 — 'mint mode: .worktrees/{FID}, adopt mode: $REPO_ROOT' -> adds the session-already-on-branch and registered-holder cases (`.bkit/core/.bkit/workflows.md:175`)
DONE — Gap 3: X A5 — 'committed on feat/{FID}' -> 'committed on the run's branch; ship: Verify PR, ship-verify-pr step, no commit' (`.bkit/core/.bkit/workflows.md:218`)
DONE — Gap 4: X A6 — 'before the worktree exists, on the originating branch' -> 'before the worktree setup, in the main checkout, on the branch checked out there' (`.bkit/core/.bkit/workflows.md:228`)
DONE — Gap 5: X A7 — 'which Step 1 cuts from, or rebases onto, its base' -> design/plan/build cut or rebase; ship and debug start no rebase (`.bkit/core/.bkit/workflows.md:230`)
DONE — Gap 6: X A9 — 'No status row exists yet.' -> 'The call has written no status row.' (`.bkit/core/.bkit/workflows.md:248`)
DONE — Gap 7: X A10 — stop causes: adds 'the lock was taken over or removed during the setup' (`.bkit/core/.bkit/workflows.md:249`)
DONE — Gap 8: X A11 — 'the tracker MCP writes the facts' -> agent reads via MCP and writes the named files (`.bkit/core/.bkit/workflows.md:252`)
DONE — Gap 9: X A12 — 'for a new run' -> 'where that names Step 1 or 2 (a new run, or one that stopped there), it names Step 3' (`.bkit/core/.bkit/workflows.md:255`)
DONE — Gap 10: X A13 — adds '(ship goes back to Step 3 for 3 through 10, debug to Step 6 for 7)' (`.bkit/core/.bkit/workflows.md:277`)
DONE — Gap 11: X A14 — 'prints no route' -> 'prints route null' (`.bkit/core/.bkit/workflows.md:300`)
DONE — Gap 12: X A15 — 'as soon as it is idle' -> 'at once' (`.bkit/core/.bkit/workflows.md:300`)
DONE — Gap 13: X A16 — release list now names each workflow's close, owner stop, Failure Path and workflows start (`.bkit/core/.bkit/workflows.md:300`)
DONE — Gap 14: X A17 — 'the latest run is not this workflow IN_PROGRESS' -> 'this workflow's latest run is not IN_PROGRESS' (`.bkit/core/.bkit/workflows.md:370`)
DONE — Gap 15: X A18 — 'counters run; debug Step 1: workflows start (debugAttempt)' -> 'workflows start (run, the same as counters run; debug debugAttempt)' (`.bkit/core/.bkit/workflows.md:492`)
DONE — Gap 16: X A20 — 'runtime assert ... branches anchor-stamp' -> 'workflows promote reads it back, stamps the final version, copies it to the canonical' (`.bkit/core/.bkit/workflows.md:749`)
DONE — Gap 17: X A23 — 'bkit runtime row and ... write them' -> 'bkit workflows start (bkit runtime row alone) and ... write them' (`.bkit/core/.bkit/workflows.md:160`)
DONE — Gap 18: X B1 — debug removed from the Step 1 rebase list; 'starts no rebase ... only finishes one left in progress' (`.bkit/core/.bkit/workflows.md:898`)
DONE — Gap 19: X B2 (905) — Step 1 refusal: lock released, exit 3, comment and bkit:failed, no workflow-failed row, no handover; ship keeps the handover (`.bkit/core/.bkit/workflows.md:905`)
DONE — Gap 20: X B2 (917) — 'get the sentinel and a handover only' -> 'a refused rebase in their Step 1 takes the Failure Path with no resolver' (`.bkit/core/.bkit/workflows.md:917`)
DONE — Gap 21: X B2 (919) — routing split by lock held; 'Failed label' -> 'bkit:failed label' (`.bkit/core/.bkit/workflows.md:919`)
DONE — Gap 22: X B2 (882) — 'the failure came before the run had a tree' -> 'the run failed before workflows start had a worktree ready and opened the run' (`.bkit/core/.bkit/workflows.md:882`)
DONE — Gap 23: X B4 — 'four copies across four workflows' -> 'workflows start and bkit branches rebase share one function' (`.bkit/core/.bkit/workflows.md:913`)
DONE — Gap 24: X B6 — 'refused (exit 8)' -> 'workflows start returns route = stop (locks acquire alone exits 8)' (`.bkit/core/.bkit/workflows.md:861`)
DONE — Gap 25: X B7 (957) — 'the branch has an open PR' -> session's branch, dev/main always LOCAL, Step 11 sets it again (`.bkit/core/.bkit/workflows.md:957`)
DONE — Gap 26: X B8 — adds --issue (ship); 'identical except branch choice' -> differ in branch, base, resume rebase (`.bkit/core/.bkit/workflows.md:1442`)
DONE — Gap 27: X B9 — drops push-remediation commit; names debug's test and fix commits (`.bkit/core/.bkit/workflows.md:1602`)
DONE — Gap 28: X B10 — drops create-pr and ship slugs; tags 'none' gets the three exceptions (`.bkit/core/.bkit/workflows.md:1621`)
DONE — Gap 29: X B11 (1711) — 'pushes [skip ci] (build prepare-input)' -> failed/paused record, ship Step 8, dev bookkeeping (`.bkit/core/.bkit/workflows.md:1711`)
DONE — Gap 30: X B12 — '(exit 1)' -> 'workflows start exits 3, fids resolve exits 1'; source is printed by fids resolve (`.bkit/core/.bkit/workflows.md:1779`)
DONE — Gap 31: X B13 (1781) — adds '(GITHUB_ACTION: route = stop)' (`.bkit/core/.bkit/workflows.md:1781`)
DONE — Gap 32: X B13 (1787) — adds wired tracker, GITHUB_ACTION stop, no tracker mints (`.bkit/core/.bkit/workflows.md:1787`)
DONE — Gap 33: X B15 — 'Every site passes --root = the main checkout explicitly' -> 'workflows start always commits in the main checkout' (`.bkit/core/.bkit/workflows.md:1952`)
DONE — Gap 34: X E4 — 'for debug, status resume also prints' -> 'for debug, resume also holds'; ship/debug continue points (see A13) (`.bkit/core/.bkit/workflows.md:277`)
DONE — Gap 35: X E5 (280) — 'released at close and in Failure Path' -> 'at close, on an owner stop and in Failure Path' (`.bkit/core/.bkit/workflows.md:280`)
DONE — Gap 36: X E5 (300) — see A16 (`.bkit/core/.bkit/workflows.md:300`)
DONE — Gap 37: X E9 — 'Step 1 --label snapshot' -> 'Step 1 LABELS'; 'with no snapshot' -> 'with no LABELS held' (`.bkit/core/.bkit/workflows.md:1517`)
DONE — Gap 38: Y C1 — "from `origin/dev`, or from local `dev` when..." → "from `origin/dev`; outside `/bkit-design` and `/bkit-plan` it cuts from local `dev` instead when..." (R/README.md:26)
DONE — Gap 39: Y C2 — `issue-123-add-feature` → `issue-123-add-feature-x` (3 places) (R/README.md:26,31)
DONE — Gap 40: Y C7 — added "Several issues → asks which one.", "but a prompt with only a bare number → asks for the issue", "In a GitHub Actions run each of these questions stops the run instead." (R/trackers.md:134)
DONE — Gap 41: Y C8 — dropped "each block that opens with `cd \"{WORKTREE_PATH}\" \|\| exit 1`" (R/providers.md:176)
DONE — Gap 42: Y C9 — "PR verification, merge, skill pruning and close" → "start, PR verification, base check, skill pruning, bookkeeping push, re-validation, merge and close" (R/pipeline.md:272)
DONE — Gap 43: Y D1 — "and the same call and `bkit runtime assert` read it back (...)" → "The same call reads it back and exits 3 when it does not resolve; `bkit runtime assert` reads it back later (...)" (docs/observability.md:381)
DONE — Gap 44: Y D2 — "table once as a ... row:" → "table as a ... row, again on each resume, and the latest row counts:" (docs/observability.md:381)
DONE — Gap 45: Y D3 — "Its `advisories` lines keep their `[bkit-{workflow}]` prefix." → "...are logged too, behind the same prefix; each keeps its own ... prefix, except the no-issue warning, which has none." (docs/observability.md:215)
DONE — Gap 46: Y D6 — "Every phase workflow switches..." → "Build, debug and ship may switch..., only with verified per-chat isolation and..."; "no workflow quotes" → "none of the five phase workflows quotes" (docs/testing.md:1037)
DONE — Gap 47: Y D7 — "from the prompt file" → "from the issue description and the prompt" (docs/testing.md:1034)
DONE — Gap 48: Y D8 — `--attempt-of` → `--attempt=next` (docs/testing.md:1034)
DONE — Gap 49: Y D9 — moved the built-CLI test to `workflows.integration.test.ts`; "`lastDoneStep`" → "`resume` (the step to continue at), `openRun`'s `lastDoneStep`" (docs/testing.md:1014)
DONE — Gap 50: Y D10 — "warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty" → "Step 1 emits the naming warning (`branchWarning`) that `workflows start` prints when the branch names neither the FID nor the issue" (docs/testing.md:890)
DONE — Gap 51: Y E9 — "the Step 1 `--label` snapshot" → "Step 1 `LABELS`" (R/trackers.md:139,140,142)
DONE — Gap 52: Z F1 — "without it nothing is written or released (the run holds no lock)" → "without it (the run holds no lock) no status row, rebase, lock or sentinel is touched" (WF:4949)
DONE — Gap 53: Z F2 — added "; null on exit 4 (`fids`) and 14 (`blockers`)" (WF:4856)
DONE — Gap 54: Z F3 — "the issue's labels, after --post the written set" → "the issue's labels; with --post the full set to write (`labelsWrite` says whether it was)"; "the labels added" → "the labels the write adds" (WF:4842-4844)
DONE — Gap 55: Z F4 — "or a file the prompt names is missing" → "plan: the parent design or an audit report that the issue or the prompt names is missing" (WF:4899)
DONE — Gap 56: Z F5 — "write the phase labels and the Step 1 comment" → "write the phase labels, the tracker state or board move, and the Step 1 comment to the issue; nothing without an issue" (WF:4808)
DONE — Gap 57: Z F7 — "deleted once this run ends" → "(`repo info` sessionDir; default: a new one): holds start-state.json between calls; `fail` or `close` deletes it when given it" (WF:4793 (`start` only))
DONE — Gap 58: Z F8 — "released on a failure before the run is open" → "released on a stop or a failure before the run is open, kept on exit 80" (WF:599)
DONE — Gap 59: Z F9 — "start and close work in the current tree…" → "Where a run lives in the tree at `cwd`: `start` passes the prepared worktree, close its own checkout." (WF:316)
DONE — Gap 60: Z F10 — added "; empty when the owner's answer was stop" (WF:4816)
DONE — Gap 61: Z F11 — "the repo, worktree, run or runtime setup failed" → "anything else failed: the repo, branch, FID, issue files, PR probe, worktree, run or runtime" (WF:4895, WF:270)
DONE — Gap 62: Z F13 — added "at the hand-off check" and ". Any other call with --token: status.jsonl is invalid, read after the rebase was aborted, the lock released and the sentinels cleared; no row, comment or label is written" (WF:5051)
DONE — Gap 63: Z F-unsure `sessionDir` — "holding prompt.md and start-state.json" → "holding start-state.json" (WF:4828)
DONE — Gap 64: Z F-unsure `resume` — `step: first.step` → `step: first.step ?? null` (WF:1131)
DONE — Gap 65: Z G1 — "reuses both in Step 1" → "reuses the repo facts in every Step 1, and the preflight in ship's" (commands/workflow/repo.ts:2)
DONE — Gap 66: Z G2 — "The Step 1 … preflight … the runtime row already recorded" → "Ship's Step 1 … preflight … `workflows start` records `runtimeGithubCli` in the runtime row it writes later" (commands/workflow/repo.ts:86)
DONE — Gap 67: Z G3 — "parent design … that `texts` name" → "parent design (the one `texts` link, else the feature's own)" (commands/workflow/fids.ts:786)
DONE — Gap 68: Z G4 — "the ship close step's CI-Dispatch Gate is the deterministic guard" → "build's and debug's CI-Dispatch Gate, and ship's re-validate and merge gate, are the deterministic guards" (commands/comply.ts:134)
DONE — Gap 69: Z G5 — "prepare-input / create-pr commits" → "build's prepare-input commit" (commands/comply.ts:134)
DONE — Gap 70: Z G7 — "sits before workflows start" → "sits on the ask route of workflows start" (audits/workflows/owner-wait-rows.test.ts:146, 159)
DONE — Gap 71: Z G8 — "through bkit locks acquire" → "through workflows start" (audits/workflows/workflow-lock-snippet.integration.test.ts:169)
DONE — Gap 72: Z G9 — "every phase workflow carries the lookup" → "every phase workflow starts through workflows start, which runs the lookup" (same file:119)
DONE — Gap 73: Z G10 — "resolves the status log through bkit status path" → "takes the status log from workflows start" (audits/workflows/ship-invariants.test.ts:539)
DONE — Gap 74: Z G11 — "every status write runs" → "every status write of the workflow's own runs" (same file:540)
DONE — Gap 75: Z G12 comment — "A failure after the lock" → "A failure from the first tracker write on" (same file:552)
DONE — Gap 76: Z G13 — "Sections above Step 1 (…) are entered only after Step 1 has run" → "the Decision Pause is entered only after Step 1 has run; the Failure Path is also entered from a failed Step 1" (audits/workflows/runtime-prose-audit.test.ts:172)
DONE — Gap 77: Z G14 — added "with the phase change applied" (tools/instructions.test.ts:244)
DONE — Gap 78: Z G15 — "the fids parse routes: hit, no issue, non-slug STOP" → "the workflows start routes replace the fids parse routes" (tools/instructions.test.ts:1682)
DONE — Gap 79: Z G16 — names now credit `workflows start`, as suggested (audits/workflows/workflow-shape.test.ts:798, 829, 855, 1074, 2133, 2978, 3043, 3066, 3495)
DONE — Gap 80: Z G17 — "only for a named issue" → "only when it has an issue" (same file:3212)
DONE — Gap 81: Z G18 — "re-runs fids parse" → "re-runs workflows start" (audits/workflows/question-option-format.test.ts:1144)
DONE — Gap 82: Z G19 — "--lock-held checks the lock is ours" → "the same session gets its own lock back; --lock-held and --token are refused" (commands/workflow/workflows.test.ts:419)
DONE — Gap 83: Z G20 — "--branch refuses a checkout on another branch (exit 15)…" → "--branch is refused as an unknown flag (exit 2), taking no lock and making no worktree" (same file:437)
DONE — Gap 84: Z G21 — "the checkout it would adopt" → "a main checkout already on feat/{fid}" (same file:7970)
DONE — Gap 85: Z G22 — "serena-check refuses" → "the language-server check refuses" (a closed plan, 1308, quotes the old names) (commands/workflow/worktrees.test.ts:124, 156, 205)
DONE — Gap 86: Z G23 — "the ship base-check regression guard gate" → "a ship gate whose --progress-number names a later step" (commands/workflow/progress.integration.test.ts:556)
DONE — Gap 87: Z G24 — "The wired-only Step 1 call" → "The wired-only flag of the Step 1 call" (render/trackers.test.ts:378)
DONE — Gap 88: Z D:8 — "through `bkit runtime row`" → "through `bkit workflows start`" (audits/workflows/runtime-prose-audit.test.ts:8)
DONE — Gap 89: W E2 — `**If** exit 4 → **Failure Path**: … cannot be read back.` → deleted (`WF/bkit-debug.md` (old line 54, deleted))
DONE — Gap 90: W E3 — `Route on `status resume`:` → `Route on the printed `resume`:` (`WF/bkit-build.md:66`)
DONE — Gap 91: W E9 (workflows and clause master) — `else Step 1 `--label` snapshot` → `else Step 1 `LABELS`` (`WF/bkit-design.md:79`, `WF/bkit-plan.md:79`, `WF/bkit-build.md:108`, `WF/bkit-debug.md:92`, `WF/bkit-ship.md:78`, `.bkit/instructions.md:5989`)
