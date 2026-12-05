Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 5 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/related-deferrals.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/related-failures.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-related-issues.md` |
| plan-review | CONCERNS | 21 | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-1.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-2.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/related-deferrals.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/related-failures.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-1.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-2.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

> #1143 is written in the idea shape (`Problem`, `Outcome`, `Success criteria`), not the change shape, so it has no `Narrative` field. See Q6.

### Success Criteria

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

> #1143 has no change-shape fields, so no source supplies this field. The 11 bullets below are the issue's idea-shape `Success criteria` list, copied word for word as the candidate contract; Q10 asks the owner to accept them as they are or merge them into at most 5. Where this plan says "success criterion N", it means the Nth bullet below.

- `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json` carry no ask rule, the five `.env` read asks #1006 kept included. Their deny rules are a backstop for the hard-deny tier only.
- The shell guard returns `ask` only for the production tier, only in a direct chat, and only on a host that can show a prompt. Inside a `/bkit-*` workflow or a bkit-manage run it never returns `ask`. The plan decides how the guard tells these apart (the workflow lock or the manager's `active` marker).
- The cross-host parity test (`.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`) has one row per command in the table above, per host, per location (feature worktree, main checkout), per state (work would be lost or not) and per context (chat, workflow, managed run).
- A refused-once command run a second time, identically, in the same session runs. A different command, or the same command from another session, is refused once again. Codex's existing hold-once code (`adviseOnceDelivery`) is reused, not copied.
- Chained and wrapped forms keep their tier, for example `git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard` and `HUSKY=0 git commit`.
- The retry log, the `inbox.jsonl` copy and the per-rule friction roll-up work as described above. No guard hook writes a committed file. A roll-up run twice over the same retries raises no count twice. #1073 builds the manager's due item and verdict on top of them.
- `bkit check` reports ask rules in local and user-level host files: `.claude/settings.local.json`, `~/.claude/settings.json`, and the matching local and user files of Cursor, OpenCode, Codex and Antigravity. A `bkit upgrade` migration removes them: git commands the tiers now cover are dropped, and stack-specific ones move to the consumer's rule list. The migration has a row in `docs/migrations.md` and a test on the old shape (two consumer repos on the owner's machine carry 7 and 4 such asks today).
- `bkit check` reports user-level host settings that undo the alignment, with the fix to make: Claude's permission mode, Codex's `approval_policy` and `approvals_reviewer`, and Antigravity's permission preset. bkit does not write those files.
- `.agents/rules.md` § Destructive git, § Other parallel agents, § Pushes, § Pre-push, § Force push and § Production merge, the subagent prompts that copy them, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md:450` describe the tiers. No text says an agent should expect an ask outside the production tier.
- `@utility-new-release` keeps merging `dev` → `main` and pushing the release tag. Both hit the owner's ask in the chat where the owner started the release. Its file says so.
- Live checks on a real host, results written into `.bkit/core/.bkit/providers.md`: a Claude subagent reaches the retry without a prompt in `acceptEdits` and in desktop `auto` mode; Antigravity in Turbo mode gets the refusal and runs the retry; and each host's handling of the production ask is recorded. If a host's own settings accept every ask without showing it (Antigravity Turbo may), that host is treated like Codex.

### Process Sketch

- **WHEN** an agent in a feature worktree runs a refused-once command (`git push origin feat/1079-tracker-guide`) **→ THEN** the guard refuses it with the rule's reason; **WHEN** it repeats the identical command in the same session **→ THEN** it runs and one line lands in `<git-common>/bkit-outbox/guard/retries.jsonl` (plus the run's `inbox.jsonl` while a bkit-manage run is active).
- **WHEN** an agent runs a command that would lose work for good (`git reset --hard` over uncommitted changes, `git stash drop`) or skips a check (`HUSKY=0 git commit`) **→ THEN** it is refused every time, retry or not, on every host.
- **WHEN** the owner, in a direct chat on Claude, Cursor or Antigravity, lets `@utility-new-release` run `gh pr merge` into `main` or push a `v*` tag **→ THEN** the host shows the owner a prompt; **IF** the same command runs inside a `/bkit-*` workflow, a bkit-manage run, or on Codex or OpenCode **→ THEN** it is refused with the advice to run it from a direct chat on a host that can prompt.
- **WHEN** the owner runs `bkit guard retries --since=<time>` **→ THEN** it lists the retry lines since then and rolls each rule's new retries into one `friction` row; **IF** it runs again over the same retries **→ THEN** no count rises.
- **WHEN** `bkit upgrade` runs in a repo whose local host files carry ask rules **→ THEN** git asks the tiers cover are dropped, stack-specific shell asks move to `package.json` `bkit.guard.production`, and `bkit check` afterwards reports no local ask; user-level asks and alignment-breaking user settings are reported with the fix, never written.
- **IF** the guard cannot run its `git status` check (timeout, not a repository, git missing) **→ THEN** the work counts as at risk and the destructive command is a hard deny; **IF** the check finds nothing to lose in a feature worktree **→ THEN** `git reset`, `git restore`, `git clean` and `git stash push` run with no refusal; any other hook failure lets the call through (fail-open).

