# CLI

<!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->

> [!CAUTION]
> **Purpose:** Every `bkit` command — the ones people run (`bkit install`, `bkit check`) and the `bkit <noun> <verb>` commands workflow steps run — with the contract they share. Flags, output keys and exit codes per verb: `bkit help`, `bkit <noun> --help`, `bkit <noun> <verb> --help`.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - Ships to consumers: describe the current setup only. NEVER an internal identifier (tracker issue number, ledger key, review-finding id) and NEVER project history — decisions belong in `docs/decisions.jsonl`, incidents in `docs/knowledge.jsonl`.
> - Everything between `<!-- cli:start -->` and `<!-- cli:end -->` is generated from the command specs (`.bkit/core/engine/cli.ts` `CLASSIC_VERB_HELP`, `.bkit/core/engine/commands/registry.ts`) by `pnpm cli:sync`; edit the specs, never the region.
> - A verb's `Use` is `by hand` only when running it outside a workflow run writes no run state, lock, commit, push or tracker post the next run reads.

## Contract

Mechanical step work runs as `bkit <noun> <verb> --flag=value` (also `--flag value`); `bkit help` lists the nouns, `bkit <noun> --help` / `bkit <noun> <verb> --help` list verbs, flags, output keys, exit codes. Source `.bkit/core/engine/commands/{workflow,ci,setup}/`, listed in `commands/registry.ts`; conventions enforced by `.bkit/core/engine/commands/conventions.test.ts`.

<!-- prettier-ignore -->
| Contract | Rule |
| --- | --- |
| stdout | one output object as text: `key: value` lines, nested keys indented two spaces under their parent, a list of flat rows as a markdown table; a string that would read as another type (`"null"`, `"5"`) is quoted. `--json` prints the same object as one JSON line for scripts. Keys camelCase, matching `status.jsonl` (`parentSha`, `group`). A verb's `textOmit` keys (the written ledger `row`, a `clamp` record) appear under `--json` only. |
| stderr | Human log lines, tagged `[bkit-<noun>]`. |
| Flags | kebab-case; same name for the same thing everywhere: `--workflow --step --fid --month --group --attempt --verdict --artifact` (repeatable). |
| Exit `0` / `1` / `2` | ok / the answer is no (gate failed, max attempts) / usage error or missing dependency. A held workflow lock is exit 8 of `locks acquire` / `workflows start`; a held tests lock or a load wait that ran out is the exit 81 wait. |
| Exit `3`-`79` | Command-specific; listed in that verb's `--help`. |
| Exit `80` / `81` / `82` | Do it via MCP (`runtimeGithubCli=false`) / hand the wait back to the agent turn loop / needs a human. |
| Month | `YYYYMM` in UTC. |
| `status.jsonl` | design / plan / build / debug: `.worktrees/{FID}/` copy when present, else the copy in a worktree the host made (the session's linked worktree holding the run), else main checkout. ship: current worktree top (`{WORKTREE_PATH}`). |

**Invocation:** Step 1's first block runs `repo info` through the lookup expression

```bash
"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
```

and holds its `bkit` key as `{BKIT}` (plus `repoRoot` as `{REPO_ROOT}`, `outboxRoot` as `{OUTBOX_ROOT}`, `bkitAdvisory` as `{BKIT_ADVISORY}`); every later block runs `"{BKIT}" <noun> <verb> …`, the orchestrator substituting the path. It is the main checkout's binary, so it works before and without a worktree `node_modules` (adopt mode never installs). The bkit repo links itself as a dev dependency so the same path exists there. A value a later step needs is held from the command's JSON by key (`hold worktreePath as {WORKTREE_PATH}`) — never re-derived by hand; model-held values reach a command as flag values (`--fid={FID}`), never through shell variables. Every command refuses (exit 2) a flag value still carrying a literal `{UPPER}` placeholder — the orchestrator passed it through unsubstituted.

**Outdated bkit:** `repo info` also reports `bkitVersion` (`.bkit/version` `pinnedVersion`), `bkitLatest` (newest published `@cbartens/bkit`), `bkitOutdated` (numeric compare; a prerelease is older than its release) and `bkitAdvisory` (one line naming the upgrade command; null unless outdated). Step 1 of every phase workflow emits a non-null `{BKIT_ADVISORY}` as `[bkit-{workflow}] …` and continues — never a stop, never a gate item. Lookup: `pnpm view`, at most once a day; answer cached in `<git common dir>/bkit-latest-version.json` (shared by worktrees, never committed); a failed lookup cached 1 hour. No answer, no pin, or `BKIT_NO_UPDATE_CHECK` set (not `0`) → `bkitLatest` / `bkitOutdated` / `bkitAdvisory` null. Same check stamps every anchored doc (`.bkit/workflows.md` § Anchor Block).

**Step endings:** a step that writes a `step-done` row ends in one `bkit steps finish` call: it reads each `--agent`'s verdict header from the `--artifact` in the same position (worst verdict wins, `Failures` summed, the prompt's declared header fields required), derives the attempt (`--attempt=next`, `--attempt-of=<step>:<next|current|count>`; `<attempt>` in a path or message becomes it), runs the gate's mechanical checks before writing, writes the row, commits (`--message`, `<done>` = the log's first `DONE` line), and prints the step's tracker `comment` (`--number` / `--title`); `--post` posts it first and prints `tracker`. Exit 5 / 6 print `reask` = `{agent, artifact}` to repair the refused report. For design reviewers, plan reviewers, the plan scope checker and build challengers, safe missing or empty reports, remaining placeholders and absent or empty output-template sections also return exit 6 before any completion write. Unsafe paths and unrelated artifact errors retain exit 7. A gate whose step ends in `steps finish` relies on that call's checks; a gate with no finish (Step 1, closes, Step 3 / 9 of ship) runs `bkit steps gate`.

