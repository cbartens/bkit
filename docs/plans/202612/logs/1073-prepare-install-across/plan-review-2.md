Verdict: CONCERNS
Failures: 8
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

- **Task 1 — host-block render.**
  - Files: `.bkit/core/engine/render/hosts.ts` (`applyT2` :390, `applyOpencodeCommand` :410, `applyAntigravitySkill` :727; new `WorkflowHost`, `selectHostBlocks`, `applyClaudeCommand`), `.bkit/core/engine/render/trackers.ts` (`trimKeptContent` :110 and `attachPrefix` :115 newly exported), `.bkit/core/engine/install/modules/claude.ts:110-121` (`.claude/commands` body), `.bkit/core/engine/install/modules/codex.ts:38-72` (`applyCodexSkill`), `hosts.test.ts`, `.bkit/core/.bkit/providers.md` § Command files, `dist/`.
  - Consumers: `cursor.ts:40`, `opencode.ts:116`, `antigravity.ts:74`, `codex.ts:154` (install), `renderManagedOutputs` in `install/modules/index.ts:158` (upgrade), mirror writes through `trackMirrorWrite` (kn-33). Test render matrices that rebuild each host copy themselves: `catalog-parity.test.ts:86-99`, `hosts.test.ts:770-783`, `instructions.test.ts:1684-1688`, `workflow-shape.test.ts:3304/4111/5155` (phase workflows only).
  - High-risk: shared render utilities on every workflow mirror of every host, plus public type and function exports. Same file as #1287 (`opencodeToolsBlock`, `applyOpencodeAgent`).
  - Schemas, endpoints, events: none.
- **Task 2 — `bkit-manage.md` and its registration.**
  - Files: new `.bkit/core/workflows/bkit-manage.md`; `.bkit/core/.bkit/router.md` (Commands :18, Step 3 :56); `.bkit/core/.bkit/workflows.md` (File Layout, When to Run :34-41, new section, § Recovery count); `.bkit/instructions.md` carriers; `workflow-shape.test.ts` (`ALL` :24); `hosts.test.ts:1038`; `catalog-parity.test.ts` (:161, :198, :206, :405, `isPhase` :117).
  - Consumers of a new workflow file: the five host installers; every directory-driven corpus test (`catalog-parity.test.ts` `WORKFLOW_NAMES`, `hosts.test.ts:770`, `ask-point-authority.test.ts`, workflow-fence-syntax, verdict-vocabulary, untrusted-fence, slash-arg-expansion, question-option-format, owner-wait-rows, block-locality-audit, auto-fid-guard, shipped-docs-refs, `agent-text-ceiling.test.ts`); `.bkit/core/AGENTS.md:8` gate and `ROUTED` at `workflow-shape.test.ts:2911` (neither updated); `bkit tips` `TIPS_CONTEXTS` (`cli.ts:108`, no `manage`); `bkit issues comment` `--workflow` values (`tracker.ts:1615`, `issues.ts:473`); `.agents/rules.md` § Manager Rules (local `dev` at or after `abf000cb2` only; the worktree has `### Managed-Run Rules` at `.bkit/core/.agents/rules.md:179`); word ceiling `scripts/gate/bkit-text-ceiling.json` (owner-only).
  - No regression found in guard modes: `.bkit/core/hooks/guardrails-context.js:131-159` takes the mode from the `active` marker or the workflow lock, not from the command name.
- **Task 3 — catalogues and operator docs.**
  - Files: `.bkit/core/.bkit/prompts.md` § Orchestrators (:260-279 on local `dev`), `.bkit/core/.bkit/providers.md`, `README.md`, `.bkit/core/.bkit/README.md`, `docs/areas.md`, and the rendered `.bkit/*.md` copies.
  - Consumers: `model-presets-parity.test.ts:161-173` (one model per orchestrator row per subscription column), prose lint and format checks.
- **Task 4 — install and upgrade integration.**
  - Files: `.bkit/core/engine/install/modules/index.integration.test.ts`; mirrors `.claude/commands/bkit-manage.md`, `.agents/skills/bkit-manage/SKILL.md`, `.cursor/commands/bkit-manage.md`, `.opencode/commands/bkit-manage.md`, `.agents/plugins/bkit/skills/bkit-manage/SKILL.md`.
  - Consumers: `dispatchModules` and `renderManagedOutputs` (`install/modules/index.ts`), `bkit check` drift (`trackMirrorWrite`), host discovery of `.agents/skills/` by Claude, OpenCode and Antigravity (`providers.md:96`, `:1038`, `:1042`, `:1044`; `antigravity.ts:252-255`).
- **Task 5 — live host runs.**
  - Files: `.bkit/core/.bkit/providers.md` § Smooth managed runs; evidence comments on #1073 and #1347 (tracker writes).
  - Consumers: owner and later manager sessions reading the host status cells.