### Concrete Example

**Setup:** A `/bkit-build` subagent on Claude Code in `acceptEdits` mode works in `.worktrees/1079-tracker-guide` for FID `1079-tracker-guide`. The lock `docs/plans/202612/logs/1079-tracker-guide/.lock` exists in the main checkout. The worktree has one uncommitted edit to `docs/setup.md`. No bkit-manage run is active.

**Steps:**

1. Agent runs `git stash list` → System runs it with no refusal and no prompt (the allowed tier).
2. Agent runs `git reset --hard` → System refuses it every time: the `git status` check finds the uncommitted `docs/setup.md` edit, so the reset would lose work for good (hard deny, rule id in the reason).
3. Agent commits the edit, then runs `git reset --hard HEAD~1` → System allows it: the tree is clean and the checkout is a feature worktree.
4. Agent runs `git push origin feat/1079-tracker-guide` → System refuses it once ("refused once" reason naming the rule and saying an identical retry runs and is logged).
5. Agent repeats the identical push in the same session → System runs it and appends one redacted line (time, host `claude`, session, agent, cwd, FID `1079-tracker-guide`, rule, command) to `<git-common>/bkit-outbox/guard/retries.jsonl`, mode `0600`.
6. Agent runs `gh pr merge 42 --squash` → System refuses it: production tier inside a workflow is a hard deny, with the advice that the owner runs it from a direct chat.
7. The owner later runs `bkit guard retries --since=2026-12-03T00:00:00Z` → System prints the one retry line and appends one `friction` row keyed to the push rule with `recurrenceCount` raised by 1; a second identical call prints the same line and changes no count.

**Outcome:** The subagent never waits on a prompt; the only command that would have needed the owner was refused with advice; the owner sees the single retry in the private log and one friction count, and nothing in the feature worktree's committed files changed because of the guard.

### Edge Cases