**Progress output:** Successful numbered completions expose `progressLine` in the ordinary text object and `--json` object. The string is derived from the selected run, current plan groups and saved retry allowance; it adds no status fields. Completion writers expose it only after their write and commit succeed. `steps gate --progress-number=N` renders an explicitly numbered gate completion after its existing validation, using a status file or the held Step 1 feature/month lock context. A gate without that flag emits no line. `status progress --file={STATUS}` prints the line of the newest finished step in a run log and writes nothing, so a manager can read a worker's run. The workflow narration, formulas and duplicate handling live in `.bkit/workflows.md` § Progress Lines.

**`{OUTBOX}`** = `{OUTBOX_ROOT}/{FID}` = `<main checkout>/.git/bkit-outbox/{FID}/` (git common dir): temporary command inputs and outputs — re-read issue files from `bkit issues fetch --outbox`, related-issue hits, close artifact and telemetry lines, ship's pre-merge snapshot and close worktree, the `.worktree-owned` marker. The Failure Path's error text is `{LOG_DIR}/{workflow}-error.md`, written with the file tool and passed to `bkit workflows fail --error-file`; it sits in the run's log folder and the abort commit carries it.

CI check names come from `package.json` `bkit.testing.ciCapstone` (default `bkit-tests-check`) and `bkit.testing.ciWorkflow` (default `bkit-ci.yml`) — no command hard-codes a check, workflow file, or app folder.

No workflow file calls a script outside a `bkit` command; the slop plugin `bkit-slop-type-suppression.mjs` is a copy-and-own template (`scripts/slop/`). `bkit-cloud.yml` reads the debug limits from `package.json` with `jq` because its guards run before bkit is installed.

**Bounded correction:** `bkit ledgers append --operation=<id>` is replay-safe. A guaranteed no-write rejection prints an `error` object in ordinary text and JSON output with effects = none, correctable = true and a `scope`. The corrected candidate is `bkit ledgers append --correction-of=<rejected operation> --operation=<fresh id>`. `bkit counters correction` spends from the same two-retry budget per scope. A counted operation's replay spends nothing only for the same request. `--request-hash` carries the candidate's canonical hash (`ledgers append --correction-of` passes it itself), and the same id with other rows is refused. `bkit ledgers query` reads a ledger's canonical winners without writing, so an agent checks state instead of guessing it. `bkit runs handoff` records CI poll observations so a re-entered `bkit runs dispatch --invocation=<id>` resumes from persisted rows, with no counter supplied. `bkit counters correction` works inside a workflow run only.

First install, upgrade and uninstall: `.bkit/install.md`. Upgrade prompt to paste into your AI: `.bkit/install.md` § Upgrade — already installed.

<!-- cli:start -->

## Commands you run

<!-- prettier-ignore -->
| Command | Flags | What it does |
| --- | --- | --- |
| `bkit install` | `--claude` `--codex` `--antigravity` `--cursor` `--opencode=<provider>` `--auto=<claude\|cursor\|opencode\|codex>` `--tracker=<name>` `--auto-revert` | Install or re-sync the named modules plus the core files. |
| `bkit check` | — | Drift gate: exit 1 when a managed file needs re-rendering. The CI gate. |
| `bkit upgrade` | `--to=<version>` `--latest` `--auto-apply` `--dry-run` | Re-render everything installed; --to / --latest bump @cbartens/bkit first. |
| `bkit uninstall` | `--claude` `--codex` `--antigravity` `--cursor` `--opencode=<provider>` `--auto=<claude\|cursor\|opencode\|codex>` `--dry-run` `--force` `--nuke` `--yes` | Remove bkit-managed files and strip managed blocks; no flags = everything. |
| `bkit doctor` | — | Preflight and advisory replay; rewrites .bkit/advisories.md only. Exits 0. |
| `bkit tips` | `--workflow=<name>` `--all` | What this repo has not set up yet, most useful first. Exits 0. |
| `bkit status` | — | Current host and provider. Writes nothing. Exits 0. |
| `bkit cursor` | — | Launch Cursor with .bkit/.env loaded into its environment. |
| `bkit opencode` | — | Launch the OpenCode desktop app with .bkit/.env loaded. |
| `bkit antigravity` | — | Launch Google Antigravity with .bkit/.env loaded. |
| `bkit comply` | `--phase=<phase>` | Compliance grader for one workflow phase; appends stats rows. Exits 0. |
| `bkit telemetry summary` | `--phase=<workflow>` | One workflow run's metrics against the median of the previous five. Exits 0. |
| `bkit stats` | — | This repo's stats report, written to .bkit/stats.md. Exits 0. |
| `bkit help` | — | Print the usage text. |

