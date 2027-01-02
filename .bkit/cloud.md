# Cloud agent environments — Claude on the web, Codex Cloud, Cursor Cloud Agents, Antigravity Remote Agents and OpenCode

<!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->

> [!CAUTION]
> **Purpose:** The canonical reference for Claude on the web, Codex Cloud, Cursor Cloud Agents, Antigravity Remote Agents and OpenCode cloud runners. Install writes one setup file per installed host, which holds the steps and the scripts, and one keys file beside it (§ Generated setup files). This file holds what the setup files leave out. Environments do not depend on the tracker. Claude, OpenCode and Codex runs dispatch from one unified `bkit-cloud.yml` (one agent per run), and Cursor uses its native triggers. You start Codex Cloud and Antigravity sessions by hand (§ Cloud-agent support matrix).
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - This file ships to every project that installs bkit. Describe the current setup only.
> - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
> - Do not repeat a setup step, a tool version or a dashboard label here: change the host's template (`.bkit/core/engine/install/cloud-env.ts` and `.bkit/shared/`), which every generated setup file renders from.
> - Update this file when a host's pre-installed tools or default network changes (§ Sources).

## Generated setup files

Open the setup file for your host and follow it from top to bottom. It covers the environment, the setup or install script, network access, the keys, the final check and how to update. An agent that can control a browser where you are signed in can do most of it: each setup file opens with the message to paste to the agent and the steps that stay yours, such as pasting the keys.

<!-- prettier-ignore -->
| Host | Setup file | Written by |
| --- | --- | --- |
| **Claude on the web** | `.claude/bkit-cloud.md` | `bkit install --claude` |
| **Codex Cloud** | `.codex/bkit-cloud.md` | `bkit install --codex` |
| **Cursor Cloud Agents** | `.cursor/bkit-cloud.md` | `bkit install --cursor` |
| **Antigravity Remote Agents** | `.agents/plugins/bkit/bkit-cloud.md` | `bkit install --antigravity` |

- The setup file holds no key. The keys are in `.env.bkit-cloud` in the same folder, under `# Needed` and `# Optional`. NEVER commit that file, and paste from it yourself, so that no agent reads it.
- Both files are gitignored and chmod 600. Every install and upgrade writes them again, and uninstalling the host deletes them.
- **If** git does not ignore the keys file → bkit does not write it, and names the fix.
- The keys come from the env files that `.envrc` loads (§ Tokens by session type), and they are the same for every tracker.
- What differs between the hosts is in `.bkit/providers.md` § Runtime environment (cloud agents).

**Environment IDs:** Record each environment's ID in `package.json` as `bkit.cloud.environments.claude`, `.codex` or `.cursor`. All three are optional strings, and an ID is not a secret. The host's setup file says where to find it. Install and upgrade keep them, and uninstalling a host removes its ID. No bkit command reads them.

## Cloud-agent support matrix (read first)

Every agent works with any wired tracker (GitHub, Linear or Jira). Install refuses only tracker `none`. Pick the row for the agent you run:

<!-- prettier-ignore -->
| Agent (the agent, not the editor) | Ways to launch a cloud agent | not supported |
| --- | --- | --- |
| **Claude** (terminal — any IDE host) | **A)** Claude iOS / desktop app → Claude-on-web env (`.claude/bkit-cloud.md`) · **B)** manual `workflow_dispatch` on `bkit-cloud.yml` (pick phase + issue) · **C)** GitHub CI pass / fail → `bkit-cloud.yml` claude job · **D)** `@claude` mention on a GitHub issue / PR (needs `/install-github-app`, the base requirement for `cloud=claude`) | none |
| **Codex** (Codex Cloud and GitHub runner) | **A)** ChatGPT Codex → task on the env from `.codex/bkit-cloud.md` (manual; no bkit dispatch) · **B)** manual `workflow_dispatch` on `bkit-cloud.yml` (pick phase + issue) · **C)** CI pass / fail → `bkit-cloud.yml` codex job (`openai/codex-action`; requires the `BKIT_OPENAI_API_KEY` secret; install with `--auto=codex --codex`) | Codex Cloud tasks started by bkit |
| **Cursor** (native agent) | **A)** Cursor's built-in cloud-agent launch · **B)** Cursor's GitHub integration on PR events (CI pass / fail) · **C)** tracker integration (Cursor's Linear integration) | bkit-triggered runner jobs |
| **OpenCode** (GitHub runner) | **A)** manual `workflow_dispatch` on `bkit-cloud.yml` (pick phase + issue) · **B)** GitHub CI pass / fail → `bkit-cloud.yml` OpenCode job (requires the installed provider's `BKIT_` secret) · **C)** reactive `/oc` comment handler (self-installed, not bkit's: § Reactive comment handlers) | none |
| **Antigravity** (native agent) | **A)** Antigravity Remote Agents (manual; no bkit dispatch): a conversation in the project from `.agents/plugins/bkit/bkit-cloud.md`, started at `antigravity.google.com`, in the Antigravity App or with `agy --remote-agent`. GitHub repos need a personal Google Account (Free, Google AI Plus, Pro or Ultra) | bkit-triggered runner jobs (`--auto=` has no `antigravity` value, and `bkit-cloud.yml` has no Antigravity job) |

**Unified file — one agent per run:** Claude, OpenCode and Codex share one `bkit-cloud.yml`. A `context` job resolves the phase once and its `Select agent job` step reads `bkit.cloud.agent` from `package.json`. Only the job that names the recorded agent starts, and only when its `BKIT_` credential is set: the claude job on `BKIT_ANTHROPIC_API_KEY` or the federation variables, the opencode job on one provider `BKIT_` key, and the codex job on `BKIT_OPENAI_API_KEY`. A credential set for another agent is ignored, and the log names it. Cursor is separate: it has no GitHub Action and uses its native triggers.

**Manual dispatch (Claude, OpenCode or Codex):** GitHub → **Actions** → **bkit-cloud** → **Run workflow**, then pick `phase` (`ship` / `debug` / `design` / `plan` / `build`) and `issue`. Use it on demand, or as a smoke test, for `design` / `plan` / `build`. `ship` / `debug` normally fire from CI. A dispatched `design` runs headless (`runtimeHeadless` = true on a GitHub runner): Grill asks nothing, records each unanswered question's `Default if unanswered` option text as `Assumed, not confirmed` (the smaller-change `Q1` as the issue as written), and records the draft acceptance scenario as not reviewed by a human. A dispatched `/bkit-auto` orchestrator hands off to the matching phase skill, which takes its brief from the GitHub issue through the MCP.

### Reactive comment handlers (`claude.yml` + `opencode.yml`) — separately managed, not bkit

`.github/workflows/claude.yml` (the `@claude` handler) and `.github/workflows/opencode.yml` (the `/oc` handler) are not bkit's. Each is generated, and regenerated, by its own vendor tool. bkit ships no template for either, and `bkit install` / `upgrade` never writes, rewrites or drift-gates them: neither is in the bkit manifest. They coexist additively with `bkit-cloud.yml`, the CI-completion and `workflow_dispatch` lane, which bkit ships as a template. A comment fires the vendor handler, and a CI run fires `bkit-cloud.yml`.

<!-- prettier-ignore -->
| Reactive handler (not bkit) | Installed by (vendor tool) | Auth | Launch a bkit phase |
| --- | --- | --- | --- |
| `.github/workflows/claude.yml` | `/install-github-app` (Claude CLI → official Claude GitHub App) | OIDC as the App (`bkit-cloud.yml` grants `id-token: write`; no App installed → OIDC error at boot) | comment `@claude /bkit-plan` (or any phase) on an issue / PR |
| `.github/workflows/opencode.yml` | `opencode github install` (OpenCode CLI) | your provider key (`BKIT_OPENCODE_API_KEY` / `BKIT_OPENROUTER_API_KEY` / etc.) — no App, no OIDC | comment `/oc` or `/opencode` on an issue / PR |