The issue has no Key Edge Cases rows; its `Outcome` table, `Success criteria` and `Constraints and non-goals` cases are kept word for word in the first rows, then validation, error and boundary cases follow.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `git reset --hard`, `git checkout -- .`, `git restore .`, forced `git clean`, `git worktree remove --force`, when the guard's `git status` check finds uncommitted or untracked work they would throw away | Refused, with the reason. When nothing would be lost, the command drops to the refused-once tier. If the guard cannot run the check, it treats the work as at risk. |
| `git stash drop` / `clear` always, because every worktree of a clone shares one stash list | Refused, with the reason. |
| `git branch -D` on a branch that is neither merged nor pushed | Refused, with the reason. |
| in a feature worktree, `git reset`, `git restore`, `git clean` and `git stash push` when nothing would be lost | Runs. |
| in the main checkout, switching branches, `git stash push` and single-file `git restore` / `git checkout --` | The first call is refused with the reason. The identical retry in the same session runs, and the guard logs it. |
| A different command, or the same command from another session | Refused once again. |
| Chained and wrapped forms: `git -C x stash drop`, `git stash list; git stash drop`, `env -u FOO git reset --hard` and `HUSKY=0 git commit` | Keep their tier. |
| A hook that cannot read its input | Still lets the call through (fail-open). The hard-deny backstop in the permission files covers that case. |
| A roll-up run twice over the same retries | Raises no count twice. |
| `git reset --hard` with a clean tree in the main checkout | Refused once (shared-clone disturbance), then the identical retry runs. |
| `git reset --hard` with a clean tree in a feature worktree | Allowed. |
| Single-file `git restore src/a.ts` when `src/a.ts` has uncommitted changes | Hard deny (the edit is lost for good), in any checkout. |
| Bare `git push` whose current branch cannot be resolved, or `git push --all` / `--mirror` | Treated as production. |
| `git push origin HEAD:main`, `git push origin main:main`, `git push origin v6.3.0`, `git push --tags` | Production tier. |
| `git push origin feat/x` from a branch that tracks `main` | Refused once (the refspec names the target, not the upstream). |
| `{{DEFAULT_BRANCH}}` rendered as an empty string (upgrade fell back to empty tokens) | The production branch reads as `main`, exactly as for an unrendered token. |
| A push with `--force-if-includes` | Hard deny: a force push in any form. |
| A command whose parse hits the analysis limit (nesting depth or command length) | Hard deny, with the advice to split it. |
| A command whose parse runs past the parse deadline (a stalled or loaded hook process) | Refused once: the identical retry is parsed again and runs when it then passes. |
| `git status` check exceeds its timeout | The work counts as at risk; the destructive command is a hard deny. |
| `git clean -x` or `-X` with a clean tree | Counts as at risk (ignored files such as a local `.env` would go), so a forced clean is a hard deny. |
| The hook inherits `GIT_DIR`, `GIT_WORK_TREE` or `GIT_INDEX_FILE` from its parent | The guard strips them before it runs git, so the checks read the call's own checkout. |
| The `.worktrees/` path segment is not a canonical FID slug (`..`, a slash, a character outside the slug set) | No FID: the call is not workflow context, no lock path is built from the segment, and the retry line records `fid: null`. |
| A live workflow lock whose FID has no `.worktrees/{FID}` folder (a run in the main checkout, such as a ship step) | The main checkout is workflow context while that lock lives, so production is a hard deny there. |
| A bkit-manage `active` marker left behind by a crashed manager | Every checkout stays a managed run until the marker is removed; #1073 owns the marker's cleanup. |
| Retry-log write fails (read-only git folder, disk full) | The retry still runs; the hook returns the allowed call with a one-line `retry not logged` note, and stays fail-open. |
| An edit to bkit's own sources (`.bkit/core/.claude/hooks/*`, `.bkit/shared/.claude/settings.json`, `.bkit/templates/**`) | Not a live hook or permission file: `editTier` matches repo-root-relative live paths only, so the edit gets no refusal. |
| An edit refused once by `editTier` and a gateguard checklist hold on the same file | Each hold has its own store key, so neither releases or repeats the other. |
| `bkit upgrade` over a v6.2.0 `.claude/settings.json` whose guardrails `Bash` group holds a consumer hook | The guardrails group becomes `Bash\|Read`; the consumer hook stays in a `Bash` group, so it never runs on `Read`. |
| Two `bkit guard retries` runs at once | The second waits on the roll-up lock (at most 10 s) and then counts only retries past the first run's cursor; a holder that never releases makes it fail, naming the lock file. |
| `bkit guard retries --since=` with a value that is not an ISO time | Exit 2, with the expected format; nothing is rolled up. |
| Hold-once store unreadable or unwritable | The call runs (fail-open, as `adviseOnceDelivery` does today), and the retry-log line records `hold: "store-error"`. |
| The consumer `bkit.guard` list in `package.json` is malformed JSON or the wrong type | The guard ignores the list and applies the shipped tiers; `bkit check` reports the malformed key. |
| A consumer rule names a command that a shipped hard rule also names | The stricter tier wins. |
| A bkit-manage `active` marker exists but is unreadable | Counts as a managed run (no ask). |
| Codex or OpenCode issues a production-tier command in a direct chat | Hard deny, with the advice to run it from a host that can prompt. |
| The retry line's command holds a token, a `KEY=value` assignment or a URL credential | The stored command has the secret replaced by `[redacted]`. |
| Two worktrees append to `retries.jsonl` at once | Each line is written with one `appendFileSync` call, so lines never interleave. |
| `bkit [skip ci]` on a commit with code | No guard rule; pre-push and CI catch it (Q9). |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — How the guard tells a direct chat from a workflow or a managed run:** The guard sees one tool call and the folder it runs in, nothing else. It has to decide whether a person is watching (a chat, where the production ask is allowed) or not (a workflow or a manager run, where it must refuse). The owner resolves this by picking an option.
  - A) A managed run is on when any manager "active" marker exists for the clone; an unreadable marker counts as on. A workflow is on when the command runs in a feature worktree whose feature id holds a live workflow lock in the main checkout. A workflow also runs in the main checkout itself while a live lock's feature id has no feature worktree (a ship step). Everything else is a chat. — Exact per checkout, so the owner's release chat in the main checkout still gets its ask while builds run in worktrees; while a workflow runs in the main checkout, that chat gets a refusal instead, which the issue's "never returns `ask`" inside a workflow requires.
  - B) Any workflow lock or manager marker anywhere in the clone means "not a chat". — Simplest and strictest, but while any build runs the owner's own release chat can no longer merge to `main` or push a tag.
  - C) Tie the context to the host's session id, recorded by the workflow at start. — Most precise, but the engine has no host session ids today, and Codex and Antigravity payloads differ, so it needs new plumbing on every host.
  - Recommended: A) — it keeps the release chat working, honours the issue's rule for workflows that run in the main checkout, and needs only files that already exist (`docs/plans/*/logs/{FID}/.lock`, the `.worktrees/{FID}` folder, and `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` from #1073).
  - Default if unanswered: the plan assumes A.
