Verdict: CONCERNS
Spike: true

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

Searched with text search (`rg -l`, then capped matches) across `.bkit/core/engine/`, `.bkit/core/hooks/`, `.husky/`, `.bkit/templates/`, the installed manager prompt `.claude/commands/manage.md`, the blocker plans, `docs/capabilities.md` (three rows; only `Cursor API access` is relevant) and the host docs. The Serena language server is bound to the main checkout, not this worktree, so every lookup used text search scoped to the worktree.

<!-- prettier-ignore -->
| Capability | What exists (path, maturity, adoption) | Fit | Recommendation |
| --- | --- | --- | --- |
| Separate local and cloud caps | `Parallel builds: 3` header line in `.claude/commands/manage.md:7` (live in managed runs). #1073's plan moves the header into `.bkit/core/workflows/bkit-manage.md` (`docs/plans/202612/1073-prepare-install-across-plan.md:481`), not built yet. | One more line. No gap. | EXTEND-EXISTING: the header is where run settings live (`1073-bkit-manage-non-step-workflow-on-existing-commands`). |
| Cut `feat/{FID}` and push it | `bkit worktrees setup` (`worktrees.ts:1954`, every workflow's Step 2), `pushPlain` (`branches.ts:1180`, plain push that is never forced). | Covers more than 80%. Gap: `pushPlain` returns `EXIT_PUSH_FAILED` for every failure, so the "fenced" exit for a non-fast-forward refusal is new. | EXTEND-EXISTING. |
| Run binding | `isManagedRun` (`lib.ts:1225`, any `active` marker, with no FID match), `guardManaged` (`guardrails-context.js:32`). The FID-matching reader and `--by=manager` exist only in #1300's plan (`docs/plans/202612/1300-manager-s-answer-plan.md:23-24`), now being built on `feat/1300-manager-s-answer`, which is not merged into `dev`. | Fits once #1300 lands. #1300 is not in the design's blocker list (CRITICAL). | EXTEND-EXISTING after #1300. |
| Landing route that pushes the branch and opens no PR | `publishRoute` (`status.ts:545`, live). #936 renames it to a `landing` resolver (unbuilt). | A third output value. | EXTEND-EXISTING on #936's resolver. |
| Per-step push with a skip marker | `steps finish` appends ` bkit [verbose ci]` on `LOCAL` through `verboseCiLocal` (`steps.ts:2314-2318`, live). | Same suffix mechanism. | EXTEND-EXISTING. |
| Pause question on the branch and tracker | The Decision Pause file (`.bkit/core/workflows/bkit-build.md`, Decision Pause). Tracker comments go through REST (`tracker.ts:612-615`, `gh api repos/.../issues/.../comments`), which the Claude cloud proxy allows. | Covers it. The posting order changes. | EXTEND-EXISTING. |
| Lighter pre-push gate | `MIN_PUSH` from `bkit ci min-push` (`.husky/pre-push:284-289`, `ci.ts:1016`) and `bkit ci bookkeeping-push` (`ci.ts:1077`), both live. The hook's open-PR lookup uses `gh pr list` (GraphQL), which gets a 403 in the Claude cloud. | A sibling shape check fits. Its REST lookup needs the `owner:branch` form (OPTIONAL). | EXTEND-EXISTING. |
| Follow cloud branches into the manager's report | `bkit branches fast-forward` (`branches.ts:4043`) and `bkit status resume` (`status.ts:1076`) exist. **No `inbox.jsonl` exists**: no writer, no reader and no format in the code, and none in #1073's plan. `bkit manage say/hear/watch` appear only in `docs/decisions.jsonl` / `docs/deferrals.jsonl`. Today's workers report through `SendMessage` (`.claude/commands/manage.md:81`). | The fetch and fast-forward parts fit. The report target is missing (CRITICAL). | BUILD-CUSTOM the `follow` verb on `branches`. Print its transitions, or define the report file in this design. |
| Record an answer for a cloud worker | `bkit decisions apply` accepts `headless \| owner \| rerun` only (`decisions.ts:1308`). | `--by=manager` is #1300's. | EXTEND-EXISTING after #1300. |
| Start, wake and stop a cloud session | Claude: installed CLI 2.1.358 lists `--cloud [description\|session_id\|url]`. The docs say `-p ... --cloud <id>` "queues a message into that existing session" and `--output-format json` prints `{ok, session_id, url}`. Cursor: the installed `cursor-agent` is a symlink to `~/.grok/bin/agent-host`, and its `cloud send` only starts a fresh agent or transfers a local session. The Cloud Agents API v1 has `POST /v1/agents` (`repos[0].startingRef`, `workOnCurrentBranch`, `autoCreatePR`), `POST /v1/agents/{id}/runs` (follow-up) and `.../runs/{runId}/cancel`. `api.cursor.com` egress is owned by `.bkit/core/engine/shared/egress.ts` (`docs/capabilities.md:82`). | Claude covers start and wake. The id printed when a session is created is not documented. Cursor's CLI cannot wake an existing agent, but the API can. | USE-AS-IS for Claude. ADAPT for Cursor: use the API through the egress owner, not the CLI. |
| Fence before a takeover | `bkit workflows handover` (`workflows.ts:3402`, keeps a failed run's record; `--push` commits `... aborted bkit [skip ci]`). | Covers writing and pushing the fence row. The fence stops a session that does not fetch, but not one that fetches (CRITICAL). | EXTEND-EXISTING. |
| Cloud gap report | `.bkit/.unavailable` (`.bkit/core/.bkit/cloud.md:90`), `bkit status row` (`status.ts:1283`, which refuses the `manage-` prefix). | Covers it. | USE-AS-IS. |
| Land on local `dev` | #924 / #938 local ship (unbuilt), `land.ts`. | This is a blocker, not a gap. | EXTEND-EXISTING. |
| Delete the remote branch after landing | `removeWorktree` (`worktrees.ts:1830`). It proves the landing against `origin/dev` or local `dev` (`notLanded`) and checks `origin/{branch}` too. | Covers it. | USE-AS-IS. |
| Run-start checks | Preflight advisories in `.bkit/core/engine/checks/before/`. #924's design adds stale-copy advisories for copy-and-own hooks (`docs/plans/202611/924-every-workflow-land-design.md:107`). | The pattern fits a stale `.husky/pre-push` copy (OPTIONAL). | EXTEND-EXISTING. |
| Push-protection read | `gh api repos/{o}/{r}` returns `security_and_analysis.secret_scanning_push_protection.status`. This returned `enabled` on this repo with owner credentials (checked 2026-12-26). | Covers it. Callers without admin rights get no field, which falls to Q-B. | USE-AS-IS. |

**Ecosystem.** Claude Code has no built-in way to coordinate several cloud sessions. The host provides start (`--cloud`), queued follow-ups (`-p --cloud <id>`) and `--teleport`, and the coordination layer is left to the caller (https://code.claude.com/docs/en/claude-code-on-the-web). Practitioner sources on running coding agents in parallel agree on one branch per agent and merging one at a time behind automated gates. That matches the local ship (https://flaviocopes.com/parallel-agent-conflicts/, https://www.augmentcode.com/guides/how-to-run-a-multi-agent-coding-workspace). No source offers a ready coordinator that bkit could adopt instead of building.

## Stack Feasibility

The design can be built with the approved stack (`docs/technology.md` § Stack): Node.js and TypeScript engine verbs, POSIX shell in `.husky/pre-push` and its template, Git, the GitHub CLI over REST, and the host CLIs. It adds no npm dependency and no service. Each constraint below holds:

- **Blockers first.** The design depends on six unbuilt pieces: #936 (landing resolver, local start base), #937 / #938 (local ship), #1073 (installed `/bkit-manage`, its header and `active` marker) and #1300 (`--by=manager` and the bound-run reader). #1300 is not listed (CRITICAL). The `inbox.jsonl` the design writes to is in none of them (CRITICAL).
- **Claude cloud limits** (https://code.claude.com/docs/en/cloud-environments). A foreground command waits 2 minutes by default and up to 10 on request. An environment can raise both limits with `BASH_DEFAULT_TIMEOUT_MS` / `BASH_MAX_TIMEOUT_MS`. The GitHub proxy refuses branch deletions, tag pushes and GraphQL, so `gh pr` / `gh issue` get a 403, while REST `gh api` works. An idle machine pauses and can later be reclaimed. Repo hooks in `.claude/settings.json` run in a single-repository session.
- **Plan and account.** `claude --cloud` needs a claude.ai sign-in (not an API key), a Pro, Max, Ultra, Team or Enterprise plan, and the org policy `allow_remote_sessions`. Usage counts toward the plan, with no machine charge, which matches Q2.
- **Clone source.** Without the Claude GitHub App on the repo, `claude --cloud` can upload a bundle of the local repository ("history across all branches, plus uncommitted changes to tracked files") instead of cloning from GitHub (OPTIONAL).
- **Cursor** works through Cloud Agents API v1, not through the installed CLI (OPTIONAL). Codex, Antigravity and OpenCode are correctly out of scope.
- **Runtime detection** (`runtime.ts:108-133`) already tells `CLOUD_CLAUDE` and `CLOUD_CURSOR` apart from `LOCAL`. Step 2 writes a new `runtime-resolved` row on every resume (`bkit-build.md:50`), so a local takeover resolves `LOCAL` and turns off the branch route.
- **Diff base in the cloud clone.** `featureBase` falls back to `origin/dev` when the clone has no local `dev` at the cut point. The build's change set then includes every unpushed landing on local `dev` (CRITICAL).

## Library / API Evaluation

No npm library is added, so bundle size is unchanged apart from new engine code in the committed `dist/`. Engine code is TypeScript (`tsconfig.json`), and the hook is POSIX shell. bkit is MIT (`package.json`). The external interfaces:

<!-- prettier-ignore -->
| Interface | Maturity and version seen | Fit and constraints | Licence / terms |
| --- | --- | --- | --- |
| Claude Code CLI `--cloud` | Installed 2.1.358 lists `--cloud [description\|session_id\|url]`. Documented in the official docs. | `-p "<msg>" --cloud <id> --output-format json` prints `{ok, session_id, url}` or `{ok: false, session_id, error}`. It queues the message and exits. The docs do not say what `--cloud "<task>"` prints when it creates a session (the design's start probe). Config errors print to stderr without JSON. | Anthropic plan terms. Usage counts toward plan limits. |
| Claude cloud GitHub proxy | Documented. | Branch pushes are allowed and are not limited by branch name. Branch deletions, tag pushes and GraphQL are refused. | — |
| Cursor Cloud Agents API v1 | `cursor.com/docs/cloud-agent/api/endpoints` redirects to `docs.grok.com/build/...`. v0 is described as legacy. | `POST /v1/agents` with `repos[0].startingRef`, `workOnCurrentBranch: true` (pushes straight to the starting ref) and `autoCreatePR`. Follow-up with `POST /v1/agents/{id}/runs`, which returns `409 agent_busy` while a run is active (`delivery: "steer"` adds to a running one). Cancel with `.../runs/{runId}/cancel` ("terminal"). Needs `BKIT_CURSOR_API_KEY` and the `api.cursor.com` egress owner. | Cursor plan terms. |
| `cursor-agent cloud send` (installed CLI) | The binary is a symlink to `~/.grok/bin/agent-host`, version `grok 2.0.25`. | It "Runs inside a git repository whose branch is on the remote. Local changes are pushed on a temporary cursor/cloud-agent-* branch". `--session` transfers an agent-host session, and without it the CLI starts a fresh agent. It has no follow-up to an existing cloud agent. | — |
| GitHub REST `pulls?head=` | Stable REST. | `head` must be `owner:branch`. A bare branch name is ignored: a test on this repo returned all 2 open PRs for a branch that does not exist, and 0 with the `cbartens:` prefix. | — |
| GitHub REST `repos/{o}/{r}` `security_and_analysis` | Stable REST. | Readable with admin rights. Without them the field is missing, which falls to Q-B. | — |
| GitHub skip instructions | Documented. | "Skip instructions only apply to the `push` and `pull_request` events", and the commit message in the push is read, so D19 and D-AS1 hold. | — |

## Integration Risk

**Systems touched:**

- Engine verbs: `worktrees setup` / `remove`, the #936 resolver in `status route`, `steps finish`, the Decision Pause and build close, `decisions answers`, the new `ci wip-push`, the new `branches follow`, `workflows handover --fence`, and preflight advisories.
- `.husky/pre-push` and the copy-and-own `.bkit/templates/.husky/pre-push`.
- The shared `bkit:start` / `bkit:end` block of `.agents/rules.md`. This needs a shared-wording sync, which re-renders every prompt that carries the rule.
- `bkit-build.md` and `bkit-manage.md`.
- `.bkit/core/.bkit/workflows.md`, `cloud.md`, `providers.md` and `docs/security.md`.
- Outside bkit: the GitHub branch namespace, the tracker, the host cloud services, and consumer repos through the shipped rules and the hook template.

**Blast radius:**

- **Local runs.** Each new path is gated on a non-`LOCAL` runtime plus an open binding (route, D2/D3), or on a bound `feat/*` shape (`wip-push`), and `wip-push` falls back to the full gate when unsure. A bug in `wip-push` that returns 0 by mistake drops the full gate for every push of a bound branch, including the manager's local pushes. It needs its own fail-closed tests for each refusal reason.
- **The fence.** Once fenced, a cloud session that resumes and fetches turns its landing into `pr` and can open a PR and start CI (CRITICAL). That breaks success criteria 2 and 5 and leaves two writers.
- **Diff base.** Every engine reader that measures the feature's own change set (`featureBase` in `tests.ts`, `challenge.ts`, `review.ts`, `branches.ts`, `context.ts`) widens to all unpushed local `dev` landings when it runs in a cloud clone (CRITICAL). Reviewers, the affected-tests selection and the changed-files gates then cover other builds' code.
- **`active` marker readers.** Besides those the design lists, `isManagedRun` gates the managed Failure Path hand-off in `bkit workflows fail` (`workflows.ts:792`). In the cloud it reads false, so a failing cloud build fails outright instead of handing off to the manager (OPTIONAL).
- **Consumer repos.** A consumer's own copy of `.husky/pre-push` never changes on upgrade. With an older copy, every cloud work-in-progress push runs the consumer's full gate inside the cloud command limit (OPTIONAL).
- **Landing queue.** Every cloud landing takes this machine's `tests` lock, as the design's risks section says. Throughput scales with local test slots at landing, not with cloud slots.

**Monorepo fit:** bkit is one package with no workspace orchestrator (`docs/technology.md` § Not used). A consumer monorepo is reached only through its `package.json` gate scripts, so the design stays stack-agnostic.

## PoC Approach

Use a throwaway issue in a scratch GitHub repo that has bkit installed and the Claude GitHub App on it.

1. Keep local `dev` two commits ahead of `origin/dev`. Cut `feat/{FID}` from it, append a hand-written `manage-bound` row, commit with ` bkit [skip ci]` and push.
2. From `.worktrees/{FID}`, run `claude --cloud` with a tiny brief: append a row, commit, push, write a decision file, push, end the turn.
3. Record:
   - what the start prints (session id?)
   - whether the session cloned from GitHub or got an upload
   - whether `.husky/pre-push` ran, and how long it took
   - `featureBase` in the clone
   - that no Actions run started.
4. From this machine, fetch, fast-forward the tracking worktree, commit an answer, push, and send `claude -p "continue" --cloud <id> --output-format json`. Confirm the session sees the answer.
5. Push a fence commit from here. Confirm the session's next plain push is refused, and see what a session does after it fetches the fence.
6. Repeat the start and follow-up with Cursor API v1 (`POST /v1/agents` with `workOnCurrentBranch: true`, then `POST /v1/agents/{id}/runs`).

Nothing is built for this, and every step uses existing commands or hand-written rows.

## Unknowns & Blockers

- **Claude session start (run code):** whether `claude --cloud "<task>"` runs without a terminal and prints a session id that a program can read. The docs document JSON output only for the follow-up form (design § Risks already lists this).
- **Clone source (run code):** whether a start from the linked worktree `.worktrees/{FID}` clones `feat/{FID}` from GitHub or uploads a bundle. The docs say a repository without the Claude GitHub App is uploaded, and that linked worktrees with some layouts are refused.
- **Cloud clone refs (run code):** whether the clone has `refs/heads/dev` and where it points. This confirms how far `featureBase` widens and whether pointing local `dev` at `baseSha` fixes it.
- **Hook and gate time in the cloud (run code):** whether `.husky/` is installed there (through `pnpm install` running `prepare`), and how long the pre-gate checks plus `bkit:gate:min` take compared with the 10-minute command limit.
- **Cursor on an existing branch (run code):** whether `POST /v1/agents` with `startingRef=feat/{FID}` and `workOnCurrentBranch: true` pushes plain commits to that branch with bkit's hooks running, and how `POST /v1/agents/{id}/runs` behaves while a run is active (`409 agent_busy`).
- **Resume after reclaim (run code):** whether a woken, reclaimed Claude session re-clones at the branch tip, and how long that takes (design § Risks).
- **Old session after the fence (run code):** what a session that fetches the fence row does under the current resolver. This confirms the CRITICAL fence finding.
- **Blockers:** #924 / #936 / #937 / #938, #1073 and #1300 must land first. The report file the design writes (`inbox.jsonl`) has no owner yet.

## Verdict Reasoning

`CONCERNS`. The design can be built with the approved stack. Every piece extends an existing engine verb, hook or workflow, it adds no dependency, and the host facts it leans on are confirmed in the official docs and the installed Claude CLI. No `FAIL` condition holds, but `CRITICAL` has four addressable caveats:

1. The report file `follow` writes has no owner.
2. #1300 is an unlisted blocker.
3. A cloud build's own change set widens to every unpushed landing on local `dev`.
4. A fenced cloud session that fetches the fence falls back to opening a PR.

Each needs a design edit, not a new approach. Decision order step 1 (correctness) raised items 3 and 4, and step 3 (the repo answers it) raised items 1 and 2. The Claude start, the clone source, the cloud refs and the fence behaviour can be settled only by running code, so `Spike` is `true`.

## CRITICAL

- **The run's `inbox.jsonl` does not exist, and #1073 does not create it.** `bkit branches follow` writes "one `inbox.jsonl` line per new transition" in "the shape #1073 defines". But no code writes or reads that file, #1073's plan never mentions it, and #1073 adds no CLI ("No new CLI: #1352 assesses one separately"), so `bkit manage say/hear/watch` from `260-worker-line-file-is-the-report` are not coming. Fix: have `follow` print each transition (`fid`, `kind`, `step`, `head`, `rowAt`) on stdout for the manager's background watcher. It can derive them from the rows between the tracking checkout's old and new head, which needs no state file and survives a restart. Alternatively, own the report file's format and its manager-side reader in this design, and drop "#1073 defines it" and the contract test against #1073.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:77`, `:88`, `:182-190`, `:386`
  **Confidence:** proven
  **Evidence:** Outside `docs/plans/`, `rg -l 'inbox\.jsonl'` hits only `docs/decisions.jsonl` and `docs/deferrals.jsonl`. `docs/plans/202612/1073-prepare-install-across-plan.md` has 0 `inbox` matches, on `dev` and on `feat/1073-prepare-install-across`. `.bkit/core/engine/commands/` has no `manage` verb. Workers report through `SendMessage` (`.claude/commands/manage.md:81`). The `1073-bkit-manage-non-step-workflow-on-existing-commands` rationale says "No new CLI".

- **#1300 is a missing blocker: `--by=manager` and the FID-bound reader are not on `dev`.** F4 step 5 says `bkit decisions apply --by=manager` "works unchanged", and D2 extends `bkit decisions answers`' bound-run check. Neither exists: `apply` accepts only `headless | owner | rerun`, and the reader that matches an `active` marker line to the FID is #1300's open build. Fix: add #1300 to § Risks & Open Questions **Blockers** and to the Baseline paragraph. Mark the reuse rows "Run binding" and "Record an answer" as depending on #1300.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:72`, `:78`, `:88`, `:229`, `:368`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:1308` (`help: "headless | owner | rerun; ..."`). `docs/plans/202612/1300-manager-s-answer-plan.md:23-24` adds both. #1300 is open. `git merge-base --is-ancestor feat/1300-manager-s-answer dev` returns no.

- **In the cloud clone, a cloud build's own change set includes every unpushed landing on local `dev`.** `feat/{FID}` is cut from local `dev` while `dev` is ahead of `origin/dev` (Q4). The cloud clone has no local `dev` at that cut point, so `featureBase` returns the `origin/dev` meeting point. The build's reviewers (`challenge.ts`, `review.ts`), its context brief (`context.ts`), its affected-tests and changed-files selection (`tests.ts`) and `branches.ts` then all measure earlier builds' landed code as this build's diff. That costs time and tokens, and it can raise fix tasks in code this build does not own. Fix: give `manage-bound.baseSha` a reader. When the branch route adopts the clone, point `refs/heads/dev` at `baseSha`, or have `featureBase` prefer an open binding's `baseSha`. Then state the base rule in F3.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:174`, `:216`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/feature-base.ts:15-27`: with no meeting point on `refs/heads/dev`, or the same one, the base is `merge-base HEAD origin/dev`. Callers: `rg -l 'featureBase|defaultRange'` lists `tests.ts`, `challenge.ts`, `review.ts`, `branches.ts` and `context.ts`. The docs say "The cloud VM clones your current directory's GitHub remote at your current branch" (https://code.claude.com/docs/en/claude-code-on-the-web). In the design, nothing reads `baseSha` (`:174`).

- **The fence does not stop a cloud session that fetches it, and that session then lands through a PR.** D13 and success criterion 5 rely on the old session's next plain push being refused. Three things in the design combine: F4 step 8 fast-forwards onto `origin/feat/{FID}` on resume, `manage-handover` closes the binding (`:131`), and D3 turns `local` into `pr` for a cloud run with no binding (`:129`). So a session woken later by a queued nudge (D5), or a replacement started after the fence, takes the fence, resolves `pr`, and pushes on top of it. It can then open a PR and start CI while a local worker owns the build. Fix: make a `manage-handover` row a terminal stop on a non-`LOCAL` runtime, checked by the resolver and before every branch-route push and resume fast-forward, with its own exit code instead of the `pr` fallback. Add an edge case and a contract test.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:129`, `:131`, `:232`, `:288`
  **Confidence:** likely
  **Evidence:** Design D3 (`:278`), D5 (`:280`) and D13 (`:288`). `.bkit/core/workflows/bkit-build.md:50` ("Steps 1-2 run again on every resume"). `.bkit/core/engine/commands/workflow/status.ts:540-549` (a non-`LOCAL` `false` resolves `true`). The docs say `-p` with a session id "queues a message into that existing session" (https://code.claude.com/docs/en/claude-code-on-the-web).

## OPTIONAL

- **The Cursor row names a CLI that cannot wake an existing cloud agent.** The installed `cursor-agent` is a symlink to `~/.grok/bin/agent-host`. Its `cloud send` starts a fresh agent or transfers a local session, and it "pushed on a temporary cursor/cloud-agent-* branch" when local changes exist. Start and wake the Cursor worker through Cloud Agents API v1 only: `POST /v1/agents` with `repos[0].startingRef`, `workOnCurrentBranch: true` and `autoCreatePR: false`, then `POST /v1/agents/{id}/runs` for the wake, with `delivery: "steer"` or a retry on `409 agent_busy`, and `.../runs/{runId}/cancel` for the stop. Route the calls through the `api.cursor.com` egress owner. Also correct "checked against the installed CLIs" for this row.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:143`
  **Confidence:** proven
  **Evidence:** `cursor-agent cloud send --help` and `ls -la ~/.local/bin/cursor-agent` (2026-12-26). The API page reached from https://cursor.com/docs/cloud-agent/api/endpoints (redirected to `docs.grok.com/build/agents-window/cloud-agent/api/endpoints`). `docs/capabilities.md:82`.

- **`bkit ci wip-push` must query REST with `head={owner}:{branch}`.** GitHub ignores a bare branch name in `pulls?head=` and returns every open PR. With a bare name, `wip-push` reads "open PR exists" in any repo with an open PR and falls back to the full gate. That is safe, but it removes Q3's lighter gate. State the exact query in F7 or the component row.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:132`, `:152`
  **Confidence:** proven
  **Evidence:** On this repo, `gh api 'repos/cbartens/bkit/pulls?head=no-such-branch-xyz&state=open'` returned 2 (all open PRs), and the same query with `head=cbartens:no-such-branch-xyz` returned 0.

- **A consumer's older copy of `.husky/pre-push` keeps the full gate on every cloud push.** The template is copy-and-own, so `bkit upgrade` never updates a consumer's copy. In such a repo a cloud close push can exceed the command limit and turn every cloud build into a takeover without anyone noticing. Add a run-start advisory, with the fix inline, for a pre-push hook that lacks the `bkit ci wip-push` line, following #924's stale-copy advisories.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:198-205`
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/templates.md` scope ("`bkit install` / `bkit upgrade` never write the templates themselves"). `docs/plans/202611/924-every-workflow-land-design.md:107` (stale-copy `PreflightFinding`s). The docs say Claude waits "2 minutes for a foreground command by default and can ask for up to 10 minutes" (https://code.claude.com/docs/en/cloud-environments).

- **The list of `active` marker readers misses the managed Failure Path hand-off.** `bkit workflows fail` hands a managed run back to the manager (exit 8 / 17) only when `isManagedRun` sees an `active` marker. A cloud clone has no marker, so a failing cloud build fails outright instead of escalating. Add `isManagedRun` (`lib.ts:1225`, called at `workflows.ts:792`) to the known readers, and decide whether a branch binding counts there.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:378`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/workflows.ts:789-797`. `.bkit/core/engine/commands/lib.ts:1224-1249`.

- **Nudges to cloud workers are not counted by the engine's unstick counter.** `Unsticks per issue` is counted from `directed-fix` rows with `by: manager` (`managerUnstickEpisodes`), but a host wake message writes no row. Say where cloud nudges are counted. Goal **Engine over agents** points to a row that `follow` or the fence can read.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:238`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/ledgers/status.ts:663-677`.

- **`follow` cannot read a threshold from prose in the manager prompt.** Until #1355 lands, pass the stall threshold to `follow` as a flag whose value the manager takes from its prompt, and state its default.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:190`, `:387`
  **Confidence:** likely
  **Evidence:** `.claude/commands/manage.md:94` (the "10 quiet minutes" rule is prose).

- **Make sure the cloud session clones from GitHub and never uploads a bundle.** Without the Claude GitHub App on the repo, `claude --cloud` uploads "your repository history across all branches, plus uncommitted changes to tracked files". Add the clone source to the Claude start probe and to the F1 host check.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:142`
  **Confidence:** possible
  **Evidence:** https://code.claude.com/docs/en/claude-code-on-the-web, section "Send local repositories without GitHub".

- **The 10-minute command limit can be raised.** Name `BASH_MAX_TIMEOUT_MS` / `BASH_DEFAULT_TIMEOUT_MS` on the Claude environment in `cloud.md` as the fix for a consumer whose `bkit:gate:min` is slow, so the "Command time limits" risk has a remedy.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:151`, `:376`
  **Confidence:** proven
  **Evidence:** https://code.claude.com/docs/en/cloud-environments ("To raise the command timeouts for an environment's sessions, add `BASH_DEFAULT_TIMEOUT_MS` and `BASH_MAX_TIMEOUT_MS`").

## OUT OF SCOPE

- **`bkit:slop:delta` always measures from the merge-base with `origin/dev`.** This affects local builds cut from a local `dev` with unpushed commits too, not just cloud builds, so it belongs to the #924 local-start-base work rather than this design.
  **Location:** `.bkit/core/engine/commands/ci/ci.ts:105`
  **Confidence:** likely
  **Evidence:** `ci.ts:75` (`BASE_CANDIDATES = ["origin/dev", "origin/main"]`) and `ci.ts:105`.

- **Cursor's docs now redirect to `docs.grok.com/build`, and the installed `cursor-agent` is Grok's agent host.** bkit's Cursor host docs and links (`.bkit/core/.bkit/cloud.md`, `.bkit/core/.bkit/providers.md`) may need a separate sweep.
  **Confidence:** proven
  **Evidence:** a 308 redirect from https://cursor.com/docs/cloud-agent/api/endpoints. `~/.local/bin/cursor-agent -> ~/.grok/bin/agent-host`.
