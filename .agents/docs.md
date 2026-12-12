<!-- bkit:start -->

<!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->

# Document Index

> [!CAUTION]
> **Purpose:** The index agents use to find the repo's docs (`docs/`, `.agents/` and the `.bkit/` catalogs). The phase columns tell an agent what to read in each workflow.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - Read only the docs relevant to the current workflow, step or task.
> - Follow the workflow's reading suggestions first. Assess every topic the step names, regardless of its row or phase mark. Read the recommended document or its indexed equivalent when present.
> - **If** a recommended project document is missing, empty or still the starter (it opens with `> Starter document.`) → work from what the repository shows. Outside `/bkit-*` workflows, also tell the user which document it is.
> - The phase columns cover workflows only. Audits and utilities pick docs as the step or task warrants.
> - Give each doc one row, with its phase columns and a one-line scope.
> - Write pointers only, and do not duplicate text from the indexed docs.
> - Local project docs → `Project Documents` below the bkit-managed block.
> - Universal docs stay in the block.
> - Two docs that cover the same topic are a bug. Pick a canonical home, and link to it from the other doc.
>
> **Symbols:** `●` means always read. `○` means read when the step or task touches this domain. `—` means irrelevant.

## Universal Documents

<!-- prettier-ignore -->
| Doc | Design | Plan | Build | Debug | Ship | Scope |
| --- | --- | --- | --- | --- | --- | --- |
| `.bkit/workflows.md` | ○ | ○ | ○ | ○ | ○ | Workflow catalog — when to run and when not to run each command (§ When to Run). |
| `.bkit/prompts.md` | ○ | ○ | ○ | ○ | ○ | Subagent catalog — name, scope, effort, model, `maxTurns`. |
| `.bkit/cli.md` | ○ | ○ | ○ | ○ | ○ | `bkit` CLI — command contract, `{BKIT}` invocation, verb flags, by hand vs workflow-only. |
| `.bkit/router.md` | — | — | — | — | — | `bkit-{command}` workflow router — picks the workflow and each host's command file. |
| `.agents/skills.md` | ○ | ○ | ● | ○ | ○ | Permanent skill registry, installation checks and activation boundaries. |
| `.agents/context.md` | ○ | ○ | ○ | ● | ○ | How to reach information outside repo — deployment logs, CI runs, e2e evidence, web search, cloud egress allowlist, CLI provisioning. |
| `docs/decisions.jsonl` | ● | ● | ○ | ○ | ○ | ADRs — what was decided, why, discarded alternatives. Append-only. Rows are strong pointers, decided again each time (`Decision order`). |
| `docs/knowledge.jsonl` | ○ | ● | ● | ● | ○ | Lessons, traps, post-mortems, gotchas (symptom → root cause → fix). Append-only. |
| `docs/failures.jsonl` | ○ | ○ | ○ | ○ | ○ | Ledger of discovered bugs. Append-only. |
| `docs/deferrals.jsonl` | ○ | ○ | ○ | ○ | — | Ledger of deferred issues and future feature ideas. Append-only. |
| `docs/plans/{YYYYMM}/*.md` | ○ | ● | ● | ○ | ○ | Feature designs and plans. |
| `docs/audits/{YYYYMM}/*.md` | — | ○ | ○ | — | — | Audit reports. `/bkit-plan` reads a design, these reports, or both. |
| `docs/roadmap.md` | ○ | ○ | ○ | ○ | ○ | Phase board and best-next-step analysis. |
| `.bkit/issues.jsonl` | ○ | ○ | ○ | ○ | ○ | Feature-state ledger. Folded into `docs/roadmap.md`. Append-only. |
| `docs/templates/bkit-plan.md` | — | ● | — | — | — | Plan template — pre-flight, gates, runbook, verification, rollback. |
| `docs/templates/bkit-audit-*.md` | — | ○ | — | — | — | Audit templates. Use with `@bkit-audit-generate` to generate reports. |
| `.bkit/jsonl.md` | ○ | ○ | ○ | ○ | ○ | Row format for the `*.jsonl` ledgers — envelope, per-kind fields, dedup tuples, write idiom. |
| `.bkit/authoring.md` | ○ | ○ | ○ | ○ | ○ | Authoring rules for agent-read markdown — docs, prompts, workflows; punctuation and capitals. |

> `Project Documents` below `bkit:end` belongs to the project, so `bkit install` never overwrites it and `bkit check` reports no drift for it. Add project-specific docs there. `bkit install` and `bkit upgrade` keep one project-owned responsibility map at `docs/areas.md` and register its row in `Project Documents` when present. The ten recommended project documents (`docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/data-schema.md`, `docs/testing.md`, `docs/deployments.md`, `docs/observability.md`, `docs/design.md`, `docs/noise.md`, `docs/setup.md`) start as copies of `.bkit/templates/docs/`. Copy one into `docs/` and add its row there; an indexed document at another path stands in for its topic when its Scope names the recommended path (`Equivalent to docs/security.md`). Fill the project docs and insert their rows in `Project Documents` in the `.bkit/templates.md` § Project docs — adoption order.

<!-- bkit:end -->

## Project Documents

