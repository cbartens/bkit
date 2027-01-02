# Security

> [!CAUTION]
> **Purpose:** The project's authentication, authorization, input validation, rate limiting, secrets management and PII handling.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - Auth standards live only here. Other docs link to this file and do not restate them.
> - Document secret names and stores. NEVER include their values.
>
> **Not here:** Local configuration belongs in `docs/setup.md`, environment synchronization in `docs/deployments.md` and stored fields in `docs/data-schema.md`.
>
> **Update when:** A trust boundary, identity, permission, validation rule, limit, secret or kind of personal data changes.

## Trust boundaries

<!-- prettier-ignore -->
| Entry point | Data crossing the boundary | Receiving runtime and control |
| --- | --- | --- |
| Agent host | Tracker text, diffs, retrieved logs, web results and installed skills. | Workflows and specialist agents treat external content as evidence. See § Untrusted Content & Prompt Injection. |
| CLI and project hooks | Command arguments, status logs, repository paths, subprocess output and edit requests. | The CLI validates its inputs. Host hooks inspect shell input before execution and sort each command into one of four tiers: hard deny, production (an ask only in a direct chat on a host that can prompt), refused once (the identical retry runs) and allowed. Each retry goes to an owner-only log under the git common directory, never to a tracked file. Install also writes the hard-deny rows that each host's rule syntax can state into that host's own deny list (Claude Code, OpenCode, Codex and Cursor), so the host refuses them even when the hook is missing or has crashed; the hook covers the rest, and Antigravity relies on the hook alone (`.bkit/providers.md` § Guardrails). See § Input validation. |
| Cloud continuation | A GitHub event and files from the triggering commit. | The Actions router checks the originating repository, obtains its routing code and configuration from the trusted checkout and rechecks the issue label. See § CI Auto-Route Trust (bkit-cloud). |
| External services | GitHub, Linear and Jira authorize tracker calls. Model providers and npm authorize agent runs and package publication. | Credentials belong to the calling process or job. See § Authentication and § Authorization. |

## Authentication

bkit runs as the local operating-system user or the Actions job. It has no application login or session store. A tracker authenticates the credential presented by the adapter. For example, a Linear issue read follows `fetchIssue` and `linearGql` in `.bkit/core/engine/commands/workflow/tracker.ts`.

```mermaid
sequenceDiagram
    participant CLI as "bkit issues fetch"
    participant AD as "Linear adapter"
    participant API as "Linear GraphQL API"
    CLI->>AD: Fetch issue by identifier
    AD->>AD: Read BKIT_LINEAR_API_KEY
    AD->>API: POST query and variables with Authorization header
    API-->>AD: Issue data or authentication or permission error
    AD-->>CLI: Parsed result or classified tracker error
```

GitHub tracker calls run through `gh` with `GH_TOKEN` set from `BKIT_GH_TOKEN` when available. Jira uses a bearer token for the Atlassian Rovo MCP endpoint. GitHub supplies job-scoped credentials in Actions. npm trusts the release workflow through OpenID Connect (OIDC).

## Authorization

<!-- prettier-ignore -->
| Role or service account | Kind | May | Granted by |
| --- | --- | --- | --- |
| Local maintainer or agent host | Operating-system account | Access its checkout, private outbox and configured provider accounts. | Filesystem permissions, host tool policy and the operator's provider grants. |
| GitHub tracker / Renovate | Personal access token | Read or write the permitted repository, track issues and PRs, and update configured Projects when granted. Renovate opens dependency PRs. | The GitHub token owner and its scopes. |
| Linear / Jira tracker | Provider account | Read issues, comments and blockers and update allowed comments, labels or states. | The selected account's workspace or site and token permissions. |
| CI / Trivy | GitHub Actions jobs | CI reads repository contents and run state. Unit and integration jobs may post PR coverage. Trivy reads contents. | Job permissions in `bkit-ci.yml` and `bkit-trivy.yml`. |
| Cloud router | GitHub Actions job | Read Actions, PRs and issues, and record a dispatch count on `dev`. | The `context` job in `bkit-cloud.yml`. |
| Claude / OpenCode / Codex | GitHub Actions agent jobs | Write repository contents, PRs and issues and read Actions. Claude may request an OIDC token for its GitHub App and configured Anthropic federation. | The selected job in `bkit-cloud.yml` and its provider credentials. |
| Release publisher | GitHub Actions job | Publish the bound npm package, create its GitHub Release and move its sliding major tag. | `release.yml` grants contents and OIDC writes. The npm trusted publisher binds the repository and workflow. |
| Model providers, Cursor and Tavily | API clients | Run the selected model, call the authorized Cursor endpoint or send a debug search to Tavily. | API keys issued for the operator's provider accounts. |
| Secrets synchronization | Operator's provider CLI or API identity | Reconcile names and values in the stores selected by the project's config. This checkout selects GitHub. | The stored `gh` login for GitHub Actions secrets. Other store adapters require their own provider grants. |

