# Capabilities

> [!CAUTION]
> **Purpose:** One row per capability, with its owner module, the literal marker that finds every use of it, and whether anything bypasses the owner.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § Docs when you edit this file.
> - `pnpm bkit:graph:rollup` and `pnpm bkit:graph:refresh` rewrite everything between the `graphify:start` and `graphify:end` marker lines. Never edit between them, and keep exactly one of each.
> - The source of truth is `scripts/graphify/bkit-graph-drift-rules.json`. Each status is derived from the tree, never typed in.
> - To add a capability, add a rule there: capability, lane, owner module and one literal marker.
> - Markers are literal, never regex. A regex metacharacter in a marker matches nothing, and the row then reads as a clean result.
> - Match the mechanism, not the name, because a marker such as `createClient(` misses an owner that imports it under another name.
> - Optional `scope`: path prefixes that narrow the tree scanned, for a marker that means different things per package.
> - Optional `surface`: `product` (default), `tests` or `all`. `tests` is every `e2e/` folder and every `.test.` or `.spec.` file, and `product` is every other file.
> - Optional `budgets`: the exact non-owner site count allowed per scope prefix. Measured = declared → `budgeted`.
> - The generator reads the Overrides block before it writes. A malformed block aborts the run.
>
> **Not here:** The purpose-based view of responsibilities goes in `docs/areas.md`. Implementation boundaries and deployment topology go in `docs/architecture.md`. Issue state stays in the tracker.
>
> **Update when:** A rule in `scripts/graphify/bkit-graph-drift-rules.json` is added, changed or removed, or a code change moves a status. Run `pnpm bkit:graph:refresh` in the same change.

<!-- graphify:start -->

## Reading the register

- Built from `scripts/graphify/bkit-graph-drift-rules.json`. Every status derived from live source, never typed.
- A budget is not a shrug, because the row leaves `budgeted` and its Budget cell reads `over` or `stale` when the count moves either way, and a site landing outside every declared prefix reads as over budget.
- Test code is in `graph.json` on purpose (`.graphifyignore`) and out of every diagram here by rule (`is_test_code` in `bkit-graphify-rollup.py`): test folders, `.test.` / `.spec.` files, test-runner config. `hide_nodes` in the Overrides block is diagram-only too, for whatever else a picture should not draw.
- Status computed: no owner → `split`; owner absent → `gap`; owner present, others use marker → `bypassed`; else `one`. A `split|bypassed` at budget → `budgeted`.
- Externals: `scripts/graphify/bkit-graph-external-rules.json` — `sdk` · `hosts` · `env`. SDK and url = `split`.
- Import-time scan: `scripts/graphify/bkit-graph-eager-rules.json` lists only what is pure. Unclassified = reported.
- That scan reads source, not the graph, because module-level initialiser calls are the one construct graphify drops.
- Nothing discovers an SDK itself; find gaps by listing non-workspace deps.
- Box colour = the top-level group it sits in; a box in no group is grey. With one top-level group, that group is grey and each box has its own colour.
- Arrows are grey; a thicker arrow carries more links.
- A flagged box counts its open and budgeted findings; the Register table names them.
- A part that calls nothing in the chart and that at least a quarter of the other boxes call (four at least) has its arrows left out and counts its callers.
- Drift = thick dashed red border + a faint red box for all four. No ranking: each scan proves a shape, never an intent.
- `budgeted` = solid amber border + a faint amber box. Still drawn, because a declared bypass is still a bypass, but it is settled, not an open question.
- Which status is which: `split` fine dash · `bypassed` long dash · `dead` even dash · `gap` dotted · `budgeted` no dash.
- A fetched URL is a STRING, never an edge, because the reachability scan (§ Unreachable API calls) is the only check that sees it.
- Table rescanned every run, never stale.
- Detail-level module graph → `pnpm bkit:graph`. This doc is the altitude above that: capabilities, not files.

## Status Vocabulary

The first four are warnings, not verdicts, and they share one red in the diagrams. Any
of them can turn out to be deliberate, because the scans prove a shape, never an intent.

`budgeted` is what one of those four becomes once somebody has decided. The rule declares
the exact number of non-owner sites allowed per scope prefix, and its `note` says why that
number is not zero. The moment the count moves in either direction — too many (a copy
appeared) or too few (the budget is stale) — the row leaves `budgeted`, its Budget cell
reads `over` or `stale`, and `pnpm bkit:graph:check` fails until the register is refreshed.
That is why the status can be quieter without being a place to hide work.

It still gets a box in the diagrams, drawn solid and amber rather than dashed and red. A
budgeted bypass is still a bypass; the different drawing stops the picture asking the
same question of it every sweep. Drawn identically, an unbounded marker (18 of 19) and a
marker that is exactly at its declared count — whose note says the copies are probes and
the budget is not meant to reach zero — would make each pass rediscover the settled rows
and re-read the notes to dismiss them.

<!-- prettier-ignore -->
| Status | Meaning | Action |
| --- | --- | --- |
| `split` | Two or more competing implementations, no single owner | Centralise; file an issue. Or budget it, with the reason in `note` |
| `bypassed` | Owner exists, some callers skip it | Repoint the bypasses. Or budget them, with the reason in `note` |
| `dead` | A client fetches a path nothing serves. A WARNING, though some are deliberate | Check the call site, then delete the call or serve the path |
| `gap` | Designed, not built. No owner yet | Name the owner BEFORE the first caller |
| `budgeted` | A `split` or `bypassed` whose site count is declared, guarded and currently met | None — the CI guard owns it. Lower the budget when a site goes |
| `one` | One implementation, every caller routes through it | None — keep it that way |

## Register

3 capabilities: 1 `bypassed` · 2 `one`.

<!-- prettier-ignore -->
| Lane | Capability | Owner | Marker | Surface | Status | Bypasses | Budget | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Providers | Cursor API access | `.bkit/core/engine/shared/egress.ts` | `api.cursor.com` | `product` | `bypassed` | 1 of 2 | — |  |
| Install | Managed-version marker | `.bkit/core/engine/install/version-file.ts` | `do not edit; run` | `product` | `one` | 0 of 1 | — |  |
| Install | Tracker block substitution | `.bkit/core/engine/render/trackers.ts` | `bkit:tracker` | `product` | `one` | 0 of 1 | — |  |

## Unreachable API calls

Not scanned; run the rollup with `--reachability`.

## Import-time side effects

18 module-scope side effects in 9 of 143 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.

<!-- prettier-ignore -->
| File | Evaluates at import | Downstream files | of which tests |
| --- | --- | --- | --- |
| `.bkit/core/engine/shared/text.ts` | `Symbol` | 283 | 174 |
| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 263 | 164 |
| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 263 | 164 |
| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 263 | 164 |
| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 263 | 164 |
| `.bkit/core/engine/commands/workflow/decisions.ts` | `HOOK_CASE_DIR.replace` | 263 | 164 |
| `.bkit/core/engine/commands/workflow/tests.ts` | `Buffer.from` | 263 | 164 |
| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 263 | 164 |

1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.

## User-facing routes → backend capabilities

No route layer: the surface scan found nothing to draw.

## Architecture — packages

Grouped by the folder tree, not by a clustering algorithm. Edge labels are the number of
underlying symbol edges. Drift status is painted onto the owning module.