## Workflow commands

Use: `by hand` = safe and useful outside a workflow run; `workflow` = a workflow step only (writes run state, takes locks, commits, pushes or posts). **Bold** flag = required.

### `branches`

Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `parse` | workflow | **`--prompt-file`** `--workflow` | Read an explicitly named or existing branch from the session prompt. |
| `sync` | workflow | `--feature-state` `--month` `--reconcile-feature` `--head` `--merge` `--target` `--merge-docs` `--fid` `--file` `--sentinel` | Fetch origin/dev; report whether it is an ancestor of HEAD (Path A/B) and how far docs/ and the ledgers are behind; optionally merge it in. |
| `regenerate` | workflow | `--fid` `--attempt` `--file` | Run a declared bkit:generate on the feature branch and commit only the paths it changed (ship Step 10's fix round). |
| `push` | workflow | **`--mode`** `--set-upstream` `--ahead-of` `--commit` `--label` `--file` `--workflow` `--require-ci` `--open-pr` `--fid` | Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held or push gate gave up on load, 4 tests lock refused the run or stopped it at the hold limit. |
| `fast-forward` | workflow | **`--onto`** | Fetch a remote branch and fast-forward the checkout onto it; refuse when diverged. |
| `scan-diff` | by hand | `--base` `--since-step` `--file` `--paths` `--marker` `--code` `--disabled-tests` `--expect-none` | Exit 0 when the branch's diff from --base matches (paths, an added marker line, a source change, or a disabled test); 1 when not — --disabled-tests turns that round: 1 when a test was disabled or lost an assertion, 0 when none was. |
| `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
| `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
| `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev and whose branch is gone pushes nothing: it audits and reports that landing. |
| `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
| `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |

### `challenge`

Size the build challenge (gate) and fold its reports into the plan (merge): in-goal findings become plan tasks, LOW and out-of-goal findings become deferrals.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `gate` | workflow | **`--file`** `--base` | Size the run's diff ({base}...HEAD, docs/plans/** excluded) and name the reviewers: small runs challenge-2 alone, large runs both. Writes a challenge-gate status row. |
| `merge` | workflow | **`--report`** **`--plan`** **`--log`** **`--round`** | Merge the challenge reports' findings into the plan as tasks (LOW and out-of-goal findings → deferral rows); prints the route: validate \| fix \| pause \| none. |

### `ci`

Gates CI and the git hooks run.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `slop` | by hand | `--base` | Fail when the working tree adds or worsens slop on net against a base ref. |
| `prose` | by hand | `--glob` | Run Vale over tracked and unignored Markdown, or explicit globs; fail when sources, Vale or required styles are unavailable. |
| `skip-token` | by hand | `--ref` | Whether a commit message carries a GitHub skip-CI token ([skip ci] and kin). |
| `min-push` | by hand | `--ref` `--base` `--target` `--update` | Exit 0 when every file a push changes is one bkit writes or bkit.testing.minPushPaths / ciSkipPaths adds (the pre-push light gate). |
| `push-gate` | by hand | **`--gate`** | Run a consumer push gate and record successful full-gate proof for the exact clean commit; exits with the gate script's own code, where 75, 73 and 124 can also mean the tests-lock wrapper gave up waiting, refused the run or hit its hold limit. |
| `bookkeeping-push` | by hand | **`--from`** `--to` `--branch` | Exit 0 when a feature-branch push adds bookkeeping only on top of the remote head (ship's --scope=pr allow-list). |
| `pins` | by hand | `--file` | Download each *_VERSION + *_SHA256 pinned tool in the files and fail when a hash differs. |

### `completeness`

Check a run for missing steps and missing bkit commands.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `check` | by hand | **`--file`** `--workflow` | Report the steps and bkit commands a run is missing, from its status.jsonl and the workflow markdown; advisory, always exits 0. |

### `context`

Clamp context artifacts; scan ledgers; write the run's diff and a build group's brief; list, run and record consumer context-fetch blocks.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `clamp` | workflow | **`--artifact`** **`--profile`** `--source` `--log` `--fid` `--step` `--attempt` | Clamp an artifact to a size profile in place (a backstop, not a routine cap). |
| `clamp-log` | workflow | `--log` `--fid` `--step` `--attempt` `--reset` | Read a step's clamp records (the status row's clamped array), or reset the log. |
| `ledger-scan` | workflow | **`--terms`** **`--source`** **`--artifact`** `--status` `--plan` `--log` `--fid` `--step` `--attempt` `--reset-log` | Write the whole current rows matching query terms (not --brief, so downstream readers inspect full fields), strongest first, then clamp (ledger profile). |
| `diff` | workflow | **`--artifact`** `--base` `--log` `--fid` `--step` `--attempt` `--reset-log` | Write the run's diff ({base}...HEAD, docs/plans/** excluded) as one artifact — whole, or a per-file budget past the guard — and print its numbers. |
| `brief` | workflow | **`--plan`** `--group` `--next` **`--dir`** `--tests-only` `--file` `--note-file` | Write one group's brief (why and what, where it fits, its open task blocks, the earlier tasks they depend on, the Reuse Inventory rows and Architecture entries for their files, deviations) as build-brief-{group}-{n}.md, and print only its path and sizes; --tests-only writes the tests step's brief as build-brief-tests-{group}-{n}.md, with the Derived Test Matrix rows for the group's tests in place of the inventory and architecture entries, and the tests the group takes over from earlier tasks under their own section. |
| `list-blocks` | by hand | — | Enumerate the consumer's context-fetch blocks and narrate coverage per context. |
| `provision` | by hand | — | Run each context-fetch:provision recipe below bkit:end on its own and list the failed ones in .bkit/.unavailable. |
| `run-block` | workflow | **`--idx`** **`--script`** **`--fid`** **`--month`** `--attempt` `--file` `--ci-selection-file` | Run one customised block; write its output fenced (clamped first), its skip line, or nothing. |
| `fetch` | workflow | **`--idx`** **`--script`** **`--fid`** **`--month`** `--attempt` `--file` `--ci-selection-file` `--render` | run-block, with a JSON array of flat objects written as a markdown table; the raw output stays in the outbox. |
| `finalise` | workflow | **`--fid`** **`--month`** `--attempt` `--file` `--record` `--message` `--number` `--title` `--link-ref` `--owner-repo` | The context-fetch status row's fields: verdict, artifacts, contexts configured, clamped; --record writes and commits the row and prints the step comment. |

### `counters`

Attempt counters derived from status.jsonl, and the ask points' limits.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `derive` | workflow | **`--file`** **`--workflow`** **`--step`** `--group` **`--position`** `--all-runs` | Count a step's DONE rows in the active run, at one of three positions. |
| `run` | workflow | **`--file`** **`--workflow`** | Which run of the workflow this invocation is (1-based; a resume keeps its number). |
| `route` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` `--max` `--point` `--continue` `--exceeded` | Compare a counter to its max: exit 0 continue, exit 1 exceeded; with --point, also whether to ask. |
| `grant` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` **`--point`** | Give one loop or manager unstick cap one more allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, ask off or headless with no owner answer, or missing owner answer for escalate). |
| `escalate` | workflow | **`--file`** **`--workflow`** | Check distinct manager unstick episodes against bkit.workflows.<workflow>.escalate: exit 0 allowed, exit 1 cap reached (with owner question when ask is true), exit 3 bad status, exit 5 missing setting. |
| `correction` | workflow | **`--file`** **`--workflow`** **`--scope`** **`--operation`** `--request-hash` `--limit` | Spend one corrected retry of a rejected sub-step: exit 0 allowed (or a replay of a counted operation), exit 1 the scope's budget is used up. The budget is two per scope in the active run unless a stricter --limit names one. |
| `max` | workflow | `--point` `--file` `--workflow` `--group` | The ask points' limits and ask settings: one by --point, or all. |
| `progress` | workflow | **`--file`** **`--workflow`** `--loop` `--check` `--fix` `--gate` `--group` `--since-clean` | Progress report for a fix loop in the active run: counts per round, code change, trend, and tier. |
| `rows` | workflow | **`--file`** **`--workflow`** **`--type`** **`--position`** | Count rows of one audit type in the active run (since its workflow-started row). |

### `decisions`

Build decision files: check the orchestrator's questions, write the engine's counts, apply recommendations, list assumed items.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, a Verify attempt or Holistic attempt line in a verify or holistic pause, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines. |
| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule. |
| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--by` `--words` `--runner-up` `--ruled-out` `--overturns` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--words` `--runner-up` `--ruled-out` `--overturns` `--evidence` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
| `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
| `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
| `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |

### `disk`

Free disk with your own cleanup steps; bkit itself deletes nothing.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `prune` | by hand | **`--mode`** `--dry-run` `--scope` `--wait` `--auto` | Run the min or max steps from scripts/cleanup/bkit-disk-prune.mjs and ~/.config/bkit/disk-prune.mjs. |

### `fids`

Feature-id format per tracker; the issue, FID, plan files and plan inputs Step 1 resolves; FID recovery from a branch or PR-body marker.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `check` | by hand | **`--fid`** `--tracker` `--issue` | Validate a FID for the tracker: exit 0 valid, exit 1 not. |
| `parse` | by hand | `--prompt-file` `--marker` `--branch` `--tracker` | --prompt-file: the issue and the FID a session prompt names. --marker / --branch: recover FID and issue id, the PR-body marker first, then a feat/{FID} branch (any slug; its issue id counts only when .bkit/issues.jsonl has a feature row for it, else the run is issue-less). |
| `resolve` | workflow | **`--prompt-file`** `--issue` `--title-file` **`--workflow`** `--tracker` | The run's FID, first hit wins: a FID the prompt names, the feat/{FID} branch, a FID logged for the issue on dev, a mint from the title (or prompt), a free -b, -c, ... suffix when a finished run used the mint; then the format check (exit 0 resolved, exit 1 fails the check). |
| `plans` | by hand | **`--fid`** **`--month`** | A feature's plan in a month bucket: docs/plans/{YYYYMM}/{FID}-plan.md, or none. |
| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name (exit 0 a parent, exit 1 none). |
| `find` | by hand | **`--issue`** | The feature already logged for an issue: exit 0 one, exit 1 none, exit 4 several. |

### `guard`

Roll the guard's refused-once retries up into friction rows.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `retries` | workflow | **`--since`** | List the guard retries since a time and count each new retry once into .bkit/friction.jsonl, one row per rule. |

### `issues`

Tracker payloads (issue text, label transitions, comments); --post / --write send them.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `text` | workflow | `--description-file` `--comments-file` | ISSUE_TEXT: description + human comments, after the bkit:ignore-earlier cut. |
| `fetch` | by hand | `--fid` `--issue` `--session-dir` `--outbox` | Read the run's issue into issue-description.md, issue-comments.json and issue-facts.json; prints the facts, never the body. |
| `related` | workflow | **`--hits-file`** **`--out`** `--top` `--fid` `--issue` | Fetch each hit of the orchestrator's related-issue search and write the related-issues file. |
| `blocked-by` | by hand | `--fid` `--issue` | The issues blocking the run's issue, with their states and the ones still open. |
| `labels` | workflow | `--label` `--phase` `--failed` `--question` `--next` `--board` `--issue` `--owner-repo` `--write` `--fid` | Phase or next-workflow label arithmetic, the tracker state, and the board payload. |
| `comment` | workflow | `--kind` `--purpose` `--audit-slug` `--report` `--step-number` `--step-title` `--workflow` `--workflow-heading` `--verdict` `--failures` `--scope` `--group` `--group-count` `--attempt` `--field` `--owner-repo` `--tree` `--pr-number` `--pr-url` `--run-id` `--artifact` `--ref` `--line` `--body-file` `--section` `--sub-step` `--error` `--error-file` `--stderr-file` `--post` `--session-dir` `--fid` `--issue` `--file` | The exact body of a ###### bkit:generated step, failure, handover, or audit comment; workflow steps only, never for ad-hoc comments. |

### `ledgers`

Stage and commit bookkeeping by allow-list; union ledgers; check a range is bookkeeping only; compact keyed ledgers.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `commit` | workflow | `--root` **`--month`** **`--fid`** `--scope` **`--mode`** `--stage-tracked-updates` `--path` `--squash-of` `--only-if-dirty-tracked` `--message` | Stage (and commit) the bookkeeping allow-list for one feature. |
| `union` | workflow | **`--src`** **`--dst`** | Append a worktree's new ledger rows into another checkout (never .bkit/issues.jsonl). |
| `only-bookkeeping` | by hand | `--root` **`--month`** **`--fid`** **`--from`** **`--to`** | Exit 0 when every path changed in from..to is on the --scope=pr allow-list. |
| `append` | by hand | `--root` **`--ledger`** **`--rows`** `--invocation` `--operation` `--issue-operation` `--step` `--goal` `--correction-of` | Append validated rows to one ledger, minting each row's ts at append time. |
| `query` | by hand | `--root` **`--ledger`** `--key` `--status` `--terms` `--brief` `--limit` `--cursor` | Read one ledger's canonical winners (filtered after the fold), paged, with line diagnostics and coverage. Writes nothing. |
| `triage` | workflow | `--root` **`--fid`** **`--plan`** | Bucket each deferral row the FID declared by the four Deferral Reason tests, and write the unjustified ones. |
| `check` | by hand | `--root` **`--plan`** | Check that every decision / deferral key on a plan's `**Ledger rows:**` line is on disk. |
| `findings` | workflow | **`--report`** `--slug` `--root` | Print an audit report's finding IDs, severity totals and `failure` ledger rows, read from its Findings table. |
| `compact` | by hand | `--root` `--ledger` `--dry-run` | Rewrite keyed ledgers to their fold winners, stamping each winner's firstTs + updates. |

### `locks`

Acquire and release the per-feature workflow lock.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `acquire` | workflow | **`--kind`** **`--workflow`** **`--fid`** `--month` | Take the workflow lock, reclaiming a dead holder's; a live holder exits 8 and prints heldBy. |
| `release` | workflow | **`--kind`** **`--workflow`** **`--fid`** `--month` `--token` | Remove a lock this caller owns (and the feature's shared-checkout record); another owner's lock is left in place. |

### `loops`

Route the next build fix-loop round.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `next` | workflow | **`--file`** `--workflow` **`--loop`** `--group` `--outbox` `--bkit` | Read persisted check and gate results and select the next action. |

### `plans`

Parse the organised design's suggested plans and workstreams and build the advisory comment.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `parse` | by hand | **`--artifact`** | List each P-{N} with its name, Covers and Requires; one plan per workstream when the design has no Suggested Plans. |
| `comment` | workflow | **`--artifact`** **`--fid`** **`--month`** **`--owner-repo`** | The Step 11 comment body for the feature's own issue (posted via MCP by the workflow). |
| `summary` | workflow | **`--plan`** **`--status`** `--decision-file` | Build a concise plan summary comment body (unstamped) highlighting up to two `[check this first]` points. |
| `unreviewed` | by hand | — | List built plans waiting for the owner's review across checkout and worktrees. |
| `prune` | by hand | `--all` `--fid` `--month` `--dry-run` | Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped. |

### `prs`

Open and probe pull requests, and audit the close transport.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `open` | workflow | **`--fid`** **`--title-file`** `--issue` `--base` `--head` `--plan` `--note` `--existing` `--file` `--workflow` | Open a PR whose body carries the bkit:issue / bkit:fid marker, titled with the one line its --title-file holds, so the title never passes through a shell command (exit 2: the file is missing, empty or more than one line; exit 80: use MCP). |
| `probe` | by hand | `--head` `--base` `--state` `--number` `--ship-entry` `--owner-repo` `--facts-file` | The open (or open-then-merged) PR for a branch, or one PR by number. |
| `merge` | workflow | `--ship-retry` `--facts-file` `--owner-repo` **`--number`** `--subject` `--match-head` `--delete-branch` `--label` `--expect-merged` `--file` | Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back; with --ship-retry --file it prints next, nextStep and limitNext. |
| `update-branch` | workflow | **`--number`** `--only-if-required` | Refresh a PR's head from its base server-side (exit 80: use update_pull_request_branch). |
| `checks` | by hand | **`--number`** | A PR's check rollup, classified: green when present and none failed, cancelled or pending (exit 80: use MCP). |
| `verbose-ci` | workflow | **`--number`** **`--state`** | Add ` bkit [verbose ci]` to a PR title, or strip it (with an optional `bkit ` prefix); a no-op when already so. |
| `scan-body` | by hand | **`--sha`** `--remote-ref` | Check a landed commit's body (not its subject) for a CI-suppressing token. |
| `cross-check` | workflow | **`--file`** **`--transport`** | An mcp close with gh recorded unavailable must have a transport-fallback row. |
| `transport-row` | workflow | **`--file`** **`--kind`** `--from` `--to` `--reason` `--asserted-by` `--shape` `--sha` `--scan-result` `--scan` `--remote-ref` `--cross-check` | Append a transport-fallback or close-transport audit row to status.jsonl. |

### `repo`

Repo facts for Step 1: owner/repo, current branch, and how far it trails dev.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `info` | by hand | `--fetch` `--allow-detached` | owner/repo (gh, else the origin remote), the current branch, and commits behind origin/dev. |
| `preflight` | by hand | `--owner-repo` | Advisory: whether gh can read the repo's Actions permissions (dispatch may 403 without them). |

### `review`

Inspect open review findings, build round-2 scope, and record engine-validated finding-check rows.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `open` | workflow | **`--step`** **`--file`** `--plan` `--artifact` `--round` `--workflow` `--log` `--fid` `--attempt` `--reset-log` | Print open, needs-validation, unsettled and rejected findings with derived status, and optionally write a review-open markdown artifact. |
| `check` | workflow | **`--file`** **`--step`** **`--round`** **`--attempt`** **`--id`** **`--key`** **`--result`** **`--basis`** **`--why`** `--run` `--evidence-file` `--workflow` | Validate and append an engine-owned finding-check row to status.jsonl, with secret scrubbing, replay, and check-budget enforcement. |

### `roadmap`

Re-render docs/roadmap.md's generated region from .bkit/issues.jsonl (fail-open).

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `fold` | by hand | `--root` | Rewrite the status tables; carry notes, analysis and the consumer's head through. |
| `feature` | workflow | `--root` `--workflow` `--fid` `--status` `--step` `--row` `--strict` | Append the feature's roadmap row to .bkit/issues.jsonl, then re-render the board (fail-open). |
| `mirror` | workflow | **`--workflow`** **`--fid`** | Build / debug close: append the feature row in the worktree, then land the same row on dev through a throwaway origin/dev checkout (fail-open). |

### `runs`

CI runs: wait for one, prove one was dispatched, re-validate and gate a merge on one; auto's start context.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `locate` | workflow | **`--prompt-file`** `--issue-text-file` **`--branch`** **`--repo`** `--file` **`--selection-out`** `--evidence-file` | Select and validate the red CI run for the adopted debug branch before local discovery: exit 0 selects red CI, 1 selects local discovery, 2 rejects arguments, 8 rejects ambiguous references, 80 requests read fallback, and 82 requires owner action for unavailable or mismatched evidence. |
| `wait` | by hand | `--pr` `--head` `--branch` `--until` `--budget-s` `--interval-s` `--once` `--dispatch-if-absent` | Bounded poll for a CI check on a PR (--pr) or a CI run at a head (--head --branch), present or completed. |
| `handoff` | workflow | `--invocation` **`--repo`** `--pr` **`--head`** **`--branch`** `--budget-s` `--interval-s` **`--result`** **`--polls`** | Persist one batch of CI poll observations into the invocation's run and derive the phase, cumulative attempts and errors, next action and verdict from the persisted rows (poll-again \| retrigger \| reconcile-retrigger \| verdict). Rows for another repo, PR or head never count. |
| `dispatch` | workflow | `--invocation` `--pr` `--sha` **`--fid`** `--label` `--file` `--workflow` `--step` `--artifact` `--field` `--budget-s` `--interval-s` | CI-Dispatch Gate after the last push: poll, one clean re-trigger, the ciDispatch verdict, and the body scan. A run in place on dev has no PR: it polls the push-event run at the pushed sha, and its re-trigger commits and pushes only the run's own work. It needs a workflow run's --invocation and resumes from the rows that run persisted (its own polls and `runs handoff` turns): attempts, errors and the re-trigger checkpoint are never supplied. |
| `gate` | workflow | `--ci-selection-file` `--fresh-base` `--facts-file` `--head` `--pr` `--squash-of` `--snapshot` `--record` `--validated` `--month` `--fid` `--repo` `--branch` `--fetch` `--event` `--file` `--capstone-only` `--wait` `--budget-s` `--interval-s` | Ship merge gate: the capstone job present and green at the head (exit 0), or why not; with --record or --file it prints next, nextStep and limitNext. |
| `revalidate` | workflow | `--require-reconciled` **`--pr`** **`--entry-head`** **`--code-head`** **`--branch`** **`--month`** **`--fid`** **`--file`** `--reason` `--repo` | Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete; on exit 21 it prints next, nextStep and limitNext. |
| `mirror` | workflow | **`--head`** `--branch` `--repo` `--ci-workflow` `--capstone` `--absent-minutes` `--max-minutes` `--interval-s` | Release PR: wait for the branch's push run at the head and copy its capstone verdict. |
| `context` | workflow | **`--phase`** **`--arg`** `--marker` | /bkit-auto Step 1: the phase and mode, the repo, and the issue / FID / PR / run the dispatch carries. |
| `declared` | by hand | — | Whether the repo declares a CI workflow: .github/workflows/<bkit.testing.ciWorkflow> exists (exit 0) or not (exit 1). |

### `runtime`

Detect the runtime and its default capabilities; write and read the runtime-resolved row.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `detect` | by hand | **`--fid`** | Classify the runtime, its default capabilities, gh auth, and the worktree path. |
| `row` | workflow | **`--workflow`** `--base-sha` `--file` | Detect, then build the runtime-resolved row (and append it with --file). |
| `assert` | workflow | **`--file`** `--workflow` | Read back the latest runtime-resolved row and fail unless every field is resolved. |

### `setup`

One-off repository setup an operator runs.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `protect-main` | by hand | `--dry-run` `--print` | Apply bkit's branch protection to main, requiring the capstone check. |

### `skills`

Recommend permanent skills and prune feature-specific skills before ship merges.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `recommend` | workflow | **`--fid`** **`--month`** `--artifact` | Record promotion recommendations for unlisted skills before pruning. |
| `prune` | workflow | `--artifact` | Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7). |

### `status`

Read and annotate a workflow's status.jsonl.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `path` | by hand | **`--workflow`** **`--fid`** **`--month`** | Where this workflow's status.jsonl lives. |
| `route` | workflow | `--file` **`--workflow`** `--step` `--group` `--require` `--expect` `--prompt-file` `--fid` `--month` | Routing state: last verdict / failures of a step, debug and push mode; with --step, repeatTests (the tests failing again across attempts); with --prompt-file, debug's start decisions. |
| `invocation` | workflow | `--workflow` `--step` `--file` `--group` `--attempt` `--agent` `--host` `--configured-model` `--observed-model` `--standalone` `--name` | Issue an engine-bound invocation: a run's step (and agent), or a runless audit or utility call. |
| `resume` | by hand | **`--file`** **`--workflow`** | The step a stopped run continues at: after its last DONE step, setup steps and retired rows aside; gateRerun and rerunFrom say whether an open red-gate pause re-runs its gate first, and which. |
| `progress` | by hand | **`--file`** | The progressLine of the newest finished step in the run with the newest start or finished step, setup steps only when no other step is done; prints nothing without one, and writes nothing. |
| `meta` | workflow | **`--file`** **`--workflow`** `--debug-mode` `--push-mode` `--debug-attempt` `--opened-pr` `--ci-selection-file` | Append a workflow-meta row (run-level routing state). |
| `row` | workflow | **`--file`** **`--workflow`** **`--type`** `--field` | Append a typed audit row the fold does not model (ship's gate refusals, CI probes, merge CI); checks directed-* rows and refuses reserved prefixes (directed-, owner- except owner-pause / owner-answer, manager-, manage-). |

### `steps`

Write a step's status row, finish a step in one call, read a verdict header, check a gate, seed an artifact header.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests, build-plan-verify, or code steps in a build run. |
| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--green` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` `--tier` `--trend` `--host` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate, which must exit 0 within 30 minutes and leave package.json valid, and a build-plan-tests step whose edits change code refreshes the graph with a declared bkit:graph:refresh --worktree, which may change docs/capabilities.md and DETAILS.md only; a failure of either exits 1 before the commit. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
| `verdict` | by hand | **`--file`** `--agent` `--allowed` `--field` | Read an artifact's header down to <!-- verdict:end -->. |
| `gate` | workflow | `--file` `--ref` **`--workflow`** **`--step`** `--group` `--progress-number` `--attempt` `--attempt-of` `--artifact` `--verdict-required` `--agent` `--allowed` `--placeholder` `--fid` `--issue` `--month` `--token` | Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / scope where the step writes them). |
| `stub` | workflow | `--from` **`--to`** `--strip-header` | Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top. |

### `tasks`

Tick a plan's task boxes, from the tasks a verify judged satisfied.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `tick` | workflow | **`--plan`** `--group` `--tasks` `--decision` `--green` | Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate. |
| `open` | by hand | **`--plan`** **`--group`** **`--log`** | Print the group's unticked tasks holding neither a `DONE` nor a `BLOCKED` line in the plan-execute log (a ticked task counts as done), and whether any is open; exit 0 (including none), 1 a plan with no task blocks, 2 a missing file or group. |
| `takeover` | workflow | **`--plan`** **`--file`** `--pending` | Print the takeover group whose tests half has not run: the plan's takeover tasks (allocated by `steps finish` on a code step that changed a recorded planned test whose owner is open or ticked, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan. |
| `currency` | by hand | **`--plan`** `--base` `--against` | Print each task whose CREATE / READ / UPDATE / DELETE paths or symbols moved between --base and --against, with its matched paths and needles, then the diff hunks of each matched path once under `files` (run logs under docs/plans/*/logs/ are left out); exit 0 (including no match), 1 a plan with no task blocks, 2 a bad plan. |

### `tests`

Run the deepest declared local gate, or one test file to record a red and audit a green.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict. |
| `replay` | workflow | **`--file`** **`--workflow`** `--plan` `--packet` `--apply` `--verdict` | Replay unproven planned tests against each originating task's pre-fix commit, seal the untrusted evidence packet, or verify and commit reviewer verdicts (--apply). |
| `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
| `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
| `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding continuously verified tests-lock waits; a changed checkout or a running test restores an unspent budget. |
| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
| `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--input` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.plan.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |

### `workflows`

Start, fail, hand over, summarize and close a phase workflow run; promote and link its documents.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `waiting` | workflow | `--workflow` `--phase` `--fid` `--month` `--arg` `--issue` `--worktree` `--summary-file` `--check-answered` | Read the current unanswered pause across phases and worktrees without changing run data. |
| `start` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--session-dir` `--lock-held` `--token` `--branch` | Take the feature lock and open a run (workflow-started unless resuming). |
| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--escalate-declined` `--cause` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
| `handover` | workflow | **`--workflow`** **`--fid`** `--month` `--question` `--no-comment` `--issue` `--label` `--push` `--flush` `--open-pr` `--ref` `--list-stray` `--worktree` `--owner-repo` `--post` | Keep a failed run's record: commit and push it on the feature branch, or land its logs and ledgers on dev (--push from dev / main, ship's --flush); print the handover comment. |
| `close` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--pr-number` `--squash-sha` `--ref` `--owner-repo` `--outbox` `--record-step` `--message` `--label` `--verbose-ci-local` `--number` `--title` `--post` `--tree` `--ending` `--publish` `--flush` `--token` `--branch` `--session-dir` `--final-return` `--summary-file` `--summary` `--summary-missing` `--warning` `--line` `--suggest` | Grade compliance, workflow-done row, counter + outcome telemetry, report, artifact links; --flush lands ship's close on dev. |
| `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the design, audit reports, any failed run's handover and the plan, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
| `promote` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--resolve` | Design / plan close: the highest versioned draft becomes the canonical doc (anchor stamped, a changed canonical archived). |
| `links` | workflow | **`--workflow`** **`--fid`** `--month` `--ref` `--owner-repo` `--outbox` `--number` `--title` `--post` | The feature's docs and this workflow's logs on a ref as markdown links; optionally the close comment. |
| `summary` | workflow | **`--workflow`** **`--file`** `--plan` `--pr` `--publish` | The Summary step: write {workflow}-summary.md next to --file with the run's verdict, reasons and next command. |

### `worktrees`

Set up and remove the per-feature worktrees under .worktrees/.

<!-- prettier-ignore -->
| Verb | Use | Flags | What it does |
| --- | --- | --- | --- |
| `serena-check` | workflow | **`--target`** | Check target project switching restrictions without activating Serena. |
| `setup` | workflow | **`--workflow`** **`--fid`** **`--month`** `--worktrees` `--detect` `--branch` `--issue` | Create, resume or adopt the feature's worktree (Step 2 — Worktree Setup). |
| `remove` | workflow | **`--fid`** `--branch` | Remove a workflow-owned worktree when its work is safely on dev; conditionally delete its local and remote branch at their proved landed tips. |

<!-- cli:end -->
