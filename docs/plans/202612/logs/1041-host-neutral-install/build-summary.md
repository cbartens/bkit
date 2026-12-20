Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-gaps-remediate (group 1) CONCERNS
- build-challenge round 1: LOW .bkit/core/engine/checks/after/github.ts:206
- build-challenge round 1: LOW .bkit/core/engine/checks/after/auth.ts:40
- build-challenge round 1: LOW .bkit/core/engine/checks/tips/catalogue.ts:386
- build-challenge round 1: LOW .bkit/core/engine/checks/after/github.ts:162
- build-challenge round 1: MEDIUM .bkit/core/engine/checks/after/github.ts:104, out of goal — deferred
- build-challenge round 1: MEDIUM .bkit/core/engine/checks/before/files.ts:284, out of goal — deferred
- build-challenge round 2: LOW .bkit/core/engine/checks/after/github.ts:217
- build-challenge round 2: MEDIUM scripts/secrets/bkit-rotate-gh-token.sh:146, out of goal — deferred
- build-challenge round 2: MEDIUM scripts/secrets/bkit-rotate-gh-token.sh:77, out of goal — deferred
- build-challenge round 2: LOW .bkit/core/engine/checks/tips/detect.ts:494
- build-challenge round 2: LOW scripts/secrets/bkit-rotate-gh-token.sh:85
- 11 deferral(s) from this run remain open

Plan tasks: 7 of 7 ticked in `docs/plans/202612/1041-host-neutral-install-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | - |
| build-decision | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-decision-1-1.md` |
| build-plan-current | PASS | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | CONCERNS | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify-holistic | PASS | 0 | 2 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | - | 2 | `docs/plans/202612/logs/1041-host-neutral-install/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-1.md`, `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-2-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-1.md`, `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1041-host-neutral-install/run-tests-1.md` |

## Resolved Findings

- build-challenge round 1: MEDIUM .bkit/core/engine/checks/tips/detect.ts:422, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 1: HIGH .bkit/core/engine/checks/after/github.ts:216, resolved by build-plan-verify (group 2, task 6)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1041-host-neutral-install/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | - |
| build-decision | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-decision-1-1.md` |
| build-plan-current | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-1.md`, `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1041-host-neutral-install/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1041-host-neutral-install/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-1.md`, `docs/plans/202612/logs/1041-host-neutral-install/build-challenge-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/run-tests-1.md` |

## Challenge