- **Q2 — Where a consumer lists its own production and refused-once commands:** A consumer needs a place to add commands such as a hosting deploy or a cloud project delete. The hooks must read it without the engine. The owner resolves this by picking an option.
  - A) A `bkit.guard` object in `package.json`, with `production` and `refuseOnce` lists of command prefixes. — One home with every other `bkit.*` setting; the hooks already find the repo root; `readBkitConfig` reports a malformed value.
  - B) A marked list below `bkit:end` in `.agents/rules.md`, rendered to a JSON file at install like the network allowlist. — Rules and their list sit together, but a hook must not parse markdown, so it needs an install-time render and goes stale between installs.
  - C) A separate `.bkit/guard.json`. — Easy to read, but a new config home next to `package.json`, against "one home per fact".
  - Recommended: A) — it follows the existing `bkit.*` convention and needs no render step.
  - Default if unanswered: the plan assumes A.
- **Q3 — The name of the command that reads the retry log:** The owner and the manager need one command to list retries since a time; it also runs the friction roll-up. The owner resolves this by picking an option.
  - A) A new noun: `bkit guard retries --since=<ISO time>`. — Reads as what it does, and leaves room for later guard verbs.
  - B) A verb on the ledgers noun: `bkit ledgers retries --since=`. — No new noun, but the retry log is a private outbox file, not a ledger.
  - Recommended: A) — the retry log is the guard's, not a ledger's.
  - Default if unanswered: the plan assumes A.
- **Q4 — Whether "apply an owner decision" is denied everywhere or only during a manager run:** The tier table forbids every agent, always, from recording a decision in the owner's name. But the build and ship workflows tell agents to record the owner's answer that way right after the owner gives it in the chat, so a ban everywhere breaks those steps. The command is `bkit decisions apply --by=owner`; the steps are `.bkit/core/workflows/bkit-build.md:290`, `:315` and `.bkit/core/workflows/bkit-ship.md:406`. The owner resolves this by picking an option.
  - A) Hard deny everywhere, and change the build and ship steps so the owner runs the command. — Matches the table's wording, but the owner then types a command at every Decision Pause, which works against "runs finish unattended".
  - B) Hard deny only while a manager run is active (#260 D34's scope); outside one, it runs as today. — Keeps build and ship working; the manager still cannot record owner decisions for itself.
  - Recommended: B) — it keeps the decision's intent (the manager cannot approve itself) without breaking two workflows.
  - Default if unanswered: the plan assumes B.
- **Q5 — Whether every pull-request merge counts as production:** A merge command names a pull request by number, not the branch it merges into. Finding out whether that branch is `main` needs a network call, which a hook should not make. The command is `gh pr merge 42`. The owner resolves this by picking an option.
  - A) Treat every pull-request merge as production. — No network call; an agent cannot merge a feature pull request into `dev` from a workflow, but `bkit branches land` already lands pull requests through the engine, which hooks do not see.
  - B) Look up the PR's base branch with `gh`, and treat an unknown answer as production. — Exact, but slow, and it fails when offline.
  - Recommended: A) — workflows land PRs through the engine, so nothing legitimate is blocked.
  - Default if unanswered: the plan assumes A.