Review limits: no test was run, so every finding below comes from reading the plan, the inputs and the code, and none is `proven`. `plan-related-issues.md` (323 KB, untrusted) was read only through its headings and one targeted search. `related-knowledge.md` was searched by key and read in parts, not end to end, and `related-failures.md` was read in part. The language server serves the main checkout (local `dev`), so symbol lookups ran there and the worktree was read by text search. Not verified: the full context of `tracker.ts:1615`, the location and content of `DETAILS.md`, and whether `applyT2` renders anything besides workflows.

## CRITICAL

- **The `manage calls only verbs and flags the CLI has` test cannot catch the plan's own examples.** `unknownCalls` scans only `"{BKIT}" ` calls and skips every noun that is not in `COMMANDS`, and `COMMANDS` has no `manage` or `tips` noun, so `bkit manage state` and `bkit tips --workflow=manage` both pass; the named test is the `it.each(ALL)` instance that adding `manage` to `ALL` creates, red only while the file is missing. Fix: give Task 2 a manager-specific assertion that fails on any `bkit` or `"{BKIT}"` call whose first word is neither a `COMMANDS` noun nor a top-level command in `cli.ts`, and on a `tips --workflow=` value outside `TIPS_CONTEXTS`, with a negative fixture proving it reports both plan examples. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:634`, `:141`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:319-345` (`:326` `if (!spec) continue; // a top-level command (install, tips) or prose`; `:343` `it.each(ALL)("%s calls only verbs and flags the CLI has")`); `.bkit/core/engine/commands/registry.ts:38-67` (no `manage` or `tips` noun); `.bkit/core/engine/cli.ts:108` (`TIPS_CONTEXTS` = phases, `audit`, `utility`) and `:459-467` (`--workflow=manage` exits 1 at run time).
- **Two Task 1 TEST FIRST tests already pass on the current code.** No file under `.bkit/` in the worktree or on local `dev` holds a `bkit:host` marker, so `no rendered workflow copy keeps a host marker` passes before any code lands, and `a workflow with no host block renders unchanged on every host` compares the current render with a re-render of itself (a regenerated baseline), red at most because `selectHostBlocks` is not exported yet. Fix: drive both through the real per-host render paths (`claude.ts` with `applyClaudeCommand`, `applyCodexSkill`, `applyT2`, `applyOpencodeCommand`, `applyAntigravitySkill`) on a synthetic source that holds host blocks, so the marker check fails until every host path calls the selection; keep the corpus-wide byte-identity check as a DONE WHEN regression guard against a pinned expected output, not as a TEST FIRST row. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:606`, `:608`, `:155`, `:157`
  **Confidence:** likely
  **Evidence:** text search for `bkit:host` returns no file in `.worktrees/1073-prepare-install-across/.bkit` or in `.bkit/core` on local `dev`; the current host renders at `cursor.ts:40`, `opencode.ts:116`, `antigravity.ts:74`, `codex.ts:154` and `claude.ts:110-121` carry no host step.
- **The shared render matrices model the Claude copy as raw tracker output, which stops being what ships.** After Task 1, `claude.ts` writes `applyClaudeCommand(...)`, but `catalog-parity.test.ts`, `hosts.test.ts` and `instructions.test.ts` keep `substituteWorkflow(...).output` as Claude's body; once Task 2 adds `bkit-manage.md` (these matrices read the workflow directory), they assert on a Claude copy holding every host's lines and raw `bkit:host` markers, and the `ALL`-driven header ceiling test measures the unrendered multi-host source. Fix: Task 1 updates the Claude entry in those three matrices to the real Claude render, and Task 2's header test measures each host's render; neither task's UPDATE lines name these sites today. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:597-599`, `:624-626`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts:86-99` (`{ host: "claude", body: resolved.output }` over `WORKFLOW_NAMES`); `.bkit/core/engine/render/hosts.test.ts:770-783` (directory read of `bkit-*.md`, `tracked` as the Claude render); `.bkit/core/engine/tools/instructions.test.ts:1684-1688` (`claude: (c) => c`); `workflow-shape.test.ts:3706-3719` (header from `substituteWorkflow(workflow(name), tracker).output`, no host step); `.bkit/core/engine/install/modules/claude.ts:110-121`.
- **catalog-parity's wired reporting assertions cannot pass for a non-step manager as planned.** For every wired tracker variant of every workflow file, the test requires an engine reporting command carrying `--session-dir=` or `--file=`, a `- **Comments:**` clause naming `commentFile`, comment gates, and at least one `"{BKIT}" issues comment` call with a run proof; `bkit-manage` takes no lock and writes no status file, the engine refuses `issues comment` outside workflow steps without `--session-dir` or `--file`, and its `--workflow` values stop at `auto`. Task 2's DONE WHEN requires catalog-parity green with `manage` included, and the plan's note that these assertions apply "when it posts tracker comments" does not match the code, where they apply unconditionally. Fix: the plan decides either that the manager reports through the engine (adding the `manage` value and its proof route in a task with its own tests) or that the wired reporting assertions are scoped by name to the phase and auto workflows, with a manager-specific reporting assertion in their place. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:513`, `:630`
  **Confidence:** likely
  **Evidence:** `catalog-parity.test.ts:204-285` (`:214`, `:233`, `:257` and `:273` assert `toBeGreaterThan(0)` over `filter(isWired)` with no name filter); `.bkit/core/engine/commands/workflow/issues.ts:1177-1181` (refusal "bkit issues comment is for workflow steps only"); `issues.ts:473-479` (`WORKFLOW_HEADINGS` ends at `auto`); `.bkit/core/engine/commands/workflow/tracker.ts:1615` (`["design", "plan", "build", "debug", "ship", "auto"]`).