- Task 6 — HIGH — ticked (`docs/plans/202612/1041-host-neutral-install-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202612/1041-host-neutral-install-plan.md`)
- LOW, deferred: 1041-host-neutral-install-challenge-low-bkit-core-engine-checks-after-github-ts-206-d5b86264 — LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:206: On a Claude + Cursor install, `bkit doctor` stops reporting a Claude `.mcp.json` that is missing or has no `X-MCP-Toolsets` header, because `.cursor/mcp.json` listing `projects` turns the shared result into `present`. Done when: `buildGithubProjectAdvisory` treats the toolset as not OK when Claude is installed and no `X-MCP-Toolsets` value was read from `.mcp.json`, whatever the other hosts' headers say. A single-host Claude install behaves as it does today.
- LOW, deferred: 1041-host-neutral-install-challenge-low-bkit-core-engine-checks-after-auth-ts-40-7879085e — LOW build challenge finding at .bkit/core/engine/checks/after/auth.ts:40: A Codex-only consumer whose own `[mcp_servers.github]` authenticates with a different variable (for example `bearer_token_env_var = "GITHUB_PAT"`) gets `gh-mcp-token-unset-shell`, saying every MCP call fails without `BKIT_GH_TOKEN`, which is false for that server. Done when: The owner decides whether a Codex `github` server counts only when it reads `BKIT_GH_TOKEN` (`bearer_token_env_var` or `env_http_headers`), and Success Criterion 1 is restated to match. No agent can settle this, because it changes an accepted Success Criterion.
- LOW, deferred: 1041-host-neutral-install-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-386-1096f075 — LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:386: An Antigravity-only GitHub-tracker consumer with `BKIT_GH_TOKEN` set and a working `agy mcp add` server still gets the `gh-mcp` "bkit has no GitHub token" tip at every workflow close, pointing at four files Antigravity never reads. Done when: The owner decides between gating the tip's server branch on an installed host whose MCP config the check reads, and recording the Antigravity limitation in `.bkit/core/.bkit/providers.md`. No agent can settle this, because Q4 B leaves the Antigravity side to the item 8 plan.
- LOW, deferred: 1041-host-neutral-install-challenge-low-bkit-core-engine-checks-after-github-ts-162-8a671018 — LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:162: A Codex or Antigravity-plugin consumer who enables every GitHub toolset with `"X-MCP-Toolsets" = "all"` is told the `projects` toolset is missing, and install never rewrites that header to clear it. Done when: Someone checks against the GitHub MCP server docs whether the header accepts `all`. If it does, a header whose toolsets include `all` counts as listing `projects` for every host. If it does not, the finding is closed with that source cited.
- Out of goal, MEDIUM, deferred: 1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/after/github.ts:104: An agent following the new `tracker-setup-github` action on an Antigravity-only install runs `agy mcp add` with the GitHub PAT and stops there: the token lands in plaintext in `~/.gemini/config/mcp_config.json` with no `chmod 600`, and an unset variable writes an empty `Bearer` header. Done when: the `tracker-setup-github` action's Antigravity clause puts the token-safety steps from `.bkit/core/.bkit/providers.md:637-645` inline: prefer Marketplace plugin sign-in where offered; otherwise `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting that the token is stored in plaintext.. Tests: `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` fails on the action lacking `chmod 600 ~/.gemini/config/mcp_config.json` and `${BKIT_GH_TOKEN:?}`
- Out of goal, MEDIUM, deferred: 1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-before-files-ts-284-ff211c03 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/before/files.ts:284: Someone adds `"disabled": true` to `.agents/plugins/bkit/plugin.json` (a debugging edit left in, or a PR). bkit's own detector then treats the bkit Antigravity plugin, including its guard hooks, as off, yet the new drift check stays silent and `bkit check` exits 0. Done when: No agent can settle this. It needs an owner decision on whether the drift checks treat a host's hook off-switch as drift for every host (`disabled` / `enabled` in bkit's Antigravity `plugin.json`, `disableAllHooks` in `.claude/settings.json`, and the equivalents on the other hosts), and a live check that Antigravity honours the `plugin.json` keys. Once decided, `runPreflight` raises a finding naming the file when one of those switches turns bkit's hooks off, or the owner records the gap as accepted.. Tests: `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift when .agents/plugins/bkit/plugin.json sets disabled: true` fails on no `tier2-json-drift` finding for a shipped `plugin.json` with `"disabled": true` added
- LOW, deferred: 1041-host-neutral-install-challenge-low-bkit-core-engine-checks-after-github-ts-217-192d7c2b — LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:217: An Antigravity consumer keeps a plugin at `.agents/plugins/github work/` whose header drops `projects`. The board-sync advisory names `.agents/plugins/githubwork/mcp_config.json`, a file that does not exist, and a second folder `githubwork` collapses onto the same name. Done when: For a plugin folder whose name holds a character that `stripUnsafeTipPath` removes, the board-sync `detect` text either names a path that leads to the real folder, or says that the folder name was withheld. One way to do this is to replace each removed character with `?`, so the named path still matches the real folder as a glob. A folder whose name differs from another only by removed characters (`a b` and `ab`) does not render as the same path. The Task 6 test `buildGithubProjectAdvisory > strips control characters and backticks from a plugin folder name it names` still passes: no line break, ANSI escape, backtick or `**Action:**` text from a folder name reaches `detect`.
- LOW, deferred: 1041-host-neutral-install-challenge-low-bkit-core-engine-checks-tips-detect-ts-494-d8fe5c71 — LOW build challenge finding at .bkit/core/engine/checks/tips/detect.ts:494: A PR adds `.agents/plugins/<name>/` whose folder name holds a right-to-left override (U+202E) and blank Braille glyphs (U+2800) between words; the board-sync advisory keeps both in `detect`, so a terminal or Markdown view reverses the rest of the line and shows the folder name as a spaced sentence inside the file-name code span. Done when: `stripUnsafeTipChars` in `.bkit/core/engine/checks/tips/detect.ts` also drops every Unicode format character (`\p{Cf}`, which covers bidi controls and zero-width characters) and the blank-glyph code points outside `\s` (U+2800, U+3164, U+115F, U+1160, U+FFA0). The board-sync `detect` and the tips that share the helper then contain none of them.
- LOW, deferred: 1041-host-neutral-install-challenge-low-scripts-secrets-bkit-rotate-gh-token-sh-85-50cbe886 — LOW build challenge finding at scripts/secrets/bkit-rotate-gh-token.sh:85: The new PAT stays on the clipboard when `bkit-rotate-gh-token.sh` stops before line 85 (a failed `curl`, a `/user` reply without `login`, or no file with a `BKIT_GH_TOKEN` line), although the script says it clears the clipboard. Done when: The clipboard-clearing `trap` is set right after the token is read from the clipboard, so every exit path, failures included, empties the clipboard.
- Out of goal, MEDIUM, deferred: 1041-host-neutral-install-challenge-out-of-goal-scripts-secrets-bkit-rotate-gh-token-sh-146-1c2f3c17 — Out-of-goal MEDIUM build challenge finding at scripts/secrets/bkit-rotate-gh-token.sh:146: A third-party repo cloned next to the bkit checkout carries its own `scripts/secrets/bkit-secrets.mjs`; when the owner runs `scripts/secrets/bkit-rotate-gh-token.sh`, that file and its config run as the owner, with `gh`'s stored login and with the new PAT already written to the clone's `.bkit/.env`. Done when: No agent can settle this, because which sibling checkouts the rotation may run code in is a trust-model choice that nobody has made. The owner picks one: for example, an explicit list of checkouts passed with a flag or kept in a user-level file, a confirmation for each checkout, or only checkouts whose `origin` belongs to the token's `login`. The script then runs no `node` in a checkout outside that set and writes no token to one, and `docs/security.md:169` says so.. Tests: `.bkit/core/engine/audits/repo/rotate-gh-token.integration.test.ts` `bkit-rotate-gh-token.sh > runs no code from a sibling checkout outside the trusted set` fails on a marker file that a sibling's planted `scripts/secrets/bkit-secrets.mjs` writes (stubbed `pbpaste`, `curl` and `pbcopy` on `PATH`, temp `--root`)
- Out of goal, MEDIUM, deferred: 1041-host-neutral-install-challenge-out-of-goal-scripts-secrets-bkit-rotate-gh-token-sh-77-409b2d18 — Out-of-goal MEDIUM build challenge finding at scripts/secrets/bkit-rotate-gh-token.sh:77: A cloned repo next to the bkit checkout tracks a `.bkit/.env` with a `BKIT_GH_TOKEN=` line; `bkit-rotate-gh-token.sh` writes the owner's new PAT into that tracked file, where a later `git commit -a` publishes it, and step 4 can push it into that repo's Actions secrets. Done when: A sibling `.bkit/.env` that git tracks in its own checkout, judged by the same `git ls-files` check as `.bkit/core/engine/commands/launch.ts`, stays unchanged and is reported on a `!` line with `failed=1`. Step 4 does not sync that checkout.. Tests: `.bkit/core/engine/audits/repo/rotate-gh-token.integration.test.ts` `bkit-rotate-gh-token.sh > leaves a git-tracked sibling .bkit/.env unchanged` fails on the tracked file's `BKIT_GH_TOKEN` line holding the stubbed new token after a run (stubbed `pbpaste`, `curl` and `pbcopy` on `PATH`, temp `--root`)

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1041
```