To view online, paste only the lines inside the block below — not the fence lines — into [mermaid.live](https://mermaid.live/).

```mermaid
---
config:
  layout: elk
  themeCSS: "marker { overflow: visible; } marker path { transform: scale(1.8); transform-origin: 5px 5px; }"
  flowchart:
    useMaxWidth: false
---
flowchart LR
  %% Generated by bkit-graphify-rollup.py — do not edit
  subgraph gn_bkit_core_engine[".bkit/core/engine"]
    n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
    n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
    n_bkit_core_engine_commands["commands<br/>3269 symbols · 69 files"]
    n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
    n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
    n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
    n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
    n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
  end
  subgraph gnscripts["scripts"]
    nscripts_ci["ci<br/>53 symbols · 7 files"]
    nscripts_gate["gate<br/>103 symbols · 4 files"]
    nscripts_harvest["harvest<br/>178 symbols · 4 files"]
  end
  n_bkit_core_engine_commands -->|729| n_bkit_core_engine_ledgers
  n_bkit_core_engine_commands -->|634| n_bkit_core_engine_shared
  n_bkit_core_engine_commands -->|275| n_bkit_core_engine_install
  n_bkit_core_engine_install -->|213| n_bkit_core_engine_shared
  n_bkit_core_engine_checks -->|175| n_bkit_core_engine_shared
  n_bkit_core_engine_checks -->|110| n_bkit_core_engine_install
  n_bkit_core_engine_commands -->|109| n_bkit_core_engine_checks
  n_bkit_core_engine_commands -->|78| n_bkit_core_engine_render
  n_bkit_core_engine_install -->|78| n_bkit_core_engine_render
  n_bkit_core_engine_install -->|36| n_bkit_core_engine_checks
  n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
  n_bkit_core_engine_ledgers -->|24| n_bkit_core_engine_shared
  nscripts_harvest -->|20| n_bkit_core_engine_commands
  nscripts_harvest -->|19| n_bkit_core_engine_shared
  n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
  n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
  n_bkit_core_engine_render -->|15| n_bkit_core_engine_shared
  n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
  n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
  nscripts_harvest -->|14| n_bkit_core_engine_ledgers
  n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
  n_bkit_core_engine_tools -->|11| n_bkit_core_engine_install
  n_bkit_core_engine_install -->|10| n_bkit_core_engine_cli
  nscripts_gate -->|8| nscripts_ci
  n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install
  n_bkit_core_engine_render -->|7| n_bkit_core_engine_install
  n_bkit_core_engine_checks -->|6| n_bkit_core_engine_render
  n_bkit_core_engine_cli -->|6| n_bkit_core_engine_shared
  style gn_bkit_core_engine fill:#1a7f370a,stroke:#1a7f37,stroke-width:2px
  style gnscripts fill:#0a7b830a,stroke:#0a7b83,stroke-width:2px
  style n_bkit_core_engine_checks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_cli stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_ledgers stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_render stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_shared stroke:#cf222e,stroke-width:4px,stroke-dasharray:8 4,fill:#cf222e26
  style n_bkit_core_engine_tools stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style nscripts_ci stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style nscripts_gate stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style nscripts_harvest stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  linkStyle 0 stroke:#59636e,stroke-width:6px
  linkStyle 1 stroke:#59636e,stroke-width:6px
  linkStyle 2 stroke:#59636e,stroke-width:6px
  linkStyle 3 stroke:#59636e,stroke-width:6px
  linkStyle 4 stroke:#59636e,stroke-width:6px
  linkStyle 5 stroke:#59636e,stroke-width:6px
  linkStyle 6 stroke:#59636e,stroke-width:6px
  linkStyle 7 stroke:#59636e,stroke-width:6px
  linkStyle 8 stroke:#59636e,stroke-width:6px
  linkStyle 9 stroke:#59636e,stroke-width:6px
  linkStyle 10 stroke:#59636eb3,stroke-width:3px
  linkStyle 11 stroke:#59636eb3,stroke-width:3px
  linkStyle 12 stroke:#59636eb3,stroke-width:3px
  linkStyle 13 stroke:#59636eb3,stroke-width:3px
  linkStyle 14 stroke:#59636eb3,stroke-width:3px
  linkStyle 15 stroke:#59636eb3,stroke-width:3px
  linkStyle 16 stroke:#59636eb3,stroke-width:3px
  linkStyle 17 stroke:#59636eb3,stroke-width:3px
  linkStyle 18 stroke:#59636eb3,stroke-width:3px
  linkStyle 19 stroke:#59636eb3,stroke-width:3px
  linkStyle 20 stroke:#59636e80,stroke-width:2px
  linkStyle 21 stroke:#59636e80,stroke-width:2px
  linkStyle 22 stroke:#59636e80,stroke-width:2px
  linkStyle 23 stroke:#59636e80,stroke-width:2px
  linkStyle 24 stroke:#59636e80,stroke-width:2px
  linkStyle 25 stroke:#59636e80,stroke-width:2px
  linkStyle 26 stroke:#59636e80,stroke-width:2px
  linkStyle 27 stroke:#59636e80,stroke-width:2px
  linkStyle 28 stroke:#59636e80,stroke-width:2px
```

## Architecture — modules

The same graph one level down: each package is a box, its subfolders are the nodes inside it.
Cross-group edges lighter than 6 are dropped — see `MMD_MIN_WEIGHT` in
`scripts/graphify/bkit-graphify.sh`.

To view online, paste only the lines inside the block below — not the fence lines — into [mermaid.live](https://mermaid.live/).

```mermaid
---
config:
  layout: elk
  themeCSS: "marker { overflow: visible; } marker path { transform: scale(1.8); transform-origin: 5px 5px; }"
  flowchart:
    useMaxWidth: false
---
flowchart LR
  %% Generated by bkit-graphify-rollup.py — do not edit
  subgraph gncustom_health_checks["Health checks"]
    n_bkit_core_engine_checks_after_index[".bkit/core/engine/checks/after/index<br/>11 symbols · 1 files"]
    n_bkit_core_engine_checks_before_index[".bkit/core/engine/checks/before/index<br/>5 symbols · 1 files"]
  end
  subgraph gncustom_install_engine["Install engine"]
    n_bkit_core_engine_cli[".bkit/core/engine/cli<br/>33 symbols · 1 files"]
    n_bkit_core_engine_commands_install_install[".bkit/core/engine/commands/install/install<br/>12 symbols · 1 files"]
    n_bkit_core_engine_commands_install_uninstall[".bkit/core/engine/commands/install/uninstall<br/>31 symbols · 1 files"]
    n_bkit_core_engine_commands_install_upgrade[".bkit/core/engine/commands/install/upgrade<br/>19 symbols · 1 files"]
    n_bkit_core_engine_install_cloud_env[".bkit/core/engine/install/cloud-env<br/>72 symbols · 1 files"]
    n_bkit_core_engine_install_manifest[".bkit/core/engine/install/manifest<br/>35 symbols · 1 files"]
    n_bkit_core_engine_install_modules_index[".bkit/core/engine/install/modules/index<br/>13 symbols · 1 files"]
    n_bkit_core_engine_install_version_file[".bkit/core/engine/install/version-file<br/>19 symbols · 1 files"]
    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>57 symbols · 1 files"]
    n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
  end
  subgraph gncustom_telemetry["Telemetry"]
    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>71 symbols · 1 files"]
    n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
    n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
    n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>155 symbols · 1 files"]
  end
  subgraph gn_bkit_core_engine[".bkit/core/engine"]
    subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
      subgraph gn_bkit_core_engine_checks_after[".bkit/core/engine/checks/after"]
        n_bkit_core_engine_checks_after_auth["auth<br/>10 symbols · 1 files"]
        n_bkit_core_engine_checks_after_ci_yml["ci-yml<br/>23 symbols · 1 files"]
        n_bkit_core_engine_checks_after_github["github<br/>13 symbols · 1 files"]
        n_bkit_core_engine_checks_after_managed["managed<br/>11 symbols · 1 files"]
        n_bkit_core_engine_checks_after_suppression["suppression<br/>5 symbols · 1 files"]
        n_bkit_core_engine_checks_after_tools["tools<br/>22 symbols · 1 files"]
      end
      subgraph gn_bkit_core_engine_checks_before[".bkit/core/engine/checks/before"]
        n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>21 symbols · 1 files"]
        n_bkit_core_engine_checks_before_env["env<br/>8 symbols · 1 files"]
        n_bkit_core_engine_checks_before_files["files<br/>19 symbols · 1 files"]
        n_bkit_core_engine_checks_before_repo["repo<br/>19 symbols · 1 files"]
      end
      n_bkit_core_engine_checks_status_holes["status-holes<br/>64 symbols · 1 files"]
      subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
        n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>24 symbols · 1 files"]
        n_bkit_core_engine_checks_tips_detect["detect<br/>63 symbols · 1 files"]
        n_bkit_core_engine_checks_tips_index["index<br/>29 symbols · 1 files"]
      end
    end
    subgraph gn_bkit_core_engine_commands[".bkit/core/engine/commands"]
      subgraph gn_bkit_core_engine_commands_ci[".bkit/core/engine/commands/ci"]
        n_bkit_core_engine_commands_ci_ci["ci<br/>57 symbols · 1 files"]
        n_bkit_core_engine_commands_ci_pins["pins<br/>11 symbols · 1 files"]
        n_bkit_core_engine_commands_ci_push_gate["push-gate<br/>18 symbols · 1 files"]
      end
      n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>12 symbols · 1 files"]
      n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
      n_bkit_core_engine_commands_lib["lib<br/>121 symbols · 1 files"]
      n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
      n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
      subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
        n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_branches["branches<br/>168 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_context["context<br/>148 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_counters["counters<br/>69 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>78 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_fids["fids<br/>69 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_issues["issues<br/>60 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_junit["junit<br/>49 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>166 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_local_dev["local-dev<br/>23 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_locks["locks<br/>42 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>9 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>128 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>69 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_plans["plans<br/>63 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_prs["prs<br/>65 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_repo["repo<br/>13 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>86 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>75 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_runs["runs<br/>119 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_runtime["runtime<br/>27 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_scrub_secrets["scrub-secrets<br/>7 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_status["status<br/>48 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_steps["steps<br/>120 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_summary["summary<br/>44 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>13 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_tasks["tasks<br/>39 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_test_identity["test-identity<br/>34 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_test_proof["test-proof<br/>42 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_tests["tests<br/>148 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>49 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_tracker["tracker<br/>93 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>204 symbols · 1 files"]
        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>103 symbols · 1 files"]
      end
    end
    subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
      n_bkit_core_engine_install_codex_config["codex-config<br/>40 symbols · 1 files"]
      n_bkit_core_engine_install_managed_block["managed-block<br/>24 symbols · 1 files"]
      subgraph gn_bkit_core_engine_install_modules[".bkit/core/engine/install/modules"]
        n_bkit_core_engine_install_modules_antigravity["antigravity<br/>7 symbols · 1 files"]
        n_bkit_core_engine_install_modules_claude["claude<br/>9 symbols · 1 files"]
        n_bkit_core_engine_install_modules_codex["codex<br/>5 symbols · 1 files"]
        n_bkit_core_engine_install_modules_core["core<br/>94 symbols · 1 files"]
        n_bkit_core_engine_install_modules_cursor["cursor<br/>3 symbols · 1 files"]
        n_bkit_core_engine_install_modules_opencode["opencode<br/>10 symbols · 1 files"]
      end
      n_bkit_core_engine_install_project_docs["project-docs<br/>68 symbols · 1 files"]
      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>76 symbols · 1 files"]
      n_bkit_core_engine_install_template_copies["template-copies<br/>18 symbols · 1 files"]
    end
    subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
      n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
      n_bkit_core_engine_ledgers_journal["journal<br/>17 symbols · 1 files"]
      n_bkit_core_engine_ledgers_migrate["migrate<br/>11 symbols · 1 files"]
      n_bkit_core_engine_ledgers_status["status<br/>115 symbols · 1 files"]
    end
    subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
      n_bkit_core_engine_render_hosts["hosts<br/>36 symbols · 1 files"]
      n_bkit_core_engine_render_models["models<br/>36 symbols · 1 files"]
    end
    subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
      n_bkit_core_engine_shared_branches["branches<br/>4 symbols · 1 files"]
      n_bkit_core_engine_shared_chats["chats<br/>142 symbols · 1 files"]
      n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
      n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
      n_bkit_core_engine_shared_settings["settings<br/>59 symbols · 1 files"]
    end
    subgraph gn_bkit_core_engine_tools[".bkit/core/engine/tools"]
      n_bkit_core_engine_tools_instructions["instructions<br/>101 symbols · 1 files"]
      n_bkit_core_engine_tools_instructions_sources["instructions-sources<br/>52 symbols · 1 files"]
    end
  end
  nscripts_ci["scripts/ci<br/>41 symbols · 6 files"]
  nscripts_gate["scripts/gate<br/>103 symbols · 4 files"]
  nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
  nvitest_workflows_fixture_ts["vitest.workflows-fixture.ts<br/>31 symbols · 1 files"]
  nvitest_workflows_start_fixture_ts["vitest.workflows-start-fixture.ts<br/>18 symbols · 1 files"]
  n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|130| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_worktrees -->|65| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|58| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
  n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
  n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|52| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_issues -->|50| n_bkit_core_engine_commands_workflow_tracker
  n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_tests_base -->|45| n_bkit_core_engine_commands_workflow_junit
  n_bkit_core_engine_commands_workflow_counters -->|43| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_ledgers -->|42| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_steps -->|42| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_tests -->|42| n_bkit_core_engine_commands_workflow_test_identity
  n_bkit_core_engine_commands_workflow_workflows -->|42| n_bkit_core_engine_commands_workflow_tracker
  n_bkit_core_engine_commands_workflow_counters -->|41| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_workflows -->|39| n_bkit_core_engine_commands_workflow_ledgers
  n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|38| n_bkit_core_engine_commands_workflow_locks
  n_bkit_core_engine_commands_workflow_context -->|36| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
  n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
  n_bkit_core_engine_commands_workflow_issues -->|34| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_status -->|34| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_branches -->|33| n_bkit_core_engine_commands_workflow_worktrees
  n_bkit_core_engine_commands_workflow_decisions -->|33| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_fids
  n_bkit_core_engine_checks_tips_catalogue -->|32| n_bkit_core_engine_checks_tips_detect
  n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_issues
  n_bkit_core_engine_commands_workflow_context -->|31| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_plans -->|31| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
  n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_open_decision -->|27| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_summary -->|27| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_tests -->|27| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_counters -->|25| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_test_proof -->|25| n_bkit_core_engine_commands_workflow_test_identity
  n_bkit_core_engine_checks_before_repo -->|24| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_commands_workflow_run_facts -->|24| n_bkit_core_engine_shared_chats
  n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
  n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
  n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
  n_bkit_core_engine_commands_install_install -->|23| n_bkit_core_engine_render_models
  n_bkit_core_engine_commands_workflow_tests_base -->|23| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_locks -->|22| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_install_modules_opencode -->|22| n_bkit_core_engine_install_write
  n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
  n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
  n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
  n_bkit_core_engine_commands_workflow_workflows -->|21| n_bkit_core_engine_commands_workflow_branches
  n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
  n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
  n_bkit_core_engine_commands_workflow_counters -->|20| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
  n_bkit_core_engine_shared_chats -->|20| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_install_upgrade -->|19| n_bkit_core_engine_render_models
  n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
  n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
  n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_fids -->|18| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_plans -->|18| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_runtime -->|18| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_open_decision -->|17| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
  n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_install_upgrade -->|16| n_bkit_core_engine_install_cloud_env
  n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
  n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|16| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
  n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
  n_bkit_core_engine_ledgers_compact -->|16| n_bkit_core_engine_ledgers_telemetry
  nscripts_harvest -->|16| n_bkit_core_engine_commands_workflow_time_split
  nscripts_harvest -->|16| n_bkit_core_engine_shared_chats
  n_bkit_core_engine_checks_after_index -->|15| n_bkit_core_engine_checks_after_github
  n_bkit_core_engine_commands_ci_ci -->|15| n_bkit_core_engine_commands_workflow_ledgers
  n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
  n_bkit_core_engine_commands_workflow_context -->|15| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_tests_changed -->|15| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|15| n_bkit_core_engine_commands_workflow_worktrees
  n_bkit_core_engine_install_modules_core -->|15| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_ledgers_journal -->|15| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_checks_after_managed -->|14| n_bkit_core_engine_install_managed_block
  n_bkit_core_engine_checks_before_index -->|14| n_bkit_core_engine_checks_before_files
  n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_version_file
  n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
  n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_test_identity
  n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_decisions -->|14| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_roadmap -->|14| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_status -->|14| n_bkit_core_engine_commands_workflow_review_findings
  n_bkit_core_engine_commands_workflow_steps -->|14| n_bkit_core_engine_commands_workflow_tests
  n_bkit_core_engine_install_codex_config -->|14| n_bkit_core_engine_checks_tips_detect
  n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
  nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
  nvitest_workflows_start_fixture_ts -->|14| nvitest_workflows_fixture_ts
  n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
  n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_challenge -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_counters -->|13| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
  n_bkit_core_engine_commands_workflow_status -->|13| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
  n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_summary_findings
  n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_workflows -->|13| n_bkit_core_engine_commands_workflow_repo
  n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
  n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_install_modules_index -->|13| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
  n_bkit_core_engine_checks_before_index -->|12| n_bkit_core_engine_checks_before_context_fetch
  n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_status -->|12| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
  n_bkit_core_engine_commands_workflow_tasks -->|12| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
  n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
  n_bkit_core_engine_checks_tips_detect -->|11| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
  n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_render_models
  n_bkit_core_engine_commands_workflow_compaction_advice -->|11| n_bkit_core_engine_shared_chats
  n_bkit_core_engine_commands_workflow_context -->|11| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
  n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_fids
  n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_plans -->|11| n_bkit_core_engine_commands_workflow_tracker
  n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
  n_bkit_core_engine_commands_workflow_steps -->|11| n_bkit_core_engine_commands_workflow_tasks
  n_bkit_core_engine_commands_workflow_steps -->|11| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_tests_base -->|11| n_bkit_core_engine_commands_workflow_test_identity
  n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
  n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_render_models
  n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_render_models -->|11| n_bkit_core_engine_render_hosts
  n_bkit_core_engine_shared_settings -->|11| n_bkit_core_engine_install_manifest
  n_bkit_core_engine_commands_install_upgrade -->|10| n_bkit_core_engine_install_manifest
  n_bkit_core_engine_commands_workflow_branches -->|10| n_bkit_core_engine_shared_branches
  n_bkit_core_engine_commands_workflow_decisions -->|10| n_bkit_core_engine_commands_workflow_counters
  n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_open_decision -->|10| n_bkit_core_engine_commands_workflow_test_identity
  n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_workflow_ledgers
  n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
  n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
  n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_commands_workflow_runtime
  n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
  n_bkit_core_engine_commands_workflow_worktrees -->|10| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_install_modules_antigravity -->|10| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_install_modules_claude -->|10| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_install_modules_codex -->|10| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_install_modules_core -->|10| n_bkit_core_engine_install_write
  n_bkit_core_engine_install_modules_cursor -->|10| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_install_modules_opencode -->|10| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_install_project_docs -->|9| n_bkit_core_engine_install_managed_block
  n_bkit_core_engine_checks_after_ci_yml -->|9| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
  n_bkit_core_engine_commands_install_install -->|9| n_bkit_core_engine_checks_after_index
  n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_context -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
  n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_local_dev -->|9| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_local_dev -->|9| n_bkit_core_engine_commands_land
  n_bkit_core_engine_commands_workflow_loops -->|9| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_open_decision -->|9| n_bkit_core_engine_commands_workflow_review_findings
  n_bkit_core_engine_commands_workflow_plans -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_review -->|9| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
  n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
  n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
  n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
  n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
  n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_install_cloud_env
  n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_install_modules_codex -->|9| n_bkit_core_engine_render_hosts
  n_bkit_core_engine_install_modules_codex -->|9| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_manifest
  n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_managed_block
  n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_template_copies
  n_bkit_core_engine_install_modules_cursor -->|9| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_install_modules_cursor -->|9| n_bkit_core_engine_render_hosts
  n_bkit_core_engine_ledgers_journal -->|9| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_loops -->|9| n_bkit_core_engine_commands_workflow_loop_defs
  n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
  n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_tasks -->|8| n_bkit_core_engine_commands_workflow_tests
  n_bkit_core_engine_commands_workflow_test_proof -->|8| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_render_hosts
  n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
  n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
  n_bkit_core_engine_install_modules_cursor -->|8| n_bkit_core_engine_install_cloud_env
  n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_install_project_docs
  n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_shared_package_roots
  nscripts_gate -->|8| nscripts_ci
  n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install_manifest
  n_bkit_core_engine_checks_after_github -->|7| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_checks_after_index -->|7| n_bkit_core_engine_checks_tips_index
  n_bkit_core_engine_checks_after_index -->|7| n_bkit_core_engine_checks_after_auth
  n_bkit_core_engine_checks_tips_detect -->|7| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_checks_tips_index -->|7| n_bkit_core_engine_checks_after_suppression
  n_bkit_core_engine_commands_ci_pins -->|7| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_comply -->|7| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_install_doctor -->|7| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_install_doctor -->|7| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_commands_install_doctor -->|7| n_bkit_core_engine_checks_after_index
  n_bkit_core_engine_commands_install_doctor -->|7| n_bkit_core_engine_commands_install_install
  n_bkit_core_engine_commands_install_install -->|7| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_commands_install_uninstall -->|7| n_bkit_core_engine_install_manifest
  n_bkit_core_engine_commands_install_uninstall -->|7| n_bkit_core_engine_install_codex_config
  n_bkit_core_engine_commands_install_uninstall -->|7| n_bkit_core_engine_install_project_docs
  n_bkit_core_engine_commands_install_uninstall -->|7| n_bkit_core_engine_install_modules_opencode
  n_bkit_core_engine_commands_install_upgrade -->|7| n_bkit_core_engine_install_modules_opencode
  n_bkit_core_engine_commands_install_upgrade -->|7| n_bkit_core_engine_install_placeholders
  n_bkit_core_engine_commands_install_upgrade -->|7| n_bkit_core_engine_commands_install_install
  n_bkit_core_engine_commands_install_upgrade -->|7| n_bkit_core_engine_install_modules_core
  n_bkit_core_engine_commands_stats -->|7| n_bkit_core_engine_commands_analysis
  n_bkit_core_engine_commands_tips -->|7| n_bkit_core_engine_checks_tips_index
  n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
  n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_local_dev
  n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_junit
  n_bkit_core_engine_commands_workflow_context -->|7| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_plans -->|7| n_bkit_core_engine_commands_workflow_locks
  n_bkit_core_engine_commands_workflow_review_findings -->|7| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_run_facts -->|7| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_run_facts
  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_step_table
  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
  n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
  n_bkit_core_engine_commands_workflow_test_proof -->|7| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_prs
  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_branches
  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
  n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
  n_bkit_core_engine_install_modules_opencode -->|7| n_bkit_core_engine_render_hosts
  n_bkit_core_engine_ledgers_migrate -->|7| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
  n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_step_table
  n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_json
  n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
  n_bkit_core_engine_checks_before_repo -->|6| n_bkit_core_engine_shared_json
  n_bkit_core_engine_checks_tips_index -->|6| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_ci_push_gate -->|6| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_ci_push_gate -->|6| n_bkit_core_engine_shared_package_json
  n_bkit_core_engine_commands_install_install -->|6| n_bkit_core_engine_commands_install_uninstall
  n_bkit_core_engine_commands_install_uninstall -->|6| n_bkit_core_engine_install_managed_block
  n_bkit_core_engine_commands_install_uninstall -->|6| n_bkit_core_engine_shared_json
  n_bkit_core_engine_commands_install_upgrade -->|6| n_bkit_core_engine_shared_package_json
  n_bkit_core_engine_commands_install_upgrade -->|6| n_bkit_core_engine_install_write
  n_bkit_core_engine_commands_install_upgrade -->|6| n_bkit_core_engine_install_modules_index
  n_bkit_core_engine_commands_land -->|6| n_bkit_core_engine_commands_ci_ci
  n_bkit_core_engine_commands_workflow_branches -->|6| n_bkit_core_engine_install_version_file
  n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
  n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_status
  n_bkit_core_engine_commands_workflow_context -->|6| n_bkit_core_engine_commands_workflow_open_decision
  n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_commands_workflow_runtime
  n_bkit_core_engine_commands_workflow_decisions -->|6| n_bkit_core_engine_commands_workflow_test_identity
  n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
  n_bkit_core_engine_commands_workflow_fids -->|6| n_bkit_core_engine_commands_workflow_locks
  n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
  n_bkit_core_engine_commands_workflow_loops -->|6| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_review -->|6| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_run_facts -->|6| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_compaction_advice
  n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
  n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_commands_workflow_worktrees
  n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_ledgers_telemetry
  n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
  n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_local_dev
  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_ci_ci
  n_bkit_core_engine_install_modules_antigravity -->|6| n_bkit_core_engine_install_cloud_env
  n_bkit_core_engine_install_modules_codex -->|6| n_bkit_core_engine_install_cloud_env
  n_bkit_core_engine_install_modules_opencode -->|6| n_bkit_core_engine_shared_json
  n_bkit_core_engine_tools_instructions_sources -->|6| n_bkit_core_engine_install_shell_permissions
  n_bkit_core_engine_checks_tips_catalogue -->|6| n_bkit_core_engine_checks_before_env
  n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_lib
  n_bkit_core_engine_commands_workflow_review -->|6| n_bkit_core_engine_commands_workflow_context
  n_bkit_core_engine_commands_workflow_test_proof -->|6| n_bkit_core_engine_commands_workflow_junit
  style gncustom_health_checks fill:#8250df0a,stroke:#8250df,stroke-width:2px
  style gncustom_install_engine fill:#0a7b830a,stroke:#0a7b83,stroke-width:2px
  style gncustom_telemetry fill:#0969da0a,stroke:#0969da,stroke-width:2px
  style gn_bkit_core_engine fill:#1a7f370a,stroke:#1a7f37,stroke-width:2px
  style gn_bkit_core_engine_checks fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_checks_after fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_checks_before fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_checks_tips fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_commands fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_commands_ci fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_commands_workflow fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_install fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_install_modules fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_ledgers fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_render fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_shared fill:transparent,stroke:#1a7f37,stroke-width:1px
  style gn_bkit_core_engine_tools fill:transparent,stroke:#1a7f37,stroke-width:1px
  style n_bkit_core_engine_checks_after_index stroke:#8250df,stroke-width:2px,fill:#8250df14
  style n_bkit_core_engine_checks_before_index stroke:#8250df,stroke-width:2px,fill:#8250df14
  style n_bkit_core_engine_cli stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_commands_install_install stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_commands_install_uninstall stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_commands_install_upgrade stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_install_cloud_env stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_install_manifest stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_install_modules_index stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_install_version_file stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_install_write stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_shared_package_roots stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
  style n_bkit_core_engine_commands_analysis stroke:#0969da,stroke-width:2px,fill:#0969da14
  style n_bkit_core_engine_commands_comply stroke:#0969da,stroke-width:2px,fill:#0969da14
  style n_bkit_core_engine_commands_stats stroke:#0969da,stroke-width:2px,fill:#0969da14
  style n_bkit_core_engine_install_placeholders stroke:#0969da,stroke-width:2px,fill:#0969da14
  style n_bkit_core_engine_ledgers_telemetry stroke:#0969da,stroke-width:2px,fill:#0969da14
  style n_bkit_core_engine_checks_after_auth stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_after_ci_yml stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_after_github stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_after_managed stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_after_suppression stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_after_tools stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_before_context_fetch stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_before_env stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_before_files stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_before_repo stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_status_holes stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_tips_catalogue stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_tips_detect stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_checks_tips_index stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_ci_ci stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_ci_pins stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_ci_push_gate stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_install_doctor stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_land stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_lib stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_setup_setup stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_tips stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_audit_report stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_branches stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_challenge stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_compaction_advice stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_completeness stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_context stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_counters stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_decisions stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_disk stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_fids stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_guard stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_issues stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_junit stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_ledgers stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_local_dev stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_locks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_loop_defs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_loops stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_open_decision stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_plan_blocks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_plans stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_prs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_repo stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_review stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_review_findings stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_roadmap stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_run_facts stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_runs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_runtime stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_scrub_secrets stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_status stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_step_base stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_step_table stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_steps stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_summary stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_summary_findings stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_tasks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_test_identity stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_test_proof stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_tests stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_tests_base stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_tests_changed stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_tests_jump stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_time_split stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_tracker stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_workflows stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_commands_workflow_worktrees stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_codex_config stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_managed_block stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_modules_antigravity stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_modules_claude stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_modules_codex stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_modules_core stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_modules_cursor stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_modules_opencode stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_project_docs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_shell_permissions stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_install_template_copies stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_ledgers_compact stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_ledgers_journal stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_ledgers_migrate stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_ledgers_status stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_render_hosts stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_render_models stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_shared_branches stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_shared_chats stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_shared_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_shared_package_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_shared_settings stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_tools_instructions stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style n_bkit_core_engine_tools_instructions_sources stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
  style nscripts_ci stroke:#59636e,stroke-width:2px,fill:#59636e14
  style nscripts_gate stroke:#59636e,stroke-width:2px,fill:#59636e14
  style nscripts_harvest stroke:#59636e,stroke-width:2px,fill:#59636e14
  style nvitest_workflows_fixture_ts stroke:#59636e,stroke-width:2px,fill:#59636e14
  style nvitest_workflows_start_fixture_ts stroke:#59636e,stroke-width:2px,fill:#59636e14
  linkStyle 0 stroke:#59636e,stroke-width:6px
  linkStyle 1 stroke:#59636e,stroke-width:6px
  linkStyle 2 stroke:#59636e,stroke-width:6px
  linkStyle 3 stroke:#59636e,stroke-width:6px
  linkStyle 4 stroke:#59636e,stroke-width:6px
  linkStyle 5 stroke:#59636e,stroke-width:6px
  linkStyle 6 stroke:#59636e,stroke-width:6px
  linkStyle 7 stroke:#59636e,stroke-width:6px
  linkStyle 8 stroke:#59636e,stroke-width:6px
  linkStyle 9 stroke:#59636e,stroke-width:6px
  linkStyle 10 stroke:#59636e,stroke-width:6px
  linkStyle 11 stroke:#59636e,stroke-width:6px
  linkStyle 12 stroke:#59636e,stroke-width:6px
  linkStyle 13 stroke:#59636e,stroke-width:6px
  linkStyle 14 stroke:#59636e,stroke-width:6px
  linkStyle 15 stroke:#59636e,stroke-width:6px
  linkStyle 16 stroke:#59636e,stroke-width:6px
  linkStyle 17 stroke:#59636e,stroke-width:6px
  linkStyle 18 stroke:#59636e,stroke-width:6px
  linkStyle 19 stroke:#59636e,stroke-width:6px
  linkStyle 20 stroke:#59636e,stroke-width:6px
  linkStyle 21 stroke:#59636e,stroke-width:6px
  linkStyle 22 stroke:#59636e,stroke-width:6px
  linkStyle 23 stroke:#59636e,stroke-width:6px
  linkStyle 24 stroke:#59636e,stroke-width:6px
  linkStyle 25 stroke:#59636e,stroke-width:6px
  linkStyle 26 stroke:#59636e,stroke-width:6px
  linkStyle 27 stroke:#59636e,stroke-width:6px
  linkStyle 28 stroke:#59636e,stroke-width:6px
  linkStyle 29 stroke:#59636e,stroke-width:6px
  linkStyle 30 stroke:#59636e,stroke-width:6px
  linkStyle 31 stroke:#59636e,stroke-width:6px
  linkStyle 32 stroke:#59636e,stroke-width:6px
  linkStyle 33 stroke:#59636e,stroke-width:6px
  linkStyle 34 stroke:#59636e,stroke-width:6px
  linkStyle 35 stroke:#59636e,stroke-width:6px
  linkStyle 36 stroke:#59636e,stroke-width:6px
  linkStyle 37 stroke:#59636e,stroke-width:6px
  linkStyle 38 stroke:#59636e,stroke-width:6px
  linkStyle 39 stroke:#59636e,stroke-width:6px
  linkStyle 40 stroke:#59636e,stroke-width:6px
  linkStyle 41 stroke:#59636e,stroke-width:6px
  linkStyle 42 stroke:#59636e,stroke-width:6px
  linkStyle 43 stroke:#59636e,stroke-width:6px
  linkStyle 44 stroke:#59636e,stroke-width:6px
  linkStyle 45 stroke:#59636e,stroke-width:6px
  linkStyle 46 stroke:#59636e,stroke-width:6px
  linkStyle 47 stroke:#59636e,stroke-width:6px
  linkStyle 48 stroke:#59636e,stroke-width:6px
  linkStyle 49 stroke:#59636e,stroke-width:6px
  linkStyle 50 stroke:#59636e,stroke-width:6px
  linkStyle 51 stroke:#59636e,stroke-width:6px
  linkStyle 52 stroke:#59636e,stroke-width:6px
  linkStyle 53 stroke:#59636e,stroke-width:6px
  linkStyle 54 stroke:#59636e,stroke-width:6px
  linkStyle 55 stroke:#59636e,stroke-width:6px
  linkStyle 56 stroke:#59636e,stroke-width:6px
  linkStyle 57 stroke:#59636e,stroke-width:6px
  linkStyle 58 stroke:#59636e,stroke-width:6px
  linkStyle 59 stroke:#59636e,stroke-width:6px
  linkStyle 60 stroke:#59636e,stroke-width:6px
  linkStyle 61 stroke:#59636e,stroke-width:6px
  linkStyle 62 stroke:#59636e,stroke-width:6px
  linkStyle 63 stroke:#59636e,stroke-width:6px
  linkStyle 64 stroke:#59636e,stroke-width:6px
  linkStyle 65 stroke:#59636e,stroke-width:6px
  linkStyle 66 stroke:#59636e,stroke-width:6px
  linkStyle 67 stroke:#59636e,stroke-width:6px
  linkStyle 68 stroke:#59636e,stroke-width:6px
  linkStyle 69 stroke:#59636e,stroke-width:6px
  linkStyle 70 stroke:#59636e,stroke-width:6px
  linkStyle 71 stroke:#59636e,stroke-width:6px
  linkStyle 72 stroke:#59636e,stroke-width:6px
  linkStyle 73 stroke:#59636e,stroke-width:6px
  linkStyle 74 stroke:#59636e,stroke-width:6px
  linkStyle 75 stroke:#59636e,stroke-width:6px
  linkStyle 76 stroke:#59636e,stroke-width:6px
  linkStyle 77 stroke:#59636e,stroke-width:6px
  linkStyle 78 stroke:#59636e,stroke-width:6px
  linkStyle 79 stroke:#59636e,stroke-width:6px
  linkStyle 80 stroke:#59636e,stroke-width:6px
  linkStyle 81 stroke:#59636e,stroke-width:6px
  linkStyle 82 stroke:#59636e,stroke-width:6px
  linkStyle 83 stroke:#59636e,stroke-width:6px
  linkStyle 84 stroke:#59636e,stroke-width:6px
  linkStyle 85 stroke:#59636e,stroke-width:6px
  linkStyle 86 stroke:#59636e,stroke-width:6px
  linkStyle 87 stroke:#59636e,stroke-width:6px
  linkStyle 88 stroke:#59636e,stroke-width:6px
  linkStyle 89 stroke:#59636e,stroke-width:6px
  linkStyle 90 stroke:#59636e,stroke-width:6px
  linkStyle 91 stroke:#59636e,stroke-width:6px
  linkStyle 92 stroke:#59636e,stroke-width:6px
  linkStyle 93 stroke:#59636e,stroke-width:6px
  linkStyle 94 stroke:#59636e,stroke-width:6px
  linkStyle 95 stroke:#59636e,stroke-width:6px
  linkStyle 96 stroke:#59636e,stroke-width:6px
  linkStyle 97 stroke:#59636e,stroke-width:6px
  linkStyle 98 stroke:#59636e,stroke-width:6px
  linkStyle 99 stroke:#59636e,stroke-width:6px
  linkStyle 100 stroke:#59636e,stroke-width:6px
  linkStyle 101 stroke:#59636e,stroke-width:6px
  linkStyle 102 stroke:#59636e,stroke-width:6px
  linkStyle 103 stroke:#59636e,stroke-width:6px
  linkStyle 104 stroke:#59636e,stroke-width:6px
  linkStyle 105 stroke:#59636e,stroke-width:6px
  linkStyle 106 stroke:#59636e,stroke-width:6px
  linkStyle 107 stroke:#59636e,stroke-width:6px
  linkStyle 108 stroke:#59636e,stroke-width:6px
  linkStyle 109 stroke:#59636e,stroke-width:6px
  linkStyle 110 stroke:#59636e,stroke-width:6px
  linkStyle 111 stroke:#59636e,stroke-width:6px
  linkStyle 112 stroke:#59636e,stroke-width:6px
  linkStyle 113 stroke:#59636e,stroke-width:6px
  linkStyle 114 stroke:#59636e,stroke-width:6px
  linkStyle 115 stroke:#59636e,stroke-width:6px
  linkStyle 116 stroke:#59636e,stroke-width:6px
  linkStyle 117 stroke:#59636e,stroke-width:6px
  linkStyle 118 stroke:#59636eb3,stroke-width:3px
  linkStyle 119 stroke:#59636eb3,stroke-width:3px
  linkStyle 120 stroke:#59636eb3,stroke-width:3px
  linkStyle 121 stroke:#59636eb3,stroke-width:3px
  linkStyle 122 stroke:#59636eb3,stroke-width:3px
  linkStyle 123 stroke:#59636eb3,stroke-width:3px
  linkStyle 124 stroke:#59636eb3,stroke-width:3px
  linkStyle 125 stroke:#59636eb3,stroke-width:3px
  linkStyle 126 stroke:#59636eb3,stroke-width:3px
  linkStyle 127 stroke:#59636eb3,stroke-width:3px
  linkStyle 128 stroke:#59636eb3,stroke-width:3px
  linkStyle 129 stroke:#59636eb3,stroke-width:3px
  linkStyle 130 stroke:#59636eb3,stroke-width:3px
  linkStyle 131 stroke:#59636eb3,stroke-width:3px
  linkStyle 132 stroke:#59636eb3,stroke-width:3px
  linkStyle 133 stroke:#59636eb3,stroke-width:3px
  linkStyle 134 stroke:#59636eb3,stroke-width:3px
  linkStyle 135 stroke:#59636eb3,stroke-width:3px
  linkStyle 136 stroke:#59636eb3,stroke-width:3px
  linkStyle 137 stroke:#59636eb3,stroke-width:3px
  linkStyle 138 stroke:#59636eb3,stroke-width:3px
  linkStyle 139 stroke:#59636eb3,stroke-width:3px
  linkStyle 140 stroke:#59636eb3,stroke-width:3px
  linkStyle 141 stroke:#59636eb3,stroke-width:3px
  linkStyle 142 stroke:#59636eb3,stroke-width:3px
  linkStyle 143 stroke:#59636eb3,stroke-width:3px
  linkStyle 144 stroke:#59636eb3,stroke-width:3px
  linkStyle 145 stroke:#59636eb3,stroke-width:3px
  linkStyle 146 stroke:#59636eb3,stroke-width:3px
  linkStyle 147 stroke:#59636eb3,stroke-width:3px
  linkStyle 148 stroke:#59636eb3,stroke-width:3px
  linkStyle 149 stroke:#59636eb3,stroke-width:3px
  linkStyle 150 stroke:#59636eb3,stroke-width:3px
  linkStyle 151 stroke:#59636eb3,stroke-width:3px
  linkStyle 152 stroke:#59636eb3,stroke-width:3px
  linkStyle 153 stroke:#59636eb3,stroke-width:3px
  linkStyle 154 stroke:#59636eb3,stroke-width:3px
  linkStyle 155 stroke:#59636eb3,stroke-width:3px
  linkStyle 156 stroke:#59636eb3,stroke-width:3px
  linkStyle 157 stroke:#59636eb3,stroke-width:3px
  linkStyle 158 stroke:#59636eb3,stroke-width:3px
  linkStyle 159 stroke:#59636eb3,stroke-width:3px
  linkStyle 160 stroke:#59636eb3,stroke-width:3px
  linkStyle 161 stroke:#59636eb3,stroke-width:3px
  linkStyle 162 stroke:#59636eb3,stroke-width:3px
  linkStyle 163 stroke:#59636eb3,stroke-width:3px
  linkStyle 164 stroke:#59636eb3,stroke-width:3px
  linkStyle 165 stroke:#59636eb3,stroke-width:3px
  linkStyle 166 stroke:#59636eb3,stroke-width:3px
  linkStyle 167 stroke:#59636eb3,stroke-width:3px
  linkStyle 168 stroke:#59636eb3,stroke-width:3px
  linkStyle 169 stroke:#59636eb3,stroke-width:3px
  linkStyle 170 stroke:#59636eb3,stroke-width:3px
  linkStyle 171 stroke:#59636eb3,stroke-width:3px
  linkStyle 172 stroke:#59636eb3,stroke-width:3px
  linkStyle 173 stroke:#59636eb3,stroke-width:3px
  linkStyle 174 stroke:#59636eb3,stroke-width:3px
  linkStyle 175 stroke:#59636eb3,stroke-width:3px
  linkStyle 176 stroke:#59636eb3,stroke-width:3px
  linkStyle 177 stroke:#59636eb3,stroke-width:3px
  linkStyle 178 stroke:#59636eb3,stroke-width:3px
  linkStyle 179 stroke:#59636eb3,stroke-width:3px
  linkStyle 180 stroke:#59636eb3,stroke-width:3px
  linkStyle 181 stroke:#59636eb3,stroke-width:3px
  linkStyle 182 stroke:#59636eb3,stroke-width:3px
  linkStyle 183 stroke:#59636eb3,stroke-width:3px
  linkStyle 184 stroke:#59636eb3,stroke-width:3px
  linkStyle 185 stroke:#59636eb3,stroke-width:3px
  linkStyle 186 stroke:#59636eb3,stroke-width:3px
  linkStyle 187 stroke:#59636eb3,stroke-width:3px
  linkStyle 188 stroke:#59636eb3,stroke-width:3px
  linkStyle 189 stroke:#59636eb3,stroke-width:3px
  linkStyle 190 stroke:#59636eb3,stroke-width:3px
  linkStyle 191 stroke:#59636eb3,stroke-width:3px
  linkStyle 192 stroke:#59636eb3,stroke-width:3px
  linkStyle 193 stroke:#59636eb3,stroke-width:3px
  linkStyle 194 stroke:#59636eb3,stroke-width:3px
  linkStyle 195 stroke:#59636eb3,stroke-width:3px
  linkStyle 196 stroke:#59636eb3,stroke-width:3px
  linkStyle 197 stroke:#59636eb3,stroke-width:3px
  linkStyle 198 stroke:#59636eb3,stroke-width:3px
  linkStyle 199 stroke:#59636eb3,stroke-width:3px
  linkStyle 200 stroke:#59636eb3,stroke-width:3px
  linkStyle 201 stroke:#59636eb3,stroke-width:3px
  linkStyle 202 stroke:#59636eb3,stroke-width:3px
  linkStyle 203 stroke:#59636eb3,stroke-width:3px
  linkStyle 204 stroke:#59636eb3,stroke-width:3px
  linkStyle 205 stroke:#59636eb3,stroke-width:3px
  linkStyle 206 stroke:#59636eb3,stroke-width:3px
  linkStyle 207 stroke:#59636eb3,stroke-width:3px
  linkStyle 208 stroke:#59636eb3,stroke-width:3px
  linkStyle 209 stroke:#59636eb3,stroke-width:3px
  linkStyle 210 stroke:#59636eb3,stroke-width:3px
  linkStyle 211 stroke:#59636eb3,stroke-width:3px
  linkStyle 212 stroke:#59636eb3,stroke-width:3px
  linkStyle 213 stroke:#59636eb3,stroke-width:3px
  linkStyle 214 stroke:#59636eb3,stroke-width:3px
  linkStyle 215 stroke:#59636eb3,stroke-width:3px
  linkStyle 216 stroke:#59636eb3,stroke-width:3px
  linkStyle 217 stroke:#59636eb3,stroke-width:3px
  linkStyle 218 stroke:#59636eb3,stroke-width:3px
  linkStyle 219 stroke:#59636eb3,stroke-width:3px
  linkStyle 220 stroke:#59636eb3,stroke-width:3px
  linkStyle 221 stroke:#59636eb3,stroke-width:3px
  linkStyle 222 stroke:#59636eb3,stroke-width:3px
  linkStyle 223 stroke:#59636eb3,stroke-width:3px
  linkStyle 224 stroke:#59636eb3,stroke-width:3px
  linkStyle 225 stroke:#59636eb3,stroke-width:3px
  linkStyle 226 stroke:#59636eb3,stroke-width:3px
  linkStyle 227 stroke:#59636eb3,stroke-width:3px
  linkStyle 228 stroke:#59636eb3,stroke-width:3px
  linkStyle 229 stroke:#59636eb3,stroke-width:3px
  linkStyle 230 stroke:#59636eb3,stroke-width:3px
  linkStyle 231 stroke:#59636eb3,stroke-width:3px
  linkStyle 232 stroke:#59636eb3,stroke-width:3px
  linkStyle 233 stroke:#59636eb3,stroke-width:3px
  linkStyle 234 stroke:#59636e80,stroke-width:2px
  linkStyle 235 stroke:#59636e80,stroke-width:2px
  linkStyle 236 stroke:#59636e80,stroke-width:2px
  linkStyle 237 stroke:#59636e80,stroke-width:2px
  linkStyle 238 stroke:#59636e80,stroke-width:2px
  linkStyle 239 stroke:#59636e80,stroke-width:2px
  linkStyle 240 stroke:#59636e80,stroke-width:2px
  linkStyle 241 stroke:#59636e80,stroke-width:2px
  linkStyle 242 stroke:#59636e80,stroke-width:2px
  linkStyle 243 stroke:#59636e80,stroke-width:2px
  linkStyle 244 stroke:#59636e80,stroke-width:2px
  linkStyle 245 stroke:#59636e80,stroke-width:2px
  linkStyle 246 stroke:#59636e80,stroke-width:2px
  linkStyle 247 stroke:#59636e80,stroke-width:2px
  linkStyle 248 stroke:#59636e80,stroke-width:2px
  linkStyle 249 stroke:#59636e80,stroke-width:2px
  linkStyle 250 stroke:#59636e80,stroke-width:2px
  linkStyle 251 stroke:#59636e80,stroke-width:2px
  linkStyle 252 stroke:#59636e80,stroke-width:2px
  linkStyle 253 stroke:#59636e80,stroke-width:2px
  linkStyle 254 stroke:#59636e80,stroke-width:2px
  linkStyle 255 stroke:#59636e80,stroke-width:2px
  linkStyle 256 stroke:#59636e80,stroke-width:2px
  linkStyle 257 stroke:#59636e80,stroke-width:2px
  linkStyle 258 stroke:#59636e80,stroke-width:2px
  linkStyle 259 stroke:#59636e80,stroke-width:2px
  linkStyle 260 stroke:#59636e80,stroke-width:2px
  linkStyle 261 stroke:#59636e80,stroke-width:2px
  linkStyle 262 stroke:#59636e80,stroke-width:2px
  linkStyle 263 stroke:#59636e80,stroke-width:2px
  linkStyle 264 stroke:#59636e80,stroke-width:2px
  linkStyle 265 stroke:#59636e80,stroke-width:2px
  linkStyle 266 stroke:#59636e80,stroke-width:2px
  linkStyle 267 stroke:#59636e80,stroke-width:2px
  linkStyle 268 stroke:#59636e80,stroke-width:2px
  linkStyle 269 stroke:#59636e80,stroke-width:2px
  linkStyle 270 stroke:#59636e80,stroke-width:2px
  linkStyle 271 stroke:#59636e80,stroke-width:2px
  linkStyle 272 stroke:#59636e80,stroke-width:2px
  linkStyle 273 stroke:#59636e80,stroke-width:2px
  linkStyle 274 stroke:#59636e80,stroke-width:2px
  linkStyle 275 stroke:#59636e80,stroke-width:2px
  linkStyle 276 stroke:#59636e80,stroke-width:2px
  linkStyle 277 stroke:#59636e80,stroke-width:2px
  linkStyle 278 stroke:#59636e80,stroke-width:2px
  linkStyle 279 stroke:#59636e80,stroke-width:2px
  linkStyle 280 stroke:#59636e80,stroke-width:2px
  linkStyle 281 stroke:#59636e80,stroke-width:2px
  linkStyle 282 stroke:#59636e80,stroke-width:2px
  linkStyle 283 stroke:#59636e80,stroke-width:2px
  linkStyle 284 stroke:#59636e80,stroke-width:2px
  linkStyle 285 stroke:#59636e80,stroke-width:2px
  linkStyle 286 stroke:#59636e80,stroke-width:2px
  linkStyle 287 stroke:#59636e80,stroke-width:2px
  linkStyle 288 stroke:#59636e80,stroke-width:2px
  linkStyle 289 stroke:#59636e80,stroke-width:2px
  linkStyle 290 stroke:#59636e80,stroke-width:2px
  linkStyle 291 stroke:#59636e80,stroke-width:2px
  linkStyle 292 stroke:#59636e80,stroke-width:2px
  linkStyle 293 stroke:#59636e80,stroke-width:2px
  linkStyle 294 stroke:#59636e80,stroke-width:2px
  linkStyle 295 stroke:#59636e80,stroke-width:2px
  linkStyle 296 stroke:#59636e80,stroke-width:2px
  linkStyle 297 stroke:#59636e80,stroke-width:2px
  linkStyle 298 stroke:#59636e80,stroke-width:2px
  linkStyle 299 stroke:#59636e80,stroke-width:2px
  linkStyle 300 stroke:#59636e80,stroke-width:2px
  linkStyle 301 stroke:#59636e80,stroke-width:2px
  linkStyle 302 stroke:#59636e80,stroke-width:2px
  linkStyle 303 stroke:#59636e80,stroke-width:2px
  linkStyle 304 stroke:#59636e80,stroke-width:2px
  linkStyle 305 stroke:#59636e80,stroke-width:2px
  linkStyle 306 stroke:#59636e80,stroke-width:2px
  linkStyle 307 stroke:#59636e80,stroke-width:2px
  linkStyle 308 stroke:#59636e80,stroke-width:2px
  linkStyle 309 stroke:#59636e80,stroke-width:2px
  linkStyle 310 stroke:#59636e80,stroke-width:2px
  linkStyle 311 stroke:#59636e80,stroke-width:2px
  linkStyle 312 stroke:#59636e80,stroke-width:2px
  linkStyle 313 stroke:#59636e80,stroke-width:2px
  linkStyle 314 stroke:#59636e80,stroke-width:2px
  linkStyle 315 stroke:#59636e80,stroke-width:2px
  linkStyle 316 stroke:#59636e80,stroke-width:2px
  linkStyle 317 stroke:#59636e80,stroke-width:2px
  linkStyle 318 stroke:#59636e80,stroke-width:2px
  linkStyle 319 stroke:#59636e80,stroke-width:2px
  linkStyle 320 stroke:#59636e80,stroke-width:2px
  linkStyle 321 stroke:#59636e80,stroke-width:2px
  linkStyle 322 stroke:#59636e80,stroke-width:2px
  linkStyle 323 stroke:#59636e80,stroke-width:2px
  linkStyle 324 stroke:#59636e80,stroke-width:2px
  linkStyle 325 stroke:#59636e80,stroke-width:2px
  linkStyle 326 stroke:#59636e80,stroke-width:2px
  linkStyle 327 stroke:#59636e80,stroke-width:2px
  linkStyle 328 stroke:#59636e80,stroke-width:2px
  linkStyle 329 stroke:#59636e80,stroke-width:2px
  linkStyle 330 stroke:#59636e80,stroke-width:2px
```

<!-- graphify:end -->

## Overrides

Use this block to rename a node, hide a node or an edge, pin a note, or force nodes into a named group. Each `hide_nodes` entry needs a one-line reason in `hide_nodes_why`.

<!-- overrides:start -->

```json
{
  "rename": {},
  "note": {},
  "hide_nodes": [],
  "hide_nodes_why": {},
  "hide_edges": [],
  "group": {
    "Install engine": [
      ".bkit/core/engine/cli",
      ".bkit/core/engine/commands/install/install",
      ".bkit/core/engine/install/modules/index",
      ".bkit/core/engine/install/write",
      ".bkit/core/engine/commands/install/upgrade",
      ".bkit/core/engine/commands/install/uninstall",
      ".bkit/core/engine/install/manifest",
      ".bkit/core/engine/install/version-file",
      ".bkit/core/engine/shared/package-roots",
      ".bkit/core/engine/render/trackers",
      ".bkit/core/engine/install/cloud-env"
    ],
    "Health checks": [
      ".bkit/core/engine/checks/after/index",
      ".bkit/core/engine/checks/before/index"
    ],
    "Telemetry": [
      ".bkit/core/engine/ledgers/telemetry",
      ".bkit/core/engine/commands/stats",
      ".bkit/core/engine/commands/analysis",
      ".bkit/core/engine/commands/comply",
      ".bkit/core/engine/install/placeholders"
    ]
  }
}
```

<!-- overrides:end -->

## Component responsibilities

Installation and upgrades own the managed-version marker. Host and provider adaptation uses tracker block substitution when rendering instructions and uses the egress registry for Cursor API access. The [area breakdown](areas.md#area-breakdown) explains how these responsibilities fit together. The generated register above names the owner module and reports uses outside it.

## Open questions

Should the standalone secrets tool's direct Cursor API call have an explicit budget? The rule file records why that call exists and leaves the proposed budget inactive. The generated status therefore remains visible for review.
