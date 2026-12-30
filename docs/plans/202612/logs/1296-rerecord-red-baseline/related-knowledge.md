ledger: knowledge
file: docs/knowledge.jsonl
rows:
  -
    schema: 2
    ts: 1783235804560
    firstTs: 1783235804560
    updates: 1
    kind: knowledge
    key: kn-core-9-agent-shell-misses-direnv-repo-env-vars-appear-unset
    repo: cbartens/bkit
    bkit:
      version: 4.2.2
    by:
      workflow: migrate
      step: bkit-telemetry-migrate
    references:
      - KN-CORE-9
    summary: Agent shell misses direnv — repo env vars appear unset
    description: - **Category:** agentic\n- **Symptom:** `SENTRY_AUTH_TOKEN`, `GH_TOKEN`, `VERCEL_TOKEN`, `OPENROUTER_API_KEY`, etc. empty in Cursor agent Shell; Sentry `curl` 401; `gh` 401; `/bkit-debug` blocks print `[debug-fetch:*] skipped — … unset` despite values present under `.bkit/.env` or `apps/web/.env.local`.\n- **Root cause:** `.envrc` loads repo env via direnv: `dotenv_if_exists .bkit/.env`, `apps/web/.env.local`, `apps/web/.env.preview`. Interactive terminals re-source on `cd`; Cursor agent Shell and other non-interactive bash do not auto-run direnv — so **none** of those exports reach the agent. macOS GUI apps launched from Dock also miss direnv (see `.bkit/providers.md` — `bkit cursor`). **Exception:** `.envrc` deliberately `unset`s some `apps/web/.env.local` keys (`UPSTASH_*`, `SUPABASE_PROJECT_ID`) even when direnv runs — they stay out of `$ENV` by design; read the file or use Next.js/runtime paths instead.\n- **Fix or rule:** One-off CLI/API from agent: prefix `direnv exec . bash -c '…'` (loads all `.envrc` sources). Verify: `direnv exec . bash -c 'test -n "$SENTRY_AUTH_TOKEN" && echo ok'`. Persistent GUI/MCP env: launch Cursor with `bkit cursor`. Cloud/headless agents: set tokens in dashboard env (see `docs/observability.md` Debug Fetch). Sentry org API: EU host `https://de.sentry.io/api/0/...` if global `sentry.io` 404s on issue IDs. Same pattern as KN-CORE-1 (`GH_TOKEN`).\n- **Type:** gotcha\n- **Confidence:** high\n- **Last-confirmed:** 2026-06-17\n- **Severity:** normal\n- **Scope:** consumer\n- **Source:** agent\n- **Related:** KN-CORE-1, `.envrc`, `.bkit/.env`, `apps/web/.env.local`, `apps/web/.env.preview`, `.bkit/providers.md`, #478, `docs/observability.md`, `SENTRY_AUTH_TOKEN`
    rootCause: `.envrc` loads repo env via direnv: `dotenv_if_exists .bkit/.env`, `apps/web/.env.local`, `apps/web/.env.preview`. Interactive terminals re-source on `cd`; Cursor agent Shell and other non-interactive bash do not auto-run direnv — so **none** of those exports reach the agent. macOS GUI apps launched from Dock also miss direnv (see `.bkit/providers.md` — `bkit cursor`). **Exception:** `.envrc` deliberately `unset`s some `apps/web/.env.local` keys (`UPSTASH_*`, `SUPABASE_PROJECT_ID`) even when direnv runs — they stay out of `$ENV` by design; read the file or use Next.js/runtime paths instead.
    remediation: One-off CLI/API from agent: prefix `direnv exec . bash -c '…'` (loads all `.envrc` sources). Verify: `direnv exec . bash -c 'test -n "$SENTRY_AUTH_TOKEN" && echo ok'`. Persistent GUI/MCP env: launch Cursor with `bkit cursor`. Cloud/headless agents: set tokens in dashboard env (see `docs/observability.md` Debug Fetch). Sentry org API: EU host `https://de.sentry.io/api/0/...` if global `sentry.io` 404s on issue IDs. Same pattern as KN-CORE-1 (`GH_TOKEN`).
  -
    schema: 2
    ts: 1783235804581
    firstTs: 1783235804581
    updates: 1
    kind: knowledge
    key: kn-20-release-workflow-silently-skipped-after-chore-release-tag
    repo: cbartens/bkit
    bkit:
      version: 4.2.2
    by:
      workflow: migrate
      step: bkit-telemetry-migrate
    references:
      - KN-20
      - BAR-186
      - feedback memory `skip-ci commits must not be HEAD when PR is created
      - .github/workflows/release.yml
      - commit `05a3e6b chore(release): 2.0.2 (#26)
    summary: Release workflow silently skipped after `chore(release)` tag push — re-tag at same SHA does NOT re-fire
    description: - **Category:** infra\n- **Symptom:** Pushing `v2.0.2` tag after merging `chore(release): 2.0.2 (#26)` into `main` produced zero workflow runs. CI on the `main` push event also did not fire. Deleting the tag and re-pushing at the same SHA produced no run either. Previous releases (v2.0.0, v2.0.1) had succeeded via the same flow.\n- **Root cause:** Two stacked issues. (1) The squash commit body inherited `[skip ci]` / `[skip build]` tokens from historical dev commits (e.g. `chore(bar-167-...): close-workflow status [skip build] [skip ci]`). GitHub Actions parses ANY commit message in a push and skips workflow dispatch on `[skip ci]`. (2) For tag-push events, deleting and re-creating a tag at the SAME target commit does NOT generate a new push event — GitHub deduplicates. v2.0.0 succeeded with the same skip-ci tokens because a NEW tag commit was created — different SHA → new push event.\n- **Fix or rule:** Two complementary defences:\n  1. **Strip `[skip ci]` / `[skip build]` tokens from squash-commit bodies before merging** into `main`. `gh pr merge --squash` lets you edit the commit message inline; remove any historical skip markers. Reviewer rule: "if the PR squashes dev-history commits with skip-ci, scrub the body before clicking merge."\n  2. **To re-fire a tag push, move the tag to a NEW commit** (cherry-pick or empty commit), then `git tag -f` + `git push --force origin v{N}`. Deleting and recreating at the same SHA is a no-op for the push trigger.\n- **Type:** post-mortem\n- **Confidence:** high\n- **Severity:** critical\n- **Source:** phase\n- **Related:** BAR-186, feedback memory `skip-ci commits must not be HEAD when PR is created`, `.github/workflows/release.yml`, commit `05a3e6b chore(release): 2.0.2 (#26)`
    rootCause: Two stacked issues. (1) The squash commit body inherited `[skip ci]` / `[skip build]` tokens from historical dev commits (e.g. `chore(bar-167-...): close-workflow status [skip build] [skip ci]`). GitHub Actions parses ANY commit message in a push and skips workflow dispatch on `[skip ci]`. (2) For tag-push events, deleting and re-creating a tag at the SAME target commit does NOT generate a new push event — GitHub deduplicates. v2.0.0 succeeded with the same skip-ci tokens because a NEW tag commit was created — different SHA → new push event.
    remediation: Two complementary defences:
  -
    schema: 2
    ts: 1783235804589
    firstTs: 1783235804589
    updates: 1
    kind: knowledge
    key: kn-28-turbo-query-affected-exit-code-returns-0-in-every-path
    repo: cbartens/bkit
    bkit:
      version: 4.2.2
    by:
      workflow: migrate
      step: bkit-telemetry-migrate
    references:
      - KN-28
      - KN-23 (server-side CI is the only quality gate — when manual dispatch silently demotes to lint-only
      - the gate is gone)
      - KN-26 (skipped-step semantics — `success` despite empty E2E coverage; same false-confidence shape
      - different mechanism)
      - turbo `query affected` sub-command
    summary: `turbo query affected --exit-code` returns 0 in every path — affected-gates with `workflow_dispatch` "fall back to safe" comments don't actually fall back
    description: - **Category:** infra\n- **Symptom:** Consumer's `ci.yml` `Detect Web Affected` step ships with a comment promising `workflow_dispatch` will "fall back to running everything to be safe", but manual `gh workflow run ci.yml --ref main` invocations leave `WEB_AFFECTED=false`. Every downstream step gated on `env.WEB_AFFECTED == 'true'` (E2E, integration, Vercel-await, preview-URL validation) is skipped. CI conclusion is `success` because skipped is not failure (same shape as KN-26). Operator believes they ran full CI against `main`; they actually ran lint-only.\n- **Root cause:** `turbo query affected --packages <pkg> --exit-code` exits 0 in all observed paths — verified locally across (a) no `--base` flag → `GitRefNotFound` error, exit 0; (b) `--base=origin/main` with no affected packages → length 0, exit 0; (c) `--base=HEAD~10` with `DefaultGlobalFileChanged` → length >= 1, exit 0. The `--exit-code` flag's documented contract (exit 2 on error / fallback) does NOT apply to the `query affected` sub-command. The `case` statement in `Detect Web Affected` (`case "$EC" in 0) ... 2) WEB_AFFECTED=true ;; esac`) therefore ALWAYS hits the EC=0 branch, regardless of whether turbo could resolve a base ref. The "run to be safe" fallback never fires. `workflow_dispatch` is the only event without a usable git base ref (no `github.event.before`, no `pull_request.base.ref`), so it's the only event where the bug is observable — `pull_request` and `push` continue to work correctly because their `--base` resolves and the affected-graph query is meaningful.\n- **Fix or rule:** When a consumer `ci.yml` gates downstream steps on a turbo-affected env var, short-circuit `workflow_dispatch` BEFORE the turbo query:\n\n  ```yaml\n  - name: Detect Web Affected\n    run: |\n      if [ "${{ github.event_name }}" = "workflow_dispatch" ]; then\n        echo "WEB_AFFECTED=true" >> "$GITHUB_ENV"\n        exit 0\n      fi\n      # ... existing turbo affected logic ...\n  ```\n\n  Trade-off: `workflow_dispatch` runs become slow (~3 min lint-only -> ~15 min full suite). Acceptable because manual dispatch is deliberate and infrequent, and reaches for "validate this ref end-to-end" — exactly the contract the short-circuit enforces. Do NOT rely on `--exit-code` semantics for any `turbo query` sub-command. Bug is consumer-shaped (specific to monorepos with turbo-affected gating + Vercel-preview-dependent steps); NOT generalised into the bkit `ci.yml` template because different consumers have different affected-detection schemes.\n\n- **Type:** gotcha\n- **Confidence:** high (turbo behaviour reproduced locally across three `--base` permutations on 2026-05-23)\n- **Severity:** normal\n- **Source:** consumer-friction\n- **Related:** KN-23 (server-side CI is the only quality gate — when manual dispatch silently demotes to lint-only, the gate is gone), KN-26 (skipped-step semantics — `success` despite empty E2E coverage; same false-confidence shape, different mechanism), turbo `query affected` sub-command
    rootCause: `turbo query affected --packages <pkg> --exit-code` exits 0 in all observed paths — verified locally across (a) no `--base` flag → `GitRefNotFound` error, exit 0; (b) `--base=origin/main` with no affected packages → length 0, exit 0; (c) `--base=HEAD~10` with `DefaultGlobalFileChanged` → length >= 1, exit 0. The `--exit-code` flag's documented contract (exit 2 on error / fallback) does NOT apply to the `query affected` sub-command. The `case` statement in `Detect Web Affected` (`case "$EC" in 0) ... 2) WEB_AFFECTED=true ;; esac`) therefore ALWAYS hits the EC=0 branch, regardless of whether turbo could resolve a base ref. The "run to be safe" fallback never fires. `workflow_dispatch` is the only event without a usable git base ref (no `github.event.before`, no `pull_request.base.ref`), so it's the only event where the bug is observable — `pull_request` and `push` continue to work correctly because their `--base` resolves and the affected-graph query is meaningful.
    remediation: When a consumer `ci.yml` gates downstream steps on a turbo-affected env var, short-circuit `workflow_dispatch` BEFORE the turbo query:
  -
    schema: 2
    ts: 1783235804598
    firstTs: 1783235804598
    updates: 1
    kind: knowledge
    key: kn-37-gha-workflow-injection-never-expand-context-outputs-inside
    repo: cbartens/bkit
    bkit:
      version: 4.2.2
    by:
      workflow: migrate
      step: bkit-telemetry-migrate
    references:
      - KN-37
      - #245
      - .bkit/templates/.github/workflows/bkit-cloud.yml
    summary: GHA workflow injection — never expand context outputs inside `run:` shell strings
    description: - **Category:** security\n- **Symptom:** `opencode run "/bkit-auto ${{ steps.ctx.outputs.phase }} ${{ steps.ctx.outputs.arg }}"` expands before the shell runs; a crafted issue number (e.g. `"; malicious-cmd"`) becomes a shell argument.\n- **Root cause:** GitHub Actions expressions (`${{ }}`) are string-interpolated into YAML by the runner before bash executes — they bypass shell quoting. Any step that accepts free-text inputs (workflow_dispatch `type: string`, PR titles, issue numbers) is a sink.\n- **Fix or rule:** Pass dynamic values via `env:` entries (e.g. `BKIT_PHASE`, `BKIT_ARG`) and reference via `$VAR` in the `run:` body. Combine with an allowlist regex guard on the env var before use. Implemented in `.bkit/templates/.github/workflows/bkit-cloud.yml` opencode job (#245 Fix 1 + Fix 2).\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** critical\n- **Scope:** consumer\n- **Source:** agent\n- **Related:** #245, `.bkit/templates/.github/workflows/bkit-cloud.yml`
    rootCause: GitHub Actions expressions (`${{ }}`) are string-interpolated into YAML by the runner before bash executes — they bypass shell quoting. Any step that accepts free-text inputs (workflow_dispatch `type: string`, PR titles, issue numbers) is a sink.
    remediation: Pass dynamic values via `env:` entries (e.g. `BKIT_PHASE`, `BKIT_ARG`) and reference via `$VAR` in the `run:` body. Combine with an allowlist regex guard on the env var before use. Implemented in `.bkit/templates/.github/workflows/bkit-cloud.yml` opencode job (#245 Fix 1 + Fix 2).
  -
    schema: 2
    ts: 1784145600000
    firstTs: 1784145600000
    updates: 1
    kind: knowledge
    key: migrated-friction-rows-are-not-evidence-on-every-axis
    repo: cbartens/bkit
    bkit:
      version: 4.5.0
    by:
      step: manual-investigation
    references:
      - "99"
      - "234"
      - "343"
      - harvest/friction.jsonl
      - .bkit/src/bkit-telemetry-migrate.ts
      - 1590bc21
    summary: Rows migrated from the legacy friction.md carry transport values on some axes — severity is a documented unknown->neutral placeholder, step is the transport on 76 rows, and recurrence is structurally uncountable
    rootCause: mapLegacySeverity defaults every row to MEDIUM because friction.md never had a Severity field (an explicit unknown->neutral mapping, NOT a claim about the row). The pre-fix migrator also stamped step with the transport (bkit-telemetry-migrate) and ts with a synthetic baseTs+idx. Recurrence fragments because a recurrence is titled differently, so stableKey mints a NEW key and it folds to a SEPARATE entity — an entity count counts REPORTS, not OCCURRENCES.
    remediation: ts is fixed: parseTitleDate reads the legacy heading date and the row builder prefers it over baseTs+idx; harvest/friction.jsonl was backfilled on 183 of 257 rows (span 2026-05-24..2026-07-15). severity is NOT repairable and NOT a defect — re-triage on next touch, never read P0/P1 out of it. step remains the transport on 76 rows (only ~25 carry a recoverable hint) — low value. Frequency needs a schema change, not a data repair. Do NOT infer cluster size from row counts: 101 of 156 entities are two rows that differ only in references/ts/status — a create plus a triage stamp, not a second occurrence.
  -
    schema: 2
    ts: 1790161618608
    firstTs: 1785322547768
    updates: 3
    kind: knowledge
    key: 380-list-issues-not-search-issues-zero-is-inconclusive
    repo: cbartens/bkit
    bkit:
      version: 4.12.0
    by:
      workflow: utility
      step: utility-review-knowledge
    references:
      - "380"
      - github-mcp-search-issues-silently-returns-zero-private-repo
    summary: A zero `total_count` from GitHub MCP `search_issues` on a private repo is inconclusive — prefer `list_issues`
    description: GitHub MCP `search_issues` can silently return `total_count` 0 for every query on some private repos, including a bare control query (`github-mcp-search-issues-silently-returns-zero-private-repo`). A zero from it is inconclusive — it can mean no matches or search unavailable.
    rootCause: search_issues total_count 0 on a private repo can mean either truly zero matches or search unavailable; there is no way to disambiguate from the response alone.
    remediation: Where a tracker read must be conclusive, use `list_issues`; treat a zero from `search_issues` on a private repo as unknown, not zero.
  -
    schema: 2
    ts: 1790161618635
    firstTs: 1783235804563
    updates: 3
    kind: knowledge
    key: kn-2-npmignore-still-applies-inside-files-listed-directories
    repo: cbartens/bkit
    bkit:
      version: 4.12.0
    by:
      workflow: utility
      step: utility-review-knowledge
    references:
      - KN-2
      - BAR-138
      - package.json#files
    summary: `package.json` `files` is an allowlist — exclude sub-files with `!` negation entries, not `.npmignore`
    description: - **Category:** infra\n- **Symptom:** Listing a directory in `package.json` `files` (e.g. `.bkit`) ships every file under it, including `*.test.ts` sources and test snapshots consumers have no use for.\n- **Root cause:** `files` in `package.json` is an allowlist — npm does NOT auto-exclude sub-files within listed directories. Without explicit exclusions, every file under a listed directory is shipped.\n- **Fix or rule:** Do NOT add `.npmignore` — bkit excludes via negation entries in `package.json` `files` (`!.bkit/src/*.test.ts`, `!.bkit/src/*.integration.test.ts`, `!.bkit/src/__snapshots__`, `!.bkit/.env`, `!.bkit/scripts`, …). A root `.npmignore` would also replace `.gitignore` as the pack filter. Verify with `npm publish --dry-run` before tagging.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-138, `package.json#files`
    rootCause: `files` in `package.json` is an allowlist — npm does NOT auto-exclude sub-files within listed directories; exclusions must be explicit.
    remediation: Add `!`-prefixed negation entries to `package.json` `files`; never add a root `.npmignore` (it replaces `.gitignore` as the pack filter). Verify with `npm publish --dry-run` before tagging.
  -
    schema: 2
    ts: 1790161618651
    firstTs: 1783235804591
    updates: 3
    kind: knowledge
    key: kn-30-bkit-cloud-ci-path-never-ran-end-to-end-d1-oidc-boot-failur
    repo: cbartens/bkit
    bkit:
      version: 4.12.0
    by:
      workflow: utility
      step: utility-review-knowledge
    references:
      - KN-30
      - #141
      - #184
      - DE-21
      - KN-11 (`[skip ci]` HEAD → empty rollup)
    summary: bkit-cloud CI path never ran end-to-end: D1 OIDC boot failure, D2 mid-build router fire, D3 concurrency race
    description: - **Category:** tooling\n- **Symptom:** (D1) A live dispatch of `bkit-cloud.yml` failed ~26s in with "Could not fetch an OIDC token … add `id-token: write`". `claude-code-action@v1` in `mode: agent` calls `getOidcToken` at boot — `github.token` passed only as `env: GH_TOKEN` is NOT consumed for the action's own auth. The CI cloud path had never completed. (D2) On a re-build with an open PR, the `worktree-setup` and `create-pr` commits (neither carried `[skip ci]`) triggered a `pull_request: synchronize` CI event → the cloud auto-router fired mid-build. (D3) Dispatched build `bkit-cloud.yml` runs (issue `inputs.issue=50` → group `bkit-cloud-50`) and CI-completion runs (branch `head_branch=feat/50-slug` → group `bkit-cloud-feat/50-slug`) resolved to different concurrency groups → `cancel-in-progress` could not serialize a dispatched build against the ship it triggered.\n- **Root cause:** (D1) `bkit-cloud.yml` was designed on the assumption that `github.token` handles all repo git/gh access — the App's OIDC requirement was not surfaced until a live dispatch. (D2) The `worktree-setup` and `create-pr` commits lacked `[skip ci]` tags (documented in `deployments.md` for `create-pr` but not implemented; `worktree-setup` was a genuinely NEW contract entry). (D3) The concurrency key mixed `inputs.issue` (numeric FID) with `head_branch` (`feat/50-slug`) across the two trigger paths — different strings, no cancel.\n- **Fix or rule:** (D1) Add `id-token: write` to `bkit-cloud.yml` permissions; require the Claude GitHub App via `/install-github-app`. (D2) Add `bkit [skip ci]` to `worktree-setup` and `create-pr` commit messages; add `bkit [auto route]` to the close-workflow commit (and debug re-trigger commit) only when the issue carries `bkit:auto` at close time. (D3 — revised after structural analysis): Full cross-surface token equality in the `concurrency.group` expression is NOT achievable via GHA expression functions. GitHub evaluates `concurrency.group` from trigger-payload context only, before any step runs. The dispatch payload exposes only the bare issue number (`inputs.issue`, e.g. `141`); the `workflow_run` payload exposes only `head_branch` (= `feat/{FID-with-slug}`, e.g. `feat/141-cloud-app`). GHA expression functions have no regex, no split, and no `replace()` that can reduce a slugged FID to the bare issue number — `replace('feat/141-cloud-app','feat/','')` = `141-cloud-app`, not `141`. The shipped approach (`replace()` to strip `feat/`) was invalid for the actual bkit branch convention (FIDs carry a slug). Corrected design: serialise WITHIN each surface separately — dispatch keys on `inputs.issue`; CI-completion keys on `head_branch`. Cross-boundary races between a dispatched build and the auto-ship it triggers are handled by the orchestrator stale-run guard. See also: DE-21 (full architectural decision), `docs/deployments.md` § "CI trigger on final workflow push", `.bkit/workflows.md` § "HEAD-Subject Assertion".\n- **Type:** gotcha\n- **Confidence:** high (D1 confirmed live; D2/D3 confirmed by code analysis)\n- **Severity:** high (D1 blocked all cloud CI usage; D2 mid-build fires caused confirmed CI run #202/PR #102 phantom; D3 latent race)\n- **Source:** live-dispatch\n- **Related:** #141, #184, DE-21, KN-11 (`[skip ci]` HEAD → empty rollup)
    rootCause: (D1) `bkit-cloud.yml` was designed on the assumption that `github.token` handles all repo git/gh access — the App's OIDC requirement was not surfaced until a live dispatch. (D2) The `worktree-setup` and `create-pr` commits lacked `[skip ci]` tags (documented in `deployments.md` for `create-pr` but not implemented; `worktree-setup` was a genuinely NEW contract entry). (D3) The concurrency key mixed `inputs.issue` (numeric FID) with `head_branch` (`feat/50-slug`) across the two trigger paths — different strings, no cancel.
    remediation: (D1) Add `id-token: write` to `bkit-cloud.yml` permissions; require the Claude GitHub App via `/install-github-app`. (D2) Add `bkit [skip ci]` to `worktree-setup` and `create-pr` commit messages; add `bkit [auto route]` to the close-workflow commit (and debug re-trigger commit) only when the issue carries `bkit:auto` at close time. (D3 — revised after structural analysis): Full cross-surface token equality in the `concurrency.group` expression is NOT achievable via GHA expression functions. GitHub evaluates `concurrency.group` from trigger-payload context only, before any step runs. The dispatch payload exposes only the bare issue number (`inputs.issue`, e.g. `141`); the `workflow_run` payload exposes only `head_branch` (= `feat/{FID-with-slug}`, e.g. `feat/141-cloud-app`). GHA expression functions have no regex, no split, and no `replace()` that can reduce a slugged FID to the bare issue number — `replace('feat/141-cloud-app','feat/','')` = `141-cloud-app`, not `141`. The shipped approach (`replace()` to strip `feat/`) was invalid for the actual bkit branch convention (FIDs carry a slug). Corrected design: serialise WITHIN each surface separately — dispatch keys on `inputs.issue`; CI-completion keys on `head_branch`. Cross-boundary races between a dispatched build and the auto-ship it triggers are handled by the orchestrator stale-run guard. See also: DE-21 (full architectural decision), `docs/deployments.md` § "CI trigger on final workflow push", `.bkit/workflows.md` § "HEAD-Subject Assertion".
  -
    schema: 2
    ts: 1790161618656
    firstTs: 1783235804601
    updates: 3
    kind: knowledge
    key: kn-40-opencode-zen-gateway-model-ids-come-from-the-live-zen-v1-m
    repo: cbartens/bkit
    bkit:
      version: 4.12.0
    by:
      workflow: utility
      step: utility-review-knowledge
    references:
      - KN-40
      - #245
      - DE-28
      - .bkit/providers.md
      - .bkit/prompts.md
      - opencode-go-models-not-on-zen-v1-models-endpoint-modelsdev-is-truth
    summary: Pin OpenCode models from models.dev — never the `/docs/zen` page
    description: - **Category:** agentic\n- **Rule:** The `https://opencode.ai/docs/zen` page runs ahead of the deployed gateway and can list ids that do not exist yet; a pinned non-existent id fails at runtime. Curate OpenCode pins (Zen and Go) from `https://models.dev/api.json` — see `opencode-go-models-not-on-zen-v1-models-endpoint-modelsdev-is-truth`. Same class as the Cursor model-id lesson: probe the live catalog, never the docs.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** agent\n- **Related:** #245, DE-28, `.bkit/providers.md` § Models, `.bkit/prompts.md` § Models, Cursor-live-API analog (#205)
    rootCause: The docs page runs ahead of the deployed gateway.
    remediation: Curate from `https://models.dev/api.json` (providers `.opencode` and `.["opencode-go"]`); never from `/docs/zen`.
  -
    schema: 2
    ts: 1791524955493
    firstTs: 1783235804564
    updates: 3
    kind: knowledge
    key: kn-3-github-actions-v4-floating-tags-on-publishing-workflows
    repo: cbartens/bkit
    bkit:
      version: 4.12.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .github/workflows/release.yml
      - BAR-138
      - KN-3
      - docs/deployments.md § GitHub Actions pinning
      - .bkit/templates/.github/renovate.json5
      - .bkit/templates/.github/dependabot.yml
    summary: GitHub Actions `@v4` floating tags on publishing workflows — pin to commit SHAs
    description: - **Category:** infra\n- **Symptom:** OpenSSF Scorecard flags floating action major-version refs (e.g. `actions/checkout@v4`) in publishing workflows. A compromised upstream action or malicious tag re-point executes attacker code in a job with `packages: write` on `GITHUB_TOKEN`.\n- **Root cause:** `@v4` resolves to whichever commit the upstream `v4` tag points to at run time. Tag re-pointing is possible for any action maintainer and is the primary supply-chain vector.\n- **Fix or rule:** Pin `uses:` to a full 40-character commit SHA with a `# vX.Y.Z` comment. Use `git ls-remote https://github.com/<org>/<action>.git 'refs/tags/vX.Y.Z'` to get the tag SHA. Re-pin manually, or pair the pins with an updater by copying one example and owning it: `.bkit/templates/.github/renovate.json5` (`github-actions` with `pinDigests: true`) or `.bkit/templates/.github/dependabot.yml`. Use one, not both; bkit installs neither. Applies to every third-party ref, especially jobs with elevated permissions (`packages: write`, `id-token: write`, etc.). Rule: `docs/deployments.md` § GitHub Actions pinning / § Dependency updaters.\n- **Type:** pattern\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-138, `.github/workflows/release.yml`
    rootCause: `@v4` resolves to whichever commit the upstream `v4` tag points to at run time. Tag re-pointing is possible for any action maintainer and is the primary supply-chain vector.
    remediation: Pin `uses:` to a full 40-character commit SHA with a `# vX.Y.Z` comment. Use `git ls-remote https://github.com/<org>/<action>.git 'refs/tags/vX.Y.Z'` to get the tag SHA. Re-pin manually, or pair the pins with an updater by copying one example and owning it: `.bkit/templates/.github/renovate.json5` (`github-actions` with `pinDigests: true`) or `.bkit/templates/.github/dependabot.yml`. Use one, not both; bkit installs neither. Applies to every third-party ref, especially jobs with elevated permissions (`packages: write`, `id-token: write`, etc.). Rule: `docs/deployments.md` § GitHub Actions pinning / § Dependency updaters.
    status: ACTIVE
  -
    schema: 2
    ts: 1791524955667
    firstTs: 1783235804603
    updates: 2
    kind: knowledge
    key: kn-42-pre-release-main-dev-backmerge-with-x-ours-duplicate
    repo: cbartens/bkit
    bkit:
      version: 4.12.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-42
      - .claude/agents/utility-new-release.md step 6
      - 18e6fc73
      - 1b69002f
      - 4c944bb8
      - ae31f8a0
      - 1ace7521
      - a263e3ab
    summary: Pre-release `main`->`dev` backmerge with `-X ours` duplicates the `bkit:managed` version marker
    description: - **Category:** release\n- **Symptom:** After the release cutter's step-6 pre-release backmerge (`chore: backmerge main into dev pre-release`), an unpredictable subset of managed docs gains a DUPLICATE `<!-- bkit:managed vX ... -->` line — the new version marker immediately followed by the prior release's marker (e.g. `v4.1.10` then `v4.1.9`). Recurs on most releases (4.1.6 / 4.1.7 / 4.1.8 / 4.1.9 / 4.1.10 each needed a manual "remove duplicate bkit:managed marker after backmerge" fix); hits the frequently-edited living docs (`completed` / `decisions` / `knowledge` / `pending`) more than static ones. If unnoticed it ships two markers, and `bkit check`'s version-marker drift detection then flags the stale one.\n- **Root cause:** The backmerge used `git merge origin/main -X ours`. Relative to the merge base, BOTH sides changed the single marker line (dev: base->new version; main: base->prior version), which should conflict (and `-X ours` would pick dev). It does NOT register as a conflict: the two marker lines share an identical long prefix (`<!-- bkit:managed v4.1.`) and identical suffix, surrounded by identical blank-line / `# Title` context, so git's 3-way alignment treats dev's and main's marker lines as two INDEPENDENT insertions rather than one contested line. No conflict fires, so `-X ours` never resolves it and both lines survive. The hit subset varies because the alignment depends on each file's divergent body. Reproduced deterministically: `git merge-tree --write-tree -X ours <dev-tip> <main-release-squash>` emits the duplicate.\n- **Fix or rule:** Backmerge with `git merge origin/main -s ours`, NEVER `-X ours`. The pre-release precondition already requires everything on `origin/dev..origin/main` to be content-equivalent in dev (main carries only the prior `chore(release):` squash; dev is strictly ahead), so `-s ours` keeps dev's tree verbatim, records main as merged (so `origin/dev..origin/main` -> 0), and imports zero lines — removing the marker-alignment artifact entirely. Guard first: confirm `git log origin/dev..origin/main --oneline` lists ONLY prior release squash(es), and STOP if anything else appears (a real main-only change is the one thing `-s ours` would silently drop). Fixed in `.claude/agents/utility-new-release.md` step 6.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent\n- **Related:** `utility-new-release.md` step 6; prior manual fixes 18e6fc73 / 1b69002f / 4c944bb8 / ae31f8a0 / 1ace7521 / a263e3ab.
    rootCause: The backmerge used `git merge origin/main -X ours`. Relative to the merge base, BOTH sides changed the single marker line (dev: base->new version; main: base->prior version), which should conflict (and `-X ours` would pick dev). It does NOT register as a conflict: the two marker lines share an identical long prefix (`<!-- bkit:managed v4.1.`) and identical suffix, surrounded by identical blank-line / `# Title` context, so git's 3-way alignment treats dev's and main's marker lines as two INDEPENDENT insertions rather than one contested line. No conflict fires, so `-X ours` never resolves it and both lines survive. The hit subset varies because the alignment depends on each file's divergent body. Reproduced deterministically: `git merge-tree --write-tree -X ours <dev-tip> <main-release-squash>` emits the duplicate.
    remediation: Backmerge with `git merge origin/main -s ours`, NEVER `-X ours`. The pre-release precondition already requires everything on `origin/dev..origin/main` to be content-equivalent in dev (main carries only the prior `chore(release):` squash; dev is strictly ahead), so `-s ours` keeps dev's tree verbatim, records main as merged (so `origin/dev..origin/main` -> 0), and imports zero lines — removing the marker-alignment artifact entirely. Guard first: confirm `git log origin/dev..origin/main --oneline` lists ONLY prior release squash(es), and STOP if anything else appears (a real main-only change is the one thing `-s ours` would silently drop). Fixed in `.claude/agents/utility-new-release.md` step 6.
  -
    schema: 2
    ts: 1791974712646
    firstTs: 1785323084851
    updates: 4
    kind: knowledge
    key: 380-debugged-fid-permanently-outside-reverse-sync-reach
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - "380"
      - .bkit/core/workflows/bkit-debug.md
    summary: `bkit:debug` is an additive label — never write it from a replace-one-phase-label mapping
    description: `bkit:debug` layers on top of the current phase label; the phase label persists (`.bkit/core/workflows/bkit-debug.md` header, Labels). Any write that replaces exactly one phase label per pass must not map a DEBUGGED status to `bkit:debug` — it would drop the real phase label. Leave DEBUGGED unmapped there; the next phase transition advances the label.
    rootCause: A replace-one-phase-label write treats every label as exclusive; `bkit:debug` is additive, so mapping onto it destroys the phase label beside it.
    remediation: Write `bkit:debug` only from the debug workflow's own label step.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712646
    firstTs: 1785322547770
    updates: 5
    kind: knowledge
    key: 380-full-regenerate-projection-sidesteps-kn-42-duplicate-class
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/engine/commands/workflow/roadmap.ts
      - "380"
      - kn-42-pre-release-main-dev-backmerge-with-x-ours-duplicate
    summary: A full-regenerate projection over an append-only merge=union ledger sidesteps the KN-42 duplicate-collapse invariant class entirely -- there is no dedupe invariant to maintain
    description: KN-42 (kn-42-pre-release-main-dev-backmerge-with-x-ours-duplicate) documents a duplicate-line hazard from -X ours merges against an upserted file. Because docs/roadmap.md is now a full regenerate from .bkit/issues.jsonl on every fold (never an upserted target), a duplicate ledger line (e.g. from a re-run or a merge artifact) simply folds to its last-wins value during the regenerate -- there is no board-side dedupe invariant to write or maintain, because the board is never the thing merged.
    rootCause: Upserting a target file directly (rather than projecting it from an append-only source) makes every merge or conflict path a potential duplicate-line hazard requiring its own dedupe invariant.
    remediation: Prefer full-regenerate-from-ledger over direct-upsert for any future generated-board artifact that can be concurrently written; it removes an entire class of merge-duplicate bugs by construction.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712648
    firstTs: 1785322547767
    updates: 5
    kind: knowledge
    key: 380-unmigrated-or-empty-roadmap-jsonl-is-empty-not-wrong
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - "380"
      - .bkit/core/engine/commands/workflow/roadmap.ts (foldRoadmap)
      - .bkit/core/engine/commands/workflow/roadmap.test.ts
      - 8badea26
    summary: An empty or absent `.bkit/issues.jsonl` yields an empty board, not a wrong one — rows appear as workflows close
    description: `.bkit/issues.jsonl` is the sole input to `docs/roadmap.md` (`foldRoadmap`, `.bkit/core/engine/commands/workflow/roadmap.ts`). When the ledger is absent or empty the fold logs `.bkit/issues.jsonl absent or empty — status board will be empty (never blocked)` and renders an empty board. No md-to-jsonl migrator exists; the board fills as phase workflows append feature rows at close.
    rootCause: The board is a full projection of `.bkit/issues.jsonl`; with no rows there is nothing to project. bkit ships no migrator that back-fills rows from `docs/plans/**`.
    remediation: Treat an empty board on a fresh install as expected; it fills as design / plan / build / debug / ship close and append feature rows.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712650
    firstTs: 0
    updates: 4
    kind: knowledge
    key: 384-status-hole-detector-derives-expected-set-from-source-md
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/engine/audits/workflows/ship-invariants.test.ts
      - .bkit/core/engine/checks/status-holes.ts
      - .bkit/core/workflows/bkit-ship.md
      - "384"
    summary: #384 Tier-3 status-hole detector derives its expected ship-* step set by parsing bkit-ship.md (headings + step:"ship-*" literals), NEVER a hand-maintained parallel table — a table is the second source of truth Finding 7 is exactly that drift signature
    rootCause: A hand-maintained expected-step table drifts from bkit-ship.md whenever a step is renamed, added, or reordered. Finding 7 of #384 is agents inventing step names precisely because there was no canonical set; a parallel table reintroduces the same drift surface (the cheapest fix under a table — edit the table to match observed reality — is also the wrong one, papering over a workflow bug as expected behaviour).
    remediation: Parse the source: extract `## ... Step N — Name` headings AND the `step:"ship-*"` literals inside fenced status-write blocks. The two sets must agree (the Tier-2 invariant freezes them via CANONICAL_SHIP_STEP_KEYS). Path-conditional sets (Path A skips integrate+re-validate; MERGED-on-entry resume; aborted-at-Failure-Path) are derived from the SAME source by inspecting which steps are path-gated, never re-declared. Renaming a step resets attempt counters across consumer repos and orphans the detector corpus — the frozen set is published in bkit-ship-invariants.test.ts as the single source of truth the detector MUST match.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712651
    firstTs: 1788186064653
    updates: 3
    kind: knowledge
    key: agent-written-ignore-earlier-token-becomes-a-real-context-cut-on-the-next-run
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .agents/rules.md § Tracker context cut
      - .bkit/workflows.md § Tracker Blocks
      - .bkit/core/engine/audits/workflows/generated-marker.test.ts
      - bcce116c
    summary: Any agent output that carries a whole-line ignore-earlier marker arms the next run's cut on bkit's own text and silently deletes the human context above it
    description: The cut fires on a whole-line `###### bkit:ignore-earlier` heading in an issue body or comment. The generated filter drops COMMENTS only: it never touches an issue body (which the design blocked-by encode rewrites in place), and the sweep accumulator RELATED_ISSUES is never filtered and never cut. A marker line written by bkit into either path is a live cut on the next run. Inline prose mentions of the token are inert under whole-line detection.
    rootCause: The marker is human-placed by design; a workflow template or prompt that emits it on its own line reproduces a real marker, and the failure is silent both ways — the cut produces a plausibly trimmed artifact and the run that wrote it looks normal.
    remediation: Never emit `###### bkit:ignore-earlier` on its own line in any tracker comment, issue body, PR body, commit message, artifact or doc unless the human asked for it (`.agents/rules.md` § Tracker context cut). Guard: `bkit-generated-marker.test.ts` pins the sanctioned cut steps (5 ISSUE_TEXT + 6 RELATED_ISSUE_TEXT) and fails on any whole-line cut marker in the workflow files, `.bkit/workflows.md`, or `.bkit/core/prompts/*.md`.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712652
    firstTs: 1789002675155
    updates: 2
    kind: knowledge
    key: auto-mode-drops-blanket-bash-allow-so-a-wildcard-permission-strategy-is-a-no-op-there
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/engine/install/cloud-env.ts
      - .bkit/workflows.md
      - .bkit/cloud.md
    summary: Auto mode suspends broad allow rules that grant arbitrary code execution, so a permission strategy built on blanket Bash(*) carries no load in an auto-mode session
    description: On entering auto mode Claude Code drops blanket Bash(*) and PowerShell(*), wildcarded interpreters, package-manager run commands, and Agent and Monitor allow rules; narrow rules such as Bash(npm test) stay in effect and are restored on leaving auto mode. Fixing the workspace trust gate therefore does not help an auto-mode session at all: what carries the load there is the classifier plus autoMode.environment. By default the classifier trusts only the working repo and its configured remotes, so every context-fetch host is external to it and a candidate block, and Host containment defaults to an ordinary open-internet developer machine, which is wrong for a sandbox behind an egress allowlist. Separately, content-scoped ask rules are evaluated before the classifier and always force a prompt even in auto mode, beating a matching allow.
    rootCause: The permission surface was designed for local interactive sessions, where a single wildcard allow row is enough, and was never re-checked against the two cloud permission modes. Nothing surfaced the gap in-session.
    remediation: The cloud setup script now seeds autoMode.environment into ~/.claude/settings.json, always emitting the literal $defaults first because omitting it discards the entire built-in list for that section. It adds a Host containment entry naming the sandbox and its egress allowlist, plus the network-allowlist hosts, reusing the same resolver the Cursor allowlist artifact and the OpenCode curl allows use so the three cannot diverge. It must be written host-side: the classifier deliberately does not read autoMode from .claude/settings.json or .claude/settings.local.json, so bkit cannot ship it in-repo.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712653
    firstTs: 1784853543245
    updates: 3
    kind: knowledge
    key: bkit-runtime-shim-state-does-not-survive-bash-call-boundary
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - "341"
      - .bkit/core/engine/commands/workflow/runtime.ts
      - .bkit/core/engine/commands/workflow/runtime.test.ts
      - .bkit/workflows.md § `status.jsonl` — workflow state SoT (runtime-resolved)
    summary: Workflow shell variables do not survive an orchestrator Bash-tool-call boundary — read the runtime back with `bkit runtime assert`, never from a variable set in an earlier block
    description: Each fenced ```bash block in a workflow file runs as a fresh subprocess when the orchestrator's Bash tool invokes it, and every `bkit` command run is its own process. Values a block captures into shell variables from `bkit runtime detect` / `bkit runtime assert` (`runtime`, `runtimeWorktrees`, `runtimeDevPushes`, `runtimeGithubCli`) or from `bkit runs wait` / `bkit runs dispatch` (`result`, `attempts`, `elapsedS`, `allErrored`, `blocked`) are gone in the next block, even within the same workflow run. A block that reads a variable set two steps earlier silently sees an empty value.
    rootCause: Bash-tool-call isolation: the orchestrator runs each fenced code block as an independent subprocess, not a persistent shell session, so shell variables and captured command output from one block never reach the next.
    remediation: Re-derive what a block needs inside that block. The durable cross-block record is the `runtime-resolved` row that `bkit runtime row --file=` appends to `status.jsonl` at Step 2 — Worktree Setup; later blocks read it back with `bkit runtime assert --file= [--workflow=]`, which exits 4 when no row exists and 5 when a field is not a valid literal, so an unset capability is loud instead of a silent default. Carry a poll result to a later block only through a `status.jsonl` row or an orchestrator-substituted placeholder (e.g. `{CI_REENTRY}`), never a shell variable.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712655
    firstTs: 1785389014002
    updates: 3
    kind: knowledge
    key: comment-only-reference-satisfied-the-no-dead-constant-audit
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
      - .bkit/core/engine/commands/workflow/counters.ts
      - .github/workflows/bkit-cloud.yml
    summary: The no-dead-MAX_* audit counted references inside comments, so a cap enforced nowhere in the scanned corpus passed on a rationale comment alone
    description: MAX_DEV_DISPATCH_ATTEMPTS is enforced in .github/workflows/bkit-cloud.yml, outside the .bkit/core/workflows/*.md corpus the audit scans. The corpus contained the name only in a bkit-ship.md rationale comment; deleting that comment (workflow files carry no rationale) turned the rule red on a cap that was never dead.
    rootCause: the audit matched the constant anywhere inside a fenced block, comments included, so a comment mentioning a constant read as enforcement.
    remediation: count executable lines only (drop /^\\s*#/) and include the real enforcement surfaces (bkit-cloud.yml + its template) in the scanned set. A constant named solely in a comment can no longer satisfy the rule.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712657
    firstTs: 1784865560352
    updates: 2
    kind: knowledge
    key: fid-from-untrusted-marker-needs-slug-allowlist
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - "341"
      - .bkit/core/workflows/bkit-auto.md
      - docs/security.md
    summary: Any FID resolved from a PR-body marker (bkit-auto D9 marker-primary) must pass a strict slug allowlist before it builds a filesystem path or dispatches downstream
    rootCause: PR body is collaborator-trusted, not commit-signed (docs/security.md CI Auto-Route Trust); marker-derived {FID} flows into docs/plans/{YYYYMM}/logs/{FID}/ and .worktrees/{FID}, so bkit:fid=../../elsewhere redirects writes when unvalidated.
    remediation: Assert the canonical per-tracker slug (^[0-9]+-[a-z0-9-]+$ github / ^[a-z]+-[0-9]+-[a-z0-9-]+$ linear / ^[a-z0-9][a-z0-9-]*$ no-tracker+branch-derive) at the resolution site; marker failure falls through to branch-derive, branch-derive failure is a Failure Path. Same guard the five phase workflows apply at FID mint.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712659
    firstTs: 1787733696919
    updates: 3
    kind: knowledge
    key: github-mcp-issue-read-sanitises-bodies-killing-every-html-comment-marker
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - #421
      - #465
      - bcce116c
      - .bkit/workflows.md § Tracker Blocks
      - .bkit/core/engine/audits/workflows/generated-marker.test.ts
    summary: mcp__github__issue_read sanitises issue and comment bodies, deleting every HTML comment — markers that cross a tracker API are h6 heading lines, never HTML comments
    description: GitHub stores HTML-comment markers correctly; the loss is read-side only. `mcp__github__issue_read` strips HTML comments, eats angle-bracket spans (`<integer >= 0>` returns as `= 0>`), HTML-escapes quotes, and returns a code-spanned marker as empty backticks. A sanitised read comes back starting at the comment's first heading. Any marker a workflow must detect after a tracker read (`bkit:generated`, `bkit:ignore-earlier`, `bkit:blocked-by`) therefore cannot be an HTML comment.
    rootCause: Marker detection is marker-only with no shape fallback, so the mechanism rests on the marker surviving the read. HTML comments do not survive the MCP sanitiser; a guard that asserts workflow text names the filters stays green over input that can never contain a marker.
    remediation: Emit tracker-crossing markers as whole-line h6 headings (`###### bkit:generated`, `###### bkit:ignore-earlier`, `###### bkit:blocked-by start` / `end`); detect them whole-line, heading form only. GitHub body and comment text is read through `mcp__github__issue_read` (`get` / `get_comments`) with the shared `sort oldest to newest` step; `gh api` is backup only (`.bkit/workflows.md` § Tracker Blocks). Guard: `bkit-generated-marker.test.ts` (template stamping, point-of-use filters, sort step, no `gh api …/comments?per_page=100` read). File-only markers (`bkit:start` / `bkit:end`, `bkit:tracker`, `bkit:roadmap-*`) stay HTML comments — nothing sanitises them. Verify any new tracker-crossing marker with a live read-back through the actual tool.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712659
    firstTs: 1785389014001
    updates: 2
    kind: knowledge
    key: guard-test-asserting-a-doc-must-cite-a-ledger-key
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - docs/testing.md
      - .bkit/workflows.md
      - 045e990f
    summary: A guard test that asserts a doc CONTAINS an internal label makes the citation mandatory and blocks the doctrine that removes it
    description: A doc-content test once asserted `workflows.md` must contain the literal KN-11 as proof the non-push doctrine was documented. Removing internal identifiers from shipped docs turned that green assertion red, and the only ways to satisfy both were to keep the label or to weaken the doctrine.
    rootCause: the test asserted the CITATION rather than the MECHANISM it points at. A label is a stable string and therefore an easy assertion target, which is exactly why it silently becomes a requirement.
    remediation: Assert the mechanism, not its record or the prose around it (`docs/testing.md` § shape guards: "Pin the mechanism, not the wording", lines 184-194). Text is a valid assertion target only when the text is the deliverable (a rules file an agent reads, a CLI help string, an advisory message).
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712662
    firstTs: 1783235804572
    updates: 5
    kind: knowledge
    key: kn-11-pr-statuscheckrollup-stays-empty-when-skip-ci-is-head
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-11
      - BAR-146
      - #261
      - .bkit/workflows.md
      - .bkit/core/workflows/bkit-build.md
      - .bkit/core/workflows/bkit-debug.md
      - .bkit/core/workflows/bkit-ship.md
    summary: PR `statusCheckRollup` stays empty when `[skip ci]` is HEAD on push
    description: - **Category:** agentic\n- **Symptom:** PR opens with no Actions runs — `gh pr view --json statusCheckRollup` returns empty, so nothing verifies the PR.\n- **Root cause:** GitHub suppresses both `pull_request` and `push` runs when the HEAD commit message contains `[skip ci]` (or `[skip actions]`). bkit pushes `[skip ci]` commits mid-workflow by design, so whenever one is HEAD when the PR opens or the final push lands, no CI fires.\n- **Fix or rule:** The CI-Dispatch Gate (`.bkit/workflows.md` § CI-Dispatch Gate) runs after each workflow's final CI-triggering push: it asserts the HEAD subject carries no skip token, polls `statusCheckRollup` for a bkit CI run on the exact pushed HEAD, self-heals once with a clean empty `re-trigger` commit, and ends with a named verdict (`dispatched` / `self-healed` / `no-ci` / `unresolved`). Ship squash-merges with `gh pr merge --body ""` so no skip token reaches the squash subject.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** high\n- **Source:** phase\n- **Related:** BAR-146, #261, `.bkit/workflows.md` § CI-Dispatch Gate, `.bkit/core/workflows/bkit-build.md` Step 18, `.bkit/core/workflows/bkit-debug.md` Step 10, `.bkit/core/workflows/bkit-ship.md` Step 10
    rootCause: GitHub suppresses `pull_request` and `push` runs when the HEAD commit message contains `[skip ci]` / `[skip actions]`; bkit pushes such commits mid-workflow by design.
    remediation: Rely on the CI-Dispatch Gate after the final CI-triggering push (HEAD-subject assertion + poll + one clean `re-trigger` self-heal + named verdict); squash-merge with an empty body.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712663
    firstTs: 1783235804573
    updates: 4
    kind: knowledge
    key: kn-12-transactional-install-via-staging-dir-zero-overwrite-mid-f
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-12
      - BAR-142 §A4
      - DE-9
      - #255
      - .bkit/core/engine/commands/install/install.ts (STAGING_ROOT, discardAllStaging)
      - docs/deployments.md § bkit install three-phase contract
      - docs/architecture.md
    summary: `bkit install` dispatch is NOT transactional — a mid-dispatch failure leaves earlier modules' files written; re-run install to complete
    description: - **Category:** agentic\n- **Symptom:** A failure mid-dispatch (after some modules wrote) leaves those modules' files on disk and `.bkit/version` not re-pinned, so the consumer tree is a partial install.\n- **Root cause:** Dispatch writes module files directly to their destinations and is not atomic across modules; `.bkit-staging/` is only a per-run scratch area for derived files (e.g. `opencode.json`), cleaned by `discardAllStaging()` in a `finally` after every dispatch (`.bkit/core/engine/commands/install/install.ts:43-60`). No atomic-rename staging primitive exists.\n- **Fix or rule:** Do not rely on a zero-overwrite guarantee. Recover a partial install by re-running `bkit install` (idempotent). `.bkit/version` is written last in core's `postDispatch`, only after all modules succeed. Making install transactional would be a new per-module design, not a fix.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** agent\n- **Related:** BAR-142 §A4, DE-9, #255, `.bkit/core/engine/commands/install/install.ts` (staging scratch area)
    rootCause: Dispatch writes module files directly to their destinations; `.bkit-staging/` is only a per-run scratch area for derived files, cleaned by `discardAllStaging()` (`install.ts` staging comment). No atomic-rename staging primitive exists.
    remediation: Do not rely on a zero-overwrite guarantee. Recover a partial install by re-running `bkit install` (idempotent). `.bkit/version` is written last in core's `postDispatch`, only after all modules succeed.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712666
    firstTs: 1783235804578
    updates: 6
    kind: knowledge
    key: kn-17-deep-containment-is-canonical-for-ownership-mixed-json
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-17
      - BAR-167
      - DE-18
      - .bkit/core/engine/install/write.ts
      - .bkit/core/engine/commands/install/uninstall.ts
      - .bkit/core/engine/checks/before/files.ts
      - .bkit/core/engine/install/modules/claude.ts (reconcileMcpJson)
      - 8badea26
      - ef1f09a7
    summary: Deep containment is canonical for ownership-mixed JSON; MCP configs own one `mcpServers` entry
    description: - **Category:** agentic\n- **Rule:** The template JSON tree IS bkit's declared scope. `deepContains(template, consumer)` checks every template leaf path is present and equal in the consumer; consumer keys outside the template tree are never touched.\n- **Write path:** `writeTier2JsonContained` — dest absent → write template as-is; present and contained → no-op; not contained → `deepMergeJson(existing, template)` (template wins on conflict); malformed → throw.\n- **Drift:** `detectTier2JsonDrift` advisory fires when `deepContains` fails — drift is checked on key presence and value, not only on `canonicalHashes`.\n- **MCP configs:** `.mcp.json` / `.cursor/mcp.json` are the exception — `reconcileMcpJson` (`.bkit/core/engine/install/modules/claude.ts`) owns only bkit's tracker entry under `mcpServers`: install and upgrade reset that whole entry and keep every other server and its order, a malformed file stops install, and uninstall removes the entry only while it is identical to the template's (`MCP_JSON_RELPATHS`, `.bkit/core/engine/commands/install/uninstall.ts`).\n- **Type:** pattern\n- **Confidence:** high\n- **Severity:** critical\n- **Source:** phase\n- **Related:** BAR-167, DE-18, `.bkit/core/engine/install/write.ts` (`deepContains`, `writeTier2JsonContained`), `.bkit/core/engine/commands/install/uninstall.ts` (`stripTier2JsonScope`), `.bkit/core/engine/checks/before/files.ts` (`detectTier2JsonDrift`), `.bkit/shared/.claude/settings.json`, `.bkit/shared/.cursor/hooks.json`
    rootCause: Holding two copies of each bkit-owned value lets one go stale undetected. Containment makes the template tree itself the scope — one copy, checked directly.
    remediation: Write ownership-mixed JSON with `writeTier2JsonContained`; detect drift with `deepContains` / `detectTier2JsonDrift`. MCP configs: `reconcileMcpJson`, never containment.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712667
    firstTs: 1783235804579
    updates: 4
    kind: knowledge
    key: kn-18-manifest-format-must-match-install-dispatch-not-intent
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-18
      - BAR-167
      - .bkit/core/engine/install/manifest.ts
      - .bkit/core/engine/install/modules/claude.ts (reconcileMcpJson)
      - .bkit/core/engine/install/write.ts (writeTier1, writeTier2, writeTier2JsonContained)
      - .bkit/core/engine/commands/install/uninstall.ts (MCP_JSON_RELPATHS)
      - ef1f09a7
    summary: Manifest `format` must match the writer install actually calls, not the intended ownership
    description: - **Symptom:** `bkit check` / `bkit uninstall` apply the wrong strip/delete strategy to a file whose manifest `format` names an intended ownership model instead of the writer install calls — e.g. an entry classed `markered-text` for a file written whole-file makes uninstall try to strip a managed block that never existed.\n- **Root cause:** Uninstall and check dispatch on the manifest `format` (`.bkit/core/engine/install/manifest.ts`), not on the writer, so a `format` set to intent rather than the actual install function picks the wrong mechanism.\n- **Fix:** Set manifest `format` to the install function actually called: `writeTier1` → `byte-equal-text`; `writeTier2` → `markered-text`; `writeTier2JsonContained` → `json`. MCP configs (`.mcp.json`, `.cursor/mcp.json`) are `json` written by `reconcileMcpJson`; uninstall special-cases them via `MCP_JSON_RELPATHS`. When an install strategy changes, update the module code and the manifest entry in the same change.\n- **Type:** incident\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-167, `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/install/modules/index.ts`, `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/commands/install/uninstall.ts`
    rootCause: Uninstall and check dispatch on the manifest `format`, not on the writer; a `format` set to the intended ownership model rather than the actual install function picks the wrong strip/delete mechanism.
    remediation: Set manifest `format` to the writer actually called: `writeTier1` → `byte-equal-text`, `writeTier2` → `markered-text`, `writeTier2JsonContained` → `json` (MCP configs: `json` via `reconcileMcpJson`, special-cased in uninstall by `MCP_JSON_RELPATHS`). Change module code and manifest entry together.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712667
    firstTs: 1783235804580
    updates: 3
    kind: knowledge
    key: kn-19-malformed-json-destination-must-throw-not-silently-overwrit
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-19
      - BAR-167
      - KN-8
      - .bkit/core/engine/install/write.ts` (`writeTier2JsonContained`)
    summary: malformed-JSON destination must throw, not silently overwrite
    description: - **Symptom:** `writeTier2JsonContained` silently overwrote a malformed-JSON destination file with the template, destroying any consumer content that was unrecoverable as JSON.\n- **Root cause:** Catch branch treated parse failure as "absent" and wrote the template wholesale — same as a fresh install. A corruption or partial write leaving invalid JSON would be permanently lost without warning.\n- **Fix:** Throw `[bkit] <path> is malformed JSON — fix manually before running bkit install` when destination exists but fails JSON.parse. Matches the `malformed-package-json` blocker discipline. Fresh install (file absent) path is unchanged.\n- **Type:** incident\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-167, KN-8, `.bkit/core/engine/install/write.ts` (`writeTier2JsonContained`)
    rootCause: Catch branch treated parse failure as "absent" and wrote the template wholesale — same as a fresh install. A corruption or partial write leaving invalid JSON would be permanently lost without warning.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712670
    firstTs: 1783235804582
    updates: 3
    kind: knowledge
    key: kn-22-pnpm-10-narrows-manifest-range-on-pnpm-update-cbartens-bki
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - BAR-155 comment 2026-05-12
      - BAR-189
      - KN-22
      - .bkit/install.md § Upgrade
      - .bkit/core/engine/commands/install/upgrade.ts
      - kn-core-4-pnpm-update-cbartens-bkit-narrows-the-manifest-range-to-a
    summary: Upgrade bkit with `bkit upgrade --latest`, never `pnpm update @cbartens/bkit` — a caret `^X.Y.Z` specifier is expected
    description: - **Canonical:** same lesson as `kn-core-4-pnpm-update-cbartens-bkit-narrows-the-manifest-range-to-a` — maintain that entry, not this one.\n- **Category:** install / consumer-upgrade\n- **Rule:** `bkit upgrade --latest` bumps via `pnpm add -D @cbartens/bkit@<target>` and re-renders managed files (`.bkit/core/engine/commands/install/upgrade.ts:593-598`); the caret range pnpm saves is expected. Do not hand-restore a broader range; never upgrade with `pnpm update` / `pnpm add` alone (`.bkit/install.md` § Upgrade).\n- **Type:** rule\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** consumer-friction\n- **Related:** BAR-155 comment 2026-05-12, BAR-189
    rootCause: `bkit upgrade --latest` runs `pnpm add -D @cbartens/bkit@<target>`, which saves a caret range at the new version; a pnpm-only bump skips the managed-file resync.
    remediation: Upgrade with `bkit upgrade --latest`; keep the caret specifier; never stop at `pnpm add` / `pnpm update` alone.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712671
    firstTs: 1783235804584
    updates: 3
    kind: knowledge
    key: kn-23-server-side-ci-is-the-only-quality-gate-agent-self-verifica
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-23
      - BAR-192
      - BAR-195
      - .bkit/core/workflows/bkit-debug.md` Step 6
      - .bkit/core/prompts/bkit-debug-failure-remediate.md
      - .bkit/core/prompts/bkit-debug-failure-diagnose.md
      - .bkit/templates/.github/workflows/bkit-ci.yml
    summary: Server-side CI is the only quality gate; agent self-verification is informational, not authoritative
    description: - **Category:** agentic\n- **Symptom:** Debug-loop subagent declares `Verdict: PASS` after `pnpm turbo lint typecheck test --filter='...[origin/dev]'`, then CI fails on `test:integration` / `test:e2e` against the same SHA. Loop closes "successfully" but the underlying failure persists; multiple iterations push status JSON without ever fixing anything.\n- **Root cause:** Agent-local verify can only run what's runnable in the agent context. Integration tests need real Supabase + env vars; E2E needs a deployed Vercel preview — neither is available locally. Subagent PASS verdict is structurally narrower than CI PASS. Treating subagent verdict as a gate creates a false-confidence loop.\n- **Fix or rule:** Single source of truth for "merge-ready" is the consumer's CI run. Agent-local verify exists to catch trivially broken code before push (typecheck, unit). Subagent PASS means "didn't make it worse on the things I can see locally" — never "ready to merge." When designing CI gates, prefer server-side enforcement (e.g., adding `test:integration` to partial CI on push to dev) over expanding agent verify suites. Bkit ci.yml template ships the structural gate; agent prompts run the narrower verify with `--continue` to surface multiple failures per run.\n- **Type:** pattern\n- **Confidence:** high\n- **Severity:** high\n- **Source:** phase\n- **Related:** BAR-192, BAR-195, `.bkit/core/workflows/bkit-debug.md` Step 6, `.bkit/core/prompts/bkit-debug-failure-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/templates/.github/workflows/bkit-ci.yml`
    rootCause: Agent-local verify can only run what's runnable in the agent context. Integration tests need real Supabase + env vars; E2E needs a deployed Vercel preview — neither is available locally. Subagent PASS verdict is structurally narrower than CI PASS. Treating subagent verdict as a gate creates a false-confidence loop.
    remediation: Single source of truth for "merge-ready" is the consumer's CI run. Agent-local verify exists to catch trivially broken code before push (typecheck, unit). Subagent PASS means "didn't make it worse on the things I can see locally" — never "ready to merge." When designing CI gates, prefer server-side enforcement (e.g., adding `test:integration` to partial CI on push to dev) over expanding agent verify suites. Bkit ci.yml template ships the structural gate; agent prompts run the narrower verify with `--continue` to surface multiple failures per run.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712672
    firstTs: 1783235804585
    updates: 4
    kind: knowledge
    key: kn-24-turbo-content-keyed-cache-replays-across-shas-declare-exte
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-24
      - BAR-192
      - BAR-195
      - .bkit/templates/.github/workflows/bkit-ci.yml (Detect Direct Push step)
      - consumer turbo.json inputs declaration
    summary: Turbo content-keyed cache replays across SHAs — declare external-state proxies in `inputs` to avoid ghost-greens
    description: - **Category:** testing\n- **Symptom:** CI reports `test:integration` green on a dev push, but the same test would fail when actually executed because external state (DB migration, RLS policy, fixture data) changed since the cache was warmed. Turbo replays a stale-but-input-hash-matching result.\n- **Root cause:** Turbo's remote cache key is content-keyed on declared `inputs`. Default `inputs` for a task covers source files in the package only. External dependencies — Supabase migration files, seed/fixture data, env templates — are invisible to the hash, so a change there does NOT bust the cache. PR-merge-to-dev typically replays the PR's cached green correctly; concurrent migrations from another PR landing on dev between PR-CI and merge-CI are the failure mode.\n- **Fix or rule:** For tasks that touch external state (`test:integration`, `test:e2e`), declare external-state proxies in the consumer's `turbo.json` task `inputs` — `supabase/migrations/**`, fixture files, env templates. Cache replay then only fires when inputs that affect the test outcome are truly unchanged. Defence in depth: bkit ci.yml template ships direct-push-to-dev detection that sets `TURBO_FORCE=1` (no PR ancestry → cache always busted). Manual escape hatch: `[force cache]` tag in commit message / PR title. The one residual ghost-green that no automation catches: direct edits to the dev DB without a migration file (out-of-band schema drift).\n- **Type:** pattern\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-192, BAR-195, `.bkit/templates/.github/workflows/bkit-ci.yml` (Detect Direct Push step), consumer `turbo.json` `inputs` declaration
    rootCause: Turbo's remote cache key is content-keyed on declared `inputs`. Default `inputs` for a task covers source files in the package only. External dependencies — Supabase migration files, seed/fixture data, env templates — are invisible to the hash, so a change there does NOT bust the cache. PR-merge-to-dev typically replays the PR's cached green correctly; concurrent migrations from another PR landing on dev between PR-CI and merge-CI are the failure mode.
    remediation: For tasks that touch external state (`test:integration`, `test:e2e`), declare external-state proxies in the consumer's `turbo.json` task `inputs` — `supabase/migrations/**`, fixture files, env templates. Cache replay then only fires when inputs that affect the test outcome are truly unchanged. Defence in depth: bkit ci.yml template ships direct-push-to-dev detection that sets `TURBO_FORCE=1` (no PR ancestry → cache always busted). Manual escape hatch: `[force cache]` tag in commit message / PR title. The one residual ghost-green that no automation catches: direct edits to the dev DB without a migration file (out-of-band schema drift).
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712680
    firstTs: 1783235804592
    updates: 3
    kind: knowledge
    key: kn-31-grep-op-pcre-lookbehind-fails-under-set-euo-pipefail-o
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-31
      - #141
      - DE-21
      - .github/workflows/bkit-cloud.yml
      - .bkit/core/engine/audits/repo/dogfood-templates.test.ts
      - fd580708
    summary: `grep -oP` PCRE lookbehind fails under `set -euo pipefail` on non-GNU environments
    description: - **Category:** infra\n- **Symptom:** A `bkit-cloud.yml` step using `grep -oP '(?<=bkit:issue=#)\\d+'` under `set -euo pipefail` exits with code 1 on a PR body that lacks the marker pattern. The whole step is aborted; the documented fallback (`feat/{FID}` branch extraction) and fail-safe `skip=true` path become dead code. The job shows RED instead of a clean no-op skip.\n- **Root cause:** (1) `grep` exits 1 when the pattern has no match; `pipefail` propagates that exit code through the pipe; `set -e` aborts the script at the assignment line. (2) `grep -oP` relies on PCRE (`-P`), unavailable on BSD/macOS grep and some minimal CI runner images. On `ubuntu-latest` GNU grep has `-P` so it works today, but any runner-image change silently falls through to the branch fallback, which may resolve the wrong issue number if the branch slug and issue number diverge.\n- **Fix or rule:** Two independent fixes applied together: (a) append `|| true` to each assignment so a no-match exit code does not abort the step — `ISSUE=$(... || true)`; (b) replace PCRE lookbehind with portable POSIX ERE: `grep -oE 'bkit:issue=#[0-9]+'  | sed 's/bkit:issue=#//'` (match the whole token, then strip the prefix with sed). This is robust across GNU grep, BSD grep, and minimal images. Applied to both `.github/workflows/bkit-cloud.yml` and `.bkit/templates/.github/workflows/bkit-cloud.yml` (bkit's own copy must equal the template with `{{CLOUD_RUNNER}}` filled in as `ubuntu-latest` — T3.1 + T2.7 invariant in `bkit-modules.integration.test.ts`). Pattern: NEVER use `grep -oP` in shipped CI YAML — always use `grep -oE` + `sed` for portability.\n- **Type:** gotcha\n- **Confidence:** high (root cause confirmed in code; both files fixed)\n- **Severity:** high (breaks the auto-route fail-safe; any bkit:auto repo with a malformed/missing PR body marker hits a red job)\n- **Source:** build-challenge (challenge-1 + challenge-2 merged finding)\n- **Related:** #141, DE-21, `.github/workflows/bkit-cloud.yml`
    rootCause: (1) `grep` exits 1 when the pattern has no match; `pipefail` propagates that exit code through the pipe; `set -e` aborts the script at the assignment line. (2) `grep -oP` relies on PCRE (`-P`), unavailable on BSD/macOS grep and some minimal CI runner images. On `ubuntu-latest` GNU grep has `-P` so it works today, but any runner-image change silently falls through to the branch fallback, which may resolve the wrong issue number if the branch slug and issue number diverge.
    remediation: Two independent fixes applied together: (a) append `|| true` to each assignment so a no-match exit code does not abort the step — `ISSUE=$(... || true)`; (b) replace PCRE lookbehind with portable POSIX ERE: `grep -oE 'bkit:issue=#[0-9]+'  | sed 's/bkit:issue=#//'` (match the whole token, then strip the prefix with sed). This is robust across GNU grep, BSD grep, and minimal images. Applied to both `.github/workflows/bkit-cloud.yml` and `.bkit/templates/.github/workflows/bkit-cloud.yml` (bkit's own copy must equal the template with `{{CLOUD_RUNNER}}` filled in as `ubuntu-latest` — T3.1 + T2.7 invariant in `bkit-modules.integration.test.ts`). Pattern: NEVER use `grep -oP` in shipped CI YAML — always use `grep -oE` + `sed` for portability.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712684
    firstTs: 1783235804600
    updates: 2
    kind: knowledge
    key: kn-39-ci-tool-downloads-flake-on-transient-cdn-blips-retry-one-s
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-39
      - #236
      - .github/workflows/bkit-ci.yml
      - .bkit/templates/.cursor/Dockerfile
    summary: CI tool downloads flake on transient CDN blips — retry one-shot fetches, loop subcommand fetches
    description: - **Category:** infra\n- **Symptom:** `bkit-tests` goes red on a transient network/CDN hiccup while downloading a CI tool (vale tarball, actionlint binary, opencode installer) — a one-off failure with no code cause; a re-run is green.\n- **Root cause:** A one-shot `curl` with no retry dies on the first blip. For a fetch buried inside a tool subcommand (`vale sync` pulling styles) or a third-party installer script (`download-actionlint.bash` fetching the binary), there is no curl flag to harden — the bare invocation has no retry at all.\n- **Fix or rule:** One-shot `curl` → add `--retry 3 --retry-all-errors` (needs curl ≥ 7.71; ubuntu-latest 8.x and the Debian Dockerfile base are clear). Fetch inside a subcommand / 3rd-party script → wrap in a 3× retry-loop that `exit 1`s loudly after the last attempt (never a bare loop that swallows a persistent outage). Applied to `ci.yml`, `.cursor/Dockerfile`, `bkit-cloud.yml` (own + template) and the `cloud.md` setup script. Do NOT "simplify" the loops back to a single call.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Scope:** consumer\n- **Source:** agent\n- **Related:** #236, `.github/workflows/bkit-ci.yml`, `.bkit/templates/.cursor/Dockerfile`
    rootCause: A one-shot `curl` with no retry dies on the first blip. For a fetch buried inside a tool subcommand (`vale sync` pulling styles) or a third-party installer script (`download-actionlint.bash` fetching the binary), there is no curl flag to harden — the bare invocation has no retry at all.
    remediation: One-shot `curl` → add `--retry 3 --retry-all-errors` (needs curl ≥ 7.71; ubuntu-latest 8.x and the Debian Dockerfile base are clear). Fetch inside a subcommand / 3rd-party script → wrap in a 3× retry-loop that `exit 1`s loudly after the last attempt (never a bare loop that swallows a persistent outage). Applied to `ci.yml`, `.cursor/Dockerfile`, `bkit-cloud.yml` (own + template) and the `cloud.md` setup script. Do NOT "simplify" the loops back to a single call.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712686
    firstTs: 1783235804602
    updates: 4
    kind: knowledge
    key: kn-41-pnpm-11-per-install-minimumreleaseage-gate-ooms-mend-s-r
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-41
      - #308
      - docs/deployments.md § Dependency updaters
      - .bkit/templates/.github/renovate.json5
      - .bkit/core/engine/audits/templates/templates-content.test.ts (pnpm-11 OOM mitigation)
      - ad757921
    summary: pnpm 11 + per-install `minimumReleaseAge` gate OOMs Mend's Renovate microvm on large monorepos
    description: - **Category:** ci\n- **Symptom:** On a large **pnpm 11** monorepo, every Mend-hosted Renovate job fails with `Status: FAILED / Error: kernel-out-of-memory` immediately after `Spawning pnpm install to create pnpm-lock.yaml` → `pnpm update --no-save <deps> --lockfile-only --recursive --ignore-scripts --ignore-pnpmfile`. Blocks **all** lockfile-touching PRs (every dependency PR + weekly `lockFileMaintenance`). CVE / `osvVulnerabilityAlerts` PRs are on a separate path and keep working.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** high\n- **Scope:** consumer\n- **Source:** agent\n- **Related:** #308, `docs/deployments.md` § Dependency updaters, KN-CORE-10
    rootCause: `kernel-out-of-memory` is a **physical** OOM (not a V8 heap limit). `pnpm update --lockfile-only` resolves the whole graph, and the pnpm-level `minimumReleaseAge` gate (in `pnpm-workspace.yaml`) verifies publish timestamps for every lockfile entry (~1287) — the combined resolution + metadata footprint exceeds the microvm's RAM. The same verification passes in GHA CI / Vercel because those runners have far more memory. pnpm 11's lockfile regen is heavier than pnpm 10's. Note: `--lockfile-only` does NOT extract/link `node_modules`, so pnpm's worker pool (governed by `PNPM_WORKERS`) is barely engaged — the spike is resolution + release-age metadata, not worker concurrency.
    remediation: The Renovate example `.bkit/templates/.github/renovate.json5` (copy-and-own; bkit installs no updater and emits no install advisory for this) carries two Renovate-scoped mitigations: **(A)** `env: { PNPM_WORKERS: "1", PNPM_MAX_WORKERS: "1" }` — bounds pnpm's worker-pool memory; both vars are in Mend's `global:safeEnv` allow-list; may not clear a metadata-driven OOM. **(B)** `minimumReleaseAge: "7 days"` — freshness enforced in Renovate itself; security PRs bypass it. **(B) only clears the OOM once the consumer sets `minimumReleaseAge: 0` in `pnpm-workspace.yaml`** — pnpm 11 defaults the gate to 1440, so DELETING the key leaves it active (and strips any `minimumReleaseAgeExclude`); only `0` short-circuits the per-entry check. Safe for `--frozen-lockfile`: pnpm does not record `minimumReleaseAge` in `pnpm-lock.yaml` `settings:`. Trade-off: Renovate-only freshness gates only what Renovate proposes. `PNPM_CONFIG_MINIMUM_RELEASE_AGE` cannot be set on Mend hosted (not in `global:safeEnv`; `allowedEnv` is admin-only). Headroom fix when the graph outgrows Mend's runner: the self-hosted example (KN-CORE-10). Rule: `docs/deployments.md` § Dependency updaters (pnpm 11 on Mend's runner).
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712688
    firstTs: 1784110800000
    updates: 2
    kind: knowledge
    key: kn-43-prettier-blank-lines-around-bkit-tracker-markers-and-e
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-43
    summary: Prettier forces blank lines around top-level `<!-- bkit:tracker -->` markers (unremovable at source); two-digit steps silently escape their list item
    description: - **Category:** tooling\n- **Symptom:** `.bkit/core/workflows/*.md` carry blank lines around every `<!-- bkit:tracker ... -->` marker. Stripping them and running `pnpm format` puts them straight back (verified: 82 removed from `bkit-build.md` -> prettier re-added exactly 82, restoring the file byte-for-byte). The render strips the marker LINES but leaves the surrounding blanks, so the `.claude` / `.cursor` / `.opencode` command mirrors get doubled blank lines AND the single `> [!CAUTION]` execution-protocol blockquote is split into three separate blockquotes - only the first keeps the CAUTION admonition. `.claude/` etc are in `.prettierignore`, so nothing downstream cleans it up. Separately, under two-digit steps (`10.`) the step body silently escapes its list item.\n- **Root cause:** Two independent prettier-markdown behaviours, split by marker indent. **(1) Top-level markers (indent 0, 158 of them):** prettier separates a block-level HTML node from an adjacent blockquote with a blank line and reverts any attempt to close the gap. NOT author style - unremovable at source. Exception: an html node directly after another html node on the very next line keeps its adjacency, which is why `github end` + `linear start` are the one pair that never gets separated. **(2) Indented markers (inside list items):** prettier PRESERVES whatever is there; blanks are author-written. But looseness is per-item and contagious - a list item is loose if it contains a blank line OR is followed by one, and prettier then propagates blank lines to EVERY block boundary inside that item. So ONE blank between step 9 and step 10 (nothing to do with markers) explodes blanks around every marker inside step 9. **(3) Escaped two-digit steps:** when a step number crosses `9.` -> `10.` the required content indent goes 3 -> 4. Body left at indent 3 is no longer part of the item; prettier prints the AST it actually parsed, dedenting the body to column 0 and stranding the `<!-- end -->` markers at indent 3. Step 10's body is not inside step 10 and the ordered list fragments.\n- **Fix or rule:** Do NOT try to de-blank top-level markers at source - prettier reverts it; that damage can only be fixed render-side (collapse orphaned blanks when stripping a marker line). DO tighten indented markers: drop blanks inside marker-bearing list items AND the blanks BETWEEN their numbered steps (a tight list still renders each step on its own numbered line - this is not a wall of text). Gate any such sweep on an AST diff that normalises `spread`/`loose` away and compares everything else - blank-line edits can silently merge paragraphs. Two traps when automating: a body-boundary scan must be FENCE-AWARE (a `### heading` inside a ```comment block will otherwise terminate the scan mid-fence and corrupt the fence), and a marker predicate must match markers that sit AFTER a list bullet (`9. <!-- bkit:... -->`), not just at line start - missing that leaves the item loose and prettier re-adds everything. Applied 2026-07-15: indented blank-adjacent markers 124 -> 42, 143 blank lines removed, 6 escaped two-digit steps in `bkit-build.md` re-indented 3 -> 4; content verified identical (every text / inline-code / fenced-block / marker value, in document order) across all 8 files; 1 blank deliberately kept in `bkit-design.md` where removal merged a paragraph into a nested list.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent\n- **Related:** `.bkit/core/workflows/*.md` (source of the `.claude`/`.cursor`/`.opencode` command mirrors); `.prettierignore` managed block; render-side blank-collapse fix still OPEN (the 158 top-level markers + the CAUTION split).
    rootCause: Two independent prettier-markdown behaviours, split by marker indent. **(1) Top-level markers (indent 0, 158 of them):** prettier separates a block-level HTML node from an adjacent blockquote with a blank line and reverts any attempt to close the gap. NOT author style - unremovable at source. Exception: an html node directly after another html node on the very next line keeps its adjacency, which is why `github end` + `linear start` are the one pair that never gets separated. **(2) Indented markers (inside list items):** prettier PRESERVES whatever is there; blanks are author-written. But looseness is per-item and contagious - a list item is loose if it contains a blank line OR is followed by one, and prettier then propagates blank lines to EVERY block boundary inside that item. So ONE blank between step 9 and step 10 (nothing to do with markers) explodes blanks around every marker inside step 9. **(3) Escaped two-digit steps:** when a step number crosses `9.` -> `10.` the required content indent goes 3 -> 4. Body left at indent 3 is no longer part of the item; prettier prints the AST it actually parsed, dedenting the body to column 0 and stranding the `<!-- end -->` markers at indent 3. Step 10's body is not inside step 10 and the ordered list fragments.
    remediation: Do NOT try to de-blank top-level markers at source - prettier reverts it; that damage can only be fixed render-side (collapse orphaned blanks when stripping a marker line). DO tighten indented markers: drop blanks inside marker-bearing list items AND the blanks BETWEEN their numbered steps (a tight list still renders each step on its own numbered line - this is not a wall of text). Gate any such sweep on an AST diff that normalises `spread`/`loose` away and compares everything else - blank-line edits can silently merge paragraphs. Two traps when automating: a body-boundary scan must be FENCE-AWARE (a `### heading` inside a ```comment block will otherwise terminate the scan mid-fence and corrupt the fence), and a marker predicate must match markers that sit AFTER a list bullet (`9. <!-- bkit:... -->`), not just at line start - missing that leaves the item loose and prettier re-adds everything. Applied 2026-07-15: indented blank-adjacent markers 124 -> 42, 143 blank lines removed, 6 escaped two-digit steps in `bkit-build.md` re-indented 3 -> 4; content verified identical (every text / inline-code / fenced-block / marker value, in document order) across all 8 files; 1 blank deliberately kept in `bkit-design.md` where removal merged a paragraph into a nested list.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712689
    firstTs: 1783235804566
    updates: 3
    kind: knowledge
    key: kn-5-parseint-returns-nan-guard-version-file-reads
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-5
      - BAR-141
      - .bkit/core/engine/checks/before/version.ts` (`detectBkitVersionMajorDowngrade`)
    summary: `parseInt("")` returns NaN — guard version file reads
    description: - **Category:** backend\n- **Symptom:** A zero-byte or whitespace-only `.bkit/version` causes `detectBkitVersionMajorDowngrade` to emit a misleading advisory containing `"NaN"` in the detect text.\n- **Root cause:** `parseInt("", 10) === NaN`; `NaN <= installingMajor` evaluates to `false`, so the `return null` guard is skipped and the advisory is emitted with a `NaN` major.\n- **Fix or rule:** After trimming, guard with `if (!onDisk) return null;` before calling `parseInt`. Follow with `Number.isNaN(onDiskMajor)` check for any further NaN-producing inputs. Apply the same defence to any version-parsing that reads arbitrary on-disk files.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-141, `.bkit/core/engine/checks/before/version.ts` (`detectBkitVersionMajorDowngrade`)
    rootCause: `parseInt("", 10) === NaN`; `NaN <= installingMajor` evaluates to `false`, so the `return null` guard is skipped and the advisory is emitted with a `NaN` major.
    remediation: After trimming, guard with `if (!onDisk) return null;` before calling `parseInt`. Follow with `Number.isNaN(onDiskMajor)` check for any further NaN-producing inputs. Apply the same defence to any version-parsing that reads arbitrary on-disk files.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712690
    firstTs: 1783235804567
    updates: 3
    kind: knowledge
    key: kn-6-use-execfilesync-over-execsync-when-the-argument-comes-from
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-6
      - BAR-141
      - docs/security.md § Shell Injection
    summary: Use execFileSync over execSync when the argument comes from a variable
    description: - **Category:** security\n- **Symptom:** `execSync(\\`vercel env ls ${env}\\`)` passes type-checked TypeScript, but at runtime nothing prevents shell metacharacters from a future refactor or JS caller from executing unintended commands.\n- **Root cause:** `execSync` with a template string passes the full command to the shell; shell metacharacter interpretation applies. Even a TypeScript union type (`"preview" | "production"`) is erased at runtime.\n- **Fix or rule:** Use `execFileSync("vercel", ["env", "ls", env])` to bypass shell interpretation entirely. Add a runtime guard (`if (env !== "preview" && env !== "production") return "unknown"`) for defence in depth. Apply to all `execSync` calls that interpolate any variable, even TypeScript-typed ones.\n- **Type:** pattern\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-141, `docs/security.md` § Shell Injection
    rootCause: `execSync` with a template string passes the full command to the shell; shell metacharacter interpretation applies. Even a TypeScript union type (`"preview" | "production"`) is erased at runtime.
    remediation: Use `execFileSync("vercel", ["env", "ls", env])` to bypass shell interpretation entirely. Add a runtime guard (`if (env !== "preview" && env !== "production") return "unknown"`) for defence in depth. Apply to all `execSync` calls that interpolate any variable, even TypeScript-typed ones.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712692
    firstTs: 1783235804569
    updates: 5
    kind: knowledge
    key: kn-8-tier-2-deep-merge-via-bkit-envelope-is-canonical-for-o
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-8
      - kn-17-deep-containment-is-canonical-for-ownership-mixed-json
      - .bkit/core/engine/install/write.ts
      - .bkit/core/engine/install/modules/claude.ts (reconcileMcpJson)
      - ef1f09a7
    summary: Ownership-mixed JSON is Tier-2 deep containment (MCP configs: bkit's tracker entry only) — never Tier-1 full-overwrite
    description: - **Category:** agentic\n- **Rule:** JSON files holding both bkit-owned and consumer-owned keys (`.claude/settings.json`, `.cursor/hooks.json`, …) are Tier 2, written via deep containment — `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`. The template JSON tree is bkit's scope; consumer keys outside it are never touched. Never write these files as Tier-1 full-overwrite. Exception: MCP configs (`.mcp.json`, `.cursor/mcp.json`) — bkit owns only its tracker entry under `mcpServers`; `reconcileMcpJson` (`.bkit/core/engine/install/modules/index.ts`) resets that entry and keeps every other server and its order.\n- **Detail:** `kn-17-deep-containment-is-canonical-for-ownership-mixed-json`.\n- **Type:** rule\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** `.bkit/core/engine/install/write.ts`, `.bkit/shared/.claude/settings.json`, `.bkit/shared/.cursor/hooks.json`
    rootCause: Tier-1 full-overwrite replaces the whole file, so consumer-added keys in an ownership-mixed JSON file are lost on every install and upgrade.
    remediation: Register ownership-mixed JSON as Tier 2 and write it with `writeTier2JsonContained`; never Tier-1. MCP configs go through `reconcileMcpJson`, which owns only bkit's tracker entry under `mcpServers`.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712692
    firstTs: 1783235804570
    updates: 4
    kind: knowledge
    key: kn-9-bkit-version-migration-reads-must-use-readbkitversion-pin
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-9
      - BAR-131
      - .bkit/core/engine/install/version-file.ts
    summary: Read `.bkit/version` via `readBkitVersion().pinnedVersion` — never raw `readFileSync().trim()`
    description: - **Category:** agentic\n- **Rule:** `.bkit/version` is JSON (`pinnedVersion` + `canonicalHashes`). A raw `readFileSync(...).trim()` yields the whole JSON blob, and a semver comparison on it (`semverLte`) silently returns false. Read it via `readBkitVersion(path).pinnedVersion` (or `parseBkitVersion(content).pinnedVersion`) in `.bkit/core/engine/install/version-file.ts` — it parses JSON, falls back to plain-text semver, and returns null for absent or empty files.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-131, `.bkit/core/engine/install/version-file.ts` (`readBkitVersion`, `parseBkitVersion`)
    rootCause: The version file is JSON; treating its raw contents as a semver string makes every comparison silently false.
    remediation: Always read `.bkit/version` via `readBkitVersion(path).pinnedVersion` or `parseBkitVersion(content).pinnedVersion`; never raw `readFileSync(...).trim()`.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712693
    firstTs: 1783235804552
    updates: 4
    kind: knowledge
    key: kn-core-1-github-mcp-gh-401-immediately-after-token-rotation
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/engine/checks/before/env.ts
      - .mcp.json
      - KN-CORE-1
      - docs/deployments.md
    summary: GitHub MCP / `gh` 401 immediately after token rotation
    description: - **Category:** integrations\n- **Symptom:** 401 from the GitHub MCP server or `gh` despite a freshly-rotated, valid, correctly-scoped PAT in `.bkit/.env`.\n- **Root cause:** the MCP server captures `BKIT_GH_TOKEN` at process launch, so a mid-session rotation leaves it holding the dead token. Non-interactive shells also miss direnv (`.envrc` re-sources only on interactive prompt/cd), so the shell keeps a stale exported value. For `gh` specifically, an exported `GH_TOKEN` (legacy or manual) overrides the keyring — see KN-CORE-8.\n- **Fix or rule:** restart/reload the MCP server after rotating the token; for one-off CLI prefix `direnv exec . gh …`. Confirm the live `BKIT_GH_TOKEN` matches `.bkit/.env` before chasing PAT scopes/approval.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** human\n- **Related:** #137
    rootCause: the MCP server captures `BKIT_GH_TOKEN` at process launch, so a mid-session rotation leaves it holding the dead token. Non-interactive shells also miss direnv (`.envrc` re-sources only on interactive prompt/cd), so the shell keeps a stale exported value. For `gh` specifically, an exported `GH_TOKEN` (legacy or manual) overrides the keyring — see KN-CORE-8.
    remediation: restart/reload the MCP server after rotating the token; for one-off CLI prefix `direnv exec . gh …`. Confirm the live `BKIT_GH_TOKEN` matches `.bkit/.env` before chasing PAT scopes/approval.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712694
    firstTs: 1783235804561
    updates: 5
    kind: knowledge
    key: kn-core-10-mend-hosted-renovate-ooms-on-the-3-gb-microvm-offer-a-self
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-CORE-10
      - #308
      - docs/deployments.md § Dependency updaters
      - .bkit/templates/.github/workflows/bkit-renovate.yml
      - .bkit/templates/.github/renovate.json5
      - ad757921
    summary: Mend hosted Renovate OOMs on the 3 GB microvm — copy the self-hosted `bkit-renovate.yml` example onto `ubuntu-latest`
    description: - **Symptom:** Every Mend-hosted Renovate job on a large pnpm-11 monorepo fails `kernel-out-of-memory` (3.0/3.0 GB) during `pnpm update --lockfile-only`, blocking all dependency PRs; the worker-cap + Renovate-side `minimumReleaseAge` (KN-41) mitigate but do not guarantee headroom as the graph grows.\n- **Related:** KN-41, KN-CORE-3, KN-CORE-5, KN-CORE-8, #308, #123, #325, `docs/deployments.md` § Dependency updaters
    rootCause: Mend Community Cloud runs Renovate in a fixed ~3 GB hosted microvm; pnpm-11 lockfile resolution + release-age metadata for a large graph exceeds physical RAM. The constraint is runner size, not config — CI / Vercel (>> 3 GB) never OOM.
    remediation: Copy `.bkit/templates/.github/workflows/bkit-renovate.yml` (renovatebot/github-action at a pinned SHA, `ubuntu-latest` ~16 GB) and own it — bkit installs no updater; edit `runs-on` in the copy. It reuses the same `renovate.json5`. Correctness points (`docs/deployments.md` § Dependency updaters): (1) platform auth is a repo secret `BKIT_GH_TOKEN` (fine-grained PAT: Contents / Pull requests / Workflows / Commit statuses / Issues read-write, Dependabot alerts read), NEVER `GITHUB_TOKEN` (its PRs do not trigger CI, so required checks and automerge never fire); (2) the daily cron wakes the bot while `renovate.json5` `schedule` gates normal PRs and `osvVulnerabilityAlerts` bypasses both — never narrow the cron to weekly; (3) suspend the Mend App for the repo (GitHub UI, no `gh api`) or both open `renovate/*` PRs — nothing detects this for you; (4) keep your copied `bkit-renovate.yml` OUT of `ignorePaths` so its own action pins refresh; (5) repo settings: Dependency graph + Dependabot alerts ON, Dependabot security + version updates OFF; (6) org-owned tokens cannot read the owner email — set the Actions variable `RENOVATE_GIT_AUTHOR`. OOM mitigations stay as they are.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712695
    firstTs: 1783235804554
    updates: 3
    kind: knowledge
    key: kn-core-3-github-apps-ci-integrations-read-config-from-the-default-b
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-CORE-3
      - docs/deployments.md § Dependency updaters
      - .bkit/templates/.github/renovate.json5
      - .bkit/src/bkit-modules.ts (TEMPLATE_EXACT)
      - .bkit/core/engine/cli.test.ts (--dependency= is an unknown flag)
      - ad757921
    summary: GitHub Apps & CI integrations read config from the DEFAULT branch — land config on `main` before activating
    description: A newly added integration config (`renovate.json5`, `dependabot.yml`, a branch-protection-scoped check) appears inert, or the App's onboarding PR opens against the wrong base / ungrouped, because the file was committed on a feature or integration branch but not yet merged to the default branch.
    rootCause: GitHub Apps and most CI integrations resolve their configuration from the repository's DEFAULT branch at install/scan time, not from the branch where the file was committed. bkit consumers gate the default branch to PRs-from-integration-branch-only, so the config must travel through to the default branch before the integration can see it. Activating the App first makes it scan a branch that has no config yet.
    remediation: Copy the updater example (`.bkit/templates/.github/renovate.json5` or `.bkit/templates/.github/dependabot.yml`) and own it — bkit installs neither. Land it on the default branch FIRST (integration branch → default), THEN install the Renovate App at https://github.com/apps/renovate (no `gh api` equivalent). Same ordering for Dependabot and any default-branch-scoped integration. Renovate keeps reading config from the default branch for ongoing edits too: the example's `useBaseBranchConfig: "merge"` honours `dev`-side edits for dev-targeted runs, but that option is itself read from the default branch and needs one merge there first. Rule: `docs/deployments.md` § Dependency updaters.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712696
    firstTs: 1783235804555
    updates: 3
    kind: knowledge
    key: kn-core-4-pnpm-update-cbartens-bkit-narrows-the-manifest-range-to-a
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-CORE-4
      - README.md
      - .bkit/install.md § Upgrade
      - .bkit/core/engine/commands/install/upgrade.ts (planSelfBump, self-bump pnpm add)
    summary: Upgrade bkit with `bkit upgrade --latest`, never `pnpm update @cbartens/bkit` — a caret `^X.Y.Z` specifier is the expected result, not a narrowing
    description: - **Category:** infra\n- **Symptom:** After a package-manager bump, `package.json` reads `"@cbartens/bkit": "^X.Y.Z"` at the new version and an agent tries to restore a broader range, or a bare `pnpm update` / `pnpm add` leaves managed files stale.\n- **Root cause:** `bkit upgrade --latest` bumps by running `pnpm add -D @cbartens/bkit@<target>` (`-w` in a pnpm workspace root) and then re-renders through the new binary (`.bkit/core/engine/commands/install/upgrade.ts:593-598`); pnpm saves that as a caret range, which still admits every later release of the same major. A bump through pnpm alone refreshes the package without resyncing managed files (`.bkit/install.md` § Upgrade).\n- **Fix or rule:** Upgrade with `bkit upgrade --latest` (or `--to=<version>`). Leave the caret specifier pnpm writes; do not hand-restore a broader range. Never stop at `pnpm add` / `pnpm update`.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** human\n- **Related:** `package.json`, `pnpm-lock.yaml`, `.bkit/install.md` § Upgrade
    rootCause: `bkit upgrade --latest` runs `pnpm add -D @cbartens/bkit@<target>`, which saves a caret range at the new version; that range still admits later releases of the same major. A pnpm-only bump skips the managed-file resync.
    remediation: Upgrade with `bkit upgrade --latest` (or `--to=<version>`); keep the caret specifier pnpm writes; never stop at `pnpm add` / `pnpm update` alone.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712697
    firstTs: 1783235804557
    updates: 3
    kind: knowledge
    key: kn-core-6-renovate-s-hosted-lockfile-regen-ignores-pnpm-overrides
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - KN-CORE-6
      - docs/deployments.md § Dependency updaters
      - .bkit/templates/.github/renovate.json5
      - .bkit/core/engine/audits/templates/templates-content.test.ts (no renovate-local preset)
      - ad757921
    summary: Renovate's hosted lockfile regen ignores `pnpm.overrides` — fence overridden packages in your own `renovate.json5`
    description: A package pinned in root `pnpm.overrides` gets its locked version rewritten by Renovate on an eligible bump while the override stays in `package.json`. The resulting `pnpm-lock.yaml` is inconsistent → CI fails `pnpm install --frozen-lockfile` with `ERR_PNPM_OUTDATED_LOCKFILE … doesn't satisfy range`, `automerge` never fires, and Renovate keeps recreating/rebasing the branch, clobbering any manually-corrected lockfile pushed to it.
    rootCause: Renovate's hosted lockfile regeneration does NOT reconcile the bumped version against `pnpm.overrides` (local `pnpm` does). Any `pnpm.overrides`-pinned package can hit it. The fence is repo-specific, so it belongs in the consumer's own Renovate config, never in bkit's shipped example.
    remediation: Add `{ matchPackageNames: ["<pkg>"], enabled: false }` to `packageRules` in your own `.github/renovate.json5` (copied from `.bkit/templates/.github/renovate.json5`; the copy is the whole config — no local preset). Land it on the default branch; Renovate reads config from there. Rule: `docs/deployments.md` § Dependency updaters (Fence a `pnpm.overrides` pin).
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712698
    firstTs: 1783235804559
    updates: 4
    kind: knowledge
    key: kn-core-8-gh-token-in-shell-overrides-gh-auth-login-keyring
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/engine/checks/before/env.ts
      - .mcp.json
      - KN-CORE-8
      - docs/deployments.md
    summary: `GH_TOKEN` in shell overrides `gh auth login` keyring
    description: - **Category:** integrations\n- **Symptom:** Agent or human reports "`GH_TOKEN` env var is overriding the keyring token which has proper repo scopes"; `gh` behaves differently from `gh auth status` expectations.\n- **Root cause:** `gh` checks `GH_TOKEN` / `GITHUB_TOKEN` before the OS keyring. bkit historically exported `GH_TOKEN` from `.bkit/.env` for both MCP and CLI — direnv put a fine-grained PAT in the shell and shadowed `gh auth login`.\n- **Fix or rule:** Use `BKIT_GH_TOKEN` in `.bkit/.env` for the GitHub MCP server only (`Authorization: Bearer ${BKIT_GH_TOKEN}` in `.mcp.json`). Use `gh auth login` for the CLI locally — do not export `GH_TOKEN` from `.bkit/.env`. Cloud dashboards: set `BKIT_GH_TOKEN` for MCP; authenticate `gh` via setup/bootstrap (`gh auth login --with-token`) or cloud-only `GH_TOKEN` if headless CLI requires it. CI keeps `GH_TOKEN: ${{ github.token }}` in workflow steps (unchanged).\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** human\n- **Related:** #287, KN-CORE-1, `.bkit/.env.example`, `.mcp.json`
    rootCause: `gh` checks `GH_TOKEN` / `GITHUB_TOKEN` before the OS keyring. bkit historically exported `GH_TOKEN` from `.bkit/.env` for both MCP and CLI — direnv put a fine-grained PAT in the shell and shadowed `gh auth login`.
    remediation: Use `BKIT_GH_TOKEN` in `.bkit/.env` for the GitHub MCP server only (`Authorization: Bearer ${BKIT_GH_TOKEN}` in `.mcp.json`). Use `gh auth login` for the CLI locally — do not export `GH_TOKEN` from `.bkit/.env`. Cloud dashboards: set `BKIT_GH_TOKEN` for MCP; authenticate `gh` via setup/bootstrap (`gh auth login --with-token`) or cloud-only `GH_TOKEN` if headless CLI requires it. CI keeps `GH_TOKEN: ${{ github.token }}` in workflow steps (unchanged).
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712705
    firstTs: 1789002675154
    updates: 2
    kind: knowledge
    key: project-permissions-allow-is-trust-gated-and-cloud-never-shows-the-dialog
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/engine/install/cloud-env.ts
      - .bkit/shared/.claude/bkit-cloud.md
      - .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
      - .bkit/cloud.md
      - .bkit/workflows.md
    summary: Every permissions.allow row in .claude/settings.json was inert in cloud sessions because Claude Code applies allow rules only after a workspace trust dialog that a -p/SDK session never shows
    description: A cloud /bkit-debug run prompted once per Bash call and stalled at the fetch-context step. The whole Claude permission strategy was one blanket Bash(*) allow row, and it was doing nothing: allow rules and additionalDirectories GRANT capability, so Claude Code holds them until the workspace trust dialog is accepted, and it never shows that dialog in a claude -p or SDK session. deny and ask were unaffected, which is why destructive-op gating still looked healthy. The only signal was one stderr line ('Ignoring 32 permissions.allow entries from .claude/settings.json: this workspace has not been trusted') that no cloud session surfaces, so the config read as configured and did nothing. Verified in a cloud container on Claude Code 2.1.265: flipping the key produced empty stderr and all 32 entries applied.
    rootCause: bkit configured permissions only in the repo and assumed repo config was sufficient everywhere. Nothing in the cloud path ever set projects[<repo root>].hasTrustDialogAccepted, and no gate or test asserted that the shipped allow list was in effect at runtime rather than merely present on disk. Committing the config could never have fixed it: a git-tracked .claude/settings.local.json is treated as repository-supplied and held behind the same gate.
    remediation: The generated cloud setup script now writes projects[<repo path>].hasTrustDialogAccepted into ~/.claude.json via a jq merge, placed after the jq install. That is the only reliable point: it runs as root, pre-clone, pre-Claude, and is snapshotted, whereas settings resolve before SessionStart and .claude/ is a protected path an in-session write cannot take. The container clone path is an observation rather than a contract, so .claude/hooks/bkit-cloud-bootstrap.sh re-checks the discovered git root each session and warns loudly on mismatch. It diagnoses only and does not write: a SessionStart hook that grants workspace trust on any path it discovers is broader capability than the fix needs, and it could not help the current session anyway. A jq probe on the same key is in the cloud verify step.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712707
    firstTs: 1787732714368
    updates: 2
    kind: knowledge
    key: slash-command-arg-expansion-clobbers-awk-dollar-zero
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - .bkit/core/workflows/bkit-plan.md
      - .bkit/core/workflows/bkit-debug.md
      - .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts
      - .bkit/workflows.md
    summary: Slash-command argument substitution rewrites $0 inside workflow bash before the model reads it, turning awk programs into syntax errors that fail silently
    description: Invoking /bkit-plan with an issue argument replaced every literal $0 in the rendered command body with that argument. The file on disk was correct; the corruption is host-side argument expansion, where $N is documented shorthand for $ARGUMENTS[N], zero-based. The clobbered ledger scan in bkit-plan.md wrote None. to related-deferrals.md while docs/deferrals.jsonl held 16 matching rows.
    rootCause: awk field references and the host placeholder syntax share the $-digit token, and the call site M=$(awk ...) discards awk's exit status, so the dead program produced an empty capture that read as no matches. $1 to $9 carried the same latent hazard: an index with no matching argument is left unchanged, so awk '{print $2}' survived one-argument invocations and would break on three.
    remediation: Rewrite every awk field reference in .bkit/core/workflows/*.md as $(N) — POSIX, identical behaviour, no $-digit sequence for any host to rewrite. The host's backslash escape was rejected: it is Claude-Code-specific and would render verbatim into .cursor/commands/ and .opencode/commands/. Gated by bkit-slash-arg-expansion.test.ts, which bans $0-$9 and $ARGUMENTS across the workflow corpus. Scope excludes .bkit/scripts/*.sh and .github/workflows/*.yml, which execute as files and whose $1 is a real positional parameter with no $(N) equivalent.
    status: ACTIVE
  -
    schema: 2
    ts: 1791974712708
    firstTs: 1787751967053
    updates: 3
    kind: knowledge
    key: workflow-bash-blocks-not-guaranteed-bash-shell-word-splitting-glob-abort
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - #446
      - .bkit/core/engine/commands/workflow/ledgers.ts
      - .bkit/core/engine/commands/workflow/ledgers.test.ts
      - .bkit/core/workflows/bkit-ship.md
      - .agents/rules.md
      - .bkit/workflows.md § Workflow commands
    summary: Workflow bookkeeping staging built its pathspec with shell word-splitting and an ls glob that aborts under zsh, silently dropping ledgers and swallowing a failed git add into a false success
    description: The host shell for .bkit/core/workflows/*.md fenced bash blocks is not guaranteed to be bash -- confirmed zsh (5.9) on stock macOS Claude Code, $0=/bin/zsh, BASH_VERSION unset. BOOK_PATHS was built with unquoted $BOOK_PATHS interpolation (word-splits differently per shell) and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` sweep whose glob ABORTS under zsh when a component matches nothing, dropping the whole sweep silently in a fresh consumer repo (bash just passes the unmatched literal pattern through). Nothing in these blocks sets `set -e`, so a failed `git add` (exit 128, e.g. a locked index) fell through the subsequent `git diff --cached --quiet` check into `no bookkeeping delta to record -- nothing committed, nothing pushed`: a loud failure disguised as a legitimate no-op.
    rootCause: Two independent host-shell dependencies stacked: (1) unquoted variable interpolation for the pathspec, word-split differently per shell and unsafe with paths containing spaces; (2) an `ls a/*/b` glob sweep, which bash passes through unmatched but zsh aborts. Neither failure path was distinguishable from success because the workflow blocks never check `git add`'s own exit code before concluding there was nothing to commit.
    remediation: Bookkeeping stage/commit routes through `bkit ledgers commit` (`.bkit/core/engine/commands/workflow/ledgers.ts`), a Node command, so the host shell never matters. It builds the pathspec with `git ls-files -z --cached --others --exclude-standard` against quoted globs (git does the matching, so an unmatched glob is empty output, never an abort) and stages/commits via `--pathspec-from-file --pathspec-file-nul` instead of a re-interpolated string. `git add` failures exit 4 (never swallowed), and an empty pathspec list refuses to reach `commit` (exit 6) -- `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index, which is a worse trap than the original bug. General rule: workflow bash blocks must not rely on shell word-splitting or unmatched-glob passthrough (.agents/rules.md § Workflow bash blocks); workflow files call no `.bkit/scripts/` script, logic beyond plain shell lives in a `bkit` command (.bkit/workflows.md § Workflow commands).
    status: ACTIVE
  -
    schema: 2
    ts: 1791975891640
    firstTs: 1784181388645
    updates: 2
    kind: knowledge
    key: local-pnpm-test-full-parallelism-integration-timeouts-flake
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      model: claude-opus-5-5
    references:
      - #58
      - 58-workflow-counters-plan-1.md
      - git show c9a58f73^:docs/plans/202607/logs/58-workflow-counters/build-plan-gaps-remediate-1-1-log.md
    summary: `pnpm test` at default vitest thread concurrency intermittently times out heavy integration suites (bkit-slop-type-suppression, bkit-check-opencode, bkit-upgrade) on resource-constrained machines; not a code regression
    rootCause: vitest defaults to CPU-count worker threads; several *.integration.test.ts files spawn real subprocesses (tsx, git, jq) with a 5s per-test timeout. Under full-suite parallel load on a constrained machine, those subprocess spawns intermittently exceed 5s and time out — the failures are non-deterministic and clear when concurrency is reduced.
    remediation: Before treating a `pnpm test` failure in one of these integration files as a real regression, re-run just that file in isolation (`npx vitest run <file>`) or the full suite with `--maxWorkers=2`; if it passes there, it is this flake, not a defect in the change under review. Not fixed at the infra level here (no vitest pool/timeout config change) — that is a shared-infra decision out of scope for a single gap-remediation task.
    type: gotcha
    confidence: high
    severity: normal
    scope: bkit-repo
    source: agent
  -
    schema: 2
    ts: 1791975891643
    firstTs: 0
    updates: 5
    kind: knowledge
    key: 384-bats-tmpdir-collision-when-running-multiple-bats-files-in-one-invocation
    repo: cbartens/bkit
    bkit:
      version: 5.1.0
    by:
      workflow: utility
      step: manual
      model: claude-opus-5-5
    references:
      - "384"
      - git show c9a58f73^:docs/plans/202607/logs/384-ship-bookkeeping/build-plan-execute-3-log.md
      - tests/ship-failure-path.bats
      - tests/ship-gate.bats
    summary: Running multiple bats files in one `bats tests/a.bats tests/b.bats ...` invocation intermittently fails with `Failed to create BATS_TEST_TMPDIR1: ... File exists` on macOS — run each file in its own invocation, not as a single multi-file arg
    rootCause: bats reuses BATS_RUN_TMPDIR across files in a multi-file invocation and the per-test TMPDIR1 numbering collides when test indices overlap across files (the mktemp mkdir hits an already-existing dir). On stock macOS this surfaces as a `mkdir: ... File exists / Failed to create BATS_TEST_TMPDIR1` storm and a final `Executed N instead of expected M tests`, exiting non-zero even though every individual test passed when the file ran alone.
    remediation: Invoke one bats file per call (e.g. `bats tests/ship-gate.bats`, then `bats tests/ship-failure-path.bats`) for the seam-verification prelude and any per-file gate check. `pnpm bkit:test:bats` (`bats tests/*.bats`, the glob form) is fine in CI on Linux; the collision is macOS-local. This is a test-harness portability quirk, not a regression in the script under test — confirm by re-running the single failing file in isolation.
    type: gotcha
    confidence: high
    severity: low
    scope: bkit-repo
    source: agent
  -
    schema: 2
    ts: 1792366029931
    firstTs: 1792366029931
    updates: 1
    kind: knowledge
    key: 586-spawnsync-enobufs-can-report-exit-0
    repo: cbartens/bkit
    bkit:
      version: 5.2.4
    by:
      workflow: utility
      step: manual
      model: claude-opus-5-5
    references:
      - "586"
      - .bkit/core/engine/commands/lib.ts
      - .bkit/core/engine/commands/workflow/ledgers.ts
      - "42202368"
    summary: spawnSync output past maxBuffer raises ENOBUFS, but status can still be 0
    rootCause: Node raises ENOBUFS when captured output passes maxBuffer and then SIGTERMs the child. If the child has already exited, status is its real exit code, often 0. Timing decides which: a 64 MiB+ probe exited 0 two runs in five on macOS and was SIGTERMed on Linux. A wrapper that reads only status reports cut-off output as success.
    remediation: Treat res.error as failure whatever res.status says: `res.error && status === 0 ? 1 : status` (runTool in .bkit/core/engine/commands/lib.ts, gitRaw in .bkit/core/engine/commands/workflow/ledgers.ts). Never infer success from status alone after a spawnSync with maxBuffer.
    status: ACTIVE
  -
    schema: 2
    ts: 1792366029936
    firstTs: 1792366029936
    updates: 1
    kind: knowledge
    key: 547-trivy-drops-dev-dependencies-by-default
    repo: cbartens/bkit
    bkit:
      version: 5.2.4
    by:
      workflow: utility
      step: manual
      model: claude-opus-5-5
    references:
      - "547"
      - .bkit/templates/.github/workflows/bkit-trivy.yml
      - .bkit/core/engine/audits/templates/templates-content.test.ts
    summary: Trivy fs skips npm / pnpm / yarn dev dependencies unless --include-dev-deps is set
    rootCause: Trivy treats dev dependencies as not shipped and drops them from JS lockfiles by default. A repo whose lockfile is mostly dev tooling scans zero packages and passes green: bkit read 0 packages without the flag and 193 with it.
    remediation: Keep --include-dev-deps in every trivy fs invocation (bkit-trivy.yml template asserts it in templates-content.test.ts). When checking a scanner run, confirm the package count is non-zero, not just the exit code.
    status: ACTIVE
  -
    schema: 2
    ts: 1792494735093
    firstTs: 1785322547769
    updates: 7
    kind: knowledge
    key: 380-build-debug-dev-write-is-a-fourth-staging-shape
    repo: cbartens/bkit
    bkit:
      version: 5.3.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - "380"
      - .bkit/core/engine/commands/workflow/roadmap.ts (mirror, appendFeature)
      - .bkit/core/engine/commands/workflow/roadmap.test.ts
      - .bkit/core/engine/commands/workflow/branches.ts (landDirect, buildClose, landPr)
      - .bkit/core/engine/commands/land.ts (pushToDev)
      - .bkit/core/engine/commands/workflow/ledgers.ts
      - .bkit/core/workflows/bkit-build.md
      - .bkit/core/workflows/bkit-debug.md
      - .bkit/core/workflows/bkit-ship.md
    summary: Roadmap close-hooks stage `.bkit/issues.jsonl` three different ways — assert each shape independently
    description: design/plan land through `bkit branches land`: the direct close appends the feature row (`appendFeature`) into the close commit it builds in a throwaway `.worktrees/_land-{FID}` off origin/dev and pushes as dev (`landDirect` / `buildClose` in `.bkit/core/engine/commands/workflow/branches.ts`); the PR close (dev push refused by the server) appends the row in the checkout holding the branch and commits it before the merge (`landPr`, same file). build/debug close-hooks run `bkit roadmap mirror --workflow=<build|debug> --fid=<FID>` (`mirror` in `.bkit/core/engine/commands/workflow/roadmap.ts`): append the row in the worktree, then land the same row on dev through the same throwaway origin/dev checkout (`pushToDev`, `.bkit/core/engine/commands/land.ts`), fail-open (skipped when the run's checkout is on dev; a refused push, dev moving before every attempt, or a failed fetch / checkout logs and continues). ship appends the SHIPPED row in the worktree (`bkit roadmap feature --root=<worktree> --workflow=ship --strict`, `.bkit/core/workflows/bkit-ship.md` Step 6) and stages it through `bkit ledgers commit`. A single assertion cannot cover all three shapes.
    rootCause: Workflows commit the roadmap artifacts through structurally different git operations; asserting one shape leaves the others unverified.
    remediation: When touching close-hook staging, assert each shape independently (design/plan `bkit branches land` direct or PR path, build/debug `bkit roadmap mirror`, ship `bkit roadmap feature` + `bkit ledgers commit`).
    status: ACTIVE
  -
    schema: 2
    ts: 1792494735094
    firstTs: 1784860278086
    updates: 4
    kind: knowledge
    key: never-interpolate-branch-name-into-double-quoted-trap-body
    repo: cbartens/bkit
    bkit:
      version: 5.3.0
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - "341"
      - .bkit/core/engine/commands/land.ts (pushToDev)
      - .bkit/core/engine/commands/lib.ts (git)
      - docs/security.md
    summary: git branch names may legally contain shell metacharacters ('$();&) per git check-ref-format; interpolating a captured branch name into a double-quoted/eval'd trap body is command injection at EXIT
    rootCause: The expand-now trap form `trap "git checkout '$VAR' ..." EXIT` (SC2064 disabled) re-parses the captured branch name as shell text when the trap fires, so a branch name carrying an embedded $(...) payload executes at process exit.
    remediation: Keep externally-influenced data out of shell text: pass branch names, PR titles and similar to git / gh as single argv entries from Node (`git(cwd, args)` in `.bkit/core/engine/commands/lib.ts`), never a shell-interpreted string (`docs/security.md` § Shell Injection). Workflow files carry no `trap`; clean-up that must run on every exit lives inside the `bkit` commands (`try` / `finally` in `.bkit/core/engine/commands/land.ts` `pushToDev`, which removes its throwaway checkout on every path). Where a shell trap is unavoidable, single-quote its body so variables resolve at fire time, never at install time.
    status: ACTIVE
  -
    schema: 2
    ts: 1792592049456
    firstTs: 1792592049456
    updates: 1
    kind: knowledge
    key: release-squash-body-skip-ci-blocks-main-ci-and-release
    repo: cbartens/bkit
    bkit:
      version: 5.5.0
    by:
      workflow: utility
      step: manual
    references:
      - KN-11
      - #648
      - #649
      - .claude/agents/utility-new-release.md step 10
      - .opencode/agents/utility-new-release.md step 10
    summary: A release squash merge whose message lists the dev commits carries their [skip ci] markers, so neither main CI nor the Release workflow on the tag starts
    rootCause: GitHub skips push-triggered workflows when the pushed commit message contains [skip ci] (or [ci skip], [no ci], [skip actions], [actions skip]) anywhere, body included. The repo squash default COMMIT_MESSAGES pasted every dev commit message into the release merge, 48 of them with [skip ci]. The push to main started no bkit-ci run, and the v5.5.0 tag on that commit started no Release run, so nothing published and no run failed to flag it.
    remediation: Squash merges take the PR title and body (squash_merge_commit_title=PR_TITLE, squash_merge_commit_message=PR_BODY) on cbartens/bkit, gether-life/app-gether-life and fcte-com-au/visitfrasercoast-com. utility-new-release step 10 stops before tagging when the main merge message carries a skip marker. A tag already on such a commit is fixed by re-cutting through a new release PR and moving the tag, never by re-pushing the tag on the same commit.
    status: ACTIVE
  -
    schema: 2
    ts: 1792718454116
    firstTs: 1792718454116
    updates: 1
    kind: knowledge
    key: tracker-true-block-between-group-and-false-block-breaks-none-render
    repo: cbartens/bkit
    bkit:
      version: 5.5.1
    by:
      workflow: build
      step: build-challenge-remediate
      subagent: bkit-build-challenge-remediate
      model: claude-sonnet-5-5
    summary: A standalone tracker true block placed between a github/linear/jira group and its false block makes the none render print a spurious No tracker connected stub
    rootCause: The tracker renderer pairs the github, linear and jira blocks with a false block only when the false block follows the group directly; anything between them leaves the group unpaired and it renders the NONE_STUB line under none, while the false block then renders as a separate standalone block.
    remediation: Order a Step 1 tracker region as github, linear, jira, false, then any standalone true block. After editing workflow sources, run the none render baselines (trackers.test.ts) and read the snapshot diff for a stray stub line.
    status: ACTIVE
  -
    schema: 2
    ts: 1792747332665
    firstTs: 1784081966652
    updates: 4
    kind: knowledge
    key: identity-gated-prune-destroys-fold-losers-truncated-friction-keys-collide
    repo: cbartens/bkit
    bkit:
      version: 5.5.1
    by:
      workflow: utility
      step: manual
      subagent: bkit-utility-update-knowledge
      model: claude-opus-5-5
    references:
      - "343"
      - "234"
      - scripts/harvest/ledgers.ts
      - .bkit/core/engine/ledgers/telemetry.ts (identity, VALID_KINDS)
      - docs/observability.md § [bkit-harvest] prefix
      - 8badea26
      - abe49983
      - "683"
    summary: A prune gated on identity destroys rows the dedup fold dropped — friction keys truncate to ~68 chars and collide, so two distinct entries share one identity and only one is ever stored
    description: Found while making bkit harvest MOVE consumer friction (#343). fold() is last-write-wins per identity(), so colliding rows collapse to ONE stored row. An identity-gated prune then deletes EVERY colliding row from the consumer while the store kept one — the loser exists nowhere. Reproduced against live consumer-a data: 'Plan Step 11: close-workflow STRAY guard rejects protocol-mandated docs/pending.md edit' (ts 1783944967776) and a different entry about docs/decisions.md + docs/pending.md edits truncate to the byte-identical key 'friction-plan-step-11-close-workflow-stray-guard-rejects-protocol-ma'; the first was destroyed. Harmless under the old copy-only harvest, fatal the moment harvest deletes. Second instance of the same shape: identity() has no default branch, so rows whose kind is outside VALID_KINDS all collide on undefined — live data has kind:'tool-failure' and kind:'agent-rework' rows in consumer-a friction, and the newer evicted the older from the store.
    rootCause: identity() is a lossy projection of a row (kind+repo+key, or ts when key is absent), and fold() treats an identity match as an upsert. Anything gating a DELETE on that projection deletes rows the projection cannot distinguish. Two independent sources of collision: (1) friction keys are truncated at write time, so distinct content yields identical keys; (2) identity() returns undefined for kinds outside VALID_KINDS, mapping every unknown-kind row onto a single fold slot.
    remediation: Gate any destructive drain on byte-for-byte row CONTENT read back off disk, never on identity, and keep a store of every DISTINCT row (content dedup), never of fold winners — `scripts/harvest/ledgers.ts` header invariants (the harvest, `pnpm harvest`). The same gate covers friction rows and the `chat` / `run` rows pruned from `.bkit/stats.jsonl`. A fold loser is then stored and safe to prune; consumer lines not in the store stay and are logged (`kept N line(s) not in the store`). `identity()` (`.bkit/core/engine/ledgers/telemetry.ts`) still has no branch for kinds outside VALID_KINDS — never gate a delete on it. General rule: an identity used for dedup/upsert is NOT safe as a delete gate.
    status: ACTIVE
  -
    schema: 3
    ts: 1793005661580
    firstTs: 1793005661580
    updates: 1
    kind: knowledge
    key: dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: openrouter/deepseek-v4.1-flash
    references:
      - .bkit/core/engine/audits/templates/templates.test.ts
      - .bkit/core/docs/templates/bkit-plan.md
      - docs/templates/bkit-plan.md
      - .bkit/core/.bkit/workflows.md
      - .bkit/workflows.md
      - .bkit/install.md
    summary: Editing a core template or a core `.bkit/` doc reds the unit gate on the dogfood-parity test until the repo's own `bkit install` re-renders the mirrors
    description: The unit tier holds the repo's own installed copies byte-equal to their sources: `.bkit/core/engine/audits/templates/templates.test.ts` asserts `docs/templates/bkit-plan.md` and every `docs/templates/bkit-audit-*.md` equal their `.bkit/core/docs/templates/*` source but for the managed-version stamp, and `bkit check`'s core pass writes the `.bkit/core/.bkit/*.md` sources into the root `.bkit/*.md` mirrors. So an edit to a `.bkit/core/docs/templates/*.md` or `.bkit/core/.bkit/*.md` file leaves the gate red until the mirrors move, and the same edit makes `bkit check` report N write(s) of drift. A bare `bkit install` is not the fix: it errors because at least one module flag is required.
    rootCause: `docs/templates/bkit-*.md` and the root `.bkit/*.md` reference docs are install OUTPUTS, not hand-kept files, but only the host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/skills/`, `.agents/plugins/bkit/`) are conventionally thought of as rendered; the dogfood template and reference-doc copies look like ordinary tracked markdown, so a source edit there reads as complete while its mirror is still stale.
    remediation: After editing any `.bkit/core/docs/templates/*.md` or `.bkit/core/.bkit/*.md` file, re-render the mirrors with the repo's own install — `pnpm bkit install --claude --cursor --codex --antigravity --opencode=<provider>` (every installed host; a bare `bkit install` errors) — then confirm `node dist/cli.js check` reports 0 write(s). NEVER hand-edit `docs/templates/bkit-*.md` or the root `.bkit/*.md` mirrors; the install owns them and would revert the edit. `.bkit/version` re-pins the re-rendered files' hashes in the same run, so commit it too.
    status: ACTIVE
  -
    schema: 3
    ts: 1793023059383
    firstTs: 1793023059383
    updates: 1
    kind: knowledge
    key: kn-hooks-sessionstart-stdout-is-one-json-document
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: openrouter/deepseek/deepseek-v4.1-flash
    references:
      - .bkit/core/.claude/hooks/bkit-preflight.sh
      - .bkit/core/hooks/preflight-rules.sh
      - .bkit/core/.cursor/hooks/bkit-preflight.sh
    summary: A Claude Code hook's stdout is one JSON document — a second top-level print discards both
    description: A SessionStart hook that prints JSON twice — once for the rules-read advisory, once for the Linear guard result — writes `{...}{...}`; the host parses stdout as a single JSON document, fails, and drops the whole output (advisory included) with no error and a zero exit.
    rootCause: Claude Code reads a hook's stdout as ONE JSON document. A second top-level print is not merged into the first; it makes the stream unparseable, so bkit's own output is lost too.
    remediation: Accumulate every context string through one helper (`emit_context`) and write the single document from an EXIT trap; a spliced part must call that helper, never `echo` / `printf` JSON itself.
    status: ACTIVE
  -
    schema: 3
    ts: 1793024922946
    firstTs: 1793024922946
    updates: 1
    kind: knowledge
    key: hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: deepseek/deepseek-v4.1-flash
    references:
      - "700"
      - docs/plans/202610/700-session-start-nudge-plan.md
      - .bkit/core/.opencode/plugin/bkit-rules.js
      - .bkit/core/engine/install/write.ts
    summary: A host driver below `// bkit:end` in an opencode plugin / Codex / Antigravity hook template is consumer-owned: `bkit install` and `bkit check` never carry a driver edit into an existing install
    description: `writeTier2` rewrites only the text between the marker pair. In `.bkit/core/.opencode/plugin/*.js` the host driver (e.g. `bkitRulesAfterV1` / `bkitRulesAfterV2`) sits BELOW `// bkit:end`, so editing that driver and re-running `bkit install --opencode=<provider>` reports `0 write(s)`, `bkit check` stays drift-clean, and the installed `.opencode/plugin/<name>.js` keeps the old driver. The whole template is written only when the destination is missing, or when the destination's out-of-block text hashes to a `RETIRED_DRIVER_HASHES` entry.
    rootCause: these hook templates are Tier-2 markered-text: everything outside the marker pair is treated as the consumer's own plugin code, so bkit must not clobber it, and only the retired-driver table may replace a whole file.
    remediation: After editing such a driver: delete the installed copy and re-run `bkit install --<host>` (the recovery path install's own warnings print), then confirm `bkit check` exits 0. To reach existing consumer installs, add the old out-of-block driver's sha256 to `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`.
  -
    schema: 3
    ts: 1793072007945
    firstTs: 1789019096142
    updates: 4
    kind: knowledge
    key: plan-line-anchors-are-basesha-relative-so-a-stale-plan-is-re-pointed-by-symbol-never-renumbered
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: deepseek-v4.1-flash
    references:
      - .bkit/core/engine/commands/workflow/branches.ts
      - .bkit/core/workflows/bkit-build.md (Step 5 — Plan Current)
      - #381
      - #454
      - 88638a42
      - #705
    summary: Plan file:line anchors are coordinates against the plan's own baseSha, and every sub-plan anchor additionally assumes its predecessors landed, so a stale plan is re-pointed by symbol and never renumbered
    description: A plan artifact's file:line anchors resolve against the baseSha in its bkit:anchor header, not against dev. Sub-plans carry a second implicit baseline on top: their anchors describe the tree their predecessor sub-plans leave behind, stated in the artifacts' own PRE-Task coordinate banners, so a sub-plan's numbers can be wrong against the current tree and right against the tree it will execute on. Mapping every anchor forward to HEAD converts a detectably stale plan into an undetectably wrong one. Bare backtick line refs compound it: they attach to a filename earlier in the sentence, frequently with unrelated paths in between, so nearest-preceding-path attribution silently reassigns them to the wrong file. Path and marker-vocabulary renames are the separable safe half, carrying no line semantics.
    rootCause: A plan is written against one tree and built against another. The anchor header (`bkit branches anchor-stamp`) records the baseline, and the only comparison against the current tree is build Step 5 — Plan Current (`bkit branches anchor-read --against=origin/dev`, then `@bkit-build-plan-current`), which runs when the build starts, not when the plan is edited. Sub-plan drift stays invisible because each sub-plan's numbers are correct relative to a predecessor state rather than to anything the reader can observe.
    remediation: Apply the mechanical renames in full across every artifact including the design and the parent plan, not only the sub-plans the drift was noticed in. Add a coordinate banner to each in the artifacts' existing PRE-Task idiom naming what was renamed, listing every cited file changed since the baseline, and instructing resolve-by-symbol-marker-or-heading. Leave the line numbers untouched and leave the anchor header's baseSha at its original value; it records what the plan was written against, and forging it forward tells the runtime that reads it the plan is current. Re-locate confirmed-dead anchors by their quoted prose rather than their number before editing at that position.
    status: ACTIVE
  -
    schema: 3
    ts: 1793103134789
    firstTs: 1793103134789
    updates: 1
    kind: knowledge
    key: workflow-reads-artifact-header-fields-after-steps-finish
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: openrouter/deepseek-v4.1-flash
    references:
      - .bkit/core/engine/audits/workflows/workflow-shape.test.ts
      - .bkit/core/engine/commands/workflow/steps.ts
      - .bkit/core/workflows/bkit-build.md
    summary: A workflow reads an artifact header's fields from `steps finish`'s `fields` output, so a verb that needs one runs in the sub-step after the finish, never before it
    description: - **Category:** tooling\n- **Symptom:** a workflow step that needs a subagent artifact's header field before the step's commit makes `workflow-shape.test.ts` fail with `<workflow> never reads a verdict outside `steps finish``.\n- **Root cause:** `bkit steps verdict` is barred from workflow files, and `steps finish` prints `fields` only once it has written the row and committed; a sub-step placed before the finish has no way to hold a declared field such as the verify artifact's task numbers.\n- **Fix or rule:** read the field from `steps finish`'s output and run the verb that consumes it in the sub-step after the finish; the edit it makes rides the next step's commit.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** low\n- **Scope:** bkit-repo\n- **Source:** agent
  -
    schema: 3
    ts: 1793140927438
    firstTs: 1793140927438
    updates: 1
    kind: knowledge
    key: scan-diff-removal-case-diffs-a-commit-not-the-branch
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: openrouter/deepseek-v4.1-flash
    references:
      - .bkit/core/engine/commands/workflow/branches.ts
      - .bkit/core/engine/commands/workflow/branches.test.ts
    summary: A removal-only case for `bkit branches scan-diff --disabled-tests` must diff a commit whose parent already holds the test file: against `origin/dev` a file the branch itself creates nets to a pure addition, so the deleted line never appears and the test false-greens
    description: - **Category:** tooling\n- **Symptom:** a `branches.test.ts` case asserting that a removed test-file line is (or is not) reported passes while the scanner still over-reports, and the same case fails for the wrong reason after a `--base` change.\n- **Root cause:** `--base=origin/dev` diffs the whole branch, so a test file added inside the branch shows as one `+` block with its final content; a line added in an earlier commit and deleted in a later one is net-absent from the diff and its removal branch never runs.\n- **Fix or rule:** give the fixture a commit holding the file first, then diff `--base=HEAD~1` (or a base that already carries the file) so the deletion appears as a `-` line; keep `origin/dev` for added-marker cases.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** low\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: Git's diff is per range, not per commit: a line that exists only between two commits of the range cancels out, so a removal-only assertion has nothing to read.
    remediation: Seed the file in an earlier commit and diff `--base=HEAD~1`, or land the file on `dev` before branching.
  -
    schema: 3
    ts: 1793148317642
    firstTs: 1793148317642
    updates: 1
    kind: knowledge
    key: workflow-ledgers-importing-tests-closes-a-steps-cycle
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: openrouter/deepseek-v4.1-flash-1017
    references:
      - .bkit/core/engine/commands/workflow/ledgers.ts
      - .bkit/core/engine/commands/workflow/plan-blocks.ts
      - .bkit/core/engine/commands/workflow/steps.ts
      - .bkit/core/engine/commands/workflow/tests.ts
    summary: A new `ledgers.ts` -> `tests.ts` import crashes every `bkit` invocation at startup with `ReferenceError: Cannot access 'EXIT_FOREIGN_PATH' before initialization`; `tsc` and the file's own tests stay green, so only a built CLI exposes it
    description: - **Category:** tooling\n- **Symptom:** after adding an import edge between two workflow command modules, `node dist/cli.js help` (and every other verb, `--version` included) dies while loading `dist/commands/workflow/steps.js` with `ReferenceError: Cannot access 'EXIT_FOREIGN_PATH' before initialization`; `pnpm build` passes and the touched test file passes.\n- **Root cause:** `steps.ts` imports `EXIT_FOREIGN_PATH` from `ledgers.ts` and `tests.ts` imports `writeStepRow` from `steps.ts`. An edge `ledgers.ts` -> `tests.ts` closes the cycle `ledgers -> tests -> steps -> ledgers`, so ESM evaluates `steps.js` first and its module-level `exitCodes` object reads the `const` before `ledgers.js` initialises it.\n- **Fix or rule:** never import `tests.js`, `steps.js` or `context.js` from `ledgers.ts`; a value two of them need (e.g. `NO_MARKERS_REASON`) lives in the leaf reader `plan-blocks.ts`, which imports nothing from the command layer. Verify with `pnpm build && node dist/cli.js help` — a cycle that type-checks is only visible on the built CLI.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: The workflow command modules are one import graph with a cycle already (steps -> ledgers, tests -> steps); any new edge into that graph reorders ESM evaluation and a module-level read of another module's `const` becomes a TDZ error at startup.
    remediation: Put shared constants and pure readers in a leaf module (`plan-blocks.ts`) and import the command modules only from the layer above them; after any new cross-module import, run the built CLI, not only `pnpm build` and vitest.
  -
    schema: 3
    ts: 1793151909872
    firstTs: 1793151909872
    updates: 1
    kind: knowledge
    key: matrix-row-count-prose-drifts-on-append
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: openrouter/deepseek-v4.1-flash-1017
    references:
      - docs/plans/202610/701-engine-work-build-plan.md
    summary: A plan's `Derived Test Matrix` row-count prose — the intro sentence's `rows N-M` range and the Verification Plan's "the N `Derived Test Matrix` rows" — is hand-written: `tests plan-check` proves every test-bearing task has a row but never checks the stated total, so appended rows leave both sentences stale
    description: - **Category:** docs\n- **Symptom:** after appending `Derived Test Matrix` rows to a plan, `node dist/cli.js tests plan-check --plan=...` exits 0 with `problems: []`, yet the table's intro sentence still ends its row range at the old last row and the Verification Plan still reads `the {old count} Derived Test Matrix rows`.\n- **Root cause:** the engine computes each row's `Task` mapping but not the prose count; both count sentences are authored text in the plan.\n- **Fix or rule:** when adding matrix rows, update the intro sentence's row range and the Verification Plan's row count in the same edit. Verify the total by counting table body rows between the `### Derived Test Matrix` heading and the next heading, minus the header and separator lines.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** low\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: The plan format carries the row-to-task mapping in the `Task` column (engine-checked) but its row-count prose in two hand-written sentences (not checked), so the two drift independently.
    remediation: Edit both count sentences whenever the matrix gains or loses rows; `tests plan-check` proves mapping only, not the stated total.
  -
    schema: 3
    ts: 1793258153184
    firstTs: 1793258153184
    updates: 1
    kind: knowledge
    key: journal-write-root-is-runs-own-book-root
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: claude-sonnet-5-5
    references:
      - .bkit/core/engine/commands/lib.ts
      - .bkit/core/engine/ledgers/journal.integration.test.ts
    summary: The engine-call / friction journal must write under the active run's own book root (the worktree), not repoRoot(cwd), which from .worktrees/{fid} resolves to the main checkout
    description: - **Category:** tooling\n- **Symptom:** journal rows land in the main checkout's .bkit/friction.jsonl and never ride the run's PR, so the run's completeness check reads an empty journal.\n- **Root cause:** repoRoot(cwd) from a .worktrees/{fid} checkout resolves to the main checkout, a different inode from the worktree that holds the run's status.jsonl.\n- **Fix or rule:** Resolve the write root from the directory that holds the run's status.jsonl; assert it with a real git worktree test (journal.integration.test.ts).\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: repoRoot(cwd) from a .worktrees/{fid} checkout resolves to the main checkout, a different inode from the worktree that holds the run's status.jsonl.
    remediation: Resolve the write root from the directory that holds the run's status.jsonl; assert it with a real git worktree test (journal.integration.test.ts).
  -
    schema: 3
    ts: 1793258153186
    firstTs: 1793258153186
    updates: 1
    kind: knowledge
    key: journal-step-fallback-noun-verb-mandatory
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-execute
      model: claude-sonnet-5-5
    references:
      - .bkit/core/engine/commands/lib.ts
    summary: A journaled friction row must always carry a non-empty by.step; when no step can be resolved the <noun>-<verb> fallback is mandatory
    description: - **Category:** tooling\n- **Symptom:** a friction row with an empty by.step is refused by the ledger validator and the row is lost.\n- **Root cause:** Step attribution is resolve-or-skip from the run's rows; commands run before any step row has nothing to resolve.\n- **Fix or rule:** Fall back to <noun>-<verb> as by.step on every path; never write an empty step.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: Step attribution is resolve-or-skip from the run's rows; commands run before any step row has nothing to resolve.
    remediation: Fall back to <noun>-<verb> as by.step on every path; never write an empty step.
  -
    schema: 3
    ts: 1793403674876
    firstTs: 1793403674876
    updates: 1
    kind: knowledge
    key: consumer-ci-step-gates-outnumber-job-gates
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/deployments.md § Commit-message force tags
    summary: Step-level readers of a CI plan value can far outnumber its job-level readers
    description: A consumer found 25 step-level readers of `web_affected` behind 4 job-level ones while widening that plan value.
    rootCause: A job-level `if:` alone starts the lane while every step inside it still reads the old gate, so the lane goes green having run nothing.
    remediation: Count the step-level readers before widening a shared plan value, and widen the job gate and the step gates together.
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674877
    firstTs: 1793403674877
    updates: 1
    kind: knowledge
    key: consumer-ci-marker-pregate-trailing-space-silent-noop
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/deployments.md § Commit-message force tags
    summary: A substring pre-gate on `[screenshots ` with a trailing space never matched a bare `[screenshots]`
    description: A consumer's screenshot step exited 0 with an empty plan, and the run went green having captured nothing.
    rootCause: The pre-gate matched the literal `[screenshots ` (trailing space), so a bare `[screenshots]` marker never reached the parser.
    remediation: Invoke the marker parser unconditionally and let it own every failure class, loudly, in the planner.
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674878
    firstTs: 1793403674878
    updates: 1
    kind: knowledge
    key: consumer-ci-dispatch-default-burns-build-quota
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/deployments.md § Commit-message force tags
    summary: A `workflow_dispatch` default forced metered native build lanes past their reuse gate
    description: A consumer ran 30 native builds against a $45/mo limit in one month.
    rootCause: Markers are inert on `workflow_dispatch`, and the dispatch default pushed both metered native build lanes past their reuse gate on every dispatch.
    remediation: Make inputs mandatory when the dispatch default is expensive: an input (default `false`) gates the lookup.
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674879
    firstTs: 1793403674879
    updates: 1
    kind: knowledge
    key: consumer-ci-bigger-runner-off-pole-zero-gain
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/deployments.md § Parallel test lanes (one lane per tier)
    summary: A bigger runner on a lane that is not the pole saves no wall-clock time
    description: A consumer measured a bigger E2E runner at +0.0 min while `@live` stayed the pole; it was worth ~7 min only after the `@live` gate was removed and E2E became the pole.
    rootCause: Wall-clock time is set by the slowest lane (the pole); speeding up a lane that waits on another changes nothing.
    remediation: Measure which lane is the pole first, buy a bigger runner only for the pole, and re-measure afterwards because the pole moves.
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674880
    firstTs: 1793403674880
    updates: 1
    kind: knowledge
    key: consumer-ci-fanout-auth-call-flood
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/deployments.md § Parallel test lanes (one lane per tier)
      - docs/testing.md § Concurrent invocations collide on disk, not just in the database
    summary: A per-navigation auth call under a 12-lane fan-out became 3,500 `GET /auth/v1/user` requests in 4 minutes
    description: The auth provider stalled, and the `@live` lane on a separate machine that shared it went red.
    rootCause: Fan-out multiplies every per-request call to a shared external service.
    remediation: Audit per-request calls to shared external services before widening the fan-out; verify locally first (JWKS) and call the service only when the local check cannot decide.
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674881
    firstTs: 1793403674881
    updates: 1
    kind: knowledge
    key: consumer-ci-expression-length-cap-prose-in-run
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/deployments.md § Workflow-file limits GitHub does not enforce visibly
    summary: ~4.6 KB of prose added to one E2E step crossed GitHub's undocumented expression-length cap
    description: CI stopped running on the consumer's branch for two hours: no `pull_request` runs, no checks and no API error. The consumer's guard fails at a margin of 20,000.
    rootCause: GitHub refuses to compile a block scalar containing `${{` over its cap, while the file stays valid YAML and passes `actionlint` and `@actions/workflow-parser`.
    remediation: Guard below the cap in the static lane: measure every block scalar containing `${{` and fail with a margin (e.g., 20,000).
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674882
    firstTs: 1793403674882
    updates: 1
    kind: knowledge
    key: consumer-tests-overloaded-live-gate-db-suites
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/testing.md § Which resources may each lane touch?
    summary: One overloaded `@live` gate hid 10 DB-only suites from PRs
    description: Moving the 10 suites that needed only the real DB to `-integration` took a consumer's `@live` lane from 86 to 44 tests and gave them PR coverage for the first time.
    rootCause: A single gate meaning both 'hit real third-party APIs' and 'hit the real remote database' put DB-only suites in the serial, push-only `@live` lane.
    remediation: Gate each axis on what it needs (API credential vs DB URL) and prefer an ephemeral local DB, which needs no gate.
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674883
    firstTs: 1793403674883
    updates: 1
    kind: knowledge
    key: consumer-tests-parallel-index-auth-file-collision
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/testing.md § Concurrent invocations collide on disk, not just in the database
    summary: Concurrent Playwright invocations sharing one auth dir all wrote `user-w0.json`
    description: A consumer fanning one E2E step over 12 invocations saw 486 `Cannot read properties of undefined` errors and 102 sign-in redirects; the cross-tenant bleed tripwire saw nothing.
    rootCause: `workerInfo.parallelIndex` restarts at 0 in every invocation, so session files named `user-w<N>.json` in one shared dir collide; the later write wins and browsers load sessions their own worker never built.
    remediation: Key session files by invocation as well as worker (or give each invocation its own auth dir).
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674884
    firstTs: 1793403674884
    updates: 1
    kind: knowledge
    key: consumer-tests-shared-fixture-owner-rate-limit
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/testing.md § Concurrent invocations collide on disk, not just in the database
    summary: Four lanes driving one fixture owner tripped the product's per-user rate limit
    description: Three of a consumer's four lanes got a 429.
    rootCause: The lanes created more records in a minute than the product allows one user; the limiter was working and the fixture pretended four lanes were one person.
    remediation: Give each lane its own fixture identity under a suffix, make teardown delete by id, and guard the fixture build separately from the lanes.
    status: ACTIVE
  -
    schema: 3
    ts: 1793403674885
    firstTs: 1793403674885
    updates: 1
    kind: knowledge
    key: consumer-tests-guard-asserted-comment-prose
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "747"
      - https://github.com/cbartens/bkit/issues/747
      - docs/testing.md § A guard asserts the rule, not the sentence that explains it
    summary: A guard asserting the comment phrase 'bootstrap paradox' went red when the comment was tidied
    description: A consumer's CI cleanup tidied the phrase out of a comment and the guard went red while the invariant it protected (checkout before a local composite) still held.
    rootCause: The guard matched the words describing the invariant, not the invariant.
    remediation: Assert the thing that must hold (a step id, a flag, an `if:` shape, `must already be checked out`), not the sentence explaining it.
    status: ACTIVE
  -
    schema: 3
    ts: 1793523381118
    firstTs: 1793523381118
    updates: 1
    kind: knowledge
    key: steps-finish-refuses-a-code-step-whose-planned-test-file-changed
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - #796
      - .bkit/core/engine/commands/workflow/steps.ts
    summary: `bkit steps finish` on `build-plan-execute` and `build-plan-gaps-remediate` exits 11 (`touched`) when a planned test file's git blob differs from the latest blob a `build-tests-red` row of the group recorded, and on `build-plan-tests` exits 15 (`source`) when the diff touches a file no `TEST FIRST` line of the group names
    description: - **Category:** tooling\n- **Symptom:** the step is refused with nothing committed; `touched` or `source` names the files and `reask` names the agent.\n- **Cause:** a code agent edited a planned test after its red, or the tests agent wrote source; a formatter run (`prettier --write`) over a planned test file counts as an edit.
    remediation: Restore the file to its committed content (or, for a code step, log the task `BLOCKED`); format planned test files in the tests step, before the red, never in the code step. Never undo code to force a red.
    status: ACTIVE
  -
    schema: 3
    ts: 1793524772549
    firstTs: 1793524772549
    updates: 1
    kind: knowledge
    key: escaped-backticks-inside-a-code-span-are-retokenised-by-prettier
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - #796
      - .bkit/core/prompts/bkit-build-plan-tests.md
      - .bkit/core/engine/audits/workflows/prompt-notation.test.ts
    summary: A markdown code span that escapes inner backticks (`` `PASSES — TASK {N}: \\`{file}\\`` `` style) is re-tokenised by `prettier --write`: the spaces around the words after it vanish, the line no longer matches its `.bkit/instructions.md` entry and `instructions-coverage.test.ts` fails
    description: - **Category:** tooling\n- **Symptom:** after the format gate a prompt line reads `...{why}`with Bash`echo >>`` and the coverage test reports both `no entry` and `local entry no longer in the file` for it.\n- **Cause:** prettier parses the escaped backticks as span boundaries and rewrites the line; the instructions store still holds the pre-format text.
    remediation: Write a code span that must show backticks as a double-backtick span: ``PASSES — TASK {N}: `{file}` `{name}`: {reason}``. Prettier leaves it alone and `prompt-notation.test.ts` reads it as one span.
    status: ACTIVE
  -
    schema: 3
    ts: 1793609535806
    firstTs: 1793609535806
    updates: 1
    kind: knowledge
    key: machine-lock-dynamic-state-must-preserve-name-identity
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/templates/scripts/ci/bkit-machine-lock.sh
      - .bkit/core/engine/audits/templates/machine-lock.integration.test.ts
    summary: Named-lock owner and PID keys must preserve the normalized lock file identity
    rootCause: Replacing hyphens and dots with underscores only in the dynamic variable key makes distinct lock files share live-owner state, so the second take falsely succeeds without acquiring its lock.
    remediation: Escape underscores before encoding hyphens and dots in owner/PID keys. Keep simple names such as tests unchanged, and verify acquisition plus release of both distinct locks with real holder files.
    status: ACTIVE
  -
    schema: 3
    ts: 1793609535807
    firstTs: 1793609535807
    updates: 1
    kind: knowledge
    key: machine-lock-indirect-state-needs-unset-defaults
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/templates/scripts/ci/bkit-machine-lock.sh
      - .bkit/core/engine/audits/templates/machine-lock.integration.test.ts
    summary: Bash indirect owner/PID reads require defaults for source callers using nounset
    rootCause: A sourced helper reading an unset dynamic variable through indirect expansion aborts bash -u before its normal empty-state check.
    remediation: Use unset-safe defaults on each indirect state read, including release; verify both named and unnamed take/release calls in a real bash -eu subprocess.
    status: ACTIVE
  -
    schema: 3
    ts: 1793616226476
    firstTs: 1793616226476
    updates: 1
    kind: knowledge
    key: machine-lock-holder-report-allows-empty-primary-slot
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/templates/scripts/ci/bkit-machine-lock.sh
      - .bkit/core/engine/audits/templates/machine-lock.integration.test.ts
    summary: Holder reporting must allow an empty primary slot under bash errexit
    rootCause: After the first tests slot is released, numbered slots can still be occupied. An unconditional cat of the absent primary holder file aborts a bash -e caller before numbered holders are reported.
    remediation: Check whether the primary sidecar exists before reading it, and exercise real slot acquisition and release with holder reporting under bash -e.
    status: ACTIVE
  -
    schema: 3
    ts: 1793623927140
    firstTs: 1793623927140
    updates: 1
    kind: knowledge
    key: status-ci-evidence-identity-needs-generation-with-second-resolution-timestamps
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - .bkit/core/engine/ledgers/status.ts
      - .bkit/core/engine/commands/workflow/status.test.ts
    summary: Include evidence identity and generation in status event deduplication when selections can change within one second.
    description: Status timestamps have second resolution. Multiple atomic selection writes or distinct generation-specific step outcomes can share a timestamp, so the generic timestamp tuple would discard a later selection or DONE result as a duplicate.
    rootCause: The fold deduplicates before applying append order; a timestamp alone does not distinguish new evidence at the same instant.
    remediation: Keep selection and generation in workflow-meta identity, and generation and outcome in CI step identity. Preserve the existing identity for ordinary step rows. The atomic selection and current-generation fix tests cover these collisions.
    status: ACTIVE
  -
    schema: 3
    ts: 1793660763377
    firstTs: 1793660763377
    updates: 1
    kind: knowledge
    key: tracker-post-unit-tests-clear-ambient-linear-credential
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - "724"
      - .bkit/core/engine/commands/workflow/issues.test.ts
      - .bkit/core/engine/commands/workflow/steps.test.ts
    summary: Tracker post unit tests must clear ambient Linear credentials before asserting missing-auth behavior
    description: With BKIT_LINEAR_API_KEY supplied by direnv, the existing failed-post cases called Linear and received not-found instead of the expected missing-auth reason. Both failures repeated in the related and named changed-gate stages.
    rootCause: The post suites restored the original credential after each test but did not clear it before cases that require no credential.
    remediation: Delete BKIT_LINEAR_API_KEY in each post suite's beforeEach and retain its existing afterEach restoration. Successful post cases explicitly set the stub credential and fake fetch. Keep missing-auth assertions independent of network responses.
    status: ACTIVE
  -
    schema: 3
    ts: 1793668591094
    firstTs: 1793668591094
    updates: 1
    kind: knowledge
    key: vitest-cli-filters-live-on-runner-filename-pattern
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - vitest.test-lock.ts
      - docs/testing.md
    summary: Read actual Vitest CLI filters when deciding whether a raw run needs the tests lock
    description: Vitest 5 stores CLI file filters on vitest.filenamePattern before global setup. Its resolved config does not carry config.filters. Reading config.filters alone treats an explicit existing-file run as an unfiltered heavy run and waits unnecessarily.
    rootCause: CLI run selection and the resolved test configuration are separate runner state.
    remediation: Preserve an explicit config.filters input and fall back to vitest.filenamePattern. Verify the real bkit:test:file command completes while another worktree holds the raw-run lock.
    status: ACTIVE
  -
    schema: 3
    ts: 1793670586017
    firstTs: 1793670586017
    updates: 1
    kind: knowledge
    key: jira-rovo-comment-evidence-needs-data-envelope-and-evidence-view
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - .bkit/core/engine/commands/workflow/tracker.ts
      - docs/plans/202611/logs/826-append-routine-workflow/build-provider-contracts.md
    summary: Read Rovo comment mutation and inspection data envelopes, and use evidence view for stable author identity.
    description: A successful Rovo mutation can return commentId and a normalized body without author or revision timestamps. Compact inspection may expose a display name without a stable accountId.
    rootCause: Mutation acknowledgement and edit-eligibility evidence have different shapes; legacy flat id fixtures do not establish the deployed envelope or ownership contract.
    remediation: Use the observed data envelope and bounded evidence-view inspection. Preserve acknowledged success if postflight evidence fails, and retain append evidence only when the stable author and returned fingerprint remain conclusive. See the provider contract report for verified schemas.
    status: ACTIVE
  -
    schema: 3
    ts: 1793672019120
    firstTs: 1793672019120
    updates: 1
    kind: knowledge
    key: comment-split-header-part-count-digits
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    summary: Continuation header budgets must grow with the total part count
    rootCause: A fixed two-digit part-label reservation undercounts fully rendered headers after splitting produces at least 100 parts.
    remediation: Recompute chunk capacity when the actual total-part digit width exceeds the reserved width, then render only after it stabilizes. Assert every rendered part against the budget across digit boundaries.
    status: ACTIVE
  -
    schema: 3
    ts: 1793672019121
    firstTs: 1793672019121
    updates: 1
    kind: knowledge
    key: linear-comments-validate-order-before-slicing
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    summary: Validate all Linear creation-order candidates before selecting recent comments
    rootCause: Sorting timestamp strings and taking the tail can discard undated candidates and misorder valid timestamps with different timezone offsets.
    remediation: Require parseable creation timestamps for every fetched candidate before slicing, and sort parsed instants numerically. Inconclusive creation ordering cannot authorize an edit.
    status: ACTIVE
  -
    schema: 3
    ts: 1793674870462
    firstTs: 1793674870462
    updates: 1
    kind: knowledge
    key: publication-budget-reserves-standalone-transport-after-local-preparation
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - .bkit/core/engine/commands/workflow/tracker.ts
      - docs/plans/202611/logs/826-append-routine-workflow/build-plan-tasks-2-log.md
    summary: Start the shared network allowance at the first transport operation and prefer standalone delivery when a short allowance cannot fund optional inspection.
    rootCause: Local git, cache and process-identity preparation can consume a 100–200ms caller network allowance before any transport starts. Splitting the remainder between inspection and fallback can leave no observable standalone request under host load.
    remediation: Keep lock acquisition separately bounded, begin the shared capped network deadline at first transport, and spend caller allowances below one second on standalone delivery. Preserve the actual shorter transport deadlines and product assertions; this is distinct from test-runner timeout handling.
    status: ACTIVE
  -
    schema: 3
    ts: 1793677148479
    firstTs: 1793677148479
    updates: 1
    kind: knowledge
    key: machine-lock-wrapper-cancellation-keeps-foreground-owner-alive
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - .bkit/templates/scripts/ci/bkit-machine-lock.sh
      - .bkit/core/engine/audits/templates/machine-lock.integration.test.ts
    summary: A lock wrapper must remain alive until its foreground gate stops
    rootCause: The Perl holder follows the wrapper owner. Terminating only that wrapper releases the lock while its foreground gate can continue running.
    remediation: Defer TERM, INT and HUP cancellation until the foreground command completes naturally; retain the lock owner until then and return the signal status after release. Verify a competing run stays excluded and preserve ordinary command statuses and inherited-owner reuse.
    status: ACTIVE
  -
    schema: 3
    ts: 1793682539642
    firstTs: 1785281654064
    updates: 3
    kind: knowledge
    key: fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - slop-scan.config.json
      - .bkit/core/engine/install/modules/claude.ts
      - .bkit/core/engine/install/modules/cloud.ts
      - .bkit/core/engine/install/modules/core.ts
      - .bkit/core/engine/install/modules/opencode.ts
      - .cursor/hooks/bkit-guardrails.cjs
      - .bkit/core/hooks/guardrails-shell.js
      - #384
    summary: Documented fail-open empty catches must stay empty; adding console.error to improve them triggers defensive.error-swallowing and turns a GREEN bkit:slop:delta RED
    description: - **Category:** infra\n- **Symptom:** pnpm bkit:slop:delta RED with 4 net-new defensive.error-swallowing findings (net score +4.80) in bkit-modules.ts:2724/:3216 and guardrails.cjs:128 (root + template).\n- **Root cause:** A verify step improved three documented fail-open empty catches by replacing the empty-catch-with-comment shape with a console.error log-and-continue, believing logging was safer than silence. But slop-scan.config.json already disables defensive.empty-catch for these exact files (overrides lines 173-193) with written _reason fields stating the empty catch is the implementation of the fail-open contract and each is paired with an advisory emission path. The console.error-and-continue shape is exactly what defensive.error-swallowing flags (catch logs only), so the improvement introduced the only rule NOT overridden for these files.\n- **Fix or rule:** When a catch is covered by a defensive.empty-catch config override with a written reason, keep it as an empty catch with a comment; do NOT add console.error. If diagnostics are genuinely needed, surface via the file existing advisory channel (advisories.push) that is not logs-only and matches the documented advisory emission path. Never rethrow inside a fail-open hook (e.g. Cursor PreToolUse) where aborting crashes the editor session; the shipped fallback is correct behaviour, not a swallowed bug.\n- **Type:** gotcha\n- **Confidence:** high (git blame confirmed the regression: commit bac21726 had empty catches; 3c50f02b changed them to console.error; reverting cleared all 4 findings, score 36.40 to 31.60)\n- **Severity:** normal (turns a GREEN gate RED with no functional benefit; blocks ship)\n- **Source:** #384 build cycle\n- **Related:** #384, slop-scan.config.json
    rootCause: A verify step replaced documented fail-open empty catches (covered by a defensive.empty-catch config override with written reason) with a console.error log-and-continue, believing logging was safer than silence. But defensive.error-swallowing is the one rule NOT overridden for these files, and console.error-and-continue is exactly what it flags (catch logs only). The override reasons explicitly state empty catch is the fail-open contract.
    remediation: Keep catches covered by a defensive.empty-catch override as empty catches with a comment. If diagnostics are needed, use the file existing advisory channel (advisories.push), not console.error that is not logs-only and matches the documented advisory emission path. Never rethrow inside fail-open hooks (Cursor PreToolUse) where aborting crashes the editor session.
    status: ACTIVE
  -
    schema: 3
    ts: 1793682539644
    firstTs: 1783235804593
    updates: 5
    kind: knowledge
    key: kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - KN-32
      - #226
      - .bkit/core/engine/commands/ci/ci.ts
      - slop-scan.config.json
      - .bkit/templates/slop-scan.config.json
    summary: `bkit:slop:delta` (`bkit ci slop`) scans `--head .` (live tree) against a clean base worktree — gitignored build output surfaces as phantom "added" findings
    description: - **Category:** infra\n- **Symptom:** A consumer's `pnpm bkit:slop:delta` failed on hundreds of phantom "added" findings (707, all from `apps/web/.next/`) before anything shipped. The build output exists in the live tree but not in the base, so the gate read it as net-new slop and FAILed spuriously. After adding `**/.next/**` to the consumer's `slop-scan.config.json` ignores, net dropped to -1 and the gate passed.\n- **Root cause:** Two compounding facts. (1) `slop-scan delta --base <wt> --head .` is asymmetric — the base is a detached `git worktree` (a fresh checkout: tracked files only, no untracked or gitignored build output), while `--head .` scans the real working tree (which has `.next/`, `.turbo/`, etc. from local builds). Any path present live but absent from the base checkout reads as added. (2) slop-scan respects only the **root** `.gitignore`, not nested ones; in a monorepo, build output ignored by a package-level `.gitignore` (e.g. `apps/web/.gitignore`) is never excluded. The shipped default ignores compounded it by being root-relative (`dist/**`, which matches only the repo root, not `apps/web/dist/` — confirmed: `dist/**` still flags the nested path, `**/dist/**` does not).\n- **Fix or rule:** Ship depth-agnostic, monorepo-safe build-output ignores in the default `slop-scan.config.json` — `**/dist/**`, `**/coverage/**`, `**/node_modules/**`, `**/.next/**`, `**/.turbo/**` (`**/X/**` matches root and nested alike, so bkit's own tracked root `dist/` stays ignored). Never slop-scan build output. Residual: the `--head .`-vs-clean-worktree asymmetry makes any untracked or gitignored build artifact a latent false-positive source, so a consumer with other generated dirs (`.svelte-kit/`, `.nuxt/`, `out/`) still adds them to their own `slop-scan.config.json`. CI checks out a clean tree (no prior build) and never sees this; local pre-push on a built tree does.\n- **Type:** gotcha\n- **Confidence:** high (both mechanisms — glob depth and root-only `.gitignore` — reproduced in isolation)\n- **Severity:** medium (spurious local pre-push FAIL for any consumer with build artifacts in the tree; the consumer-side ignore unblocks immediately; never ships bad code)\n- **Source:** consumer dogfood feedback\n- **Related:** #226, `bkit ci slop` (`.bkit/core/engine/commands/ci/ci.ts`), `slop-scan.config.json`
    rootCause: Two compounding facts. (1) `slop-scan delta --base <wt> --head .` is asymmetric — the base is a detached `git worktree` (a fresh checkout: tracked files only, no untracked or gitignored build output), while `--head .` scans the real working tree (which has `.next/`, `.turbo/`, etc. from local builds). Any path present live but absent from the base checkout reads as added. (2) slop-scan respects only the **root** `.gitignore`, not nested ones; in a monorepo, build output ignored by a package-level `.gitignore` (e.g. `apps/web/.gitignore`) is never excluded. The shipped default ignores compounded it by being root-relative (`dist/**`, which matches only the repo root, not `apps/web/dist/` — confirmed: `dist/**` still flags the nested path, `**/dist/**` does not).
    remediation: Ship depth-agnostic, monorepo-safe build-output ignores in the default `slop-scan.config.json` — `**/dist/**`, `**/coverage/**`, `**/node_modules/**`, `**/.next/**`, `**/.turbo/**` (`**/X/**` matches root and nested alike, so bkit's own tracked root `dist/` stays ignored). Never slop-scan build output. Residual: the `--head .`-vs-clean-worktree asymmetry makes any untracked or gitignored build artifact a latent false-positive source, so a consumer with other generated dirs (`.svelte-kit/`, `.nuxt/`, `out/`) still adds them to their own `slop-scan.config.json`. CI checks out a clean tree (no prior build) and never sees this; local pre-push on a built tree does.
    status: ACTIVE
  -
    schema: 3
    ts: 1793682539645
    firstTs: 1783235804568
    updates: 6
    kind: knowledge
    key: kn-7-dist-staleness-pnpm-build-must-run-before-push-for-bk
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - KN-7
      - BAR-141
      - BAR-131
      - PR #5
      - PR #7
      - edbd891
      - 7ab6bff
      - .husky/pre-push
      - .github/workflows/bkit-ci.yml
      - docs/deployments.md § dist/ commit policy
      - fd580708
    summary: dist/ staleness — `pnpm build` must run before push for `.bkit/core/engine/**/*.ts` changes
    description: - **Category:** infra\n- **Symptom:** Local pre-commit/pre-push hooks pass green (`typecheck`, `test`, `format:check`, `lint:slop`, `bkit:lint:prose`) but CI's `run-tests` job fails on "Verify dist/ is fresh" with a diff showing `dist/*.js` missing latest source changes.\n- **Root cause:** Pre-commit/pre-push hooks invoke `tsc --noEmit` (typecheck only) and `vitest run` (no compile) — do NOT run `pnpm build`. CI runs `pnpm build && git diff --exit-code dist/` to ensure shipped artefacts match source. Source-only commits leave `dist/` stale; CI catches it.\n- **Fix or rule:** Any TS edit under `.bkit/core/engine/**/*.ts` MUST be accompanied by `pnpm build && git add dist/` in the same commit. Hook-level enforcement landed in BAR-131 PR #7 — `.husky/pre-push` runs `pnpm bkit:check:dist` (bkit-repo only; `bkit install` never writes `.husky/pre-push`), so a stale dist/ fails the push locally rather than waiting for CI. Fired twice before enforcement: BAR-141 PR #5 (commit `edbd891` broke, `7ab6bff` fixed) and BAR-131/139/142 PR #7 (~2.6k lines of new TS across 13 files with zero dist/ updates; required a separate rebuild commit).\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-141, BAR-131, PR #5, PR #7, commits `edbd891` (broke), `7ab6bff` (fixed), `.husky/pre-push`, `.github/workflows/bkit-ci.yml`, `docs/deployments.md` § `dist/` commit policy
    rootCause: Pre-commit/pre-push hooks invoke `tsc --noEmit` (typecheck only) and `vitest run` (no compile) — do NOT run `pnpm build`. CI runs `pnpm build && git diff --exit-code dist/` to ensure shipped artefacts match source. Source-only commits leave `dist/` stale; CI catches it.
    remediation: Any TS edit under `.bkit/core/engine/**/*.ts` MUST be accompanied by `pnpm build && git add dist/` in the same commit. Hook-level enforcement landed in BAR-131 PR #7 — `.husky/pre-push` runs `pnpm bkit:check:dist` (bkit-repo only; `bkit install` never writes `.husky/pre-push`), so a stale dist/ fails the push locally rather than waiting for CI. Fired twice before enforcement: BAR-141 PR #5 (commit `edbd891` broke, `7ab6bff` fixed) and BAR-131/139/142 PR #7 (~2.6k lines of new TS across 13 files with zero dist/ updates; required a separate rebuild commit).
    status: ACTIVE
  -
    schema: 3
    ts: 1793682539647
    firstTs: 1792390450906
    updates: 2
    kind: knowledge
    key: capability-register-drift-reached-dev-through-warn-only-pre-push
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - 08ecf9b6
      - c0cf9cf6
      - .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
    summary: A stale docs/capabilities.md reached dev because the pre-push graphify block only printed a NOTE
    rootCause: #612 Oxlint template, test-lint tip and #622 merge changed the module graph; nobody rebuilt docs/capabilities.md. bkit-graph-pre-push.sh was warn-only and advised landing the refresh with bkit [skip ci]; bkit:graph:check is not in bkit:gate:static → push of 08ecf9b6 went through, CI bkit-tests-static failed on Check Capability Register.
    remediation: Pre-push block now blocks a push to dev on drift (check-at on the pushed commit). Fix a red: pnpm bkit:graph:refresh, commit. Never run bkit:graph:update && bkit:graph:rollup in a checkout holding someone else's uncommitted edits: graphify reads the working tree and bakes them into the register.
  -
    schema: 3
    ts: 1793682539648
    firstTs: 1793166709973
    updates: 2
    kind: knowledge
    key: capability-register-pr-gate-checks-the-merge-ref
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - "444"
      - "708"
      - capability-register-gates-pull-requests-at-the-merge-ref
      - .github/workflows/bkit-ci.yml
      - scripts/graphify/bkit-graphify.sh
    summary: A PR-time capability-register gate must judge the merge ref (the tree that lands), not the PR head
    description: A check on the PR head commit greens a PR that is behind its base even when the squash merge lands a register no rebuild produces: both branches edited docs/capabilities.md, git merged the two line by line, and the post-merge push run reds — too late for the ship gate (708). Head-commit checking also installed the merge ref's graphify release but ran the head's own script, so a GRAPHIFY_SPEC bump on the base redded every behind PR with a misleading 'Install that release'.
    rootCause: The head is not what merges: a squash merge lands base + head, which is the pull_request checkout's merge ref. A red there is not a false red — merging the base into the branch, `pnpm bkit:graph:refresh` and a commit clear it.
    remediation: Run `bash scripts/graphify/bkit-graphify.sh check-at HEAD` on every event (HEAD is the merge ref on a PR, the pushed commit on a push), and on a PR red print which base the PR was merged into and the sync-refresh-commit fix.
    status: ACTIVE
  -
    schema: 3
    ts: 1793682539649
    firstTs: 1793107857006
    updates: 2
    kind: knowledge
    key: slop-gate-suppression-flags-skip-literals-in-test-fixtures
    repo: cbartens/bkit
    bkit:
      version: 6.0.0
    by:
      workflow: utility
      step: manual
    references:
      - scripts/slop/bkit-slop-type-suppression.mjs
      - slop-scan.config.json
      - .bkit/core/engine/commands/workflow/branches.ts
    summary: A test fixture that spells `it.skip(...)` fails `bkit ci slop`'s boundary/gate-suppression rule; compose the marker from two pieces as the plugin composes its own patterns
    description: - **Category:** tooling\n- **Symptom:** `pnpm bkit:slop:delta` fails with `netFindingCount: 1` on a test file that only holds skip markers inside fixture strings, never calling a skip.\n- **Root cause:** `bkit-slop-type-suppression.mjs` scans raw file text for `.skip` / `.only` / x-prefixed test calls and only skips comments, so a fixture string that builds a skip marker is indistinguishable from a disabled test; the plugin avoids its own patterns with character classes and string composition.\n- **Fix or rule:** spell a fixture's marker in two pieces (`const SKIP = `${`it`}.${`skip`}`;`) with a comment saying why, and keep the fixture's assertions unchanged; a scoped `boundary/gate-suppression` override in `slop-scan.config.json` is a gate opt-out and needs the owner.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: The rule reads text, not syntax, so any string carrying a skip marker counts; test fixtures are its main false positive and no override exists for them.
    remediation: Compose the marker in two pieces inside a helper or constant, as the plugin composes its own patterns, so the file carries no literal the scanner matches.
  -
    schema: 3
    ts: 1793864375991
    firstTs: 1793864375991
    updates: 1
    kind: knowledge
    key: preflight-branch-reads-support-unborn-refs
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - .bkit/core/hooks/preflight-tracker.sh
      - .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts
    summary: Read a session guard's branch with git symbolic-ref so fresh repositories retain their issue id
    description: The Jira guard's recorded-reply fixture initializes a feat branch without a commit. git rev-parse --abbrev-ref HEAD fails on that unborn branch, incorrectly selecting the no-issue skip path.
    rootCause: Resolving HEAD as a commit requires a first commit, while the symbolic branch name already exists.
    remediation: Use git symbolic-ref --quiet --short HEAD for issue-id branch discovery; detached HEAD still yields no branch. The Jira terminal, missing-bin, auth, and timeout cases exercise this through fresh fixture repositories.
    status: ACTIVE
  -
    schema: 3
    ts: 1793868459707
    firstTs: 1793677148482
    updates: 2
    kind: knowledge
    key: workflow-push-retry-keeps-close-effects-and-original-return-once
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/core/workflows/bkit-build.md
      - .bkit/core/engine/audits/workflows/local-gate-audit.test.ts
      - .bkit/core/engine/commands/workflow/tracker.integration.test.ts
      - tmp/bkit-826-remediate-final-integration.log
    summary: Keep workflow close effects outside a retryable push block
    rootCause: Retrying a fence that closes the workflow before pushing repeats append-only status and publishing effects. Close also removes its session, so a repeated close can lose the original final-return issue facts.
    remediation: Close once, retain commentFile and finalReturn immediately, retry only the push on exit 81, and release the workflow lock after push success. For published builds, prepare close without --post and combine its body with the PR link in the single terminal completion; retain that final publication tracker for exact fallback. Bind the final publication to the ended run to seal its progress cache.
    status: ACTIVE
  -
    schema: 3
    ts: 1793868900526
    firstTs: 1793868900526
    updates: 1
    kind: knowledge
    key: git-status-cleanup-reads-must-preserve-raw-output
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - .bkit/core/engine/commands/workflow/worktrees.ts
      - .bkit/core/engine/commands/workflow/worktrees.test.ts
    summary: Git cleanup reads must preserve status columns and NUL-delimited path bytes
    description: runGit and git trim stdout. Trimming porcelain status removes its leading status column, and trimming a NUL-delimited path list can alter a leading-whitespace filename. Cleanup proofs that parse those outputs can inspect the wrong path and misclassify work as safe.
    rootCause: The general Git helpers trim stdout for scalar reads, while cleanup parses byte-sensitive status and path protocols.
    remediation: Use the worktree module's cleanupRead for raw status, ls-tree, diff path and committed-line evidence. Keep scalar ref reads on the existing helpers. The marked-worktree unit regression covers a tracked-only unstaged edit.
    status: ACTIVE
  -
    schema: 3
    ts: 1793875198578
    firstTs: 1793875198578
    updates: 1
    kind: knowledge
    key: cleanup-index-and-working-tree-are-independent
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/core/engine/commands/workflow/worktrees.ts
      - .bkit/core/engine/commands/workflow/worktrees.test.ts
    summary: Landed cleanup must prove index state independently from working-tree state
    description: A tracked path can contain unlanded staged content, mode, type or deletion while its filesystem contents match dev. Comparing only filesystem bytes loses the staged version when a worktree is removed.
    rootCause: The index and working tree are separate Git data states; porcelain status can report differences in both columns.
    remediation: For each staged status path, compare the index with origin/dev before allowing the working-tree landed proof. Any difference or unreadable comparison preserves the worktree. Keep a positive case where both states match dev, alongside the four preservation regressions.
    status: ACTIVE
  -
    schema: 3
    ts: 1793876878267
    firstTs: 1793876878267
    updates: 1
    kind: knowledge
    key: catalog-contract-tests-share-immutable-render-matrix
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/core/engine/audits/workflows/catalog-parity.test.ts
      - tmp/bkit-826-remediate-3-3-render-red.log
      - tmp/bkit-826-remediate-3-3-render-green.log
    summary: Prepare immutable host and tracker render matrices once per test suite
    rootCause: Each independent contract case rebuilt identical source substitution and host transformations across all 120 variants, exceeding unchanged unit budgets under coverage.
    remediation: Build and freeze the complete file-local matrix in beforeAll, retain every variant and orphan check, and let all contract cases reuse it. Assert reuse and immutability separately; preserve each planned assertion and timeout.
    status: ACTIVE
  -
    schema: 3
    ts: 1793878456619
    firstTs: 1793878456619
    updates: 1
    kind: knowledge
    key: ship-reconciliation-must-accept-its-own-bookkeeping
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - "842"
      - .bkit/core/engine/commands/workflow/branches.ts
      - .bkit/core/engine/commands/workflow/branches.test.ts
    summary: Ship reconciliation runs after status and input artifacts are dirty
    rootCause: A blanket dirty-tree refusal made the new reconciliation command unusable after workflows start appended tracked status rows.
    remediation: Carry only the existing core bookkeeping allow-list after proving no unrelated dirty path exists. Keep staged unrelated code unchanged and refuse it. Test reconciliation with real tracked workflow rows, not only clean fixture branches.
    status: ACTIVE
  -
    schema: 3
    ts: 1793878456621
    firstTs: 1793878456621
    updates: 1
    kind: knowledge
    key: merge-target-contract-needs-public-cli-continuation-test
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - "842"
      - .bkit/core/engine/commands/workflow/branches.test.ts
      - .bkit/core/prompts/bkit-ship-conflict-resolve.md
    summary: An internal merge target parameter does not establish the resolver CLI contract
    rootCause: mergeDev accepted a target internally while branches sync did not declare or pass --target, so the resolver's planned command exited usage.
    remediation: Exercise the public command against a real pending feature merge. Resolve the target to a commit, compare it with MERGE_HEAD, refuse a mismatched target without aborting the existing merge, and continue only the recorded target.
    status: ACTIVE
  -
    schema: 3
    ts: 1793881497760
    firstTs: 1793881497760
    updates: 1
    kind: knowledge
    key: ship-coverage-must-account-for-merge-results
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: claude-sonnet-5-5
    references:
      - 842-ship-fails-local
      - .bkit/core/engine/commands/workflow/branches.ts
      - ship-coverage-omits-semantic-merge-results
    status: ACTIVE
    summary: Feature coverage must include semantic changes introduced by merge results.
    description: A merge commit can change feature semantics without changing any nonmerge ancestor. Ship coverage therefore retains merge commits unless the result is proven to match Git's clean automatic merge of a feature parent and a dev ancestor. Unavailable proof conservatively requires fresh coverage. Recompute the state after integration and before each artifact reuse decision.
  -
    schema: 3
    ts: 1793884659405
    firstTs: 1793884659405
    updates: 1
    kind: knowledge
    key: ship-late-code-needs-feature-reconciliation
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - 842-ship-fails-local
      - .bkit/core/engine/commands/workflow/runs.ts
    status: ACTIVE
    summary: A newly observed remote CI target also needs feature reconciliation and coverage.
    description: Keep generic revalidation reusable, but opt ship into --require-reconciled. Newly observed code must return to Step 3 before CI probing so inherited-dev checks and sweep/docs coverage see the imported state. Record the refusal once so reconciliation retries share the merge allowance.
  -
    schema: 3
    ts: 1793884659407
    firstTs: 1793884659407
    updates: 1
    kind: knowledge
    key: mcp-ci-envelope-does-not-bind-nested-provenance
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-plan-execute
      subagent: bkit-build-plan-tasks
      model: gpt-6.1-sol
    references:
      - 842-ship-fails-local
      - .bkit/core/engine/commands/workflow/runs.ts
    status: ACTIVE
    summary: A scoped evidence envelope does not prove its nested CI provenance.
    description: Before adapting MCP facts to an API-shaped gate, validate each run's repository, workflow, branch and head plus every paginated job's run_id, run_url and head_sha. Endpoint scoping alone cannot establish that supplied payloads came from that endpoint.
  -
    schema: 3
    ts: 1793886791397
    firstTs: 1793886791397
    updates: 1
    kind: knowledge
    key: ship-initial-target-resolution-belongs-to-branches-sync
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-failure-remediate
      subagent: bkit-debug-failure-remediate
      model: gpt-6.1-sol
    references:
      - "842"
      - .bkit/core/engine/commands/workflow/branches.ts
      - .bkit/core/workflows/bkit-ship.md
    status: ACTIVE
    summary: The merge target flag pins a supplied ref before fetching.
    rootCause: A standalone workflow Git lookup duplicates the engine resolver and violates the workflow raw-command audit.
    remediation: For initial dev integration pass --target=origin/dev to branches sync --merge. Hold its emitted target as MERGE_TARGET and pass that pinned SHA to conflict continuation. Ref resolution occurs before fetchDev, preserving the intended target.
  -
    schema: 3
    ts: 1793889217694
    firstTs: 1793889217694
    updates: 1
    kind: knowledge
    key: machine-lock-fifo-timeout-may-consume-partial-line
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-prepush-remediate
      subagent: bkit-debug-failure-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/templates/scripts/ci/bkit-machine-lock.sh
      - .bkit/core/engine/audits/templates/machine-lock.integration.test.ts
    status: ACTIVE
    summary: Timed Bash reads can consume partial FIFO reply bytes before returning failure.
    rootCause: Discarding read -t output on timeout can turn a fragmented ok line into k. Waiting on a rejected holder without first stopping it creates a cycle because the acquired holder waits for caller exit.
    remediation: Accumulate partial reads until newline, carry the prefix into the final drain, and stop then reap this invocation's holder on every rejected reply. Verify fragmented success, malformed acquired-holder cleanup and subsequent acquisition with real copied-script probes that retain subprocess signal and error.code.
  -
    schema: 3
    ts: 1793889217695
    firstTs: 1793889217695
    updates: 1
    kind: knowledge
    key: copied-perl-fixture-replacement-must-preserve-pid-token
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: build
      step: build-prepush-remediate
      subagent: bkit-debug-failure-remediate
      model: gpt-6.1-sol
    references:
      - .bkit/core/engine/audits/templates/machine-lock.integration.test.ts
    status: ACTIVE
    summary: Use a replacement callback when a copied-script fixture contains Perl's literal PID token.
    rootCause: JavaScript String.replace interprets $$ in replacement strings as one dollar sign, corrupting a fixture that intends to record Perl's process ID.
    remediation: Construct the replacement through a callback so $$ reaches Perl unchanged. Assert that the recorded PID is a positive integer and that probing it returns ESRCH after holder reaping; an arbitrary nonzero kill exit does not prove holder absence.
  -
    schema: 3
    ts: 1794452055905
    firstTs: 1793110852612
    updates: 2
    kind: knowledge
    key: plan-derived-test-matrix-needs-a-task-column
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: utility
      step: manual
    references:
      - .bkit/core/engine/commands/workflow/tests.ts
      - .bkit/core/engine/commands/workflow/plan-blocks.ts
      - .bkit/core/engine/commands/workflow/challenge.ts
      - .bkit/core/docs/templates/bkit-plan.md
    summary: `bkit tests plan-check` refuses a `Derived Test Matrix` whose header is not exactly `Test description | Type | Target file | Task`, or whose rows do not each hold 4 cells with only task numbers in the `Task` cell, so every matrix the build writes (converted, challenge-merged, Fix now) uses that one shape and names exactly one runbook task per row
    description: - **Category:** process\n- **Symptom:** `bkit tests plan-check` exits 1 with `the Derived Test Matrix header must be exactly `Test description | Type | Target file | Task`, in that order with no other columns` or `Derived Test Matrix row must have 4 cells in the template's order, with only task numbers (`N` or `TASK N`) in its `Task` cell`, then `Derived Test Matrix row maps to no task`, `maps to TASK {n}, which the plan does not define`, or `TASK {n} names TEST FIRST tests but no Derived Test Matrix row maps to it`.\n- **Root cause:** the matrix-to-runbook mapping is a plan contract with one right answer, so `plan-check` derives it from the table and pins the table to the template's shape; a plan converted from an issue body carries the issue's three-column matrix (`Test description | Type | Target file`) with no mapping, a matrix with an extra leading `#` column or with `Task` before `Target file` shifts every cell, and a task appended later (challenge merge, Decision Pause Fix now) adds its test to `TEST FIRST` without a row.\n- **Fix or rule:** write the matrix header as exactly `| Test description | Type | Target file | Task |`, with a closing pipe, give every row the same 4 cells in that order with one task number (`N` or `TASK N`) in `Task`, and append one row per test every later task adds; `bkit challenge merge` and the Fix-now task writer add both together.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: The issue's change shape carries a three-column matrix while the plan's table is the runbook's coverage map; converting one to the other gets the columns right only if the writer knows plan-check pins the exact header and row shape.
    remediation: Use the exact header `Test description | Type | Target file | Task` with a closing pipe, give every row 4 cells with one defined task number in `Task`, and add a row beside every test a later task appends; run `bkit tests plan-check` after any plan write.
  -
    schema: 3
    ts: 1794616171090
    firstTs: 1793021911996
    updates: 2
    kind: knowledge
    key: renumbering-a-workflow-leaves-instructions-md-local-entries-stale
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: utility
      step: manual
    references:
      - .bkit/instructions.md (Local Instructions, per-file `- source:` blocks)
      - .bkit/core/engine/tools/instructions-coverage.test.ts
      - .bkit/core/engine/tools/instructions.ts (syncCoverage)
      - "705"
      - #934
    summary: Renumbering a workflow's steps rewrites the step numbers inside its standing lines; `pnpm instructions:sync` refreshes each `.bkit/instructions.md` local entry reworded in place, but an entry whose line was deleted or moved past its unchanged neighbours stays a finding
    description: Every standing line (routes, gate items, step prose) is listed verbatim under that file's `- source:` block. `refreshLocal` in `.bkit/core/engine/tools/instructions.ts` rewrites an entry whose line was reworded in place (between the same unchanged entries, at least 50% alike, no tie) and prints `refreshed local entry`. A deleted line still fails `instructions-coverage.test.ts` with `local entry no longer in the file` and a new one with `no entry — add under`, so delete or add those entries by hand, then run `pnpm instructions:sync` again until it prints nothing.
    remediation: Rewrite the edited workflow's `- source:` block in `.bkit/instructions.md` in the same change (delete the retired lines, add the new wording), then re-run `pnpm instructions:sync` and `pnpm vitest run .bkit/core/engine/tools/instructions-coverage.test.ts`.
    status: ACTIVE
  -
    schema: 3
    ts: 1794616171092
    firstTs: 1793004573755
    updates: 2
    kind: knowledge
    key: instructions-store-clause-text-and-local-entries-need-hand-edits
    repo: cbartens/bkit
    bkit:
      version: 6.1.1
    by:
      workflow: utility
      step: manual
    references:
      - .bkit/instructions.md
      - .bkit/core/engine/tools/instructions.ts
      - .bkit/core/engine/tools/instructions-coverage.test.ts
      - .bkit/core/workflows/bkit-debug.md
      - .bkit/core/docs/templates/bkit-plan.md
      - #934
    summary: Editing a standing workflow / prompt / template line that a clause carries reds the instruction tools until the store's clause `text` block moves with it; `pnpm instructions:sync` refreshes a reworded local entry, but never a clause's own text
    description: - **Category:** tooling\n- **Symptom:** after an edit to a standing line (a list item, or a line carrying `NEVER` / `ALWAYS` / `→`), `pnpm test` fails with `instructions-coverage.test.ts` `"bkit-debug: local entry no longer in the file: …"` plus `".bkit/core/workflows/bkit-debug.md:108: no entry — add under #### bkit-debug: …"`, and `instructions.test.ts` fails `has no findings` (near-copy), `sync has nothing left to rewrite` and `every clause reaches the cut-off of one surface it applies to`.\n- **Root cause:** `.bkit/instructions.md` holds the corpus twice over. A `## Clauses` entry carries one shared sentence, matched as a substring of a carrier line, and a `## Local Instructions` entry per file holds every standing local line verbatim. `pnpm instructions:sync` rewrites the clause *instances* inside the carrier files, the generated copies and a local entry reworded in place; it never rewrites a clause's own `text` block. A shared line whose only two carriers both moved also drops under `SHARED_MIN.workflow` of 2, which reads as an underused clause.\n- **Fix or rule:** for a clause, edit it in the store — new wording in the ```` ```text ```` block, the old wording appended to ```` ```retired ```` (never a wording that is a prefix of its new text) — then run `pnpm instructions:sync` so every carrier takes it. A local entry reworded in place is rewritten by `pnpm instructions:sync` itself (it prints `refreshed local entry`); add a genuinely new line's entry, or delete a removed line's entry, by hand. Verify with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0) and a second `pnpm instructions:sync` that prints nothing, then run `instructions.test.ts`, `instructions-coverage.test.ts` and `instructions-sources.test.ts`.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent
    rootCause: `.bkit/instructions.md` is the one store for two kinds of record — `## Clauses` texts (substring-matched against carrier lines) and `## Local Instructions` entries (verbatim copies of each file's standing lines) — and `syncSources` / `syncClauses` / `syncCoverage` rewrite neither a clause's own text nor a local entry's line, so an edited line leaves the old store text dangling and the new line uncovered.
    remediation: Move the clause text in `.bkit/instructions.md` (old wording to `retired`, new wording to the ```` ```text ```` block), run `pnpm instructions:sync` so the carriers take it, then hand-edit every `## Local Instructions` entry whose file changed. Check with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0) plus a second `pnpm instructions:sync` that prints nothing.
    status: ACTIVE
  -
    schema: 3
    ts: 1795123484211
    firstTs: 1795123484211
    updates: 1
    kind: knowledge
    key: a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: utility
      step: manual
    references:
      - "1016"
      - https://github.com/cbartens/bkit/issues/1016
      - .bkit/core/engine/commands/workflow/plan-blocks.ts
      - .bkit/core/.bkit/workflows.md
    summary: The engine reads a backtick inside a code span of a plan line only when it is written `` \\` ``; a double-backtick span is not read, and a test name cannot end in a backslash
    description: - **Category:** tooling\n- **Symptom:** a `TEST FIRST` name written as a double-backtick span is cut at its first inner backtick, so `bkit tests red` records the test `missing` with no block and the planned-test lock compares the whole file.\n- **Cause:** every engine reader of plan lines shares one span rule, `CODE_SPAN` in `plan-blocks.ts`: a span ends at the first backtick that no backslash precedes. A span ending in a backslash therefore runs into the next span on the line.\n- **Formatter:** `prettier --write` removes the spaces around the spans that follow an escaped span on the same line. The file and the name still read back the same.\n- **Scope:** plan lines only. Prompt and workflow source lines follow the row `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`, which asks for a double-backtick span there.
    remediation: In a plan line write each backtick inside a code span as `` \\` ``. Do not end a test name in a backslash. Engine writers go through `codeSpan` in `plan-blocks.ts`, readers through `rawSpans` / `spansOf`.
    status: ACTIVE
  -
    schema: 3
    ts: 1795596130255
    firstTs: 1795596130255
    updates: 1
    kind: knowledge
    key: codex-desktop-writes-no-user-message-events
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: utility
      step: harvest-chat-scan
    references:
      - scripts/harvest/bkit-harvest.mjs
    summary: Codex Desktop chats hold the user's prompts only as `response_item` user messages, never as `event_msg` `user_message` events
    description: Codex CLI writes both an `event_msg` of type `user_message` and a `response_item` message with role `user`. Codex Desktop writes only the `response_item`. A reader that looks for `user_message` events finds zero prompts in Desktop chats. The `response_item` user messages also carry injected text (items starting with `<` such as `<environment_context>`, and a `# AGENTS.md` item).
    remediation: Read prompts from `response_item` messages with role `user`, and skip injected items that start with `<` or `# AGENTS.md`.
    status: ACTIVE
  -
    schema: 3
    ts: 1795596130256
    firstTs: 1795596130256
    updates: 1
    kind: knowledge
    key: codex-skill-invocation-is-a-markdown-link-in-the-prompt
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: utility
      step: harvest-chat-scan
    references:
      - scripts/harvest/bkit-harvest.mjs
      - docs/observability.md
    summary: A Codex skill invocation reaches the chat file as a markdown link `[$bkit-build](.../SKILL.md) #N`, anywhere in the prompt, not as a typed `/bkit-build`
    description: When the user picks a skill in Codex, the prompt text holds `[$bkit-<name>](<path to SKILL.md>)` followed by any arguments, and it can sit mid-sentence. Claude Code records starts differently: a `<command-name>/bkit-<name></command-name>` block with `<command-args>`, or a `Skill` tool call with `input.skill` and `input.args`. A matcher that only looks for `/bkit-<name> <number>` at the start of a prompt misses most real starts.
    remediation: Match all four start forms (Claude command block, Claude Skill call, Codex skill link, typed `/bkit-*` or `$bkit-*` anywhere) and allow starts with no issue number, as `docs/observability.md` lists.
    status: ACTIVE
  -
    schema: 3
    ts: 1795596130257
    firstTs: 1795596130257
    updates: 1
    kind: knowledge
    key: codex-guardian-reviewer-runs-as-subagents-marked-other-guardian
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: utility
      step: harvest-chat-scan
    references:
      - scripts/harvest/bkit-harvest.mjs
    summary: Codex's guardian (its safety reviewer) runs as subagent chats whose `session_meta.source.subagent` is `{other: "guardian"}`, with no agent type
    description: These subagents carry no `agent_type`, so a reader that names subagents by agent type labels them unknown. Counted as ordinary non-bkit agents, they flip a workflow chat's class away from workflow. They are the host's own reviewer, not agents the user or bkit started.
    remediation: Name them `codex-<other>` and leave host agents such as `codex-guardian` out of the bkit-vs-other agent comparison in `chatClass`.
    status: ACTIVE
  -
    schema: 3
    ts: 1795761827706
    firstTs: 1795761827706
    updates: 1
    kind: knowledge
    key: fk-referential-action-on-immutability-guarded-table-blocks-deletes
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: utility
      step: manual
    references:
      - "1113"
      - .bkit/core/docs/templates/bkit-audit-database.md
    summary: A foreign key with `ON DELETE SET NULL` or `CASCADE` on a table an immutability trigger guards makes deleting the referenced row fail
    description: Applies when a migration adds a foreign key to an append-only table, such as an audit or event ledger, that a trigger protects from UPDATE and DELETE. Nothing fails when the migration is applied. The failure appears later, when someone deletes a row the ledger points at, and the error names the trigger, not the foreign key.
    rootCause: The referential action is itself a write to the guarded table: `SET NULL` updates the referencing rows and `CASCADE` deletes them. The immutability trigger rejects that write, so the database rolls back the delete of the referenced row.
    remediation: Give an append-only table a plain `uuid` column with no foreign key, and accept that it can hold ids of rows that no longer exist. The database audit template checks for the pattern in Step 11 (Integrity).
    status: ACTIVE
  -
    schema: 3
    ts: 1795914778036
    firstTs: 1795914778036
    updates: 1
    kind: knowledge
    key: codex-spawn-agent-defaults-fork-turns-to-all
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: utility
      step: manual
    references:
      - "1111"
      - .bkit/core/engine/render/hosts.ts
      - .bkit/core/engine/install/modules/codex.ts
      - .bkit/core/.bkit/providers.md
    status: ACTIVE
    summary: Codex spawn_agent defaults fork_turns to "all", copying the full parent conversation and locking the parent model and reasoning effort
    rootCause: Codex MultiAgentV2 spawn_agent defaults fork_turns to "all" when omitted, and .codex/agents/*.toml exposes no fork_turns config key; full-history forks copy the parent thread history and ignore role model and reasoning_effort overrides.
    remediation: Rewrite Agent tool invocations in rendered Codex workflow skills (.agents/skills/bkit-*/SKILL.md) via applyCodexToolRewrites to spawn_agent with fork_turns: "none" and include the Subagent spawns protocol bullet covering retries and re-asks while keeping followup_task for continuations.
  -
    schema: 3
    ts: 1795966595889
    firstTs: 1795966595889
    updates: 1
    kind: knowledge
    key: bkit-generate-graph-refresh-reads-index-not-worktree
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: gemini-4-carbon
    references:
      - "1121"
      - package.json
      - scripts/graphify/bkit-graphify.sh
      - docs/capabilities.md
      - DETAILS.md
    summary: pnpm bkit:generate runs bkit:graph:refresh against git write-tree (the index), reverting unstaged docs/capabilities.md and DETAILS.md in subagent steps where git add is forbidden
    description: bkit-build-plan-tasks forbids git add and git commit, then runs pnpm bkit:generate after code edits. Because bkit:graph:refresh builds in a throwaway checkout of git write-tree (the staged index) rather than the working tree, running pnpm bkit:generate with an unstaged worktree overwrites docs/capabilities.md and DETAILS.md with HEAD's graph.
    rootCause: scripts/graphify/bkit-graphify.sh refresh reads git write-tree so human pre-commit runs exclude unrelated unstaged edits, whereas build subagents leave all code edits unstaged for bkit steps finish.
    remediation: After pnpm bkit:generate in an unstaged subagent step, run bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check so docs/capabilities.md and DETAILS.md match the working tree before bkit steps finish commits them.
  -
    schema: 3
    ts: 1796102244156
    firstTs: 1796099762852
    updates: 2
    kind: knowledge
    key: node-test-concurrency-needs-suite-option-and-off-thread-spawnsync
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: build
      step: build-plan-gaps-remediate-holistic
      subagent: bkit-build-plan-gaps-remediate
      model: gemini-4-carbon
    references:
      - 1103-shell-cancellation-test
      - .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
      - scripts/ci/bkit-test-awake.test.mjs
    summary: Top-level node:test concurrency requires bounded suite and worker-pool limits plus FIFO-safe t.after fixture slot release across multi-file runs
    rootCause: The node:test root harness defaults to concurrency 1 without --test-concurrency, synchronous spawnSync calls freeze the shared event loop unless run in worker_threads, multi-file node --test runs multiply intra-file concurrency across files and starve short child lookups under wide fan-out, and node:test runs t.after hooks in FIFO order while skipping finally blocks when a test times out.
    remediation: Schedule concurrent top-level node:test cases inside a describe suite with modest intra-file concurrency and worker_threads pool limits, isolate per-test state with AsyncLocalStorage, and release live-process fixture slots from an outer t.after hook registered before the test body after awaiting memoized fixture cleanups.
    status: ACTIVE
  -
    schema: 3
    ts: 1796120084658
    firstTs: 1796120084658
    updates: 1
    kind: knowledge
    key: plan-test-first-gt-separator-splits-as-junit-suite-path
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: plan
      step: plan-generate
      subagent: bkit-plan-generate
      modelSource: unavailable
    references:
      - .bkit/core/engine/commands/workflow/tests.ts
    summary: A TEST FIRST test title containing ' > ' is split as a JUnit suite path by testSpan and false-matches existing tokens
    description: In .bkit/core/engine/commands/workflow/tests.ts, testSpan falls back to name.split(' > ').pop() to extract the leaf of a JUnit 'suite > test' path, then matches that leaf as a whole word across the target test file.
    rootCause: A planned test title containing an inequality such as 'NORMAL_ATTEMPT > 1' splits on ' > ' into leaf '1', which matches any standalone '1' in the target file and classifies a brand-new test as an existing test to edit in place.
    remediation: Avoid literal ' > ' in TEST FIRST test titles (write 'after round 1' or 'greater than 1' instead) unless intentionally naming a JUnit suite hierarchy, and inspect the 'existing' array of 'bkit tests plan-check --json'.
    status: ACTIVE
  -
    schema: 3
    ts: 1796601328005
    firstTs: 1796601328005
    updates: 1
    kind: knowledge
    key: live-host-deny-checks-need-hook-free-config-and-stdin-prompt
    repo: cbartens/bkit
    bkit:
      version: 6.2.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: claude-opus-5-5
    references:
      - .bkit/core/.bkit/providers.md
    summary: A live host-deny check proves nothing unless the scratch repo loads no hook, and `claude -p --allowedTools "Bash" "<prompt>"` swallows the prompt
    description: Checking that Claude Code or OpenCode refuses a hard-deny command on its own needs a scratch repo outside the bkit checkout whose rendered config carries no hook. A copied `.claude/settings.json` still holds the `hooks` key and `.opencode/opencode.json` still holds the `plugin` list, and user-level Claude settings can add hooks. Separately, `--allowedTools` takes a variadic list, so a prompt passed after it is read as a tool name and the run exits with 'Input must be provided either through stdin or as a prompt argument'.
    rootCause: Rendered host config bundles hooks or plugins with the deny rows, and the Claude CLI parses `--allowedTools <tools...>` greedily.
    remediation: In the scratch copy run `jq 'del(.hooks)'` on .claude/settings.json and `jq 'del(.plugin)'` on .opencode/opencode.json, run Claude with `--setting-sources project`, and pipe the prompt on stdin (`echo "<prompt>" | claude -p ... --allowedTools "Bash" --output-format stream-json --verbose`). Create the bare origin with `git clone --bare` instead of a push, because the bkit guard refuses a push to a default branch even to a local folder.
    status: ACTIVE
  -
    schema: 3
    ts: 1796887684470
    firstTs: 1796862711986
    updates: 2
    kind: knowledge
    key: tracker-fallback-replacement-needs-authoritative-labels
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: claude-sonnet-5-5
    references:
      - #1135
      - .bkit/core/engine/commands/workflow/issues.ts
      - .bkit/core/engine/commands/workflow/workflows.ts
      - .bkit/core/.bkit/workflows.md
    summary: A replace-all tracker fallback needs authoritative current labels, including when its native write failed.
    description: A failed provider read must not turn an empty default into a full replacement. A successful read followed by a failed write must expose that fresh set to fallback, rather than an earlier supplied/default set. Preserve state and board fallback independently.
    rootCause: The native writer and printed fallback payload used different sources of label truth.
    remediation: Print labels: null whenever the engine read fails, with add/remove. The fallback makes one MCP read and writes labels read plus add minus remove, else the Step 1 --label snapshot plus add minus remove, else add alone (owner decision 1135-unknown-labels-write-rule-adds-only). Do not omit label writes. Keep an empty array distinct from unknown labels.
  -
    schema: 3
    ts: 1797056240409
    firstTs: 1797056240409
    updates: 1
    kind: knowledge
    key: gitignore-harvest-line-also-ignores-scripts-harvest
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-tasks
      subagent: bkit-build-plan-tasks
      model: claude-opus-5-5
    references:
      - .gitignore
      - scripts/harvest/fixtures/
      - scripts/harvest/fixture-report.mjs
    summary: The .gitignore line harvest/ also ignores scripts/harvest/, so new files there are silently left out of git status and commits.
    description: A new file under scripts/harvest/ (the five-host fixture home and its five-hosts-stats.md snapshot) does not show in git status, because the unanchored harvest/ pattern matches any folder named harvest. Separately, running an old bkit-harvest.mjs copy with its path as a node -e argument makes its main guard fire, because process.argv[1] then equals the script path.
    rootCause: The ignore pattern harvest/ is unanchored; the harvest's main guard compares process.argv[1] with its own path.
    remediation: Force-add new files under scripts/harvest/ with git add -f and list them in the step log. Pass an old harvest copy's path to node -e through an environment variable, not argv.
  -
    schema: 3
    ts: 1797056929538
    firstTs: 1797056929538
    updates: 1
    kind: knowledge
    key: harvest-repo-cache-makes-fixture-report-depend-on-test-order
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      subagent: bkit-build-plan-gaps-remediate
      model: claude-opus-5-5
    references:
      - scripts/harvest/bkit-harvest.mjs
      - scripts/harvest/bkit-harvest.test.mjs
      - scripts/harvest/fixture-report.mjs
    summary: A fixture report built with the shared bkit-harvest.mjs import in bkit-harvest.test.mjs names repos that earlier tests resolved, so it differs from a report built in a fresh process.
    description: bkit-harvest.mjs keeps a module-level repoCache, and buildLookup names every repo in it. Earlier tests in bkit-harvest.test.mjs resolve acme/widget, so the five-host fixture's Antigravity report shows widget#657 where the committed snapshot shows the fingerprint fp:76ac15c8df95.
    rootCause: repoCache in scripts/harvest/bkit-harvest.mjs is module state shared by every test in the file.
    remediation: Build a fixture report that is compared byte for byte from a fresh module instance: await import(`./bkit-harvest.mjs?<unique-tag>`).
  -
    schema: 3
    ts: 1797062076241
    firstTs: 1797062076241
    updates: 1
    kind: knowledge
    key: close-reads-every-host-chat-under-home-isolate-home-in-tests
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-tasks
    references:
      - "1208"
      - .bkit/core/engine/commands/workflow/run-facts.ts (modelsBlock)
      - .bkit/core/engine/commands/workflow/workflows.test.ts
      - .bkit/core/engine/commands/workflow/progress.integration.test.ts
    summary: `bkit workflows close` reads every host's chats under HOME to fill `outcome.models`; a test that closes a run must give it an empty HOME
    description: The close lists Claude, Codex, OpenCode, Cursor and Antigravity chats under HOME to find the run's chats and to match chats by repo, issue and time. A test fixture repo with a real-looking origin and a numeric issue makes every developer chat newer than the run start a match candidate, so a close test opened every file under ~/.codex/archived_sessions and ran for minutes.
    rootCause: Test fixtures dated in the past and the developer's real HOME: the matching pass reads every chat changed after the run start.
    remediation: In a test file that runs `bkit workflows close`, stub HOME to a fresh empty temp dir in `beforeEach` (`vi.stubEnv("HOME", dir)`) and restore it with `vi.unstubAllEnvs()`.
    status: ACTIVE
  -
    schema: 3
    ts: 1797062076242
    firstTs: 1797062076242
    updates: 1
    kind: knowledge
    key: macos-first-exec-of-a-fresh-script-takes-about-300-ms
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-tasks
    references:
      - "1208"
      - .bkit/core/engine/commands/lib.ts (readAncestry)
      - .bkit/core/engine/commands/lib.test.ts
    summary: On macOS a freshly written executable script takes about 300 ms to start the first time, so a spawn timeout under that fails against a test stub
    description: `readAncestry` spawns `ps`, and its tests replace `ps` with a shell script written to a temp dir just before the call. With a 250 ms spawn timeout the stub timed out on every run (ETIMEDOUT), while the real `ps` answers well within it.
    rootCause: macOS checks a newly written executable on its first run, which adds roughly 280 to 320 ms.
    remediation: Give spawned helpers that tests stub with fresh scripts a timeout of at least 1 s; `readAncestry` uses 1000 ms.
    status: ACTIVE
  -
    schema: 3
    ts: 1797128627439
    firstTs: 1797128627439
    updates: 1
    kind: knowledge
    key: harvest-script-imports-shared-chats-exports-outside-vitest
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-tasks
    references:
      - "1208"
      - .bkit/core/engine/shared/chats.ts
      - scripts/harvest/bkit-harvest.mjs
    summary: The harvest script imports exports of `shared/chats.ts` (such as `chatRuns`) that no engine file calls, and its tests run under `pnpm test:harvest`, not vitest
    description: An export of `.bkit/core/engine/shared/chats.ts` that no engine file calls can still be live: `scripts/harvest/bkit-harvest.mjs` imports and re-exports it. A `.ts`-only search and the vitest run of the engine's tests both miss that caller, so deleting the export passes the engine's tests and only `pnpm test:harvest` fails.
    rootCause: The harvest is a `.mjs` script tested by `node:test` through `tsx`, outside vitest's include list.
    remediation: Before removing or changing an export of `shared/chats.ts`, run `git grep -l` on it across `scripts/harvest/`, and run `pnpm test:harvest` after the change.
    status: ACTIVE
  -
    schema: 3
    ts: 1797726555990
    firstTs: 1796207152747
    updates: 2
    kind: knowledge
    key: changed-generated-shell-permission-rows-linger-as-consumer-rows
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
      model: claude-sonnet-5-5
      subagent: bkit-build-plan-gaps-remediate
    references:
      - .bkit/core/engine/install/write.ts
      - .bkit/core/engine/install/modules/opencode.ts
      - .bkit/core/engine/install/shell-permissions.ts
    summary: Changing a hook rule table leaves the old generated Bash(...) and permission.bash rows in an existing .claude/settings.json and .opencode/opencode.json unless the rows are registered in RETIRED_SETTINGS_ENTRIES
    description: After SHELL_DENY_TABLE rootGlobs moved from `~*` / `$HOME*` / `${HOME}*` back to delimited globs, `bkit upgrade` added the new rows but kept the six un-delimited rows in an existing .claude/settings.json and .opencode/opencode.json, so the over-deny the change fixed stayed in force.
    rootCause: Install merges with the existing file as base: a row the rendered template no longer carries is indistinguishable from a consumer-added row. Only exact values registered in the single RETIRED_SETTINGS_ENTRIES list (permissions.allow, map-key and hook-command rows) are taken back. Each removal is printed, and `bkit check` raises one `retired-settings-entry` advisory naming each file and entry.
    remediation: When a released generator output changes, add each dropped row to RETIRED_SETTINGS_ENTRIES as the matching row kind (list value, map key or hook command), with a docs/migrations.md row. The merge then removes it from Claude, OpenCode and hook files, reports it, and `bkit check` shows the `retired-settings-entry` advisory until `bkit upgrade` runs. For rows only an unreleased branch generated, remove them from the dogfood mirrors in the same change and confirm with `bkit check` (0 writes).
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854930
    firstTs: 1793001618237
    updates: 2
    kind: knowledge
    key: new-raw-gate-log-name-must-join-prettierignore
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - .prettierignore:42-47
      - .bkit/templates/prettierignore.example:42-47
      - .bkit/workflows.md:426
    summary: `prettier --check .` reflows a raw gate log it formats, so every run log must sit under `docs/plans/*/logs/**`, the one glob `.prettierignore` and `.bkit/templates/prettierignore.example` skip, and a command that writes a raw log anywhere else fails the format gate.
    rootCause: Raw runner output is not hand-written markdown: pnpm / vitest output opens with a blank line, and prettier's markdown parser then reflows the whole log. `.prettierignore` skips run logs with the single pattern `docs/plans/*/logs/**`, not one pattern per log name.
    remediation: Write a new raw gate log or run record under `docs/plans/{YYYYMM}/logs/{FID}/`, where it needs no ignore entry. A raw log written outside that tree needs its own pattern in both `.prettierignore` and `.bkit/templates/prettierignore.example` in the same change.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854931
    firstTs: 1783235804594
    updates: 5
    kind: knowledge
    key: kn-33-installfile-based-agent-command-writes-are-not-recorded-in
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-33
      - .bkit/core/engine/install/modules/core.ts (installFile, trackMirrorWrite)
      - .bkit/core/engine/commands/install/check.integration.test.ts
    summary: Host mirror writes reach `ws.writes` through `trackMirrorWrite`, not `installFile` — assert mirrors via the writeset or disk, and route any new mirror write through `trackMirrorWrite`
    description: `installFile()` (`.bkit/core/engine/install/modules/core.ts:75`) only copies/transforms a file and returns a boolean; it never touches `ctx.ws.writes`. Every mirror renderer (`renderClaudeAgentsCommands`, `renderCursorAgentsCommands`, `renderOpencodeAgentsCommands`, `renderCodexAgentsSkills`) records each write AND each orphan delete with `trackMirrorWrite(ctx, rel, written)` (`core.ts:556`), so `bkit check` exits 1 on mirror content drift and dry-run/install writesets match.
    rootCause: `installFile()` returns written/skipped; the writeset entry is pushed by the caller via `trackMirrorWrite` (`.bkit/core/engine/install/modules/core.ts:556`). A new mirror path that calls `installFile` without `trackMirrorWrite` is invisible to `bkit check` drift and to dry-run parity.
    remediation: When adding a host mirror write or orphan prune, pair every `installFile` / `removeOrphans` hit with `trackMirrorWrite`. Tests may assert mirror paths through `ws.writes` (the `dry-run-parity` suite in `.bkit/core/engine/commands/install/check.integration.test.ts`) or by `fs.readdirSync` on the destination; both see the same set.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854932
    firstTs: 1783235804577
    updates: 4
    kind: knowledge
    key: kn-16-multi-section-output-format-eof-append-landing-section-mus
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-16
      - BAR-155
      - .bkit/core/prompts/bkit-build-plan-verify.md
      - .bkit/core/prompts/bkit-build-challenge-1.md
      - .bkit/core/prompts/bkit-build-challenge-2.md
    summary: In a prompt's multi-section output format, the section an agent appends to at EOF with `echo {entry} >> {output}` must be the last section, or the appended entries land inside the section before it.
    description: - **Category:** agentic\n- **Symptom:** Agent appends gap findings at EOF of output file; entries land inside `## Notes` instead of `## Identified Gaps Log`, breaking downstream consumer parsing.\n- **Root cause:** `bkit-build-plan-verify.md` Output format had `## Identified Gaps Log` in the middle of a six-section skeleton. The Fix 1b `echo {finding} >> {output}` directive appends at EOF, which is after `## Notes` (the last section). Downstream gap-remediate consumers grep for `## Identified Gaps Log` and find gaps mixed into Notes.\n- **Fix or rule:** When an agent uses flat-append-at-EOF for a specific section, that section MUST be last in the Output format skeleton. Reorder so the append-target section is last. Same reason `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md` keep `## Findings Log` as their last section.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** high\n- **Source:** build-challenge\n- **Related:** BAR-155, `.bkit/core/prompts/bkit-build-plan-verify.md`, `.bkit/core/prompts/bkit-build-challenge-1.md`, `.bkit/core/prompts/bkit-build-challenge-2.md`
    rootCause: `bkit-build-plan-verify.md` Output format had `## Identified Gaps Log` in the middle of a six-section skeleton. The Fix 1b `echo {finding} >> {output}` directive appends at EOF, which is after `## Notes` (the last section). Downstream gap-remediate consumers grep for `## Identified Gaps Log` and find gaps mixed into Notes.
    remediation: When an agent uses flat-append-at-EOF for a specific section, that section MUST be last in the Output format skeleton. Reorder so the append-target section is last. Same reason `bkit-build-challenge-1.md` and `bkit-build-challenge-2.md` keep `## Findings Log` as their last section.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854933
    firstTs: 1783235804586
    updates: 4
    kind: knowledge
    key: kn-25-db-schema-state-persists-across-code-rollback-reset-requir
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-25
      - BAR-192
      - BAR-195
      - .bkit/templates/docs/deployments.md § Dev rollback runbook
      - .agents/rules.md § Security & Data
    summary: DB schema state persists across code rollback — reset required for schema-aware tests
    description: - **Category:** testing\n- **Symptom:** Rolling code back to a known-good SHA leaves the linked dev database carrying migrations from the rolled-out range. Schema-aware tests (e.g. `cdc-schema-assurance`) compare live DB structure against code expectations and fail on the clean rolled-back tree because the DB is ahead of the code.\n- **Root cause:** `git revert` rewinds the source tree only. Migrations applied during the rolled-out range stay materialised in the dev DB — there is no "unapply" for code-driven migrations. Any test that introspects the live schema sees columns / tables / RLS the code no longer declares.\n- **Fix or rule:** Follow the shipped Dev rollback runbook (`.bkit/templates/docs/deployments.md` § Dev rollback runbook): revert the bad range locally (`git revert`, never `git reset` or force-push `dev`); reset the dev DB by dropping your app-managed schemas `CASCADE` and truncating the migration ledger (`psql "$SUPABASE_DB_URL" ...` for Supabase); push the revert so CI's `bkit-tests-migration` lane re-applies every migration on the reverted tree — never apply by hand (`.agents/rules.md` § Security & Data: Migrations); re-seed fixtures once the lane is green.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** high\n- **Source:** phase\n- **Related:** BAR-192, BAR-195, `.bkit/templates/docs/deployments.md` (Dev rollback runbook)
    rootCause: `git revert` rewinds the source tree only. Migrations applied during the rolled-out range stay materialised in the dev DB — there is no "unapply" for code-driven migrations — so schema-introspecting tests flag drift.
    remediation: Follow `.bkit/templates/docs/deployments.md` § Dev rollback runbook: `git revert` the range (never `git reset` / force-push `dev`), drop app-managed schemas `CASCADE` + truncate the migration ledger, push the revert so `bkit-tests-migration` re-applies migrations (never apply by hand), then re-seed.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854934
    firstTs: 1793663239824
    updates: 2
    kind: knowledge
    key: reuse-stable-executable-for-shell-fixture-bodies
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - tests/fixtures/gh/bin/gh
      - tests/shell/bkit-gh-stub.bats
      - docs/testing.md
    summary: Reuse a stable executable when shell fixtures change their response bodies
    description: On the local host, six fresh executable shell fixtures had a 109.25ms median startup; identical interpreted bodies had a 5.45ms median, and aliases to the stable dispatcher had a 7.5ms median. Broad unit coverage amplified this startup cost into test timeouts. Executable resolution tracing confirmed the intended fake pnpm/gh paths and zero fetch calls.
    rootCause: Generating a new executable for each response repeats first-execution overhead; the response data does not require a new executable identity.
    remediation: Symlink each temporary tool name to the existing fixture dispatcher, store the body as a non-executable file, and restore its environment selector after each case. Clear the selector before interpreting the body so nested fixture fallback cannot recurse. Keep PATH lookup, real subprocesses, original assertions, timeout budgets and worker settings.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854935
    firstTs: 1792718455123
    updates: 2
    kind: knowledge
    key: wording-retired-prefix-of-new-text-and-loose-list-items
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - .bkit/core/engine/tools/instructions.ts:968-986
      - .bkit/instructions.md:71
      - package.json
    summary: A retired wording that is a prefix of its new text makes pnpm instructions:sync re-expand synced lines; a blank line inside a workflow list item makes prettier pad every block in it
    rootCause: instructions:sync rewrites any line that starts with a retired text into the clause text, so a retired block equal to the first part of the new text appends the new tail again on every run. Separately, one blank line inside a markdown list item makes prettier treat the item as loose and insert blank lines around every block in it, including tracker marker lines that must stay tight.
    remediation: When the old clause text is a prefix of the new one, leave the old text out of the retired block. In a tracker-block list item, keep the block free of blank lines (put the else-case in the lead-in sentence or as a Route bullet), then run prettier --check on the workflow files and instructions:sync twice to confirm it is idempotent.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854936
    firstTs: 1795596130254
    updates: 2
    kind: knowledge
    key: codex-compresses-old-chat-files-to-jsonl-zst
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - .bkit/core/engine/shared/chats.ts
      - scripts/harvest/bkit-harvest.mjs
      - c074b38f6
    summary: Codex compresses older chat files to `rollout-*.jsonl.zst`; a reader that matches only `.jsonl` silently skips them
    description: Under `~/.codex/sessions/` and `~/.codex/archived_sessions/`, Codex rewrites older chats from `rollout-*.jsonl` to zstd-compressed `rollout-*.jsonl.zst`. A scan that filters on `.jsonl` reports fewer chats with no error. Node 24 reads them with `zlib.createZstdDecompress()` piped into `readline`.
    remediation: Accept both `.jsonl` and `.jsonl.zst` and decompress the `.zst` stream before reading lines, as `jsonLines` in `.bkit/core/engine/shared/chats.ts` does; `scripts/harvest/bkit-harvest.mjs` imports it.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854937
    firstTs: 1783235804583
    updates: 7
    kind: knowledge
    key: kn-21-workflow-status-json-on-dev-for-all-five-workflows-single-t
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-21
      - BAR-187
      - BAR-183
      - BAR-184
      - .bkit/workflows.md § status.jsonl — workflow state SoT
      - .bkit/core/engine/ledgers/status.ts (fold)
    summary: Workflow state is append-only `status.jsonl` under `docs/plans/{YYYYMM}/logs/{FID}/`; it reaches `dev` only via squash-merge
    description: - **Category:** workflow\n- **Rule:** Workflow state lives in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` — append-only NDJSON (one event per line; prior lines never mutated), folded to derive current state. Canonical reducer `.bkit/core/engine/ledgers/status.ts` (`fold`). Workflows only; agents MUST NOT read or write it.\n- **Placement:** `build` / `debug` write and commit it on `feat/{FID}` via the per-step commits — NO mid-lifecycle `dev` push; state reaches `dev` once, at ship's PR squash-merge. `design` / `plan` do the same on a throwaway `feat/{FID}`; status and generated docs reach `dev` together via the Close-Workflow squash-merge (`docs({FID}): {phase} DONE`). `ship` books every step in its feature worktree (`BOOK_ROOT` = `{WORKTREE_PATH}`) and never checks out `dev`: pre-merge rows ride the PR, post-merge rows land with the Step 12 close commit built in a throwaway `origin/dev` checkout — the legitimate `dev` landing.\n- **Merge safety:** `docs/plans/**/status.jsonl merge=union` in `.gitattributes` — both branches' lines concatenate; the reader de-dupes on `(workflow, step, parentSha, at)` and orders by `at`.\n- **Mechanism:** `parentSha` is captured at step START via `git rev-parse HEAD`, before the step's commit.\n- **Type:** rule\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-187, BAR-183, BAR-184, `.bkit/workflows.md` § `status.jsonl` — workflow state SoT, `.bkit/core/engine/ledgers/status.ts`
    remediation: Derive state by folding `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`; never push status to `dev` mid-lifecycle.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854938
    firstTs: 1787780458700
    updates: 5
    kind: knowledge
    key: ship-step5-unconditional-dispatch-doubles-ci-on-every-rebase
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - ISSUE-261
      - .bkit/core/workflows/bkit-ship.md (Step 9 — Re-validate)
      - .bkit/core/engine/commands/workflow/runs.ts
      - .bkit/core/engine/shared/timeouts.ts
      - .github/workflows/bkit-ci.yml
      - 1b51b989
    summary: Ship Step 9 — Re-validate fired a second, duplicate CI run on every head move because it dispatched unconditionally instead of probing first
    description: Every ship that took Path B (rebase / gh pr update-branch) produced TWO completed CI runs on the SAME commit, seconds apart: one from the pull_request event the push itself fired, one from ship's own gh workflow run. Observed five times on feat/380-roadmap-analysis-refresh -- e.g. head 1b51b989 ran pull_request at 21:07:21 (run 33013836266) and workflow_dispatch at 21:07:52 (run 33013876939); same shape at ea6f17f7 (5s apart), ea37e5c8 (3s), bb981805 (3s), 11a74fd4 (9s). Doubled CI minutes and wall-clock on every rebase-integrating ship.
    rootCause: Step 9 — Re-validate dispatched `gh workflow run` on every head move with no check for a run already at that head, so the pull_request run the force-push had just triggered was ignored. The CI-Dispatch Gate's presence probe (build and debug) was not applied to ship, on the grounds that a dispatch-outcome verdict would mask 'essential tests skipped' -- a valid objection to the gate's pass semantics but not to its probe. ci.yml concurrency cannot absorb the duplicate either: pull_request runs group by head_ref while workflow_dispatch runs group by run_id, so the two land in different groups and neither cancels the other.
    remediation: Ship Step 9 — Re-validate runs `bkit runs revalidate`, which probes for a run at the validated head before any dispatch (`--until=present --dispatch-if-absent` internally, `.bkit/core/engine/commands/workflow/runs.ts:2893`; `SHIP_PROBE_ATTEMPTS` x `SHIP_PROBE_INTERVAL_S` = 6 x 10s in `.bkit/core/engine/shared/timeouts.ts`) and runs `gh workflow run {bkit.ciWorkflow}` only when no run is found; a blocked sleep (exit 81) or missing `gh` (exit 80) does not dispatch (`runs.ts:2026`) and hands off to the agent turn loop / MCP fallback. The probe is never a pass condition -- `bkit runs gate` at Step 10 — Merge Gate + Merge PR owns the verdict. Run targets are head-anchored (`headSha == head` in `runs.ts`), because without a guaranteed-fresh dispatch the newest run on the branch can be a completed run from a superseded head.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854939
    firstTs: 1784860301827
    updates: 4
    kind: knowledge
    key: d24-close-guard-scan-must-match-all-5-github-skip-tokens
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - "341"
      - .bkit/core/engine/commands/lib.ts
      - .bkit/core/engine/commands/workflow/prs.ts
      - .bkit/core/engine/commands/workflow/runs.ts
      - .bkit/core/engine/commands/workflow/branches.ts
      - .bkit/core/engine/commands/ci/ci.ts
    summary: GitHub Actions honours 5 CI-suppression tokens ([skip ci], [ci skip], [no ci], [skip actions], [actions skip], case-insensitive) -- a post-close scan checking only 2 of them is a silent D1-class regression
    rootCause: A scan site that carries its own hand-written token list drifts from the others; a list narrower than GitHub's five tokens, or a case-sensitive match, lets a CI-suppressing token through the authoritative post-close scan while the advisory pre-checks catch it.
    remediation: Match the full case-insensitive set at every site. Every site is TypeScript and shares one regex, `SKIP_CI_TOKEN` in `.bkit/core/engine/commands/lib.ts:1449` (used by `bkit prs`, `bkit runs`, `bkit branches`, and `bkit ci`'s `.husky/pre-push` CI-suppressor guard) — never add a local copy or a shell grep in a workflow file.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854940
    firstTs: 1787220066000
    updates: 6
    kind: knowledge
    key: gateguard-marker-migration-upgrade-has-its-own-detectmarkerstyle-twin
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - .bkit/core/engine/install/managed-block.ts
      - .bkit/core/engine/commands/install/install.ts
      - .bkit/core/engine/install/write.ts
      - .bkit/core/engine/commands/install/upgrade.ts
      - .bkit/core/engine/commands/install/uninstall.ts
      - .bkit/core/engine/commands/install/upgrade.integration.test.ts
      - #502
      - ef1f09a7
    summary: Adding a managed-block marker style touches three places: the MarkerStyle union, selectMarkers, and the detectMarkerStyle style list, all in managed-block.ts — missing one leaves upgrade or uninstall silently skipping files that use it
    rootCause: selectMarkers (`.bkit/core/engine/install/managed-block.ts:21`) is the one marker-pair table, used by the install writers and by stripManagedBlock / detectMarkerStyle in the same file. detectMarkerStyle (`managed-block.ts:150`) is the one content-based detector, shared by upgrade.ts (template sniffing), uninstall.ts (consumer files) and checks/after/managed.ts; it finds markers through findLineAnchoredMarkers, so only a marker alone on its line (bare or behind `# ` / `// `) counts. A style missing from its list returns null: upgrade then treats a markdown template as whole-file and uninstall preserves the file with the bkit block still in it.
    remediation: when adding a marker style, update all three places in managed-block.ts in the same change, add a detectMarkerStyle case to `.bkit/core/engine/install/write.test.ts`, and add a regression test that installs, tampers a probe INSIDE the managed block, then upgrades and asserts the probe is gone — a silent no-op would let it survive.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854941
    firstTs: 1783235804571
    updates: 6
    kind: knowledge
    key: kn-10-bkit-install-never-populated-canonicalhashes-until-after-fir
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-10
      - BAR-131
      - build-challenge C3
      - .bkit/core/engine/install/modules/core.ts (runCoreModule postDispatch)
      - .bkit/core/engine/install/version-file.ts (writeBkitVersion, isConsumerModified)
      - .bkit/core/engine/commands/install/upgrade.ts
      - .bkit/core/engine/commands/install/uninstall.ts
    summary: `bkit install` must record `canonicalHashes` on first install, not only after upgrade
    description: - **Category:** agentic\n- **Rule:** `runCoreModule` postDispatch (`.bkit/core/engine/install/modules/core.ts`) writes `.bkit/version` via `writeBkitVersion` (JSON) and fills `canonicalHashes` from the files written in this run (`ws.writes`). A path with no recorded hash makes `isConsumerModified` return `true` (`.bkit/core/engine/install/version-file.ts:141`), so with no hashes every existing file looks consumer-modified: upgrade reports a conflict instead of applying a changed template (`.bkit/core/engine/commands/install/upgrade.ts:229`) and uninstall preserves owned files instead of deleting them (`skip-unknown`, `.bkit/core/engine/commands/install/uninstall.ts:513`).\n- **Idempotence:** the write happens only when the pinned version changed or new canonical entries were recorded — a repeat install produces zero writes.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-131, `.bkit/core/engine/install/modules/core.ts` (`runCoreModule` postDispatch), `.bkit/core/engine/install/version-file.ts` (`writeBkitVersion`)
    rootCause: Upgrade and uninstall compare files against `canonicalHashes`; an install that records none makes every file look consumer-modified, so upgrade turns every template change into a conflict and uninstall deletes nothing it owns.
    remediation: Every code path that writes `.bkit/version` uses `writeBkitVersion` and populates `canonicalHashes` — never a plain-text version write.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854942
    firstTs: 1783235804576
    updates: 4
    kind: knowledge
    key: kn-15-sentinel-file-cleanup-must-bracket-the-write-stale-sentine
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-15
      - BAR-155
      - .bkit/core/engine/commands/workflow/worktrees.ts
      - .bkit/core/engine/commands/workflow/workflows.ts (SENTINELS)
      - .bkit/core/engine/commands/workflow/branches.ts
      - .bkit/core/workflows/bkit-ship.md
    summary: Sentinel-file cleanup must bracket the write — stale sentinels cause false Failure Path
    description: - **Category:** agentic\n- **Symptom:** After manually resolving a `git rebase` conflict outside the workflow, re-invoking `/bkit-build` or `/bkit-debug` immediately routes to the Failure Path even though the rebase is complete.\n- **Root cause:** `bkit-build.md` / `bkit-debug.md` Step 2 — Worktree Setup `touch .rebase-failed` sentinel is never removed on success or retry. The sub-step 3a existence check fires on the stale file from the prior failed run.\n- **Fix or rule:** Bracket every sentinel with explicit cleanup: (1) `rm -f` at the START of the bash block that writes the sentinel (clears stale-from-prior-run before any new attempt), and (2) `rm -f` in the Failure Path step after the sentinel is no longer needed. Pattern: create-write only inside the failure branch; delete-unconditionally at start of each attempt and at Failure Path exit. See `bkit-build.md` / `bkit-debug.md` Step 2 — Worktree Setup bash block.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** high\n- **Source:** build-challenge\n- **Related:** BAR-155, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`
    rootCause: `bkit-build.md` / `bkit-debug.md` Step 2 — Worktree Setup `touch .rebase-failed` sentinel is never removed on success or retry. The sub-step 3a existence check fires on the stale file from the prior failed run.
    remediation: Bracket every sentinel with explicit cleanup: (1) remove it at the START of each attempt that may write it (clears stale-from-prior-run before any new attempt), and (2) remove it on the Failure Path exit once it is no longer needed. Pattern: create only inside the failure branch; delete unconditionally at start of each attempt and at Failure Path exit. Implemented in `bkit worktrees` setup (`.bkit/core/engine/commands/workflow/worktrees.ts:2338-2340`), `bkit branches` rebase `--sentinel` (`branches.ts:902-904`), the Failure Path sentinel sweep (`SENTINELS`, `.bkit/core/engine/commands/workflow/workflows.ts:212,439`), and ship's `branches sync --sentinel` calls (`.bkit/core/workflows/bkit-ship.md:287,444,478`).
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854943
    firstTs: 1783235804587
    updates: 5
    kind: knowledge
    key: kn-26-chore-prefixed-pr-head-silently-skips-vercel-preview-d
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-26
      - BAR-200
      - KN-11
      - .bkit/core/workflows/bkit-debug.md
      - .bkit/core/workflows/bkit-ship.md
      - .bkit/workflows.md
      - .bkit/core/engine/commands/workflow/runs.ts (ciRequired)
      - docs/deployments.md
    summary: `^chore:`-prefixed PR HEAD silently skips Vercel preview + demotes CI to partial — regression gate never fires
    description: - **Category:** agentic\n- **Symptom:** Debug loop closes "successfully"; `/bkit-ship` squash-merges; the regression `/bkit-debug` claimed to fix resurfaces. The Vercel preview for the PR HEAD was cancelled with `Ignored Build Step` and CI ran a reduced lane set — e2e skipped. The CI conclusion still reported `success` because skipped is not failure.\n- **Root cause:** Two reinforcing mechanisms. (1) A `chore(...)` subject as PR HEAD: consumer Vercel projects commonly ship an `Ignored Build Step` regex `^chore:`, so Vercel cancels the preview and preview-dependent suites skip. (2) Skipped-step semantics: GitHub Actions reports `conclusion=success` when lanes were skipped, so a gate keyed on failed steps cannot tell "no test ran" from "all tests passed".\n- **Fix or rule:** (1) **Debug remediation commits as `fix({FID}): {description}`.** Step 7 — Failure Remediate and Step 8 — Failure Remediate Soak commit through `bkit steps finish --message="fix({FID}): ..."` (`.bkit/core/workflows/bkit-debug.md:678,705`); Step 9 — Push Remediation pushes with no intermediate `chore` commit, so `fix(...)` is branch HEAD (Gate 9, `.bkit/core/workflows/bkit-debug.md:739`). (2) **Ship merge gate.** Step 10 — Merge Gate + Merge PR runs `bkit runs gate`, which asserts a run exists at the merge head, completed, not cancelled, and the `bkit-tests-check` capstone is present and green (codes 10-15); it refuses skipped lanes only for those named in `bkit.testing.ciRequired` (code 16, opt-in) — `docs/deployments.md` merge-gate section. Ship Step 2's `ship-regression-guard` row is bookkeeping, not a prior-failed-step comparison.\n- **Type:** post-mortem\n- **Confidence:** high\n- **Severity:** critical\n- **Source:** phase\n- **Related:** BAR-200, KN-11, `.bkit/core/workflows/bkit-debug.md` Steps 7–9 + Gate 9, `.bkit/core/workflows/bkit-ship.md` Step 10, `.bkit/workflows.md` § CI / Vercel commit tags
    rootCause: Two reinforcing mechanisms. (1) A `chore(...)` subject as PR HEAD: consumer Vercel projects commonly ship an `Ignored Build Step` regex `^chore:`, so Vercel cancels the preview and CI's `decide` step downgrades to `partial` tier — Playwright/integration suites are skipped. (2) Skipped-step semantics: GitHub Actions reports the CI run `conclusion=success` even when half the steps were tier-capped out, so a gate keyed on failed steps cannot tell "no test ran" from "all tests passed".
    remediation: Debug remediation commits as `fix({FID}): {description}` and pushes it as branch HEAD (debug Steps 7-9). Ship Step 10's `bkit runs gate` asserts the capstone is green at the merge head; to refuse a skipped lane, name it in `bkit.testing.ciRequired` (code 16).
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854944
    firstTs: 1783235804588
    updates: 6
    kind: knowledge
    key: kn-27-playwright-artifacts-via-actions-upload-artifact-are-invis
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-27
      - BAR-201
      - KN-26
      - .bkit/core/workflows/bkit-debug.md (Step 4 — Fetch Context)
      - .bkit/templates/context/bkit-playwright.md (E2E_ARTIFACT)
      - .agents/context.md
      - .bkit/templates/.github/workflows/bkit-ci.yml
      - 605051db
      - ef1f09a7
    summary: Playwright artifacts via `actions/upload-artifact` are invisible to `gh run view --log-failed` — fetch separately
    description: - **Category:** agentic\n- **Symptom:** `@bkit-debug-failure-diagnose` on an e2e failure reads `debug-logs-ci-{DEBUG_ATTEMPT}.md` and sees only the bare `pnpm test:e2e` exit code + final summary line ("3 failed"). Per-test stack traces, expected/received diffs, console-capture, screenshots, video, and `trace.zip` are all missing. Diagnose attempts cycle on the same hypothesis (test runner config / Playwright version) because the actual failure context never reaches the agent.\n- **Root cause:** `gh run view --log-failed` returns the stdout/stderr of the failing GHA step only. Playwright's rich failure artifacts (per-test output under `test-results/`, the HTML viewer under `playwright-report/`, embedded traces / screenshots / videos) are uploaded via `actions/upload-artifact@v4` in a _separate_ GHA step that runs `if: failure() && steps.e2e.conclusion == 'failure'`. Artifacts live behind the `gh run download -n <name>` API and never appear in `--log-failed` output.\n- **Fix or rule:** Three coupled pieces:\n  1. **Consumer-side template** — `.bkit/templates/.github/workflows/bkit-ci.yml` (copy to `.github/workflows/bkit-ci.yml` and own it) ships `bkit-stub:e2e-artifacts` immediately after `bkit-stub:e2e`. Stub body uploads `playwright-report/` + `test-results/` to an artifact named `playwright-report`, 14-day retention, `if-no-files-found: ignore`. Both stubs must be uncommented together — `bkit-stub:e2e` without `bkit-stub:e2e-artifacts` produces no fetchable artifact; `bkit-stub:e2e-artifacts` without `bkit-stub:e2e` produces nothing to upload.\n  2. **Fetch path** — the e2e artifact fetch runs as a `context-fetch` block declared in `.agents/context.md` (mechanism at `.agents/context.md:17`), executed by debug Step 4 — Fetch Context (`.bkit/core/workflows/bkit-debug.md:508`).\n  3. **Artifact name is a knob** — `E2E_ARTIFACT="${E2E_ARTIFACT:-playwright-report}"` (`.bkit/templates/context/bkit-playwright.md:31`, the block a consumer copies into `.agents/context.md`). A consumer that renames the upload artifact must set `E2E_ARTIFACT` to match; otherwise the fetch comes back empty, and `if-no-files-found: ignore` keeps CI silent too.\n- **Conditional gating chain:** e2e step gates on `should_run_full || needs_e2e` (`should_run_full` ← the `[force full]` marker; #291 renamed it from `should_run_e2e`). If neither fires (e.g. KN-26 scenario — `decide` demoted to `partial`), e2e step is `skipped`, `steps.e2e.conclusion != 'failure'`, upload step also skipped, no artifact. Symmetric with the BAR-200 ship-side regression gate that catches the upstream cause (skipped previously-failing step).\n- **Type:** pattern\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-201, KN-26 (sibling — same milestone, closes both ends of the e2e-debug loop), `.bkit/core/workflows/bkit-debug.md` Step 4 — Fetch Context, `.agents/context.md` (`E2E_ARTIFACT`), `.bkit/templates/.github/workflows/bkit-ci.yml` (`bkit-stub:e2e` + `bkit-stub:e2e-artifacts`)
    rootCause: `gh run view --log-failed` returns the stdout/stderr of the failing GHA step only. Playwright's rich failure artifacts (per-test output under `test-results/`, the HTML viewer under `playwright-report/`, embedded traces / screenshots / videos) are uploaded via `actions/upload-artifact@v4` in a _separate_ GHA step that runs `if: failure() && steps.e2e.conclusion == 'failure'`. Artifacts live behind the `gh run download -n <name>` API and never appear in `--log-failed` output.
    remediation: Uncomment `bkit-stub:e2e` and `bkit-stub:e2e-artifacts` together in your own `.github/workflows/bkit-ci.yml` (copied from `.bkit/templates/.github/workflows/bkit-ci.yml`; bkit refreshes that reference copy on upgrade and CI never runs it), and keep the uploaded artifact name equal to `E2E_ARTIFACT` (default `playwright-report`) so the `.agents/context.md` fetch block finds it.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854946
    firstTs: 1783235804565
    updates: 6
    kind: knowledge
    key: kn-4-phase-3-runs-only-in-install-not-check-dry-run-parity
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-4
      - BAR-141
      - DE-4
      - .bkit/core/engine/checks/after/index.ts (runPostInstallCheck)
      - .bkit/core/engine/commands/install/install.ts
      - fd580708
    summary: Post-install Phase 3 runs in BOTH install and check — detectors are read-only
    description: - **Category:** agentic\n- **Symptom:** n/a (design rule — not a bug)\n- **Rule:** Phase 3 post-install re-detection runs unconditionally for `bkit install` and `bkit check` alike (`.bkit/core/engine/commands/install/install.ts:552-559`, not gated on `dryRun`). Every detector is read-only, so check emits the same advisory set install would emit against the same filesystem state.\n- **Mechanism:** `runPostInstallCheck(preflightAdvisories, cwd, suppressed)` has no `dryRun` parameter (`.bkit/core/engine/checks/after/index.ts:350-354`). `dryRun` changes only banner wording and drift reporting. Zero-advisory runs print no banner (`formatChecklist([])` returns `""`).\n- **Type:** pattern\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** phase\n- **Related:** BAR-141, DE-4, `.bkit/core/engine/checks/after/index.ts`, `.bkit/core/engine/commands/install/install.ts`
    rootCause: `bkit check` must stay read-only. Every Phase 3 detector is read-only, so running them in check keeps install/check advisory parity with no side effects.
    remediation: Expect Phase 3 advisories from both `bkit install` and `bkit check`. Never add a side-effecting detector to Phase 3 — it would break check's read-only contract. `runPostInstallCheck` has no `dryRun` parameter; do not reintroduce one to suppress check-mode output.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854947
    firstTs: 1783235804556
    updates: 6
    kind: knowledge
    key: kn-core-5-renovate-s-tag-sha-pinning-ignores-enabled-false-fence
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-CORE-5
      - .bkit/templates/.github/renovate.json5
      - .bkit/templates.md § Dependabot and Renovate
      - docs/deployments.md § Dependency updaters
      - .github/renovate.json5
      - ef1f09a7
    summary: Renovate's tag→SHA pinning ignores `enabled: false` — keep Renovate off a file via `ignorePaths`
    description: - **Category:** integrations\n- **Symptom:** Renovate repeatedly opens a `chore(deps): Pin dependencies` PR pinning the `uses:` action tags of a workflow fenced only by a packageRule `matchFileNames` + `enabled: false`. Closing it — even with the branch deleted — brings it back on the next scan.\n- **Root cause:** `enabled: false` suppresses _version updates_, but the `github-actions` manager still SCANS the file and Renovate's tag→SHA `pinDigests` (enabled globally for github-actions) is applied anyway — so the Pin PR keeps getting created.\n- **Fix or rule:** List the file in `ignorePaths` — Renovate then does not scan it at all, the only thing that stops the pinning; `enabled: false` is NOT sufficient. The shipped example (`.bkit/templates/.github/renovate.json5`) ignores `**/node_modules/**`, `**/dist/**`, `**/build/**`, `.bkit/templates/**` and `.agents/skills/**`; workflows a consumer copied from `.bkit/templates/` (`bkit-ci.yml`, `bkit-cloud.yml`, `bkit-renovate.yml`) are theirs and stay out of `ignorePaths` so their pins refresh. bkit's own `.github/renovate.json5` uses the same `ignorePaths` (`.github/renovate.json5:116-131`).\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** human\n- **Related:** `docs/deployments.md` (§ GitHub Actions pinning, § Dependency updaters), `.bkit/templates.md` § Dependabot and Renovate, `.bkit/templates/.github/renovate.json5`, `.github/renovate.json5`
    rootCause: `enabled: false` suppresses _version updates_, but the `github-actions` manager still SCANS the file and Renovate's tag→SHA `pinDigests` (enabled globally for github-actions) is applied anyway — so the Pin PR keeps getting created.
    remediation: List the file in `ignorePaths` — the only thing that stops the pinning; `enabled: false` is NOT sufficient. Keep copied workflows (`bkit-ci.yml`, `bkit-cloud.yml`, `bkit-renovate.yml`) out of `ignorePaths` so their pins refresh; bkit's own `.github/renovate.json5` matches the template's `ignorePaths`.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854948
    firstTs: 1785585600000
    updates: 6
    kind: knowledge
    key: kn-lint-prose-gitignored-styles-silently-disable-gate-in-worktrees
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - package.json
      - .bkit/core/engine/commands/ci/ci.ts:542
      - .bkit/core/engine/checks/after/tools.ts
      - 765-prose-gate-fails-when-vale-or-styles-unavailable
    summary: bkit:lint:prose treated a gitignored, absent .vale/styles/write-good the same as an absent vale binary, so the pre-commit prose gate silently self-disabled in every worktree and fresh checkout
    description: - **Category:** tooling\n- **Symptom:** commits made from a git worktree passed pre-commit, then the SAME content failed prose linting the moment it was committed from the main clone. A write-good error rode along in three worktree commits undetected.\n- **Root cause:** `bkit:lint:prose` gated on `command -v vale && [ -d .vale/styles/write-good ]` and, on failure, echoed one quiet line and exited 0. `.vale/styles/write-good` is gitignored (`vale sync` downloads it), so it is absent in every fresh checkout AND every `git worktree add` — `.vale/styles/Bkit` IS tracked, so the parent dir exists and nothing looks wrong.\n- **Fix or rule:** a gate whose enabling data is gitignored must self-heal or fail, never skip with a pass. `bkit ci prose` (what `bkit:lint:prose` runs) copies write-good from the main worktree (`git rev-parse --git-common-dir`, zero network), falls back to `vale sync`, and fails if neither worked (`.bkit/core/engine/commands/ci/ci.ts:542`). A missing vale binary fails too (`765-prose-gate-fails-when-vale-or-styles-unavailable`).\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** high\n- **Source:** human\n- **Related:** BAR-138 (F9 guard), #765, `.bkit/core/engine/commands/ci/ci.ts`
    rootCause: bkit:lint:prose treated absent gitignored .vale/styles/write-good identically to an absent vale binary and soft-skipped with exit 0. The styles dir is missing in every fresh checkout and worktree, so the pre-commit prose gate reported success while enforcing nothing.
    remediation: self-heal the recoverable case (copy write-good from the main worktree via git rev-parse --git-common-dir, then vale sync as fallback) and fail when self-heal does not work or the vale binary is absent. Generally: a gate whose enabling data is gitignored must self-heal or fail, never report a pass it did not check.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854949
    firstTs: 1784505600000
    updates: 5
    kind: knowledge
    key: opencode-go-models-not-on-zen-v1-models-endpoint-modelsdev-is-truth
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - "205"
      - .bkit/prompts.md
      - .bkit/providers.md
      - .bkit/core/engine/install/modules/opencode.ts
      - .bkit/core/engine/shared/egress.ts (OPENCODE_PROVIDERS)
      - 8badea26
      - https://models.dev/api.json
    summary: OpenCode Go premium models (kimi-k3, qwen3.7-plus) are invisible to the /zen/v1/models REST probe — Zen and Go are two separate models.dev providers with different endpoints; models.dev is the source of truth
    description: - **Category:** provider-integration / model-curation\n- **Symptom:** curating bkit's opencode model column against `curl https://opencode.ai/zen/v1/models` reported Kimi K3 as 'not live on OpenCode Go' when the opencode app's model selector clearly listed 'Kimi K3 (2x usage)' under OpenCode Go. Adding an API key to the same endpoint did NOT change the result. A chat round-trip to `https://opencode.ai/zen/v1/chat/completions` with model `kimi-k3` returned `ModelError: Model kimi-k3 is not supported`.\n- **Root cause:** OpenCode Zen and OpenCode Go are TWO DISTINCT providers on models.dev — `opencode` ('OpenCode Zen', api `https://opencode.ai/zen/v1`) and `opencode-go` ('OpenCode Go', api `https://opencode.ai/zen/go/v1`). The `/zen/v1/models` REST endpoint returns ONLY the Zen catalog; Go-only premium models never appear there regardless of auth. The opencode app populates its model selector from models.dev.\n- **Fix or rule:** Curate opencode model pins from `https://models.dev/api.json` (providers `.opencode` and `.["opencode-go"]` `.models`), NEVER from `/zen/v1/models` alone. Tool-call-smoke Go pins against `https://opencode.ai/zen/go/v1/chat/completions`. bkit ships two providers `opencode-zen` + `opencode-go`, both emitting a minimal `provider.<id>` with only `options.apiKey: "{env:BKIT_OPENCODE_API_KEY}"` — no npm driver, no baseURL (`.bkit/providers.md:812`). One `BKIT_OPENCODE_API_KEY` covers both. `--opencode=<provider>` is a strict allowlist (`OPENCODE_PROVIDERS`: `openrouter`, `ollama`, `opencode-zen`, `opencode-go` — `.bkit/core/engine/shared/egress.ts:8`); no bare `opencode` alias exists.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** medium\n- **Scope:** bkit-repo\n- **Source:** agent\n- **Related:** `.bkit/providers.md` § Models (Per-provider live model lookup recipe); `.bkit/prompts.md` § Models Live model-ID verification.
    rootCause: OpenCode Zen and OpenCode Go are two distinct models.dev providers (`opencode` at https://opencode.ai/zen/v1 and `opencode-go` at https://opencode.ai/zen/go/v1). The /zen/v1/models REST endpoint returns only the Zen catalog, so Go-only premium models (kimi-k3, qwen3.7-plus, qwen3.7-max) are invisible to it regardless of auth. The opencode app reads its catalog from models.dev, not that endpoint.
    remediation: Curate opencode pins from https://models.dev/api.json (providers .opencode and .['opencode-go']), never from /zen/v1/models alone. Smoke Go pins against https://opencode.ai/zen/go/v1/chat/completions. bkit ships two providers opencode-zen + opencode-go (minimal provider blocks keyed by BKIT_OPENCODE_API_KEY, no npm driver or baseURL); the provider flag is a strict allowlist with no bare `opencode` alias.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854950
    firstTs: 1784853543246
    updates: 4
    kind: knowledge
    key: ci-skip-token-leaks-via-squash-merge-body-not-just-title
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - "341"
      - "703"
      - .bkit/core/workflows/bkit-ship.md
      - .bkit/core/engine/commands/workflow/prs.ts (mergePr)
      - git show c9a58f73^:docs/plans/202607/341-three-runtimes-design.md
      - git show c9a58f73^:docs/plans/202607/logs/341-three-runtimes/build-input.md
    summary: [skip ci] can suppress CI on dev by riding in the squash-merge BODY (concatenated intermediate commit subjects), not just the PR title — a title-only assertion misses it
    description: Incident: a ship of #703 squash-merged 16 commits into one PR; one intermediate commit subject was `chore(690-header-nav-shell): worktree-setup bkit [skip ci]`. GitHub Actions scans the merge commit's subject AND body for suppression tokens. `gh pr merge --squash` without an explicit `--body ""` defaults to a body that concatenates every commit's subject line, so the token leaked into the merge body even though the PR TITLE carried none. The workflow's only mechanised check at the time was a PR-title grep (never scans the resulting merge body); the backstop was an after-the-fact `gh run list` check, not a preventive assertion.
    rootCause: gh's `--squash` default body behaviour (concatenate commit subjects) plus a title-only skip-token assertion that never re-scans the body it actually produces.
    remediation: Merge/commit bodies that land work MUST be skip-token-free on every transport (`.agents/rules.md` § Git, CI & Merges — shared invariant, not owned by one call site). Ship merges through `bkit prs merge`, which runs `gh pr merge --squash --subject <skip-token-free subject> --body ""` (`mergePr`, `.bkit/core/engine/commands/workflow/prs.ts:718`). The MCP `merge_pull_request` fallback passes the printed subject as `commit_message` with an empty body, never the tool's default. A title-only pre-merge assertion is NOT sufficient by itself — treat it as one layer, not the guarantee.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854951
    firstTs: 1785277427751
    updates: 4
    kind: knowledge
    key: rendered-mirror-diff-nonempty-by-construction-tracker-resolution
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - "384"
      - git show c9a58f73^:docs/plans/202607/384-ship-bookkeeping-plan-2.md
      - .bkit/core/workflows/bkit-ship.md
      - .bkit/core/engine/commands/install/check.ts (reportCheckDrift)
      - .bkit/core/engine/audits/repo/dogfood-templates.test.ts
    summary: Source-to-rendered-mirror diff is non-empty by construction; authoritative drift check is bkit check, not a raw diff
    description: A raw `diff .bkit/core/workflows/<file>.md .claude/commands/<file>.md` is NON-empty because the source carries `<!-- bkit:tracker {github,linear,true} start/end -->` template markers for ALL trackers, which `bkit install` resolves to the configured tracker and strips during render. The authoritative mirror-drift check is `bkit check` exiting 0: host mirrors push would-writes (content drift or orphan delete) into the writeset, and any would-write prints `N write(s) would occur — DRIFT DETECTED` and exits 1 (`.bkit/core/engine/commands/install/check.ts:46-73`). "Byte-identical" applies ONLY to (a) adopted template copies at the repo root (`scripts/<tool>/` etc.) against `.bkit/templates/`, after the edits `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lists, and (b) the templates-content snapshot enforcing rendered<->rendered idempotency — NEVER to source<->mirror.
    rootCause: tracker template resolution is fundamental to bkit mirror rendering; a Done-when or gate claim that a source<->mirror `diff` is empty is never literally satisfiable.
    remediation: Word any mirror-drift Done-when / gate checkbox as: `bkit check` exits 0 with no `DRIFT DETECTED` AND `bkit install` reports 0 writes. Do NOT assert source<->mirror byte-identity.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854952
    firstTs: 1783235804595
    updates: 5
    kind: knowledge
    key: kn-34-opencode-spec-churn-pin-the-probed-version-not-a-naive-ne
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-34
      - #245
      - .bkit/core/engine/render/hosts.ts (applyOpencodeAgent transform)
      - git show c9a58f73^:docs/plans/202606/logs/245-opencode-provider-host/spike-verdict.md
    summary: opencode spec churn — pin the probed version, not a naive next-digit bump
    description: - **Category:** agentic\n- **Symptom:** After upgrading opencode or updating `opencode.json`, agents fail to launch or plugin API calls are rejected with schema errors.\n- **Root cause:** opencode's plugin spec, frontmatter fields (`reasoningEffort`, provider config shape), and command-file syntax change between releases without a stable semver contract. Naively bumping a version number or copying from release notes produces configs that may never have existed in the actual binary.\n- **Fix or rule:** Probe the installed opencode binary for its supported field names and plugin API shape before updating `opencode.json`. Read `.opencode/opencode.json` against the opencode docs for the version that `opencode --version` reports. When in doubt, copy from a fresh `opencode init` output with that version, not from examples in issues or READMEs that may lag the release.\n- **Type:** gotcha\n- **Confidence:** medium (observed during #245 spike; spec drift confirmed across minor releases)\n- **Severity:** normal\n- **Scope:** consumer\n- **Source:** agent\n- **Related:** #245, `.bkit/core/engine/render/hosts.ts` (applyOpencodeAgent transform), `docs/plans/202606/logs/245-opencode-provider-host/spike-verdict.md`
    rootCause: opencode's plugin spec, frontmatter fields (`reasoningEffort`, provider config shape), and command-file syntax change between releases without a stable semver contract. Naively bumping a version number or copying from release notes produces configs that may never have existed in the actual binary.
    remediation: Probe the installed opencode binary for its supported field names and plugin API shape before updating `opencode.json`. Read `.opencode/opencode.json` against the opencode docs for the version that `opencode --version` reports. When in doubt, copy from a fresh `opencode init` output with that version, not from examples in issues or READMEs that may lag the release.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854953
    firstTs: 1793659952583
    updates: 2
    kind: knowledge
    key: tests-command-shared-lock-classifier-import-direction
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - "724"
      - .bkit/core/engine/commands/lib.ts
      - .bkit/core/engine/commands/workflow/tests.ts
      - .bkit/core/engine/commands/workflow/tests-changed.ts
      - .bkit/core/engine/commands/workflow/tests-changed.test.ts
    summary: Shared tests-lock helpers must not create a cycle between the test command modules
    description: Importing tests-changed.ts first exposed an undefined testsCommand.verbs.changed; all ten command cases then failed when runCommand read exitCodes. The normal CLI import order hid the problem, while the existing direct-module unit tests reproduced it.
    rootCause: tests.ts captures testsChangedVerb in its command specification during module initialization. A reciprocal static import from tests-changed.ts back to tests.ts can evaluate that capture before the exported verb constant is initialized.
    remediation: Keep the pure classifier and holder extractor in commands/lib.ts and import them directly in both command modules. tests.ts may re-export classifyLockOutcome for its public test API; tests-changed.ts should not depend on that re-export. Verify the direct-module tests-changed.test.ts as well as CLI integration cases.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854954
    firstTs: 1791790263338
    updates: 2
    kind: knowledge
    key: 495-figma-remote-mcp-dcr-403-host-grant-does-not-bypass-upstream-client-allowlist
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - "495"
      - .bkit/providers.md
      - .agents/context.md
      - https://github.com/sst/opencode/issues/3875
      - https://github.com/anomalyco/opencode/pull/38360
      - https://workos.com/blog/figma-mcp-403-forbidden-client-name
    summary: The `.agents/context.md` Allowed MCP servers grants stop only the agent host from prompting, so a remote MCP server that allowlists OAuth Dynamic Client Registration by exact client_name, such as Figma's, still returns 403 to an unlisted host (OpenCode) while the same tokenless config connects on Claude Code and Cursor.
    description: - **Category:** integrations\n- **Symptom:** a consumer lists `figma` in `.agents/context.md`; bkit writes the correct host grants (`figma_*: allow` in `.opencode/opencode.json`, `mcp__figma__*` in `.claude/settings.json`, `Mcp(figma:*)` in `.cursor/cli.json`) — yet connecting from OpenCode fails with "Dynamic client registration failed: HTTP 403", body the plain word "Forbidden".\n- **Root cause:** two independent gates. The host gate (this feature) controls tool-permission prompts. The server gate (Figma) controls OAuth client registration at `https://api.figma.com/v1/oauth/mcp/register`, allowlisted by exact `client_name` against the Figma MCP Catalog; the `mcp:connect` scope is unavailable to self-registered Figma OAuth apps ("Invalid scopes for app") and PATs are rejected by the MCP endpoint. Figma-confirmed intentional while in beta; new-client onboarding paused behind the catalog waitlist.\n- **Fix or rule:** wherever "Allowed MCP servers" is documented (`.bkit/providers.md`, the context template), state that a listed server is pre-approved on the host, NOT guaranteed connectable — servers may impose their own upstream client gates. There is no token fallback to document for Figma: browser OAuth on an allowlisted host, or the desktop-app server `http://127.0.0.1:3845/mcp` (Dev/Full seat, no write-to-canvas) on unlisted ones. NEVER ship client-name-spoofing workarounds in bkit.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** human\n- **Related:** #495; consumer ledger row `figma-remote-mcp-oauth-dcr-403-client-allowlist-use-desktop-server` in example-org/consumer-a
    rootCause: Figma's remote MCP server allowlists Dynamic Client Registration by client_name, so a host-level permission grant (#495) cannot make an unlisted client connect — the server rejects the OAuth registration before any host grant matters.
    remediation: Document the host-grant vs server-gate split where Allowed MCP servers is described; for Figma on unlisted hosts point consumers at the desktop-app server http://127.0.0.1:3845/mcp; track sst/opencode#3875 and anomalyco/opencode#38360 for OpenCode's own registration.
    status: ACTIVE
  -
    schema: 3
    ts: 1797821854955
    firstTs: 1785319604635
    updates: 4
    kind: knowledge
    key: 363-workflow-md-shell-var-does-not-survive-bash-tool-call-boundary
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - "363"
      - .bkit/core/workflows/bkit-ship.md
      - .bkit/core/workflows/bkit-build.md
      - .bkit/core/workflows/bkit-debug.md
      - git show c9a58f73^:docs/plans/202607/logs/363-widen-bkit-cloud-trigger/build-challenge.md
    summary: A shell variable such as `${LABELS:-}` in a `.bkit/core/workflows/*.md` bash fence expands empty unless the same Bash tool call sets it, because an earlier MCP call or numbered step ran in a different shell.
    rootCause: *.bkit/core/workflows/*.md files are natural-language instructions executed by an LLM agent turn-by-turn; each fenced bash block the agent runs is typically its own subprocess/tool-call with no persisted state from a prior tool-call. Writing `echo "${LABELS:-}"` in a bash fence several steps after a `LABELS` value was extracted via an MCP call (a separate tool-call) silently expands to empty every time, because the variable was never assigned IN that shell invocation.
    remediation: Two idioms fix it, matching bkit-build.md/bkit-debug.md precedent: (1) re-derive the value in the SAME bash fence it is used (e.g. gh CLI call), or (2) materialise it into a mktemp handoff file immediately adjacent to the original read (same numbered step) and pass the file path forward via GITHUB_ENV / an explicit variable, then read-and-fallback at the point of use (`if [ -f "$HANDOFF_FILE" ]; then ...; else <same-block re-derive>; fi`). Never write bare `${VAR:-}` in a bash fence and assume an earlier step (even a few lines above) populated it — verify the SAME fenced bash block both sets and uses it, or that a handoff file/GITHUB_ENV var carries it forward.
    status: ACTIVE
  -
    schema: 3
    ts: 1797822097335
    firstTs: 1783235804590
    updates: 8
    kind: knowledge
    key: kn-29-bkit-lints-itself-with-a-narrower-lint-prose-than-it-ships
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: utility:bkit-utility-update-knowledge
      subagent: bkit-utility-update-knowledge
      modelSource: unavailable
    references:
      - KN-29
      - #195
      - #179 (introduced the prose)
      - KN-23 (CI is the only authoritative gate — but only over the files it actually lints)
      - package.json (bkit:lint:prose)
      - .bkit/core/engine/install/manifest.ts (gate scripts)
      - .bkit/templates/.vale.ini
      - 8badea26
      - fd580708
      - package.json:77
      - d51b44bc4
      - 747-consumer-stories-cut-to-the-lesson
    summary: Lint the artifacts you ship with the config you ship — bkit's own `bkit:lint:prose` must cover every shipped `.md`
    description: - **Category:** tooling\n- **Rule:** bkit writes no `bkit:lint:prose` script to consumers. Core seeds only the `bkit:gate:*` names, add-if-missing (`seedCorePackageJsonScripts`); the tool scripts the gates chain (`bkit:lint:prose` among them) are the consumer's, listed in `.bkit/templates.md`, and the `gate-missing-called-scripts` advisory names any that are missing (`.bkit/core/engine/install/manifest.ts:220-225`). bkit's repo `bkit:lint:prose` (`package.json:77`) runs `bkit ci prose` over an explicit glob list: `.agents/*.md`, `.bkit/core/.bkit/*.md`, `.bkit/core/workflows/**/*.md`, `.bkit/core/prompts/**/*.md`, `.bkit/core/.agents/*.md`, `.bkit/core/docs/**/*.md`, `.bkit/templates/**/*.md` (which covers the shipped doc starters in `.bkit/templates/docs/`), `docs/*.md`, root `*.md`. Any shipped prose outside that list can fail a consumer's prose gate while bkit stays green. Commit, push and CI all run the same `pnpm bkit:lint:prose`.\n- **Keep:** fix canonical prose, never loosen the rule. Managed-block prose can only be fixed upstream — a consumer rewording it drifts a canonical file.\n- **Vale config:** `.bkit/templates/.vale.ini` is a template: bkit never overwrites a consumer's `.vale.ini`. The one in-place edit is the `House` → `Bkit` style migration (`migrateValeHouseStyle`, `docs/migrations.md`), which renames the moved rules' `House.<rule>` toggles and the `BasedOnStyles` entry. A template change reaches consumers only as the refreshed reference copy in their `.bkit/templates/` (`bkit upgrade` lists changed paths); they merge it into their own copy. The template exempts `[**/docs/plans/**/*.md]` and `[**/.bkit/templates/**/*.md]` from slop/hedging/write-good rules. Vale merges `BasedOnStyles` across matching scopes and an empty `BasedOnStyles =` inherits rather than disables, so turn rules off with `<Style>.<Rule> = NO`. Prefix scope globs with `**/` so lint-staged's absolute paths match.\n- **Type:** gotcha\n- **Confidence:** high\n- **Severity:** normal\n- **Source:** consumer-friction\n- **Related:** #195, #179, KN-23, `package.json` (`bkit:lint:prose`), `.bkit/core/engine/install/manifest.ts`, `.bkit/templates/.vale.ini`, `.bkit/templates.md`
    rootCause: A repo gate narrower than the shipped gate: files bkit ships but never lints reach consumers unchecked.
    remediation: When bkit starts shipping a new `.md` location, add it to the repo `bkit:lint:prose` file list in the same change.
    status: ACTIVE
  -
    schema: 3
    ts: 1798083181570
    firstTs: 1798083181570
    updates: 1
    kind: knowledge
    key: opencode-auto-asks-only-with-an-experimental-tool-auto-policy
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: chat
    references:
      - "1234"
      - .bkit/core/engine/install/modules/opencode.ts
      - .bkit/core/.bkit/providers.md
    summary: OpenCode's `--auto` approves every `ask` rule, and only a `policies` row with action `experimental.tool.auto` and effect `deny` makes it show the prompt.
    description: Seen on OpenCode 2.6.5. The resource is `shell:` plus a glob over the command as written, quotes included, so a command with the quotes dropped does not match. Within one config file the last matching policy wins; a match in the user's global config overrides the project's.
    remediation: Keep bkit's rows last in `policies`, and let the guard refuse every spelling the rows do not match.
    status: ACTIVE
  -
    schema: 3
    ts: 1798083181571
    firstTs: 1798083181571
    updates: 1
    kind: knowledge
    key: codex-app-server-thread-start-saves-folder-trust
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: chat
    references:
      - "1234"
      - .bkit/core/.bkit/providers.md
    summary: A live check that starts a Codex `app-server` thread in a scratch folder can add that folder to `~/.codex/config.toml` as trusted.
    description: Seen on Codex CLI 0.179.0: after `thread/start` with a writable sandbox, the user's config held a `[projects."<folder>"]` entry with `trust_level = "trusted"`. The app server also loaded no project hooks there, even with `--dangerously-bypass-hook-trust`, while `codex exec` with that flag ran them.
    remediation: Take a checksum of `~/.codex/config.toml` before a live check, compare it afterwards, and remove only the entry the check added. Test a project hook with `codex exec`, not with the app server.
    status: ACTIVE
  -
    schema: 3
    ts: 1798112621398
    firstTs: 1798112621398
    updates: 1
    kind: knowledge
    key: macos-unix-socket-path-104-bytes-long-tmpdir-breaks-tsx-ipc
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-plan-gaps-remediate
    references:
      - 1143-guard-refuse-instead
      - .bkit/core/engine/commands/ci/ci.test.ts
    summary: A long TMPDIR root makes tsx fail with `listen EINVAL`, because macOS caps a Unix socket path at 104 bytes.
    description: tsx opens its IPC pipe at <TMPDIR>/.../tsx-<uid>/<pid>.pipe. Under a nested temp root such as /private/var/folders/.../T/bkit-1143-iso.XXXXXX/bkit-ci-tmp-XXXXXX the path was 115 bytes and ci.test.ts slop tests failed. The default TMPDIR gives about 86 bytes.
    remediation: Run tests that spawn tsx with a short TMPDIR root, for example /var/folders/<id>/T/<short>/. With one, ci.test.ts passed 106/106.
    status: ACTIVE
  -
    schema: 3
    ts: 1798281321267
    firstTs: 1796078515085
    updates: 2
    kind: knowledge
    key: agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: manual
    references:
      - "1129"
      - scripts/gate/bkit-text-ceiling.mjs
      - scripts/gate/bkit-text-ceiling.json
      - .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
    summary: agent-text-ceiling.test.ts fails on both net word growth and net word shrinkage in .bkit/core/workflows/*.md and .bkit/core/prompts/*.md during unstaged subagent steps where git add is forbidden
    description: scripts/gate/bkit-text-ceiling.mjs check counts words on disk and requires exact equality with scripts/gate/bkit-text-ceiling.json, whereas lower counts only staged index files (requiring git add) and update, which counts staged files too, writes only the counts the owner approved in chat.
    rootCause: Subagent steps forbid git add, so an unstaged workflow or prompt edit that adds words fails check above the ceiling and one that removes more words than it adds fails check below the ceiling without a way to run lower.
    remediation: In an unstaged subagent step editing .bkit/core/workflows/*.md or .bkit/core/prompts/*.md, balance added tokens by trimming an equal number of filler words in the edited file, update matching ## Local Instructions lines in .bkit/instructions.md, and verify with pnpm bkit:text:ceiling check.
  -
    schema: 3
    ts: 1798443118751
    firstTs: 1798339743039
    updates: 2
    kind: knowledge
    key: bkit-graph-check-stale-graphify-out-cache-after-merge
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: utility
      step: manual
    references:
      - "1197"
      - scripts/graphify/bkit-graphify.sh
      - scripts/gate/bkit-gate-changed.mjs
      - docs/capabilities.md
      - tests/shell/bkit-graphify-refresh.bats
    summary: pnpm bkit:graph:check reports false DRIFT when the saved, gitignored docs/graphify-out/graph.json has a gap; pnpm bkit:graph:refresh replaces it
    description: scripts/graphify/bkit-graphify.sh check runs graphify update . on the saved docs/graphify-out/graph.json whenever that file exists. The update skips unchanged files, so a graph that lost a node or its links (seen after a dev merge or rebase, and once with no known cause) keeps the gap while reporting zero changed files, and check fails against a correct docs/capabilities.md. check-at HEAD, the pre-push hook and CI build in a clean checkout and are not affected.
    rootCause: graphify update . re-reads only files whose content differs from docs/graphify-out/manifest.json, so it never repairs a gap in the part of graph.json that belongs to unchanged files.
    remediation: Stage your change and run pnpm bkit:graph:refresh: it replaces graph.json and manifest.json with a fresh build. If check still fails, the drift is real. If your copy of scripts/graphify/bkit-graphify.sh does not copy graph.json and manifest.json to $OUT in its refresh case, run pnpm bkit:graph:clean instead.
    status: ACTIVE
  -
    schema: 3
    ts: 1798505694808
    firstTs: 1798505694808
    updates: 1
    kind: knowledge
    key: slop-delta-flags-a-catch-that-only-rethrows-a-new-error
    repo: cbartens/bkit
    bkit:
      version: 6.3.0
    by:
      workflow: build
      step: build-failure-remediate
      subagent: bkit-debug-failure-remediate
      modelSource: unavailable
    references:
      - .bkit/core/engine/render/models.ts
      - .bkit/core/engine/shared/json.ts
    summary: bkit:slop:delta fails on a new try of two statements or fewer whose catch only throws a new error; expose a result-returning reader and throw outside any catch instead.
    rootCause: slop-scan's defensive.error-obscuring rule scores a catch block whose single statement is `throw new ...` as a generic rethrow, even when the new error keeps the original message.
    remediation: Return `{ ok: true, ... } | { ok: false, error }` from the reader, as .bkit/core/engine/shared/json.ts does, and raise the command error from an `if (!result.ok)` check.
  -
    schema: 3
    ts: 1798543908093
    firstTs: 1798543908093
    updates: 1
    kind: knowledge
    key: codex-cloud-first-process-never-reaps-orphans
    repo: cbartens/bkit
    bkit:
      version: 6.4.0
    by:
      workflow: utility
      step: manual
    references:
      - https://github.com/cbartens/bkit/issues/1365
      - .bkit/core/engine/commands/workflow/junit.test.ts
    status: ACTIVE
    summary: On a Codex Cloud machine a killed or orphaned process stays as a zombie for good, so process.kill(pid, 0) still succeeds and ps gets slower
    rootCause: The first process is `tail -f /dev/null`, which never reaps orphans.
    remediation: Read the state (ps -o stat= -p {pid}) and count Z as stopped. Run a long job there under a parent that reaps orphans (Linux prctl PR_SET_CHILD_SUBREAPER).
  -
    schema: 3
    ts: 1798543908094
    firstTs: 1798543908094
    updates: 1
    kind: knowledge
    key: codex-exec-cloud-stream-drops-while-task-runs-on
    repo: cbartens/bkit
    bkit:
      version: 6.4.0
    by:
      workflow: utility
      step: manual
    references:
      - https://github.com/cbartens/bkit/issues/1365
    status: ACTIVE
    summary: codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed
    rootCause: The command line loses its connection to the cloud session; the session is not stopped.
    remediation: Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again.
  -
    schema: 3
    ts: 1798544252073
    firstTs: 1798544252073
    updates: 1
    kind: knowledge
    key: cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image
    repo: cbartens/bkit
    bkit:
      version: 6.4.0
    by:
      workflow: utility
      step: manual
    references:
      - https://github.com/cbartens/bkit/issues/1365
      - .cursor/Dockerfile
      - .cursor/environment.json
      - .bkit/cloud.md
    status: ACTIVE
    summary: On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent
    rootCause: Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.
    remediation: Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect.
  -
    schema: 3
    ts: 1798546671605
    firstTs: 1798546671605
    updates: 1
    kind: knowledge
    key: codex-cloud-runs-no-command-hooks
    repo: cbartens/bkit
    bkit:
      version: 6.4.0
    by:
      workflow: utility
      step: manual
    references:
      - https://github.com/cbartens/bkit/issues/1397
      - .bkit/core/.bkit/cloud.md
      - .bkit/core/.bkit/providers.md
    status: ACTIVE
    summary: A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there
    description: Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.
    remediation: Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there.
nextCursor: null
snapshot: 62f9e0cb8790def6
total: 164
diagnostics: []
coverage:
  status: clean
  clean: true
  malformedLines: 0
  lines: 185