You maintain these files, not bkit. `opencode.yml` hardcodes a `model:` and a provider-secret `env:`. Keep both in sync with your installed OpenCode provider. `bkit check` and postinstall raise a non-fatal advisory when they drift. Fix the file by hand, because bkit will not rewrite it. `claude.yml` has no equivalent check, because its `@claude` handler is fixed to Claude as its provider. For Claude, the `@claude` path is the base requirement for `cloud=claude`. Enable it with `bkit install --auto=claude`. The App also gives the runner a GitHub identity for the `mcp__github__*` surface.

## What lives where (orient first)

<!-- prettier-ignore -->
| Host | Lives in the repo | Lives in the host's settings (manual) |
| --- | --- | --- |
| **Claude on the web** | `.claude/hooks/bkit-preflight.sh` (tracker opt-in guard) + `.claude/hooks/bkit-cloud-bootstrap.sh` (per-session install: a template you copy from `.bkit/templates/` and own) | Setup script, environment variables, network access |
| **Codex Cloud** | `.codex/hooks.json` + `.codex/hooks/*` + `.agents/skills/bkit-*` | Install script, environment variables, network access |
| **Cursor Cloud Agents** | `.cursor/Dockerfile` + `.cursor/environment.json` (both copied from bkit's templates and owned by the repo), `.cursor/hooks.json` + `.cursor/hooks/bkit-preflight.sh` (tracker opt-in guard) | One saved environment that points at `.cursor/environment.json`, its secrets, network access |
| **Antigravity Remote Agents** | `.agents/plugins/bkit/` + `.agents/hooks.json` + `.agents/skills/` | Setup script, environment variables, permission preset |

**Rule of thumb:** keys go in the host's settings, out of git. Scripts the repo can hold, the Dockerfile and hooks go in the repo.

**Alignment guarantees bkit enforces:**

- Every host gets the same Node, and a vale, gh and jq from the same pins where its image has none. Each download is checked against its sha256. The pins have one home, `.bkit/shared/.claude/bkit-cloud.md` § Setup script: the Codex and Antigravity scripts copy that part at install, and `.bkit/templates/.cursor/Dockerfile` carries the same pins. An upgrade brings new pins, and the final check in each setup file prints the versions to expect.
- Every host gets pnpm through corepack. The scripts prepare the version in your `package.json` `packageManager`, and `.cursor/Dockerfile` prepares its `PNPM_VERSION` build argument. Inside the repo, corepack uses the repo's own `packageManager` either way.
- `gh` signs in with `BKIT_GH_TOKEN` through `gh auth login --with-token`: from `.claude/hooks/bkit-cloud-bootstrap.sh` on Claude, and from the pasted script on Codex and Antigravity. On Cursor nothing runs it, so run it in the session when `gh` needs it. The Claude hook skips it when `GITHUB_TOKEN` already authenticates on a GitHub Actions runner.
- The Claude and Cursor tracker guards check the same opt-in label, `bkit:auto`, on every tracker.

## Background

Claude's machines run Ubuntu 24.04 with 4 vCPUs, 16 GB of RAM and 30 GB of disk:

<!-- prettier-ignore -->
| Tool | Claude's image | What bkit adds |
| --- | --- | --- |
| Node | 22 (default) and 24 | Pinned 24, first on `PATH` |
| `gh`, jq | Yes | Nothing: the script keeps the image's version |
| pnpm | Yes | The version in `packageManager` |
| `vale` | No | Pinned |
| Python | Yes, with uv and ruff | Cursor's Dockerfile adds the system `python3` |
| Databases | Postgres 16, Redis 7, not running | None: add your own |
| Docker | Yes | None |

Installation comes in two halves:

- **Tools** (saved with the machine): the Claude and Codex scripts, and `.cursor/Dockerfile`. Antigravity saves no machine, so its script runs in every new conversation.
- **Repo dependencies**: `.claude/hooks/bkit-cloud-bootstrap.sh` on Claude (each session), the `install` field of `.cursor/environment.json` on Cursor, and the end of the script on Codex and Antigravity.

**Failed provision recipes:** Every host runs each `context-fetch:provision` recipe on its own. The Claude, Codex and Antigravity scripts run them inline, and the Claude session hook and the Cursor `install` run them through `bkit context provision`. A failing recipe never fails setup. Setup names it, with its last error line, in the setup log and in the closing `cloud setup done` line, and lists it in `.bkit/.unavailable`, one `<name>: <reason>` line per recipe. The file is removed when no recipe fails. The Claude session hook prints that file into the session's context, and `.agents/rules.md` § Cloud setup gaps tells every agent to read it.

**Network access:** Every host's network is open, as on a local machine: **Full** on Claude, **Allow unrestricted internet access** on Codex, **Allow all sites** on Cursor. Antigravity documents no domain setting. bkit's guard, not the host, checks domains: it refuses a `curl` or `wget` to a domain off `.bkit/allowlist.json` once, and the identical retry runs (`.bkit/providers.md` § Network allowlist). Where a host does not run bkit's hooks, as in Codex Cloud, no check happens; keep the network open there too.

# Claude on the web

Setup steps: `.claude/bkit-cloud.md`.

## In-repo side

- `.claude/hooks/bkit-preflight.sh` — the tracker opt-in guard plus the rules-read advisory, as one JSON document (`.bkit/providers.md` § Rules-read advisory). When the tracker issue ID env var is unset, as in an IDE session, it prints the advisory alone and exits 0. On Claude a non-zero exit is informational only, because `SessionStart` cannot block. The agent reads the `HARD STOP` text from `additionalContext`.
- `.claude/hooks/bkit-cloud-bootstrap.sh` — when `CLAUDE_CODE_REMOTE=true`, runs `pnpm install --frozen-lockfile` and `vale sync`, then gh auth, then context-fetch CLI provisioning through the just-installed bkit (`bkit context provision`). When bkit is missing, it skips provisioning with a loud log line. Its provisioning warnings go to stdout and so into the session's context. Locally the hook does nothing.
- Both are registered in `.claude/settings.json` under `hooks.SessionStart`. They ship with the repo, so do not paste them into the app.

## What the setup file fills in

### Network access

The file uses **Full**, so a session reaches any domain and there is no list to paste. Declare your app and log-backend domains in `allowed-domains` (`.agents/context.md` § Allowed domains), so that the guard does not refuse the first call to them.

### Setup script

Paste the script from the file, not a hand-copied snippet, because a stale copy drifts.

- **`# cache-bust <date>-<n>`** is the first line, and `bkit install` / `bkit upgrade` stamp it again. Claude saves the finished machine and reuses it until the script or the network access changes, or for roughly two days. A new stamp forces a fresh machine on the next paste, which picks up any unpinned tool a `context-fetch:provision` recipe installs. Do not edit the line by hand.
- Changing the environment variables or an in-repo hook does not run the script again.
- `pnpm install` and `vale sync` are not in the script. They belong in `.claude/hooks/bkit-cloud-bootstrap.sh`, so a resumed session picks up a changed lockfile or styles.

#### Workspace trust + auto-mode config

`permissions.allow` / `permissions.additionalDirectories` in `.claude/settings.json` grant capability. Claude applies them only after the workspace trust dialog, which a cloud (`-p` / SDK) session never shows. `deny` / `ask` are unaffected, because they only restrict. In an untrusted workspace every `allow` row is ignored, and the only notice is one stderr line that no cloud session surfaces.

The setup script writes both of these on the host side, after the `jq` install:

<!-- prettier-ignore -->
| Written | Where | Why setup script |
| --- | --- | --- |
| `projects[<repo path>].hasTrustDialogAccepted = true` | `~/.claude.json` | Settings resolve before `SessionStart`, so a hook is too late, and `.claude/` is a protected path, so an in-session write is refused. The setup script runs as root before Claude, and its result is saved with the machine. |
| `autoMode.environment` — `"$defaults"` first, `Host containment` entry, network-allowlist hosts | `~/.claude/settings.json` | The classifier reads `autoMode` from user / managed settings only, never from `.claude/settings.json` / `.claude/settings.local.json`, so it cannot ship in the repo. |

Both writes merge with `jq` and never clobber. `autoMode.environment` is seeded with `//=`, so a consumer's list is never overwritten. If `"$defaults"` is omitted, the whole built-in list for that section is discarded, `Trusted repo` included, so the renderer always emits it.

Neither file can be committed. `~/.claude/settings.json` resolves outside the repo tree, and a git-tracked `.claude/settings.local.json` counts as repository-supplied, so it sits behind the same trust gate.

The baked path `/home/user/<repo-name>` is an observation of the current image, not a contract: no env var names the repo root. `.claude/hooks/bkit-cloud-bootstrap.sh` re-checks the discovered git root each session and warns on a mismatch. It only diagnoses, and does not repair. To fix a mismatch, re-paste the setup script.

Auto mode drops a blanket `Bash(*)` on entry, while narrow rows survive, so cloud auto-mode sessions run on the classifier's verdicts and `autoMode.environment`, not on the allow list. By default the classifier trusts the working repo and its remotes, and every context-fetch host counts as external until it is named. The default `Host containment` entry assumes an open-internet dev machine.

### Environment variables

`BKIT_GH_TOKEN` is the minimum on every host. Tracker keys (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) join the keys file whenever `.envrc` resolves them.

Context-fetch blocks in `.agents/context.md` can need operator tokens of their own, for example `VERCEL_TOKEN` or `SUPABASE_ACCESS_TOKEN`. Keep those out of `.bkit/.env`, which is for bkit and agent tooling only. Each block's CLI installs from its `context-fetch:provision` sibling.

#### `BKIT_GH_TOKEN` — token permissions

**Choose the token type by how many owners it covers:** A fine-grained PAT reaches only resources under one resource owner (a user or an org). Use it when every target repo is under that owner. Use a classic PAT when one token must span more than one owner (two or more orgs, or a user + an org), since fine-grained PATs cannot access multiple organizations.

- **Fine-grained:** It has a mandatory expiry and a repo-scoped blast radius. Prefer it when it fits, because env vars are plaintext.
- **Classic:** Give it the scopes `repo`, `workflow`, `read:org`, `project`, `security_events` (+ `user:email` for Renovate authorship), and keep the expiry short. An org may block classic tokens (403), and SAML SSO orgs need the token authorized per org.

<!-- prettier-ignore -->
| Permission | Level | What it unlocks |
| --- | --- | --- |
| Contents | Read & write | `git push`, branch creation |
| Pull requests | Read & write | `gh pr create / view / merge / comment` |
| Issues | Read & write | `gh issue` |
| Actions | Read & write | `gh run view` logs, `gh workflow run` |
| Workflows | Read & write | `gh workflow` (edit `.github/workflows/*`) |
| Projects (org) | Read & write | GitHub Projects v2 board status sync (`bkit.tracker.github.project`) — org-owned boards only; see note |
| Metadata | Read | mandatory, auto-included |

`gh` does not read `BKIT_GH_TOKEN`. Pipe it in once after the session starts: `printf '%s' "$BKIT_GH_TOKEN" | gh auth login --with-token` (for example in `.claude/hooks/bkit-cloud-bootstrap.sh`). Locally, run `gh auth login` and leave `GH_TOKEN` unset, so the keyring is not overridden.

> **Projects v2 board sync (`bkit.tracker.github.project`):** The Projects permission is an Organization permission (table row above). It appears only when the token's resource owner is the org, not a personal account, and the org may require the token to be approved. It sits under the token UI's Organizations tab, not under Repository permissions, and it governs `…/orgs/{org}/projectsV2/…`. Fine-grained PATs cannot reach user-owned (personal-account) boards (see below).

#### When classic is still required

- **More than one repo across owners.** A fine-grained PAT is limited to a single resource owner (one user or one org), so it cannot cover two or more orgs, or a user plus an org. Classic reaches every repo your user can.
- **Cross-repo work in single cloud session.** Fine-grained PATs see only their allowlist, while classic sees everything your user can.
- **User-owned (personal-account) Projects v2 boards.** Fine-grained PATs expose Projects only as an organization permission, so personal boards are unreachable. Use a classic PAT with `project` scope, or move the board under an org.

#### Notes

- Everyone who uses the environment can read its variables. On a personal environment that is just you. Treat a shared environment as low-trust.
- For earlier auto-compaction, set `autoCompactWindow` in the committed `.claude/settings.json` (`.bkit/providers.md` § Context compaction). It applies to cloud sessions as-is, with no env var.

## Tokens by session type

Token management by session type:

- **Local sessions** — bkit writes `.bkit/.env.example` (token placeholders). `.envrc` (`dotenv_if_exists .bkit/.env`) is a template: copy `.bkit/templates/.envrc`. Copy `.env.example` → `.bkit/.env`, fill in the tokens and run `direnv allow`. direnv auto-exports `BKIT_GH_TOKEN` and `BKIT_LINEAR_API_KEY` when you enter the repo, with no manual `source` or shell-rc export. `.bkit/.env` is gitignored. NEVER commit it.

  ```bash
  cp .bkit/.env.example .bkit/.env
  # edit .bkit/.env — fill in BKIT_GH_TOKEN, BKIT_LINEAR_API_KEY
  direnv allow
  ```

- **Cloud sessions** — `.bkit/.env` is absent in cloud machines. Set the same names in the host's settings, from the lines under `# Needed` in its keys file (§ Generated setup files).

**Beyond bkit tokens:** bkit fills the keys file from the env files that `.envrc` loads (for example `.bkit/.env`, then the app's `.env.local`):

- **Every var `.envrc` `unset`s is dropped.** These are kept out of the repo shell on purpose (for example prod cache creds that flip unit tests off the mock branch, or a project ref that mis-names the local stack), and they have no place in the cloud env.
- **Session-hijacking keys are dropped, notably `BKIT_ANTHROPIC_API_KEY`.** It redirects Claude model calls onto API-key billing instead of the subscription. Do not add any other var that re-points the agent's own auth.
- **Values, not selectors.** Non-secret selectors (`VERCEL_SCOPE`, `SUPABASE_PROJECT_ID`, …) stay committed in the repo and get no dashboard entry.

## MCP issue-tracker integration

bkit wires the chosen tracker's MCP server (`bkit.tracker.default`) into `.mcp.json` at the repo root (project-shared, read by the Claude `/mcp` UI). Cursor reads the same shape from `.cursor/mcp.json`. All of them are remote HTTP MCPs, with no docker:

- GitHub: the `BKIT_GH_TOKEN` PAT in the `Authorization` header, with no OAuth.
- Linear: OAuth on first use. Claude launches browser auth the first time it touches the server and stores the token in its own secret store.
- Jira: the `BKIT_JIRA_API_KEY` scoped token in the `Authorization` header, with no OAuth.

> Note: Claude silently ignores `mcpServers` in `.claude/settings.json`. It takes definitions only from `.mcp.json` (project) or `claude mcp add` (user scope). The `mcp__<name>__*` entries in `.claude/settings.json` `permissions.allow` are tool-permission allowlists, a different concern, and they stay there.

```json
"mcpServers": {
  "github": {
    "type": "http",
    "url": "https://api.githubcopilot.com/mcp/",
    "headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}" }
  },
  "linear": { "type": "http", "url": "https://mcp.linear.app/mcp" },
  "jira": {
    "type": "http",
    "url": "https://mcp.atlassian.com/v2/mcp",
    "headers": { "Authorization": "Bearer ${BKIT_JIRA_API_KEY}" }
  }
}
```

`"type": "http"` is required. Without it, Claude defaults to the stdio transport and rejects the entry for a missing `command`.

- **GitHub** — the official GitHub MCP at `api.githubcopilot.com` (not gated by a Copilot subscription). Its surface includes `issue_write`, `add_issue_comment`, `label_write`, `projects_write` and more. It is used under the GitHub provider. The endpoint does not support OAuth DCR, so auth goes through `Authorization: Bearer ${BKIT_GH_TOKEN}` (an MCP-only env var, see § Environment variables).
- **Linear** — the full Linear workspace surface (`get_issue`, `save_issue`, `save_comment`, `list_*`). It is used when `bkit.tracker.default` = `linear`. Auth is OAuth (Dynamic Client Registration): a browser flow on first use, with no env var.
- **Jira** — the Atlassian Rovo MCP at `mcp.atlassian.com/v2/mcp`. Its surface is `getJiraIssue`, `editJiraIssue`, `transitionJiraIssue`, `addOrEditJiraIssueComment`, `searchJiraIssuesUsingJql` and `executeRead` / `executeWrite`. It is used when `bkit.tracker.default` = `jira`. Auth goes through `Authorization: Bearer ${BKIT_JIRA_API_KEY}`, a scoped **Atlassian MCP V2** token, and the org admin must allow API-token sign-in (`.bkit/trackers.md` § jira — setup and notes).

**Auth flow per server:**

- **GitHub:** Claude substitutes `${BKIT_GH_TOKEN}` from the environment at session start. If it is unset, the server fails. Set it in the shell (`export BKIT_GH_TOKEN=...`) or the cloud dashboard.
- **Linear:** Claude asks you to authorize in the browser on first use, and keeps the token in Claude's secret store. No further action is needed.
- **Jira:** Claude substitutes `${BKIT_JIRA_API_KEY}` from the environment at session start. If it is unset or a classic token, every Jira call fails.

**`gh auth login` is required for the gh CLI surface** (PR creation, branch ops, git push). Locally, gh uses the keyring, so do not export `GH_TOKEN` from `.bkit/.env`. In cloud sessions, bkit's setup signs `gh` in on every host except Cursor (§ What lives where). On Claude, the `bkit runtime detect` gh probe guards that step, and it does nothing on an Actions runner, where `GITHUB_TOKEN` authenticates. The same PAT value is fine. The different env-var name keeps the local `gh` on the keyring.

**Cloud sessions:** The GitHub MCP reads `BKIT_GH_TOKEN`, and the Jira MCP reads `BKIT_JIRA_API_KEY`, from the dashboard env vars. The Linear MCP runs OAuth on first touch, the same as locally. Jira has no cloud dispatch, so a manually launched session reaches Jira once `BKIT_JIRA_API_KEY` is set.

# Codex Cloud

Setup steps: `.codex/bkit-cloud.md`. The points below are the ones that file leaves out.

## Test slots

The tests lock treats a Codex Cloud task as a local run, because no runtime marker names it, so a VM with 8 or more vCPUs gets 2 slots at half width each.

- **If** the VM has 8 or more vCPUs → add `BKIT_TEST_SLOTS=1` to **Environment variables**, which gives one slot at full width.
- **Else** (the standard 2- and 4-vCPU VMs) → add nothing.

## Hooks in cloud tasks

Repo skills (`.agents/skills/bkit-*`, `$bkit-design`) load in cloud tasks. bkit's agent hooks, its guards among them, do not run there, so review every cloud diff as unguarded.

- **Tried, and no hook runs:** `.codex/hooks.json` in the repo, and `~/.codex/hooks.json` with hooks that were not marked as trusted.
- **Tried, and cannot be written:** `/etc/codex/requirements.toml`, because the task's user `agent` has no root access.
- **Not tried:** managed configuration in the dashboard.
- **Git's pre-push hook** runs, but it checks only the finished code, not the commands and edits before the push.

Locally the hooks fire only once the `.codex/` layer is trusted (`.bkit/providers.md` § Codex CLI — three deviations).

# Antigravity Remote Agents

Setup steps: `.agents/plugins/bkit/bkit-cloud.md`.

- Remote Agents load `AGENTS.md`, `GEMINI.md` and `.agents/skills`, which holds the `bkit-*` workflow skills.
- No session there was seen to run bkit's agent hooks, its guards among them, so review every cloud diff as unguarded.
  - **Tried, and no hook runs:** a registration in the repo's plugin (`.agents/plugins/bkit/hooks.json`), with the **Request Review** and **Turbo** presets.
  - **Not tried:** `.agents/hooks.json`, where bkit registers its hooks, `~/.gemini/config/hooks.json` and `~/.gemini/config/plugins/`.
  - **Git's pre-push hook** is installed, but it checks only the finished code.
- With the **Request Review** preset, an agent's commands cannot reach the network. A `/bkit-*` workflow needs **Turbo**.
- The Setup script runs as the user `antigravity`, whose `sudo` asks for no password. A single repo is cloned to `~/{owner}/{repo}`. The script prints a `WARNING` line for whatever it had to leave out, and its output is in `~/env-setup.log`.

# Cursor Cloud Agents

Setup steps: `.cursor/bkit-cloud.md`. Cursor's docs call the product Grok Build. The hook payload field is `is_background_agent`.

## Where config lives

The build files and hooks live in the repo under `.cursor/`. The saved environment, its secrets and its network access live in the dashboard. bkit ships canonical content for all four files:

<!-- prettier-ignore -->
| File | Role | bkit ownership |
| --- | --- | --- |
| `.cursor/Dockerfile` | Cloud image — vale + gh + Node 24 (template default) + pnpm (corepack-pinned); Node, gh and vale are version-pinned and sha256-checked; links in `~/.local/bin` make agent shells use the pinned Node; browsers etc. added by the consumer | Template: copy from `.bkit/templates/.cursor/Dockerfile`; yours after |
| `.cursor/environment.json` | Build pointer + `install` command, run in each Build (puts `/usr/local/bin` first on `PATH`, so that pnpm runs on the image's pinned Node and not on Cursor's own + writes the `.bkit/.runtime-cursor` marker + `pnpm install --frozen-lockfile` + `vale sync` if `.vale.ini` + `pnpm exec bkit context provision`) | Template: copy from `.bkit/templates/.cursor/environment.json`; yours after |
| `.cursor/hooks.json` | Wires `sessionStart` → `bkit-preflight.sh` (`failClosed: true`) | Tier 2 contained JSON |
| `.cursor/hooks/bkit-preflight.sh` | Tracker opt-in guard — `bkit:auto` label + non-terminal status — plus the rules-read advisory (`.bkit/providers.md` § Rules-read advisory). IDE session → the advisory alone, exit 0 | Tier 2 contained (bkit:start / end markers) |

## What Cursor changes on the machine

Cursor adds its own tools in `/exec-daemon` when the machine starts, and sets `PATH` itself, so an `ENV PATH` line in the Dockerfile has no effect on the agent.

- **Node in agent shells:** `~/.local/bin` comes first, then `/exec-daemon` with Cursor's own Node, then `/usr/local/bin`. The Dockerfile links the pinned `node`, `npm` and `npx` into `~/.local/bin`, so plain `node` is the pinned one.
- **Node in hooks:** `/exec-daemon` comes first, so the commands in `.cursor/hooks.json` run on Cursor's own Node. bkit's hooks work on Node 22 and later.
- **`gh`:** Cursor replaces `/usr/local/bin/gh` with a link to its own copy, so the version differs from the Dockerfile's pin.
- **MCP servers:** Cloud Agents do not load the repo's `.cursor/mcp.json`. They use the servers set up in the dashboard, so Serena is missing even when a provision recipe installs it. Use text search there.
- **Cloud marker:** The `install` command writes `.bkit/.runtime-cursor` into the checkout, and the Build keeps it. `bkit runtime detect` reads it as `CLOUD_CURSOR`. Local Cursor does not run `install`, so a local session stays `LOCAL`.

## How GitHub dispatch works

GitHub dispatch uses the Cursor Automations "Pull request label changed" trigger, with no Linear webhook.

**Prerequisites:** The Cursor GitHub App is installed on the consumer repo or org.

**Trigger flow:**

1. `bkit-build` writes `bkit:auto` as a static PR label (the opt-in marker). The matching GitHub issue must also carry `bkit:auto`. Nothing in the Cursor session checks it (§ Session guard per tracker), so the label filter of the Automation is the only gate.
2. The workflow adds the phase label (`bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`) to the PR. Cursor reads the label for workflow dispatch.
3. Cursor Automations fires on "Pull request label changed" → spawns a Background Agent session against the repo. The Automation's prompt must contain `bkit-auto`, because `AGENTS.md` routes only a `bkit-{command}` prompt, and `.bkit/router.md` reads the phase from the issue's labels.
4. The agent starts with no session-start check (§ Session guard per tracker).
5. `GITHUB_ISSUE_ID` is injected from the PR body metadata marker `<!-- bkit:issue=#NNN -->`, which the router extracts at dispatch time.

**Constraint:** `/bkit-design` and `/bkit-plan` have no PR, so on Cursor cloud with the GitHub tracker they are local-IDE-only. Run them locally through Claude or the Cursor IDE.

**Required env vars (GitHub tracker):**

```
BKIT_GH_TOKEN=<PAT — fine-grained for one owner, classic across owners; same permissions as the Claude side>
```

`GITHUB_ISSUE_ID` is injected per session, so do not hardcode it. Tracker calls need no `BKIT_LINEAR_API_KEY` or `LINEAR_ISSUE_ID`: the GitHub MCP authenticates with `BKIT_GH_TOKEN` above, and `gh` uses `gh auth login` locally or `--with-token` in the cloud bootstrap.

## How Linear dispatch works

`@cursor` is Cursor's native Linear integration, not bkit. bkit does not intercept the mention or run its own Linear webhook. The spawned agent picks up bkit because every Cursor cloud agent reads the root `AGENTS.md`, which sends a `bkit-{command}` prompt to `.bkit/router.md` → matching workflow.

1. Comment `@cursor bkit-auto ISSUE-NNN` (phase from the issue's labels) or `@cursor /bkit-design ISSUE-NNN`, which is Cursor's standard Linear integration. Assigning the issue to **Cursor** alone starts no workflow, because its prompt names no `bkit-{command}`.
2. The Cursor webhook → a background agent against the repo, with `is_background_agent: true` and `LINEAR_ISSUE_ID` set.
3. The agent starts with no session-start check (§ Session guard per tracker).

## Session guard per tracker

> [!WARNING]
> Cursor Cloud Agents do not run `sessionStart` hooks (<https://docs.grok.com/build/agents-window/hooks>). On Cursor cloud this guard and the rules-read advisory do not run, and no session is blocked. The hooks that check each command and edit do run.

`.cursor/hooks/bkit-preflight.sh` (Cursor background sessions) and `.claude/hooks/bkit-preflight.sh` (Claude sessions that carry `GITHUB_ISSUE_ID`) share one tracker part, `preflight-tracker.sh`. It checks once, at session start, whether the issue lost `bkit:auto` or is finished, judged by the tracker's state category (the `terminal` fact of `bkit issues fetch`), not by a state name. On Cursor a failed check blocks the session (`failClosed` in `.cursor/hooks.json`). On Claude a SessionStart hook cannot block, so the hook prints a HARD STOP instruction into the agent's context and the agent decides whether to obey:

- **GitHub:** the issue's labels and open / closed state.
- **Linear:** the issue's labels and state type (`completed` or `canceled` is finished). Needs `BKIT_LINEAR_API_KEY`.
- **Jira:** the issue's labels and status category (`Done` is finished). Needs `BKIT_JIRA_API_KEY`. On Cursor, the guard hard-stops when the `bkit` binary is not present at `sessionStart`.

A session that carries no issue id is unguarded: the guard prints a line saying so and exits 0. A `GITHUB_ISSUE_ID` that is not digits only, and a `bkit.tracker.default` that names no tracker bkit knows (for example `GitHub`), fail the guard; `bkit check` reports the unknown name as `tracker-setup-unknown`. Codex, OpenCode and Antigravity ship no `bkit-preflight.sh` tracker guard: all three deliver the rules-read advisory through their own `bkit-rules.*` hook, `bkit-cloud.yml` runs gate in the `bkit_gate` job before starting Codex or OpenCode, OpenCode has no `SessionStart` hook event, Codex Cloud runs no agent hooks (§ Hooks in cloud tasks), and Antigravity Remote Agents have no bkit dispatch.

**What removing `bkit:auto` stops:**

<!-- prettier-ignore -->
| Place | Effect |
| --- | --- |
| `bkit_gate` job in `.github/workflows/bkit-cloud.yml` | Stops. It reads the labels before an agent job starts and starts nothing when `bkit:auto` is absent (`label-absent`). |
| Session-start hook (`.cursor/hooks/bkit-preflight.sh`) | Nothing: Cursor Cloud Agents do not run it. |
| Session-start hook (`.claude/hooks/bkit-preflight.sh`) | Advises only: the agent is told to stop and can ignore it. |
| Build Step 16 and debug Step 11, last sub-step | Stops nothing: the label is re-read after the push, when the run is finished, and the final message says the label was removed. |
| `/bkit-auto` | Never reads the label. |

A run that is already working keeps going when the label is removed.

## Not yet verified live

These paths are built and covered by recorded-reply or fixture tests, and have not run against a live service. Report a failure through `/bkit-debug`:

- Linear and Jira router dispatch (the `context` job label read, not yet verified live).
- The codex router job (`openai/codex-action` dispatch with `BKIT_OPENAI_API_KEY`, not yet verified live).

## After modifying `.cursor/*`

1. For the two hook files, run `pnpm install && pnpm bkit install` to regenerate the mirrors.
2. Commit the changes and get them onto the default branch, because Cursor reads `.cursor/environment.json` there.
3. Follow `.cursor/bkit-cloud.md` § Update the environment.

# Sharing across repos

## Claude — one environment per repo

Each repo gets its own Claude environment, named after the repo. The reason is secrets, not mechanics.

**Secrets are per-repo.** App tokens (Supabase, Stripe, Vercel, …) differ per repo. Even bkit tokens differ in scope: a fine-grained `BKIT_GH_TOKEN` is scoped to one resource owner / repo, and covering different owners needs one classic PAT, which cannot be per-repo. One Claude environment holds one value per name, so a shared environment forces either a mega-scoped PAT across repos (a wide blast radius) or one repo's secrets leaking into the rest. Per-repo environments isolate secrets.

Shared across repos (copy, don't re-derive), non-secret only:

- **Setup script** — generic binaries only (Node, vale, gh, jq, pnpm via corepack). The repo-specific install is left to the committed `bkit-cloud-bootstrap.sh` (lockfile → `pnpm install`, `.vale.ini` → `vale sync`). One body fits every repo.
- **bkit baseline token name** (`BKIT_GH_TOKEN`) + **network level** (**Full**) — the same everywhere, while the values differ. The repo's other env vars are not shared (§ Tokens by session type).
- **Non-secret selectors** (`VERCEL_SCOPE`, `SUPABASE_PROJECT_ID`) stay committed in the repo (§ Tokens by session type), never in the dashboard.

## Codex and Antigravity — one environment per repo

The rule is the same as for Claude: a per-repo environment (on Antigravity, a project) with per-repo secrets. The install script is identical across repos, because the repo-specific steps guard themselves on `pnpm-lock.yaml` / `.vale.ini`. For a token shared on purpose on Codex, use the **Personal vault** limited to the environments you choose, not a mega-scoped PAT.

## Cursor — one environment per repo

Cursor uses the first match in this order: (1) a personal saved environment, (2) a team saved environment, (3) `.cursor/environment.json` in the repo. bkit uses exactly one saved environment per repo, which points at the committed file, so the pick is never a guess and the secrets stay with the repo. An environment that covers several repos gives the agent every one of them, and all their secrets.

When bkit's reference Dockerfile changes (for example a vale bump):

- bkit never writes the consumer's `.cursor/Dockerfile`, because it is the consumer's copy of a template.
- `bkit upgrade` refreshes `.bkit/templates/.cursor/Dockerfile` and names it in its changed-templates list.
- The consumer diffs the refreshed template against their copy and merges what they want.

## What every consumer repo needs to do

1. Run `pnpm bkit install`. bkit-managed toolchain updates land in the written payload.
   - `.claude/hooks/bkit-cloud-bootstrap.sh` is a copy-and-own template. When `bkit upgrade` lists that path, diff your copy against `.bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh` and merge what you want.
   - `.cursor/Dockerfile` is your copy of a template. Diff it against `.bkit/templates/.cursor/Dockerfile` when `bkit upgrade` lists that path.
2. Set up one environment for each cloud host you use, from its setup file (§ Generated setup files).
3. Customise `.cursor/Dockerfile` Node version (`NODE_VERSION` + `NODE_SHA256`) / Playwright / extra system deps. Keep the `bkit toolchain` section as the template ships it, so a template diff stays readable.

# Post-CI auto-routing

After `bkit-build` Step 16 close-workflow pushes the CI-trigger commit (`chore({FID}): close-workflow`, no skip tags) and exits, the post-CI router decides ship vs. debug and dispatches the matching skill in a fresh cloud session. No operator action is needed between CI completion and the dispatched session.

The routing logic lives in a single bkit-managed slash-command orchestrator (`.bkit/core/workflows/bkit-auto.md`, mirrored to `.claude/commands/bkit-auto.md` + `.cursor/commands/bkit-auto.md` on each `pnpm bkit install`). The routing trigger is wired separately per IDE, because each IDE has different event surfaces.

## What lives where (post-CI half)

<!-- prettier-ignore -->
|  | Lives in the repo (bkit-managed) | Lives in the online dashboard / GitHub (manual, one-time) |
| --- | --- | --- |
| **Claude** | `.github/workflows/bkit-cloud.yml` — `claude` job (opt-in via `bkit install --auto=claude`; any wired tracker). Two-tier gate: (1) free tier — job `if: contains(head_commit.message, 'bkit [auto route]')` (zero runner minutes for non-opted-in commits); (2) cheap tier — the `context` job reads the issue's labels through `bkit issues fetch` on the tracker the repo records and re-checks `bkit:auto` (live kill switch); then dispatches `claude-code-action` as the Claude GitHub App (OIDC, `id-token: write`). | Claude credential: GitHub repo secret `BKIT_ANTHROPIC_API_KEY` (the same name `.bkit/.env` uses) or keyless federation repo variables (§ Claude — workload identity federation). Claude GitHub App required (`/install-github-app`). The linked tracker issue must carry `bkit:auto`. |
| **Cursor** | Nothing — Cursor cloud agents have native triggers. | Cursor → Cloud Agents dashboard → Triggers → + Add trigger. Event: CI workflow completion on `feat/**` branches. Prompt (paste literally, no edits): `/bkit-auto $CI_STATUS $PR_NUMBER`. Concurrency: latest-supersedes. |
| **OpenCode** | Same `.github/workflows/bkit-cloud.yml` — `opencode` job (opt-in via `bkit install --auto=opencode`; any wired tracker). Same two-tier gate (same file, separate job). Dispatches via `opencode run "/bkit-auto $PHASE $ARG"`. No `id-token: write` — no OIDC; uses `github.token` for repo ops. | GitHub repo secret: the installed provider's `BKIT_` key. Provider model committed in `.opencode/opencode.json`. The linked tracker issue must carry `bkit:auto`. |
| **Codex** | Same `.github/workflows/bkit-cloud.yml` — `codex` job (opt-in via `bkit install --auto=codex --codex`; any wired tracker). Same two-tier gate (same file, separate job). Dispatches `/bkit-auto $PHASE $ARG` through `openai/codex-action` with `sandbox: danger-full-access` (the runner is the sandbox) and a codex-home that trusts the workspace. | GitHub repo secret: `BKIT_OPENAI_API_KEY`. The linked tracker issue must carry `bkit:auto`. |

**Why the dashboard prompt never needs re-pasting:** Cursor substitutes `$CI_STATUS` and `$PR_NUMBER` from the event payload at dispatch, so the pasted string is generic and timeless. When bkit's routing logic evolves, only the mirrored `.cursor/commands/bkit-auto.md` changes, and the dashboard stays untouched.

## Cursor dashboard — exact paste

```
/bkit-auto $CI_STATUS $PR_NUMBER
```

## Claude — required GitHub Actions permissions

Flip the setting on both the org and the repo before the first router run. Otherwise `actions/checkout` 403s with `Write access to repository not granted`. The workflow declares `permissions: contents: write` at workflow scope, but the org / repo "Workflow permissions" ceiling overrides it, and the repo cannot exceed the org.

- **Org**: `https://github.com/organizations/{ORG}/settings/actions` → Workflow permissions → **Read and write permissions** + tick **Allow GitHub Actions to create and approve pull requests**.
- **Repo**: `https://github.com/{ORG}/{REPO}/settings/actions` → the same section, the same two settings. Apply them at the repo too, because inheriting from the org is not automatic.

`workflow_run`-triggered runs do not inherit the parent CI workflow's `permissions:` block (only fork-PR tokens get narrowed), so a parent CI at `contents: read` is fine.

## bkit-cloud.yml — required GitHub repo credentials

<!-- prettier-ignore -->
| Secret / variable | Job | Why | Scope |
| --- | --- | --- | --- |
| `BKIT_ANTHROPIC_API_KEY` secret | `claude` | `claude-code-action` authenticates against Anthropic. | API key with Claude access. Omit when using federation. |
| `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` variables | `claude` | Keyless alternative: the action trades the job's GitHub OIDC token for a short-lived Claude API token. | IDs, not secrets — repo **variables**. Optional `ANTHROPIC_SERVICE_ACCOUNT_ID` / `ANTHROPIC_WORKSPACE_ID`. § Claude — workload identity federation. |
| The installed provider's key as a secret: `BKIT_OPENCODE_API_KEY`, `BKIT_OPENROUTER_API_KEY`, `BKIT_OLLAMA_API_KEY`, `BKIT_ANTHROPIC_API_KEY`, `BKIT_OPENAI_API_KEY` or `BKIT_GOOGLE_API_KEY` | `opencode` | The job passes the key under its own name, so the `{env:VAR}` reference in `.opencode/opencode.json` resolves. | The last three count only when that vendor is `bkit.providers.opencode.default`, because the `claude` and `codex` jobs use two of them. |
| `BKIT_OPENAI_API_KEY` secret | `codex` | `openai/codex-action` authenticates against OpenAI. | OpenAI API key. |
| `BKIT_LINEAR_API_KEY` secret | `context`, agent jobs | The label read and the agent's tracker verbs under `bkit.tracker.default` = `linear`. | Linear API key; step-scoped, never job-wide. |
| `BKIT_JIRA_API_KEY` secret | `context`, agent jobs | Same, under `bkit.tracker.default` = `jira` (Jira needs the key only; site and email come from `package.json`). | Jira API token; step-scoped. |

A `context` job (`Check runner credentials` and `Select agent job` steps) checks the credentials and resolves the phase + arg once. It reads the issue id from the branch or commit through `bkit fids parse` and the `bkit:auto` label through `bkit issues fetch`, both from the consumer's own bkit installed from its lockfile, on whichever tracker `bkit.tracker.default` names (GitHub, Linear or Jira). Each runner job needs `context`, and exactly one starts: the one `bkit.cloud.agent` names, when its credential is set.

- The Claude credential is `BKIT_ANTHROPIC_API_KEY`, or both federation variables. With only one of the two variables set, the job prints a `::notice::` naming the missing one, and the claude job does nothing.
- Recorded agent `claude`, `opencode` or `codex` with its credential set → only that job runs.
- Recorded agent with no credential → nothing starts; the log names the missing secret.
- Recorded agent `cursor` or none → no router job starts.
- A credential set for another agent is ignored, and the log lists it.

The tracker keys are read at step scope, never job-wide. The workflow grants `id-token: write` per job, for claude only (Claude GitHub App + federation token exchange). OpenCode and Codex have no OIDC.

**Codex runner notes:** the `drop-sudo` step in `openai/codex-action` is irreversible, so a reused self-hosted runner loses sudo for later jobs: use an ephemeral runner. The action puts its own Node 24 on PATH. The job runs unguarded diffs (`sandbox: danger-full-access`), because the runner is the sandbox and the phase needs git, network and the repo's dependencies. Repo dependencies install before the action.

**Gate outcomes (log and job summary):** the `context` job writes one `### bkit-cloud gate` row (`tracker | issue | verdict | reason | jobs`) and a log line. Every unreadable outcome starts no agent and exits green.

<!-- prettier-ignore -->
| Verdict / reason | Cause | Action |
| --- | --- | --- |
| `pass` | The issue carries `bkit:auto` (and any `bkit:question` wait has a matching owner answer). | None. |
| `waiting` | The issue carries `bkit:question` with no matching owner answer. | Answer the open question on the decision/handover and re-trigger. |
| `label-absent` | The issue lost `bkit:auto` (kill switch). | Re-add the label to resume. |
| `no-issue` | No tracker issue is recorded for the run. | Link the issue (`bkit:fid=` marker or branch FID). |
| `no-agent` | `bkit.cloud.agent` names no router job, or its credential is missing; the `jobs` column names the missing secret. | Set the named `BKIT_` secret, or run `bkit install --auto=<agent>`. |
| `unreadable` `bkit-unavailable` | `node_modules/.bin/bkit` is absent: the lockfile install failed. | Fix the install step. |
| `unreadable` `reason=auth` | The tracker refused the read; the line names the secret (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY` or `GH_TOKEN`) and whether it is set. | Rotate or set that secret. |
| `unreadable` `reason=<other>` / `exit-<N>` / `output-unparseable` | Service down, issue not found, or output the router cannot parse. | Re-run once the tracker answers. |
| `unreadable` `reason=waiting-exit-<N>` / `waiting-unparseable` | The issue carries `bkit:question`, and `bkit workflows waiting` failed (for example, no feature id or no run status in the PR head) or printed output the router cannot parse. | Check that the PR head holds the run's `status.jsonl`, then re-run. |

The codex job writes a `### bkit-cloud codex` summary row: the action outcome, commits and comments landed since it started (`-` when unknown).

## Claude — workload identity federation

The keyless claude job stores no long-lived `BKIT_ANTHROPIC_API_KEY` in GitHub. `claude-code-action` asks GitHub for the job's OIDC token (issuer `https://token.actions.githubusercontent.com`, audience `https://api.anthropic.com`). Anthropic checks it against a federation rule and returns a short-lived Claude API token. The action refreshes it in the background on long runs.

**Setup (one-time):**

1. Claude Console → **Settings → Workload identity → Connect workload → GitHub Actions**. This creates the federation issuer, a service account, and a federation rule.
2. Scope the rule to this repo's default branch, because `bkit-cloud.yml` runs from it (`workflow_run` + `workflow_dispatch`):
   - `subject_prefix`: `repo:<owner>/<repo>:ref:refs/heads/<default-branch>`
   - claims: `repository_owner` = `<owner>`, `ref` = `refs/heads/<default-branch>`
   - to limit the rule to `bkit-cloud.yml`, add claim `workflow_ref` = `<owner>/<repo>/.github/workflows/bkit-cloud.yml@refs/heads/<default-branch>`. GitHub's token carries it; Anthropic's docs do not list it as matchable. Without it, every workflow on the default branch matches the rule.
3. Set repo **variables** (IDs, not secrets):
   ```sh
   gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'
   gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'
   # optional: ANTHROPIC_SERVICE_ACCOUNT_ID (svac_...), ANTHROPIC_WORKSPACE_ID
   ```
4. Delete the key if one is set: `gh secret delete BKIT_ANTHROPIC_API_KEY`. **A set key wins over federation:** the action uses the key, and federation never runs. `bkit check` flags both being set (`anthropic-api-key-shadows-federation`).

**Adopted copy predates federation:** The variables are set, but `.github/workflows/bkit-cloud.yml` lacks the `anthropic_federation_rule_id:` input, so the claude job sees no credential. `bkit check` flags it (`anthropic-federation-template-stale`). Re-copy from `.bkit/templates/.github/workflows/bkit-cloud.yml`, then re-apply your local edits (`runs-on`).

**401 from token exchange:** Anthropic returns `401 Authentication failed` whichever check failed. Console → Workload identity → authentication history shows the deny reason per attempt. `match_subject_prefix` means the run's `sub` doesn't match the rule's `subject_prefix`: fix or widen the rule. A job on a non-default branch or an `environment:` has a different subject (`...:ref:refs/heads/<branch>` / `...:environment:<name>`).

The slash command body is already in the checked-out repo (mirrored to `.claude/commands/bkit-auto.md` and `.opencode/commands/bkit-auto.md` at dev time by `bkit install`). Repo git / gh ops use the auto-provided `github.token`, scoped by the workflow's `permissions:` block.

## Branch-aware routing

`bkit-cloud.yml`'s `workflow_run` trigger covers `feat/**` and `dev`. `main` is never auto-routed, so `dev` → `main` promotion stays manual.

<!-- prettier-ignore -->
| CI trigger | success | failure |
| --- | --- | --- |
| `feat/**` (pre-merge) | → `/bkit-ship` | → `/bkit-debug` |
| `dev` (post-merge) | no-op — the merge already happened | → `/bkit-debug {FID}` (capped) |
| `main` | manual only | manual only |

**Open-question wait and cross-phase resume (`bkit:question`):** When the issue carries `bkit:question`, `bkit_gate` calls `bkit workflows waiting --phase="$PHASE" --issue="$ISSUE" --fid="$FID" --check-answered --json` from the `dev` checkout against `pr-head`.

- With no matching owner answer (CI has no managed-run `active` marker, so manager answers and `why: rerun` rows do not settle a wait in CI), `bkit_gate` logs `waiting`, writes the summary row, skips dispatch (`skip=true`) and exits green.
- When a matching owner answer permits continuation of a waiting build on `feat/**`, either CI conclusion (`success` selecting ship or `failure` selecting debug) resumes `build` with the issue as `arg` and the full `{FID}`, leaving the saved run and step intact.
- When the answered wait on `feat/**` belongs to `debug` or `ship`, either CI conclusion resumes that workflow, with the PR number as `arg`.
- **Open PR:** `workflows handover` never pushes to a branch with an open PR, so the wait of a `ship` run, or of a `debug` run on a PR, reaches the issue comment but not the branch. The gate then logs `waiting` until someone runs the workflow in a live session, which asks the question again.
- **Protected files in debug:** an approval counts only in the session that got it. A later headless run stops at the same question, because its new diagnosis may propose another change.
- On `dev`, an answered wait lets the gate pass and never changes the phase, so a failed CI run still starts `/bkit-debug {FID}`.
- After agent success in all three runner jobs (`run`, `opencode` and `codex`), `bkit workflows waiting --summary-file="$GITHUB_STEP_SUMMARY"` checks the feature worktree for a new open question. An unresolved wait appends `### Waiting on open question` to the job summary and exits 1 (job ends red) while `status.jsonl` stays `IN_PROGRESS` with no `workflow-failed` row. Actual agent failures skip that check and stay red on their own error.
- **Host limits:** Cursor runs through its native Automations rather than `bkit-cloud.yml`, and Antigravity has no cloud runner job in `bkit-cloud.yml`.

**Build still running (`feat/**`):** Before dispatch, read the branch's `docs/plans/*/logs/{FID}/status.jsonl` from `origin`:

- A `build` `workflow-started` row with no later `workflow-done` / `workflow-failed`, and the newest build row < 30 min old → `/bkit-build` owns the branch → no-op, unless `bkit_gate` confirmed a released, owner-answered build wait (`WAIT_RESUMED=true`).
- The newest build row >= 30 min old → abandoned → dispatch.
- No file, or an unreadable one → dispatch.

The post-merge `dev` surface reuses the same free-tier gate. When the issue carries `bkit:auto`, `/bkit-ship` threads ` bkit [auto route]` onto the PR squash-merge `--subject`, so the commit that lands on `dev`, and triggers post-merge CI, already carries the marker the gate checks.

## Routing decision (router orchestrator)

The slash command takes two args: `$CI_STATUS` in `success|failure|pass|fail` (normalised), and `$ARG`, which is a PR number (pre-merge) or a `{FID}` slug (post-merge `dev`, no open PR). Then:

1. With a PR-number arg, it reads `gh pr view $ARG` for `headRefName`, `headRefOid`, `state`, and refuses non-open PRs. With a slug arg, it skips the PR lookup entirely.
2. It extracts `{FID}` from the head branch (`feat/{FID}` convention). With a slug arg, `{ARG}` is the `{FID}`, allowlist-asserted before use. On the `dev` surface the workflow recovers it from the squash-merge commit scope (`feat({FID}): …`, tracker-agnostic), and falls back to the linked PR body's `bkit:fid=` marker. If either path fails → no-op, no dispatch.
3. Stale-run guard. Pre-merge, it compares the latest CI run's `headSha` against the PR's current `headRefOid`. Post-merge on `dev`, it compares the most recently completed `dev` CI run's `headSha` against the triggering run's head SHA. A `git rev-parse origin/dev` comparison would mismatch on every legitimate dispatch, because ship's terminal close commit lands on `dev` while that CI run is still going. Close commits carry `[skip ci]`, so they never trigger CI and never become that most-recent-completed head. An empty run list fails open (dispatches).
4. Opt-in gate: not checked in this file. The `bkit_gate` job in `bkit-cloud.yml` reads the `bkit:auto` label of the linked tracker issue (GitHub, Linear or Jira) before the router job starts, and starts nothing when it is absent.
5. It appends a `bkit-auto → /bkit-{ship,debug}` line to the issue / PR comment thread.
6. It invokes `/bkit-ship {FID}` (CI pass) or `/bkit-debug {FID} DEBUG_MODE=pr` (CI fail) through the `Skill` / `Task` tool. The dispatched skill owns the session lifecycle from there.

Skip conditions emit a single GitHub-comment no-op line and exit 0. Only real failures (missing args, GitHub API unreachable, malformed state) take the Failure Path.

## Operating notes

- **Loop bound (pre-merge `feat/**`):** `/bkit-debug` enforces `bkit.workflows.debug.fix` and `.soak` `maxAttempts` internally, counted within each active run (each new run starts fresh). The router never counts attempts. Once a run's fix attempts are used up, debug switches to soak. Once its soak attempts are used up, the Loop Question handles the limit (with `ask` false or headless, it records `Stop` and ends in a handover).
- **Loop bound (`dev`):** The cap is `bkit.workflows.debug.fix.maxAttempts` + `bkit.workflows.debug.soak.maxAttempts` (3 + 3 by default) distinct failed CI SHAs per `{FID}`, all-time. Every debug run makes at least one attempt, so more dispatches could never run one.
  - The router reads both values from `package.json` with `jq`, because bkit is not installed at that point. It falls back to 2 for a missing or bad value, as the engine does.
  - This is the surface that needs a cross-session cap. `/bkit-debug` adopts `dev` in place, so its fix push re-reds `dev` CI and re-triggers this same router.
  - The ctx step of `bkit-cloud.yml`'s `context` job checks and writes the cap immediately before dispatch, so a run that could not record its own attempts is still bounded.
  - The counter row (`type: "dev-dispatch"`) is committed to `dev` with `[skip ci]` before dispatch, and its presence on `origin/dev` is verified after one retry. A row that lands nowhere durable would make the cap unbounded.
  - When the cap is used up → no-op + `::notice::` for operator review. Delete the rows in `status.jsonl` to reset it.
- **GitHub Actions runtime limit:** The host's job limit still applies. bkit bounds attempts and command waits, and sets no universal workflow-step deadline; the attempt count alone does not bound the job's duration.
- **Concurrency:** `cancel-in-progress` is `true` for `feat/**` and `false` for `dev`, at the workflow level and on the Codex job. On `feat/**` a newer run replaces the one in flight (latest wins), so one branch never has two runs working and pushing at once. On `dev` a run in flight finishes, so an in-flight `/bkit-debug` is never cancelled mid-run with a half-written `status.jsonl` or a held worktree lock; GHA keeps at most one pending run per group, a newer pending run drops an older one, and the queued run's ctx step re-checks staleness and the dispatch cap when it starts, so the same `{FID}` needs no manual re-trigger. A run that will do nothing (a fork, a cancelled or skipped CI run, a commit without `bkit [auto route]`, a green `dev` run) gets its own `skip-{run id}` group, so it never queues behind or displaces a working run. The Cursor dashboard trigger is "latest-supersedes." The ship squash-merge is atomic, so mid-run cancels cannot corrupt PR state.
- **`bkit-auto-dev` is one concurrency group for all FIDs.** GHA resolves `concurrency.group` from the trigger-payload context before the ctx step derives the `{FID}`, so the group cannot be keyed on it. When two different FIDs fail `dev` CI near-simultaneously, the newer pending run replaces the older, different FID's pending run. The stale-run guard detects it (its head SHA no longer matches the most-recent-completed `dev` CI run) and writes a `dev-dispatch-dropped` row to the job summary plus a `::warning::`, rather than discarding it silently. The row goes to the job summary, not a committed `status.jsonl`, because this branch is reached only when `dev` has already advanced. Committing the row would usually be a non-fast-forward, and the row would be lost in exactly the case it records.
- **Both clouds together:** Nothing stops Claude + Cursor from dispatching against the same PR, and they would race. Pick one IDE per repo as the auto-router. The recommendation is Claude via GHA, which is runner-resident and Anthropic-maintained. Leave Cursor for ad-hoc Linear-dispatch work.

# Caveats

- **Keys are readable (Claude).** Everyone who uses the environment can read its variables. **Network secrets** hide a value, and they do not fit a token that a program reads itself. Rotate PATs regularly.
- **`gh pr` and `gh issue` are refused (Claude).** By Anthropic's docs, the proxy answers every GitHub GraphQL request with a 403, whatever token you set. That covers `gh pr`, `gh issue` and Projects v2. `gh api repos/{owner}/{repo}/...` works.
- **Husky runs on `pnpm install`** (repos that adopted the `.husky/*` templates). `prepare` registers git hooks during install. The pre-commit hook (`bkit:gate:format` → `lint-staged`) runs when the agent commits. The `slop-scan` devDep reaches PATH through `node_modules/.bin`. The `vale` system binary comes from the host's setup script, or the Dockerfile on Cursor.
- **Bun proxy issues (Claude).** Bun has known proxy issues with the cloud security proxy. bkit uses pnpm, so it is unaffected. Flag this for bun consumers.
- **Custom base image not supported (Claude).** The escape hatch is `docker compose` sidecars. The bkit stack does not need it today.
- **Cursor image cache layer-based.** Reorder `RUN` lines carefully, because a frequently-changing line above a slow one invalidates the cache below it.
- **GitHub App vs `/web-setup` (Claude).** Auto-fix PRs require the GitHub App. `/web-setup` (syncs the `gh` token to the Claude account) is enough for clone + push, but not for auto-fix.
- **IP allowlists** on org GitHub / Anthropic accounts block cloud sessions. Contact support to exempt managed infra.
- **No agent hooks (Codex Cloud).** GateGuard and the guardrails do not run there (§ Hooks in cloud tasks).
- **No agent hooks (Antigravity Remote Agents).** GateGuard and the guardrails do not run there (§ Antigravity Remote Agents).

# Sources

- Claude on the web: <https://code.claude.com/docs/en/claude-code-on-the-web>, <https://code.claude.com/docs/en/cloud-environments>
- Codex Cloud environments: <https://learn.chatgpt.com/docs/environments/cloud-environments>
- Cursor Cloud Agents: <https://docs.grok.com/build/agents-window/cloud-agent/setup>
- Antigravity Remote Agents: <https://antigravity.google/docs/remote-agents>
- Managed Agents environments (separate product, similar shape): <https://platform.claude.com/docs/en/managed-agents/environments>
