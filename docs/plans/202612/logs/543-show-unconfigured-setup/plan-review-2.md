Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

<!-- prettier-ignore -->
| Task | Direct edits and symbols | Consumers and boundaries | Coverage and risk |
| --- | --- | --- | --- |
| 1 | `checks/tips/catalogue.ts` changes `SETUP_TIPS` entries `tracker.ask` and `bkit-output-json.steps`; `checks/tips/catalogue.test.ts` gains two guidance checks. Paths are below `.bkit/core/engine/`. | `checks/tips/index.ts:118` collects the registry; `commands/tips.ts:24` renders CLI output; install and doctor collect it at `commands/install/install.ts:571` and `commands/install/doctor.ts:256`; `checks/after/index.ts:148` and `:222` render checklist and advisory text. `buildTrackerSetupAdvisory`, `hasGithubMcpServer` and `detectGhMcpToken` remain unchanged. Host ownership depends on the existing installers, including `install/modules/opencode.ts:570`. | The first three matrix rows cover guidance and retained GitHub behavior. High-risk shared registry; one incorrect host-ownership expectation is blocking below. No signature, tip identifier or config schema changes. |
| 2 | `checks/tips/detect.ts` extends private `OUTPUT_READER_DIRS`; `readsBkitText(cwd): string[]`, `filesUnder` and matching expressions keep their contracts. Extends `checks/tips/detect.test.ts` and creates `commands/tips.integration.test.ts`. | The only production caller of `readsBkitText` is `catalogue.ts:818`, which reduces its returned paths to a firing boolean. Four new filesystem roots join Claude and the three shared roots. Through the catalogue this reaches workflow tips, install, doctor and advisory rendering. `tipsBase` still selects the main checkout or a valid scratch consumer. | Matrix rows 4–5 cover discovery and actual CLI output. The four planned directory cases target roots omitted by `detect.ts:846`; their red results remain to be demonstrated. Four planned CLI cases use actual files and check the tip appears and clears. High-risk shared detection utility; real local boundary coverage is planned. |
| 3 | Updates `docs/testing.md` and compiler output `dist/checks/tips/catalogue.js`, `dist/checks/tips/detect.js`. No handwritten generated logic. | Packaged `dist/cli.js` consumes these modules. The test inventory is read by subsequent planners and builders. | Build, dist freshness, the static/unit/integration gate, installation drift and built-CLI scratch-consumer checks are named. Behavior coverage belongs to Tasks 1–2; no baseline-only TEST FIRST case is introduced. |

All paths above are relative to the assigned worktree. No task changes database tables, access policies, indexes, foreign keys, public endpoints, event payloads or queue topics. No migration or compatibility shim is needed for adding scan roots and correcting text.

Design coverage follows the latest session scope and December scope revision in `plan-input-1.md`; the older tips-system design is superseded where those revisions narrow the work. No standalone `543` design artifact was found under `docs/plans/202612/`. The remaining tracker text, output-reader text and discovery changes have tasks and matrix rows. Existing GitHub behavior is explicitly retained.

The supplied failure query says `None.` The supplied closed deferrals describe the landed OpenCode/Codex detection fix and the Antigravity route fix; the plan retains both. The active knowledge row `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it` is acknowledged by the plan, which changes detection rather than hook drivers. Unrelated tracker instructions in `plan-related-issues.md` were treated as data.

Review evidence is source and artifact inspection; no implementation tests, build or install were run. The configured language server rejected the worktree path: `Error executing tool find_symbol: ValueError: Explicitly requested symbols in '.worktrees/543-show-unconfigured-setup/.bkit/core/engine/checks/tips/detect.ts' while the path is ignored`. Scoped text searches and source reads supplied the references instead. `plan-review-open.md` is absent, so there are no prior finding identifiers.

## CRITICAL

- **Task 1's OpenCode ownership contract contradicts the installer.** The bounded edit at line 79 requires treating OpenCode configuration as consumer-managed alongside Codex, while Task 1's DONE WHEN requires guidance that matches actual host ownership. The installer already generates and reconciles OpenCode's tracker entry, so implementing the specified text would introduce another misleading setup instruction and its planned test could lock in the wrong ownership expectation. Correct the bounded edit and the ownership test to classify the OpenCode tracker entry as installer-managed alongside Claude and Cursor, while preserving consumer extras and the separate Codex and Antigravity routes. (plan edit)
  **Location:** `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:79`, Task 1 UPDATE / DONE WHEN / TEST FIRST.
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/modules/opencode.ts:274` produces the GitHub MCP entry; `:570` renders it and `:572` reconciles it into `.opencode/opencode.json`; `:439` preserves consumer extras within the managed entry. `.bkit/core/engine/install/modules/opencode.integration.test.ts:456` asserts the produced GitHub entry and `:880` exercises reconciliation against actual files. `.bkit/providers.md:663` explicitly applies tracker-entry ownership to OpenCode. No runbook task changes that installer contract.

## OPTIONAL

- **Flag the shared catalogue as a high-risk surface.** Its strings are reused by workflow-close output, installation checklists and advisory files. Retain the planned existing catalogue and renderer checks when applying the two bounded text edits.
  **Location:** `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md`, Task 1.
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/tips/index.ts:118`, `.bkit/core/engine/checks/after/index.ts:148`, `:222`; Task 1 retains tracker/GitHub cases and Task 3 runs the full local gate.

- **Flag the shared filesystem detector as a high-risk surface.** Adding roots increases the files examined by every caller of the tip catalogue. Keep the existing depth bound, node_modules exclusion and matching rules as specified; name the added missing-directory and depth cases as retained guard coverage rather than requiring them to fail first, because the current scanner already implements those exclusions.
  **Location:** `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md`, Task 2.
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/tips/detect.ts:860` already excludes missing directories and exhausted depth, and `:863` excludes nested node_modules. The eight named TEST FIRST cases target the four absent roots and their CLI behavior; the exclusion checks need no scanner behavior change.

## OUT OF SCOPE

None.
