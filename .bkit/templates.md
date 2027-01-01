# Templates — copy and own

<!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->

> [!CAUTION]
> **Purpose:** Every template bkit ships but never installs: what each one does, where to copy it, and how to install the tool behind it.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - `bkit install` and `bkit upgrade` never write these files and never overwrite a copy, with two exceptions, both in `docs/migrations.md`: they rewrite an adopted copy where bkit's exact shipped old text matches (the brand migrations), and they establish `docs/areas.md`, by migrating a legacy responsibility map into it or by copying `.bkit/templates/docs/areas.md` when the project has neither (§ Area map — purpose and responsibilities). They write these files in no other case.
> - Adapt the app roots, the workspace package scope and the rules JSON. The examples use `apps/web`, `apps/mobile`, `packages/api` and `@scope`.

## What each template is for

The adoption order of the tool templates is the `bkit tips` order; for the project docs it is § Project docs — adoption order. The machine lock has no tip, so adopt it when test gates or local services need to run one at a time across checkouts. The health check has no tip either: the `bkit-stub-health` advisory raises it while your CI copy keeps that stub. The sections below give each template's install steps and traps.

<!-- prettier-ignore -->
| Template | What it's for | Skip it and |
| --- | --- | --- |
| direnv | Loads `.bkit/.env` tokens whenever the project opens. | Saved tokens never load; every sign-in fails while the file looks right. |
| Serena | Agents look code up like an editor ("where is this defined, what uses it?"). Read-only. | Agents grep and read whole files: more accidental changes, more correction rounds, higher token cost. |
| CI workflow + CI scripts | Runs every check on GitHub on every change; one capstone check gates merge; `/bkit-ship` waits for it. | "Shipped" means merged, not checked. |
| Health check | After CI promotes a release, probes production's health URL. | A release that went live broken stays unnoticed until a user reports it. |
| Git hooks (Husky) | Same checks locally on commit and push, in seconds. | Failures surface minutes later in CI, after the agent moved on. |
| Prettier ignore list | One formatting baseline; stops Prettier reformatting bkit's managed files. | Reviews fill with spacing noise; every bkit upgrade shows false changes. |
| slop-scan | Flags net-new junk code AI tends to write (filler, dead code, type escapes). | Junk passes skim review and piles up. |
| Oxlint | Fails lint on a test that cannot fail: no assertion, a branch inside a test, an assertion that may never run, a malformed `expect`, an unawaited promise. JS / TS repos. | A test that asserts nothing passes; the suite stays green having proved nothing. |
| Vale | Prose lint for docs and agent instructions. | Padded, vague docs every agent re-reads on every run. |
| lint-staged | Formats only the staged files inside the commit hook. | Commit hook does nothing, or is slow enough to get skipped. |
| Cloud-agent workflow + SessionStart hook | CI result starts a cloud agent: ship on green, debug on red; hook installs the cloud toolchain. | Every next step needs a local session. |
| Context-fetch blocks | `/bkit-debug` reads real CI logs, runtime errors and web results. | Debug guesses from code; real errors stay hidden. |
| Secrets sync | One local file → every secret store; proves copies match without printing values. | Hand-copied secrets drift: "works for me, broken in production". |
| Issue forms | Three forms (Feature, Task, Bug) asking for what design, plan / build and debug read first. | Issues arrive as a title and a line; agents guess at scope, "done" and repro steps. |
| Tracker guide | The body of the `How to organise work in the tracker` issue: roles, parents, milestones, filing and closing rules for a connected tracker. | Agents file, nest and close issues each by their own habit; the board drifts. |
| graphify | Code map (`docs/capabilities.md`) agents check before building something again. | Agents rediscover structure each run; ripple effects missed. |
| Area map | Purpose-based overview of the repository's areas, responsibilities and main journeys. | Readers have to infer what the system does from implementation details. |
| Dependabot / Renovate | Small grouped update PRs; pinned Actions; security fixes skip the queue. | Updates pile into one large risky upgrade. |
| Trivy | Fails CI on a known-vulnerable package in any language, a risky container or cluster setting, or a committed secret; a daily run catches advisories with no fix yet. | A vulnerable package or leaked key merges unnoticed; an advisory with no fixed release never shows up anywhere. |
| Prettier tables | One edited cell = one changed row in the diff. | A one-word table edit diffs as the whole table. |
| tmp/ prune | Each push deletes scratch files agents left in `tmp/` untouched for a week. | `tmp/` keeps growing; old logs and scratch files are never cleared. |
| Disk prune | Your own cleanup steps (build caches, stale outbox folders, Docker, simulators) run on commit, on merge, on push, and before a worktree is made on a low disk. bkit deletes nothing itself. | Caches fill the disk until no worktree can be made; every workflow stops. |
| Machine lock | Named locks run one gate at a time across repositories; the unnamed lock protects local services every worktree shares. A second run waits and names the holder, and `run` stops a command that holds the tests lock past the hold limit. | Test gates compete for CPU, a reset stops the stack under another worktree's test run, or a hung gate holds the lock and every push waits. |
| Changed-files gate | Reference `bkit:gate:changed` script with commented patterns for usage-based test selection, runner-config widening, batched execution and scoped integration runs. | Per-group gates fall back to the full test suite or cold-start one process per file. |
| Cursor editor + cloud agent | Format-on-save, recommended extensions, Cursor cloud-agent image. | Cursor edits miss project formatting; no Cursor cloud agent. |
| Launchd GUI env | macOS apps opened from the Dock get the same tokens as the terminal. | Dock-launched editors start signed out. |

## Contract

