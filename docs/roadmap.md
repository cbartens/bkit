# Roadmap

> [!CAUTION]
> **Purpose:** Phase board of every bkit feature, projected from `.bkit/issues.jsonl`, plus the best-next-step analysis and your notes.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit the parts that are yours.
> - Text above the first marker and the `## Notes` blocks are yours; bkit never overwrites them.
> - Everything between the `bkit:roadmap-status` markers is generated: `bkit roadmap fold` rewrites it on every run, so a hand edit there is lost. Append to `.bkit/issues.jsonl` instead.
> - Everything between the `bkit:roadmap-analysis` markers belongs to `@bkit-utility-update-roadmap`, which rewrites it on every run.

<!-- bkit:roadmap-notes-pre start -->
## Notes

Apply [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) when ranking or moving tracker work.
<!-- bkit:roadmap-notes-pre end -->

<!-- bkit:roadmap-status start -->
> Generated tables — do not hand-edit the `bkit` tables; append to `.bkit/issues.jsonl` instead (an `ABANDONED` row hides a FID from every section). `## Notes` blocks are yours and are never overwritten. Everything above the first marker is also yours. notes-post is last. Analysis list length: `package.json` key `bkit.prompts.roadmapNext` (positive integer; absent or invalid → 25).

> Related utilities, run on demand: `@bkit-utility-update-roadmap` ranks the next best items in `docs/roadmap.md`; `@bkit-utility-update-tracker` brings tracker issues in line with the tracker rules; `@bkit-utility-update-deferrals` and `@bkit-utility-update-failures` close ledger rows the code already resolved; `@bkit-utility-update-decisions`, `@bkit-utility-update-knowledge` and `@bkit-utility-update-documentation` correct ledgers and docs the code has since contradicted.

## bkit

_(refreshed 2027-01-01T23:07:29Z)_

### Design

<!-- prettier-ignore -->
| FID | Title | Last-transition (ts) |
| --- | --- | --- |
| 1005-workflows-close-pull | Feature 1005-workflows-close-pull reached DESIGNED after design close. | 1797464522304 |
| 1301-warn-hand-manager | Feature 1301-warn-hand-manager reached DESIGNED after design close. | 1798348473743 |
| 254-add-pi-dev | 254-add-pi-dev | 1794046179322 |
| 260-milestone-orchestrator-autonomous | 260-milestone-orchestrator-autonomous | 1795084825933 |
| 764-map-each-five | 764-map-each-five | 1793669052601 |
| 80-audit-workflow | 80-audit-workflow | 1785311294164 |
| 924-every-workflow-land | 924-every-workflow-land | 1794553962276 |

### Plan

<!-- prettier-ignore -->
| FID | Title | Last-transition (ts) |
| --- | --- | --- |
| 1156-update-step-engine | Feature 1156-update-step-engine reached PLANNED after plan close. | 1797462631040 |
| 1168-stop-copying-docs | Feature 1168-stop-copying-docs reached PLANNED after plan close. | 1797461971726 |
| 504-example-project | 504-example-project | 1791870640742 |
| 546-knowledge-store-ledger | 546-knowledge-store-ledger | 1793687664562 |
| 651-sops-env-backup | 651-sops-env-backup | 1792633642892 |
| 803-close-codex-opencode | 803-close-codex-opencode | 1794355498634 |
| 836-record-host-model | 836-record-host-model | 1793671481372 |
| 887-review-doc-starters | 887-review-doc-starters | 1794617898860 |
| 894-show-progress-line | 894-show-progress-line | 1794294803514 |
| 895-one-question-format | 895-one-question-format | 1794222208628 |

### Build

