Enforced: true
Red: 17
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide retains every required baseline section and role field" | red | failure: expected '# Trackers\n\n{{BKIT_MANAGED_MARKER}}…' to contain 'Set up the tracker' |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker adoption requires a complete approved proposal before writes" | red | failure: expected -1 to be greater than -1 |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide preserves local reruns and separate refresh choices" | red | failure: expected '# Trackers\n\n{{BKIT_MANAGED_MARKER}}…' to contain 'follow our tracker guide' |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide examples parse with installed plan and blocker readers" | red | failure: expected '' to contain '<!-- bkit:task 1 start -->' |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker hierarchy matches the approved diagram and text ownership" | red | failure: expected '' to contain 'padding: 12' |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker diagram exception remains confined to the guide hierarchy" | red | failure: expected '- **Mermaid for diagrams:** Draw ever…' to contain 'Exception:' |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "filing starters expose exactly Feature Task and Bug types and labels" | red | failure: expected [ 'bkit-bug.yml', …(2) ] to deeply equal [ 'bkit-bug.yml', …(2) ] |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "filing starters preserve all consumed headings and reference fields" | red | failure: bkit-feature.yml missing: expected false to be true // Object.is equality |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "a settled Feature can use change evidence and enter planning" | red | failure: bkit-feature.yml missing: expected false to be true // Object.is equality |
| 2 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | failure: expected [ …(82) ] to include '.github/ISSUE_TEMPLATE/bkit-feature.y…' |
| 3 | `.bkit/core/engine/checks/before/repo.test.ts` "checks renamed Task form caps and reports its actual path" | red | failure: expected null to match object { id: 'bkit-tasks-form-stale', …(1) } |
| 3 | `.bkit/core/engine/checks/before/repo.test.ts` "checks both Task and legacy change form caps during transition" | red | failure: expected null to match object { id: 'bkit-tasks-form-stale', …(1) } |
| 3 | `.bkit/core/engine/checks/before/index.test.ts` "reports the renamed Task form cap advisory through normal preflight" | red | failure: expected [] to have a length of 1 but got +0 |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "connected install and upgrade offer the exact tracker adoption sentence" | red | failure: expected '[bkit-install] Set bkit.tracker.defau…' to contain 'Follow the template in `.bkit/tracker…' |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "disconnected install and upgrade expose the self-contained guide without tracker setup calls" | red | failure: expected '# Trackers\n\n<!-- bkit:managed v6.2.…' to contain 'Set up the tracker' |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "guide template updates name the changed embedded source" | red | failure: expected '' to contain 'Templates updated' |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "renamed forms report added and removed starters without applying copies" | red | failure: expected [] to include '.github/ISSUE_TEMPLATE/bkit-feature.y…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

Found 0 warnings and 0 errors.
Finished in 133ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

````

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