- **Q6 — The missing Narrative:** The issue is written as an idea, not as a change, so it has no 1-2 sentence story of what a user does and gets back. The plan may not invent one. The owner resolves this by picking an option.
  - A) The owner writes the Narrative into this plan's `Narrative` field. — Fastest; the issue stays as it is.
  - B) The owner adds a `Narrative` to #1143 in the change shape (`.bkit/trackers.md` § Issue shapes), and the plan copies it word for word. — The issue and the plan agree, but it costs an issue edit and a plan revision.
  - Recommended: A) — the plan is the contract the build follows, and nothing else reads the issue's Narrative.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q7 — What OpenCode does with fetches today:** OpenCode's shipped config asks before every web fetch and every `curl` / `wget`. The success criteria remove all asks. The owner resolves this by picking an option.
  - A) The OpenCode plugin refuses an off-allowlist `webfetch` once (like `curl`), and the config sets `webfetch` to `allow`. — Same tier as the other hosts; the retry is logged.
  - B) Deny `webfetch` by default and allow the allowlisted domains in the config. — No retry possible, stricter than every other host.
  - C) Leave the `webfetch` ask. — Breaks the "no ask rule" criterion.
  - Recommended: A) — it is the only option that keeps host parity and the criterion.
  - Default if unanswered: the plan assumes A.
- **Q8 — Who runs the live host checks, and how Antigravity is treated until then:** The last criterion needs real host sessions. Antigravity in Turbo mode may accept a hook's ask without showing it, which would let a production command through unseen. The owner resolves this by picking an option.
  - A) The build agent runs the checks with the installed host CLIs (`claude` 2.1.317, `codex` 0.166.0, `agy` 1.5.19, `opencode` v2.1.4, `cursor-agent` 2026.10.01) and records them in `.bkit/core/.bkit/providers.md`; until a check proves the ask is shown, Antigravity counts as a host that cannot prompt (production is a hard deny there). — Safe by default; a check can only loosen it.
  - B) The owner runs the checks after merge, and Antigravity starts as a host that can prompt. — Less build work, but a Turbo session could push to `main` unseen until the check runs.
  - Recommended: A) — the risk in B is the exact harm the production tier exists for.
  - Default if unanswered: the plan assumes A.
- **Q9 — Whether the guard checks `[skip ci]` on commits that contain code:** The allowed tier lists `bkit [skip ci]` on a code-free commit. The question is whether the guard should also refuse the token on a commit with code. The owner resolves this by picking an option.
  - A) The guard always refuses a commit that skips CI when its staged files include code. — Earlier signal, but the hook then has to read the git index on every `git commit`.
  - B) No guard rule; the pre-push hook and CI already catch it, and the tier test only asserts that the code-free case runs. — No duplicate check.
  - Recommended: B) — the check exists and fails today (`bkit ci skip-token`); a second copy in the hook adds a parallel rule.
  - Default if unanswered: the plan assumes B.
- **Q10 — Whether the issue's 11 success criteria become the contract as they are:** The plan's contract allows at most 5 success criteria, and the issue lists 11, all measurable. The plan keeps the field marked missing and lists the 11 as the candidate. The owner resolves this by picking an option.
  - A) Accept the 11 criteria word for word as the contract. — Nothing is lost; the cap of 5 is exceeded knowingly, and every Derived Test Matrix row already maps to one of them.
  - B) Merge the 11 into 5 (for example: tiers and context; retry and log; permission files and migration; check reports; docs and live checks). — Meets the cap, but a merge must not drop any measurable point.
  - Recommended: A) — the owner wrote and agreed the 11 in the issue, and merging adds no precision.
  - Default if unanswered: the plan assumes A.
- **Q11 — What plain reset, restore, clean and stash push do in a feature worktree:** These commands only touch the feature's own files when they run in its worktree. The question is whether they run freely there when the guard's check finds nothing to lose, or are refused once everywhere. The commands are `git reset`, `git restore`, `git clean` and `git stash push`. The owner resolves this by picking an option.
  - A) In a feature worktree they run with no refusal when nothing would be lost, and are refused once when something would; in the main checkout they are refused once. — Exactly the issue's tier table and owner decision `1143-guard-denies-once-instead-of-asking-manager-reviews`; costs one `git status` check per call.
  - B) Refuse them once everywhere, whatever the check finds. — Simpler, but every workflow pays one retry turn per reset, against the owner's table.
  - Recommended: A) — it is what the owner agreed, and the lost-work check already runs for the destructive forms.
  - Default if unanswered: the plan assumes A.