<!-- prettier-ignore -->
| FID | Title | Last-transition (ts) |
| --- | --- | --- |
| 1000-build-one-engine | Feature 1000-build-one-engine reached BUILT after build close. | 1798384023058 |
| 1002-build-one-planned | 1002-build-one-planned | 1796127785025 |
| 1003-ship-merge-gate | Feature 1003-ship-merge-gate reached BUILT after build close. | 1798700242976 |
| 1006-make-shell-hooks | Feature 1006-make-shell-hooks reached BUILT after build close. | 1796263464774 |
| 1008-plan-design-owner | 1008-plan-design-owner | 1795009591204 |
| 1015-completeness-audit-flags | Feature 1015-completeness-audit-flags reached BUILT after build close. | 1798744533620 |
| 1016-three-prompt-engine | 1016-three-prompt-engine | 1795699920268 |
| 1018-subagent-commits-makes | 1018-subagent-commits-makes | 1794994522115 |
| 1019-git-rules-shell | Feature 1019-git-rules-shell reached BUILT after build close. | 1796172699102 |
| 1020-two-small-check | 1020-two-small-check | 1794962637613 |
| 1028-gate-fails-workflow | 1028-gate-fails-workflow | 1794967440896 |
| 1030-later-scope-passing | 1030-later-scope-passing | 1794972956727 |
| 1031-pre-push-refuses | 1031-pre-push-refuses | 1795085318006 |
| 1032-verbose-ci-head | 1032-verbose-ci-head | 1795152243724 |
| 1035-ledger-commit-outbox | 1035-ledger-commit-outbox | 1795003365889 |
| 1036-build-resume-commits | 1036-build-resume-commits | 1795164287838 |
| 1038-retry-failed-gate | 1038-retry-failed-gate | 1795690077292 |
| 1039-ledger-query-status | 1039-ledger-query-status | 1794984068525 |
| 1041-host-neutral-install | Feature 1041-host-neutral-install reached BUILT after build close. | 1797741903405 |
| 1042-ship-s-pr | 1042-ship-s-pr | 1795145667439 |
| 1046-measure-idle-time | Feature 1046-measure-idle-time reached BUILT after build close. | 1797836124556 |
| 1048-pre-push-dist | 1048-pre-push-dist | 1795072108927 |
| 1050-host-made-worktrees | 1050-host-made-worktrees | 1795081458715 |
| 1051-build-code-step | 1051-build-code-step | 1795136027376 |
| 1052-helper-timers-build | Feature 1052-helper-timers-build reached BUILT after build close. | 1796170022358 |
| 1053-upgrade-leaves-stale | 1053-upgrade-leaves-stale | 1795011926108 |
| 1054-plan-review-use | 1054-plan-review-use | 1795605987335 |
| 1055-worktree-removal-says | 1055-worktree-removal-says | 1795006893761 |
| 1056-finish-derived-artifact | 1056-finish-derived-artifact | 1795606808880 |
| 1057-ledger-commit-leftovers | Feature 1057-ledger-commit-leftovers reached BUILT after build close. | 1796133854453 |
| 1058-cleanup-check-reads | 1058-cleanup-check-reads | 1795066034776 |
| 1061-takeover-unbuilt-planned | 1061-takeover-unbuilt-planned | 1795052683803 |
| 1062-code-step-re | Feature 1062-code-step-re reached BUILT after build close. | 1796194241427 |
| 1063-fix-loop-pause | 1063-fix-loop-pause | 1795064387258 |
| 1079-feature-ship-opt | Feature 1079-feature-ship-opt reached BUILT after build close. | 1796298937571 |
| 1102-ledgers-summaries-good | 1102-ledgers-summaries-good | 1796119568059 |
| 1103-shell-cancellation-test | 1103-shell-cancellation-test | 1796113973865 |
| 1104-ship-conflict-failure | Feature 1104-ship-conflict-failure reached BUILT after build close. | 1796175244792 |
| 1117-retire-stale-antigravity | 1117-retire-stale-antigravity | 1795955478002 |
| 1118-fix-antigravity-readguard | 1118-fix-antigravity-readguard | 1795951794447 |
| 1119-fix-antigravity-skill | 1119-fix-antigravity-skill | 1795955439717 |
| 1120-add-bkit-antigravity | 1120-add-bkit-antigravity | 1795961343464 |
| 1121-enable-tracker-advisories | Feature 1121-enable-tracker-advisories reached BUILT after build close. | 1797605258490 |
| 1122-support-antigravity-jsonl | 1122-support-antigravity-jsonl | 1795976483019 |
| 1123-align-mcp-tool | 1123-align-mcp-tool | 1796016924773 |
| 1127-build-agents-read | Feature 1127-build-agents-read reached BUILT after build close. | 1798330646414 |
| 1135-keep-next-labels | Feature 1135-keep-next-labels reached BUILT after build close. | 1796906605513 |
| 1137-orchestrators-settle-open | Feature 1137-orchestrators-settle-open reached BUILT after build close. | 1797464133435 |
| 1143-guard-refuse-instead | Feature 1143-guard-refuse-instead reached BUILT after build close. | 1798120054787 |
| 1148-local-build-quality | Feature 1148-local-build-quality reached BUILT after build close. | 1796859903682 |
| 1151-rules-say-workflow | Feature 1151-rules-say-workflow reached BUILT after build close. | 1796389535166 |
| 1153-may-answer-each | Feature 1153-may-answer-each reached BUILT after build close. | 1797469793574 |
| 1155-ask-owner-change | Feature 1155-ask-owner-change reached BUILT after build close. | 1798529430038 |
| 1157-challenge-merge-drops | Feature 1157-challenge-merge-drops reached BUILT after build close. | 1796803984389 |
| 1169-cut-hardening-stops | Feature 1169-cut-hardening-stops reached BUILT after build close. | 1796716301996 |
| 1171-use-each-host | Feature 1171-use-each-host reached BUILT after build close. | 1796619283249 |
| 1172-word-agent-instructions | Feature 1172-word-agent-instructions reached BUILT after build close. | 1796564364104 |
| 1173-skip-gateguard-checklists | Feature 1173-skip-gateguard-checklists reached BUILT after build close. | 1796545004401 |
| 1177-build-challenge-judge | Feature 1177-build-challenge-judge reached BUILT after build close. | 1796625737126 |
| 1178-plans-carry-issue | Feature 1178-plans-carry-issue reached BUILT after build close. | 1796617261731 |
| 1180-rules-one-decision | Feature 1180-rules-one-decision reached BUILT after build close. | 1797051009666 |
| 1188-engine-enforce-manager | Feature 1188-engine-enforce-manager reached BUILT after build close. | 1797457100307 |
| 1192-feature-fix-loops | Feature 1192-feature-fix-loops reached BUILT after build close. | 1798516240043 |
| 1197-task-groups-fail | Feature 1197-task-groups-fail reached BUILT after build close. | 1798390742218 |
| 1214-build-recording-fix | Feature 1214-build-recording-fix reached BUILT after build close. | 1797235941507 |
| 1215-verifiers-flag-owner | Feature 1215-verifiers-flag-owner reached BUILT after build close. | 1797247950633 |
| 1216-holistic-fix-edits | Feature 1216-holistic-fix-edits reached BUILT after build close. | 1797258372098 |
| 1225-test-commands-enforce | Feature 1225-test-commands-enforce reached BUILT after build close. | 1797327605565 |
| 1234-owner-answer-chat | Feature 1234-owner-answer-chat reached BUILT after build close. | 1798030505070 |
| 1236-build-verify-narrower | Feature 1236-build-verify-narrower reached BUILT after build close. | 1798391460988 |
| 1237-shared-findings-engine | Feature 1237-shared-findings-engine reached BUILT after build close. | 1797359797142 |
| 1238-plan-design-reviews | Feature 1238-plan-design-reviews reached BUILT after build close. | 1797607282100 |
| 1240-chat-compaction-recommendation | Feature 1240-chat-compaction-recommendation reached BUILT after build close. | 1797357357013 |
| 1257-feature-unblock-bkit | Feature 1257-feature-unblock-bkit reached BUILT after build close. | 1797432092619 |
| 1272-use-evidence-summaries | Feature 1272-use-evidence-summaries reached BUILT after build close. | 1798597147718 |
| 1282-smooth-run-settings | Feature 1282-smooth-run-settings reached BUILT after build close. | 1798844849793 |
| 1286-build-rebuilt-issue | Feature 1286-build-rebuilt-issue reached BUILT after build close. | 1797752587231 |
| 1288-opencode-v2-plugins | Feature 1288-opencode-v2-plugins reached BUILT after build close. | 1797907399946 |
| 1289-cursor-ignores-bkit | Feature 1289-cursor-ignores-bkit reached BUILT after build close. | 1798208247890 |
| 1300-manager-s-answer | Feature 1300-manager-s-answer reached BUILT after build close. | 1798296249490 |
| 1303-show-owner-answer | Feature 1303-show-owner-answer reached BUILT after build close. | 1798839582596 |
| 1308-serena-lookups-fail | Feature 1308-serena-lookups-fail reached BUILT after build close. | 1798451933015 |
| 1314-count-plan-fix | Feature 1314-count-plan-fix reached BUILT after build close. | 1798353768931 |
| 1316-build-takeover-gaps | Feature 1316-build-takeover-gaps reached BUILT after build close. | 1798731653191 |
| 1318-protect-github-token | Feature 1318-protect-github-token reached BUILT after build close. | 1798584081652 |
| 1320-set-node-floor | Feature 1320-set-node-floor reached BUILT after build close. | 1798587406293 |
| 1321-commit-lint-staged | Feature 1321-commit-lint-staged reached BUILT after build close. | 1798644614032 |
| 1334-owner-waits-idle | Feature 1334-owner-waits-idle reached BUILT after build close. | 1798667288510 |
| 1358-record-owner-answers | Feature 1358-record-owner-answers reached BUILT after build close. | 1798382458670 |
| 1360-manager-approve-edits | Feature 1360-manager-approve-edits reached BUILT after build close. | 1798470965147 |
| 1367-worktree-setup-fails | Feature 1367-worktree-setup-fails reached BUILT after build close. | 1798596701580 |
| 1370-managed-run-history | Feature 1370-managed-run-history reached BUILT after build close. | 1798458260092 |
| 1374-put-failed-run | Feature 1374-put-failed-run reached BUILT after build close. | 1798763727648 |
| 1376-manager-answers | Feature 1376-manager-answers reached BUILT after build close. | 1798647137885 |
| 1383-plans-prune | Feature 1383-plans-prune reached BUILT after build close. | 1798623518410 |
| 1395-git-calls-without | Feature 1395-git-calls-without reached BUILT after build close. | 1798605360937 |
| 1401-helpers-stall-recover | Feature 1401-helpers-stall-recover reached BUILT after build close. | 1798826164259 |
| 1425-manager-rerun-recorded | Feature 1425-manager-rerun-recorded reached BUILT after build close. | 1798818048410 |
| 1435-close-remaining-gaps | Feature 1435-close-remaining-gaps reached BUILT after build close. | 1798738757649 |
| 650-workflows-prompt-alone | 650-workflows-prompt-alone | 1792720143991 |
| 688-stats-run-tokens | Feature 688-stats-run-tokens reached BUILT after build close. | 1797721086060 |
| 787-show-authoring-rules | Feature 787-show-authoring-rules reached BUILT after build close. | 1797670473132 |
| 793-search-ledger-rows | Feature 793-search-ledger-rows reached BUILT after build close. | 1798650312239 |
| 811-publish-dev-refused | 811-publish-dev-refused | 1794974015158 |
| 812-keep-steps-placeholder | 812-keep-steps-placeholder | 1795002443754 |
| 819-build-pre-commit | 819-build-pre-commit | 1794987291593 |
| 849-keep-local-dev | Feature 849-keep-local-dev reached BUILT after build close. | 1798685409619 |
| 860-move-deterministic-bookkeeping | 860-move-deterministic-bookkeeping | 1794438325395 |
| 864-move-project-docs | 864-move-project-docs | 1794355539739 |
| 885-necessity-simplicity-across | Feature 885-necessity-simplicity-across reached BUILT after build close. | 1797148545819 |
| 891-build-gate-stuck | 891-build-gate-stuck | 1794381380980 |
| 901-challenge-merge-breaks | 901-challenge-merge-breaks | 1794380576794 |
| 902-show-every-choice | Feature 902-show-every-choice reached BUILT after build close. | 1796307424117 |
| 907-fix-loops-drop | Feature 907-fix-loops-drop reached BUILT after build close. | 1797408383867 |
| 909-build-ignores-plan | Feature 909-build-ignores-plan reached BUILT after build close. | 1797426958686 |
| 914-build-planned-test | 914-build-planned-test | 1794815291907 |
| 918-ad-hoc-agent | 918-ad-hoc-agent | 1794476513474 |
| 919-worktree-setup-tries | 919-worktree-setup-tries | 1794997902102 |
| 947-compaction-agents-skip | Feature 947-compaction-agents-skip reached BUILT after build close. | 1796203718464 |
| 952-stats-split-build | Feature 952-stats-split-build reached BUILT after build close. | 1797412679748 |
| 958-agents-orchestrator-write | 958-agents-orchestrator-write | 1795096572680 |
| 985-install-settings-merge | Feature 985-install-settings-merge reached BUILT after build close. | 1797805469911 |
| 992-ledger-commands-six | 992-ledger-commands-six | 1794952547396 |
| 994-build-cannot-start | 994-build-cannot-start | 1795100423603 |