<!-- prettier-ignore -->
| Tool | Copy from | To | Output you commit |
| --- | --- | --- | --- |
| CI workflow | `.bkit/templates/.github/workflows/bkit-ci.yml` | `.github/workflows/bkit-ci.yml` | that file |
| CI scripts | `.bkit/templates/scripts/ci/` | `scripts/ci/` | the scripts you adopt (`lanes/bkit-resolve-push-base.mjs` + `.test.mjs`, CI's push base, also run by pre-push; `bkit-check-accepted-divergences.mjs` + `bkit-accepted-divergences.json`; `bkit-check-dependency-audit.mjs` + `bkit-accepted-advisories.json`, also run by pre-push). `bkit-check-capstone.mjs` + `bkit-check-capstone.test.mjs` are required with `bkit-ci.yml`, not optional |
| Health check | `.bkit/templates/.github/workflows/bkit-health.yml` | `.github/workflows/bkit-health.yml` | that file |
| Cloud-agent workflow | `.bkit/templates/.github/workflows/bkit-cloud.yml` | `.github/workflows/bkit-cloud.yml` | that file |
| Git hooks (Husky) | `.bkit/templates/.husky/pre-commit`, `.bkit/templates/.husky/post-merge`, `.bkit/templates/.husky/pre-push` | `.husky/pre-commit`, `.husky/post-merge`, `.husky/pre-push` | all three files |
| Prettier ignore list | `.bkit/templates/prettierignore.example` | `.prettierignore` | that file |
| lint-staged | `.bkit/templates/lintstagedrc.example.json` | `.lintstagedrc.json` | that file |
| Vale | `.bkit/templates/.vale.ini`, `.bkit/templates/.vale/styles/Bkit/` | `.vale.ini`, `.vale/styles/Bkit/` | `.vale.ini` + the four Bkit styles |
| slop-scan | `.bkit/templates/slop-scan.config.json`, `.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs` | `slop-scan.config.json`, `scripts/slop/bkit-slop-type-suppression.mjs` | both files |
| Oxlint | `.bkit/templates/.oxlintrc.json` | `.oxlintrc.json` | that file |
| direnv | `.bkit/templates/.envrc` | `.envrc` | that file |
| Launchd GUI env | `.bkit/templates/scripts/launchd/` | `scripts/launchd/bkit-launchd-env.sh`, `~/Library/LaunchAgents/ai.bkit.launchd.plist`, `~/.config/bkit/launchd.env` | `scripts/launchd/bkit-launchd-env.sh` only |
| Cursor editor + cloud agent | `.bkit/templates/.cursor/settings.json`, `environment.json`, `Dockerfile` | same paths under `.cursor/` | the files you use |
| Renovate rules | `.bkit/templates/.github/renovate.json5` | `.github/renovate.json5` | that file |
| Renovate self-hosted runner | `.bkit/templates/.github/workflows/bkit-renovate.yml` | `.github/workflows/bkit-renovate.yml` | that file |
| Dependabot | `.bkit/templates/.github/dependabot.yml` | `.github/dependabot.yml` | that file |
| Trivy | `.bkit/templates/.github/workflows/bkit-trivy.yml` | `.github/workflows/bkit-trivy.yml` | that file; `.trivyignore.yaml` once you accept a finding |
| Serena | `.bkit/templates/scripts/serena/`, `.bkit/templates/.serena/project.yml`, `.bkit/templates/.agents/plugins/bkit-serena/` | `scripts/serena/`, `.serena/project.yml`; wire per host from `scripts/serena/bkit-serena.{context.yml,locked.context.yml,mcp.json,codex.toml,opencode.json,cursor.json}`; Antigravity from `.agents/plugins/bkit-serena/` (§ Serena) | `scripts/serena/`, `.serena/project.yml` and the selected host configuration |
| Issue forms | `.bkit/templates/.github/ISSUE_TEMPLATE/` | `.github/ISSUE_TEMPLATE/` | the forms you use |
| Tracker guide | `.bkit/templates/tracker/bkit-tracker-guide.md` | the body of the `How to organise work in the tracker` tracker issue (`.bkit/trackers.md` § Set up the tracker) | nothing; the guide lives in the tracker |
| graphify | `.bkit/templates/scripts/graphify/`, `.bkit/templates/.graphifyignore`, `.bkit/templates/docs/capabilities.md` | same paths at the repo root | `docs/capabilities.md` |
| Area map | `.bkit/templates/docs/areas.md` | `docs/areas.md` | the populated document |
| Secrets sync | `.bkit/templates/scripts/secrets/` | `scripts/secrets/` | both files; never `bkit-secrets-state.json` |
| Prettier tables | `.bkit/templates/scripts/prettier/bkit-insert-ignore.mjs` | `scripts/prettier/` | that file |
| tmp/ prune | `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs` | `scripts/cleanup/` | that file |
| Disk prune | `.bkit/templates/scripts/cleanup/bkit-disk-prune.mjs`, `bkit-disk-prune.machine.mjs` | `scripts/cleanup/bkit-disk-prune.mjs`, `~/.config/bkit/disk-prune.mjs` | `scripts/cleanup/bkit-disk-prune.mjs` only |
| Machine lock | `.bkit/templates/scripts/ci/bkit-machine-lock.sh`, `bkit-test-awake.mjs` | `scripts/ci/` | both files |
| Unit worker allocation | `.bkit/templates/scripts/ci/bkit-unit-budget.mjs` | `scripts/ci/` | Copy for concurrent package runners. See § Machine lock. |
| Changed-files gate | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | `scripts/ci/bkit-gate-changed.mjs` | that file, adapted to your stack |
| Local test sleep prevention | `.bkit/templates/scripts/ci/bkit-test-awake.mjs`, `bkit-test-awake.test.mjs` | `scripts/ci/` | both files |
| Context-fetch blocks | `.bkit/templates/context/bkit-<provider>.md` | below `<!-- bkit:end -->` in `.agents/context.md` | the blocks you use |
| Cloud SessionStart hook | `.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh` | `.claude/hooks/bkit-cloud-bootstrap.sh` | that file |

Placeholders: the copies keep them raw, so replace each one in your copy:

<!-- prettier-ignore -->
| Placeholder | In | Put | Typical value |
| --- | --- | --- | --- |
| `{{DEFAULT_BRANCH}}` | `bkit-ci.yml` (`on.push` / `on.pull_request` branches; stub comments), `bkit-trivy.yml` (`on.push` / `on.pull_request` branches), `bkit-health.yml` (`on.workflow_run` branches) | your production branch | `origin/HEAD` unless it is `dev`, else `main` |
| `{{PRODUCTION_URL}}` | `bkit-health.yml` (`env.PRODUCTION_URL`) | the origin production serves | `https://example.com` |
| `{{NODE_VERSION}}` | `bkit-ci.yml` (`actions/setup-node` `node-version`, both lanes), `bkit-cloud.yml` (`actions/setup-node` `node-version`, the context job's bkit install) | your Node major, or swap the line for `node-version-file: .nvmrc` | `.nvmrc`, then `engines.node`, then `22` |
| `{{CLOUD_RUNNER}}` | `bkit-cloud.yml` (`runs-on`, all three jobs) | a runner label | `ubuntu-latest` |
| `{{SCRIPT_PATH}}` | `bkit-launchd.plist` (`ProgramArguments`) | absolute path to the loader script, outside a TCC-protected folder (see § Launchd GUI environment) | `/Users/<you>/.config/bkit/bkit-launchd-env.sh` |
| `{{ENV_FILE}}` | `bkit-launchd.plist` (`ProgramArguments`, `WatchPaths`) | absolute path to your env file | `/Users/<you>/.config/bkit/launchd.env` |

- `bkit install` / `bkit upgrade` refresh `.bkit/templates/` to the package's templates, unsubstituted. `bkit check` fails on a stale copy. `bkit uninstall` removes the folder, never an adopted copy.
- **What changed on upgrade.** `bkit upgrade` lists the changed, added and removed template paths. For each one you adopted, run `diff .bkit/templates/<path> <path>`, and merge what you want. The placeholder lines differ by design. `git diff .bkit/templates` in the upgrade commit shows the package change.
- Repo gates that scan the whole repo (prettier, Vale, slop-scan, eslint, tsc) must ignore `.bkit/templates/`. The `prettierignore.example`, `.vale.ini`, `slop-scan.config.json` and `.oxlintrc.json` templates already do. Check that your adopted copy does too.
- Templates are written in Node unless the tool they wrap already needs another runtime (graphify and Serena: Python and shell launchers; git hooks: POSIX `sh`; local stack lock: bash and perl, because shell runners source it).
- `bkit.dependencies.updater` names the adopted updater (`"renovate"` / `"dependabot"`). Install fills it from the config present. `"none"` skips the install-time absence advisory. `bkit check` blocks when the setting and the configs disagree.
- No template has a manifest key. `docs/templates/bkit-audit-adoption.md` lists every template on each run, as adopted and wired, or as not adopted with the reason.

## Context-fetch blocks — `.agents/context.md`

`/bkit-debug` runs every `context-fetch` block below `<!-- bkit:end -->` in `.agents/context.md`, and cloud setup runs every `context-fetch:provision` block there. Each provider has one file, which holds:

- its fetch blocks, one per context, of which you copy one or more
- each fetch block's provision block (stack CLI only)
- the `allowed-domains` it needs beyond bkit's derived egress set
- its `mcp-servers` names

The block rules (markers, contexts, self-skip, output bounds) are in the managed block of `.agents/context.md`. Each fetch block bounds its own output at the source, with a window, a severity / level filter, a row / line cap, a page cap or a per-lane tail, because everything it prints is written into an artifact that an agent then reads. A block that bounds nothing downloads a whole-run dump, and only the post-hoc clamp catches it (`bkit check` advises, `context-fetch-unbounded`).

For selected CI, `context fetch --ci-selection-file` supplies the four `BKIT_CI_*` identity inputs listed below and validates the `bkit-ci-evidence` receipt defined in `.agents/context.md`. The receipt follows complete metadata, job and log reads; empty, partial or mismatched evidence stays unchecked. An unpinned block discovers its own source. Consumer-owned blocks remain unchanged on upgrade; Debug adapts a temporary script for the selected identity.

<!-- prettier-ignore -->
| File | Fits | `context=` | Fetches | Secret / non-secret env | Domains | CLI (provision) |
| --- | --- | --- | --- | --- | --- | --- |
| `bkit-github.md` | GitHub Actions | `ci`, `diff` | `ci`: exact selected run/attempt, complete identity receipt and bounded logs for every failed job; `diff`: selected failing commit against an ancestral same-workflow green baseline | `GH_TOKEN` / `CI_LOG_TAIL`; optional `BKIT_CI_RUN_ID`, `BKIT_CI_RUN_ATTEMPT`, `BKIT_CI_REPO`, `BKIT_CI_HEAD_SHA`; configured `bkit.testing.ciWorkflow`; `BASELINE_BRANCH`, `BASELINE_WORKFLOW`, `DIFF_STAT_N` (`diff`) | — | `gh` (base tool) |
| `bkit-playwright.md` | Playwright on GitHub Actions | `e2e` | failing run's report artifact, failing specs first; inlined files, lines and binary paths capped | `GH_TOKEN` / `E2E_ARTIFACT`, `E2E_JOB_RE`, `E2E_MAX_FILES`, `E2E_MAX_LINES`, `E2E_MAX_BIN` | — | `gh` (base tool) |
| `bkit-maestro.md` | Maestro iOS and Android lanes on GitHub Actions | `e2e` | every failed Maestro job's log, sliced to the result steps, each slice tail-bounded | `GH_TOKEN` / `MAESTRO_JOB_RE`, `MAESTRO_STEPS`, `MAESTRO_LOG_TAIL` | — | `gh` (base tool) |
| `bkit-tavily.md` | any | `web` | web search for upstream causes (untrusted output) | `BKIT_TAVILY_API_KEY` / `QUERY` | — | — |
| `bkit-sentry.md` | Sentry | `runtime` | unresolved issues seen in a window (organization issues endpoint), optional environment; trace / window recipes; detector-header strip | `SENTRY_AUTH_TOKEN` / `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_HOST`, `SENTRY_SINCE`, `SENTRY_ENV`, `SENTRY_N` | `sentry.io` | — |
| `bkit-vercel.md` | Vercel | `runtime` | error / fatal logs in a window, typed records and summary cursors; excluded intervals, failed pages and page caps reported explicitly | `VERCEL_TOKEN` / `VERCEL_SCOPE`, `VERCEL_PROJECT`, `VERCEL_ENV`, `SINCE`, `UNTIL`, `VERCEL_MAX_PAGES` | `vercel.com` | `vercel@65.0.0` (yes; installed 64.x / 65.x supported) |
| `bkit-supabase.md` | hosted Supabase | `runtime` | Postgres `ERROR` / `FATAL` / `PANIC` counts per hour, severity, SQLSTATE and role; one call per day of window | `SUPABASE_ACCESS_TOKEN` / `SUPABASE_PROJECT_ID`, `SINCE_ISO`, `UNTIL_ISO` | `supabase.com` | — |
| `bkit-stripe.md` | Stripe | `runtime` | failure / dispute / refund events, filtered by type and window at the source, paged; events whose webhook delivery failed | `STRIPE_SECRET_KEY` / `STRIPE_SINCE_S`, `STRIPE_MAX_PAGES` | `stripe.com` | — |
| `bkit-resend.md` | Resend | `runtime` | bounced / complained / failed / delayed sends, paged back to the window start | `RESEND_API_KEY` / `SINCE_ISO`, `RESEND_MAX_PAGES` | `resend.com` | — |
| `bkit-inngest.md` | Inngest Cloud | `runtime` | `inngest/function.failed` events in a window, paged; error class only, never error text | `INNGEST_SIGNING_KEY` / `INNGEST_ENV` (required with a branch key), `SINCE_ISO`, `UNTIL_ISO`, `INNGEST_N`, `INNGEST_MAX_PAGES` | `inngest.com` | — |
| `bkit-cloudrun.md` | Google Cloud Run | `runtime` | container errors + memory-limit kills; service account only when the gcloud login cannot mint a token | `GCP_CLIENT_EMAIL`, `GCP_PRIVATE_KEY` (headless) / `GCP_PROJECT_ID`, `GCP_SERVICE`, `GCP_FILTER` | `googleapis.com`, `google.com` | `gcloud` (yes) |
| `bkit-expo.md` | Expo EAS Build + EAS Workflows (Maestro) | `runtime`, `e2e` | `runtime`: newest 50 builds' status + errored-build log lines (capped per build); `e2e`: recent and FAILURE run lists, failed jobs' per-flow exceptions, JUnit (capped), screenshots, Maestro commands, hierarchy dumps, XCUITest + JS console | `EXPO_TOKEN` / `EXPO_APP_DIR`, `EAS_PLATFORM`, `EAS_PROFILE`, `EAS_N`, `EAS_LOG_N` (`runtime`); `EAS_WF_FILE`, `EAS_WF_N`, `EAS_WF_FAIL_N`, `EAS_JUNIT_N` (`e2e`) | `expo.dev`, `googleapis.com` (`runtime`), `eascdn.net` (`e2e`) | `eas` (yes) |
| `bkit-serena.md` | Serena MCP server | — | nothing: provision only, installs `serena` in cloud; requires Node and npm for TypeScript | — | — | `uv` (yes) |
| `bkit-graphify.md` | graphify capability register | — | nothing: provision only, installs the pinned `graphify` in cloud | — | — | `uv` (yes) |

The MCP names these files list are `sentry` / `Sentry`, `vercel` / `Vercel`, `supabase` / `Supabase`, `inngest` and `serena`. Every tool on a listed server runs without a prompt, writes included, on Claude, Cursor CLI and OpenCode (pair each listed server with `default_tools_approval_mode = "approve"` in `.codex/config.toml` on Codex and UI Permission Grants on Antigravity), so list only servers you trust with that.

Placeholders: each one sits on a commented assignment line or an env default in the block. Replace it in your copy:

<!-- prettier-ignore -->
| Placeholder | In | Put |
| --- | --- | --- |
| `your-team-slug` | `bkit-vercel.md` (`VERCEL_SCOPE`) | Vercel team slug |
| `your-project-ref` | `bkit-supabase.md` (`SUPABASE_PROJECT_ID`) | project ref of the environment whose logs you want |
| `your-org-slug`, `your-project-slug` | `bkit-sentry.md` (`SENTRY_ORG`, `SENTRY_PROJECT`) | Sentry slugs |
| `de.sentry.io` (commented) | `bkit-sentry.md` (`SENTRY_HOST`) | uncomment for an EU-region org; default `sentry.io` |
| `your-gcp-project-id`, `your-service-name` | `bkit-cloudrun.md` (`GCP_PROJECT_ID`, `GCP_SERVICE`) | GCP project id; optional service name |
| `^your-e2e-job-name$` | `bkit-playwright.md` (`E2E_JOB_RE`) | anchored job name of that lane only |
| `^your-maestro-e2e-job-name$`, `Your per-flow results step\|Your failure classification step` | `bkit-maestro.md` (`MAESTRO_JOB_RE`, `MAESTRO_STEPS`) | anchored regex matching the Maestro lanes' job names; `\|`-separated names of the steps that print results |
| `dev`, `bkit-ci.yml` | `bkit-github.md` `context=diff` (`BASELINE_BRANCH`, `BASELINE_WORKFLOW`) | trunk branch, CI workflow file |
| `apps/mobile` | `bkit-expo.md`, both blocks (`EXPO_APP_DIR`) | the EAS-linked app folder |
| `serena-agent==1.7.0` | `bkit-serena.md` | the Serena version you run locally |
| the `GRAPHIFY_SPEC` value | `bkit-graphify.md` | the `GRAPHIFY_SPEC` value in your `scripts/graphify/bkit-graphify.sh` |

Adopt:

1. Copy the file's blocks below `<!-- bkit:end -->` in `.agents/context.md`: each fetch block you want, its provision block, and its `allowed-domains` and `mcp-servers` blocks. Several blocks of each kind merge.
2. Replace the placeholders. Commit non-secret selectors inline so cloud agents inherit them.
3. Set the secret env vars locally (app env via `.envrc`, not `.bkit/.env`) and in each cloud dashboard (`.bkit/cloud.md`).
4. Run `bkit install`. The provision recipes reach the scripts in the Claude, Codex and Antigravity setup files, `bkit-cloud.md` (`.cursor/environment.json` `install` and the Claude session hook run them through `bkit context provision`). The domains reach the cloud allowlist and the local fetch permissions, and the MCP names reach Claude, Cursor CLI and OpenCode allow rules (and drive the `codex-mcp-approval` check on `.codex/config.toml`; Antigravity uses UI Permission Grants).

- **If** credentials are missing, or the block hits an API / auth error → it self-skips with `exit 0` and `[context-fetch:<name>] skipped — …` on stderr. `/bkit-debug` narrates that as not checked, never as clean.
- `TRUNCATED` on stdout means the page cap or a failed later page stopped the read. Raise the block's `*_MAX_PAGES` knob.
- The `# Customise:` note in the runtime and EAS blocks suggests a positive control: run the block once over a window that holds a known event. Nothing back means the reader is broken, not that the source is clean.
- `bkit check` advisories point at these files: `context-fetch-missing`, `context-fetch-context-missing`, `context-fetch-source-not-enabled`, `context-fetch-provision-missing`, `context-fetch-provision-root-only`, `context-fetch-unbounded`.
- For another backend, author a block in the same shape. The rules are in the managed block of `.agents/context.md`.

## Gate tool scripts — `package.json`

bkit seeds only the `bkit:gate:*` / `bkit:deps:*` names, and adds each one only if it is missing. The tool scripts their defaults chain are yours, and `gate-missing-called-scripts` names any that are missing.

<!-- prettier-ignore -->
| Gate (default) | Chains | Needs |
| --- | --- | --- |
| `bkit:gate:format` | `pnpm lint-staged` | lint-staged devDep + `.lintstagedrc.json` + prettier |
| `bkit:gate:min` | `format:check`, `bkit:lint:prose`, `bkit:slop:delta` | the scripts below + any test reading a min-push file |
| `bkit:gate:static` | `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` | the scripts below |
| `bkit:gate:static-unit` | `bkit:gate:static` + `test` | a `test` script |
| `bkit:gate:install-static-unit-build` | `pnpm install --frozen-lockfile` + `bkit:gate:static-unit` + `build` | a `build` script |

```json
{
  "typecheck": "tsc --noEmit",
  "lint": "oxlint -c .oxlintrc.json --type-aware --deny-warnings",
  "format:check": "prettier --check .",
  "bkit:lint:prose": "bkit ci prose",
  "lint:slop": "slop-scan scan .",
  "bkit:slop:delta": "bkit ci slop",
  "prepare": "husky"
}
```

```bash
pnpm add -D prettier@^3.5.3 slop-scan@^0.3.0 lint-staged@^17.0.0 husky@^9.1.7
```

- `lint` must exist. Without it, `pnpm lint` falls through to any `lint` binary on `PATH`, and the gate goes green through the wrong program.
- The value above runs the Oxlint test rules (§ Oxlint) and fails on any hit. It needs `oxlint` and `oxlint-tsgolint`, and fails loudly without them.
- **If** you have your own linter → chain both: `<your linter> && oxlint -c .oxlintrc.json --type-aware --deny-warnings`.
- **If** there is no `tsconfig.json` → use `"typecheck": "echo \"[bkit] typecheck: no tsconfig.json — skipping\" >&2"`.
- `bkit:slop:delta` runs `bkit ci slop` (the bkit devDep is on `PATH` through the package script). CI passes the base sha as its one bare argument.
- `bkit:lint:prose` runs `bkit ci prose`: Vale over tracked and unignored untracked Markdown in the current Git checkout, excluding nested checkouts. Outside Git, it walks Markdown files while skipping nested checkouts. Both defaults skip `node_modules/` and `.git/`; unavailable source reads fail the gate. Explicit, repeatable `--glob=<pattern>` selections (`*`, `**`, `?`, relative to the repo root) can intentionally include ignored or nested paths, for example `bkit ci prose --glob='docs/*.md' --glob='.agents/*.md'`.
- **If** the stack is not Node → point each gate at your own commands, and keep the gate names.
- `bkit:test:file` runs one test file and writes a JUnit report to `$BKIT_TEST_REPORT`. bkit appends the file's repo-relative path. `/bkit-build` reads the report for test-first. It is not seeded, and `test-file-script-missing` fires until it is declared.
  - Vitest: `"bkit:test:file": "vitest run --reporter=default --reporter=junit --outputFile.junit=\"$BKIT_TEST_REPORT\""`.
  - jest: `jest --runTestsByPath` with the `jest-junit` reporter and `JEST_JUNIT_OUTPUT_FILE="$BKIT_TEST_REPORT"`.
  - **If** jest gets the path without `--runTestsByPath` → it reads the path as a regex, so a folder such as `(tabs)` matches no file and no report is written.
  - Call the runner directly, not through a caching task runner.
- `bkit:lint:file` lints one test file with the static gate's rules, and exits 0 when clean. bkit appends the path. `bkit tests red` runs it on each planned test file before running the file, and records a `lint` gap for the file's tests while it fails. It is not seeded, and `lint-file-script-missing` fires once `bkit:test:file` is declared without it.
  - ESLint: `"bkit:lint:file": "eslint --max-warnings=0"`.
  - Ruff: `"bkit:lint:file": "ruff check"`.
- `bkit:gate:changed` checks only the files an agent step changed: the tests that import them, the tests that name their paths, and static checks on them; exit 0 when clean. `bkit tests changed` appends the repo-relative paths and never calls it with none. It is not seeded, and `gate-changed-script-missing` fires until it is declared; undeclared, the fixing helpers run the whole `bkit:gate:static-unit` instead, and no helper runs `bkit:gate:static`.
  - Copy `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` as a starting point. Its comments document five patterns for monorepos and multi-runner stacks: select by usage rather than whole packages (widen on `package.json` / `tsconfig*.json` or runner `setupFiles` / `globalTeardown` changes), classify non-package paths explicitly instead of falling back to every test, batch by runner and package with `--maxWorkers="$BKIT_TEST_WORKERS"` (sharing one runner-command builder with `bkit:test:file` and writing JUnit XML into `$BKIT_TEST_REPORT_DIR`), run every stage before failing, and scope integration / database tests to selected files.
- `bkit:test:rules` runs the quick tests that check the repo's own rules, such as a ban on a hard-coded test time limit. Chained last in `bkit:gate:static`, it fails a push in seconds instead of after the unit tier. It is optional and not seeded.
  - Add it when the unit tier takes minutes and holds such tests.
  - Name each test file. Time each one, and leave out any that takes more than a few seconds.
  - Keep the files in the unit tier too, so CI still runs them.
  - Test that each named file exists, because Vitest skips a missing file when another named file matches.
  - Vitest: `"bkit:test:rules": "vitest run tests/rules/imports.test.ts tests/rules/time-limits.test.ts"`.

## Local test sleep prevention

Copy `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and its adjacent test into `scripts/ci/`. Install its command-launching dependency with `pnpm add -D cross-spawn@7.1.2`; it handles Windows package-command shims and argument escaping, and the wrapper loads it only on Windows. Prefix each local test script, including individual-file runners, with `node scripts/ci/bkit-test-awake.mjs`. Wrap a complete command chain with `--shell` and one double-quoted command string. Leave CI calling the same scripts.

```json
{
  "bkit:test:unit": "node scripts/ci/bkit-test-awake.mjs vitest run",
  "bkit:test:file": "node scripts/ci/bkit-test-awake.mjs vitest run",
  "bkit:gate:static-unit": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm bkit:gate:static && pnpm bkit:test:unit\""
}
```

Keep each script's existing runner flags and report settings when adding the prefix. Run the wrapper's tests with `node --test scripts/ci/bkit-test-awake.test.mjs`. For a direct runner invocation, use `node scripts/ci/bkit-test-awake.mjs pnpm exec vitest run path/to/example.test.ts`.

On macOS, the wrapper holds `caffeinate -is -w` against its own process and releases it when the command exits. It forwards cancellation to the command and retains the caller's process group so external hard timeouts still reach the tests. POSIX `--shell` chains stop after cancellation and wait for descendant cleanup. Signals reach command owners first; surviving orphan roots receive cancellation after their owner exits. Live owners retain responsibility for their descendants and machine-lock lifetime. A command that starts cleanup children during cancellation must wait for them before exiting. If process inspection is unavailable, the wrapper reports that limitation and waits for foreground completion or a successful cleanup inspection. Linux and Windows do not require `caffeinate`. Test timeouts are unchanged. A Ctrl-C at the terminal already reaches the command, so the wrapper does not send INT again, but a `--shell` chain still waits for descendant cleanup. `--hold-s <N> [--grace-s <G>] [--stopped-file <P>] [--pass-fds <A,B>] --` before the command is the machine lock's hold limit (§ Machine lock): after N seconds the wrapper stops the command and every process under it and exits 124. `--stopped-file` names a file the wrapper creates as that stop starts, so a caller can tell it from the command's own 124. `--pass-fds` hands the command the listed open descriptors above 2, which it otherwise does not receive. Leave it to the lock script; a test script does not pass it. Keep the lid open; `.bkit/workflows.md` § Test and release mechanics describes the limits.

`bkit tests` already protects the commands it launches using the packaged wrapper. Adopt this template for direct scripts and hooks. Existing consumer-owned scripts are not rewritten on upgrade.

## Test output

Set `reporters: ["default"]` in every Vitest config, so each test file is listed as it finishes, in the terminal and in `tmp/pre-push.log`. With no reporters set, Vitest prints only failures when an AI agent starts the run, so a long run is silent and a hung run looks the same as a healthy one.

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    reporters: process.env.GITHUB_ACTIONS === "true" ? ["default", "github-actions"] : ["default"],
  },
});
```

- Name `github-actions` as shown, because setting `reporters` removes the failure annotations Vitest adds there by itself.
- **If** a script passes `--reporter` → also pass `--reporter=default`, because the flag replaces the config's `reporters`.

## CI workflow — `bkit-ci.yml`

The parallel lanes `bkit-tests-static` (typecheck, lint, prettier, Vale, slop, actionlint, `bkit check`, pinned checksums) and `bkit-tests-unit` are joined by the `bkit-tests-check` capstone. The file also carries the commented full CI scaffold reference for the other tiers. Reference: https://docs.github.com/en/actions.

Workflows care about it:

- `/bkit-ship` waits on its runs, and merges only when the `bkit.testing.ciCapstone` job (default `bkit-tests-check`) is present and green at the head.
- `bkit setup protect-main` makes that job the required check.
- `bkit-cloud.yml` triggers on a workflow named `bkit-ci`.
- `bkit install` reads your copy for advisories (`bkit-stub-*`, `ci-yml-missing-actionlint`, `ci-yml-capstone-contract-drift`).

Setup:

- Install: nothing beyond the gate tool scripts above, a `test` script, and `packageManager` in `package.json`. `pnpm/action-setup` reads it, so do not add `with: version:`.
- Adapt: `{{DEFAULT_BRANCH}}`, `{{NODE_VERSION}}`.
- **If** the repo is not Node → replace the Node / pnpm setup, install and check steps with your stack's.
- Capstone: `bkit-tests-check` `needs:` every lane, and runs on `!cancelled()`, never `always()`.
  - Each lane you adopt from the reference goes into its `needs:` and its assert. Otherwise that lane's failure cannot red the merge.
  - Its assert is `scripts/ci/bkit-check-capstone.mjs`. Copy it and `bkit-check-capstone.test.mjs` from `.bkit/templates/scripts/ci/` with the workflow. The script is required: when the file is missing, the step reds with a copy-the-script message, and it never skips.
  - The script reds on a lane that did not succeed, a lane that ran when the plan said skip, a lane that succeeded with 0 tests or a non-numeric count, and a plan that does not parse.
  - It reads each lane's executed-test count once the lane writes one. The `Run Unit Tests` step comment shows the vitest form. `EMPTY_COUNT: warn` makes an unreported count a warning, and a count of 0 a failure.
  - Each lane you adopt goes into `LANES` and its `<LANE>_RESULT` / `<LANE>_RAN` variables.
  - **If** you rename the job → set `bkit.testing.ciCapstone`.
- Adopt a scaffold lane only when its tier exists (`docs/testing.md`). Each `# bkit-stub:<id> —` header raises an install advisory until you enable or delete that stub.
- Keep the `name: bkit-ci` line, or rename `workflows: [bkit-ci]` in `bkit-cloud.yml` and `bkit-health.yml` and set `bkit.testing.ciWorkflow` to the new file name.
- Keep `fetch-depth: 0` on the static lane, because `bkit:slop:delta` checks the PR base out as a worktree.
- **If** CI script copies are named without the `bkit-` prefix (`check-capstone.mjs`, `accepted-advisories.json`, …) → the `bkit check` advisory `ci-scripts-old-names` lists each rename.
  - Rename a file and its paths in `.github/workflows/*.yml`, `.husky/pre-push` and `scripts/ci/` in one commit, because the `Check Dependency Audit` step is guarded by `hashFiles` and skips silently when only the file moved.

## Health check — `bkit-health.yml`

It probes production after every finished `bkit-ci` run on the default branch, green or red, because `bkit-tests-deploy` promotes before the E2E and `@live` lanes run, so a red run can still have put a release live. The `bkit-health-promoted` job asks the host which commit production serves. The `bkit-health` job probes the health URL only when that commit is the run's own, and shows as skipped otherwise. It is not a required check. It fits a deploy that `bkit-ci` promotes. When the host deploys on its own after merge, trigger on `deployment_status` instead (`docs/deployments.md` § Smoke trigger plumbing).

- Install: the secrets `VERCEL_TOKEN` and `VERCEL_TEAM_ID`, the same ones the CI scaffold's Vercel lanes read.
- **If** you use another host → replace `Did This Run Promote?` with a call to its API that prints the commit production serves.
- Adapt: `{{DEFAULT_BRANCH}}`, `{{PRODUCTION_URL}}`, and `HEALTH_PATH` (default `/api/health`).
- The promote check fails when the host's answer cannot be read, because a skipped probe would look green.
- The probe retries for up to 240 seconds, because a release the host reports as live can still be warming up.
- The probe checks only for a 200. Check the body your endpoint returns too, so an error page that answers 200 fails.
- More probes (a curl script over key routes, a small tagged browser suite) go in as further steps of the `bkit-health` job. A step that runs a repo script needs `actions/checkout` with `ref: ${{ github.event.workflow_run.head_sha }}` first.
- One health workflow per repo: keep any other post-deploy probe as a step here, not as a second workflow.

## Cloud-agent workflow — `bkit-cloud.yml`

A post-CI router that runs bkit workflows:

- CI pass on `feat/**` → `/bkit-ship`, fail → `/bkit-debug`.
- Failed `dev` CI → `/bkit-debug {FID}`.
- `workflow_dispatch` runs any phase.

A `context` job resolves the phase and argument once. Then three runner jobs follow, and only the one `bkit.cloud.agent` names starts, when its secret is set: `claude` (`claude-code-action`, https://github.com/anthropics/claude-code-action), `opencode` (`opencode run`, https://opencode.ai/docs/github/) and `codex` (`openai/codex-action`, https://github.com/openai/codex-action). `bkit install --auto=claude|opencode|codex` points at this file. The full recipe is in `.bkit/cloud.md` § Post-CI auto-routing.

- Install: `bkit install --auto=claude` (points at the `.claude/hooks/bkit-cloud-bootstrap.sh` template), `--auto=opencode` (needs `--opencode=<provider>` first) or `--auto=codex` (needs `--codex`). Each works with any wired tracker (GitHub, Linear or Jira).
- Secrets for `claude`: `BKIT_ANTHROPIC_API_KEY`, or keyless with the `ANTHROPIC_FEDERATION_RULE_ID` and `ANTHROPIC_ORGANIZATION_ID` repo variables, plus the Claude GitHub App (`/install-github-app`).
- Secrets for `opencode`: the installed provider's key (`.bkit/cloud.md` § bkit-cloud.yml — required GitHub repo credentials).
- Secrets for `codex`: `BKIT_OPENAI_API_KEY`.
- Tracker secrets: `BKIT_LINEAR_API_KEY` under Linear, `BKIT_JIRA_API_KEY` under Jira. The workflow reads them at step scope.
- Repo Actions permissions: read and write, with PR creation allowed.
- Adapt: `{{CLOUD_RUNNER}}` in all four jobs.
- The `codex` job runs `drop-sudo` on the runner (irreversible), so use an ephemeral runner.
- Traps:
  - The file runs bkit by command name, so a changed invocation reaches you only as a changed template path on `bkit upgrade`. Diff it on every upgrade.
  - The OpenCode install version is a plain argument. The `# renovate:` comment above it lets the example `renovate.json5` bump it.
  - Keep the file out of the updater's `ignorePaths` so action pins refresh.

## Git hooks — Husky

`pre-commit` runs `bkit:gate:format`. `pre-push` runs `bkit check` first, so a drifted install fails in seconds. Then it runs `bkit:gate:static-unit-integration` when package.json declares it, else `bkit:gate:static-unit` (`bkit:gate:static` on revert branches / commits; `bkit:gate:min` on a min push). It also runs the CI-suppressing-token guards, the dependency audit (§ Dependency audit) and the `tmp/` prune (§ tmp/ prune). Each hook ends by starting the disk prune (§ Disk prune).

Pre-push re-runs itself once with all its output copied to `tmp/pre-push.log`, which is rewritten on each push. It prints that path first and last, with the exit code. `--no-verify` and a checkout without husky (a linked worktree) write no log. When the repo has an `.envrc`, `direnv` is on `PATH` and `CI` is unset, the inner run goes through `direnv exec .`, so the gate loads `.envrc` itself. On every path, with or without direnv, the gate unsets the bkit tooling keys (`BKIT_GH_TOKEN`, `BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`, `BKIT_ANTHROPIC_API_KEY`, `BKIT_CURSOR_API_KEY`, `BKIT_OPENCODE_API_KEY`, `BKIT_OPENROUTER_API_KEY`, `BKIT_OLLAMA_API_KEY`, `BKIT_OPENAI_API_KEY`, `BKIT_GOOGLE_API_KEY`) however they were loaded, plus every key `.bkit/.env` names. An `.envrc` that direnv cannot load blocks in seconds, before `bkit check`, and prints direnv's own output; only when direnv reports the file untrusted does it add the `direnv allow .` fix. A repo whose hook copy lacks this gets the `pre-push-direnv` tip.

Workflows care because they commit and push without `--no-verify`, so a failing hook stops a workflow. The throwaway `.worktrees/_land-{FID}` checkout runs its selected gate explicitly before pushing, with hooks disabled (§ One landing routine in `.bkit/workflows.md`). Reference: https://typicode.github.io/husky/.

```bash
pnpm add -D husky@^9.1.7   # plus "prepare": "husky" (§ Gate tool scripts)
chmod +x .husky/pre-commit .husky/pre-push
```

- `.gitignore`: `.husky/_` (bkit's `.gitignore` block already lists it).
- Adapt: repo-only checks go below the bkit lines in each hook. What a gate runs belongs in the `bkit:gate:*` script, not the hook.
- Min push:
  - **If** every file changed since each pushed commit left `origin/dev` (else `origin/main`) is one bkit writes or one `bkit.testing.minPushPaths` adds → `bkit:gate:min` replaces the full gate, and `MIN_PUSH=1`.
  - The hook passes each remote-old and pushed-new commit as `bkit ci min-push --update=<old>:<new>`. A fast-forward bookkeeping increment also qualifies when a successful local full-gate receipt covers an ancestor of the old commit and every change since that checked commit is allowed. A new branch qualifies the same way: a receipt on an ancestor of the pushed commit, with only bookkeeping paths changed since it and no later failure, takes the minimum gate.
  - `bkit ci push-gate --gate=<script>` runs the selected consumer script. A successful deepest full push gate records its clean, unchanged commit and script definitions in the repository's Git metadata. A failed or interrupted full check prevents reuse of earlier evidence until a later full check succeeds. A check still running blocks reuse too; one whose process has exited without finishing counts as failed, and the next full check on that commit clears it. A tests-lock wait that gives up (the lock script's exit 75, with `gave-up` in its status file) is not a check, so it leaves the evidence as it was. `bkit tests run` records the same receipt when it runs the deepest full gate (build Step 12) without `--changed-since`; there, uncommitted paths inside the min-push (bookkeeping) paths do not block it, since every engine call appends to `status.jsonl`, and any uncommitted code, a lock wait (exit 81) or a lighter gate records none. Minimum and revert gates create no full-gate evidence. Receipts are local; a new clone starts without them.
  - `BKIT_PUSH_FAST=1` in front of `git push` runs that push's gate on the whole machine, ahead of every waiting test run (§ Machine lock).
  - What bkit writes = ship's `--scope=pr` allow-list (`.bkit/workflows.md` § `/bkit-ship` — 11 steps) plus `docs/plans/**` and `docs/audits/**`.
  - A change to a top-level `docs/templates/bkit-audit-*.md` also counts as written by bkit when the file's text through its single `<!-- bkit:end -->` line is the same at both ends of the range, so only the `Project Instructions` section below it changed. A new, deleted or renamed template, a second marker line, or any change at or above the marker keeps the full gate. A template with CRLF line endings never qualifies, because a marker followed by `\r` is not line-anchored. Other templates, such as `docs/templates/bkit-plan.md`, keep the full gate. "What bkit writes" in the `bkit ci min-push` summary covers the audit reports and the audit templates' project sections.
  - The setting takes `package.json` globs: `*` matches one folder and `**` any depth. The default is `[]`, which leaves what bkit writes alone, because the setting only adds to it.
  - `bkit ci min-push` decides from files, never from `[skip ci]`, because that is a typed label and GitHub reads the last commit only.
  - Empty trigger commits need checked-ancestor evidence. Missing evidence, unreadable ranges, rewritten history, or any outgoing ref carrying new code keeps the full gate. A new branch qualifies from a receipted ancestor plus bookkeeping-only commits, or from its complete bookkeeping-only branch diff; a new branch with code after the receipted ancestor keeps the full gate.
- Min-push paths: list only files that no code, build or test reads.
  - The floor already covers `docs/plans/**` and `docs/audits/**`, so the setting lists neither.
  - Never list `docs/**`, because a doc can be test input.
  - **If** a test reads a ledger → put that test into `bkit:gate:min`.
- `[skip ci]` guards:
  - On a feature branch, the push is blocked only while a PR is open, because workflows push `[skip ci]` code heads mid-run.
  - With a PR open, `bkit ci bookkeeping-push --from=<remote head>` lets the push through when every file changed since the head the remote holds is on ship's `--scope=pr` allow-list. Such a push adds nothing that CI has not tested at that head.
  - A rewritten head or a code file still blocks.
  - On `dev` / `main`, the skip-CI check uses the complete branch diff, independently of local gate receipts. Code cannot skip CI merely because its local gate passed.
  - Audit reports and audit templates' project sections may skip CI on `dev` only. For a push to `main` the hook adds `--target=main` to `bkit ci min-push`, which also diffs against `origin/main` and refuses those files with the trigger-commit fix; an unresolved `origin/main` is not proven.
- PR conflict check:
  - A fast check, run before `bkit check` and the gate. One `gh pr list --head <branch> --state open` lookup (every branch but `dev` / `main`) gives the PR number and its base; the `[skip ci]` guard reads the number from it.
  - **If** the branch has an open PR → the hook fetches the base from `origin`, then runs `git merge-tree --write-tree --name-only` on `origin/<base>` and the pushed commit. Conflicts → the push is blocked, naming the files and the fix. This holds for a min push too, because a conflicting PR never starts CI.
  - **If** `gh` is missing or fails, the clone is shallow (fix: `git fetch --unshallow`), the base fetch fails, or `git merge-tree` fails for another reason → the hook warns that the check was skipped, and the push goes on. No open PR → no fetch and no message.
  - The lookup keeps same-repo PRs plus a cross-repository PR whose head repository is the push target. A fork PR with the same head branch name that is not the push target is ignored. It asks for up to 1000 open PRs; if a full page comes back with no match, the conflict check warns and skips, and the `[skip ci]` guard blocks a `[skip ci]` head, because it cannot tell that no PR is open. The base is fetched with an explicit refspec, and the trial merge ignores the work tree's `.gitattributes`, as GitHub does, so a `merge=union` ledger conflict blocks.
  - `BKIT_PR_CONFLICT_CHECK=false` skips the whole check with one stderr line. `/bkit-ship` sets it on every push, because the conflict is what Step 4 merges away and a `dev` that moves after Step 4 is left to the Step 10 merge gate's `--fresh-base`. `/bkit-debug` sets it on its feature-branch pushes, so fix commits always reach `origin`.
  - A repo whose hook copy lacks this gets the `pre-push-pr-conflict` tip.
- Slop base:
  - **If** the push is to `dev` **and** `scripts/ci/lanes/bkit-resolve-push-base.mjs` is copied → the hook runs it with `--local --branch=dev --head=<pushed sha>`, and exports `SLOP_BASE_REF` as CI's push base. That base is the head of the last green CI push run on `dev`, else `origin/dev`. The hook prints the base and its source.
  - Pre-push and CI slop then share a base, so a finding that an earlier red push landed fails locally too.
  - **If** the run lookup fails (`gh` missing, logged out) → the hook prints a loud `WARNING`, uses the base `origin/dev`, and the push goes on.
  - **If** the branch is another branch, or there is no copy → `bkit ci slop` uses its merge-base default.
  - A repo-owned pre-push check that diffs against CI's base (migration immutability) reads `SLOP_BASE_REF` when it is set.
- **If** the repo has slow extras (Docker, database, build) → wrap them in `if [ "$MIN_PUSH" != "1" ]; then … fi`.
- Traps:
  - Hooks run on every workflow commit. Keep pre-commit to seconds, and keep pre-push to deterministic checks that reach no deployed service.
  - Integration runs at pre-push once `bkit:gate:static-unit-integration` is declared. A local database in Docker is fine. E2E and `@live` belong in CI.
- Run each check once:
  - Put nothing in `bkit:gate:format` that the push gate runs again (`gate-commit-repeats-push` advisory).
  - `pnpm test` (the unit tier) must match no `*.integration.test.*` file. A unit config with no integration exclude runs those tests in the unit gate and again in the integration gate.

## Prettier — `.prettierignore` first

```bash
pnpm add -D prettier@^3.5.3
```

1. Copy `.bkit/templates/prettierignore.example` to `.prettierignore` before the first `prettier --write`. bkit writes `.claude/`, `.codex/`, `.agents/plugins/bkit/`, `.cursor/`, `.opencode/`, `.mcp.json`, `.bkit/.env.example` and `docs/roadmap.md` in its own layout, so prettier reformatting them fights the next `bkit install` (`bkit check` drift).
2. Add `format:check` (§ Gate tool scripts). Reference: https://prettier.io/docs/install.

- Keep the `.bkit/templates/` line.
- Keep the three `docs/plans/*/logs/*/` gate-log lines: build and debug commit raw `bkit tests run` output there, and `format:check` fails on it.

## lint-staged — `.lintstagedrc.json`

Copy `.bkit/templates/lintstagedrc.example.json` to `.lintstagedrc.json`. The samples under `.bkit/templates/` carry non-dotfile names so prettier and lint-staged do not read them as live config; `bkit upgrade` removes the old dotfile-named samples (`.lintstagedrc.json`, `.prettierignore`) from `.bkit/templates/`. bkit writes no lint-staged config into your repo: when `bkit:gate:format` runs `lint-staged` without a `--config` path, lint-staged is a dependency and no config exists, install, check and upgrade print `no root lint-staged config — commits will fail. Fix: cp .bkit/templates/lintstagedrc.example.json .lintstagedrc.json` after their own log prefix (`[bkit-install]`, `[bkit-check]`, `[bkit-upgrade]`).

It runs prettier over staged files. `bkit:gate:format` (the pre-commit hook) calls it. Reference: https://github.com/lint-staged/lint-staged.

```bash
pnpm add -D lint-staged@^17.0.0 prettier@^3.5.3
```

- Staged `docs/plans/**/*.md` and `docs/audits/**/*.md` (design, plan, audit docs) run `scripts/prettier/bkit-insert-ignore.mjs` before prettier, so committed tables carry `<!-- prettier-ignore -->` and `| --- |` separators.
  - This needs § Prettier tables copied. Without it, commits that touch those files fail.
- Globs must not overlap, because lint-staged runs entries concurrently, so two entries that write one file race. The second entry negates the first.
- Adapt: add per-glob commands (eslint `--fix`, etc.), and keep them seconds-fast.

## Vale — prose lint, with Bkit styles

`bkit:lint:prose` (`bkit ci prose`, in `bkit:gate:static`) runs Vale with the `write-good` package and bkit's Bkit styles (`Filler`, `Hedging`, `LLMSlop`, `Verbose`) on `.agents/**`. Workflows reach Vale only through the gate. Reference: https://vale.sh/docs/install.

```bash
brew install vale
vale sync
```

- Copy `.vale.ini` and all four `.vale/styles/Bkit/*.yml`.
- `.gitignore`: `.vale/styles/write-good`. `vale sync` downloads it, and the Bkit styles stay tracked.
- CI: the `bkit-ci.yml` template installs a pinned Vale and runs `vale sync`.
- Cursor: the `Dockerfile` template installs it.
- Adapt: add `[glob]` scope blocks for your own docs. Turn rules off per path, not globally.
- Traps:
  - **If** Vale is not on `PATH` → `bkit:lint:prose` fails, so a push from a machine without Vale stops at pre-push. Install Vale there.
  - A missing `write-good` is copied from the main worktree, else `vale sync` runs. When both fail, `bkit:lint:prose` fails.
  - Keep the `.bkit/templates/**` block, which turns rules off for the copies.

## slop-scan — `slop-scan.config.json`

`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). `bkit tests run` and `bkit tests changed` supply the active run's start commit as `SLOP_BASE_REF` when the inherited value is unset or empty and `parentSha` is a full commit ID and an ancestor of HEAD. When that inferred base equals HEAD, uncommitted working-tree changes are still scanned. Explicit bases and clean trees keep the HEAD shortcut. Explicit and inherited overrides still win. Without that default, the scanner uses the remote merge-base, then `HEAD~1`, then HEAD. CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.

```bash
pnpm add -D slop-scan@^0.3.0
mkdir -p scripts/slop
cp .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs scripts/slop/
```

- The plugin is a template. Copy `scripts/slop/bkit-slop-type-suppression.mjs`, and point the config's `plugins` entry at it (`boundary/type-suppression`, `boundary/gate-suppression`).
- **If** you use no plugin → drop the `plugins` entry and both `boundary/*` rules.
- Adapt: add `ignores` for generated / vendored trees. Use per-file `overrides` with a reason, never a rule disabled repo-wide.
- Add `docs/plans/**/spike/**`, which the template's `ignores` holds for throwaway spike code, to your dead-code tool's ignore list too.
- Traps:
  - Keep `**/.bkit/templates/**` in `ignores`, or the copied `.mjs` / `.py` files count as net-new slop on the upgrade commit.
  - Nothing imports the copied plugin, so a reachability scanner (knip, ts-prune, vulture) reads it as dead. Register it as an entry point. Where `scripts/` is its own scanner workspace, register it there, not in the root workspace.

## Oxlint — test-file lint, `.oxlintrc.json`

It fails `lint` on a test that cannot fail. Oxlint (a fast linter) runs five rules on test files only, with all other checks off. It fits JS / TS repos with Vitest or Jest. Reference: https://oxc.rs/docs/guide/usage/linter.html.

- The `.bkit/templates/.oxlintrc.json` sample keeps its dotfile name: oxlint run from a consumer root as `oxlint -c .oxlintrc.json` reports a violating test file at the root and reports nothing for the same file under `.bkit/templates/`, so the sample does not act as live config.

```bash
pnpm add -D oxlint@^1.87.0 oxlint-tsgolint@^7.0.2004
cp .bkit/templates/.oxlintrc.json .oxlintrc.json
```

Set `lint` to the value in § Gate tool scripts.

<!-- prettier-ignore -->
| Rule | Fails on |
| --- | --- |
| `vitest/expect-expect` | A test with no assertion. |
| `vitest/no-conditional-in-test` | `if`, `?:`, `&&`, `??` or `\|\|` inside a test: the branch under test may never run. |
| `vitest/no-conditional-expect` | An `expect` inside a branch or `catch`: it may never run. |
| `vitest/valid-expect` (`maxArgs: 2`) | `expect(x)` with no matcher; more than a value and a message. |
| `typescript/no-floating-promises` | A promise nobody awaits: the test ends before its assertion runs. |

- Scope: `**/*.{test,spec}.{ts,tsx,mts,cts,js,jsx,mjs,cjs}`. Source files are not linted. The `vitest/` rules read Jest-style `describe` / `it` / `expect` too.
- `ignorePatterns` skips `.bkit/templates/` and `scripts/ci/**/*.test.mjs`, because CI script tests run on plain Node with their own `test()` helper, which the rules misread.
- Keep `--type-aware`. Without it, `typescript/no-floating-promises` never runs, and the gate stays green.
- `oxlint-tsgolint` (a peer of `oxlint`) bundles its own TypeScript engine, so there is no `typescript` dependency. The tested pair is `oxlint` 1.87.0 and `oxlint-tsgolint` 7.0.2004.
- With no path argument, it lints the working directory. Narrow it (`oxlint … src`).
- **If** tests sit outside the root `tsconfig.json` → add `--tsconfig <file>`.
- Adapt: the `files` glob, and `assertFunctionNames` on `expect-expect` (default `expect`) when your own helper asserts, for example `["expect", "expectHttpError"]`. Turn a rule off per file in `overrides`, never repo-wide.
- **If** you have an existing suite → expect many hits. Fix each one in its test:
  - one `it` per case (`it.each` for tables)
  - `await expect(…).rejects` in place of `try` / `catch`
  - `await` on every promise
  - no baseline file, no disable comment, no `.skip`
- ESLint is not used because typescript-eslint's type-aware rules need TypeScript `<6.1`.
- **If** the repo is not JS → keep its own linter and its test-lint rules (for example `flake8-pytest-style`). `lint` stays yours.
- `bkit tips` suggests it (tip `test-lint`) when `package.json` lists `vitest` or `jest` and the repo has no Oxlint config, no `oxlint` dependency and no ESLint config naming a test plugin.

## direnv — `.envrc`

It loads `.bkit/.env` on `cd`, so local sessions see `BKIT_GH_TOKEN` and the tracker keys. bkit reads your `.envrc` (its `dotenv*` and `unset` lines, never executed) to fill the keys file beside every generated `bkit-cloud.md` (`.bkit/cloud.md` § Generated setup files). Preflight's direnv advisories key on it. Reference: https://direnv.net/docs/installation.html.

```bash
brew install direnv     # then add the shell hook from the link
direnv allow
```

- Adapt: add one `dotenv_if_exists <path>` line per extra env file.
- The pre-push hook loads `.envrc` itself on push (§ Git hooks — Husky), so an agent's shell that never loaded it still pushes with it. Run `direnv allow .` once per folder, or the push blocks.
- `unset` the keys that must stay out of the shell. They are left out of the cloud keys files too.

## Launchd GUI environment — tokens for Dock-launched apps

Dock / Spotlight launches start under `launchd`, which never runs the login shell or direnv, so macOS GUI hosts (Claude desktop, Codex, Antigravity, OpenCode desktop, Cursor) start without `BKIT_*`, and provider or MCP calls fail on authentication. The template set pairs a loader script with a machine-local env file. The LaunchAgent runs the loader at login, and again on every write to that file.

<!-- prettier-ignore -->
| File | Copy from | To | Commit |
| --- | --- | --- | --- |
| Loader | `.bkit/templates/scripts/launchd/bkit-launchd-env.sh` | `scripts/launchd/bkit-launchd-env.sh` | that file |
| LaunchAgent | `.bkit/templates/scripts/launchd/bkit-launchd.plist` | `~/Library/LaunchAgents/ai.bkit.launchd.plist` | never (machine-local) |
| Tokens | `.bkit/templates/scripts/launchd/bkit-launchd.env.example` | `~/.config/bkit/launchd.env` | never (machine-local) |

```bash
cp .bkit/templates/scripts/launchd/bkit-launchd-env.sh scripts/launchd/
chmod +x scripts/launchd/bkit-launchd-env.sh
mkdir -p ~/.config/bkit
cp .bkit/templates/scripts/launchd/bkit-launchd.env.example ~/.config/bkit/launchd.env
chmod 600 ~/.config/bkit/launchd.env     # tokens stay owner-only
# fill in the tokens, then place the agent:
cp .bkit/templates/scripts/launchd/bkit-launchd.plist ~/Library/LaunchAgents/ai.bkit.launchd.plist
# replace {{SCRIPT_PATH}} and {{ENV_FILE}} with absolute paths in the copied plist
launchctl bootout gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist 2>/dev/null || true
launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist
launchctl getenv BKIT_OPENROUTER_API_KEY    # bootstrap proof
```

- `WatchPaths` re-runs the loader on every env-file write, so no re-bootstrap is needed.
  - To rotate a token, edit the value.
  - To revoke a token, delete the line or empty the value (`KEY=""`).
- The loader loads `BKIT_*` keys only, and logs the others as skipped. An empty value runs `launchctl unsetenv`.
- Loaded key names are recorded in `.launchd-loaded-keys` next to the env file (mode 600; `BKIT_LAUNCHD_STATE` overrides the path). A recorded key that is missing from the env file is unset on the next run.
- One failing key is logged and skipped. The rest still load, and the loader exits 1. A failed unset stays recorded and retries on the next run.
- The log `~/Library/Logs/bkit-launchd.log` records key names only, never values. `BKIT_LAUNCHD_LOG` and `BKIT_LAUNCHD_ENV` override the log and env-file defaults.
- The loader self-skips (a log line and `exit 0`) when the env file is absent or `launchctl` is off `PATH` (Linux CI).
- launchd cannot exec a loader under `~/Documents`, `~/Desktop` or `~/Downloads`, because macOS TCC denies it. `/tmp/bkit-launchd.log` then reads `Operation not permitted`.
  - **If** the repo sits under one of those → keep the adopted copy in git, but place the loader that launchd runs at `~/.config/bkit/bkit-launchd-env.sh` (or another unprotected path), and point `{{SCRIPT_PATH}}` there.
- Env-file rules:
  - Blank lines and `#` comments are ignored.
  - The `export ` prefix is optional.
  - A key must match `[A-Za-z0-9_]`.
  - Matching surrounding quotes are stripped from the value.
- `launchctl setenv` reaches apps launched after the load. A running app keeps its environment until relaunch, for set and unset alike.
- **Exposure:** `launchctl setenv` makes every loaded token visible to every app started in the login session, not only the app that needs it. Load only tokens you accept that for. Prefer `bkit cursor` / `bkit opencode` / `bkit antigravity` (per-process env) where possible.
- Remove: `launchctl bootout gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`.

## Cursor — `settings.json`, `environment.json`, `Dockerfile`

These are the editor defaults (`settings.json`: prettier format-on-save, extension recommendations) and the Cursor Cloud Agent image (`environment.json` → `Dockerfile` + per-Build `install`). Cloud agents run bkit workflows. `bkit install --auto=cursor` (needs `--tracker=linear`) points at the two cloud files. Reference: https://docs.grok.com/build/agents-window/cloud-agent/setup.

- `Dockerfile`: the `bkit toolchain` section installs what bkit's workflows use (git, jq, python3, pinned and sha256-checked gh and Vale, corepack-pinned pnpm). Node 24 is installed outside it from a sha256-checked nodejs.org tarball, and the final section switches to the non-root `ubuntu` user and links the pinned Node into `~/.local/bin`, ahead of Cursor's own Node. Adapt `FROM`, the Node version and any root-only repo extras above that `USER` line.
- `environment.json` `install`: writes `.bkit/.runtime-cursor`, which marks the machine as a Cursor cloud session for `bkit runtime detect`, then runs `pnpm install --frozen-lockfile`, `vale sync` when `.vale.ini` exists, and `bkit context provision`.
- Dashboard steps: `.cursor/bkit-cloud.md`. The secrets are in `.cursor/.env.bkit-cloud`.
- Traps:
  - The corepack pnpm pin must match `packageManager`.
  - Keep the `bkit toolchain` section as shipped, so the template diff on upgrade stays readable.

## Dependabot and Renovate

Each one opens dependency PRs. No bkit workflow reads either. Pick one, and copy only its files. Reference: Dependabot https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference; Renovate https://docs.renovatebot.com/, self-hosted action https://github.com/renovatebot/github-action.

Dependabot: commit `.github/dependabot.yml` on the default branch, then enable alerts and security updates:

```bash
gh api -X PUT 'repos/{owner}/{repo}/vulnerability-alerts'
gh api -X PUT 'repos/{owner}/{repo}/automated-security-fixes'
```

Renovate (Mend): commit `.github/renovate.json5` on the default branch, then install the App at https://github.com/apps/renovate in the GitHub UI. `gh` has no equivalent.

Renovate (self-hosted): also copy `bkit-renovate.yml`, then set its platform token. Use a fine-grained PAT for one owner, and a classic one across owners. The permissions are in `docs/deployments.md` § Dependency updaters.

```bash
gh secret set BKIT_GH_TOKEN
```

- The examples ignore `.bkit/templates/**`, `.agents/skills/**` and `.agents/plugins/bkit/**` (bkit rewrites them), `docs/plans/**` and the `tests` / `__fixtures__` trees. Your copied workflows (`bkit-ci.yml`, `bkit-cloud.yml`) stay in scope so their pins refresh.
- The examples extend `config:best-practices`:
  - Routine updates and `lockFileMaintenance` wait for a tick on the Dependency Dashboard (`dependencyDashboardApproval: true`), and every approved PR merges manually (`automerge: false`). Security vulnerability PRs (`osvVulnerabilityAlerts: true`) bypass dashboard approval and open immediately.
  - The Dependabot example sets `open-pull-requests-limit: 0` so routine version-update PRs stay off by default while Dependabot security updates still open PRs. Raise the limit to opt into scheduled version-update PRs.
  - Renovate never rebases an open PR by itself (`rebaseWhen: "never"`). A PR that conflicts waits until you tick its rebase checkbox.
- A `# renovate: datasource=<ds> depName=<name>` comment above a pinned CLI version (Dockerfile, `bkit-cloud.md`, workflows) lets the example `customManagers` entry bump it.
- For checksum-paired pins (Vale, gh, jq, Node, actionlint), update the sha256 by hand in the same PR. `Check Pinned Checksums` in `bkit-ci.yml` (`bkit ci pins`) fails the PR until the Dockerfile's hashes match.
- `bkit-renovate.yml` pins `renovate-version` to an exact release. The same kind of `# renovate:` comment keeps it current.
- `enabled: false` on a Renovate package rule does not stop digest pinning. Use `ignorePaths` to keep Renovate off a file.
- Land the config on the default branch before the bot runs. The examples set `baseBranchPatterns: ["dev"]`.
- The App install and the self-hosted token are in `docs/deployments.md` § Dependency updaters. CVE handling is in `docs/deployments.md` § Manual CVE handling (when an alert fires).

## Dependency audit — known-vulnerable dependencies fail the push

A library with a published security advisory can sit in the lockfile for months, because the updater only offers a fix, and nothing fails the check when one is missing. This gate stops a known high or critical advisory on the machine, at the push, before it reaches a remote run. It is optional, and the files are yours once copied. Reference: https://docs.npmjs.com/cli/v10/commands/npm-audit.

```bash
mkdir -p scripts/ci
cp .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs \
   .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs \
   .bkit/templates/scripts/ci/bkit-accepted-advisories.json scripts/ci/
```

- Wiring:
  - The `Dependency audit` block in the `.husky/pre-push` template runs it above the gates. The block is skipped while `scripts/ci/bkit-check-dependency-audit.mjs` is absent.
  - **If** your hook lacks the block → paste it above the gates.
  - The `Check Dependency Audit` step (`bkit-tests-static`) self-skips until the script is copied.
- Recommendation: adopt it, and an advisory is seen at the first push, not at the first remote run. It reads the advisory registry that the push already needs, so the network is no extra requirement.
- Acceptances:
  - A row in `scripts/ci/bkit-accepted-advisories.json` needs `advisory`, `reason` and a `YYYY-MM-DD` `expires`.
  - The expiry may not run past the severity's `blocking` days (default critical 7, high 30).
  - A row that the audit no longer reports fails.
  - Upgrade before accepting: `pnpm update -r <pkg>`.
- It fails closed: a blocking advisory, an unusable answer or an unreachable registry stops the push. It never passes on no answer.
  - `--unreachable=warn` relaxes only the unreachable case, to one warning, and the push goes on. It is for a caller that leaves the check to CI. The shipped hook and the CI step both use the default `fail`.
  - A registry that answered badly (401, 500, a missing endpoint) is a failure, not "unreachable".
- The audit runs with pnpm's fetch retries off, so a refused or unresolved registry fails in under a second instead of hanging the push. A slow, working registry is never cut off.
- Once it is adopted, the Trivy scan skips `pnpm-lock.yaml`, so accept pnpm advisories here only (§ Trivy).

## Trivy — vulnerability, config and secret scan

It fails CI on a HIGH or CRITICAL finding: a vulnerable package in any lockfile Trivy reads (npm, pnpm, yarn, pip, poetry, uv, Go, Cargo, Maven, …), a risky setting in a Dockerfile / Terraform / Kubernetes / Helm file, or a secret in a tracked file. It runs on push, on pull request and daily. Reference: https://trivy.dev/docs/latest/.

Copy `bkit-trivy.yml`, replace `{{DEFAULT_BRANCH}}`, and commit. It needs no secret, token or App. It blocks merges only once the `bkit-trivy` check is required in branch protection.

For an existing required `trivy` check, save the branch-protection and applicable ruleset settings before landing the workflow rename. Verify `bkit-trivy` on the candidate commit, then coordinate the context replacement with that landing. Preserve strict mode, `app_id` / `integration_id` bindings, bypass policies and unrelated checks. Do not disable protection to unblock the rename. Re-read the settings afterwards. Install, upgrade and doctor report stale requirements without changing remote settings; unavailable or capped reads remain explicitly unchecked.

Accept a finding in `.trivyignore.yaml` at the repo root, which is read only when present:

```yaml
vulnerabilities:
  - id: CVE-2026-12345
    statement: Why it stays.
    expired_at: 2026-11-18
misconfigurations:
  - id: DS-0002
    paths:
      - Dockerfile
    statement: Why it stays.
    expired_at: 2026-11-18
```

- Past `expired_at`, the finding fails again. Keep it within the fix-time policy (`docs/deployments.md` § Dependency updaters).
- **If** `scripts/ci/bkit-check-dependency-audit.mjs` is adopted → the scan skips `pnpm-lock.yaml`. Accept pnpm advisories in `bkit-accepted-advisories.json` only.
- Keep `--include-dev-deps`. Without it, Trivy drops npm / yarn / pnpm dev dependencies, and a dev-tooling lockfile scans zero packages and passes.
- The pin is the image tag plus its `sha256:` digest, and Renovate bumps both. Renovate looks the image up on Docker Hub (`aquasec/trivy`), because GHCR tags carry no publish date for its release-age check.
- Never use `aquasecurity/trivy-action` or `setup-trivy` by tag, because those tags are known to have pointed at a credential stealer. Never use releases 0.69.4-0.69.6.
- The `.cursor/Dockerfile` template ends with `USER ubuntu`, so it passes `DS-0002` out of the box. Keep root-only install steps above that line.
- It reads Dockerfiles, not built images.
  - **If** an image you build has OS packages → add a step after your build that runs the same pinned image with `image <your-image-ref>`.
- Results print in the job log. Security-tab upload (SARIF) is free on public repos only.

## Serena — symbol lookup

A local language server, wired as an MCP server, which agents use. It does not rewrite `CLAUDE.md` / `.claude/settings.json`. Reference: https://github.com/oraios/serena.

```bash
brew install uv
uv tool install -p 3.13 serena-agent
```

The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an unrelated package.

- Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Keep the launcher executable. Set a distinct project name and exclude generated copies from indexing.
- Install both Node and npm when `.serena/project.yml` or `.serena/project.local.yml` lists `typescript`, `typescript_vts`, `angular` or `svelte` as a language server. The launcher then exits 127 without them, and starts without them for any other language. It checks the inherited PATH, then the fnm default installation, Homebrew and `/usr/local/bin`. For other installations, expose a stable directory containing both commands to the launcher. Avoid shell-session paths.
- Leave workflow worktrees untrusted. Untrusted worktrees use bundled defaults: Serena ignores `ls_specific_settings`, including the exact `typescript_version` setting and indexing waits. Serena 1.7.0 uses bundled TypeScript 5.9.3. For a reviewed project with custom settings, match the project's compiler when it supplies `tsserver`. TypeScript 7 does not supply it. Use 5.9.3 for lookups in that case.
- Keep worktrees out of `trusted_project_path_patterns` in `~/.serena/serena_config.yml`. Remove Serena's `["**"]` upgrade default and any `/**` glob over the repo or parent folder, and list only exact checkout paths. Trust lets project settings run `activation_command` or choose an executable through `ls_path` or `ls_base_cmd`. Approving a project server in a host is separate from trusting Serena project settings.
- Merge only the Serena entry for each host. The shared launcher passes an absolute project root and a lookup context. It refuses to start if either the project file or the lookup context is missing. It also refuses when `.serena/project.yml` or `.serena/project.local.yml` sets a non-empty `fixed_tools`, `included_optional_tools` or `default_modes`, an `added_modes` entry other than `no-memories`, or `language_backend: JetBrains`.
  - Claude Code: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json`. Approve the project server when prompted.
    - Review requests for individual tools and shell commands separately from workspace trust.
  - Codex: merge `[mcp_servers.serena]` from `scripts/serena/bkit-serena.codex.toml` into `.codex/config.toml`. Codex loads project configuration only for trusted workspaces.
    - In a read-only sandbox, read search results from the terminal to avoid requesting file access.
  - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.cursor.json` into `.cursor/mcp.json`. The workspace server can start disabled without an approval prompt. In Customize → MCPs → serena, enable the workspace source and confirm it shows Connected.
  - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`. Keep custom entries after managed ones. Check the running project because a cold `mcp list` can be empty. Ancestor configuration can also load.
  - Antigravity: copy `.bkit/templates/.agents/plugins/bkit-serena/` to `.agents/plugins/bkit-serena/`. Enable the workspace plugin. An app-wide server can start in `/` without a project.
    - A user-level global `serena` registered with `--context ide` opens without a project and exposes editing tools and `get_current_config` outside GateGuard across Antigravity chats and subagents. Remove it with `agy mcp remove serena`. **If** you keep a global `serena` for non-bkit workspaces → lock that global entry to a lookup-only context and give the workspace entry in `mcp_config.json` a distinct key such as `serena_ws`. Keep names short because plugin and server prefixes count toward the 64-character tool name limit.
    - Validate with `agy plugin validate .agents/plugins/bkit-serena --strict`. Verify a known symbol with the workspace tool even if the picker shows only the global entry.
- List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
- bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
  - **If** Serena is not wired → Claude drops the entry, and the agent runs on text search.

`.gitignore`:

```
.serena/*
!.serena/project.yml
```

- Keep `read_only: true`, `added_modes: ["no-memories"]` and the full `excluded_tools` list from the example, so Serena stays lookup-only for agents.
  - The list excludes every tool that writes files / memories / project config, runs code or commands, or opens a browser.
  - Serena edits bypass the Edit / Write hooks.
  - The launcher's contexts exclude the same tools, so removing an entry here does not hand the tool to agents that use the launcher. A server started without those contexts has only this list.
- Verify the running server with `get_symbols_overview` on a relative path that contains a known exported symbol. Check the actual result after indexing. Both lookup contexts exclude edits, shell commands, memories and project listing before the project loads. The locked context also excludes switching.
- Keep shared and unverified modes on the opened checkout. For another worktree or an unavailable server, scope `rg` or `grep` to the intended absolute file path. Check a branch-only hit (exit 0) and an opposite-branch miss (exit 1). An error proves neither.
- See `.bkit/providers.md` § Serena worktree isolation for the measured desktop results and limits. A successful lookup can silently return the wrong worktree on a shared server.
- To test isolation, open one disposable folder in one window and use a restricted test context that allows project activation. Keep other chats from switching or restarting that server.
  - Use two worktrees with different symbols at the same relative path. In chat A activate A and look up the symbol. In chat B activate B and repeat. Return to A and repeat the live lookup without reactivating.
  - Check the three results against explicit file searches. Require A → B → A, distinct stable server identities and no automatic retarget, restart or reconnect. Repeat for each execution mode.
- Serena line numbers are 0-based. Add 1 before citing `file:line`.
- A small or empty answer for an exported symbol means the query did not resolve, not "nothing uses it". Corroborate it with text search.
- pnpm monorepo: cross-package references need `composite` + `references` in the TypeScript project graph before the language server follows them.

The launcher defaults to `bkit-serena.locked.context.yml`, excluding `activate_project` with `single_project: false` so `.serena/project.yml` cannot override its exclusions. Claude Code and Codex snippets pass `--verified-desktop-chat` for `bkit-serena.context.yml`, with `single_project: false`. This flag selects a context; it does not prove isolation or authorize activation. Before switching, independently establish that this is a verified isolated desktop parent chat and pass the target project guard. Shared configuration can also reach subagents, CLI and cloud; these modes, Pi and future hosts require their own isolation evidence. Otherwise keep Serena on the opened checkout and search the worktree by explicit path before a relative lookup, using `rg`, `git grep`, or host directory-scoped file search when those tools are unavailable. Both contexts exclude `get_current_config` and memory tools.

## Issue forms — `.github/ISSUE_TEMPLATE/`

Issues are the first input every workflow reads. Three shipped starters expose **Feature**, **Task** and **Bug** chooser entries with native GitHub `type` values, matching lowercase role labels (`feature`, `task`, `bug`) and an opening link placeholder for the project's local `How to organise work in the tracker` guide before the first input. The section names, syntax and machine-read lines are in `.bkit/trackers.md` § Issue shapes. Linear and Jira teams follow the same headings, evidence prompts and machine-read lines while mapping metadata to native fields (`.bkit/trackers.md` § Set up the tracker). Reference: https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms.

<!-- prettier-ignore -->
| Form | Chooser, `type` & `labels` | Use when | Next step | Asks for |
| --- | --- | --- | --- | --- |
| `bkit-feature.yml` | **Feature** · `type: Feature` · `["feature"]` | An outcome that needs more than one PR, or open-ended design before anyone can say how many (tracker guide § Choose Feature, Task or Bug); a plan-ready Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature` | `/bkit-design #N` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains; `/bkit-plan #N` when a planning trigger applies; known PRs are filed as child Tasks with `next:build`; work that fits one PR becomes a Task | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions, smallest fix, how it was found |
| `bkit-task.yml` | **Task** · `type: Task` · `["task"]` | One change that lands in one PR, and what to build and "done" are known (after settling any 1-3 bounded questions or obvious defaults upfront) | `/bkit-build #N` (default for settled single-PR work, including the `<= 10`-task tie-breaker), or `/bkit-plan #N` when reserved planning triggers apply: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks packed into the fewest groups within `bkit.workflows.plan.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3) without splitting off a 0-test docs or rebuild tail group when the preceding group has room (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope, smallest fix, how it was found |
| `bkit-bug.yml` | **Bug** · `type: Bug` · `["bug"]` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` (`[soak]` if intermittent) | failing test or CI run (`none yet` if needed), what happened, what should happen, repro steps, how often, affected area, where and when, evidence, smallest fix, how it was found |

- Every form opens with `Filing guide: [How to organise work in the tracker](<guide URL>).` before the first input. Replace `<guide URL>` (and add the issue key) once the project adopts its local tracker guide, or delete the line if the project does not adopt one.
- Every form ends with References. `bkit-task.yml` shows the lines workflows read: `**Parent design:**` and `**Audit reports:**` (plan), and the blocked-by block (build). Other references are not fetched. Write exact paths, ledger `key`s and `#N — title`.
- A change-shape issue (`bkit-task.yml`, or a settled `Feature` written with change headings) is the plan's source when no design or audit report exists. Its narrative, success criteria, edge cases, test rows and tasks carry over verbatim.
  - `/bkit-build` with no plan first writes `{FID}-plan.md` from them (`@bkit-build-plan-convert`). Then it builds the tasks, and checks that each `TEST FIRST` test failed before its code.
  - An existing `{FID}-plan.md` wins, and the issue text is not read.
  - Nothing ticks the boxes.
- Debug commits to the branch it runs on, so start it on the branch the fix lands on.
- Copy `.bkit/templates/.github/ISSUE_TEMPLATE/` to `.github/ISSUE_TEMPLATE/` and land it on the default branch, because GitHub's **Issues → New issue** chooser loads forms from the default branch only. Until the three forms reach the default branch, file a plain blank issue or API issue with the literal `###` headings and set `type` and `labels` explicitly. Blank issues stay enabled.
- Check that the `Feature`, `Task` and `Bug` issue types and `feature`, `task` and `bug` labels exist in the organisation or repository; GitHub skips a missing label instead of creating it. Never add `bkit:*` labels in a form, because workflows own them.
- **Migrating existing forms.** `bkit upgrade` refreshes `.bkit/templates/.github/ISSUE_TEMPLATE/` and reports added `bkit-feature.yml` / `bkit-task.yml` and removed `bkit-idea.yml` / `bkit-change.yml` without touching `.github/ISSUE_TEMPLATE/`. Adopt the change like any other template, and migrate every copy, unchanged copies included: carry any customised fields into `bkit-feature.yml` and `bkit-task.yml`, replace `[How to organise work in the tracker](<guide URL>)` when adopted, delete superseded `.github/ISSUE_TEMPLATE/bkit-idea.yml` and `bkit-change.yml` so duplicate chooser entries do not remain, and verify after merge to the default branch that **Issues → New issue** lists **Feature**, **Task** and **Bug** once each and saves the expected native `type` and role label.
- **If** the repo has other forms → copy only the `bkit-*` files you want. The names never collide.

## Project documents — starters and the index

Twelve project docs ship as starters in `.bkit/templates/docs/`: architecture, technology, security, data-schema, testing, deployments, observability, design, noise and setup, plus areas (§ Area map — purpose and responsibilities) and capabilities (§ graphify — map). `bkit install` and `bkit upgrade` create or migrate `docs/areas.md` and register its row in `.agents/docs.md` `## Project Documents` while preserving authored content. For the other starters, copy a starter to `docs/{topic}.md` and add a matching row to `.agents/docs.md` `## Project Documents` in the same change; install and upgrade refresh only the starter, never your copy. A doc you keep under another name takes a row whose Scope says `Equivalent to docs/{topic}.md`, and install then adds no second row. A prompt that reads one of these docs applies it only when the doc is present and warns when it is not. Fill the starters in the order of § Project docs — adoption order.

## Project docs — adoption order

Fill the project docs in waves, because each doc reads facts the earlier ones record. Each starter's **Fill these first** line lists the docs in the **Fill these first** column below.

<!-- prettier-ignore -->
| Wave | Doc | Fill these first |
| --- | --- | --- |
| 1 | `docs/idea.md` | — |
| 2 | `docs/areas.md` | `docs/idea.md` |
| 3 | `docs/technology.md` | `docs/areas.md` |
| 3 | `docs/design.md` | `docs/areas.md` |
| 4 | `docs/architecture.md` | `docs/technology.md` |
| 4 | `docs/setup.md` | `docs/technology.md` |
| 5 | `docs/security.md` | `docs/architecture.md` |
| 5 | `docs/testing.md` | `docs/architecture.md` |
| 5 | `docs/observability.md` | `docs/architecture.md` |
| 6 | `docs/data-schema.md` | `docs/security.md` |
| 6 | `docs/deployments.md` | `docs/testing.md`, `docs/observability.md` |
| 6 | `docs/noise.md` | `docs/observability.md` |
| 7 | `docs/capabilities.md` | `docs/deployments.md` |

A solid arrow means the first doc must exist before the second is started. A dotted arrow means the second doc starts without the first, but one section of it is finished or checked against the first, so come back to it once the first exists.

```mermaid
flowchart LR
    IDEA["idea.md"] --> AREAS["areas"]
    AREAS --> TECH["technology"]
    AREAS --> DES["design"]
    TECH -.-> DES
    TECH --> ARCH["architecture"]
    TECH --> SET["setup"]
    ARCH -.-> SET
    SEC -.-> SET
    ARCH --> SEC["security"]
    ARCH --> TEST["testing"]
    ARCH --> OBS["observability"]
    SEC -.-> OBS
    SEC --> DATA["data-schema"]
    DATA -.-> SEC
    TEST --> DEP["deployments"]
    OBS --> DEP
    OBS --> NOISE["noise"]
    DATA -.-> DEP
    DATA -.-> TEST
    DEP --> CAP["capabilities"]
```

The dotted arrows:

- **technology → design:** the colour and spacing variables table waits for technology to pick the styling tool. The rest of design does not.
- **architecture → setup:** the local services section (database, queues) is filled once architecture names them.
- **security → setup:** the environment variables table grows as security names secrets.
- **security → observability:** the log format section is checked against security's list of personal data, so none of it gets logged.
- **data-schema → testing:** the test data section (fixtures, seed, a fresh store per tier) is finished against the schema.
- **data-schema → deployments:** the migrations-at-deploy-time section waits for the schema.
- **data-schema → security:** the "Where stored" column of the PII table in `docs/security.md` is finished against `docs/data-schema.md`.

`docs/idea.md` is the owner's free-form notes. It has no template, is not indexed in `.agents/docs.md`, and stays after `docs/areas.md` exists. The areas starter reads these facts from it:

- Who the users are, the problem they have and the result they get.
- The platforms the app runs on.
- What the app does without a network connection.
- What must update live.
- The scale the app must handle.
- The hard external requirements, such as a law, a contract or a partner's interface.

**If** `docs/idea.md` is absent → the areas starter takes the same facts from the README, an approved specification or the owner's answers.

## Area map — purpose and responsibilities

Follow the removable population guide in `.bkit/templates/docs/areas.md` to fill in `docs/areas.md`. It covers evidence gathering for existing and planned repositories, area selection and neighbouring handoffs, optional tracker links, example rows, document registration and completion checks.

The project owns the populated document. Installation and upgrades establish `docs/areas.md` (migrating a legacy responsibility map when present or creating the starter on a fresh project) and refresh `.bkit/templates/docs/areas.md` without overwriting the adopted copy. Graphify is not required; the template's rules header defines the boundaries between the purpose-based overview and other documentation.

## graphify — map

graphify runs on demand only. It is not an installed skill or git hook. graphify ships an MCP server (`graphify-mcp`, stdio default). That server stays unwired, because its answers come from the `graph.json` snapshot, and build / debug agents invalidate the graph faster than it rebuilds. Serena, which has no index to go stale, owns the agent surface.

Two gates keep `docs/capabilities.md` current on dev: the pre-push block below, which blocks a stale push to dev or to a branch with an open PR into dev, and a self-skipping CI step on every push. Agents read `docs/capabilities.md`. Audit templates that need the graph build it via `scripts/graphify/bkit-graphify.sh`. The tracked outputs are `docs/capabilities.md` and any copies of its packages diagram (below). The Mermaid views are `docs/graphify-out/reports/graph-packages.mmd` and `graph-modules.mmd`. Reference: https://github.com/Graphify-Labs/graphify.

```bash
uv tool install "$(bash scripts/graphify/bkit-graphify.sh spec)"
```

The PyPI name is `graphifyy`, and the CLI is `graphify`. `[sql]` adds `.sql` files to the corpus. One pinned release builds and judges the register: `GRAPHIFY_SPEC` in `bkit-graphify.sh` (`spec` prints it, and CI installs it). Another release draws different edges, so `check`, `check-at`, `rollup`, `register` and `refresh` refuse it. Renovate bumps the pin (the shipped `customManagers` scans `scripts/graphify/bkit-graphify.sh`). Refresh the register in the same change.

`package.json` scripts:

```json
{
  "bkit:graph": "bash scripts/graphify/bkit-graphify.sh build",
  "bkit:graph:check": "bash scripts/graphify/bkit-graphify.sh check",
  "bkit:graph:clean": "bash scripts/graphify/bkit-graphify.sh clean",
  "bkit:graph:graphml": "bash scripts/graphify/bkit-graphify.sh graphml",
  "bkit:graph:refresh": "bash scripts/graphify/bkit-graphify.sh refresh",
  "bkit:graph:rollup": "bash scripts/graphify/bkit-graphify.sh rollup",
  "bkit:graph:scoped": "bash scripts/graphify/bkit-graphify.sh scoped",
  "bkit:graph:tree": "bash scripts/graphify/bkit-graphify.sh tree",
  "bkit:graph:update": "bash scripts/graphify/bkit-graphify.sh update"
}
```

`.envrc`:

```
export GRAPHIFY_OUT=docs/graphify-out
```

`.gitignore` (no leading slash):

```
graphify-out/
```

- For cloud sessions, copy the provision block from `.bkit/templates/context/bkit-graphify.md` into `.agents/context.md` (§ Context-fetch blocks).
  - **If** `GRAPHIFY_SPEC` in the script changes → change it in the block in the same change. Renovate bumps only the script.
- Copy `scripts/graphify/bkit-graph-pre-push.sh`. The `.husky/pre-push` template runs it above the gates, so a stale register blocks in ~30s, not after the full gate. It is skipped while the script is absent, and on a min push.
  - **If** your hook lacks the `Capability register` block → paste it from the template, above the gates.
  - It checks wherever CI's `Check Capability Register` would fail: a push to dev, and a push of a branch that has an open PR into dev (`gh pr list --head <branch> --base dev --state open`). It runs `check-at` on the pushed commit in a throwaway checkout, and blocks the push on a mismatch. Uncommitted edits, a concurrent session's included, cannot change the answer.
  - **If** graphify is not installed → it prints a loud "NOT checked" warning, and the push goes on. CI still checks.
  - **If** `gh` is not installed on a branch push, or its `pr list` call fails (offline, not signed in) → it prints the same "NOT checked" warning, because whether the branch has an open PR is unknown, and the push goes on. A lookup that cannot answer is never read as "no PR".
  - On a branch with no open PR, it prints a warn-only staleness note.
  - It reads `PUSH_DEV_SHA`, `BRANCH` and `PUSH_BRANCH_SHA` from the bkit pre-push template's stdin loop. **If** your hook copy is older → re-copy that loop and the `Capability register` call from `.bkit/templates/.husky/pre-push`. Until you do, the script checks the checked-out branch at `HEAD`.
- `.github/workflows/bkit-ci.yml` ships `Check Capability Register`. It installs the `spec` release and runs the pinned `check-at HEAD`, and a stale register fails CI. It self-skips without `scripts/graphify/bkit-graphify.sh`.
  - It runs on every push and pull request, on the checked-out commit. On a PR, that is GitHub's test merge into the base, so a branch behind its base syncs, refreshes and commits to clear a red.
- graphify's MCP server is opt-in across all five hosts (`.mcp.json`, `.codex/config.toml`, `~/.gemini/config/mcp_config.json` or `.agents/plugins/<name>/mcp_config.json`, `.cursor/mcp.json`, `.opencode/opencode.json`). Install `graphifyy[mcp]` (`mcp` + `starlette`; the HTTP transport also needs `uvicorn`), and pass the graph path explicitly, because `graphify-mcp` defaults to `graphify-out/graph.json`, not the pinned `docs/graphify-out/graph.json`. Snapshot-dated answers suit audit / orientation, never build or debug.
- `.graphifyignore` merges `.gitignore`.
- Keep `package.json` in the corpus. Excluding it drops the workspace `name` fields that graphify resolves package imports with, and the graph still looks complete.
- Keep `tsconfig.json` out, because graphify reads `paths` regardless.
- Always run `scripts/graphify/bkit-graphify.sh`, which passes `--code-only` and `--no-label` and unsets API keys. No persistent LLM-off setting exists.

<!-- prettier-ignore -->
| Command | Does |
| --- | --- |
| `pnpm bkit:graph` | Extract + cluster. Local. No API key. |
| `pnpm bkit:graph:clean` | Same, after deleting `docs/graphify-out/`. Required after any tsconfig `paths` change. `--force` does not invalidate the module-resolution cache. |
| `pnpm bkit:graph:update` | Re-extract changed files, then recluster. |
| `pnpm bkit:graph:rollup` | Package and module views, plus `docs/capabilities.md` and its diagram copies. |
| `pnpm bkit:graph:check` | Rebuild and fail if `docs/capabilities.md` is not what this tree produces, or a diagram copy differs from it. Reads uncommitted edits. Shipped as a self-skipping CI step (every push and pull request; on a PR, GitHub's test merge into the base); enabled in bkit's own CI. |
| `bash scripts/graphify/bkit-graphify.sh check-at <rev>` | `check` in a throwaway checkout of `<rev>` (default HEAD); pre-push gate runs it on the commit pushed to dev. |
| `pnpm bkit:graph:refresh` | Rebuild register in a throwaway checkout of the staged files (the index) → replace the generated region of `docs/capabilities.md` → rewrite the diagram copies → replace the saved `graph.json` and `manifest.json` that `check` starts from. Stage the change first, so a run before its commit builds the new state; `refresh --worktree` builds from the files on disk instead, with no `git add`. Fixes a red gate; commit result. |
| `pnpm bkit:graph:scoped [path]` | One subtree. Default `apps/web/src`. |
| `pnpm bkit:graph:graphml` | Opt-in GraphML for Gephi / yEd. |

- `docs/graphify-out/` holds the raw `graph.json`, and `docs/graphify-out/reports/` holds the derived views.
- Copy `.bkit/templates/docs/capabilities.md` → `docs/capabilities.md` before the first rollup.
- `rollup`, `register` and `refresh` rewrite only the generated region of `docs/capabilities.md`: the text between its `<!-- graphify:start -->` line and its `<!-- graphify:end -->` line. The rest of the file is the project's.
  - **If** the doc lacks exactly one marker pair in that order → the run stops and writes nothing.
  - **If** the doc has no marker and its rules box says the whole file is generated → the run rebuilds it from the starter and keeps its Overrides block.
- To add a capability, add a rule in `bkit-graph-drift-rules.json`: lane, owner module, one literal marker. The shipped rules JSON has one example row. Replace it.
- The marker is a literal that only the owner should contain (a host, a header, a marker string). Never use the owner's exported function name, because every legitimate caller then reads as `bypassed`.

`MMD_MIN_WEIGHT` (default 12, set in `bkit-graphify.sh`) drops light edges from the Mermaid views (`.mmd` files and the diagrams in `docs/capabilities.md`).

- **If** the repo has one module per file → edges are thinner, so lower the default in your copy.
- An env override changes `docs/capabilities.md` per shell, and fails `pnpm bkit:graph:check`.

To show the packages diagram in another doc, such as your `README.md`, copy `scripts/graphify/bkit-graph-embed.py`:

- Put one `<!-- graph:packages:start -->` and one `<!-- graph:packages:end -->` line in the doc, where the diagram goes.
- Add the doc's path to `GRAPH_EMBED_DOCS` in `bkit-graphify.sh`. Separate several paths with spaces.
- `rollup`, `register` and `refresh` rewrite the block from `docs/capabilities.md`, so commit the doc with the register.
- `check` fails when a copy differs from the register, so the pre-push block and CI gate the copies too.
- **If** a listed doc lacks exactly one marker pair → the run exits 2.

Iterate in mermaid.live, and render the internal-architecture diagram locally:

```bash
npx -y @mermaid-js/mermaid-cli -i docs/graphify-out/reports/graph-packages.mmd -o tmp/graph-packages.svg
```

- `bkit-graph-repair.py` runs between extract and cluster. It restores `.js` specifiers that point at `.tsx` files, and workspace subpaths through an `exports` map.
  - A bare `graphify update` drops that injection, and `pnpm bkit:graph:update` restores it.
  - `bkit-graph-eager.py` and `bkit-graphify-rollup.py` re-derive those imports from source, and warn with the count that graph.json lacks.
  - Two files that import each other keep one link after clustering, so that pair never reads as missing.
- `bkit-graph-surface.py` is the route layer. It assumes `apps/web` / `apps/mobile` page routes, `packages/api/src/v1.ts` and the workspace scope `@scope/services/`.
  - Replace `@scope` and the route globs, or the section stays empty.
  - Route reachability runs only when `scripts/ci/guards/assert-routes-reachable.mjs` exists. Otherwise it is skipped.
- `bkit-graph-imports.py` picks `react-native` vs `default` export conditions from the importer path (`apps/mobile` vs `apps/web`). Change the prefixes if your app roots differ.
- Source roots are hard-coded for an `apps/` + `packages/` monorepo:
  - `ROOTS` in `bkit-graph-drift.py` (the files the drift rules scan)
  - `ROOTS` in `bkit-graph-eager.py` and `DEFAULT_ROOTS` in `bkit-graph-imports.py` (the files those passes walk)
  - `by_package` / `by_module` in `bkit-graphify-rollup.py` (the diagram boxes)
- **If** the repo has another layout → adapt all five. Otherwise capabilities read `gap`, and the diagrams come out empty.
- **If** the repo has one flat source folder → `by_module` gives one node per file.
- **If** the repo is a single package → have `by_package` return its top-level source folders, so each package box is one part of the codebase.
- The packages diagram groups package boxes by their parent folder and gives each group one colour, so the keys `by_package` returns decide the groups.
- **If** there are no web routes, or no imports between top-level folders → the route and package diagrams stay empty. That is the answer, not a fault.
- The extract warning `had syntax errors and may be partially extracted` can fire on valid code. The symbols after that line are then missing from the graph, so treat that file as unmapped.

Do not run:

<!-- prettier-ignore -->
| Command | Effect |
| --- | --- |
| `graphify claude install` | Writes `CLAUDE.md` and `.claude/settings.json`. Next `bkit install` clobbers both. |
| `graphify install --project` | Writes a skill. `/bkit-ship` removes skills not named in `.agents/skills.md`. |
| `graphify hook install` | Rebuilds on every commit. bkit commits many times per workflow run. |

- A code-graph answer confirms what is present. It does not prove what is absent, and a missing edge looks like a real gap.
- Ignore rules are load-bearing. A noise-only pattern can drop edges the tool needs, and the output still looks plausible, so re-measure after changing `.graphifyignore`.

## Secrets sync — one source, every store

The local gitignored env files are the source of truth. `bkit-secrets.mjs sync` makes every store match, and `drift` proves it. It needs Node >= 20 plus the CLI of each store used (`gh`, `eas`, `gcloud`). Vercel, Supabase and Cursor go through their REST APIs.

- Copy both files. Edit `bkit-secrets.config.mjs` only. `bkit-secrets.mjs` stays byte-identical across repos.
- The config has one row per secret, naming every store that holds a copy: `DATABASE_URL: ["vercel", "gcp"]`. The options per row are:
  - `from`: the env key differs from the store name
  - `derive`: `"${APP_URL}/path"`
  - `manual`: copies no API reaches
  - `"eas:secret"`: a per-store option
- Delete unused entries under `stores`. A store that no row names is skipped.
- `.gitignore`: `scripts/secrets/bkit-secrets-state.json`.
- The `.bkit/.env` overlay holds agent / bkit tooling secrets only. App and stack credentials stay in the app env files.
- Scope is remote deployment and cloud-agent stores only: `github` Actions secrets feed the Claude, Codex and OpenCode `bkit-cloud.yml` runner jobs, `cursor` feeds Cursor Cloud Agents, and Claude on the web or Codex Cloud interactive environment secrets go in `manual` (no public write API). Local hosts read `.bkit/.env` directly via `direnv`, `bkit cursor` / `bkit opencode` / `bkit antigravity` or `launchd`, never through `bkit-secrets.mjs`.
- Cursor store:
  - The option `environment` (name) or `environmentId` picks the Cloud Agents environment (ids from `GET /v1/environments`).
  - The token is `CURSOR_API_KEY` (or `BKIT_CURSOR_API_KEY`).
  - Secrets are write-only. `NAME: "cursor:environment_variable"` writes a non-secret env var instead of a Runtime Secret.
  - `build_secret` names exist only in the dashboard. They are never written or deleted.
- Cursor rows: list only the names the cloud workflow needs.
  - The minimal set is `BKIT_GH_TOKEN`, plus `BKIT_LINEAR_API_KEY` on Linear setups. `VERCEL_TOKEN` / `SUPABASE_ACCESS_TOKEN` are optional, for when the workflow reaches those stores.
  - A first sync against a populated environment deletes every live name that is not listed, so the `--dry-run` rule below the command table applies to it too.
  - API errors surface with their code: `feature_unavailable` (the environments API is not enabled for the key), `key_not_supported` (`grok_` keys), `secret_name_ambiguous` (one name, several repo-scoped versions; pre-checked, so remove the extra versions in the dashboard).
  - Team-scope 403s (`team_admin_required`) do not apply, because the adapter uses environment scope only.
- **If** you need a custom store → no upstream change is needed: `type: "custom"` + `module` loads a repo-local adapter (see below).

<!-- prettier-ignore -->
| Command (`node scripts/secrets/bkit-secrets.mjs …`) | Does |
| --- | --- |
| `sync --dry-run` | Writes and deletes it would make; no value printed. |
| `sync` | Writes values that differ or cannot be proven equal; deletes names not listed for a store, or empty in source. |
| `drift` | Read-only. Per store and environment: `missing`, `extra`, `differs`, `not-pushed`, `changed-elsewhere`. Exit 2 on drift. |
| `check [file]` | Local only: sources, env file vs example (exit 2 on a missing required key), every copy of every secret. |
| `--store <name>` | Narrow `sync` / `drift` / `list` to one store. Every run covers both environments; no per-environment option. |

`sync` deletes every live name that is not listed for that store, so ALWAYS run `--dry-run` before every sync. When no listed key resolves to a value, the deletes for that store are skipped.

How `drift` proves a value without printing it:

<!-- prettier-ignore -->
| Store | Read back | Proof |
| --- | --- | --- |
| Vercel (encrypted / plain) | per-variable API read (the list endpoint stays encrypted) | SHA-256 of live value vs source |
| GCP Secret Manager | latest version | SHA-256 of live value vs source |
| EAS (plaintext / sensitive) | `env:list --include-sensitive` | SHA-256 of live value vs source |
| GitHub Actions, Supabase, Cursor, Vercel sensitive, EAS `secret` | write-only | state-file fingerprint vs source (`not-pushed`); store's last-updated time after recorded push (`changed-elsewhere`) |

- **If** no push is recorded → the result is `unverified`, never `ok`. The first sync records one.
- `bkit-secrets-state.json` holds fingerprints and times only, per machine.
  - **If** a push came from another machine or by hand → the result is `changed-elsewhere` until the next sync here.
- `manual` copies are listed on every `check` / `drift`. Update them by hand on rotation.
- Vercel: branch-scoped preview vars are left alone. An entry shared across environments is split before a write.

A new store type goes in as an entry in `STORES` of the template's `bkit-secrets.mjs` (`open` → `list` / `write` / `remove`; the contract is above it), never in a copy only. A repo-local store needs no upstream change: `type: "custom"` + `module: "./stores/x.mjs"` (resolved against `scripts/secrets/`) loads a module whose default export carries `label` + `open` (optional `perEnv`, `protects`, `setOptions`). The engine validates the adapter at load, and its `open()` handle at run.

## Prettier tables — keep table diffs to the changed row

Prettier aligns markdown tables with no config toggle, so one edited cell re-pads every row. `bkit-insert-ignore.mjs` puts `<!-- prettier-ignore -->` directly above each table head (no blank line between), strips cell padding, and normalises separators to `---`. It is idempotent. It needs Node >= 20 and no dependencies.

<!-- prettier-ignore -->
| Command | Does |
| --- | --- |
| `node scripts/prettier/bkit-insert-ignore.mjs` | Rewrite `.agents/`, `docs/`, `README.md` (or the paths given). |
| `node scripts/prettier/bkit-insert-ignore.mjs --check` | Write nothing; exit 1 if any file would change. Gate form. |

- Walks skip `skills/` trees (vendored), and `docs/audits/` and `docs/plans/` (records, kept as written). A file named on the command line is always processed. New and edited records get it at commit, because § lint-staged names each staged file.
- It skips tables inside ``` / ~~~ fences, tables inside multi-line `<!-- -->` comments, and tables already wrapped. A comment opens on a line starting with `<!--`, and runs to the first line holding `-->`. A one-line comment hides nothing.
- A pipe inside an inline-code span is escaped to `\|` only when that restores the separator's column count. An existing `\|` stays literal.
- It exits 1 on damage it cannot repair, with or without `--check`:
  - `truncated-row`: more cells than the separator, and GFM drops the overflow.
  - `unrendered-table`: the header count != the separator count, and GFM renders raw text.
- A bare pipe in cell prose is indistinguishable from a delimiter. Escape it as `\|` by hand.
- Under `docs/audits/` and `docs/plans/`, the same damage prints as a `WARN` and exits 0, because records hold text quoted from elsewhere (issue comments, CI logs) that nobody can fix in place.

## tmp/ prune — old scratch files

Each push deletes scratch files that agents left in `tmp/` untouched for a week, then the folders that leaves empty. It needs Node >= 20 and no dependencies.

```bash
mkdir -p scripts/cleanup
cp .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs scripts/cleanup/
```

- Wiring:
  - The `tmp/ prune` block in the `.husky/pre-push` template runs it with `--days=7`, ahead of the gates. The block is skipped while `scripts/cleanup/bkit-tmp-prune.mjs` is absent.
  - **If** your `.husky/pre-push` lacks the block → paste it above the gates.
- It is not a gate: a failed prune prints a warning, and the push goes on.
- `--days=<n>` (n >= 1, default 7).
- Exit codes: 0 means swept or no `tmp/`; 1 means an entry could not be removed (each one named on stderr); 2 means bad arguments.
- Scope: `tmp/` at the top of the checkout the cwd sits in. Each worktree prunes its own, and `tmp/` itself stays.
- Age is the file mtime.
- Symlinks are never followed. A symlinked `tmp/` is skipped. A symlink inside is removed by its own age, and its target is untouched.
- A folder goes only when it is empty **and** either the sweep emptied it or its own mtime is past the cutoff, so a folder that another process just made stays.
- Hand run: `node scripts/cleanup/bkit-tmp-prune.mjs`. Files to keep belong outside `tmp/`.

## Disk prune — cleanup steps you own

`bkit disk prune` runs only the steps you list, and bkit itself deletes nothing. With no step file, nothing runs.

```bash
mkdir -p scripts/cleanup ~/.config/bkit
cp .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs scripts/cleanup/
cp .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs ~/.config/bkit/disk-prune.mjs
```

<!-- prettier-ignore -->
| File | Steps for | Runs from | Committed |
| --- | --- | --- | --- |
| `scripts/cleanup/bkit-disk-prune.mjs` | this checkout: build caches, leftover agent worktrees, stale `.git/bkit-outbox` folders | checkout top, first | yes |
| `~/.config/bkit/disk-prune.mjs` (`$XDG_CONFIG_HOME/bkit/` when set) | shared tools: Docker, pnpm store, Xcode, Gradle, simulators | home folder | never |

- Step list, default-exported: `{ name, mode, run, skip?, paths? }`.
  - `min` steps are stale and cheap. `max` covers all that comes back by itself, plus every `min` step.
  - `run` / `skip`: a shell command or a `({ cwd, log, note })` function. When `skip` exits 0 or returns a reason, the step is skipped.
  - `paths`: what `--dry-run` sizes, which is the most the step can free.
- Notes: `note(text)` records something found and left for a person.
  - Each sweep replaces its checkout's notes.
  - `bkit tips` prints them first (from a worktree, the main checkout's too), so every workflow close surfaces them.
  - With no sweep for 7 days, they are dropped.
- The example worktree step removes a `.worktrees/*` only when nothing is lost: it is clean, and every commit is on a remote or at a merged pull request's head (`gh`; squash merges). It removes it via `bkit worktrees remove`, or plain `git worktree remove` when no workflow made it.
  - Branches stay.
  - It keeps a locked worktree, or one committed to in 2 days, and notes the rest.
- The example outbox step deletes stale `.git/bkit-outbox` run folders and `gate-evidence` captures untouched for 2 days. It keeps shared lock folders (`publication-locks`, `compat-locks`), managed run files (`manage`), active worktrees and locked workflows.
- Adapt: keep a step only when what it deletes comes back by itself. These are left out on purpose: named Docker volumes (local databases), runtimes and SDKs, and the whole pnpm store (`node_modules` hard-link into it).
- macOS clutter the steps leave out (caches, logs and temporary files outside build tools, leftovers of uninstalled apps): run Mole (`brew install mole`) by hand, `mo clean --dry-run` first, then `mo clean`.
  - Keep `mo clean` out of the step files: Mole's own whitelist, not the step, decides what it deletes, and deleted logs do not come back.
  - Keep `mo purge` out as well: it deletes build output in every project folder it scans, including checkouts in use.
- Wiring: it is the last block of each Husky template, and `bkit branches sync-dev` / `bkit branches land` / `bkit workflows close --flush` also trigger detached `--mode=min --auto` after landing to `dev`.
  - `pre-commit` → `--mode=min --auto`.
  - `post-merge` → `--mode=min --auto` (covers fast-forward local merges onto `dev`).
  - `pre-push` → `--mode=max --auto`, after every gate (workflow pushes too).
  - **If** the block is missing → paste it at the end of yours.
- `--auto`: runs detached, and always exits 0.
  - Each mode runs at most once a day: the machine file's steps once per machine, the repo file's steps once per checkout, so another repo's sweep never uses up this checkout's day.
  - `max` runs at most hourly while free disk < `bkit.workflows.worktrees.minFreeGb` (`package.json`, GB, default 20), on the same split.
  - Log: `~/.cache/bkit/disk-prune.log` (`$XDG_CACHE_HOME/bkit/` when set).
- Worktrees:
  - **If** `bkit worktrees setup` creates or resumes a worktree under `bkit.workflows.worktrees.minFreeGb` → it runs the `max` steps and waits.
  - **If** free disk is still under → it exits 12, and nothing is created. stderr lists what the `max` steps still cover.
  - With no step file, there is no check.
- One sweep runs per machine at a time (`disk-prune.lock` beside the log).
  - The sweep `--auto` starts and the worktree check wait for a running sweep to end, so their turn is never lost.
  - A hand run stops while another sweep runs, unless it passes `--wait`.
- A failed step is logged, and the next one runs.
- In CI / cloud, nothing runs.
- Hand run: `pnpm bkit disk prune --mode=max --dry-run` prints each step and its `paths` size. Without `--dry-run`, it runs now. `--scope=repo` or `--scope=machine` runs only that file's steps. Exit 1 means a step failed or a step file did not load.

## Machine lock

The machine lock queues test gates across repositories and protects shared local services across worktrees. Copy the script and wire it into the commands that need the lock. An unwired repository takes no lock. The script requires Bash 3.2+ and `/usr/bin/perl`. A `run` that takes the `tests` lock also needs `node` on `PATH` and the current `bkit-test-awake.mjs` (one that takes `--hold-s`) beside the script, because that file enforces the hold limit; without them that `run` exits 73.

```bash
mkdir -p scripts/ci
cp .bkit/templates/scripts/ci/bkit-machine-lock.sh .bkit/templates/scripts/ci/bkit-test-awake.mjs scripts/ci/
```

<!-- prettier-ignore -->
| Wire into | How | Holds the lock |
| --- | --- | --- |
| every heavy test script in the root `package.json`: each test-running `bkit:gate:*` script, and each full-suite, integration, end-to-end or live test script that a person or agent can run directly | `"bash scripts/ci/bkit-machine-lock.sh run --lock tests -- <test command>"` | for the whole command, across repositories on this machine |
| a gate that chains commands | `"bkit:gate:static-unit": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test'"` | for the complete chain |
| `package.json` scripts that start / reset / stop the stack | `"db:reset": "bash scripts/ci/bkit-machine-lock.sh run db:reset -- <reset command>"` | for the command; its exit status passes on |
| local runners that test against the stack | `. scripts/ci/bkit-machine-lock.sh`, then `take_local_stack_lock "<who>"` before the first stack command; non-zero → exit | until the runner exits or calls `release_local_stack_lock` |

- Which test scripts to wrap:
  - Leave single-file runs (`bkit:test:file`) without the lock.
  - Wrap the root script, not the per-package scripts a task runner starts. A task runner that filters environment variables hides the parent's lock, so the inner run would wait for its own parent.
  - A heavy script without the `tests` lock can still hold the stack lock, and then every locked run waits behind it.

- API (all functions are safe under `set -e`):
  - `take_local_stack_lock "<who>" [name]` waits; every refusal returns 1.
  - `try_local_stack_lock "<who>" [name]` returns 1 at once while busy.
  - `release_local_stack_lock [name]` frees the lock early.
  - `local_stack_lock_holder [name]` prints the holder, or every holder of `tests` slots.
  - `local_stack_lock_file [name]` prints the lock file path.
- `run ["<who>"] [--lock <name>] -- <command> [args…]` passes the command's exit status on. Exit 2 means usage, 73 means the lock could not be taken (including lock order), 75 means the wait gave up, and 124 means the hold limit stopped the command. Omit `<who>` to use `LOCAL_STACK_LOCK_WHO`, else `npm_lifecycle_event`, else `run`.
- Hold limit: a `run` that took the `tests` lock holds it at most `LOCAL_STACK_LOCK_HOLD_S` seconds (whole number >= 1, default 3600; any other value falls back to 3600 with one note). The limit counts every second the command runs, including time it spends waiting inside the lock.
  - At the limit, `run` sends TERM to the command and every process started under it, then KILL to those still running after `LOCAL_STACK_LOCK_HOLD_GRACE_S` seconds (whole number >= 0, default 10). It then frees the lock, prints a `[machine-lock]` line naming the holder, the limit and the time held, and exits 124. A command that ends before the stop keeps its own exit status.
  - Only `run` enforces the limit, and only the `run` that took the `tests` lock. These have no limit:
    - every other named lock and the unnamed stack lock, since a run may hold those for hours;
    - a nested `run` that reuses its live parent's lock;
    - `CI=true` / `CI=1`, which takes no lock;
    - a runner that sources the script and calls `take_local_stack_lock`.
  - The holder enforces the limit because the OS never hands the lock to a waiter while the holder is alive. A run waiting for the lock takes it within a second of the stop.
  - Under the limit, the command must be a program on `PATH`, because `run` starts it with `exec`. A shell function or builtin fails with exit 127 or 126; wrap shell code in `sh -c '…'`.
  - `run` starts the command under `node bkit-test-awake.mjs --hold-s <limit> --grace-s <grace> --stopped-file <file>` from the script's folder, and that supervisor does the stop, creates the file and exits 124. `run` reads exit 124 as a hold-limit stop only when that file exists; otherwise 124 is the command's own. A supervisor that cannot create the file still stops the command, and `run` reports that 124 as the command's own. Without `node` on `PATH`, or with that file missing or without `--hold-s`, `run` frees the lock, names the file, writes `outcome=refused` and exits 73.
  - If the supervisor itself is killed, `run` frees the lock and exits with its status while the command may still be running.
  - The supervisor lists the processes under the command once a second with the first `ps` on `PATH` and its `lstart` column (procps on Linux), so it also stops a process whose parent has exited. Without a `ps` that prints `lstart`, such as a slim image with no procps or a BusyBox `ps`, it prints one note and the limit stops only the command itself, not the processes under it.
  - A process whose parent exits within a second of starting it may survive the stop. It does not hold the lock, so the lock is still freed, but it may keep the caller's output pipe open, and a caller that reads that pipe to its end then waits for that process.
  - The command keeps the caller's process group and stdin, so it still reads the terminal and gets Ctrl-C. TERM, INT and HUP sent to `run` are passed on to the command (INT only when `run` does not have the terminal, since Ctrl-C reaches the command directly); `run` keeps the lock until the command ends, then exits with the signal's status. A signal that arrives once the hold-limit stop has started is not passed on, and the exit stays 124.
  - Give one long gate a longer limit by prefixing that gate's `package.json` script, for example `"bkit:gate:e2e": "LOCAL_STACK_LOCK_HOLD_S=10800 bash scripts/ci/bkit-machine-lock.sh run --lock tests -- <gate command>"`. Every other gate keeps the 3600-second default.
- Status file: when `LOCAL_STACK_LOCK_STATUS_FILE` names a path and `run` releases a lock it acquired or exits 75, 73 or 124, `run` writes that file (a temp file beside it, then a rename) as six LF-ended lines: `lock=<name>`, `outcome=acquired`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, `holder=<each holder's note, joined by "; ">` (empty `holder=` on `acquired`; for `held-too-long`, the stopped run's own note), `wait_ms=<ms>`, `held_ms=<ms>` (`0` on `gave-up` / `refused`), and `slots=<N>`. CI bypass (`CI=true` / `CI=1`) and runs reusing a live parent's lock emit no `acquired` record. The caller reads the outcome and timings from the exit code and this file, never from the printed lines. `run` unsets the variable for its command, so a nested wrapper never writes the caller's file. `bkit tests run`, `bkit tests changed` and `bkit branches push` create the file and read it.
- `slots` prints `slots=N workers=N` for the current environment and exits 0; it is the one place the slot rule lives. `queue [--lock <name>]` prints one `<who> — <checkout>` line per waiting run and held place, in queue order, and exits 0 with no output when nobody waits. `jump [--lock <name>] <who> [<checkout>]` moves that run to the front: exit 0 printing its line, 1 when none matches, 3 when several match (printing them), 73 when the marker cannot be written. `queue` and `jump` default to the `tests` lock.
- Named locks use `~/.cache/bkit/machine-lock/<name>.lock`, with no repository prefix. The holder line identifies the caller's checkout. A child inherits `LOCAL_STACK_LOCK_OWNER_<key>` and reuses only that named lock while its owner is alive.
- The `tests` lock has `BKIT_TEST_SLOTS` slots (whole number >= 1). The default is 2 slots on a machine with 8 or more cores when the run is local, else 1; every other runtime defaults to 1 slot. A run is not local when `BKIT_RUNTIME` is set to anything but `LOCAL`; with `BKIT_RUNTIME` unset, it is not local when `.bkit/.runtime-cursor` exists in the main checkout or `CLAUDE_CODE_REMOTE` is set to anything but empty, `false`, `0` or `no` in any case. An invalid value falls back to that default with one note. Set `BKIT_TEST_SLOTS` per machine, never per repo. The value is per process: set it in every place runs start from (the shell profile and each host's user-level settings) or nowhere, because runs that read different values can hold `tests` slots at once. Slot 1 uses `tests.lock`; later slots use `tests.<k>.lock`. The waiting note names every holder.
- Taking `tests` exports `BKIT_TEST_WORKERS` = max(1, floor(cores / slots) - 1), and `slots` prints the same number before any lock is taken. Pass it to your runner, for example `vitest run --maxWorkers="$BKIT_TEST_WORKERS"` inside the wrapped command. Cores come from `getconf _NPROCESSORS_ONLN`, else `nproc`, else `sysctl -n hw.ncpu`, else 1.
- For concurrent packages, run `node scripts/ci/bkit-unit-budget.mjs --packages=2` before starting Turbo. Supply the number of packages that can run at once. Use one for a single package. The helper takes the smaller of that count and the worker budget, then divides the budget by that number and rounds down. A budget of eight across two packages gives `concurrency=2` and `workers=4`.
- Pass `--concurrency` to Turbo and `--maxWorkers` to the test runner after `--`. Turbo's strict environment mode filters `BKIT_TEST_WORKERS` unless the project passes it through. See the commented unit job example in `bkit-ci.yml`.
- Leave `BKIT_TEST_WORKERS` unset or empty to keep the runner defaults. CI can supply an explicit positive integer. Stop before launching tests if the helper rejects an invalid value.
- Take locks in this order: `tests`, other named locks, then the unnamed stack lock. A request for `tests` while this shell or a live parent holds another lock is refused. A request for a named lock while holding the stack lock is also refused.
- The unnamed stack lock keeps `~/.cache/bkit/local-stack-lock/<stack>.lock` and `LOCAL_STACK_LOCK_OWNER` / `LOCAL_STACK_LOCK_PID`. A consumer's adopted copy keeps working and excludes this copy on the same stack.
  - `<stack>` is `BKIT_LOCAL_STACK`, else the main checkout's folder name, so every worktree finds the same lock.
  - A throwaway stack with its own names and ports sets its own `BKIT_LOCAL_STACK`.
  - Outside a git checkout with no `BKIT_LOCAL_STACK`, the functions refuse with exit 1; `run` exits 73.
- Lock paths use `$XDG_CACHE_HOME/bkit/` when set. A small Perl process holds the file lock and exits within a second of its caller, however the caller ends.
- Wait: `LOCAL_STACK_LOCK_WAIT_S` when set, else 60 seconds without a TTY, else 3600 seconds (a fast push always gets 3600). Waiting notes name the budget and holders once a minute; the give-up line names the holder again.
- A named release records held seconds by checkout in `<name>.last`, with one tab-separated line per checkout. A waiting note and give-up line name the current holder's `last run took <N>m<N>s`, or `no earlier run`.
- Waiters are served in the order they started waiting. Each wait-mode take keeps a flock-held ticket in `<name>.queue/` beside its lock file (the unnamed stack lock uses `<stack>.queue/`), named `<monotonic seconds>-<pid>`, and a waiter tries the lock only when no earlier live ticket blocks it. Every lock shares this queue, including each `tests` slot.
  - A ticket holds the waiter's line on its first line and `slots=N`, the slots it asks for, on its second. A waiter may take slot `k` only while no live ticket ahead of it asks for `k` or more slots, so waiters asking for the same count keep arrival order, a 1-slot waiter ahead never blocks slot 2, and a ticket with no `slots=` line asks for every slot.
  - A ticket whose waiter died, or whose helper was killed, is skipped and removed; a waiter that gives up or is signalled drops its ticket.
  - A waiter that gives up leaves its ticket as `<ticket>.held` for 120 seconds; the same run (same name and checkout) asking again within that time takes its place back. Older held places are deleted. Names that are neither tickets nor held places are left alone.
  - The waiting note names the place in line (`2nd in line`). `try_local_stack_lock` never joins the line and reports busy (`N waiting in line`) while any live ticket exists, even when the lock is free.
  - A waiter stopped (for example with `SIGSTOP`) while first in line holds the line: `ls` the queue folder to see who is first.
  - A queue folder that cannot be created, or a ticket that cannot be written, refuses the take with the queue path (`run` exits 73).
  - `bkit tests jump <run>` asks the template's copy of the script (`jump --lock tests`) to move one waiting run to the front of the `tests` line by writing a `<ms>.jump` marker in `tests.queue/`; it exits 3 when the script cannot read the queue or write the marker. The holder keeps the lock, the newest jump goes first, and the marker goes when that run takes the lock or no waiting run matches it. `--checkout <path>` picks one when several runs share the name. The guard refuses the first call on every host, and the identical retry by the same agent runs and is logged (`.bkit/providers.md` § Guardrails).
  - `bkit upgrade` replaces an unedited copy of `scripts/ci/bkit-machine-lock.sh` from a shipped release with the current template. It leaves an edited copy alone and warns to merge the template by hand when the copy has no queue, never names `LOCAL_STACK_LOCK_STATUS_FILE`, has no `LOCAL_STACK_LOCK_HOLD_S` hold limit, omits `wait_ms=` timings or has no `LOCAL_STACK_LOCK_WHOLE` mode; until merged, a wait that gives up reads as a gate failure (exit 1) instead of exit 81, a hung run holds the lock until someone stops it, lock-wait and held-time durations stay 0, and a fast push runs at normal speed. Beside such a lock copy it writes a missing `scripts/ci/bkit-test-awake.mjs` from the template and replaces an unedited shipped copy; it leaves an edited copy without `--hold-s` alone and warns to merge the template by hand, and until then every `run` that holds the tests lock is refused with exit 73.
- Fast push: `BKIT_PUSH_FAST=1 git push origin <branch>` makes one push finish as soon as possible. Every check still runs.
  - `bkit ci push-gate` reads the variable, so the pre-push hook needs no change. It skips the machine-load wait and sets `LOCAL_STACK_LOCK_WHOLE=1` for the gate.
  - With `LOCAL_STACK_LOCK_WHOLE=1`, `run` and `take_local_stack_lock` take the `tests` lock whole. The run writes its own jump marker when it joins the line, lets the current holders finish, takes every slot at once and exports `BKIT_TEST_WORKERS` = cores - 1. No later run starts until it ends. It changes no other lock, and `run` unsets it for its command.
  - `bkit tests jump` still works while a fast push waits: the newest request goes first. A jump moves a waiting push but does not widen it, so a push that already waits must be stopped and started again with the variable.
  - Its default wait is 3600 seconds with or without a TTY.
  - When the repo's lock script is missing or has no `LOCAL_STACK_LOCK_WHOLE`, the push says so and runs at normal speed.
  - An agent uses it only when the human asked for it: the guard refuses the command once.
- `CI=true` / `CI=1` makes every lock a no-op.
- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s`, their run name and a fresh `LOCAL_STACK_LOCK_STATUS_FILE` to a wrapped gate; exit 75 with `lock=tests` and `outcome=gave-up` or the engine's `outcome=load-high` in that file maps to 81 with `lockHolder` from `holder=`, and exit 73 with `outcome=refused` or exit 124 with `outcome=held-too-long` maps to 4 (could not run: a `test-run` row with a null verdict, never `FAIL`). Without that file, a 75, 73 or 124 is a gate failure (exit 1). A lock or load wait writes no `test-run` status row. Light runs (`red`, `green`, `bkit:test:file`) take no tests lock, but wait for the machine's 1-minute load to fall below its limit. Nested wraps reuse their live parent's tests lock. See `.bkit/workflows.md` § Test and release mechanics for host wait budgets.
- Fix hints and docs name the locked scripts, never the raw command (`supabase db reset`, `docker compose down`), because the raw command skips the lock. See `.agents/rules.md` § Shared local stack.