- **The AGENTS.md workflow gate and the routing test are not updated, so a typed `bkit-manage` prompt is not routed.** `.bkit/core/AGENTS.md:8` sends a prompt to `.bkit/router.md` only when it names one of the six listed commands, and `ROUTED` (the list behind the tests that check that gate and a command file per host) has no `manage`; Task 2 edits only `router.md`, and no Derived Test Matrix row exercises the AGENTS.md gate. Fix: Task 2 adds `bkit-manage` to the AGENTS.md list and `manage` to `ROUTED`, with the per-host command-file check ordered after Task 4's mirror regeneration or asserted from the render functions. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:621`, `:158`
  **Confidence:** likely
  **Evidence:** `.bkit/core/AGENTS.md:8` (worktree and local `dev`); `workflow-shape.test.ts:2911-2944`.
- **"One manager entry per host" contradicts how the hosts discover `.agents/skills/`.** The Codex copy at `.agents/skills/bkit-manage/SKILL.md` is also read by Claude and OpenCode, and Antigravity's selector lists both the Codex skills and its plugin skills; the redirect banner addresses only Antigravity, so Claude and OpenCode sessions can load a second manager entry carrying Codex's `Host tools` lines. Task 4's "second manager entry for one host" check cannot fail if it counts paths and cannot pass if it counts what each host discovers, and Edge Case row 138 states the opposite of `providers.md:96`. Fix: restate the edge case to the documented overlap, define "entry" in Task 4 as the host's own path, and say how a non-Codex host that loads the Codex manager copy is sent to its own copy (for example a banner covering every non-Codex reader), with a test on that line. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:138`, `:670`, `:672`
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/providers.md:96`, `:1038`, `:1042`, `:1044`; `.bkit/core/engine/install/modules/antigravity.ts:252-255` (advisory: the selector lists BOTH sets); `.bkit/core/engine/install/modules/codex.ts:38-72` (`> **Antigravity host:**` banner only).
- **The plan re-enters the open kn-43 layout defect without acknowledging it.** kn-43 (ACTIVE) records that prettier forces blank lines around top-level `bkit:*` markers and that the marker render leaves doubled blank lines and splits a `> [!CAUTION]` blockquote, with the render-side fix still open; Task 1 reuses `trimKeptContent` and `attachPrefix` from that render and places top-level host blocks (each `## Host tools` section, the settings line, the Role sentence), but tests only the list-item layout, and Pre-Flight omits kn-43. Fix: cite kn-43 in Pre-Flight and add a Task 1 case on a prettier-formatted top-level host block, kept and dropped, that fails on a doubled blank line or a split block. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:449`, `:607`
  **Confidence:** likely
  **Evidence:** `related-knowledge.md` row kn-43 (status ACTIVE); `.bkit/core/engine/render/trackers.ts:95` (`condDropRe` eats one leading `\n?[ \t]*`) and `:110` (`trimKeptContent` trims one newline at each end).
- **The design's WS-16 `DETAILS.md` recovery section has no task and no out-of-scope note.** The #260 design's WS-16 scope names a `DETAILS.md` recovery section beside the providers.md host table, the prompts.md Orchestrators row and the ceiling question; the plan covers the other three but neither updates `DETAILS.md` nor parks it in `Out of Scope`. Fix: add it to Task 3, or record in `Out of Scope` why the providers.md recovery guidance replaces it. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:260`, `:645-655`
  **Confidence:** likely
  **Evidence:** `docs/plans/202612/logs/1073-prepare-install-across/plan-input-1.md:1536-1541` (WS-16 scope); Task 3 UPDATE lines at `plan-v1-draft.md:648-652`.

## OPTIONAL