<!-- prettier-ignore -->
| Doc | Design | Plan | Build | Debug | Ship | Scope |
| --- | --- | --- | --- | --- | --- | --- |
| `.bkit/README.md` | ○ | ○ | ○ | ○ | ○ | Operator guide — workflow run, prerequisites, env, tracker setup, CLI, friction-sharing paste. |
| `.bkit/install.md` | — | — | — | — | ○ | First-time install / upgrade paste, local env setup, install lifecycle, uninstall. |
| `.bkit/providers.md` | ○ | ○ | ○ | ○ | ○ | IDE host differences — install transforms, hosts, providers, model pins. |
| `.bkit/trackers.md` | ○ | ○ | ○ | ○ | ○ | Tracker marker contract — `github` / `linear` / `jira` / `none` blocks in workflow sources; issue shapes (idea / change / bug) + machine-read body lines. |
| `.bkit/cloud.md` | ○ | ○ | ○ | ○ | ○ | Cloud agents — Claude on the web, Codex Cloud, Cursor Cloud, OpenCode. Setup and support matrix. |
| `.bkit/templates.md` | — | — | ○ | — | ○ | Copy-and-own templates — what each does, how to install; `bkit install` / `bkit upgrade` never write the templates themselves, except a brand migration that rewrites a copy still byte-equal to the exact text bkit shipped. |
| `.bkit/instructions.md` | — | ○ | ○ | ○ | ○ | Every shipped agent instruction and the files carrying it — rules, shared clauses, hook text, permissions. |
| `docs/migrations.md` | ○ | ○ | ○ | ○ | ○ | Register of every upgrade migration in the engine — what it rewrites, release range, where it runs. |
| `floorplan/README.md` | ○ | ○ | ○ | ○ | ○ | Architecture walkthrough — onboarding, system boundaries, file & route descriptions, guided flows. |
| `.bkit/friction.jsonl` | ○ | ○ | ○ | ○ | ○ | Observed workflow friction. Drained by `pnpm harvest`. |
| `.bkit/stats.jsonl` | ○ | ○ | ○ | ○ | ○ | Run telemetry — `compliance`, `outcome`, `counter`. Append-only. |
| `.bkit/stats.md` | — | — | — | — | — | This repo's stats report, written by `bkit stats`. Committed. Humans only. |
| `harvest/consumers.md` | — | — | — | — | — | Maintainer-local dogfood checkout paths. `pnpm harvest` reads it. Gitignored, not shipped. |
| `harvest/friction.jsonl` | — | — | — | — | — | Workflow friction harvested from every dogfood checkout. Written by `pnpm harvest`. Gitignored, not shipped. |
| `harvest/stats.jsonl` | — | — | — | — | — | Run telemetry harvested from every dogfood checkout, repos and issues stored as fingerprints. Written by `pnpm harvest`. Gitignored, not shipped. |
| `harvest/stats.md` | — | — | — | — | — | Cross-repo stats report from every dogfood checkout, written by `pnpm harvest`; names repos and issues. Gitignored, not shipped. |
| `README.md` | — | — | — | — | ○ | Package page — pitch, what ships, quick start. Humans only. |
| `DETAILS.md` | — | — | — | — | ○ | Full product guide — capabilities, models, measurements and FAQ. Humans only. |
| `CHANGELOG.md` | — | — | — | ○ | ○ | Release record — notable changes per version. |
| `.bkit/pipeline.md` | — | — | — | — | — | Pipeline in execution order, every subagent, every audit template. Humans only. |
| `.bkit/comparison.md` | — | — | — | — | — | Peer-framework + agentic-patterns comparison. Humans only. |
| `docs/areas.md` | ○ | ● | ○ | ○ | ○ | A purpose-based view of what the repository does, its major responsibilities and how they work together, readable without inspecting the code. |
| `docs/technology.md` | ● | ● | ○ | ○ | ○ | Which frameworks, libraries and styling systems the project uses, and the coding conventions a reviewer enforces. Why a choice was made goes in `decisions.jsonl`. |
| `docs/design.md` | ○ | ○ | ○ | — | — | The project's design system: tokens, typography, spacing and layout, components and accessibility rules. |
| `docs/architecture.md` | ● | ● | ● | ○ | ○ | How the system is built and where it runs: runtimes, package boundaries, file placement and environments. |
| `docs/setup.md` | — | — | ○ | ○ | — | How a developer sets up and runs the project locally: prerequisites, first-time setup, environment variables, local services, everyday commands and troubleshooting. |
| `docs/security.md` | ● | ● | ● | ○ | ○ | Authentication, authorization, input validation, rate limiting, secrets management and PII handling. |
| `docs/testing.md` | ○ | ● | ● | ● | — | Testing strategy: tier boundaries, framework choices, naming conventions and the CI lane graph. |
| `docs/observability.md` | ○ | ○ | ● | ● | ○ | Logging architecture, correlation tracing, telemetry pipelines, error tracking and alerts. |
| `docs/data-schema.md` | ○ | ○ | ● | ○ | ○ | The active production schema: tables, fields, access policies, indices, functions and triggers. |
| `docs/deployments.md` | ○ | ○ | ○ | ● | ● | Deployment and CI/CD: environments, release path, secrets, branch protection, run-level tiers and rollback. |
| `docs/noise.md` | — | — | ○ | ● | ○ | Intentional signal downgrades: log levels, error-tracker archives and mutes, and alert thresholds, each with its trigger and reason. |
| `docs/capabilities.md` | ● | ● | ● | — | ○ | One row per capability, with its owner module, the literal marker that finds every use of it, and whether anything bypasses the owner. |