## Input validation

<!-- prettier-ignore -->
| Input | Checked in | How |
| --- | --- | --- |
| CLI invocation and ledger rows | CLI flag parsing and `.bkit/core/engine/ledgers/telemetry.ts` | The command validates the flags and ledger row kind, writer and required fields before append. |
| Task and verification plan, green and decision paths | `.bkit/core/engine/commands/workflow/tasks.ts` and `steps.ts` | Reject paths outside the checkout, including symbolic link escapes, with exit 2 before input reads or effects. Absolute paths inside the checkout are accepted. |
| Paths and identities for a comment update | `.bkit/core/engine/commands/workflow/tracker.ts` | Resolve the owning session or run and check provider evidence against private progress state (§ Workflow comment ownership). |
| Cloud event and feature identifier | `.github/workflows/bkit-cloud.yml` | Check event provenance, parse the identifier with the engine and validate it before constructing a path. |
| Shell input and Actions expressions | Project commands and host guardrails | Pass variable arguments as argv. Route untrusted Actions values through the step environment. See § Shell Injection and § Shell-Edit Inspection (GateGuard hooks). |

## Rate limiting

bkit exposes no public HTTP route. Providers enforce their own request quotas.

<!-- prettier-ignore -->
| Route or action | Limit | Keyed by |
| --- | --- | --- |
| Tracker progress publication | At most 10 history pages, 3 writes and 60 seconds for a delivery. Provider rate limits surface as a classified failure. | One delivery in `.bkit/core/engine/commands/workflow/tracker.ts`. |
| Automatic debug dispatch after failed CI on `dev` | The sum of the fix and soak `maxAttempts` settings (six with this checkout's configuration). | Distinct failed commit SHAs per feature, counted from its status log. See § CI Auto-Route Trust (bkit-cloud). |

## Supply-Chain (GitHub Actions)

> **bkit practice:** Keep this heading. CI templates, advisories and audits cite it.

Action SHA-pinning and the dependency-update pipeline (Renovate / Dependabot, Trivy scan, CVE handling) are described in `deployments.md` § Dependency updaters. This section holds the security invariants only.

**Token isolation:**

- Renovate PRs get a restricted `GITHUB_TOKEN`.
- They have no access to the cloud lane's model-auth secrets (`secrets.BKIT_ANTHROPIC_API_KEY` / the provider `BKIT_` keys / `secrets.BKIT_OPENAI_API_KEY`).
- They have no access to federated Claude tokens either. Only a `bkit-cloud.yml` job that matches the federation rule mints those.
- `bkit-cloud.yml` does not dispatch on Renovate PRs.
- As a result, a compromised dependency PR cannot reach agent API credentials.

**No workflow on a `[skip ci]` push to `dev`:** no workflow runs on it, the secret scan included. A landing's content is checked only by the local landing gate (`bkit:gate:min` or the full push gate) before the push, including the merge of a leftover `ship-close/{FID}` or `ship-failed/{FID}` tip.

**Scanner isolation:** The CI vulnerability scanner (e.g. `bkit-trivy.yml`) runs with `contents: read`, `persist-credentials: false` and no secret. Its image or action is pinned by digest, never by a floating tag. Setup is in `.bkit/templates.md` § Trivy.

The shared untrusted-content contract lives in `.bkit/prompts.md` § Untrusted Content & Prompt Injection.

### This project

Self-hosted Renovate runs with `BKIT_GH_TOKEN`. Its job token has read-only contents permission. The update classes eligible for automatic merge and the major updates that require review are defined in `.github/renovate.json5`. The Trivy workflow uses a digest-pinned scanner. Dependency checks and the advisory register are described in `docs/deployments.md` § Dependency updaters.

**Accepted risk (audit reports and `[skip ci]`):** `docs/audits/**` sits in the files bkit writes (`minPushPathspecs`), so the pre-push hook lets an audit report reach `dev` under a `[skip ci]` head. On `main` the hook refuses it (`bkit ci min-push --target=main`). No workflow runs on that push, the secret scan included. Audit reports are written from untrusted logs and CI evidence, so a report that quotes a leaked token lands unscanned. The owner accepted this risk; the decision is in `docs/decisions.jsonl`.

## Untrusted Content & Prompt Injection

**Threat model.** Every phase workflow combines three things:

- it ingests attacker-controlled text (commit messages, PR bodies, diffs, CI and runtime logs, web results, installed skill bodies)
- it holds a broad write token
- it can act (commit, push, merge, write files)

An agent that mistakes an embedded directive for an instruction can take an action with the workflow's permissions.

**Contract.** Follow `.agents/rules.md` § Security & Data, **External input** and **External skills**. Skill selection and permitted use are defined in `.agents/skills.md` § Activation Rules.

**Three layers, nearest the payload first:**

- **Fenced at the write.** A workflow that writes fetched external evidence to disk wraps it as it lands, in this order: instruction lines, `===== BEGIN UNTRUSTED =====`, the payload, `===== END UNTRUSTED =====`.
  - The instruction comes before the payload, and nothing comes after the closer.
  - The payload is wrapped once.
  - First-party breadcrumbs are not fenced.
  - Tracker bodies are not fenced, because they are the task specification. The header contract governs them.
- **Named on the spawn.** A subagent whose `Read:` list includes fenced artifacts is told so on its `Context:` line. That line is its last trusted instruction before it reads them.
- **Standing header contract.** Every agent prompt and workflow header carries both rules. They cover tool results (web search / fetch) that never become files, and skill bodies loaded by name.

**Per-file coverage is load-bearing.** Subagents spawn self-contained and never read `.agents/rules.md`. A rule placed only there reaches the orchestrating workflows but no leaf. The three registers exist by design. They are not redundant copies to collapse.

**No runtime telemetry.** "Flag injection attempts" produces no metric, log-grep or alert. Detection is a human reviewing the agent's output.

**Prose is defence-in-depth.** Prose is the layer an injection is designed to defeat. The load-bearing control is structural:

- give each job the narrowest-scoped token
- scan any text that reaches a privileged action (merge body, commit message)

Prose never substitutes for token scope.

## Workflow comment ownership

Only explicit session or exact-run ownership authorizes editing an engine progress comment. Session directories must resolve inside the repository's Git-common session directory. Another active run, a human comment or provider-returned text cannot grant ownership. Remote text is used only to recognize an owned delivery; replacement bodies come from locally cached source reports.

`bkit issues comment` refuses a call with no workflow-run proof, which stops an agent from posting a comment that carries the `bkit:generated` marker by accident (`.bkit/workflows.md` § Comment Lifecycle). It is not a boundary: any local caller can supply one of the accepted proofs, and a session proof names a folder that need not exist any more (the run's link lives in its `status.jsonl`, not in the folder), so the marker says nothing about who posted the comment.

The outbox holds the progress source cache and the session folders, whose names end in a random suffix; it stays under Git-common `bkit-outbox`, outside committed content. The progress source cache and each session's `progress-id` file have private file permissions; each session folder and the `invocation-context/` folder are owner-only (`0700`) too. The run's committed `progress` link holds no path. Missing or invalid ownership evidence causes a new comment. MCP fallback is create-only and publishes the existing fallback file verbatim. Reporting diagnostics exclude report bodies, credentials and personal data; see `observability.md` § Tracker reporting diagnostics.

## Word ceiling update

The owner approves each raise of a word ceiling, with two exceptions in an active managed run. The manager may approve a raise when all the added wording carries out an earlier owner decision, and `--reason` names that decision; such a raise has no cap. The manager may also approve a raise for an issue's in-scope wording, up to 250 words per issue, with `--manager-issue <N>`, and the script keeps the count per issue. The first `pnpm bkit:text:ceiling update` writes nothing and prints the old and new counts. The agent shows them to the approver, and runs the printed command, which carries the approved counts, only after the approval. The script refuses when the counts have changed since. It cannot check for the approval itself, so it is not a boundary.

## Secrets

### `.bkit/.env` scope

`.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.

The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning. The launchers ignore `.bkit/.env` when it is not the user's own file. That is the case when the repo tracks a file, link or submodule that is `.bkit` or `.bkit/.env` on disk, under any spelling, or when `.bkit` is a real folder that holds its own `.git` (a leftover submodule). A file that a repo further up tracks is ignored too, and so is a file in a submodule folder that has no `.git`. They also ignore a file whose content is stored as an object in a repo that they ask, because it may have come with a branch. That includes the usual changes that a checkout makes to line ends and `$Id$`, and the user's own file once Git stored it (a commit, `git add` or a stash): new content loads. A file without a value gives no warning. They follow one link only: a `.bkit/.env` that leads straight to the `.bkit/.env` at the root of another checkout of this repo, as bkit links it in a worktree. That file is judged there by the same rule, and it must be a real file. They ignore a file behind any other link. Inside a Git repo, they also ignore the file when Git cannot answer for a checkout that they ask, and the warning names the cause. They ignore it too when such a checkout has a commit but no Git index, or when the listing of a repo further up passes the output limit. Each warning says what to do next, and the launch uses the shell environment and the default binary. When Git is not installed, a real file still loads and a linked one does not.

The check does not recognise every such file, so after you have had someone else's branch checked out, look at `.bkit/.env` yourself.

The pre-push gate unsets its fixed list of credential names plus every key named in `.bkit/.env` before tests write `tmp/pre-push.log`. See `.bkit/templates.md` § Git hooks — Husky.

App / stack credentials do not belong here — runtime keys and `/bkit-debug` observability tokens (deploy-host, DB log-read, etc.) live in app env files (e.g. `apps/web/.env.local`, sourced by `.envrc`). Never re-add stack creds to `.bkit/.env`. Runtime-log source config → `.agents/context.md` (see `docs/observability.md`).

`LINEAR_ISSUE_ID` — per-session cloud injection; never in `.bkit/.env`.

### Credential surfaces

<!-- prettier-ignore -->
| Secret name | Store | Who can read it | Rotation |
| --- | --- | --- | --- |
| `BKIT_GH_TOKEN` | Local tooling env, configured host or repository Actions secret | GitHub MCP, engine tracker adapter and self-hosted Renovate. | Renew the PAT at GitHub before its expiry (project maximum 30 days). Update the local, host and Actions copies. On a Mac, copy the new token and run `scripts/secrets/bkit-rotate-gh-token.sh`: it updates every sibling checkout's `.bkit/.env`, the launchd env file and each Actions copy, and reports any checkout it left unsynced. Host copies stay manual. |
| `BKIT_LINEAR_API_KEY` | Local tooling env or selected cloud host / Actions secret | Linear tracker adapter, MCP, importer and selected agent. | Replace at Linear and update enabled stores. |
| `BKIT_JIRA_API_KEY` | Local tooling env or selected cloud host / Actions secret | Jira adapter, Rovo MCP and selected agent. | Replace the Atlassian MCP V2 scoped token and update enabled stores. |
| `BKIT_ANTHROPIC_API_KEY` | Local tooling env and repository Actions secret under the same name | Cloud router credential checks, Claude job when using API-key authentication, and OpenCode on the `anthropic` provider. | Replace at Anthropic and update enabled stores. |
| `BKIT_OPENAI_API_KEY` | Local tooling env or Actions secret | Router credential checks, Codex job, and OpenCode on the `openai` provider. Excluded from generated cloud dashboard blocks. | Replace at OpenAI and update enabled stores. |
| `BKIT_CURSOR_API_KEY` | Local tooling env or configured host | Cursor cloud tooling and the optional Cursor sync adapter. | Replace at Cursor and update enabled stores. |
| `BKIT_OPENCODE_API_KEY` | Local tooling env or Actions secret | OpenCode Zen / Go provider and router credential checks. | Replace at OpenCode and update enabled stores. |
| `BKIT_OPENROUTER_API_KEY` | Local tooling env or Actions secret | OpenRouter through OpenCode and router credential checks. | Replace at OpenRouter and update enabled stores. |
| `BKIT_OLLAMA_API_KEY` | Local tooling env or Actions secret | Ollama through OpenCode and router credential checks. | Replace at Ollama and update enabled stores. |
| `BKIT_GOOGLE_API_KEY` | Local tooling env or Actions secret | Google through OpenCode and router credential checks. | Replace at Google AI Studio and update enabled stores. |
| `BKIT_TAVILY_API_KEY` | Local tooling env or debug host | The Tavily web-evidence block in `.agents/context.md`. | Replace at Tavily and update configured hosts. |
| `GITHUB_TOKEN` | GitHub Actions runtime | Only the current job, with its declared permissions. Also exposed as `github.token`. | GitHub issues a token for each job. |
| `GH_TOKEN` | Process environment | `gh` receives the selected tracker PAT locally or the GitHub job token in Actions. | Follows the source token. |
| `GH_PROJECT_TOKEN` | Operator environment | Optional override for the maintainer's Linear importer. Otherwise the importer reads the stored `gh` login. | Replace the GitHub credential or renew its CLI login. |
| `ANTHROPIC_API_KEY` | Claude job environment | The Claude step receives the `BKIT_ANTHROPIC_API_KEY` Actions secret under this name. | Follows `BKIT_ANTHROPIC_API_KEY`. |
| `CURSOR_API_KEY` | Operator environment or env file | Optional Cursor sync adapter. It also accepts the prefixed key. | Replace at Cursor. |
| `VERCEL_TOKEN` | Operator environment, app env file or stored Vercel CLI login | Optional Vercel sync adapter when that store is enabled. | Replace at Vercel or renew the CLI login. |
| `SUPABASE_ACCESS_TOKEN` | Operator environment or app env file | Optional Supabase sync adapter when that store is enabled. | Replace at Supabase. |
| `EXPO_TOKEN` | Operator environment or app env file | Optional EAS sync adapter when that store is enabled. | Replace at Expo. |

Token scopes for GitHub, including Projects and Renovate authorship, are listed in `.bkit/.env.example`. Choose a fine-grained PAT for one owner. The operator guide covers classic tokens for cross-owner use. For Claude federation the repository variables `ANTHROPIC_FEDERATION_RULE_ID` and `ANTHROPIC_ORGANIZATION_ID` identify the rule and organization. GitHub issues short-lived OIDC credentials for eligible jobs. npm publication also uses OIDC. The package's publishing access requires two-factor authentication and disallows tokens.

### Generated cloud setup files — `.env.bkit-cloud` holds live secrets

`bkit install` / `upgrade` generate `.claude/bkit-cloud.md` (Claude on the web), `.cursor/bkit-cloud.md` (Cursor Cloud Agents), `.codex/bkit-cloud.md` (Codex Cloud) and `.agents/plugins/bkit/bkit-cloud.md` (Antigravity Remote Agents). Each guide holds the steps, the scripts and key names, and no key value, so an agent can follow it. The real values are in `.env.bkit-cloud` in the same folder. All four share one resolver (`.bkit/core/engine/install/cloud-env.ts`) and hold the same keys for every tracker. Rules:

- **Both files are gitignored + `chmod 600`. NEVER commit the keys file.** Deliberately untracked — absent from WriteSet / manifest / `canonicalHashes` — so no `bkit check` drift or upgrade template walk (machine-local values expected to differ). `bkit uninstall` deletes them when the respective host is removed.
- **Keys file is private from its first byte:** bkit deletes the old file and creates a new one with mode 0600. bkit writes it only where git ignores it, and otherwise warns with the fix.
- **The person pastes the keys:** bkit's guards treat any `.env.*` name as a secrets file and refuse an agent's first read of it. Each guide tells its agent to leave the keys file closed.
- **Resolution follows consumer `.envrc`** — bkit reads sourced dotenv files, honours `unset` lines. No hardcoded stack-specific key list; knowledge stays in consumer `.envrc` (stack-agnostic shipped surface).
- **Session-hijack keys always dropped** from the keys file: `ANTHROPIC_API_KEY`, `BKIT_ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, because exporting them redirects the agent's own model calls to API-key billing vs subscription.
- **Router-only keys always dropped** from the keys file: `BKIT_OPENAI_API_KEY`. In the cloud only the router's `codex` job, and its `opencode` job on the `openai` provider, read it, as a repo Actions secret; no cloud agent session needs it, and every session reads untrusted issue / PR text.
- **Values that would paste wrong are left out of the keys file and named in the guide's Notes, never printed:** a value whose quote never closes, on every host, and a value over several lines (a private key), except on Claude, whose docs allow one in quotes.
- Empty-valued keys skipped; absent baseline tokens (`BKIT_GH_TOKEN`) → placeholder, never fabricated.
- **Codex secret type:** the `.codex/bkit-cloud.md` doc directs every token to **Environment variables**; **HTTP secrets** (placeholder in-process, real value substituted by the proxy for allowed domains) are optional hardening for HTTP-only tokens and break any token a program reads directly (`gh auth login --with-token`).
- **Cursor secret type:** the `.cursor/bkit-cloud.md` doc directs you to add each as a **Runtime Secret** (loaded as an env var but redacted from the agent's transcript) to the environment in the Cloud Agents dashboard, so tools read the value while the agent transcript never sees it.
- **Claude and Antigravity secret type:** both docs direct every token to environment variables, because a **Network secret** never reaches a program that reads the token itself. Everyone who uses the environment can read its variables.

## Release & Distribution

Disclosure policy (supported versions, reporting channel, response targets) → `.github/SECURITY.md`. Compromised release / leaked credential → `docs/deployments.md` § Security incident runbook.

### Release path

`v*` tag push → `.github/workflows/release.yml` → tagged commit on `origin/main` check → `dist/` freshness → `npm publish --provenance` (OIDC) → GitHub Release → sliding `v{N}` tag re-pointed → consumers `pnpm add -D @cbartens/bkit` + `pnpm exec bkit install`.

<!-- prettier-ignore -->
| Gate | State |
| --- | --- |
| Tag on `main` | Step "Require the tagged commit on main": commit not an ancestor of `origin/main` → run fails, nothing publishes. Mechanics → `docs/deployments.md` § GitHub Release. |
| `main` merges | PR only, `bkit-tests-check` required (`bkit setup protect-main`); 0 required approving reviews. |
| Tags | No tag ruleset: any write collaborator can push a `v*` tag. |
| `environment:` approval | None on the `release` job. Second write collaborator → add `environment: production` with a required reviewer. |
| npm auth | Trusted publisher bound to `cbartens/bkit` + `release.yml`; `id-token: write`; no npm token (§ Credential surfaces). |
| Provenance | `--provenance` attaches a SLSA v1 attestation naming repo, workflow path and tag ref. |
| Sliding `v{N}` tag | `release.yml` force-pushes it with `GITHUB_TOKEN`; prerelease tags (containing `-`) never move it. |

### Verify a published version

```bash
npm view @cbartens/bkit@<version> dist.attestations.provenance   # predicateType https://slsa.dev/provenance/v1
npm audit signatures --json --include-attestations \
  | jq -r '.verified[] | select(.name=="@cbartens/bkit") | .attestationBundles[] | select(.predicateType|test("slsa")) | .bundle.dsseEnvelope.payload' \
  | base64 -d | jq -c '.predicate.buildDefinition.externalParameters.workflow'
```

Run `npm audit signatures` in a directory with the package installed (`node_modules/`; pnpm layout works). Expected workflow: `"repository":"https://github.com/cbartens/bkit"`, `"path":".github/workflows/release.yml"`, `"ref":"refs/tags/v<version>"`. Missing attestation, different repository or path, or a `ref` not matching the version → treat as compromised (`docs/deployments.md` § Security incident runbook).

### Repository controls (`cbartens/bkit`)

<!-- prettier-ignore -->
| Control | State |
| --- | --- |
| Access | Owner is the sole collaborator (admin). Write access = publish rights: merge to `main` + push a `v*` tag (§ Release path). New collaborator → re-check every row in this table and § Release path. |
| `main` | `bkit setup protect-main`: PR only, `bkit-tests-check` required + up to date, applies to admins, linear history, no force-push / deletion. |
| `dev` | Its effective ruleset prevents deletion. Classic branch protection is absent. The current branch rules are in `docs/deployments.md`. |
| Publishing | Tag publishes ONLY when its commit is on `main` → `docs/deployments.md` § GitHub Release. |
| Secret scanning | Push protection on: a push containing a recognised secret is rejected. |
| Private vulnerability reporting | On; advertised in `.github/SECURITY.md`. |
| Consumer data | `harvest/` (store + `consumers.md`) gitignored; never name consumers → `.agents/rules.md` § Repo Authoring. Pre-redaction copies remain in git history. |

### Public repo content

Everything committed is public, including history. NEVER commit:

- Secrets: `.bkit/.env`, `.claude/.env.bkit-cloud`, `.cursor/.env.bkit-cloud`, `.codex/.env.bkit-cloud`, `.agents/plugins/bkit/.env.bkit-cloud`, any token or key (§ Secrets).
- Consumer names or consumer data (`harvest/`).

Everything else can be public.

Secret already pushed → revoke it first (`docs/deployments.md` § Security incident runbook); rewriting history does not un-publish it.

## Shell Injection

Any subprocess call that interpolates a variable MUST use `execFileSync` (not `execSync`) to bypass shell metacharacter interpretation. Pattern:

```ts
execFileSync("vercel", ["env", "ls", env]); // correct
execSync(`vercel env ls ${env}`); // PROHIBITED
```

`execSync` permitted ONLY with constant, fully-literal command string. Prefer non-throwing `spawnSync` when non-zero exit is expected, because try/catch-default-return reads as error-obscuring catch to `bkit:slop:delta`.

Runtime type-guards on subprocess args, even TypeScript-typed (type erasure at runtime). See `docs/knowledge.jsonl`.

GHA-injection: user-controlled text (commit message, PR title, dispatch inputs) → `run:` body ONLY via `env:` (runtime expansion), never inlined into `${{ }}` — see `docs/deployments.md` § `bkit-cloud.yml`.

## Shell-Edit Inspection (GateGuard hooks)

The shell hooks read a command, an inline script, a patch or a directly named script before it runs, to find the files it writes. Treat all of that text as untrusted data.

- **Never run what is inspected.** The detector parses syntax only. It does not execute, import or fetch source, follow imports, walk directories or wait on a FIFO or device.
- **Bounded reads.** Source files are opened only when directly named and regular (type checked on the descriptor), and read at most 64 KiB plus one byte. A symlink, race, missing or special file reports uncertainty instead.
- **Fixed bounds.** 256 KiB of command text, depth 3, 64 exact targets and a 200 ms cooperative deadline. At the first limit the hook keeps the targets already found and reports `analysis-limit`. The ledger and live-file checks still cover every command parsed before a limit cut the parse.
- **No source in output or state.** Output carries safe reason codes, counts and display paths only: no command, inline source or environment value. GateGuard state in `os.tmpdir()/bkit-gateguard-<uid>` holds normalized edited paths.
- **Advisory, fail-open.** An analysis failure never blocks the command and never downgrades a stronger deny, ask, secret or fetch decision.
- **Hard denies on found targets.** A found write target, a numbered-descriptor redirect such as `2> file` included, that is a ledger (`ledger-write`) or a live hook or permission file such as `.claude/settings.json`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/hooks.json` or `.agents/plugins/*/hooks.json` (`live-file-write`) is a hard deny on all five hosts, the same targets the Edit tool refuses. They are checked before the production, refused-once and secret-read tiers, so such a write chained after one of those commands (`git push origin feat && echo x >> docs/decisions.jsonl`) is a hard deny too.
- **Accidents, not deliberate bypass.** The shell guard catches accidental commands. It does not defend against a command deliberately respelled to avoid a rule, hook-skipping through exported or `GIT_CONFIG_*` variables, an exported `GIT_DIR` or `GIT_WORK_TREE`, a `TMPDIR` the command sets, `shred`, long wrapper options and ANSI-C escapes in `$'...'`, a `gh api` call that writes refs, tags, merges or releases, or an agent editing the guard's own state under `<git-common>/bkit-outbox/`.
- **Known limit.** The state folder is not yet created owner-only (`0o700`) and checked before use, so on a shared `/tmp` another local user can plant a symlink there. `docs/deferrals.jsonl` records the limit.

## CI Auto-Route Trust (bkit-cloud)

**Engine-owned FID parse:** the router never matches a FID with its own regex. `bkit fids parse` (the consumer's own bkit, installed from its `dev` lockfile) returns the FID and issue id, and `bkit_dev_dispatch_guard` asserts the FID charset again before the counter write. The `dev` subject goes through `fids parse --prompt-file`, never an argument.

**Kill switch on every tracker:** the `bkit:auto` label is read through `bkit issues fetch` on GitHub, Linear and Jira alike. An unreadable label (missing key, service down, issue not found, bkit not installable, unparseable output) starts no agent and exits green, with the reason in the log and job summary. Tracker keys (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) are set at step scope, never job-wide.

**Same-repo PR steering its own routing:** a same-repo PR's head `status.jsonl` and `.bkit/issues.jsonl` are DATA the routing run reads from a `pr-head` checkout. The routing config (`bkit.cloud.agent`, `bkit.tracker.default`) is read from the `dev` checkout (workspace root), so a branch cannot change which agent starts. The code that decides the kill switch never comes from that branch: bkit is installed from the `dev` checkout (workspace root) and run against `pr-head`, because an agent session writing the branch with `GITHUB_TOKEN` cannot edit `.github/workflows/*` but can edit `package.json` and the lockfile. The `pr-head` checkout keeps no credential in its git config. The author of the data is collaborator-trusted (write access). When the issue carries `bkit:question`, `bkit_gate` also reads the PR head's `status.jsonl` through `bkit workflows waiting --check-answered` and resumes a waiting build, debug or ship run only when a matching owner answer row (`decision-answer` or `owner-answer`) settles the open pause (never a manager answer or `why: rerun`); under the threat model (`Agents mean well`), a forged answer row in a collaborator-writable branch is `LOW`.

**Same-repo trigger gate:** every CI-driven dispatch job additionally requires `workflow_run.head_repository.full_name == github.repository`, so a fork PR's CI completion never boots one. `workflow_run` runs in the base repo with the workflow's own `permissions:`, and the `dev` arm performs a privileged `git push origin dev` (the dispatch-counter row) before any agent boots — without the guard, a fork-triggered run reaches that write with `contents: write`. The guard gates the trigger only; outbound lookups made inside the job filter their own results (see the `dev` arm exception below).

**PR-body marker trust:** `bkit-cloud.yml` SHARED-DERIV parses `bkit:issue=#N` / `bkit:fid=X` from PR body to resolve which issue's `bkit:auto` label to re-check (kill switch). PR body is collaborator-trusted (triage / write), not commit-signed, so editing it to point at another issue could defeat the kill switch for the original (if replacement still carries `bkit:auto`). Mitigation: `bkit [auto route]` commit marker (free tier) must be on HEAD; PR body cannot forge commit markers. Gap is collaborator-vs-collaborator only; branch-derived FID fallback when body markers absent. **Exception — the `dev` arm:** the `dev` arm's fallback resolves the PR body via `GET /repos/{o}/{r}/commits/{sha}/pulls`, which returns PRs merely associated with the commit — for a non-default-branch commit that includes OPEN **fork** PRs branched at that SHA, which are not collaborator-trusted, and which the job-level `head_repository` guard does not cover (it gates the trigger, not this outbound lookup). That lookup therefore filters to same-repo `merged_at != null` PRs before reading a body. Future hardening: cross-check `bkit:issue` vs `gh pr view --json closingIssuesReferences`.

**FID slug allowlist:** the marker-derived `{FID}` (`bkit-auto` Step 1, marker-primary) flows into filesystem paths (`docs/plans/{YYYYMM}/logs/{FID}/…`, `.worktrees/{FID}`) and downstream `/bkit-*` dispatch. Because the PR body is collaborator-trusted, every FID resolution site MUST assert a strict slug allowlist before path construction — `^[0-9]+-[a-z0-9-]+$` (github) / `^[a-z]+-[0-9]+-[a-z0-9-]+$` (linear) / `^[a-z0-9][a-z0-9-]*$` (no-tracker + branch-derive) — rejecting `/`, `.`, `..`, and shell metacharacters so a marker like `bkit:fid=../../elsewhere` cannot redirect writes. Marker failing the assertion falls through to the branch-derive fallback; branch-derive failing it is a Failure Path. The fallback then derives `{ISSUE_ID}` from the validated slug behind its own allowlist — `^[0-9]+$` (github) / `^[A-Z]+-[0-9]+$` (linear), because `{ISSUE_ID}` reaches the tracker MCP calls and the branch name is collaborator-controlled just as the PR body is.

**`dev` push trigger:** the post-merge `dev` surface has no open PR and no PR body, so it cannot use the marker-trust path above at all, but the trust surface is instead the **squash-merge commit scope** (`feat({FID}): …`, threaded by `/bkit-ship` verbatim from the PR title). The derived `{FID}` is asserted against the same tracker-agnostic slug allowlist (`^([0-9]+|[a-z]+-[0-9]+)-[a-z0-9-]+$`) before it reaches any filesystem path or dispatch call; a malformed or missing scope fails safe to a no-op (no dispatch, no crash, no information leak) rather than falling through to a weaker fallback. Dynamic values (`head_commit.message`, `head_sha`) are passed through the ctx step's `env:` block, never interpolated inline into `${{ }}` — the same injection-safe pattern the `feat/**` path already uses. The kill switch (live `bkit:auto` re-check on the issue) applies identically to `dev`-triggered runs, and the dev dispatch cap (distinct failed-CI SHAs per FID, at most `bkit.workflows.debug.fix.maxAttempts` + `bkit.workflows.debug.soak.maxAttempts`, 3 + 3 by default) is itself a cost / security control. It matters most on this surface precisely because `/bkit-debug` creates no branch of its own: it remediates on `dev` in place, so its push re-reds `dev` CI and re-enters this router. Without the cap, that feedback loop could dispatch unbounded paid agent sessions against the repo. That bound is **advisory, not tamper-proof**: the count is derived from `dev-dispatch` rows in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` on `origin/dev`, a file the dispatched `/bkit-debug` session itself writes on every run with `contents: write`, so any principal with `dev` write (including a session steered into rewriting it) can reset the budget, and the documented operator reset is literally to delete those rows. Treat it as a guard against runaway loops among cooperating agents, not as a control against a hostile one; see `docs/deferrals.jsonl` for the recorded limitation. `main` is excluded from this trigger entirely (see `docs/deployments.md` § Post-merge `dev` CI auto-routing), because no trust surface is defined for it.

## PII

bkit has no customer account table. Its developer tools handle contributor identities and records that can be linked to a person. Keep consumer names and paths out of tracked records and use an opaque ID or redacted value in diagnostics. `docs/data-schema.md` identifies the fields below.

<!-- prettier-ignore -->
| Personal data | Why it is held | Protection | Where stored |
| --- | --- | --- | --- |
| Contributor name and email | Git attributes a commit. Renovate can use the configured git author. | Use a bot or noreply identity for automation. A real author address in public Git history is public. | Git author and committer headers. |
| Tracker author ID, comment source, and optional import attribution | The CLI recognizes its own progress updates. The maintainer importer transfers issues and comments with attribution. | Progress cache files are created with mode `0600`. The destination tracker's permissions govern posted text. The importer can publish an email when both author names are missing. | Private progress `comment.evidence.authorId` and `source`, tracker issue and comment bodies, and the source Linear CSV and comment fields. |
| Chat session ID, timings, usage and owner waits | Join a workflow to a chat and measure activity on the maintainer's machine. | A committed run log uses a session fingerprint. The harvest metrics stay in the gitignored local store. Prompt text stays out of its chat metrics. | Status event `session`, harvest chat `key`, `session.id`, `time`, `usage` and harvest run `owner`. |
| Repository owner, work item and local checkout path | Locate a run, attribute a ledger row and resolve a report on the maintainer's machine. | Published invocation rows use relative paths and a worktree fingerprint. Private receipts retain the absolute paths. Only scanned harvest chat and run rows fingerprint project identifiers. Copied ledgers and the local report can contain names. | Ledger `repo` and `references`, invocation `worktree`, `bookRoot` and `statusPath`, harvest `repo`, `issue`, `run.fid`, the consumer path list and local report. |

## RLS

Not applicable, because bkit has no database.

## Open questions

- Which other router secrets should this repository provision or protect during sync? `scripts/secrets/bkit-secrets.config.mjs` maps only `BKIT_GH_TOKEN` and `BKIT_ANTHROPIC_API_KEY` to GitHub.
- Which published release lines currently receive fixes? The maintainer's disclosure policy in `.github/SECURITY.md` names 5.x, while `package.json` names 6.2.0.
- What rotation interval applies to each optional provider key, and what retention period applies to the private outbox and harvest? The provider account and checkout owners control these settings.