### Debug

_(none)_

### Shipped _(last 10)_

<!-- prettier-ignore -->
| FID | Title | Last-transition (ts) |
| --- | --- | --- |
| 1129-tighten-design-plan | 1129-tighten-design-plan | 1796087274025 |
| 1011-rules-ship-project | 1011-rules-ship-project | 1794893226286 |
| 957-workflows-skip-re | 957-workflows-skip-re | 1794774301354 |
| 921-tests-lock-default | 921-tests-lock-default | 1794772838726 |
| 951-build-repeat-whole | 951-build-repeat-whole | 1794738945847 |
| 814-local-test-limits | 814-local-test-limits | 1794736903637 |
| 923-pre-push-block | 923-pre-push-block | 1794689727505 |
| 920-build-agents-run | 920-build-agents-run | 1794637457684 |
| 917-docs-node-test | 917-docs-node-test | 1794615636061 |
| 915-min-push-ignores | 915-min-push-ignores | 1794610198037 |
<!-- bkit:roadmap-status end -->

<!-- bkit:roadmap-analysis start -->
_Analysis refreshed 2026-10-14. Board fold 2026-10-14T03:52:45Z. Inputs: in-flight FIDs `504-example-project` (Plan) and `80-audit-workflow` (Design); 81 open deferrals and 8 open failures, none above `MEDIUM`; 59 open tracker issues across 7 milestones; 3 audit reports for 33 templates, leaving 32 audits due. Tracker reads ran through the `gh` CLI fallback because the GitHub MCP tools are absent from this host — the same silent-empty class as failure `github-mcp-search-issues-silently-returns-zero-private-repo`._