- **Name the `hosts.test.ts` per-file contracts `bkit-manage` must meet.** Every `bkit-*.md` must carry a `- **Narrate:**` clause with `` `progressLine` ``, "word for word", "plain text outside code blocks" and "Headless", and every file except `bkit-auto` must keep a `--progress-number=1` first-step gate; Task 2's UPDATE line names only `toHaveLength(6)`, and the exclusion appears only in Architecture.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:625`, `:504`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/render/hosts.test.ts:787-803`.
- **List the corpus-wide workflow tests that newly apply to `bkit-manage`.** `findUnclassifiedWorkflowPauses` scans every workflow for `**Q{n} — Label:**`, `**Action needed — …:**` and owner-wait prose, so manager example questions may need rows in `.bkit/workflows.md` § Managed-run ask-point authority, which #1300 also edits; workflow-fence-syntax, verdict-vocabulary, untrusted-fence, slash-arg-expansion, question-option-format, owner-wait-rows, block-locality-audit and shipped-docs-refs read the same corpus. Add them to Task 2's DONE WHEN.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:628-631`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:882-962`, `:1242-1290`, `:1509-1514`.
- **`trackers.test.ts` checks a hard-coded list of six workflows.** `bkit-manage`'s tracker blocks get no orphan or pairing check there; add it or derive the list from the directory.
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/render/trackers.test.ts:262-270`.
- **Task 3's Orchestrators edit has a parity test.** Each subscription column must name one model for every orchestrator row; add `model-presets-parity.test.ts` to Task 3's DONE WHEN.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:654`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/model-presets-parity.test.ts:161-173`; `.bkit/core/.bkit/prompts.md:260-279` on local `dev`.
- **The "all 6" carrier counts stay at six.** § Header bullets says "Carried by: all 6" on each standard clause, and `.bkit/instructions.md` holds the same table; Task 2 changes only § Recovery's "All six workflows".
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/workflows.md:239-264`; `.bkit/instructions.md:10766-10770`.
- **Order the owner's ceiling raise after the last workflow-text edit.** The real-repo ceiling test needs the count on disk to equal the committed ceiling, so a challenge remediation that edits `bkit-manage.md` after the raise fails it again; say in Task 2's DONE WHEN when the raise happens.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:631`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:1160-1170`; `related-knowledge.md` row agent-text-ceiling-requires-word-neutral….
- **Keep the frozen render matrix within the unit-time budget.** It grows from 120 to 140 variants; keep the one shared cache and add no second matrix.
  **Confidence:** possible
  **Evidence:** `catalog-parity.test.ts:196-206`; `related-knowledge.md` row catalog-contract-tests-share-immutable-render-matrix.
- **State where a host block may sit relative to tracker blocks.** A block placed between a tracker group and its false block breaks pairing, and host selection runs after tracker substitution; say in `providers.md` § Command files that host blocks never sit inside or between tracker pairs, and add a case.
  **Confidence:** possible
  **Evidence:** `related-knowledge.md` row tracker-true-block-between-group-and-false-block-breaks-none-render; `plan-v1-draft.md:411`.
- **Scope Task 1's corpus no-change check by marker presence.** `a workflow with no host block renders unchanged on every host` and the DONE WHEN "every shipped workflow renders byte-identical on every host" will meet `bkit-manage.md`, the first source with host blocks, in Task 2; say the corpus check covers only sources without markers, or name it on Task 2's TEST FIRST.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:601`, `:606`
  **Confidence:** possible
  **Evidence:** Task 2 CREATE line at `plan-v1-draft.md:620` ("Host-only lines sit in `bkit:host` blocks").
- **Add a Gate 1 check for the build base.** The worktree has `### Managed-Run Rules`, while Task 2's restate and pointer tests key on `### Manager Rules` from local `dev` at or after `abf000cb2`; a check that the heading exists stops a build cut from the wrong base before Task 2's tests run.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:335`
  **Confidence:** likely
  **Evidence:** `.worktrees/1073-prepare-install-across/.bkit/core/.agents/rules.md:179`; `.bkit/core/.agents/rules.md:186-192` on local `dev`.

## OUT OF SCOPE

- **Render-side fix for kn-43 on the existing tracker markers.** Collapsing the doubled blank lines that prettier-forced marker spacing leaves in every current mirror is its own render change, beyond the host-block case this plan needs.
- **Per-host isolation of `.agents/skills/` for the existing six workflows.** The overlap is an accepted advisory (`antigravity-codex-skill-overlap`) today; giving every host only its own workflow skills would be a separate issue across all workflows.
- **Unknown-noun detection for every workflow.** Extending `unknownCalls` so it flags unknown nouns and unquoted `bkit` calls in all workflows, not only the manager, would harden the existing six as well.