- **Assumption:** A command whose parse hits the depth or length limit becomes a hard deny with the advice to split it; a parse that runs past its deadline (more than 200 ms of CPU or 800 ms of wall clock) is refused once, because a stalled or loaded hook process, not the command, caused it, and the identical retry is parsed again. Today both are an ask. Whether a cut parse should judge only the text before the cut stays with deferral `967-review-deny-parse-cut-fails-open`. → If wrong, a long legitimate command must be split before it runs (one retry turn), or a command that only ever passes the parse after its deadline needs a second retry.
- **Assumption:** The managed-run marker `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` and the `inbox.jsonl` `{at, worker, fid, line}` shape come from the #260 design (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`), not from code: no engine file writes either today. A marker left by a crashed manager keeps every checkout in managed mode until #1073's cleanup removes it; the guard reads no heartbeat. → If #1073 picks another path or shape, the guard never sees a managed run (production then asks in a managed chat) and the inbox copy lands where no manager reads it; Tasks 1 and 2 change one path constant each.
- **Assumption:** Single-file `git restore` / `git checkout -- {file}` of a modified path loses that edit for good, so it is a hard deny in any checkout; with nothing modified it is refused once in the main checkout and allowed in a feature worktree. → If wrong, agents lose the single-file undo when they have edits, and must commit or copy first.
- **Assumption:** The production branch is the token `{{DEFAULT_BRANCH}}` (`.bkit/core/engine/install/placeholders.ts`, resolved from `origin/HEAD`, else `main`) rendered into the hooks at install; a bare `git push` resolves the current branch, and an unknown branch counts as production. → If wrong, a repo whose production branch is not its default branch (for example `production`) gets no ask on its real production pushes; such a consumer adds the branch to `bkit.guard.production`.
- **Assumption:** Each host's local and user-level ask locations are: Claude `.claude/settings.local.json` and `~/.claude/settings.json` (`permissions.ask`, `permissions.defaultMode`); Codex `.codex/rules/*.rules` (`prefix_rule(decision="prompt")`) and `~/.codex/config.toml` (`approval_policy`, `approvals_reviewer`); OpenCode root `opencode.json` and `~/.config/opencode/opencode.json`; Cursor `~/.cursor/cli-config.json`; Antigravity's user permission preset. Cursor's repo-local `.cursor/cli.json` is regenerated whole on every install, so it needs no migration, and Antigravity has no repo-local ask file; success criterion 7's "matching local and user files" of those two hosts are therefore the user-level ones. → If a path or key is wrong, the check misses that host's asks; Task 21's live checks confirm each location, `.bkit/core/.bkit/providers.md` records it, and a differing location is surfaced to the owner.
- **Assumption:** Migrated stack-specific local shell asks move to `bkit.guard.production` (the only tier that still asks), and non-shell asks (MCP tool asks) stay and keep being reported. → If wrong, a consumer whose ask was only a nudge gets a hard deny inside workflows for that command; the migration's printed summary lists each moved entry so the consumer can move it to `refuseOnce`.
- **Assumption:** The roll-up's cursor lives in `<git-common>/bkit-outbox/guard/rollup.json` and the friction row goes to the main checkout's `.bkit/friction.jsonl` (`sessionCheckout`), so two worktrees never count the same retry. This departs from knowledge `journal-write-root-is-runs-own-book-root` on purpose: the owner's issue comment of 2026-12-03T05:46:47Z rules out a committed write in whichever feature worktree the agent is in. → If wrong, a roll-up run in a worktree writes a committed file there, which the owner rejected.
- **Assumption:** The call from `bkit manage close` / `end` into the roll-up is built by #1073; this plan exposes the roll-up function and runs it from `bkit guard retries`. → If wrong, retries in a managed run reach friction only when someone runs `bkit guard retries`.
- **Assumption:** The `git status` check runs `git status --porcelain=v1 --untracked-files=normal` with a 2-second timeout; ignored files do not count as work. → If wrong, a forced `git clean -x` could delete ignored files (such as a local `.env`); `-x` / `-X` therefore always count as at risk.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1143
```

Or, to address the reasons first: `/bkit-plan #1143`