(node:50399) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (122 tests | 9 failed) 437ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 1ms
     ✓ does NOT contain Configure private-repo auth step 0ms
     ✓ does NOT contain insteadOf git auth-shim 0ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 0ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 6ms
       ✓ no template comment says a marker is inert on workflow_dispatch 0ms
       ✓ no template doc says markers are inert on a dispatch 3ms
       ✓ every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS 0ms
       ✓ gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI 1ms
     ✓ Check Default Branch Lags Dev step (promotion-lag warning) (5)
       ✓ ships the Check Default Branch Lags Dev step 0ms
       ✓ fires only on dev pushes (not PRs, not other branches) 0ms
       ✓ keys ONLY on consumed-from-default-branch surfaces (renovate config + workflows) 0ms
       ✓ is token-free (default branch read at runtime, so the step is identical per repo) 0ms
       ✓ is non-blocking — warns via ::warning:: and never exits non-zero 0ms
     ✓ ships the bkit-stub:coverage block commented, per-tier (unit + integration reports) 0ms
     ✓ ships the unit coverage report reading the floor file and running on every event 0ms
     ✓ ships the bkit-stub:e2e-coverage block commented (Playwright E2E coverage report) 0ms
     ✓ ships the reference lane-name stubs (web, device, reset, deploy, health) 0ms
     ✓ never inlines a PR title into a run: body (GitHub Actions script injection) 0ms
     ✓ parts of the workflow that guard something (2)
       ✓ the capstone runs on !cancelled(), never always() 0ms
       ✓ a pull request keys its run on its number and the default branch queues 0ms
   ✓ consumer renovate template (.bkit/templates/.github/renovate.json5) (26)
     ✓ template file exists 0ms
     ✓ targets the dev branch (required for bkit branch-protection convention) 0ms
     ✓ merges base-branch config so dev-side renovate.json5 edits take effect 0ms
     ✓ ships chore(deps): commit-message prefix to match conventional-commit history 0ms
     ✓ extends Renovate's config:best-practices baseline (digest pinning, abandonment flags, config migration) 0ms
     ✓ restores the 7-day npm release-age gate that config:best-practices lowers to 3 days 0ms
     ✓ never rebases a Renovate PR by itself (no CI re-run when another PR merges) 0ms
     ✓ does not extend a renovate-local preset (the copy is the whole config) 0ms
     ✓ holds routine updates on the dependency dashboard and disables automerge by default 0ms
     ✓ enables osvVulnerabilityAlerts (CVE-driven PRs bypass dashboard approval and schedule) 0ms
     ✓ enables lockFileMaintenance behind dashboard approval with automerge off 0ms
     ✓ ships the pnpm-11 OOM mitigation: worker-cap env + Renovate minimumReleaseAge (#308) 0ms
     ✓ does not fence bkit-renovate.yml (the consumer owns that runner) 0ms
     ✓ does not fence bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ ignores the bkit-owned mirror trees so Renovate doesn't scan them (#132) 0ms
     ✓ keeps archived plans, test directories and fixtures out of the scan, and repeats the preset's defaults 0ms
     ✓ holds major bumps on the dependency dashboard until approved 0ms
     ✓ tracks off-manifest pins through one regex custom manager (Dockerfile, bkit-cloud.md, workflows) 0ms
     ✓ disables Renovate for the @cbartens/bkit package itself (#132) 0ms
     ✓ uses pinDigests for the github-actions manager (KN-3 SHA-pinning) 0ms
     ✓ collapses routine non-major bumps into one shared group with automerge disabled 0ms
     ✓ scopes multi-package ecosystem groups to majors only (non-majors fold into the unified group) 0ms
     ✓ sets root and lockfile schedules to at any time so approved ticks open on the next wake 0ms
     ✓ renovate groups custom.regex updates into one pinned-tools PR, pnpm into the non-major group 0ms
     ✓ references the JSON schema for editor validation 0ms
     ✓ no longer carries a GitHub Packages read-auth hostRules anchor 0ms
   ✓ self-hosted renovate workflow template (.bkit/templates/.github/workflows/bkit-renovate.yml) (#325) (12)
     ✓ template file exists 0ms
     ✓ runs renovatebot/github-action SHA-pinned (KN-CORE-5) on the configurable runner (#362) 0ms
     ✓ pins an exact Renovate release with a dated-lookup annotation the custom manager reads 0ms
     ✓ wires RENOVATE_GIT_AUTHOR from a repo variable (portable commit author for org repos) 0ms
     ✓ wakes on a schedule cron + workflow_dispatch (logLevel / dryRun inputs) 0ms
     ✓ serialises runs (concurrency group, no cancel-in-progress) 0ms
     ✓ authenticates with BKIT_GH_TOKEN, never the default GITHUB_TOKEN 0ms
     ✓ no longer injects private-registry auth (bkit is on the public npm registry) 0ms
     ✓ scopes to this repo only (no org-wide autodiscover) 0ms
     ✓ allow-lists the PNPM_* env so renovate.json5's env block is not rejected (allowedEnv) 0ms
     ✓ never INJECTS model/tracker secrets into the runner (security.md § token isolation) 0ms
     ✓ uses least-privilege job permissions (contents: read) 0ms
   ✓ trivy scan workflow template (.bkit/templates/.github/workflows/bkit-trivy.yml) (#547) (9)
     ✓ runs the trivy image pinned by tag and digest, never the hijackable actions 0ms
     ✓ never pins a release published by the March 2026 compromise (0.69.4 - 0.69.6) 0ms
     ✓ scans dev dependencies, or a dev-tooling lockfile reads as zero packages 0ms
     ✓ fails on HIGH and CRITICAL across lockfiles, config and secrets 0ms
     ✓ skips the bkit-owned templates tree 0ms
     ✓ leaves pnpm-lock.yaml to the dependency-audit gate once that gate is adopted 0ms
     ✓ reads .trivyignore.yaml only when the repo has one 0ms
     ✓ runs daily as well as on change, since advisories land without a code change 0ms
     ✓ uses a read-only token and reads no secret 0ms
   ✓ cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Dockerfile) (#1126) (2)
     ✓ switches to a non-root USER after the consumer-extensions section (Trivy DS-0002) 0ms
     ✓ ensures the ubuntu user exists, sets a writable WORKDIR, and exposes Corepack/pnpm paths for non-root installs 0ms
   ✓ health check workflow template (.bkit/templates/.github/workflows/bkit-health.yml) (6)
     ✓ runs after every finished bkit-ci run on the default branch, whatever its conclusion 0ms
     ✓ probes only when production serves the CI run's commit 0ms
     ✓ fails, rather than skips, when it cannot read what production serves 0ms
     ✓ passes the CI run's commit through env:, never inlined into a run: body 0ms
     ✓ names every job with the bkit- prefix 0ms
     ✓ is the one health workflow the CI template points at 1ms
   ✓ example dependabot template (.bkit/templates/.github/dependabot.yml) (4)
     ✓ does not exclude bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ holds new releases behind a 7-day cooldown 0ms
     ✓ disables automatic version-update PRs by default (open-pull-requests-limit: 0) while keeping security updates 0ms
     ✓ never rebases a Dependabot PR by itself (no CI re-run when another PR merges) 0ms
   ✓ .bkit/.env.example keys are BKIT_-prefixed (direnv isolation) (3)
     ✓ assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_* 0ms
     ✓ every assigned key starts with BKIT_ 0ms
     ✓ vendor API keys are BKIT_-prefixed 0ms
   ✓ consumer .prettierignore template (.bkit/templates/prettierignore.example) (7)
     ✓ template file exists 0ms
     ✓ carries no bkit:start / bkit:end block (bkit never writes a template) 0ms
     ✓ prettier ignores the committed run log run-tests-1.md: true 2ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 0ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 0ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 0ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 0ms
   ✓ templates (4)
     ✓ every template that can carry a comment says it is an example bkit install does not write 11ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 6ms
     ✓ keeps capability rules as a starter, not a product register 0ms
     ✓ generates capabilities.md and Mermaid from the wrapper 0ms
   ✓ launchd GUI-env templates (.bkit/templates/scripts/launchd/) (9)
     ✓ ships the loader, the LaunchAgent plist and the env example 0ms
     ✓ bkit-launchd-env.sh (5)
       ✓ is POSIX shell that fails on unset variables but not on one failing key 0ms
       ✓ reads the env file from the positional arg or BKIT_LAUNCHD_ENV 0ms
       ✓ checks key identifiers against [A-Za-z0-9_] 0ms
       ✓ skips without launchctl on PATH (Linux CI) 0ms
       ✓ hands the value to launchctl, but logs key names only 0ms
     ✓ bkit-launchd.plist (2)
       ✓ is a LaunchAgent that loads at login and re-runs on env-file writes 0ms
       ✓ keeps {{SCRIPT_PATH}} / {{ENV_FILE}} raw for the consumer to fill 0ms
     ✓ bkit-launchd.env.example (1)
       ✓ ships example BKIT_ token keys with empty values 0ms
   ✓ .bkit/templates.md gate tool scripts (consumers copy and run them) (5)
     ✓ lists bkit:slop:delta as the bkit ci slop verb 0ms
     ✓ lists the graphify scripts under bkit:graph names 0ms
     ✓ lists a lint value that runs Oxlint type-aware with the shipped config and fails on any hit 0ms
     ✓ ships the .oxlintrc.json the lint value names, with its five test rules at error 0ms
     ✓ lists every script the default gates chain, except test and build 0ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 382ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 3ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 0ms
   ❯ tracker filing guide and authoring diagram exception (#1079) (6)
     × tracker guide retains every required baseline section and role field 6ms
     × tracker adoption requires a complete approved proposal before writes 1ms
     × tracker guide preserves local reruns and separate refresh choices 1ms
     × tracker guide examples parse with installed plan and blocker readers 0ms
     × tracker hierarchy matches the approved diagram and text ownership 0ms
     × tracker diagram exception remains confined to the guide hierarchy 2ms
   ❯ shipped GitHub issue form starters (#1079) (3)
     × filing starters expose exactly Feature Task and Bug types and labels 1ms
     × filing starters preserve all consumed headings and reference fields 0ms
     × a settled Feature can use change evidence and enter planning 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 9 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker filing guide and authoring diagram exception (#1079) > tracker guide retains every required baseline section and role field
AssertionError: expected '# Trackers\n\n{{BKIT_MANAGED_MARKER}}…' to contain 'Set up the tracker'

- Expected
+ Received

- Set up the tracker
+ # Trackers
+
+ {{BKIT_MANAGED_MARKER}}
+
+ > [!CAUTION]
+ > **Purpose:** Reference for the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`. The installer does not consume this file: there is no `trackers.md` substitution. The per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site. This file documents the marker contract, the per-tracker conventions shared across call sites, and the issue shapes workflows read (§ Issue shapes).
+ >
+ > **Rules:**
+ >
+ > - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
+ > - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds the marker contract and the operational reference for each tracker.
+ > - This file ships to every project that installs bkit. Describe the current setup only.
+ > - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
+ > - The tracker takes one of four values: `github`, `linear`, `jira` or `none` (no tracker wired, the default).
+ > - To add a tracker:
+ >   - Add its value to the enum in `.bkit/core/engine/install/manifest.ts`.
+ >   - Document its MCP server under `mcpServers.<name>` in `.bkit/shared/.mcp.json` and `.bkit/shared/.cursor/mcp.json`.
+ >   - Add a `<!-- bkit:tracker <name> -->` block after the last tracker block at every call site, and extend `GROUP_RE` in `.bkit/core/engine/render/trackers.ts`.
+ > - No `none` marker exists. No-tracker content goes in a `false` block.
+
+ ## Workflow comment delivery
+
+ The engine may append routine reports to its own eligible progress comment. Ownership comes from an explicit repo-info session or an exact workflow run, never another active run. A later human or unrelated comment, missing ownership evidence, or a capacity rollover starts a new comment. Attention reports and terminal summaries always use new comments.
+
+ A session folder holds its random id, and the run's `workflow-started` row in `status.jsonl` holds the run's comment link, so a post after the run closed still joins its comment. The optional progress source cache lives under the repository's Git-common `bkit-outbox` directory, shared by linked worktrees. Losing it starts fresh. Remote text can confirm an owned comment, but never becomes the source of a replacement body. Reconciliation reads a bounded newest-created window, including paginated provider responses.
+
+ Preparation, delivery, reconciliation, receipt and friction failures are nonfatal. When `tracker.done` is false and `commentFile` exists, attempt one new MCP comment from that file byte-for-byte. MCP fallback never edits prior tracker content. Record best-effort redacted friction and continue substantive work even when the file or fallback is unavailable.
+
+ ### Verified provider contracts
+
+ Live contract evidence version 1 verified the following boundaries through the production transports. Every selected body budget counts the complete Markdown source in UTF-16 code units, including markers and part labels. These budgets are conservative delivery ceilings, rather than promises of each provider's maximum.
+
+ <!-- prettier-ignore -->
+ | Provider | Selected body budget | Observed counting boundary | Inspection and edit contract |
+ | --- | --- | --- | --- |
+ | GitHub | 65,536 | 262,144 UTF-8 body bytes accepted; the next byte rejected for ASCII and non-BMP text. | REST create/edit and GraphQL read agree on numeric comment/author IDs, timestamps and Markdown fingerprints. `last`/`before` pagination retains newest-created order after an older edit. |
+ | Linear | 100,000 | 100,000 Unicode scalars accepted; the next scalar rejected for ASCII and non-BMP text. UTF-16 counting stays conservative. | GraphQL create/edit/read return stable comment/user IDs, timestamps and Markdown fingerprints. Cursor pages are sorted by creation time before selecting the newest comments. |
+ | Jira Rovo | 32,767 | The selected ASCII/non-BMP payloads pass. Markdown-to-ADF conversion changes the raw-source boundary; larger payloads can fail with `CONTENT_LIMIT_EXCEEDED`. No universal raw-source maximum is claimed. | Deployed tool schemas accept ID-based edits and `responseContentFormat: markdown`, `view: evidence`, creation ordering and offset pagination. Require returned Markdown format, stable author/comment IDs and matching fingerprints before editing. |
+
+ All three preserve the generated h6 marker on the tested bodies. Repeated reads remain stable, an external edit starts fresh progress, and a terminal report creates a separate comment. Discarded acknowledgments can be recognized by bounded reads; inconclusive recognition tries a new comment and can duplicate an accepted report. Exhausted writes produce real best-effort friction and allow later reporting to continue. These probes do not establish universal notification silence: GitHub and Linear subscriber settings and Jira project notification schemes still apply.
+
+ ## Marker contract
+
+ Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.
+
+ In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.
+
+ ### Per-tracker group (`github` / `linear` / `jira`)
+
+ Every call site is one group of consecutive `github` → `linear` → `jira` blocks, optionally followed by a `false` block that holds a substantive no-tracker rendering. Without a `false` block, the no-tracker rendering is a generic message, written at resolution time.
+
+ ```text
+ <!-- bkit:tracker github start -->
+ mcp__github__… call
+ <!-- bkit:tracker github end -->
+ <!-- bkit:tracker linear start -->
+ mcp__linear__… call
+ <!-- bkit:tracker linear end -->
+ <!-- bkit:tracker jira start -->
+ mcp__jira__… call
+ <!-- bkit:tracker jira end -->
+ ```
+
+ Resolution:
+
+ - Each tracker → its own block.
+ - `none` → the group's trailing `false` block, or `_No tracker connected, skip step._` when the group has none.
+ - A list-number prefix (`3. `) before the group is kept on the kept block or stub.
+ - A block outside a full group is an orphan. Under `jira`, a group with no `jira` block stays whole, so its markers surface as orphans.
+
+ ### Conditional blocks (`bkit:tracker true` / `bkit:tracker false`)
+
+ These blocks gate content that is the same for every tracker on whether a tracker is wired at all. They are the only markers for the no-tracker case, and there is no `none` marker.
+
+ - `<!-- bkit:tracker true start/end -->` — kept when a tracker is connected (`github`, `linear` or `jira`), and removed entirely under `none`, with no stub. It holds shared content, such as a comment's `{BODY}` fence, that is identical for every tracker.
+ - `<!-- bkit:tracker false start/end -->` — kept only under `none`, and removed when a tracker is wired. It holds substantive no-tracker behaviour (`issue-id-extraction`, `fid-format`, `pr-body-marker`, `pr-body-metadata`). A `false` block directly after a tracker group is that group's `none` rendering. A standalone `false` block is resolved on its own.
+
+ ```text
+ <!-- bkit:tracker true start -->
+ … shared content (kept when wired; removed under none) …
+ <!-- bkit:tracker true end -->
+ ```
+
+ Conditionals are resolved after the group pass, so a group nested inside a kept `true` block resolves first. A removed block consumes its leading newline and indentation, so it leaves no blank gap. An unbalanced `start`/`end` is an orphan.
+
+ **Inline form:** a `true` block may sit inside a line to add wired-only words to text `none` shares, e.g. `before<!-- bkit:tracker true start --> wired-only words<!-- bkit:tracker true end --> after`. A removed block also consumes the whitespace right before its marker, so keep exactly one separating space on each side of the inserted words: inside the block, with the `start` marker glued to the text before it, or before the marker, with a space after the `end` marker (`N. <start>words<end> rest` keeps its list number). A `false` block placed right after the `true` block carries the `none` wording when it differs. The `none` render then stays equal to the text outside the blocks (`render/trackers.test.ts` § none render baselines).
+
+ **Numbered-step rule:** Never wrap a numbered list item's number inside a `true` block, because under `none` the whole item vanishes and leaves a numbering gap (`1, 6, 7`). For a numbered step whose body is tracker-only:
+
+ - Keep `N.` outside the markers.
+ - Pair the `true` body with a trailing `false` stub.
+ - Put the `false` block on the same line as `true end`, with a single leading space before the stub, so the stub renders inline (`N. _stub_`) rather than as a dangling continuation:
+
+ ```text
+ N. <!-- bkit:tracker true start -->
+    … tracker-only body (tracker groups allowed inside) …
+    <!-- bkit:tracker true end --><!-- bkit:tracker false start --> _No tracker connected, skip step._<!-- bkit:tracker false end -->
+ ```
+
+ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected, skip step._` under `none`, so the number survives on one line. The bare-`true` "removed, no stub" form is for checklist `- [ ]` gate items, where vanishing is correct because a stub bullet would be noise.
+
+ ## Interaction catalog
+
+ `.bkit/workflows.md` refers to the per-tracker call sites by these names. Each one is an inline `github` / `linear` / `jira` group, and the authoritative bodies are inline in the workflows. In the `none` column, most sites collapse to the generic `_No tracker connected, skip step._`. A few carry a substantive trailing `false` block, shown in the table, for their no-tracker function.
+
+ <!-- prettier-ignore -->
+ | Interaction | Purpose | github | linear | jira | none |
+ | --- | --- | --- | --- | --- | --- |
+ | `rule-block` | CAUTION-block tracker/labels/comments rules | rules prose | rules prose | rules prose | "not configured" stub |
+ | `issue-id-extraction` | Step 1 `ISSUE_ID` resolution: `bkit fids parse --prompt-file` reads the session prompt. No match → `bkit fids parse --branch` on the named `FID` / `feat/{FID}` branch (issue id counts only with a `.bkit/issues.jsonl` feature row); none → `ISSUE_ID=""`, no-issue warning, issue-tied calls skipped; non-slug branch suffix → stop. Never creates an issue | `<id>`, `<github_issue>`, `GitHub issue:`, `ISSUE-N`, `#N`, `owner/repo#N` and `/issues/N` links into the `origin` repo; then FID / branch recovery | `<id>`, `<linear_issue>`, `Linear issue:`, `issue KEY`, `ISSUE-KEY`, `/issue/KEY` links with the `bkit.tracker.linear.team` prefix, a bare key only with `bkit.tracker.linear.team` set; then FID / branch recovery | `<id>`, `<jira_issue>`, `Jira issue:`, `issue KEY`, `ISSUE-KEY`, `/browse/KEY` links on the `bkit.tracker.jira.site` host with the `bkit.tracker.jira.project` prefix, a bare key only with `bkit.tracker.jira.project` set; then FID / branch recovery | no issue; `ISSUE_ID=""` |
+ | `fid-format` | FID slug regex assertion. `ISSUE_ID` empty (any tracker) → any lowercase slug; a minted FID has no all-digit word; a finished minted name repeats as `-b`, `-c`, … (`bkit fids resolve`) | `^[0-9]+-[a-z0-9-]+$` | `^[a-z]+-[0-9]+-[a-z0-9-]+$` | `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` | no strict assert |
+ | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
+ | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
+ | `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
+ | `issue-update-review` | phase Close hand-off (non-terminal) | no-op (label carries) | `save_issue` state `bkit.tracker.linear.review` | transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-failed` | Failure Path additive `bkit:failed` | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes) | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
+ | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
+ | `issue-blockers-check` | Gate on open blockers | parse body marker → read states | `get_issue` relations | JQL `linkedIssues(KEY, "is blocked by") AND statusCategory != Done` | skip |
+ | `kill-switch-check` | Re-read the labels after the push (build Step 16, debug Step 11); the run is already finished, so an absent `bkit:auto` stops nothing and only adds a line to the final message; skipped when `ISSUE_ID` empty | label check | label check | label check | inactive |
+ | `pr-body-metadata` | Parse PR-body issue / FID marker; FID-only marker (no issue) → `issueId: null`, `/bkit-auto` fails closed | `pull_request_read` + parse | same (GitHub PR) | same (GitHub PR) | FID-only, no fail-closed |
+ | `pr-body-marker` | Literal PR-body marker line; no issue → `<!-- bkit:fid={FID} -->` alone | `<!-- bkit:issue=#{ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:fid={FID} -->` |
+
+ The set of phase labels, and how additive labels work, are in `.bkit/workflows.md` § Tracker Integration.
+
+ ## Issue shapes
+
+ Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue takes one of three shapes. People file them through the example forms (`.bkit/templates.md` § Issue forms). An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.
+
+ - Settled single-PR work defaults to a `change`-shape issue with `### Tasks` blocks, `next:build` and `/bkit-build`. When unsure on a settled single-PR change of `<= 10` tasks with no multi-step handoff or migration trigger, choose `next:build`.
+ - Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
+ - Choose `/bkit-design` (`idea` shape, `next:design`) from the work alone (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never from whether a human is live (attended or unattended mode).
+ - When 1-3 bounded questions remain before a workflow starts, propose any obvious default, ask the human upfront, wait for the answers if needed, record the decisions in the issue, write `### Tasks` and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger above applies). Never defer 1-3 minor or obvious defaults to `/bkit-plan`.
+ - Add no unscheduled mid-workflow pauses, while keeping scheduled decision points (such as `/bkit-design` Step 3 — Grill) as defined.
+
+ <!-- prettier-ignore -->
+ | Shape | When | Next command | Sections (**required**) |
+ | --- | --- | --- | --- |
+ | idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, References |
+ | change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, References |
+ | bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, References |
+
+ **Change shape syntax** (the plan keeps it word for word):
+
+ - Success Criteria: <=5 bullets, each an observable outcome.
+ - Edge Cases: `| Scenario | Expected Behavior |`.
+ - Derived Test Matrix: `| Test description | Type | Target file |` in the issue; the plan form is the four columns `Test description | Type | Target file | Task`, with `Task` last. Type = the lowest tier that exercises the test, named as in `docs/testing.md`. Exactly one task covers each row.
+ - Tasks, in build order, as task group and task blocks (`docs/templates/bkit-plan.md` § Agent Execution Runbook), sized by `package.json` `bkit.workflows.tasks`:
+   - Pack tasks into the fewest groups where each group holds <= `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and <= `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25), without splitting off a 0-test docs or rebuild tail group when the preceding group has room.
+   - Each task has 1 to `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across <= `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3), or `n/a — {reason}` for docs, config, a pure refactor, or E2E / @live only.
+   - The fields are the plan's: `CREATE` / `READ` / `UPDATE` / `DELETE` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `DEPENDS ON` (task numbers, in the same or an earlier group), `DONE WHEN`, `TEST FIRST`, and `TEST EXCEPTION` (owner only), which counts once it is committed alone in the plan.
+   - An issue's `TEST EXCEPTION` is a request. Convert copies it word for word, `bkit tests green` refuses it (`exception-refused`, or its tests stay `unproven`), and the owner confirms it at the build's Decision Pause, where Accept rewrites it with the owner's reason and date.
+   - With a plan file, the build reads both. Where the issue and the plan disagree, the newer text wins, and comments posted after the plan's last commit send the build through convert before any code.
+
+   The form `.github/ISSUE_TEMPLATE/bkit-change.yml` shows the same fields:
+
+   ```text
+   <!-- bkit:group 1 start -->
+   ### TASK GROUP 1: {title}
+   <!-- bkit:task 1 start -->
+   - [ ] **TASK 1:** {change}
+     - **UPDATE:** `{symbol}` in `{file}`: {what}
+     - **READ:** `{file}`: {what}
+     - **DONE WHEN:** {verifiable check}
+     - **TEST FIRST:**
+       - `{test file}` `{test name}` fails on {what goes wrong}
+   <!-- bkit:task 1 end -->
+   <!-- bkit:task 2 start -->
+   - [ ] **TASK 2:** {change}
+     - **CREATE:** `{new file}`: {what}
+     - **DELETE:** `{symbol}` in `{file}`: {what}
+     - **DEPENDS ON:** 1
+     - **DONE WHEN:** {verifiable check}
+     - **TEST FIRST:**
+       - `{test file}` `{test name}` fails on {what goes wrong}
+     - **TEST EXCEPTION:**
+       - `{test file}` `{test name}` — {owner's reason}
+   <!-- bkit:task 2 end -->
+   <!-- bkit:group 1 end -->
+   ```
+
+ - `/bkit-build` with no plan converts the issue into a plan first. Nothing ticks issue boxes.
+
+ **Machine-read lines** — exact syntax, anywhere in the body. Nothing else in References is fetched:
+
+ <!-- prettier-ignore -->
+ | Line | Read by | Effect |
+ | --- | --- | --- |
+ | `**Parent design:** [{FID}-design.md](https://github.com/{OWNER_REPO}/blob/dev/docs/plans/{YYYYMM}/{FID}-design.md)` | plan Step 1 | sets `PARENT_FID` → design = spec source; absent → the design made on the same issue (`bkit fids design`) |
+ | `**Workstreams:** WS-1, WS-2` | plan Step 1 (`bkit fids design`) | the `WS-N` ids the plan covers → plan-generate Context; plan scoped to those workstreams of the parent design; absent → the whole design |
+ | `**Audit reports:** docs/audits/{YYYYMM}/{slug}.md (findings {ids})` | plan Step 1 | each path → `AUDIT_PATHS`; path not a file → Failure Path |
+ | `###### bkit:blocked-by start` · `- #{N}` per line · `###### bkit:blocked-by end` | build `issue-blockers-check` (github; linear / jira → native relations) | any listed issue open → build stops |
+ | `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
+ | `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |
+
+ **References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the issue type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
+
+ **Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:
+
+ <!-- prettier-ignore -->
+ | Source | Shape | Carry |
+ | --- | --- | --- |
+ | audit run, tracker wired, no open audit parent for its template (`Parent: missing`) | audit parent (below) | template path line |
+ | audit `Suggested Issues` row | by `Next Step`: `/bkit-design` → idea; `/bkit-plan`, `/bkit-build` → change; `/bkit-debug` → bug; `manual` → plain task | `**Audit reports:**` line with row's finding IDs; sub-issue of the template's audit parent (linear → `parentId`; jira → `parent`) |
+ | design `Suggested Plans` (`P-N`; 2+ → design summary next step; 1 → planned on the design's own issue) | one issue per plan, never per workstream; title = plan name; body = its deliverable and covered workstream scopes, spec left to design; filed in `Requires` order | `**Parent design:**` line; `**Workstreams:**` line = its `Covers` ids; blocked-by block = plan issues filed for its `Requires` (linear → `blockedBy` relation; jira → `Blocks` link, `inwardIssue` = blocker) |
+ | roadmap item with no issue (ledger row, audit candidate) | by recommended command, as audit row | ledger `key` / report path in References |
+
+ **Audit parent** — one standing issue per audit template, shared by every run of that template. No audit parent is opened per run, and none spans templates.
+
+ <!-- prettier-ignore -->
+ | Field | Value |
+ | --- | --- |
+ | Title | template H1 (`Security Audit`) |
+ | Body | names `docs/templates/bkit-audit-{slug}.md` verbatim (`@bkit-audit-generate` finds the parent by this path); run line `@bkit-audit-generate docs/templates/bkit-audit-{slug}.md #{N}` (linear / jira `KEY-N`); report path `docs/audits/{YYYYMM}/{slug}.md` |
+ | Labels | project's own (e.g. `maintenance`); no workflow, `next:*` or `bkit:*` label — it runs no workflow |
+ | Milestone | project's own, the way the repo already assigns milestones; none fits → empty |
+ | State | stays open; runs NEVER close it; filed issues reference it as `#N — {title}`, NEVER `Closes #N` |
+ | Children | every issue filed from its runs' `Suggested Issues`, always (github sub-issues; linear `parentId`; jira `parent`) |
+ | Comments | one `### Audit Summary: {slug}` comment per run — posted by the run when named or found; a newly filed parent gets the run's saved `parent-comment.md` as its first comment |
+
+ ## github — Projects v2 board (optional)
+
+ `issue-update-status` reads `package.json` `bkit.tracker.github` = `{ project, progress, review }`, which is non-secret and committed, and has the same shape as `bkit.tracker.linear` / `bkit.tracker.jira`:
+
+ <!-- prettier-ignore -->
+ | Key | Value | Default |
+ | --- | --- | --- |
+ | `project` | Board URL as the browser shows it: `https://github.com/orgs/<org>/projects/<n>` or `https://github.com/users/<login>/projects/<n>`; a trailing `/views/<n>` is fine. `false` = board sync off (silences `github-project-board-sync-unconfigured`). | absent → board sync skipped |
+ | `progress` | Status option name set when a phase starts | `In progress` |
+ | `review` | Status option name set on hand-off | `In review` |
+
+ The defaults match GitHub's Kanban and Team planning board templates. A `/orgs/` URL → MCP `owner_type: "org"`, and a `/users/` URL → `"user"`.
+
+ Board sync needs the `projects` toolset in the GitHub MCP server's `X-MCP-Toolsets` header (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `~/.gemini/config/mcp_config.json` on Antigravity — see `.bkit/providers.md` § MCP config asymmetry — GitHub tracker) and a `BKIT_GH_TOKEN` that reaches the board:
+
+ - An org board needs a fine-grained PAT with org Projects R/W.
+ - A personal board, or a token spanning owners, needs a classic PAT with `project`.
+
+ `update_project_item` finds the item by `item_owner` / `item_repo` / `issue_number`, and sets Status by option name. The sync is best-effort and never gates: a failure is retried once after 5s, and then the workflow continues. `Done` is never written: the ship terminal sets `review`, and a human moves the item to Done on acceptance (§ `issue-update-merged` in `.bkit/workflows.md`).
+
+ ## linear — notes
+
+ Linear `ISSUE_ID`s carry the team prefix (e.g. `TEAM-123`), and the FID inherits it (`team-123-slug`). GitHub FIDs are numeric-only (`123-slug`). With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. Cross-provider scripts must tolerate all three shapes. `bkit repo info` prints `trackerTeam` / `trackerProject` from `package.json` `bkit.tracker.linear.team` / `bkit.tracker.linear.project`. When they are null, the related search is unscoped. Linear has no separate project board: the issue state carries the status, so `issue-update-status` is a no-op.
+
+ Linear `save_issue` is all-or-nothing: one state or label name the team lacks rejects the whole call, valid fields included, and Linear never creates the missing name. A default team has states Backlog / Todo / In Progress / Done / Canceled / Duplicate and labels Improvement / Feature / Bug. Workflows therefore write labels and state in separate calls, labels first. Each label the transition adds (`add` from `bkit issues labels` / `bkit workflows fail`) is created first with `save_issue_label({ name })`, as a workspace label. An `already exists` answer counts as done. Phase start sets state `bkit.tracker.linear.progress` (default `started`, a state type every team has). Hand-off, Failure Path and ship terminal set state `bkit.tracker.linear.review` (default `In Review`); on a team without it the state call fails alone, is logged `Unapplied`, and the issue keeps its started state while `bkit:merged` / `bkit:failed` carry the hand-off. Label names resolve case-insensitively.
+
+ ## jira — setup and notes
+
+ bkit supports Jira Cloud only. `ISSUE_ID` is the issue key (`PROJ-123`), which gives the FID `proj-123-slug`. With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. The MCP server `jira` is the Atlassian Rovo MCP at `https://mcp.atlassian.com/v2/mcp`, with the header `Authorization: Bearer ${BKIT_JIRA_API_KEY}`. The engine speaks to the same server over HTTP with the same key (`initialize` → `Mcp-Session-Id` → `tools/call`), through `getJiraIssue`, `executeRead`, `addOrEditJiraIssueComment`, `editJiraIssue`, `transitionJiraIssue` and `searchJiraIssuesUsingJql`. The `jira` MCP server is the fallback when a verb prints `tracker.done: false`. Workflows run locally, and no Jira-side trigger starts cloud runs.
+
+ <!-- prettier-ignore -->
+ | `package.json` `bkit.tracker.jira` key | Value |
+ | --- | --- |
+ | `site` | `https://<site>.atlassian.net` — every call's `cloudId`; bare `<site>` rejected |
+ | `project` | project key (`PROJ`); scopes related search + `bkit-utility-update-tracker`; absent → unscoped |
+ | `progress` | status phase start moves to; default `In Progress` |
+ | `review` | status hand-off, Failure Path and ship terminal move to; default `In Review` |
+
+ **Setup** (once):
+
+ 1. An org admin opens https://admin.atlassian.com → the org that owns `<site>.atlassian.net` → **Rovo** → **Rovo MCP server** (or searches the admin for `mcp`) → **Authentication**, and turns **Allow API token authentication** on. Under **Permissions**, allow **Read**, **Write** and **Search**. **Delete** and **Manage** are not needed. **Connectors** is the wrong page, and **Domains** applies to OAuth only.
+ 2. Each person opens https://id.atlassian.com/manage-profile/security/api-tokens → **Create API token with scopes** (not classic) → app **Atlassian MCP V2** (not **Jira**, not **Atlassian MCP**) → the Jira read / write / search scopes (`read:jira:agent-interface`, `write:jira:agent-interface`, `search:jira:agent-interface`). Copy the token, which is shown once, into `BKIT_JIRA_API_KEY` in `.bkit/.env`, then run `direnv allow`. The token works on MCP only, and the Jira REST API answers 401.
+ 3. Run `bkit install --tracker=jira`, then set `bkit.tracker.jira.site` and `bkit.tracker.jira.project`. In Claude, approve the project `.mcp.json` once in an interactive `claude` session. Until then, `claude mcp list` shows "Pending approval".
+
+ ### Authentication troubleshooting
+
+ The scoped **Atlassian MCP V2** token is a personal API token used as `Bearer` by bkit's Rovo transport. It needs no account email. The API-token management page alone does not identify the token's app or scopes. Jira REST guidance about `Basic` authentication with an email does not establish the authentication contract for this MCP endpoint.
+
+ For an authentication failure:
+
+ 1. Read this section and the project's active `docs/knowledge.jsonl` entries before asking for credentials. Check related tracker decisions and comments when the owner says the setup worked previously.
+ 2. Check that the running process loads `BKIT_JIRA_API_KEY` from the intended `.bkit/.env`, including in a linked worktree. After a credential update, compare the loaded and saved values without printing either value, and check for surrounding whitespace. Report presence and equality only.
+ 3. Verify the setup above: the token's app and scopes, the org's API-token permission, the `/v2/mcp` endpoint, the `Bearer` header and a non-default `User-Agent`. A scripted probe must use the engine's `initialize` handshake before tool calls.
+ 4. **If** initialization still returns HTTP 401 with `invalid_token` → record that the endpoint rejected the configured credential and which checks passed. Ask the owner to verify or replace the scoped token locally. Do not infer a missing email, switch to `Basic`, or add an email setting from this response. Tool schemas and write behaviour remain unverified until authentication succeeds.
+
+ **Behaviour workflows rely on:**
+
+ - Status changes only by transition. Workflows list the issue's transitions (`executeRead` `listJiraIssueTransitions`) and fire the one whose `to.name` = the target status. When none matches, the status change is `Unapplied`, and the labels still land. Basic team-managed boards may lack `In Review`, so set `bkit.tracker.jira.review` to a status the board has.
+ - Labels: `getJiraIssue` returns them only with `view: "evidence"` (or `"full"`). `editJiraIssue` replaces the whole set. Jira creates a label on first use. Stored labels are case-sensitive, and JQL search is not.
+ - Comments are posted as markdown, stored as Atlassian Document Format, and read back as markdown with the same meaning but not the same bytes (`-` bullets → `*`, `*em*` → `_em_`, extra blank lines; checkboxes and `> [!NOTE]` alerts come back escaped). One comment that Jira cannot express in markdown (a mention, an image, a panel) turns its whole page to HTML (`appliedContentFormat: "html"`), so reads by the engine and by the MCP fallback re-read that page one comment per call. A comment holds at most 32,767 characters, so the engine splits a longer one at line breaks into consecutive comments, each opening with `###### bkit:generated` and then `_(part i/n)_`.
+ - Blockers use the native `Blocks` link. `createJiraIssueLink` reads backwards: `inwardIssue` = the blocker, and `outwardIssue` = the blocked issue.
+ - No type labels exist: the issue type (Bug / Task / Story) carries the type.
+
+ <!-- prettier-ignore -->
+ | Symptom | Fix |
+ | --- | --- |
+ | HTTP 401 with `invalid_token` during initialization | Follow § Authentication troubleshooting; the response alone does not identify why the credential was rejected. |
+ | Only 4 tools listed (`getTeamworkGraphContext` …), no Jira tools | URL `/v2/mcp`, not `/v1/mcp` |
+ | Every call: `Cloud id: … isn't explicitly granted by the user` | Scoped **Atlassian MCP V2** token sent as `Bearer`, not classic token or `Basic` |
+ | `missing the scope claim` | Classic token → create token with scopes |
+ | `Failed to fetch cloud ID for: <site>` | `bkit.tracker.jira.site` = full `https://<site>.atlassian.net` |
+ | `Request must be an initialize request if no session ID is provided` (scripted call) | `initialize` first, then send `Mcp-Session-Id` |
+ | HTTP 403 Cloudflare 1010 (scripted call) | Send a non-default `User-Agent` |
+

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1438:25
    1436|     const guide = extractTrackerGuideBody(trackersDoc);
    1437|
    1438|     expect(trackersDoc).toContain("Set up the tracker");
       |                         ^
    1439|     expect(trackersDoc).toContain("How to organise work in the tracker…
    1440|     expect(normalizeQuotes(trackersDoc)).toContain(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker filing guide and authoring diagram exception (#1079) > tracker adoption requires a complete approved proposal before writes
AssertionError: expected -1 to be greater than -1
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1497:23
    1495|     const beforeIdx = guide.indexOf("Before changing the tracker");
    1496|     const fileIssueIdx = guide.indexOf("## File an issue");
    1497|     expect(beforeIdx).toBeGreaterThan(-1);
       |                       ^
    1498|     expect(fileIssueIdx).toBeGreaterThan(beforeIdx);
    1499|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker filing guide and authoring diagram exception (#1079) > tracker guide preserves local reruns and separate refresh choices
AssertionError: expected '# Trackers\n\n{{BKIT_MANAGED_MARKER}}…' to contain 'follow our tracker guide'

- Expected
+ Received

- follow our tracker guide
+ # Trackers
+
+ {{BKIT_MANAGED_MARKER}}
+
+ > [!CAUTION]
+ > **Purpose:** Reference for the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`. The installer does not consume this file: there is no `trackers.md` substitution. The per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site. This file documents the marker contract, the per-tracker conventions shared across call sites, and the issue shapes workflows read (§ Issue shapes).
+ >
+ > **Rules:**
+ >
+ > - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
+ > - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds the marker contract and the operational reference for each tracker.
+ > - This file ships to every project that installs bkit. Describe the current setup only.
+ > - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
+ > - The tracker takes one of four values: `github`, `linear`, `jira` or `none` (no tracker wired, the default).
+ > - To add a tracker:
+ >   - Add its value to the enum in `.bkit/core/engine/install/manifest.ts`.
+ >   - Document its MCP server under `mcpServers.<name>` in `.bkit/shared/.mcp.json` and `.bkit/shared/.cursor/mcp.json`.
+ >   - Add a `<!-- bkit:tracker <name> -->` block after the last tracker block at every call site, and extend `GROUP_RE` in `.bkit/core/engine/render/trackers.ts`.
+ > - No `none` marker exists. No-tracker content goes in a `false` block.
+
+ ## Workflow comment delivery
+
+ The engine may append routine reports to its own eligible progress comment. Ownership comes from an explicit repo-info session or an exact workflow run, never another active run. A later human or unrelated comment, missing ownership evidence, or a capacity rollover starts a new comment. Attention reports and terminal summaries always use new comments.
+
+ A session folder holds its random id, and the run's `workflow-started` row in `status.jsonl` holds the run's comment link, so a post after the run closed still joins its comment. The optional progress source cache lives under the repository's Git-common `bkit-outbox` directory, shared by linked worktrees. Losing it starts fresh. Remote text can confirm an owned comment, but never becomes the source of a replacement body. Reconciliation reads a bounded newest-created window, including paginated provider responses.
+
+ Preparation, delivery, reconciliation, receipt and friction failures are nonfatal. When `tracker.done` is false and `commentFile` exists, attempt one new MCP comment from that file byte-for-byte. MCP fallback never edits prior tracker content. Record best-effort redacted friction and continue substantive work even when the file or fallback is unavailable.
+
+ ### Verified provider contracts
+
+ Live contract evidence version 1 verified the following boundaries through the production transports. Every selected body budget counts the complete Markdown source in UTF-16 code units, including markers and part labels. These budgets are conservative delivery ceilings, rather than promises of each provider's maximum.
+
+ <!-- prettier-ignore -->
+ | Provider | Selected body budget | Observed counting boundary | Inspection and edit contract |
+ | --- | --- | --- | --- |
+ | GitHub | 65,536 | 262,144 UTF-8 body bytes accepted; the next byte rejected for ASCII and non-BMP text. | REST create/edit and GraphQL read agree on numeric comment/author IDs, timestamps and Markdown fingerprints. `last`/`before` pagination retains newest-created order after an older edit. |
+ | Linear | 100,000 | 100,000 Unicode scalars accepted; the next scalar rejected for ASCII and non-BMP text. UTF-16 counting stays conservative. | GraphQL create/edit/read return stable comment/user IDs, timestamps and Markdown fingerprints. Cursor pages are sorted by creation time before selecting the newest comments. |
+ | Jira Rovo | 32,767 | The selected ASCII/non-BMP payloads pass. Markdown-to-ADF conversion changes the raw-source boundary; larger payloads can fail with `CONTENT_LIMIT_EXCEEDED`. No universal raw-source maximum is claimed. | Deployed tool schemas accept ID-based edits and `responseContentFormat: markdown`, `view: evidence`, creation ordering and offset pagination. Require returned Markdown format, stable author/comment IDs and matching fingerprints before editing. |
+
+ All three preserve the generated h6 marker on the tested bodies. Repeated reads remain stable, an external edit starts fresh progress, and a terminal report creates a separate comment. Discarded acknowledgments can be recognized by bounded reads; inconclusive recognition tries a new comment and can duplicate an accepted report. Exhausted writes produce real best-effort friction and allow later reporting to continue. These probes do not establish universal notification silence: GitHub and Linear subscriber settings and Jira project notification schemes still apply.
+
+ ## Marker contract
+
+ Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.
+
+ In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.
+
+ ### Per-tracker group (`github` / `linear` / `jira`)
+
+ Every call site is one group of consecutive `github` → `linear` → `jira` blocks, optionally followed by a `false` block that holds a substantive no-tracker rendering. Without a `false` block, the no-tracker rendering is a generic message, written at resolution time.
+
+ ```text
+ <!-- bkit:tracker github start -->
+ mcp__github__… call
+ <!-- bkit:tracker github end -->
+ <!-- bkit:tracker linear start -->
+ mcp__linear__… call
+ <!-- bkit:tracker linear end -->
+ <!-- bkit:tracker jira start -->
+ mcp__jira__… call
+ <!-- bkit:tracker jira end -->
+ ```
+
+ Resolution:
+
+ - Each tracker → its own block.
+ - `none` → the group's trailing `false` block, or `_No tracker connected, skip step._` when the group has none.
+ - A list-number prefix (`3. `) before the group is kept on the kept block or stub.
+ - A block outside a full group is an orphan. Under `jira`, a group with no `jira` block stays whole, so its markers surface as orphans.
+
+ ### Conditional blocks (`bkit:tracker true` / `bkit:tracker false`)
+
+ These blocks gate content that is the same for every tracker on whether a tracker is wired at all. They are the only markers for the no-tracker case, and there is no `none` marker.
+
+ - `<!-- bkit:tracker true start/end -->` — kept when a tracker is connected (`github`, `linear` or `jira`), and removed entirely under `none`, with no stub. It holds shared content, such as a comment's `{BODY}` fence, that is identical for every tracker.
+ - `<!-- bkit:tracker false start/end -->` — kept only under `none`, and removed when a tracker is wired. It holds substantive no-tracker behaviour (`issue-id-extraction`, `fid-format`, `pr-body-marker`, `pr-body-metadata`). A `false` block directly after a tracker group is that group's `none` rendering. A standalone `false` block is resolved on its own.
+
+ ```text
+ <!-- bkit:tracker true start -->
+ … shared content (kept when wired; removed under none) …
+ <!-- bkit:tracker true end -->
+ ```
+
+ Conditionals are resolved after the group pass, so a group nested inside a kept `true` block resolves first. A removed block consumes its leading newline and indentation, so it leaves no blank gap. An unbalanced `start`/`end` is an orphan.
+
+ **Inline form:** a `true` block may sit inside a line to add wired-only words to text `none` shares, e.g. `before<!-- bkit:tracker true start --> wired-only words<!-- bkit:tracker true end --> after`. A removed block also consumes the whitespace right before its marker, so keep exactly one separating space on each side of the inserted words: inside the block, with the `start` marker glued to the text before it, or before the marker, with a space after the `end` marker (`N. <start>words<end> rest` keeps its list number). A `false` block placed right after the `true` block carries the `none` wording when it differs. The `none` render then stays equal to the text outside the blocks (`render/trackers.test.ts` § none render baselines).
+
+ **Numbered-step rule:** Never wrap a numbered list item's number inside a `true` block, because under `none` the whole item vanishes and leaves a numbering gap (`1, 6, 7`). For a numbered step whose body is tracker-only:
+
+ - Keep `N.` outside the markers.
+ - Pair the `true` body with a trailing `false` stub.
+ - Put the `false` block on the same line as `true end`, with a single leading space before the stub, so the stub renders inline (`N. _stub_`) rather than as a dangling continuation:
+
+ ```text
+ N. <!-- bkit:tracker true start -->
+    … tracker-only body (tracker groups allowed inside) …
+    <!-- bkit:tracker true end --><!-- bkit:tracker false start --> _No tracker connected, skip step._<!-- bkit:tracker false end -->
+ ```
+
+ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected, skip step._` under `none`, so the number survives on one line. The bare-`true` "removed, no stub" form is for checklist `- [ ]` gate items, where vanishing is correct because a stub bullet would be noise.
+
+ ## Interaction catalog
+
+ `.bkit/workflows.md` refers to the per-tracker call sites by these names. Each one is an inline `github` / `linear` / `jira` group, and the authoritative bodies are inline in the workflows. In the `none` column, most sites collapse to the generic `_No tracker connected, skip step._`. A few carry a substantive trailing `false` block, shown in the table, for their no-tracker function.
+
+ <!-- prettier-ignore -->
+ | Interaction | Purpose | github | linear | jira | none |
+ | --- | --- | --- | --- | --- | --- |
+ | `rule-block` | CAUTION-block tracker/labels/comments rules | rules prose | rules prose | rules prose | "not configured" stub |
+ | `issue-id-extraction` | Step 1 `ISSUE_ID` resolution: `bkit fids parse --prompt-file` reads the session prompt. No match → `bkit fids parse --branch` on the named `FID` / `feat/{FID}` branch (issue id counts only with a `.bkit/issues.jsonl` feature row); none → `ISSUE_ID=""`, no-issue warning, issue-tied calls skipped; non-slug branch suffix → stop. Never creates an issue | `<id>`, `<github_issue>`, `GitHub issue:`, `ISSUE-N`, `#N`, `owner/repo#N` and `/issues/N` links into the `origin` repo; then FID / branch recovery | `<id>`, `<linear_issue>`, `Linear issue:`, `issue KEY`, `ISSUE-KEY`, `/issue/KEY` links with the `bkit.tracker.linear.team` prefix, a bare key only with `bkit.tracker.linear.team` set; then FID / branch recovery | `<id>`, `<jira_issue>`, `Jira issue:`, `issue KEY`, `ISSUE-KEY`, `/browse/KEY` links on the `bkit.tracker.jira.site` host with the `bkit.tracker.jira.project` prefix, a bare key only with `bkit.tracker.jira.project` set; then FID / branch recovery | no issue; `ISSUE_ID=""` |
+ | `fid-format` | FID slug regex assertion. `ISSUE_ID` empty (any tracker) → any lowercase slug; a minted FID has no all-digit word; a finished minted name repeats as `-b`, `-c`, … (`bkit fids resolve`) | `^[0-9]+-[a-z0-9-]+$` | `^[a-z]+-[0-9]+-[a-z0-9-]+$` | `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` | no strict assert |
+ | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
+ | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
+ | `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
+ | `issue-update-review` | phase Close hand-off (non-terminal) | no-op (label carries) | `save_issue` state `bkit.tracker.linear.review` | transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-failed` | Failure Path additive `bkit:failed` | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes) | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
+ | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
+ | `issue-blockers-check` | Gate on open blockers | parse body marker → read states | `get_issue` relations | JQL `linkedIssues(KEY, "is blocked by") AND statusCategory != Done` | skip |
+ | `kill-switch-check` | Re-read the labels after the push (build Step 16, debug Step 11); the run is already finished, so an absent `bkit:auto` stops nothing and only adds a line to the final message; skipped when `ISSUE_ID` empty | label check | label check | label check | inactive |
+ | `pr-body-metadata` | Parse PR-body issue / FID marker; FID-only marker (no issue) → `issueId: null`, `/bkit-auto` fails closed | `pull_request_read` + parse | same (GitHub PR) | same (GitHub PR) | FID-only, no fail-closed |
+ | `pr-body-marker` | Literal PR-body marker line; no issue → `<!-- bkit:fid={FID} -->` alone | `<!-- bkit:issue=#{ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:fid={FID} -->` |
+
+ The set of phase labels, and how additive labels work, are in `.bkit/workflows.md` § Tracker Integration.
+
+ ## Issue shapes
+
+ Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue takes one of three shapes. People file them through the example forms (`.bkit/templates.md` § Issue forms). An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.
+
+ - Settled single-PR work defaults to a `change`-shape issue with `### Tasks` blocks, `next:build` and `/bkit-build`. When unsure on a settled single-PR change of `<= 10` tasks with no multi-step handoff or migration trigger, choose `next:build`.
+ - Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
+ - Choose `/bkit-design` (`idea` shape, `next:design`) from the work alone (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never from whether a human is live (attended or unattended mode).
+ - When 1-3 bounded questions remain before a workflow starts, propose any obvious default, ask the human upfront, wait for the answers if needed, record the decisions in the issue, write `### Tasks` and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger above applies). Never defer 1-3 minor or obvious defaults to `/bkit-plan`.
+ - Add no unscheduled mid-workflow pauses, while keeping scheduled decision points (such as `/bkit-design` Step 3 — Grill) as defined.
+
+ <!-- prettier-ignore -->
+ | Shape | When | Next command | Sections (**required**) |
+ | --- | --- | --- | --- |
+ | idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, References |
+ | change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, References |
+ | bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, References |
+
+ **Change shape syntax** (the plan keeps it word for word):
+
+ - Success Criteria: <=5 bullets, each an observable outcome.
+ - Edge Cases: `| Scenario | Expected Behavior |`.
+ - Derived Test Matrix: `| Test description | Type | Target file |` in the issue; the plan form is the four columns `Test description | Type | Target file | Task`, with `Task` last. Type = the lowest tier that exercises the test, named as in `docs/testing.md`. Exactly one task covers each row.
+ - Tasks, in build order, as task group and task blocks (`docs/templates/bkit-plan.md` § Agent Execution Runbook), sized by `package.json` `bkit.workflows.tasks`:
+   - Pack tasks into the fewest groups where each group holds <= `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and <= `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25), without splitting off a 0-test docs or rebuild tail group when the preceding group has room.
+   - Each task has 1 to `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across <= `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3), or `n/a — {reason}` for docs, config, a pure refactor, or E2E / @live only.
+   - The fields are the plan's: `CREATE` / `READ` / `UPDATE` / `DELETE` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `DEPENDS ON` (task numbers, in the same or an earlier group), `DONE WHEN`, `TEST FIRST`, and `TEST EXCEPTION` (owner only), which counts once it is committed alone in the plan.
+   - An issue's `TEST EXCEPTION` is a request. Convert copies it word for word, `bkit tests green` refuses it (`exception-refused`, or its tests stay `unproven`), and the owner confirms it at the build's Decision Pause, where Accept rewrites it with the owner's reason and date.
+   - With a plan file, the build reads both. Where the issue and the plan disagree, the newer text wins, and comments posted after the plan's last commit send the build through convert before any code.
+
+   The form `.github/ISSUE_TEMPLATE/bkit-change.yml` shows the same fields:
+
+   ```text
+   <!-- bkit:group 1 start -->
+   ### TASK GROUP 1: {title}
+   <!-- bkit:task 1 start -->
+   - [ ] **TASK 1:** {change}
+     - **UPDATE:** `{symbol}` in `{file}`: {what}
+     - **READ:** `{file}`: {what}
+     - **DONE WHEN:** {verifiable check}
+     - **TEST FIRST:**
+       - `{test file}` `{test name}` fails on {what goes wrong}
+   <!-- bkit:task 1 end -->
+   <!-- bkit:task 2 start -->
+   - [ ] **TASK 2:** {change}
+     - **CREATE:** `{new file}`: {what}
+     - **DELETE:** `{symbol}` in `{file}`: {what}
+     - **DEPENDS ON:** 1
+     - **DONE WHEN:** {verifiable check}
+     - **TEST FIRST:**
+       - `{test file}` `{test name}` fails on {what goes wrong}
+     - **TEST EXCEPTION:**
+       - `{test file}` `{test name}` — {owner's reason}
+   <!-- bkit:task 2 end -->
+   <!-- bkit:group 1 end -->
+   ```
+
+ - `/bkit-build` with no plan converts the issue into a plan first. Nothing ticks issue boxes.
+
+ **Machine-read lines** — exact syntax, anywhere in the body. Nothing else in References is fetched:
+
+ <!-- prettier-ignore -->
+ | Line | Read by | Effect |
+ | --- | --- | --- |
+ | `**Parent design:** [{FID}-design.md](https://github.com/{OWNER_REPO}/blob/dev/docs/plans/{YYYYMM}/{FID}-design.md)` | plan Step 1 | sets `PARENT_FID` → design = spec source; absent → the design made on the same issue (`bkit fids design`) |
+ | `**Workstreams:** WS-1, WS-2` | plan Step 1 (`bkit fids design`) | the `WS-N` ids the plan covers → plan-generate Context; plan scoped to those workstreams of the parent design; absent → the whole design |
+ | `**Audit reports:** docs/audits/{YYYYMM}/{slug}.md (findings {ids})` | plan Step 1 | each path → `AUDIT_PATHS`; path not a file → Failure Path |
+ | `###### bkit:blocked-by start` · `- #{N}` per line · `###### bkit:blocked-by end` | build `issue-blockers-check` (github; linear / jira → native relations) | any listed issue open → build stops |
+ | `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
+ | `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |
+
+ **References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the issue type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
+
+ **Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:
+
+ <!-- prettier-ignore -->
+ | Source | Shape | Carry |
+ | --- | --- | --- |
+ | audit run, tracker wired, no open audit parent for its template (`Parent: missing`) | audit parent (below) | template path line |
+ | audit `Suggested Issues` row | by `Next Step`: `/bkit-design` → idea; `/bkit-plan`, `/bkit-build` → change; `/bkit-debug` → bug; `manual` → plain task | `**Audit reports:**` line with row's finding IDs; sub-issue of the template's audit parent (linear → `parentId`; jira → `parent`) |
+ | design `Suggested Plans` (`P-N`; 2+ → design summary next step; 1 → planned on the design's own issue) | one issue per plan, never per workstream; title = plan name; body = its deliverable and covered workstream scopes, spec left to design; filed in `Requires` order | `**Parent design:**` line; `**Workstreams:**` line = its `Covers` ids; blocked-by block = plan issues filed for its `Requires` (linear → `blockedBy` relation; jira → `Blocks` link, `inwardIssue` = blocker) |
+ | roadmap item with no issue (ledger row, audit candidate) | by recommended command, as audit row | ledger `key` / report path in References |
+
+ **Audit parent** — one standing issue per audit template, shared by every run of that template. No audit parent is opened per run, and none spans templates.
+
+ <!-- prettier-ignore -->
+ | Field | Value |
+ | --- | --- |
+ | Title | template H1 (`Security Audit`) |
+ | Body | names `docs/templates/bkit-audit-{slug}.md` verbatim (`@bkit-audit-generate` finds the parent by this path); run line `@bkit-audit-generate docs/templates/bkit-audit-{slug}.md #{N}` (linear / jira `KEY-N`); report path `docs/audits/{YYYYMM}/{slug}.md` |
+ | Labels | project's own (e.g. `maintenance`); no workflow, `next:*` or `bkit:*` label — it runs no workflow |
+ | Milestone | project's own, the way the repo already assigns milestones; none fits → empty |
+ | State | stays open; runs NEVER close it; filed issues reference it as `#N — {title}`, NEVER `Closes #N` |
+ | Children | every issue filed from its runs' `Suggested Issues`, always (github sub-issues; linear `parentId`; jira `parent`) |
+ | Comments | one `### Audit Summary: {slug}` comment per run — posted by the run when named or found; a newly filed parent gets the run's saved `parent-comment.md` as its first comment |
+
+ ## github — Projects v2 board (optional)
+
+ `issue-update-status` reads `package.json` `bkit.tracker.github` = `{ project, progress, review }`, which is non-secret and committed, and has the same shape as `bkit.tracker.linear` / `bkit.tracker.jira`:
+
+ <!-- prettier-ignore -->
+ | Key | Value | Default |
+ | --- | --- | --- |
+ | `project` | Board URL as the browser shows it: `https://github.com/orgs/<org>/projects/<n>` or `https://github.com/users/<login>/projects/<n>`; a trailing `/views/<n>` is fine. `false` = board sync off (silences `github-project-board-sync-unconfigured`). | absent → board sync skipped |
+ | `progress` | Status option name set when a phase starts | `In progress` |
+ | `review` | Status option name set on hand-off | `In review` |
+
+ The defaults match GitHub's Kanban and Team planning board templates. A `/orgs/` URL → MCP `owner_type: "org"`, and a `/users/` URL → `"user"`.
+
+ Board sync needs the `projects` toolset in the GitHub MCP server's `X-MCP-Toolsets` header (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `~/.gemini/config/mcp_config.json` on Antigravity — see `.bkit/providers.md` § MCP config asymmetry — GitHub tracker) and a `BKIT_GH_TOKEN` that reaches the board:
+
+ - An org board needs a fine-grained PAT with org Projects R/W.
+ - A personal board, or a token spanning owners, needs a classic PAT with `project`.
+
+ `update_project_item` finds the item by `item_owner` / `item_repo` / `issue_number`, and sets Status by option name. The sync is best-effort and never gates: a failure is retried once after 5s, and then the workflow continues. `Done` is never written: the ship terminal sets `review`, and a human moves the item to Done on acceptance (§ `issue-update-merged` in `.bkit/workflows.md`).
+
+ ## linear — notes
+
+ Linear `ISSUE_ID`s carry the team prefix (e.g. `TEAM-123`), and the FID inherits it (`team-123-slug`). GitHub FIDs are numeric-only (`123-slug`). With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. Cross-provider scripts must tolerate all three shapes. `bkit repo info` prints `trackerTeam` / `trackerProject` from `package.json` `bkit.tracker.linear.team` / `bkit.tracker.linear.project`. When they are null, the related search is unscoped. Linear has no separate project board: the issue state carries the status, so `issue-update-status` is a no-op.
+
+ Linear `save_issue` is all-or-nothing: one state or label name the team lacks rejects the whole call, valid fields included, and Linear never creates the missing name. A default team has states Backlog / Todo / In Progress / Done / Canceled / Duplicate and labels Improvement / Feature / Bug. Workflows therefore write labels and state in separate calls, labels first. Each label the transition adds (`add` from `bkit issues labels` / `bkit workflows fail`) is created first with `save_issue_label({ name })`, as a workspace label. An `already exists` answer counts as done. Phase start sets state `bkit.tracker.linear.progress` (default `started`, a state type every team has). Hand-off, Failure Path and ship terminal set state `bkit.tracker.linear.review` (default `In Review`); on a team without it the state call fails alone, is logged `Unapplied`, and the issue keeps its started state while `bkit:merged` / `bkit:failed` carry the hand-off. Label names resolve case-insensitively.
+
+ ## jira — setup and notes
+
+ bkit supports Jira Cloud only. `ISSUE_ID` is the issue key (`PROJ-123`), which gives the FID `proj-123-slug`. With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. The MCP server `jira` is the Atlassian Rovo MCP at `https://mcp.atlassian.com/v2/mcp`, with the header `Authorization: Bearer ${BKIT_JIRA_API_KEY}`. The engine speaks to the same server over HTTP with the same key (`initialize` → `Mcp-Session-Id` → `tools/call`), through `getJiraIssue`, `executeRead`, `addOrEditJiraIssueComment`, `editJiraIssue`, `transitionJiraIssue` and `searchJiraIssuesUsingJql`. The `jira` MCP server is the fallback when a verb prints `tracker.done: false`. Workflows run locally, and no Jira-side trigger starts cloud runs.
+
+ <!-- prettier-ignore -->
+ | `package.json` `bkit.tracker.jira` key | Value |
+ | --- | --- |
+ | `site` | `https://<site>.atlassian.net` — every call's `cloudId`; bare `<site>` rejected |
+ | `project` | project key (`PROJ`); scopes related search + `bkit-utility-update-tracker`; absent → unscoped |
+ | `progress` | status phase start moves to; default `In Progress` |
+ | `review` | status hand-off, Failure Path and ship terminal move to; default `In Review` |
+
+ **Setup** (once):
+
+ 1. An org admin opens https://admin.atlassian.com → the org that owns `<site>.atlassian.net` → **Rovo** → **Rovo MCP server** (or searches the admin for `mcp`) → **Authentication**, and turns **Allow API token authentication** on. Under **Permissions**, allow **Read**, **Write** and **Search**. **Delete** and **Manage** are not needed. **Connectors** is the wrong page, and **Domains** applies to OAuth only.
+ 2. Each person opens https://id.atlassian.com/manage-profile/security/api-tokens → **Create API token with scopes** (not classic) → app **Atlassian MCP V2** (not **Jira**, not **Atlassian MCP**) → the Jira read / write / search scopes (`read:jira:agent-interface`, `write:jira:agent-interface`, `search:jira:agent-interface`). Copy the token, which is shown once, into `BKIT_JIRA_API_KEY` in `.bkit/.env`, then run `direnv allow`. The token works on MCP only, and the Jira REST API answers 401.
+ 3. Run `bkit install --tracker=jira`, then set `bkit.tracker.jira.site` and `bkit.tracker.jira.project`. In Claude, approve the project `.mcp.json` once in an interactive `claude` session. Until then, `claude mcp list` shows "Pending approval".
+
+ ### Authentication troubleshooting
+
+ The scoped **Atlassian MCP V2** token is a personal API token used as `Bearer` by bkit's Rovo transport. It needs no account email. The API-token management page alone does not identify the token's app or scopes. Jira REST guidance about `Basic` authentication with an email does not establish the authentication contract for this MCP endpoint.
+
+ For an authentication failure:
+
+ 1. Read this section and the project's active `docs/knowledge.jsonl` entries before asking for credentials. Check related tracker decisions and comments when the owner says the setup worked previously.
+ 2. Check that the running process loads `BKIT_JIRA_API_KEY` from the intended `.bkit/.env`, including in a linked worktree. After a credential update, compare the loaded and saved values without printing either value, and check for surrounding whitespace. Report presence and equality only.
+ 3. Verify the setup above: the token's app and scopes, the org's API-token permission, the `/v2/mcp` endpoint, the `Bearer` header and a non-default `User-Agent`. A scripted probe must use the engine's `initialize` handshake before tool calls.
+ 4. **If** initialization still returns HTTP 401 with `invalid_token` → record that the endpoint rejected the configured credential and which checks passed. Ask the owner to verify or replace the scoped token locally. Do not infer a missing email, switch to `Basic`, or add an email setting from this response. Tool schemas and write behaviour remain unverified until authentication succeeds.
+
+ **Behaviour workflows rely on:**
+
+ - Status changes only by transition. Workflows list the issue's transitions (`executeRead` `listJiraIssueTransitions`) and fire the one whose `to.name` = the target status. When none matches, the status change is `Unapplied`, and the labels still land. Basic team-managed boards may lack `In Review`, so set `bkit.tracker.jira.review` to a status the board has.
+ - Labels: `getJiraIssue` returns them only with `view: "evidence"` (or `"full"`). `editJiraIssue` replaces the whole set. Jira creates a label on first use. Stored labels are case-sensitive, and JQL search is not.
+ - Comments are posted as markdown, stored as Atlassian Document Format, and read back as markdown with the same meaning but not the same bytes (`-` bullets → `*`, `*em*` → `_em_`, extra blank lines; checkboxes and `> [!NOTE]` alerts come back escaped). One comment that Jira cannot express in markdown (a mention, an image, a panel) turns its whole page to HTML (`appliedContentFormat: "html"`), so reads by the engine and by the MCP fallback re-read that page one comment per call. A comment holds at most 32,767 characters, so the engine splits a longer one at line breaks into consecutive comments, each opening with `###### bkit:generated` and then `_(part i/n)_`.
+ - Blockers use the native `Blocks` link. `createJiraIssueLink` reads backwards: `inwardIssue` = the blocker, and `outwardIssue` = the blocked issue.
+ - No type labels exist: the issue type (Bug / Task / Story) carries the type.
+
+ <!-- prettier-ignore -->
+ | Symptom | Fix |
+ | --- | --- |
+ | HTTP 401 with `invalid_token` during initialization | Follow § Authentication troubleshooting; the response alone does not identify why the credential was rejected. |
+ | Only 4 tools listed (`getTeamworkGraphContext` …), no Jira tools | URL `/v2/mcp`, not `/v1/mcp` |
+ | Every call: `Cloud id: … isn't explicitly granted by the user` | Scoped **Atlassian MCP V2** token sent as `Bearer`, not classic token or `Basic` |
+ | `missing the scope claim` | Classic token → create token with scopes |
+ | `Failed to fetch cloud ID for: <site>` | `bkit.tracker.jira.site` = full `https://<site>.atlassian.net` |
+ | `Request must be an initialize request if no session ID is provided` (scripted call) | `initialize` first, then send `Mcp-Session-Id` |
+ | HTTP 403 Cloudflare 1010 (scripted call) | Send a non-default `User-Agent` |
+
+

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1520:39
    1518|     const combined = `${trackersDoc}\n${guide}`;
    1519|
    1520|     expect(normalizeQuotes(combined)).toContain("follow our tracker gu…
       |                                       ^
    1521|     expect(combined).toMatch(/local (?:guide|issue) as written|preserv…
    1522|     expect(combined).toMatch(/zero changes[\s\S]{0,80}zero writes|zero…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker filing guide and authoring diagram exception (#1079) > tracker guide examples parse with installed plan and blocker readers
AssertionError: expected '' to contain '<!-- bkit:task 1 start -->'

- Expected
+ Received

- <!-- bkit:task 1 start -->

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1534:23
    1532|
    1533|     const taskBlock = findFencedBodyContaining(blocks, "<!-- bkit:grou…
    1534|     expect(taskBlock).toContain("<!-- bkit:task 1 start -->");
       |                       ^
    1535|     const parsedPlan = parsePlanBlocks(taskBlock);
    1536|     expect(parsedPlan.errors).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker filing guide and authoring diagram exception (#1079) > tracker hierarchy matches the approved diagram and text ownership
AssertionError: expected '' to contain 'padding: 12'

- Expected
+ Received

- padding: 12

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1566:21
    1564|     const mermaid = findFencedBodyByInfo(extractOuterFencedBlocks(guid…
    1565|
    1566|     expect(mermaid).toContain("padding: 12");
       |                     ^
    1567|     expect(mermaid).toContain("block-beta");
    1568|     expect(mermaid).toContain("block:parents:3");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > tracker filing guide and authoring diagram exception (#1079) > tracker diagram exception remains confined to the guide hierarchy
AssertionError: expected '- **Mermaid for diagrams:** Draw ever…' to contain 'Exception:'

- Expected
+ Received

- Exception:
+ - **Mermaid for diagrams:** Draw every diagram of flow, order, dependency or relationship as Mermaid; directory trees and command output stay plain text.
+   - Why: Mermaid renders on GitHub and reads as text to an agent, while ASCII art breaks when edited and misreads in a diff. A doc needs no chart, but a chart it has follows this rule.
+   - Say in one sentence what the arrows mean, and use node names from the doc's tables.
+   - Keep a chart to about 15 nodes, and split larger ones with `subgraph` or a second chart.
+   - Use only `flowchart`, `sequenceDiagram`, `erDiagram` or `stateDiagram-v2`, quote every label, and set no colours, `style` or `classDef`.
+   - Example: `.bkit/core/.bkit/templates.md` § Project docs — adoption order.
+

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1620:25
    1618|     expect(mermaidRule).toContain("`style`");
    1619|     expect(mermaidRule).toContain("`classDef`");
    1620|     expect(mermaidRule).toContain("Exception:");
       |                         ^
    1621|     expect(mermaidRule).toContain("`block-beta`");
    1622|     expect(mermaidRule).toMatch(/trackers\.md|How to organise work in …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > shipped GitHub issue form starters (#1079) > filing starters expose exactly Feature Task and Bug types and labels
AssertionError: expected [ 'bkit-bug.yml', …(2) ] to deeply equal [ 'bkit-bug.yml', …(2) ]

- Expected
+ Received

  [
    "bkit-bug.yml",
-   "bkit-feature.yml",
-   "bkit-task.yml",
+   "bkit-change.yml",
+   "bkit-idea.yml",
  ]

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1633:48
    1631|
    1632|   it("filing starters expose exactly Feature Task and Bug types and la…
    1633|     expect(listShippedFormYamlFiles(formsDir)).toEqual([
       |                                                ^
    1634|       "bkit-bug.yml",
    1635|       "bkit-feature.yml",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > shipped GitHub issue form starters (#1079) > filing starters preserve all consumed headings and reference fields
AssertionError: bkit-feature.yml missing: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ readShippedIssueForm .bkit/core/engine/audits/templates/templates-content.test.ts:1366:58
    1364| function readShippedIssueForm(filename: string): ParsedIssueForm {
    1365|   const filePath = path.resolve(".bkit/templates/.github/ISSUE_TEMPLAT…
    1366|   expect(fs.existsSync(filePath), `${filename} missing`).toBe(true);
       |                                                          ^
    1367|   return parseYamlText(fs.readFileSync(filePath, "utf-8")) as ParsedIs…
    1368| }
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1664:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > shipped GitHub issue form starters (#1079) > a settled Feature can use change evidence and enter planning
AssertionError: bkit-feature.yml missing: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ readShippedIssueForm .bkit/core/engine/audits/templates/templates-content.test.ts:1366:58
    1364| function readShippedIssueForm(filename: string): ParsedIssueForm {
    1365|   const filePath = path.resolve(".bkit/templates/.github/ISSUE_TEMPLAT…
    1366|   expect(fs.existsSync(filePath), `${filename} missing`).toBe(true);
       |                                                          ^
    1367|   return parseYamlText(fs.readFileSync(filePath, "utf-8")) as ParsedIs…
    1368| }
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1755:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  9 failed | 113 passed (122)
   Start at  12:22:29
   Duration  863ms (tests 57%, transform 30%, import 11%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hfIM1a/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/dogfood-templates.test.ts

Found 0 warnings and 0 errors.
Finished in 76ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/dogfood-templates.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

(node:50564) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:50564) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests | 3 failed) 45ms
   ❯ this repo adopts its own templates (84)
     × every template has an entry, and every entry is a template 5ms
     ✓ .github/workflows/bkit-health.yml 0ms
     ✓ .github/dependabot.yml 0ms
     ✓ scripts/ci/bkit-check-accepted-divergences.mjs 0ms
     ✓ scripts/ci/bkit-check-accepted-divergences.test.mjs 0ms
     ✓ scripts/ci/bkit-accepted-divergences.json 0ms
     ✓ scripts/ci/bkit-gate-changed.mjs 0ms
     ✓ scripts/cleanup/bkit-disk-prune.machine.mjs 0ms
     ✓ scripts/launchd/bkit-launchd.plist 0ms
     ✓ scripts/launchd/bkit-launchd.env.example 0ms
     ✓ docs/capabilities.md 0ms
     ✓ .claude/hooks/bkit-cloud-bootstrap.sh 1ms
     ✓ .github/workflows/bkit-ci.yml 3ms
     ✓ .github/renovate.json5 0ms
     × .github/ISSUE_TEMPLATE/bkit-feature.yml 1ms
     × .github/ISSUE_TEMPLATE/bkit-task.yml 0ms
     ✓ .github/ISSUE_TEMPLATE/bkit-bug.yml 0ms
     ✓ .husky/pre-commit 0ms
     ✓ .husky/pre-push 0ms
     ✓ prettierignore.example 0ms
     ✓ lintstagedrc.example.json 0ms
     ✓ .oxlintrc.json 0ms
     ✓ scripts/ci/lanes/bkit-resolve-push-base.mjs 0ms
     ✓ scripts/ci/lanes/bkit-resolve-push-base.test.mjs 0ms
     ✓ scripts/ci/bkit-machine-lock.sh 0ms
     ✓ scripts/ci/bkit-test-awake.mjs 0ms
     ✓ scripts/ci/bkit-test-awake.test.mjs 1ms
     ✓ scripts/ci/bkit-check-capstone.mjs 0ms
     ✓ scripts/ci/bkit-check-capstone.test.mjs 0ms
     ✓ scripts/ci/bkit-check-dependency-audit.mjs 0ms
     ✓ scripts/ci/bkit-check-dependency-audit.test.mjs 0ms
     ✓ scripts/ci/bkit-accepted-advisories.json 0ms
     ✓ .vale.ini 0ms
     ✓ .vale/styles/Bkit/Filler.yml 0ms
     ✓ .vale/styles/Bkit/Hedging.yml 0ms
     ✓ .vale/styles/Bkit/LLMSlop.yml 0ms
     ✓ .vale/styles/Bkit/Verbose.yml 0ms
     ✓ slop-scan.config.json 0ms
     ✓ .envrc 0ms
     ✓ .cursor/settings.json 0ms
     ✓ .cursor/environment.json 0ms
     ✓ .cursor/Dockerfile 0ms
     ✓ .graphifyignore 0ms
     ✓ .serena/project.yml 0ms
     ✓ docs/architecture.md 0ms
     ✓ docs/technology.md 0ms
     ✓ docs/security.md 1ms
     ✓ docs/data-schema.md 1ms
     ✓ docs/testing.md 1ms
     ✓ docs/deployments.md 1ms
     ✓ docs/observability.md 1ms
     ✓ docs/design.md 0ms
     ✓ docs/noise.md 0ms
     ✓ docs/setup.md 0ms
     ✓ docs/components.md 0ms
     ✓ scripts/graphify/bkit-graph-drift-rules.json 0ms
     ✓ scripts/graphify/bkit-graph-external-rules.json 0ms
     ✓ scripts/graphify/bkit-graph-drift.py 0ms
     ✓ scripts/graphify/bkit-graph-eager.py 0ms
     ✓ scripts/graphify/bkit-graph-imports.py 0ms
     ✓ scripts/graphify/bkit-graph-eager-rules.json 0ms
     ✓ scripts/graphify/bkit-graph-embed.py 0ms
     ✓ scripts/graphify/bkit-graph-pre-push.sh 0ms
     ✓ scripts/graphify/bkit-graph-repair.py 0ms
     ✓ scripts/graphify/bkit-graph-surface.py 0ms
     ✓ scripts/graphify/bkit-graphify-graphml.py 0ms
     ✓ scripts/cleanup/bkit-disk-prune.mjs 0ms
     ✓ scripts/cleanup/bkit-tmp-prune.mjs 0ms
     ✓ scripts/prettier/bkit-insert-ignore.mjs 0ms
     ✓ scripts/secrets/bkit-secrets.mjs 0ms
     ✓ scripts/secrets/bkit-secrets.config.mjs 0ms
     ✓ scripts/slop/bkit-slop-type-suppression.mjs 0ms
     ✓ scripts/serena/bkit-serena-mcp.sh 0ms
     ✓ scripts/serena/bkit-serena.mcp.json 0ms
     ✓ scripts/serena/bkit-serena.codex.toml 0ms
     ✓ scripts/serena/bkit-serena.opencode.json 0ms
     ✓ scripts/serena/bkit-serena.antigravity.json 0ms
     ✓ scripts/launchd/bkit-launchd-env.sh 0ms
     ✓ scripts/graphify/bkit-graphify.sh 0ms
     ✓ scripts/graphify/bkit-graphify-rollup.py 1ms
     ✓ .github/workflows/bkit-cloud.yml 12ms
     ✓ .github/workflows/bkit-renovate.yml 2ms
     ✓ .github/workflows/bkit-trivy.yml 1ms
     ✓ adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > every template has an entry, and every entry is a template
AssertionError: expected [ …(82) ] to include '.github/ISSUE_TEMPLATE/bkit-feature.y…'
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:993:19
    991|   it("every template has an entry, and every entry is a template", () …
    992|     const paths = templatePaths();
    993|     expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-feature.yml");
       |                   ^
    994|     expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-task.yml");
    995|     expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-idea.yml"…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > .github/ISSUE_TEMPLATE/bkit-feature.yml
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml'
 ❯ expectCopyMatchesTemplate .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1056:25
    1054|     const copyPath = copyPathOf(rel);
    1055|     expect(fs.existsSync(copyPath), rel).toBe(true);
    1056|     const template = fs.readFileSync(path.join(templatesRoot, rel), "u…
       |                         ^
    1057|     const copy = fs.readFileSync(copyPath, "utf-8");
    1058|     const applied = apply(template, copy, entry.edits, rel);
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1066:32

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > .github/ISSUE_TEMPLATE/bkit-task.yml
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml'
 ❯ expectCopyMatchesTemplate .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1056:25
    1054|     const copyPath = copyPathOf(rel);
    1055|     expect(fs.existsSync(copyPath), rel).toBe(true);
    1056|     const template = fs.readFileSync(path.join(templatesRoot, rel), "u…
       |                         ^
    1057|     const copy = fs.readFileSync(copyPath, "utf-8");
    1058|     const applied = apply(template, copy, entry.edits, rel);
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1066:32

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 81 passed (84)
   Start at  12:22:30
   Duration  180ms (tests 37%, transform 30%, import 20%, setup 12%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GY21LV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/before/repo.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/before/repo.test.ts

Found 0 warnings and 0 errors.
Finished in 79ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/before/repo.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/before/repo.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

 ❯ .bkit/core/engine/checks/before/repo.test.ts (29 tests | 2 failed) 29ms
   ✓ detectNoPackageJson (2)
     ✓ returns finding when package.json is absent 1ms
     ✓ returns null when package.json exists 0ms
   ✓ detectMalformedPackageJson (3)
     ✓ returns finding when package.json contains invalid JSON 0ms
     ✓ returns null when package.json is valid JSON 0ms
     ✓ returns null when package.json is absent (no-package-json fires instead) 0ms
   ✓ detectNotGitRepo (3)
     ✓ returns finding when --core requested AND .git/ absent 0ms
     ✓ returns null when --core requested AND .git/ exists 0ms
     ✓ returns null when --core NOT requested (even if .git/ absent) 0ms
   ✓ detectBkitNotOnPath (3)
     ✓ returns null in CI environment 0ms
     ✓ returns null when `bkit` is on PATH (found by which) 6ms
     ✓ returns advisory when `bkit` is not on PATH 1ms
   ✓ detectInvalidTaskCaps (2)
     ✓ returns null with no package.json, no tasks block, or valid caps 1ms
     ✓ returns an advisory naming each invalid key and the default it falls back to 1ms
   ✓ detectBuildPublish (5)
     ✓ reports bkit-build-publish-remote for publish.remote false 1ms
     ✓ reports bkit-build-publish-invalid for a non-boolean publish.local 0ms
     ✓ reports bkit-build-publish-invalid for a non-object publish block 0ms
     ✓ stays quiet for a valid or absent build.publish 1ms
     ✓ reports only the remote advisory when remote is false and local is valid 0ms
   ❯ detectTaskCapFormStale (6)
     ✓ returns null when the change form is absent 0ms
     ✓ returns null when every number the form shows matches package.json 1ms
     ✓ compares against the defaults when package.json sets no caps 1ms
     ✓ names each mismatched key, the file, and the number to write 1ms
     × checks renamed Task form caps and reports its actual path 3ms
     × checks both Task and legacy change form caps during transition 1ms
   ✓ taskCapDefaultsNamed (1)
     ✓ pairs each key with the default after it on its line, before the next key 0ms
   ✓ detectUnmarkedPlans (4)
     ✓ returns null with no docs/plans, or when every plan has task markers 2ms
     ✓ lists each unmarked plan, sorted, and skips archive, logs and non-plan files 2ms
     ✓ skips a plan whose FID has a ship workflow-done row, and keeps one only built 1ms
     ✓ reads past malformed status lines when looking for the ship row 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/before/repo.test.ts > detectTaskCapFormStale > checks renamed Task form caps and reports its actual path
AssertionError: expected null to match object { id: 'bkit-tasks-form-stale', …(1) }

- Expected:
{
  "id": "bkit-tasks-form-stale",
  "severity": "advisory",
}

+ Received:
null

 ❯ .bkit/core/engine/checks/before/repo.test.ts:327:21
    325|     writeTaskForm(5, 10);
    326|     const finding = detectTaskCapFormStale(tmpDir);
    327|     expect(finding).toMatchObject({ id: "bkit-tasks-form-stale", sever…
       |                     ^
    328|     expect(finding!.detect).toContain(taskForm);
    329|     expect(finding!.detect).not.toContain(FORM);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/before/repo.test.ts > detectTaskCapFormStale > checks both Task and legacy change form caps during transition
AssertionError: expected null to match object { id: 'bkit-tasks-form-stale', …(1) }

- Expected:
{
  "id": "bkit-tasks-form-stale",
  "severity": "advisory",
}

+ Received:
null

 ❯ .bkit/core/engine/checks/before/repo.test.ts:356:27
    354|     writeFormAt(taskForm, 5, 12);
    355|     const taskOnlyStale = detectTaskCapFormStale(tmpDir);
    356|     expect(taskOnlyStale).toMatchObject({ id: "bkit-tasks-form-stale",…
       |                           ^
    357|     expect(taskOnlyStale!.detect).toContain(taskForm);
    358|     expect(taskOnlyStale!.detect).not.toContain(FORM);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 27 passed (29)
   Start at  12:22:31
   Duration  147ms (transform 37%, tests 34%, setup 17%, import 10%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Ialh8i/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/before/index.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/before/index.test.ts

Found 0 warnings and 0 errors.
Finished in 71ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/before/index.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/before/index.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

 ❯ .bkit/core/engine/checks/before/index.test.ts (17 tests | 1 failed) 77ms
   ❯ runPreflight (10)
     ✓ returns blockers when package.json is absent 5ms
     ✓ returns blocker malformed-package-json when JSON is invalid 4ms
     ✓ returns no blockers when package.json is valid and git repo exists 4ms
     ✓ deduplicates findings within phase when same id would appear twice 3ms
     ✓ reads the installing version from the package root when run from dist/ (no false downgrade) 33ms
     ✓ reports advisory plan-task-markers-missing for a plan with no task markers 4ms
     ✓ reports advisory bkit-tasks-form-stale when the change form shows another cap 4ms
     × reports the renamed Task form cap advisory through normal preflight 6ms
     ✓ collects build publish advisories into advisories 3ms
     ✓ not-git-repo does NOT fire when --core is not requested 3ms
   ✓ P3.T7 — detectHooksConfigOverwriteRisk absent (3)
     ✓ detectHooksConfigOverwriteRisk is NOT present in the checks/before/ sources 1ms
     ✓ the checks/before/ sources do not contain detectHooksConfigOverwriteRisk 0ms
     ✓ runPreflight does NOT produce hooks-config-overwrite-risk blockers (Tier-2 handles survival) 4ms
   ✓ dedupeById (4)
     ✓ keeps first occurrence when duplicate ids are present 0ms
     ✓ returns all entries unchanged when all ids are unique 0ms
     ✓ returns empty array for empty input 0ms
     ✓ keeps a single entry unchanged 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/before/index.test.ts > runPreflight > reports the renamed Task form cap advisory through normal preflight
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/checks/before/index.test.ts:143:19
    141|     const { advisories } = runPreflight(makeModules("core"), tmpDir);
    142|     const stale = advisories.filter((f) => f.id === "bkit-tasks-form-s…
    143|     expect(stale).toHaveLength(1);
       |                   ^
    144|     expect(stale[0]!.detect).toContain(".github/ISSUE_TEMPLATE/bkit-ta…
    145|     expect(stale[0]!.detect).toContain("`bkit.workflows.tasks.maxPerGr…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  12:22:32
   Duration  224ms (tests 46%, transform 34%, import 10%, setup 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-aZJeuk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/upgrade.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 82ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

````

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/upgrade.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitattributes — consumer custom attributes outside the block survive
[bkit-upgrade] upgrade (merge): .gitattributes

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)
[bkit-upgrade] upgrade (merge): docs/testing.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > dest has NO bkit markers — block is appended at EOF, all consumer content preserved
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer keys (json deep-merge) > .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)
[bkit-upgrade] upgrade (merge): .claude/settings.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade is idempotent for block-merge formats > records the merged on-disk hash and skips on the second run
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > auto-updates when there is no consumer drift
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > honors contentOverride — writes rendered content, never the raw template
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade substitutes template tokens (#129 §2) > seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts (89 tests | 2 failed) 65827ms
   ✓ upgrade integration: consumer customizations (4)
     ✓ detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved) 3ms
     ✓ does not silently overwrite consumer drift in --non-interactive mode 1ms
     ✓ conflict list has relPath and both content versions for AI-actionable diff 1ms
     ✓ upgrades non-conflicting file while preserving conflicting consumer file 2ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 910ms
     ✓ install --claude does not write Serena or graphify examples 380ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 234ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 233ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 241ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 237ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 788ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 807ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 771ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 1339ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 1375ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 1382ms
     ✓ malformed .mcp.json fails install instead of being overwritten 243ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1146ms
     ✓ an adopted copy of every template survives upgrade and check 1398ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1313ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1314ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 542ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 1816ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1114ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 771ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1032ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 1504ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1017ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1004ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 1646ms
     ✓ branded script migration is idempotent and dry-run writes nothing 1597ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1119ms
     ✓ a dry-run hook and CI token migration writes nothing 559ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 1355ms
     ✓ a second check-name migration writes nothing 1341ms
     ✓ a dry-run check-name migration writes and moves nothing 564ms
     ✓ a second Vale migration and a dry run write nothing 1358ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1017ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 992ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1084ms
   ✓ upgrade-preservation (9)
     ✓ upgrade preserves consumer content outside the bkit block (markered-text) (4)
       ✓ .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case) 2ms
       ✓ .gitattributes — consumer custom attributes outside the block survive 1ms
       ✓ docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected) 1ms
       ✓ dest has NO bkit markers — block is appended at EOF, all consumer content preserved 2ms
     ✓ upgrade preserves consumer keys (json deep-merge) (1)
       ✓ .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case) 2ms
     ✓ upgrade is idempotent for block-merge formats (1)
       ✓ records the merged on-disk hash and skips on the second run 2ms
     ✓ upgrade of an owned whole-file candidate (2)
       ✓ auto-updates when there is no consumer drift 1ms
       ✓ honors contentOverride — writes rendered content, never the raw template 1ms
     ✓ upgrade substitutes template tokens (#129 §2) (1)
       ✓ seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal 1ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 799ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 705ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 717ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 707ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 705ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 720ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 702ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 882ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1017ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1003ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 558ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 155ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 154ms
     ✓ passes -w when the consumer is a pnpm workspace root 155ms
     ✓ starts the package runner for the install and the re-exec 566ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 157ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1064ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 1170ms
     ✓ migrates legacy ownership without changing project text or core ownership 1485ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1063ms
     ✓ previews project document migration without mutating the checkout 596ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1071ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 727ms
     ✓ upgrade names the missing root lint-staged config with the copy command 734ms
     ✓ install names the missing root lint-staged config under its own log prefix 681ms
     ✓ check names the missing root lint-staged config under its own log prefix 728ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 576ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 737ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 734ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 738ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 707ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 1379ms
     ✓ upgrade names each retired entry it removed 715ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 665ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 1317ms
     ✓ upgrade over a contained settings file changes only the retired line 715ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 555ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1016ms
   ❯ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     × connected install and upgrade offer the exact tracker adoption sentence 689ms
     × disconnected install and upgrade expose the self-contained guide without tracker setup calls 694ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/install/upgrade.integration.test.ts > #1079 — tracker adoption offer across connected and disconnected install/upgrade > connected install and upgrade offer the exact tracker adoption sentence
AssertionError: expected '[bkit-install] Set bkit.tracker.defau…' to contain 'Follow the template in `.bkit/tracker…'

- Expected
+ Received

- Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
+ [bkit-install] Set bkit.tracker.default = "github" in package.json
+ [bkit-install] Running core payload pass
+ [bkit-install] core: .agents/context.md
+ [bkit-install] core: .agents/docs.md
+ [bkit-install] core: .agents/rules.md
+ [bkit-install] core: .agents/skills.md
+ [bkit-install] core: AGENTS.md
+ [bkit-install] core: docs/templates/bkit-audit-accessibility.md
+ [bkit-install] core: docs/templates/bkit-audit-adoption.md
+ [bkit-install] core: docs/templates/bkit-audit-agents.md
+ [bkit-install] core: docs/templates/bkit-audit-aio-seo.md
+ [bkit-install] core: docs/templates/bkit-audit-analytics.md
+ [bkit-install] core: docs/templates/bkit-audit-annotations.md
+ [bkit-install] core: docs/templates/bkit-audit-app-performance.md
+ [bkit-install] core: docs/templates/bkit-audit-app-store.md
+ [bkit-install] core: docs/templates/bkit-audit-architecture.md
+ [bkit-install] core: docs/templates/bkit-audit-ci-performance.md
+ [bkit-install] core: docs/templates/bkit-audit-config.md
+ [bkit-install] core: docs/templates/bkit-audit-cost.md
+ [bkit-install] core: docs/templates/bkit-audit-coverage.md
+ [bkit-install] core: docs/templates/bkit-audit-database.md
+ [bkit-install] core: docs/templates/bkit-audit-dead-code.md
+ [bkit-install] core: docs/templates/bkit-audit-deferrals.md
+ [bkit-install] core: docs/templates/bkit-audit-dependencies.md
+ [bkit-install] core: docs/templates/bkit-audit-documentation.md
+ [bkit-install] core: docs/templates/bkit-audit-duplication.md
+ [bkit-install] core: docs/templates/bkit-audit-failures.md
+ [bkit-install] core: docs/templates/bkit-audit-flakes.md
+ [bkit-install] core: docs/templates/bkit-audit-gates.md
+ [bkit-install] core: docs/templates/bkit-audit-issues.md
+ [bkit-install] core: docs/templates/bkit-audit-llm.md
+ [bkit-install] core: docs/templates/bkit-audit-logs.md
+ [bkit-install] core: docs/templates/bkit-audit-models.md
+ [bkit-install] core: docs/templates/bkit-audit-privacy.md
+ [bkit-install] core: docs/templates/bkit-audit-prompts.md
+ [bkit-install] core: docs/templates/bkit-audit-red-team.md
+ [bkit-install] core: docs/templates/bkit-audit-reliability.md
+ [bkit-install] core: docs/templates/bkit-audit-repo.md
+ [bkit-install] core: docs/templates/bkit-audit-security.md
+ [bkit-install] core: docs/templates/bkit-audit-slop.md
+ [bkit-install] core: docs/templates/bkit-audit-testing.md
+ [bkit-install] core: docs/templates/bkit-audit-usability.md
+ [bkit-install] core: docs/templates/bkit-plan.md
+ [bkit-install] core: .gitignore
+ [bkit-install] core: .gitattributes
+ [bkit-install] core: .bkit/.env.example
+ [bkit-install] Running bkit docs pass
+ [bkit-install] core: .bkit/authoring.md
+ [bkit-install] core: .bkit/cloud.md
+ [bkit-install] core: .bkit/cli.md
+ [bkit-install] core: .bkit/comparison.md
+ [bkit-install] core: .bkit/install.md
+ [bkit-install] core: .bkit/jsonl.md
+ [bkit-install] core: .bkit/LICENSE.md
+ [bkit-install] core: .bkit/pipeline.md
+ [bkit-install] core: .bkit/providers.md
+ [bkit-install] core: .bkit/prompts.md
+ [bkit-install] core: .bkit/router.md
+ [bkit-install] core: .bkit/templates.md
+ [bkit-install] core: .bkit/trackers.md
+ [bkit-install] core: .bkit/workflows.md
+ [bkit-install] core: .bkit/README.md
+ [bkit-install] Running template copies pass
+ [bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
+ [bkit-install] template added: .bkit/templates/.cursor/Dockerfile
+ [bkit-install] template added: .bkit/templates/.cursor/environment.json
+ [bkit-install] template added: .bkit/templates/.cursor/settings.json
+ [bkit-install] template added: .bkit/templates/.envrc
+ [bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
+ [bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml
+ [bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml
+ [bkit-install] template added: .bkit/templates/.github/dependabot.yml
+ [bkit-install] template added: .bkit/templates/.github/renovate.json5
+ [bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
+ [bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
+ [bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
+ [bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
+ [bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
+ [bkit-install] template added: .bkit/templates/.graphifyignore
+ [bkit-install] template added: .bkit/templates/.husky/pre-commit
+ [bkit-install] template added: .bkit/templates/.husky/pre-push
+ [bkit-install] template added: .bkit/templates/.oxlintrc.json
+ [bkit-install] template added: .bkit/templates/.serena/project.yml
+ [bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
+ [bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
+ [bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
+ [bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
+ [bkit-install] template added: .bkit/templates/.vale.ini
+ [bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
+ [bkit-install] template added: .bkit/templates/context/bkit-expo.md
+ [bkit-install] template added: .bkit/templates/context/bkit-github.md
+ [bkit-install] template added: .bkit/templates/context/bkit-inngest.md
+ [bkit-install] template added: .bkit/templates/context/bkit-maestro.md
+ [bkit-install] template added: .bkit/templates/context/bkit-playwright.md
+ [bkit-install] template added: .bkit/templates/context/bkit-resend.md
+ [bkit-install] template added: .bkit/templates/context/bkit-sentry.md
+ [bkit-install] template added: .bkit/templates/context/bkit-serena.md
+ [bkit-install] template added: .bkit/templates/context/bkit-stripe.md
+ [bkit-install] template added: .bkit/templates/context/bkit-supabase.md
+ [bkit-install] template added: .bkit/templates/context/bkit-tavily.md
+ [bkit-install] template added: .bkit/templates/context/bkit-vercel.md
+ [bkit-install] template added: .bkit/templates/docs/architecture.md
+ [bkit-install] template added: .bkit/templates/docs/capabilities.md
+ [bkit-install] template added: .bkit/templates/docs/components.md
+ [bkit-install] template added: .bkit/templates/docs/data-schema.md
+ [bkit-install] template added: .bkit/templates/docs/deployments.md
+ [bkit-install] template added: .bkit/templates/docs/design.md
+ [bkit-install] template added: .bkit/templates/docs/noise.md
+ [bkit-install] template added: .bkit/templates/docs/observability.md
+ [bkit-install] template added: .bkit/templates/docs/security.md
+ [bkit-install] template added: .bkit/templates/docs/setup.md
+ [bkit-install] template added: .bkit/templates/docs/technology.md
+ [bkit-install] template added: .bkit/templates/docs/testing.md
+ [bkit-install] template added: .bkit/templates/lintstagedrc.example.json
+ [bkit-install] template added: .bkit/templates/prettierignore.example
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
+ [bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
+ [bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
+ [bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
+ [bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
+ [bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
+ [bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
+ [bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
+ [bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
+ [bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
+ [bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
+ [bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
+ [bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
+ [bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
+ [bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
+ [bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
+ [bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
+ [bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
+ [bkit-install] template added: .bkit/templates/slop-scan.config.json
+ [bkit-install] payload link: .bkit/core
+ [bkit-install] payload link: .bkit/shared
+ [bkit-install] core: .bkit/allowlist.json
+ [bkit-install] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
+ [bkit-install] core: added bkit.tracker.github, bkit.tracker.linear, bkit.tracker.jira, bkit.cloud, bkit.providers, bkit.testing, bkit.workflows, bkit.prompts, bkit.dependencies, bkit.advisories to package.json
+ [bkit-install] write: .claude/commands/bkit-auto.md
+ [bkit-install] write: .claude/commands/bkit-build.md
+ [bkit-install] write: .claude/commands/bkit-debug.md
+ [bkit-install] write: .claude/commands/bkit-design.md
+ [bkit-install] write: .claude/commands/bkit-plan.md
+ [bkit-install] write: .claude/commands/bkit-ship.md
+ [bkit-install] write: .claude/agents/bkit-audit-generate.md
+ [bkit-install] write: .claude/agents/bkit-build-challenge-1.md
+ [bkit-install] write: .claude/agents/bkit-build-challenge-2.md
+ [bkit-install] write: .claude/agents/bkit-build-install-skills.md
+ [bkit-install] write: .claude/agents/bkit-build-plan-convert.md
+ [bkit-install] write: .claude/agents/bkit-build-plan-current.md
+ [bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
+ [bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
+ [bkit-install] write: .claude/agents/bkit-build-plan-tests.md
+ [bkit-install] write: .claude/agents/bkit-build-plan-verify.md
+ [bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
+ [bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
+ [bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
+ [bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
+ [bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
+ [bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
+ [bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
+ [bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
+ [bkit-install] write: .claude/agents/bkit-design-generate.md
+ [bkit-install] write: .claude/agents/bkit-design-organise.md
+ [bkit-install] write: .claude/agents/bkit-design-review-1.md
+ [bkit-install] write: .claude/agents/bkit-design-review-2.md
+ [bkit-install] write: .claude/agents/bkit-design-spike.md
+ [bkit-install] write: .claude/agents/bkit-design-update.md
+ [bkit-install] write: .claude/agents/bkit-plan-generate.md
+ [bkit-install] write: .claude/agents/bkit-plan-review-1.md
+ [bkit-install] write: .claude/agents/bkit-plan-review-2.md
+ [bkit-install] write: .claude/agents/bkit-plan-scope-check.md
+ [bkit-install] write: .claude/agents/bkit-plan-update.md
+ [bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
+ [bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
+ [bkit-install] write: .claude/agents/bkit-ship-update-docs.md
+ [bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
+ [bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
+ [bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
+ [bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
+ [bkit-install] write: .claude/agents/bkit-utility-update-failures.md
+ [bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
+ [bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
+ [bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
+ [bkit-install] claude: CLAUDE.md
+ [bkit-install] claude: .claude/settings.json
+ [bkit-install] claude: .claude/hooks/bkit-preflight.sh
+ [bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
+ [bkit-install] claude: .claude/hooks/bkit-readguard.cjs
+ [bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
+ [bkit-install] claude: .mcp.json
+ [bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
+ [bkit-install] write version pin: .bkit/version (6.2.0)
+ [bkit-install] Done. 211 write(s).
+ [bkit] What's new in v6.2.0: [6.2.0] — 2026-11-17
+ Breaking Changes, Added, Changed, Fixed, Upgrade Notes
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 11 finding(s) — 0 blocker, 11 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/11 [advisory] context-fetch-missing ---
+ Detect: `.agents/context.md` has the bkit-managed block but no `<!-- context-fetch:start [name] --> ... <!-- context-fetch:end -->` block after `<!-- bkit:end -->`. `/bkit-debug` runs every block in that consumer section — with none, no runtime-log artifact is produced.
+ Action: Copy the blocks of a provider file in `.bkit/templates/context/` (e.g. `bkit-vercel.md`, `bkit-supabase.md`; index in `.bkit/templates.md` § Context-fetch blocks) and paste them after `<!-- bkit:end -->`, then set its env vars. REQUIRED: set the block's non-secret selector (e.g. `VERCEL_SCOPE` / `SUPABASE_PROJECT_ID`) by uncommenting the assignment line at the top of the copied block — committing it there is what makes the block run in headless cloud agents, which never read `.bkit/.env`. For cloud `/bkit-debug`, also set the secret tokens (`VERCEL_TOKEN` / `SUPABASE_ACCESS_TOKEN`) in your Claude/Cursor dashboard (or GitHub Actions secrets) and authenticate non-interactively (env tokens, never `vercel login`). Each block self-gates (missing CLI / token => a `[context-fetch:<name>] skipped — …` stderr breadcrumb, not an error), so enable only the sources you use; add your own block for any other log backend (`gcloud` / `aws` / `datadog`). Keep blocks read-only and idempotent — the agent customises severity / freshness / limit / target environment (e.g. Vercel preview vs production) at run-time.
+
+ --- 2/11 [advisory] gate-missing-called-scripts ---
+ Detect: The bkit:gate scripts call scripts package.json does not declare: `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck`.
+ Action: Every bkit workflow runs a `bkit:gate*` script, so a missing link fails the whole gate. Add `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck` to package.json (`.bkit/templates.md` lists the tool scripts and the devDeps they need), or edit the `bkit:gate*` scripts to drop what this repo does not have.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 3/11 [advisory] test-file-script-missing ---
+ Detect: package.json does not declare `bkit:test:file`, so `/bkit-build` cannot check that each task's tests fail before its code is written.
+ Action: Add `bkit:test:file` to package.json: it runs the ONE test file bkit appends as its argument (repo-relative path) and writes a JUnit report to the path in `$BKIT_TEST_REPORT`. Vitest example:
+
+     "bkit:test:file": "vitest run --reporter=default --reporter=junit --outputFile.junit=\"$BKIT_TEST_REPORT\""
+
+ jest reads a bare path as a regex, so a folder such as `(tabs)` matches no file: pass `--runTestsByPath`. Call the runner directly, not through a task runner that caches results or runs dependent packages first. A monorepo routes the path to the package and config that own it.
+
+ --- 4/11 [advisory] gate-changed-script-missing ---
+ Detect: package.json does not declare `bkit:gate:changed`, so `/bkit-build` and `/bkit-debug` agents run a whole gate (`bkit:gate:static` or `bkit:gate:static-unit`) after every change instead of checking only what changed.
+ Action: Add `bkit:gate:changed` to package.json. `bkit tests changed` calls it with the changed files as its arguments (repo-relative paths: uncommitted, untracked and committed since the step began; deleted files left out) and never with none. It runs the tests that import those files, the tests that name their paths, and the static checks (lint, format, typecheck) on those files, exiting 0 when clean. Vitest + ESLint example, with `scripts/gate-changed.sh` holding `vitest related --run "$@" && eslint --max-warnings=0 --no-error-on-unmatched-pattern "$@" && prettier --check --ignore-unknown "$@"`:
+
+     "bkit:gate:changed": "sh scripts/gate-changed.sh"
+
+ `vitest related` finds only importers; also run the tests that read a changed file by its path (a text search of the test files for each path). For a copy-and-own reference with commented monorepo, multi-runner batching, runner-config widening and scoped integration examples, see `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`. The orchestrator's group gate, pre-push and CI still run the whole gates. To keep the whole gate on every change, add `gate-changed-script-missing` to `bkit.advisories.ignore` in package.json.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 5/11 [advisory] first-install-postinstall-steps ---
+ Detect: First install detected (.bkit/version was absent).
+ Action: Post-install steps:
+
+ 1. Run `pnpm install` to refresh the lockfile, then commit.
+
+ 2. See `.bkit/install.md` for consumer setup and `.bkit/README.md` for ongoing ops.
+
+ Note: bkit seeded the bkit:gate:* / bkit:deps:* package.json scripts every workflow
+ runs (existing values are never touched). The tool scripts they chain (typecheck,
+ lint, format:check, bkit:lint:prose, bkit:slop:delta) and the devDeps those need are yours to
+ add: see .bkit/templates.md.
+
+ --- 6/11 [advisory] tracker-setup-github ---
+ Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
+ Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`.
+
+ --- 7/11 [advisory] github-project-board-sync-unconfigured ---
+ Detect: GitHub tracker is active but Projects v2 board status sync is not fully configured: `bkit.tracker.github.project` is empty or absent in package.json. Board sync silently no-ops — workflows never reflect phase on the project board.
+ Action: Board status sync is optional (workflows never gate on it) but invisible when half-configured. All three prerequisites are required:
+
+ 1. Add the board's URL to package.json, as the browser shows it on the board (`/orgs/<org>/…` for an organization board, `/users/<login>/…` for a personal one; a trailing `/views/<n>` is fine):
+
+        "bkit": {
+          "tracker": {
+            "github": { "project": "https://github.com/orgs/<org>/projects/<number>" }
+          }
+        }
+
+    Workflows set the board's Status field by option name: `In progress` when a phase starts, `In review` at hand-off. A board whose Status options are named differently sets `"progress"` and `"review"` beside `"project"` to its own names.
+
+ 2. Ensure the root `.mcp.json` github server enables the `projects` toolset:
+
+        "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions"
+
+ 3. The `BKIT_GH_TOKEN` PAT needs Projects read & write (repo scope is not enough): a fine-grained PAT gets it as an organization permission, so it reaches organization boards only; a classic PAT with the `project` scope reaches organization and personal boards.
+
+ To opt out and silence this advisory, set `bkit.tracker.github.project` to `false` in package.json.
+
+ --- 8/11 [advisory] cloud-secrets-three-locations ---
+ Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
+ Action: Set each secret in the required locations:
+
+ 1. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads both from the dashboard, NOT from the repo, so changes here do not require a commit.
+
+ **Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.
+
+ Same VALUE in all places.
+
+ --- 9/11 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/components.md, docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 10/11 [advisory] vale-package-not-synced ---
+ Detect: vale is on PATH but the repo has no .vale.ini and .vale/styles/write-good/ is absent — prose linting does not run.
+ Action: Adopt bkit's Vale template first: copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/*.yml to .vale/styles/Bkit/. Then run `vale sync` (one-time per repo) to download the write-good package the copied .vale.ini names. `vale sync` reads its package list from .vale.ini, so it cannot fetch write-good before that file exists.
+
+ --- 11/11 [advisory] mcp-env-missing-dotenv ---
+ Detect: .bkit/.env.example exists but .bkit/.env does not. MCP servers and agent tooling will not have access to BKIT_GH_TOKEN.
+ Action: [mcp-env] Copy .bkit/.env.example to .bkit/.env and fill in your tokens (BKIT_GH_TOKEN) — in a git worktree, copy the main checkout's .bkit/.env instead, or run `bkit worktrees setup` to link it. Then run `direnv allow` to auto-export them into your shell. .bkit/.env is gitignored and safe to commit-skip.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Create bkit's private settings file (bkit-env)
+    bkit's private settings file (.bkit/.env) is missing or has blank entries, so nothing that needs to sign in can. Create it and fill it in.
+    Why: This one file holds the sign-in tokens every bkit tool reads. It's never shared or committed. Most other tips depend on it, so do this one early.
+    Ask your agent: "Copy .bkit/.env.example to .bkit/.env and tell me which values I need to fill in."
+    Agent steps: `.bkit/install.md` § Local env setup.
+
+ 2. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then add the `serena` server from scripts/serena/bkit-serena.mcp.json to .mcp.json (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 3. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 4. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 5. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 6. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 7. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 8. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 9. Let debugging see real errors (context-fetch)
+    When something breaks, the debug workflow can't see your live error reports or logs, so it has to guess from the code. Connect the services you use.
+    Why: This lets /bkit-debug read the actual errors from your error tracker, hosting and database. Without it the agent works from guesses, and real problems stay hidden because nothing brings in the evidence.
+    Ask your agent: "Copy the blocks for the services this project uses from .bkit/templates/context/ into .agents/context.md, below the `<!-- bkit:end -->` line, then tell me which tokens to add to .bkit/.env."
+    Agent steps: `.bkit/templates.md` § Context-fetch blocks.
+
+ 10. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 11. Summarise long sessions earlier (compaction-window)
+    Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
+    Why: Each request re-reads the whole session so far. Left at the default, a session grows close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
+    Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 300,000 tokens is a starting value, not yet checked on a real build.
+    Ask your agent: "Add `"autoCompactWindow": 300000` to .claude/settings.json. For Codex, add `model_auto_compact_token_limit = 300000` at the top of .codex/config.toml, above the first `[section]`."
+    Agent steps: `.bkit/providers.md` § Context compaction. Claude Code: `"autoCompactWindow": 300000` in `.claude/settings.json`. Codex: `model_auto_compact_token_limit = 300000` in `.codex/config.toml`, above the first `[section]` header.
+
+ 12. Stop loading claude.ai connectors in this project (claude-connectors)
+    Claude Code loads every connector on your claude.ai account in this project (for example email, calendar or file storage) and sends their names with every request, even when unused. If agents here don't use them, switch them off for this project.
+    Why: Every connector's tool names are re-sent on every request, which is the largest part of the starting load you can remove. The connectors keep working in ordinary Claude chats (web and desktop app) and in cloud routines; only Claude Code in this project stops loading them.
+    Ask your agent: "Check whether agents in this project use any claude.ai connectors. If none, add `"disableClaudeAiConnectors": true` to .claude/settings.json."
+    Agent steps: `.bkit/providers.md` § claude.ai connectors. Move anything agents use through a connector onto the project's MCP file first, then set `"disableClaudeAiConnectors": true` in `.claude/settings.json`.
+
+ 13. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 14. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 15. Project goals (project-goals)
+    Agents have rules but no goals, so when two options both fit the rules they choose by guesswork. Write down what this project optimises for.
+    Why: Design and plan agents choose between options on every run. The rules say what is allowed, not what matters most here, so each agent weighs speed, cost and polish its own way.
+    Ask your agent: "Fill the `## Project Goals` section that already exists in .agents/rules.md instead of adding a second one, with a few goals in priority order. Ask me what this project optimises for first."
+    Agent steps: `.bkit/prompts.md` § Special Behaviors, where the Project Goals row sits.
+
+ 16. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 17. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-install] Wrote .bkit/advisories.md (11 items).
+
+

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts:3290:54
    3288|     const install = runCliWithEnv(["install", "--claude", "--tracker=g…
    3289|     expect(install.status, combinedOutput(install)).toBe(0);
    3290|     expect(normalizeQuotes(combinedOutput(install))).toContain(ADOPTIO…
       |                                                      ^
    3291|
    3292|     const rulesPath = path.join(tmpDir, ".agents", "rules.md");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/install/upgrade.integration.test.ts > #1079 — tracker adoption offer across connected and disconnected install/upgrade > disconnected install and upgrade expose the self-contained guide without tracker setup calls
AssertionError: expected '# Trackers\n\n<!-- bkit:managed v6.2.…' to contain 'Set up the tracker'

- Expected
+ Received

- Set up the tracker
+ # Trackers
+
+ <!-- bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh -->
+
+ > [!CAUTION]
+ > **Purpose:** Reference for the inline tracker blocks in `.bkit/core/workflows/bkit-*.md` and `.bkit/core/prompts/bkit-*.md`. The installer does not consume this file: there is no `trackers.md` substitution. The per-tracker call bodies (`github` / `linear` / `jira`, plus `false` for no tracker) live inline at each workflow call site. This file documents the marker contract, the per-tracker conventions shared across call sites, and the issue shapes workflows read (§ Issue shapes).
+ >
+ > **Rules:**
+ >
+ > - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
+ > - What each label means lives in `.bkit/workflows.md` § Tracker Integration. This file holds the marker contract and the operational reference for each tracker.
+ > - This file ships to every project that installs bkit. Describe the current setup only.
+ > - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
+ > - The tracker takes one of four values: `github`, `linear`, `jira` or `none` (no tracker wired, the default).
+ > - To add a tracker:
+ >   - Add its value to the enum in `.bkit/core/engine/install/manifest.ts`.
+ >   - Document its MCP server under `mcpServers.<name>` in `.bkit/shared/.mcp.json` and `.bkit/shared/.cursor/mcp.json`.
+ >   - Add a `<!-- bkit:tracker <name> -->` block after the last tracker block at every call site, and extend `GROUP_RE` in `.bkit/core/engine/render/trackers.ts`.
+ > - No `none` marker exists. No-tracker content goes in a `false` block.
+
+ ## Workflow comment delivery
+
+ The engine may append routine reports to its own eligible progress comment. Ownership comes from an explicit repo-info session or an exact workflow run, never another active run. A later human or unrelated comment, missing ownership evidence, or a capacity rollover starts a new comment. Attention reports and terminal summaries always use new comments.
+
+ A session folder holds its random id, and the run's `workflow-started` row in `status.jsonl` holds the run's comment link, so a post after the run closed still joins its comment. The optional progress source cache lives under the repository's Git-common `bkit-outbox` directory, shared by linked worktrees. Losing it starts fresh. Remote text can confirm an owned comment, but never becomes the source of a replacement body. Reconciliation reads a bounded newest-created window, including paginated provider responses.
+
+ Preparation, delivery, reconciliation, receipt and friction failures are nonfatal. When `tracker.done` is false and `commentFile` exists, attempt one new MCP comment from that file byte-for-byte. MCP fallback never edits prior tracker content. Record best-effort redacted friction and continue substantive work even when the file or fallback is unavailable.
+
+ ### Verified provider contracts
+
+ Live contract evidence version 1 verified the following boundaries through the production transports. Every selected body budget counts the complete Markdown source in UTF-16 code units, including markers and part labels. These budgets are conservative delivery ceilings, rather than promises of each provider's maximum.
+
+ <!-- prettier-ignore -->
+ | Provider | Selected body budget | Observed counting boundary | Inspection and edit contract |
+ | --- | --- | --- | --- |
+ | GitHub | 65,536 | 262,144 UTF-8 body bytes accepted; the next byte rejected for ASCII and non-BMP text. | REST create/edit and GraphQL read agree on numeric comment/author IDs, timestamps and Markdown fingerprints. `last`/`before` pagination retains newest-created order after an older edit. |
+ | Linear | 100,000 | 100,000 Unicode scalars accepted; the next scalar rejected for ASCII and non-BMP text. UTF-16 counting stays conservative. | GraphQL create/edit/read return stable comment/user IDs, timestamps and Markdown fingerprints. Cursor pages are sorted by creation time before selecting the newest comments. |
+ | Jira Rovo | 32,767 | The selected ASCII/non-BMP payloads pass. Markdown-to-ADF conversion changes the raw-source boundary; larger payloads can fail with `CONTENT_LIMIT_EXCEEDED`. No universal raw-source maximum is claimed. | Deployed tool schemas accept ID-based edits and `responseContentFormat: markdown`, `view: evidence`, creation ordering and offset pagination. Require returned Markdown format, stable author/comment IDs and matching fingerprints before editing. |
+
+ All three preserve the generated h6 marker on the tested bodies. Repeated reads remain stable, an external edit starts fresh progress, and a terminal report creates a separate comment. Discarded acknowledgments can be recognized by bounded reads; inconclusive recognition tries a new comment and can duplicate an accepted report. Exhausted writes produce real best-effort friction and allow later reporting to continue. These probes do not establish universal notification silence: GitHub and Linear subscriber settings and Jira project notification schemes still apply.
+
+ ## Marker contract
+
+ Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.
+
+ In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.
+
+ ### Per-tracker group (`github` / `linear` / `jira`)
+
+ Every call site is one group of consecutive `github` → `linear` → `jira` blocks, optionally followed by a `false` block that holds a substantive no-tracker rendering. Without a `false` block, the no-tracker rendering is a generic message, written at resolution time.
+
+ ```text
+ <!-- bkit:tracker github start -->
+ mcp__github__… call
+ <!-- bkit:tracker github end -->
+ <!-- bkit:tracker linear start -->
+ mcp__linear__… call
+ <!-- bkit:tracker linear end -->
+ <!-- bkit:tracker jira start -->
+ mcp__jira__… call
+ <!-- bkit:tracker jira end -->
+ ```
+
+ Resolution:
+
+ - Each tracker → its own block.
+ - `none` → the group's trailing `false` block, or `_No tracker connected, skip step._` when the group has none.
+ - A list-number prefix (`3. `) before the group is kept on the kept block or stub.
+ - A block outside a full group is an orphan. Under `jira`, a group with no `jira` block stays whole, so its markers surface as orphans.
+
+ ### Conditional blocks (`bkit:tracker true` / `bkit:tracker false`)
+
+ These blocks gate content that is the same for every tracker on whether a tracker is wired at all. They are the only markers for the no-tracker case, and there is no `none` marker.
+
+ - `<!-- bkit:tracker true start/end -->` — kept when a tracker is connected (`github`, `linear` or `jira`), and removed entirely under `none`, with no stub. It holds shared content, such as a comment's `{BODY}` fence, that is identical for every tracker.
+ - `<!-- bkit:tracker false start/end -->` — kept only under `none`, and removed when a tracker is wired. It holds substantive no-tracker behaviour (`issue-id-extraction`, `fid-format`, `pr-body-marker`, `pr-body-metadata`). A `false` block directly after a tracker group is that group's `none` rendering. A standalone `false` block is resolved on its own.
+
+ ```text
+ <!-- bkit:tracker true start -->
+ … shared content (kept when wired; removed under none) …
+ <!-- bkit:tracker true end -->
+ ```
+
+ Conditionals are resolved after the group pass, so a group nested inside a kept `true` block resolves first. A removed block consumes its leading newline and indentation, so it leaves no blank gap. An unbalanced `start`/`end` is an orphan.
+
+ **Inline form:** a `true` block may sit inside a line to add wired-only words to text `none` shares, e.g. `before<!-- bkit:tracker true start --> wired-only words<!-- bkit:tracker true end --> after`. A removed block also consumes the whitespace right before its marker, so keep exactly one separating space on each side of the inserted words: inside the block, with the `start` marker glued to the text before it, or before the marker, with a space after the `end` marker (`N. <start>words<end> rest` keeps its list number). A `false` block placed right after the `true` block carries the `none` wording when it differs. The `none` render then stays equal to the text outside the blocks (`render/trackers.test.ts` § none render baselines).
+
+ **Numbered-step rule:** Never wrap a numbered list item's number inside a `true` block, because under `none` the whole item vanishes and leaves a numbering gap (`1, 6, 7`). For a numbered step whose body is tracker-only:
+
+ - Keep `N.` outside the markers.
+ - Pair the `true` body with a trailing `false` stub.
+ - Put the `false` block on the same line as `true end`, with a single leading space before the stub, so the stub renders inline (`N. _stub_`) rather than as a dangling continuation:
+
+ ```text
+ N. <!-- bkit:tracker true start -->
+    … tracker-only body (tracker groups allowed inside) …
+    <!-- bkit:tracker true end --><!-- bkit:tracker false start --> _No tracker connected, skip step._<!-- bkit:tracker false end -->
+ ```
+
+ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected, skip step._` under `none`, so the number survives on one line. The bare-`true` "removed, no stub" form is for checklist `- [ ]` gate items, where vanishing is correct because a stub bullet would be noise.
+
+ ## Interaction catalog
+
+ `.bkit/workflows.md` refers to the per-tracker call sites by these names. Each one is an inline `github` / `linear` / `jira` group, and the authoritative bodies are inline in the workflows. In the `none` column, most sites collapse to the generic `_No tracker connected, skip step._`. A few carry a substantive trailing `false` block, shown in the table, for their no-tracker function.
+
+ <!-- prettier-ignore -->
+ | Interaction | Purpose | github | linear | jira | none |
+ | --- | --- | --- | --- | --- | --- |
+ | `rule-block` | CAUTION-block tracker/labels/comments rules | rules prose | rules prose | rules prose | "not configured" stub |
+ | `issue-id-extraction` | Step 1 `ISSUE_ID` resolution: `bkit fids parse --prompt-file` reads the session prompt. No match → `bkit fids parse --branch` on the named `FID` / `feat/{FID}` branch (issue id counts only with a `.bkit/issues.jsonl` feature row); none → `ISSUE_ID=""`, no-issue warning, issue-tied calls skipped; non-slug branch suffix → stop. Never creates an issue | `<id>`, `<github_issue>`, `GitHub issue:`, `ISSUE-N`, `#N`, `owner/repo#N` and `/issues/N` links into the `origin` repo; then FID / branch recovery | `<id>`, `<linear_issue>`, `Linear issue:`, `issue KEY`, `ISSUE-KEY`, `/issue/KEY` links with the `bkit.tracker.linear.team` prefix, a bare key only with `bkit.tracker.linear.team` set; then FID / branch recovery | `<id>`, `<jira_issue>`, `Jira issue:`, `issue KEY`, `ISSUE-KEY`, `/browse/KEY` links on the `bkit.tracker.jira.site` host with the `bkit.tracker.jira.project` prefix, a bare key only with `bkit.tracker.jira.project` set; then FID / branch recovery | no issue; `ISSUE_ID=""` |
+ | `fid-format` | FID slug regex assertion. `ISSUE_ID` empty (any tracker) → any lowercase slug; a minted FID has no all-digit word; a finished minted name repeats as `-b`, `-c`, … (`bkit fids resolve`) | `^[0-9]+-[a-z0-9-]+$` | `^[a-z]+-[0-9]+-[a-z0-9-]+$` | `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` | no strict assert |
+ | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
+ | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
+ | `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
+ | `issue-update-review` | phase Close hand-off (non-terminal) | no-op (label carries) | `save_issue` state `bkit.tracker.linear.review` | transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-failed` | Failure Path additive `bkit:failed` | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes) | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+ | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
+ | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
+ | `issue-blockers-check` | Gate on open blockers | parse body marker → read states | `get_issue` relations | JQL `linkedIssues(KEY, "is blocked by") AND statusCategory != Done` | skip |
+ | `kill-switch-check` | Re-read the labels after the push (build Step 16, debug Step 11); the run is already finished, so an absent `bkit:auto` stops nothing and only adds a line to the final message; skipped when `ISSUE_ID` empty | label check | label check | label check | inactive |
+ | `pr-body-metadata` | Parse PR-body issue / FID marker; FID-only marker (no issue) → `issueId: null`, `/bkit-auto` fails closed | `pull_request_read` + parse | same (GitHub PR) | same (GitHub PR) | FID-only, no fail-closed |
+ | `pr-body-marker` | Literal PR-body marker line; no issue → `<!-- bkit:fid={FID} -->` alone | `<!-- bkit:issue=#{ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:issue={ISSUE_ID} bkit:fid={FID} -->` | `<!-- bkit:fid={FID} -->` |
+
+ The set of phase labels, and how additive labels work, are in `.bkit/workflows.md` § Tracker Integration.
+
+ ## Issue shapes
+
+ Workflows read an issue's body and comments (`bkit issues text`), never its title. The title feeds only the FID slug. An issue takes one of three shapes. People file them through the example forms (`.bkit/templates.md` § Issue forms). An issue an agent drafts is filed only once a person confirms it (`.agents/rules.md` § Tracker issue creation), and uses the same section names as `###` headings.
+
+ - Settled single-PR work defaults to a `change`-shape issue with `### Tasks` blocks, `next:build` and `/bkit-build`. When unsure on a settled single-PR change of `<= 10` tasks with no multi-step handoff or migration trigger, choose `next:build`.
+ - Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
+ - Choose `/bkit-design` (`idea` shape, `next:design`) from the work alone (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never from whether a human is live (attended or unattended mode).
+ - When 1-3 bounded questions remain before a workflow starts, propose any obvious default, ask the human upfront, wait for the answers if needed, record the decisions in the issue, write `### Tasks` and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger above applies). Never defer 1-3 minor or obvious defaults to `/bkit-plan`.
+ - Add no unscheduled mid-workflow pauses, while keeping scheduled decision points (such as `/bkit-design` Step 3 — Grill) as defined.
+
+ <!-- prettier-ignore -->
+ | Shape | When | Next command | Sections (**required**) |
+ | --- | --- | --- | --- |
+ | idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, References |
+ | change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, References |
+ | bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, References |
+
+ **Change shape syntax** (the plan keeps it word for word):
+
+ - Success Criteria: <=5 bullets, each an observable outcome.
+ - Edge Cases: `| Scenario | Expected Behavior |`.
+ - Derived Test Matrix: `| Test description | Type | Target file |` in the issue; the plan form is the four columns `Test description | Type | Target file | Task`, with `Task` last. Type = the lowest tier that exercises the test, named as in `docs/testing.md`. Exactly one task covers each row.
+ - Tasks, in build order, as task group and task blocks (`docs/templates/bkit-plan.md` § Agent Execution Runbook), sized by `package.json` `bkit.workflows.tasks`:
+   - Pack tasks into the fewest groups where each group holds <= `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and <= `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25), without splitting off a 0-test docs or rebuild tail group when the preceding group has room.
+   - Each task has 1 to `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across <= `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3), or `n/a — {reason}` for docs, config, a pure refactor, or E2E / @live only.
+   - The fields are the plan's: `CREATE` / `READ` / `UPDATE` / `DELETE` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `DEPENDS ON` (task numbers, in the same or an earlier group), `DONE WHEN`, `TEST FIRST`, and `TEST EXCEPTION` (owner only), which counts once it is committed alone in the plan.
+   - An issue's `TEST EXCEPTION` is a request. Convert copies it word for word, `bkit tests green` refuses it (`exception-refused`, or its tests stay `unproven`), and the owner confirms it at the build's Decision Pause, where Accept rewrites it with the owner's reason and date.
+   - With a plan file, the build reads both. Where the issue and the plan disagree, the newer text wins, and comments posted after the plan's last commit send the build through convert before any code.
+
+   The form `.github/ISSUE_TEMPLATE/bkit-change.yml` shows the same fields:
+
+   ```text
+   <!-- bkit:group 1 start -->
+   ### TASK GROUP 1: {title}
+   <!-- bkit:task 1 start -->
+   - [ ] **TASK 1:** {change}
+     - **UPDATE:** `{symbol}` in `{file}`: {what}
+     - **READ:** `{file}`: {what}
+     - **DONE WHEN:** {verifiable check}
+     - **TEST FIRST:**
+       - `{test file}` `{test name}` fails on {what goes wrong}
+   <!-- bkit:task 1 end -->
+   <!-- bkit:task 2 start -->
+   - [ ] **TASK 2:** {change}
+     - **CREATE:** `{new file}`: {what}
+     - **DELETE:** `{symbol}` in `{file}`: {what}
+     - **DEPENDS ON:** 1
+     - **DONE WHEN:** {verifiable check}
+     - **TEST FIRST:**
+       - `{test file}` `{test name}` fails on {what goes wrong}
+     - **TEST EXCEPTION:**
+       - `{test file}` `{test name}` — {owner's reason}
+   <!-- bkit:task 2 end -->
+   <!-- bkit:group 1 end -->
+   ```
+
+ - `/bkit-build` with no plan converts the issue into a plan first. Nothing ticks issue boxes.
+
+ **Machine-read lines** — exact syntax, anywhere in the body. Nothing else in References is fetched:
+
+ <!-- prettier-ignore -->
+ | Line | Read by | Effect |
+ | --- | --- | --- |
+ | `**Parent design:** [{FID}-design.md](https://github.com/{OWNER_REPO}/blob/dev/docs/plans/{YYYYMM}/{FID}-design.md)` | plan Step 1 | sets `PARENT_FID` → design = spec source; absent → the design made on the same issue (`bkit fids design`) |
+ | `**Workstreams:** WS-1, WS-2` | plan Step 1 (`bkit fids design`) | the `WS-N` ids the plan covers → plan-generate Context; plan scoped to those workstreams of the parent design; absent → the whole design |
+ | `**Audit reports:** docs/audits/{YYYYMM}/{slug}.md (findings {ids})` | plan Step 1 | each path → `AUDIT_PATHS`; path not a file → Failure Path |
+ | `###### bkit:blocked-by start` · `- #{N}` per line · `###### bkit:blocked-by end` | build `issue-blockers-check` (github; linear / jira → native relations) | any listed issue open → build stops |
+ | `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
+ | `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |
+
+ **References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the issue type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
+
+ **Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:
+
+ <!-- prettier-ignore -->
+ | Source | Shape | Carry |
+ | --- | --- | --- |
+ | audit run, tracker wired, no open audit parent for its template (`Parent: missing`) | audit parent (below) | template path line |
+ | audit `Suggested Issues` row | by `Next Step`: `/bkit-design` → idea; `/bkit-plan`, `/bkit-build` → change; `/bkit-debug` → bug; `manual` → plain task | `**Audit reports:**` line with row's finding IDs; sub-issue of the template's audit parent (linear → `parentId`; jira → `parent`) |
+ | design `Suggested Plans` (`P-N`; 2+ → design summary next step; 1 → planned on the design's own issue) | one issue per plan, never per workstream; title = plan name; body = its deliverable and covered workstream scopes, spec left to design; filed in `Requires` order | `**Parent design:**` line; `**Workstreams:**` line = its `Covers` ids; blocked-by block = plan issues filed for its `Requires` (linear → `blockedBy` relation; jira → `Blocks` link, `inwardIssue` = blocker) |
+ | roadmap item with no issue (ledger row, audit candidate) | by recommended command, as audit row | ledger `key` / report path in References |
+
+ **Audit parent** — one standing issue per audit template, shared by every run of that template. No audit parent is opened per run, and none spans templates.
+
+ <!-- prettier-ignore -->
+ | Field | Value |
+ | --- | --- |
+ | Title | template H1 (`Security Audit`) |
+ | Body | names `docs/templates/bkit-audit-{slug}.md` verbatim (`@bkit-audit-generate` finds the parent by this path); run line `@bkit-audit-generate docs/templates/bkit-audit-{slug}.md #{N}` (linear / jira `KEY-N`); report path `docs/audits/{YYYYMM}/{slug}.md` |
+ | Labels | project's own (e.g. `maintenance`); no workflow, `next:*` or `bkit:*` label — it runs no workflow |
+ | Milestone | project's own, the way the repo already assigns milestones; none fits → empty |
+ | State | stays open; runs NEVER close it; filed issues reference it as `#N — {title}`, NEVER `Closes #N` |
+ | Children | every issue filed from its runs' `Suggested Issues`, always (github sub-issues; linear `parentId`; jira `parent`) |
+ | Comments | one `### Audit Summary: {slug}` comment per run — posted by the run when named or found; a newly filed parent gets the run's saved `parent-comment.md` as its first comment |
+
+ ## github — Projects v2 board (optional)
+
+ `issue-update-status` reads `package.json` `bkit.tracker.github` = `{ project, progress, review }`, which is non-secret and committed, and has the same shape as `bkit.tracker.linear` / `bkit.tracker.jira`:
+
+ <!-- prettier-ignore -->
+ | Key | Value | Default |
+ | --- | --- | --- |
+ | `project` | Board URL as the browser shows it: `https://github.com/orgs/<org>/projects/<n>` or `https://github.com/users/<login>/projects/<n>`; a trailing `/views/<n>` is fine. `false` = board sync off (silences `github-project-board-sync-unconfigured`). | absent → board sync skipped |
+ | `progress` | Status option name set when a phase starts | `In progress` |
+ | `review` | Status option name set on hand-off | `In review` |
+
+ The defaults match GitHub's Kanban and Team planning board templates. A `/orgs/` URL → MCP `owner_type: "org"`, and a `/users/` URL → `"user"`.
+
+ Board sync needs the `projects` toolset in the GitHub MCP server's `X-MCP-Toolsets` header (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `~/.gemini/config/mcp_config.json` on Antigravity — see `.bkit/providers.md` § MCP config asymmetry — GitHub tracker) and a `BKIT_GH_TOKEN` that reaches the board:
+
+ - An org board needs a fine-grained PAT with org Projects R/W.
+ - A personal board, or a token spanning owners, needs a classic PAT with `project`.
+
+ `update_project_item` finds the item by `item_owner` / `item_repo` / `issue_number`, and sets Status by option name. The sync is best-effort and never gates: a failure is retried once after 5s, and then the workflow continues. `Done` is never written: the ship terminal sets `review`, and a human moves the item to Done on acceptance (§ `issue-update-merged` in `.bkit/workflows.md`).
+
+ ## linear — notes
+
+ Linear `ISSUE_ID`s carry the team prefix (e.g. `TEAM-123`), and the FID inherits it (`team-123-slug`). GitHub FIDs are numeric-only (`123-slug`). With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. Cross-provider scripts must tolerate all three shapes. `bkit repo info` prints `trackerTeam` / `trackerProject` from `package.json` `bkit.tracker.linear.team` / `bkit.tracker.linear.project`. When they are null, the related search is unscoped. Linear has no separate project board: the issue state carries the status, so `issue-update-status` is a no-op.
+
+ Linear `save_issue` is all-or-nothing: one state or label name the team lacks rejects the whole call, valid fields included, and Linear never creates the missing name. A default team has states Backlog / Todo / In Progress / Done / Canceled / Duplicate and labels Improvement / Feature / Bug. Workflows therefore write labels and state in separate calls, labels first. Each label the transition adds (`add` from `bkit issues labels` / `bkit workflows fail`) is created first with `save_issue_label({ name })`, as a workspace label. An `already exists` answer counts as done. Phase start sets state `bkit.tracker.linear.progress` (default `started`, a state type every team has). Hand-off, Failure Path and ship terminal set state `bkit.tracker.linear.review` (default `In Review`); on a team without it the state call fails alone, is logged `Unapplied`, and the issue keeps its started state while `bkit:merged` / `bkit:failed` carry the hand-off. Label names resolve case-insensitively.
+
+ ## jira — setup and notes
+
+ bkit supports Jira Cloud only. `ISSUE_ID` is the issue key (`PROJ-123`), which gives the FID `proj-123-slug`. With no issue, the FID is a lowercase slug (a minted one has no all-digit word), and the PR marker is FID-only. The MCP server `jira` is the Atlassian Rovo MCP at `https://mcp.atlassian.com/v2/mcp`, with the header `Authorization: Bearer ${BKIT_JIRA_API_KEY}`. The engine speaks to the same server over HTTP with the same key (`initialize` → `Mcp-Session-Id` → `tools/call`), through `getJiraIssue`, `executeRead`, `addOrEditJiraIssueComment`, `editJiraIssue`, `transitionJiraIssue` and `searchJiraIssuesUsingJql`. The `jira` MCP server is the fallback when a verb prints `tracker.done: false`. Workflows run locally, and no Jira-side trigger starts cloud runs.
+
+ <!-- prettier-ignore -->
+ | `package.json` `bkit.tracker.jira` key | Value |
+ | --- | --- |
+ | `site` | `https://<site>.atlassian.net` — every call's `cloudId`; bare `<site>` rejected |
+ | `project` | project key (`PROJ`); scopes related search + `bkit-utility-update-tracker`; absent → unscoped |
+ | `progress` | status phase start moves to; default `In Progress` |
+ | `review` | status hand-off, Failure Path and ship terminal move to; default `In Review` |
+
+ **Setup** (once):
+
+ 1. An org admin opens https://admin.atlassian.com → the org that owns `<site>.atlassian.net` → **Rovo** → **Rovo MCP server** (or searches the admin for `mcp`) → **Authentication**, and turns **Allow API token authentication** on. Under **Permissions**, allow **Read**, **Write** and **Search**. **Delete** and **Manage** are not needed. **Connectors** is the wrong page, and **Domains** applies to OAuth only.
+ 2. Each person opens https://id.atlassian.com/manage-profile/security/api-tokens → **Create API token with scopes** (not classic) → app **Atlassian MCP V2** (not **Jira**, not **Atlassian MCP**) → the Jira read / write / search scopes (`read:jira:agent-interface`, `write:jira:agent-interface`, `search:jira:agent-interface`). Copy the token, which is shown once, into `BKIT_JIRA_API_KEY` in `.bkit/.env`, then run `direnv allow`. The token works on MCP only, and the Jira REST API answers 401.
+ 3. Run `bkit install --tracker=jira`, then set `bkit.tracker.jira.site` and `bkit.tracker.jira.project`. In Claude, approve the project `.mcp.json` once in an interactive `claude` session. Until then, `claude mcp list` shows "Pending approval".
+
+ ### Authentication troubleshooting
+
+ The scoped **Atlassian MCP V2** token is a personal API token used as `Bearer` by bkit's Rovo transport. It needs no account email. The API-token management page alone does not identify the token's app or scopes. Jira REST guidance about `Basic` authentication with an email does not establish the authentication contract for this MCP endpoint.
+
+ For an authentication failure:
+
+ 1. Read this section and the project's active `docs/knowledge.jsonl` entries before asking for credentials. Check related tracker decisions and comments when the owner says the setup worked previously.
+ 2. Check that the running process loads `BKIT_JIRA_API_KEY` from the intended `.bkit/.env`, including in a linked worktree. After a credential update, compare the loaded and saved values without printing either value, and check for surrounding whitespace. Report presence and equality only.
+ 3. Verify the setup above: the token's app and scopes, the org's API-token permission, the `/v2/mcp` endpoint, the `Bearer` header and a non-default `User-Agent`. A scripted probe must use the engine's `initialize` handshake before tool calls.
+ 4. **If** initialization still returns HTTP 401 with `invalid_token` → record that the endpoint rejected the configured credential and which checks passed. Ask the owner to verify or replace the scoped token locally. Do not infer a missing email, switch to `Basic`, or add an email setting from this response. Tool schemas and write behaviour remain unverified until authentication succeeds.
+
+ **Behaviour workflows rely on:**
+
+ - Status changes only by transition. Workflows list the issue's transitions (`executeRead` `listJiraIssueTransitions`) and fire the one whose `to.name` = the target status. When none matches, the status change is `Unapplied`, and the labels still land. Basic team-managed boards may lack `In Review`, so set `bkit.tracker.jira.review` to a status the board has.
+ - Labels: `getJiraIssue` returns them only with `view: "evidence"` (or `"full"`). `editJiraIssue` replaces the whole set. Jira creates a label on first use. Stored labels are case-sensitive, and JQL search is not.
+ - Comments are posted as markdown, stored as Atlassian Document Format, and read back as markdown with the same meaning but not the same bytes (`-` bullets → `*`, `*em*` → `_em_`, extra blank lines; checkboxes and `> [!NOTE]` alerts come back escaped). One comment that Jira cannot express in markdown (a mention, an image, a panel) turns its whole page to HTML (`appliedContentFormat: "html"`), so reads by the engine and by the MCP fallback re-read that page one comment per call. A comment holds at most 32,767 characters, so the engine splits a longer one at line breaks into consecutive comments, each opening with `###### bkit:generated` and then `_(part i/n)_`.
+ - Blockers use the native `Blocks` link. `createJiraIssueLink` reads backwards: `inwardIssue` = the blocker, and `outwardIssue` = the blocked issue.
+ - No type labels exist: the issue type (Bug / Task / Story) carries the type.
+
+ <!-- prettier-ignore -->
+ | Symptom | Fix |
+ | --- | --- |
+ | HTTP 401 with `invalid_token` during initialization | Follow § Authentication troubleshooting; the response alone does not identify why the credential was rejected. |
+ | Only 4 tools listed (`getTeamworkGraphContext` …), no Jira tools | URL `/v2/mcp`, not `/v1/mcp` |
+ | Every call: `Cloud id: … isn't explicitly granted by the user` | Scoped **Atlassian MCP V2** token sent as `Bearer`, not classic token or `Basic` |
+ | `missing the scope claim` | Classic token → create token with scopes |
+ | `Failed to fetch cloud ID for: <site>` | `bkit.tracker.jira.site` = full `https://<site>.atlassian.net` |
+ | `Request must be an initialize request if no session ID is provided` (scripted call) | `initialize` first, then send `Mcp-Session-Id` |
+ | HTTP 403 Cloudflare 1010 (scripted call) | Send a non-default `User-Agent` |
+

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts:3341:34
    3339|       "utf-8",
    3340|     );
    3341|     expect(trackersAfterInstall).toContain("Set up the tracker");
       |                                  ^
    3342|     expect(trackersAfterInstall).toContain("How to organise work in th…
    3343|     expect(trackersAfterInstall).toContain("Before changing the tracke…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 87 passed (89)
   Start at  12:22:33
   Duration  66.18s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JJCVp5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/install/template-copies.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/template-copies.test.ts

Found 0 warnings and 0 errors.
Finished in 122ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/install/template-copies.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/template-copies.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt

 ❯ .bkit/core/engine/install/template-copies.test.ts (17 tests | 2 failed) 78ms
   ✓ getTemplatesRoot() — context resolution regression tests (6)
     ✓ returns a path containing '.bkit' and 'templates' as distinct path segments 1ms
     ✓ does NOT return a .agents/templates path 0ms
     ✓ equals getPkgRoot() joined with '.bkit' and 'templates' 0ms
     ✓ resolves to an existing directory in the test (tsx-from-source) context 0ms
     ✓ simulated dist/ arm: non-.bkit/core/engine suffix resolves one level up (same as getPkgRoot) 0ms
     ✓ simulated tsx-from-source arm: .bkit/core/engine suffix resolves three levels up 0ms
   ✓ guardCoreRoot — additional edge cases (5)
     ✓ calls process.exit(1) for an empty string path (falsy root) 1ms
     ✓ emits error message for empty string path 0ms
     ✓ includes the provided logPrefix in the error message 1ms
     ✓ does NOT exit when passed the actual templates root (which exists in test context) 0ms
     ✓ calls process.exit(1) for a path that is a file, not a directory 1ms
   ✓ remapTemplateDest (4)
     ✓ maps npm-stripped basenames to their dotted dest 0ms
     ✓ maps npm-stripped basenames in nested paths 0ms
     ✓ does NOT remap .gitattributes — npm does not strip it, so it is stored dotted 0ms
     ✓ passes through any other (already-dotted or plain) name unchanged 0ms
   ❯ formatTemplateChanges — guide and renamed issue forms (#1079) (2)
     × guide template updates name the changed embedded source 42ms
     × renamed forms report added and removed starters without applying copies 29ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/template-copies.test.ts > formatTemplateChanges — guide and renamed issue forms (#1079) > guide template updates name the changed embedded source
AssertionError: expected '' to contain 'Templates updated'

- Expected
+ Received

- Templates updated

 ❯ .bkit/core/engine/install/template-copies.test.ts:261:20
    259|     const report = formatTemplateChanges(changes, tmpDir);
    260|
    261|     expect(report).toContain("Templates updated");
       |                    ^
    262|     expect(report).toContain(".bkit/trackers.md");
    263|     expect(report).toMatch(/How to organise work in the tracker|tracke…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/install/template-copies.test.ts > formatTemplateChanges — guide and renamed issue forms (#1079) > renamed forms report added and removed starters without applying copies
AssertionError: expected [] to include '.github/ISSUE_TEMPLATE/bkit-feature.y…'
 ❯ .bkit/core/engine/install/template-copies.test.ts:292:27
    290|     const report = formatTemplateChanges(changes, tmpDir);
    291|
    292|     expect(changes.added).toContain(path.join(".github", "ISSUE_TEMPLA…
       |                           ^
    293|     expect(changes.added).toContain(path.join(".github", "ISSUE_TEMPLA…
    294|     expect(changes.removed).toContain(path.join(".github", "ISSUE_TEMP…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
   Start at  12:23:40
   Duration  220ms (tests 50%, transform 25%, import 15%, setup 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-CMjEJn/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