## Next Containers

- **Milestone — #7 Audits & Maintenance** (26 open). Relevant children startable now: #345 failures triage, #344 deferrals triage, #477 security audit, #494 agent audit, #481 flake triage, #483 repo audit, #482 dependency triage, #466 issue prioritisation, #343 consumer harvesting. Priority: largest open cluster; 30 of 33 audit templates have never run over a repo carrying 81 open deferrals and 8 open failures.
- **Umbrella — #402 Audit engine: orchestrator, conditional lenses, contracts** (`bkit:design`). Relevant children: A1 (conditional-lens keystone) first, then A2, A3, A4, A5, A6, A7; the `402-*` deferrals ride along. Priority: the engine gates every audit run; its design PASSed 2026-05-31 and needs the Pass-4 contract refresh named in its body before `/bkit-plan`.

## Next Items

1. **Build `504-example-project`** (board FID at Plan). The plan carries PASS plus scope checks, so build starts now; build's convert step rewrites it into task blocks. It lands the demo and the workflow benchmark, and launch items #505 and #535 rest on it. `/bkit-build`. opus tier.
2. **Plan `80-audit-workflow`** (board FID at Design). Design closed as DESIGNED. Run the Pass-4 contract refresh from #402 first (`.agents/` to `.bkit/`, `status.json` to `status.jsonl`, the A1-A7 re-cut, version target), then plan. It unblocks all 32 due audits. `/bkit-plan`. opus tier.
3. **Fix failure `steps-placeholder-gate-false-positive-on-derived-issue-dump`** (`MEDIUM`, tooling). The `steps finish` placeholder gate fires on the derived `related-issues.md` dump, and it fired inside the active 504 cycle. Bounded fix: exempt `--optional-artifact` context dumps from the placeholder scan. `/bkit-debug`. sonnet tier.
4. **Close the MCP tracker-read gap** — failure `github-mcp-search-issues-silently-returns-zero-private-repo` (`TRIAGED`, `MEDIUM`) plus deferrals `tracker-read-path-corroboration-outside-mcp-private-repo` and `shell-native-mcp-cli-bridge-real-exit-codes`. A clean `0` from an MCP read passes as authoritative, which drops related-issue context from every private-repo design. `/bkit-build`. opus tier.
5. **Audit `bkit-audit-agents`** (#494) — never run, monthly cadence. It covers the permission, hook and tool-server surface across all five hosts, which is where the open security deferrals sit. `@bkit-audit-generate`. opus tier.
6. **Audit `bkit-audit-security`** (#477) — never run, monthly cadence. Auth, secrets, validation and the untrusted-content boundary. `@bkit-audit-generate`. opus tier.
7. **Audit `bkit-audit-failures`** (#345) — never run. It re-verifies the 8 open failure entities, four of them `MEDIUM`. `@bkit-audit-generate`. opus tier.
8. **Fix failure `ship-cloud-failure-path-after-merge-has-no-publish-channel`** (`MEDIUM`). A ship Failure Path entered after the merge has no publish channel on a cloud runtime, so FAILED bookkeeping can land nowhere. `/bkit-debug`. sonnet tier.
9. **Add the ledger-integrity validators** — failure `telemetry-validate-does-not-enforce-ts-mint-or-duplicate-line-invariants` (`MEDIUM`) plus `block-locality-audit-quote-mask-pairs-comment-apostrophe-across-lines` (`LOW`). Both are bounded validator and selector fixes that stop silent ledger and audit drift. `/bkit-build`. sonnet tier.
10. **Fix the flake and timeout cluster** — failures `install-upgrade-integration-tests-flake-on-default-5s-timeout` (`MEDIUM`), `subprocess-integration-tests-time-out-at-5000ms-under-high-load` (`LOW`) and `release-workflow-tarball-test-intermittent-under-full-suite` (`LOW`). One root cause: default 5s / 10s hook timeouts under load. `/bkit-debug`. sonnet tier.
11. **Settle the host egress and permission allowlist cluster** — the eight `381-*` deferrals (`381-opencode-bash-grants-never-revoked`, `381-opencode-curl-glob-substring-bypass`, `381-webfetch-grants-survive-uninstall-after-seed-emptied`, `381-provider-registry-key-mirror-consolidation`, `381-cloud-allowlist-staleness-detector`, `381-upgrade-does-not-write-advisories-artifact`, `381-unified-runtime-allowlist-artifact-all-hosts`, `381-cursor-hook-ask-rate-signal`), plus `opencode-has-no-script-hook-so-two-gates-are-inexpressible-there` and `codex-read-tier-gates-not-wired-file-read-tool-name-unverified`. Host security posture needs one design before code. `/bkit-design`. opus tier.
12. **Repair the run-boundary accounting** — deferrals `58-status-jsonl-run-boundary-keys-on-last-run-overall` (`MEDIUM`, correctness), `58-debug-run-tests-parentsha-advances-only-transitively` and `58-counter-row-countername-value-pairing-unverified`. An interleaved debug run can reset a resuming build attempt budget. `/bkit-build`. sonnet tier.
13. **Verify the host close paths live** — deferrals `341-live-run-verification-mode-1-and-mode-3` (`MEDIUM`) and `384-mode-3-bookkeeping-e2e-deferred-to-341-live-run` (`TRIAGED`). No real design or plan close has run on a laptop (mode 1) or a cloud session (mode 3) since the close path changed. `/bkit-build`. sonnet tier.
14. **Extend and promote the status-hole detector** — deferral `442-status-hole-detector-beyond-ship` (`MEDIUM`) plus `384-promote-status-hole-detector-from-advisory-to-gate`. Today the detector covers ship as an advisory only. `/bkit-build`. sonnet tier.
15. **Define a per-workflow rollback path** — deferral `per-workflow-rollback-path-for-shipped-bkit-workflow-changes` (`MEDIUM`). Consumers pin `@cbartens/bkit` and hold no per-workflow revert. `/bkit-design`. opus tier.
16. **Restore the main-branch cloud trigger** — deferral `363-main-branch-trigger-excluded-reversal` (`MEDIUM`). The current filter drops `main`, a reversal of the #363 decision. `/bkit-build`. sonnet tier.
17. **Adopt release-PR mirror mode in bkit CI** — deferral `528-release-pr-mirror-not-adopted-in-bkit-own-ci` (`MEDIUM`). A promotion PR can reuse the dev push run. `/bkit-build`. sonnet tier.
18. **Settle bkit-cloud concurrency** — deferrals `397-dual-agent-same-run-double-ship-when-both-secrets-set` (`MEDIUM`) and `397-ship-lane-reconciler-for-depth-1-queue-eviction` (`MEDIUM`), with tracker #397. Two set secrets launch two agents against one PR. `/bkit-design`. opus tier.
19. **Unify the PR-based phase close** — deferral `uniform-pr-based-phase-close-all-runtimes` (`TRIAGED`, `MEDIUM`). Close behaviour still differs by runtime. `/bkit-design`. opus tier.
20. **Bring repo protection and tracker hygiene to parity** — deferrals `pending-enable-main-branch-protection-ruleset-on-cbartens-bkit` (`MEDIUM`) and `384-required-status-checks-on-dev-via-bkit-protect-main` (`MEDIUM`), plus `create-security-github-label-for-injection-hardening`. `/bkit-build` for the protection work; the label takes `/bkit-build`. sonnet tier.
21. **Write the hand-authored-agent threat model** — deferral `untrusted-input-threat-model-hand-authored-utility-agents` (`MEDIUM`). The #342 hardening covers workflow agents; utility agents hold no model. `/bkit-design`. opus tier.
22. **Pin the capability-register determinism** — deferral `444-capability-register-gate-ubuntu-determinism` (`MEDIUM`) plus `444-capability-register-pr-time-enforcement`. The macOS-built register needs a Linux comparison before the gate blocks. `/bkit-build`. sonnet tier.
23. **Amend the workflow scaffold follow-ons** — six `442-*` deferrals: build-challenge width, unconditional `build-plan-current`, debug and ship step counts, the scale dial, the design ideate predicates and the plan-template fallback; `442-plan-complexity-check-predicate` names a plan step that does not exist and closes. `/bkit-build`. sonnet tier.
24. **Land the workflow-optimisation trackers** — #546 Knowledge store ledger upgrade and #543 bkit tips at workflow close. Both change workflow surfaces. `/bkit-design`. opus tier.
25. **Drain the legacy install and upgrade backlog** — the 15 `pending-*` deferrals (factory reset, three-way merge UI, staging primitives, router dead-letter retry, bar-155 items, Cursor schema, upgrade prune flag, decoration removal, CI lint guard, Renovate local json5, script naming, soak cap, per-PR opt-in, bkitignore drift). `/bkit-build`. sonnet tier.

## Groupings

- **504 cycle** — item 1 with the nine `504-*` follow-ons (before-vs-after, local diff, replay viewer, your-repo report, additional apps, how-this-was-built, second example, time saved, external suite) and `504-install-advisory-when-tracker-is-none`. One plan owns the fixture, so the follow-ons ship or defer as a set.
- **Audit engine** — item 2 with the six `402-*` deferrals and `conditional-lens-vocabulary-alignment-across-workflow-and-audit`. Items 5, 6 and 7 run on the same `@bkit-audit-generate` pipeline and share one report month, so they batch.
- **Security boundary** — items 4, 11, 20 and 21. Tracker reads, host permissions, repo protection and the utility-agent threat model form one surface; one design settles 11 and 21.
- **Bookkeeping integrity** — items 3, 8, 9, 12 and 14. All five read or write `status.jsonl` and the ledgers; land them together to keep the fold consistent.
- **Cloud dispatch and close** — items 16, 17, 18 and 19. The bkit-cloud trigger, promotion mirror, ship lock and phase close share one code path.
- **Infra hygiene** — items 20, 22 and 25. Branch rules, the capability register and the `pending-*` backlog all touch CI or the install surface.
<!-- bkit:roadmap-analysis end -->

<!-- bkit:roadmap-notes-post start -->
## Notes

_(end of the board — yours, never overwritten)_
<!-- bkit:roadmap-notes-post end -->
