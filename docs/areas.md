# Areas

> [!CAUTION]
> **Purpose:** A purpose-based view of what the repository does, its major responsibilities and how they work together, readable without inspecting the code.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - Group areas by the purpose they serve, independently of files, packages and deployment units.
> - Describe each area's responsibility, its boundaries and where neighbouring areas take over in plain language.
> - Distinguish current behavior from agreed scope, proposals and later candidates.
> - Areas and capabilities may have different names, counts and boundaries.
>
> **Not here:** Implementation boundaries and deployment topology go in `docs/architecture.md`. Implementation ownership and drift go in `docs/capabilities.md` when present. Issue state and delivery plans stay in the tracker.
>
> **Update when:** The repository's purpose, area responsibilities, constraints or main journeys change.

## Repository purpose

bkit gives developers and coding assistants a shared process for designing, planning, building, debugging and shipping software changes. It installs instructions and supporting tools into a project's repository, then supplies commands that track work, run checks and support delivery.

The npm package combines a command-line tool with instructions, hooks and templates. The coding assistant supplies reasoning and edits; the project's own scripts supply stack-specific builds and tests. bkit has no application server or database.

The central idea is a repeatable engineering process: specialist agents do the work, independent reviewers challenge it, code checks the evidence, and the owner controls the required decisions. Project knowledge accumulates across features instead of disappearing with each chat.

<!-- prettier-ignore -->
| Core concept | Responsibility in the system |
| --- | --- |
| Independent judgment | Separate agents explore, implement and review. Reviewers assess the work independently, with different models used where the configured review group calls for them. |
| Completion checked by code | The engine verifies step outputs, test-first evidence, retry limits and resume state. Local checks and continuous integration (CI) verify the resulting software. |
| Human control | Decision points surface unresolved choices and unsuccessful repair attempts. Production promotion stays with the owner; optional cloud continuation follows the configured authorization. |
| Persistent project knowledge | Plain documents, append-only records and tracker history retain decisions, lessons, known bugs and postponed work. Utilities reconcile those records as the project changes. |
| Focused, resumable work | Separate working copies isolate features. Fresh agents receive focused briefs, and saved state lets another session or host continue the work. Model choices match each role's reasoning needs. |
| Improvement beyond passing tests | Audits inspect risks and gaps the test suite may miss. Findings become planned work; measurements and maintenance utilities help improve the process. |

## Constraints

<!-- prettier-ignore -->
| Constraint | What it means for a project | Source |
| --- | --- | --- |
| Coding assistant | At least one supported host must run the agent roles. The project can install several. | [README quick start](../README.md#quick-start) |
| Repository and tracker | Code and pull requests live on GitHub. A project can track issues on GitHub, Linear or Jira. Remote operations need access to the chosen service. | [README](../README.md) |
| Application stack | Node and pnpm run bkit. The application can use another language and provides its own build and test commands. | [README quick start](../README.md#quick-start) |
| Owner decisions | The owner approves the direction and plan before the work proceeds through the relevant decision points. | [README workflow overview](../README.md#how-it-works) |

## Primary workflows

Design, Plan, Build, Debug and Ship are bkit's five primary workflows. Together they turn an idea into an integrated change, with review, verification and recorded progress along the way. Each workflow has a distinct responsibility and delegates focused work to specialist agents.

<!-- prettier-ignore -->
| Workflow | Purpose | Starts with | Produces |
| --- | --- | --- | --- |
| Design | Decide what to build and how it should work by exploring alternatives, resolving questions and reviewing the approach. | A request whose approach is still open. | A reviewed design with scope, decisions and remaining questions. |
| Plan | Turn the agreed approach into ordered, executable tasks with verification criteria. | A settled design, issue or audit findings. | An implementation plan with dependencies, tests and completion criteria. |
| Build | Implement the planned change, prove it with tests and review it before delivery. | A plan, or a clear issue or prompt that Build converts into a plan. | A verified change on a branch, normally published as a pull request; local-only builds stay local. |
| Debug | Reproduce and diagnose a failure, apply a supported fix and verify recovery. | A failing test, CI run or reported behavior to reproduce. | A remediated change and verification evidence, or an explicit unresolved blocker. |
| Ship | Check that finished work is ready, integrate it and complete the handover and cleanup. | A completed change on a branch. | An integrated change, updated records and a handover for human acceptance. |

Start where the work stands: a settled task can enter Plan or Build, and a failure can enter Debug directly. Debug is a recovery workflow, so a successful build does not need a debugging phase before shipping. Auto routes supported events to the appropriate workflow; it is not a sixth development phase. The [workflow catalog](../.bkit/workflows.md) defines the commands, entry conditions and handoffs.

## Delivery and ownership

These three parts explain how bkit delivers the process to a project. They describe ownership and delivery roles; the [architecture](architecture.md) gives the detailed file layout.

<!-- prettier-ignore -->
| Part | Purpose | What it supplies | Who maintains the installed result? |
| --- | --- | --- | --- |
| Core (`.bkit/core/`) | Define and operate bkit's engineering process. | The command-line engine, the five workflows and Auto routing, specialist-agent prompts, rules, hooks and reference instructions. | bkit maintains the installed or rendered content it owns. Package-only engine and source material stay in the package rather than being copied wholesale into the project. |
| Shared (`.bkit/shared/`) | Supply common project scaffolding and configuration alongside the core process. | Agent entry instructions, connection settings, environment examples, host configuration and standard documentation headers. | bkit maintains its declared files or marked sections; project-owned content outside those sections remains the project's. |
| Templates (`.bkit/templates/`) | Offer optional starting points a project can adapt to its own stack and practices. | CI workflows, testing and maintenance helpers, secrets tooling and document examples, including this area map. | bkit refreshes the template sources. Once copied into use, an adopted file belongs to the project and is maintained there. |

For example, Core defines how Build requests verification, Shared supplies common project context, and an adopted CI template helps the project run its own checks. These roles support the same lifecycle, but adopting a template is a separate action from installing managed content. The source directory alone does not determine whether an entire destination file is owned by bkit; the install contract also supports managed sections and merged configuration.

### Shared — give every agent the same project context

Shared supplies the common foundations that connect bkit's process to the project. It establishes places for project knowledge and the configuration that makes instructions, hooks and connected tools available.

<!-- prettier-ignore -->
| Responsibility | What it provides |
| --- | --- |
| Project knowledge | Standard document headers for architecture, technology, data, security, testing, deployments, observability, design and setup. Agents fill in the project's facts and keep them current as work ships. Decisions and lessons remain in their dedicated records. |
| Assistant and tool connections | Entry instructions that point assistants to the rulebook, host settings and hook registrations, and connection configuration for external tools. These make the shared process available in each selected host. |
| Environment and workspace conventions | Credential examples, cloud-session setup material and git conventions. These establish how the project supplies its environment while keeping actual credentials outside committed documentation. |

The document index directs each agent to relevant knowledge. Shared provides the maintained foundation; the project owns its facts and custom content. [Architecture](architecture.md) explains which destinations use managed sections or merged settings.

### Templates — equip the project's development environment

Templates turn the process into checks and tools that fit the project's stack. They are optional starting points: a project adopts the groups it needs and owns their configuration and operation.

<!-- prettier-ignore -->
| Responsibility | What a project can adopt | How it supports the process |
| --- | --- | --- |
| Verification and delivery | A CI pipeline, git hooks, formatting and quality checks, with additional test and deployment lanes as the project needs them. | Catch problems locally, then require the expected CI lanes to complete successfully before shipping. The project's own scripts define the checks. |
| Cloud continuation and evidence | Cloud-agent setup, CI-driven routing and connectors for logs, errors, hosting, databases and other services. | Continue authorized work after CI and give Debug actual failure evidence. Unavailable evidence stays explicitly unchecked. |
| Code understanding and work intake | Serena code lookup, graphify capability maps, issue forms and document examples such as this area map. | Find existing behavior before changing it, expose ownership drift and turn requests into useful workflow inputs. |
| Security and repository upkeep | Secrets synchronization, dependency updates, vulnerability scans, environment helpers, machine locks and cleanup tools. | Keep credentials and dependencies consistent, detect risks and maintain a usable development environment. |

Core installs the plan template and audit checklists in `docs/templates/`. Projects can also adopt starters from `.bkit/templates/`. File changes to either kind of template under [Shipped templates and starter tools](#project-starter-tools). The [template catalog](../.bkit/templates.md) lists the optional starters and their adoption instructions.

## Multiple hosts and model providers

bkit carries the same engineering process across coding assistants. A host is the application that runs the workflow; a provider is the service or gateway supplying its models. Host adaptation translates commands, skills, agent roles, hooks and model settings into the selected host's format.

<!-- prettier-ignore -->
| Host | Configured provider choices |
| --- | --- |
| Claude | Anthropic |
| Codex | OpenAI |
| Cursor | Cursor |
| Antigravity | Google |
| OpenCode | OpenRouter, Ollama, OpenCode Zen or OpenCode Go |

Several hosts can be installed in one project. OpenCode can retain several provider configurations with one active default. bkit supplies model and reasoning-effort choices for agent roles, adapted to each host's supported settings. Plans, progress records and tracker state let work continue on another configured host or provider without depending on the previous chat's memory. Provider switching is configured explicitly; this is not automatic request failover.

The [host and provider catalog](../.bkit/providers.md) owns the detailed support matrix and host-specific limits. The [agent catalog](../.bkit/prompts.md) owns model selections. These limits matter: a shared workflow does not mean every host exposes identical tools or permission enforcement.

<a id="component-map"></a>

## Area map

This single chart combines the lifecycle, supporting responsibilities, delivery roles and support for hosts and providers. Solid arrows show the main handoffs; dotted arrows show supporting relationships. The lifecycle allows direct entry at the appropriate phase.

```mermaid
flowchart LR
    subgraph core["Core — define and operate the process"]
        INSTALL["Install, upgrade and check setup"]
        ADAPT["Adapt instructions, hooks and agent models"]
        subgraph lifecycle["Development lifecycle"]
            DESIGN["Design"] --> PLAN["Plan"]
            PLAN --> BUILD["Build"]
            BUILD --> VERIFY["Verification and CI"]
            VERIFY -->|Pass| SHIP["Ship"]
            VERIFY -->|Failure| DEBUG["Debug"]
            DEBUG --> VERIFY
        end
        REVIEW["Independent specialist reviews<br/>Design, plan, correctness and security"]
        EXECUTE["Engine checks and coordination<br/>Evidence, test order, retries and resume"]
        RECORDS["Project memory<br/>Progress, decisions, lessons and findings"]
        CONNECT["Connect trackers and external evidence"]
        LEARN["Audits, utilities and measurements"]
    end
    subgraph shared["Shared — common project scaffolding"]
        KNOWLEDGE["Project knowledge foundations<br/>Architecture, data, security and operations"]
        CONFIG["Assistant and tool connections<br/>Entry instructions, hooks and settings"]
        ENV["Environment and workspace conventions"]
    end
    subgraph templates["Templates — copy, adapt and own"]
        CHECKS["Verification and delivery<br/>CI, git hooks and quality checks"]
        CLOUD["Cloud continuation and evidence<br/>Agent setup, routing and connectors"]
        MAP["Code understanding and work intake<br/>Code lookup, maps, issue forms and docs"]
        UPKEEP["Security and repository upkeep<br/>Secrets, updates, scans, locks and cleanup"]
    end
    subgraph assistants["Supported hosts and model providers"]
        HOSTS["Claude · Codex · Cursor<br/>Antigravity · OpenCode"]
        PROVIDERS["Host providers and OpenCode gateways<br/>Model and effort choices per agent"]
    end
    CONFIG --> INSTALL
    ENV --> INSTALL
    INSTALL --> ADAPT
    INSTALL -->|Offer for adoption| templates
    ADAPT --> HOSTS
    PROVIDERS -.->|Configured per host| HOSTS
    HOSTS -->|Run the shared workflows| lifecycle
    OWNER["Owner decisions and authorization"] -.-> lifecycle
    REVIEW -.-> lifecycle
    CHECKS -.->|Project-owned checks| VERIFY
    CLOUD -.->|Authorized continuation| lifecycle
    CLOUD -.-> CONNECT
    MAP -.-> lifecycle
    UPKEEP -.->|Maintain the environment| EXECUTE
    EXECUTE -.-> lifecycle
    EXECUTE --> RECORDS
    CONNECT <--> EXECUTE
    KNOWLEDGE -.->|Project context| lifecycle
    RECORDS -.->|Keep docs current| KNOWLEDGE
    RECORDS -.->|Resume across hosts| lifecycle
    RECORDS --> LEARN
    LEARN -.->|Findings become work| PLAN
    SHIP --> RESULT["Integrated change"]
```

<a id="component-breakdown"></a>

## Area breakdown

File documentation with the Feature it explains, or with its Area when it spans Features. Installation and upgrades owns general product documentation and onboarding, including the README, public website and introductory videos.

<!-- prettier-ignore -->
| Filing group | Area | Responsibility | Where to file related work |
| --- | --- | --- | --- |
| Set up a project | <a id="installation-and-upgrades"></a>Installation and upgrades ([Area #751](https://github.com/cbartens/bkit/issues/751)) | Install and refresh managed files, preserve project-owned content and report drift. Own general product documentation and onboarding across Features and Areas. | File a failed upgrade, the README website or an introductory video here. File subject-specific docs with their Feature or Area and a defect in a template under Shipped templates. |
| Set up a project | <a id="project-starter-tools"></a>Shipped templates and starter tools ([Area #1183](https://github.com/cbartens/bkit/issues/1183)) | Own all templates bkit ships, including audit checklists, the plan template, document starters, and CI and tooling examples. | File a missing audit check, a plan section to revise or a defect in a CI template here. File how an agent uses the template under Agent prompts. |
| Planning, delegation and human decisions | <a id="design-plan-build-debug-and-ship"></a>Workflows, delegation and decisions ([Area #750](https://github.com/cbartens/bkit/issues/750)) | Define the steps, delegation, owner decisions and handoffs in bkit workflows (`.bkit/core/workflows/`), including how Auto chooses a phase. | File a change to when Build asks for approval here. The engine dispatches the agent and restores saved approvals. |
| Planning, delegation and human decisions | <a id="development-coordination"></a>Workflow engine, dispatch and resume ([Area #1206](https://github.com/cbartens/bkit/issues/1206)) | Dispatch agents, coordinate tasks, worktrees, branches and pull requests, and execute retries and resume steps. | File a lost approval on resume or a retry on the wrong branch here. The phase defines the decision and quality gates check its evidence. |
| Planning, delegation and human decisions | <a id="agent-instructions-context-and-skills"></a>Agent prompts, context and skills ([Area #1100](https://github.com/cbartens/bkit/issues/1100)) | Define how agents carry out their assignments, including executing a plan or audit, and which rules, evidence and skills they receive. | File an agent skipping a required checklist entry or losing a rule after compaction here. File changes to the checklist text under Shipped templates and to when the agent is called under Workflows. |
| Execution environments, models and integrations | <a id="host-and-provider-adaptation"></a>Agent hosts and model providers ([Area #752](https://github.com/cbartens/bkit/issues/752)) | Run bkit on supported hosts, locally and in the cloud. Adapt host configuration, model selection and reasoning effort to each provider. | File a cloud-only host failure or wrong model selection here. The engine coordinates worktrees and agent permissions govern tool grants. |
| Execution environments, models and integrations | <a id="tracker-and-evidence-connections"></a>Trackers and external evidence ([Area #1084](https://github.com/cbartens/bkit/issues/1084)) | Read and update tracker work items, fields and comments. Fetch CI and runtime evidence using the recipes in `.agents/context.md`. | File a broken log fetch here. File the choice of excerpts under Agent prompts, and network grants under Agent permissions. |
| Execution environments, models and integrations | <a id="agent-permissions-and-tool-safety"></a>Agent permissions and tool safety ([Area #1101](https://github.com/cbartens/bkit/issues/1101)) | Control which tools, commands, credentials, files and network destinations an agent may access. Enforce approvals and handle untrusted inputs at those boundaries. | File an overbroad tool grant or a missed command denial here. File checks on the work an agent produces under Workflow reviews, gates and checks. |
| Durable memory, observability and evaluation | <a id="progress-and-project-memory"></a>Project memory, records and ledgers ([Area #1083](https://github.com/cbartens/bkit/issues/1083)) | Store and retrieve decisions, lessons, failures, deferrals and workflow progress. Maintain the shared ledger format and query commands. | File a lost decision or broken general ledger query here. File missing cost or timing data, stats reports and harvest work under Workflow analysis. |
| Durable memory, observability and evaluation | <a id="documentation-audits-and-measurements"></a>Workflow analysis, stats and harvest ([Area #754](https://github.com/cbartens/bkit/issues/754)) | Measure workflow performance from collection in `.bkit/stats.jsonl` through `bkit stats`, maintainer harvest and cross-run benchmarks. Use bkit's own audits to investigate how workflows perform. | File a missing cost sample, a harvest counting error or an investigation into repeated workflow failures here. Keep audit run records in Audits and file fixes with the area that needs to change. |
| Durable memory, observability and evaluation | <a id="independent-review-verification-and-recovery"></a>Workflow reviews, gates and checks ([Area #1082](https://github.com/cbartens/bkit/issues/1082)) | Challenge designs, plans and implementations, verify acceptance evidence, detect regressions and check that remediation resolves findings. | File a behavioural regression that a check should catch here. File retry execution under Workflow engine and comparisons across runs under Workflow analysis. |

## Main journeys

### Set up a project

1. A developer selects the assistants and integrations the project needs.
2. Installation checks prerequisites and uses assistant adaptation to write the setup while preserving project-owned content.
3. The developer adopts and adapts the starter tools the project needs. Checks report missing prerequisites or drift; later upgrades refresh managed content and template sources.

### Deliver a change

1. The owner supplies a request, issue, design or plan and starts the appropriate workflow.
2. Development guidance selects the work and agent roles. Coordination manages the checkout, tasks and evidence, while records preserve decisions and progress.
3. Verification evaluates the implementation through project checks and review. Findings lead to remediation or an explicit decision point.
4. Shipping checks delivery conditions and coordinates the pull request and integration. Records and tracker updates describe the resulting state.

### Diagnose a failure

1. A reported failure or failed check starts the debugging workflow.
2. Evidence connections collect the selected logs and context. Reproduction and diagnosis identify a testable cause before remediation.
3. Verification checks the fix, and project memory retains the outcome and relevant lessons. An unresolved blocker remains explicit for the owner.

## Shared foundations

- Project settings select assistants, integrations and workflow behavior. [Technology](technology.md) records the implementation stack; [architecture](architecture.md) records package boundaries and installation behavior.
- Project-owned scripts define stack-specific verification. [Testing](testing.md) and [deployments](deployments.md) describe test tiers and delivery checks.
- Rules, permissions and hooks constrain agent actions. [Security](security.md) describes the trust boundaries; [observability](observability.md) describes operational evidence.
- Structured ledgers preserve workflow state and evidence without a database service. [Ledger contracts](../.bkit/jsonl.md) define their formats and interpretation.

## Scope

This map describes bkit's current responsibilities, including the tooling used to maintain bkit itself. Templates become a project's responsibility after adoption. External assistants, issue trackers, repository hosting and project-specific services retain their own responsibilities.

Feature proposals and delivery state belong in the tracker and [roadmap](roadmap.md). This document changes when responsibilities or journeys change, rather than whenever files move.

## Related views

<!-- prettier-ignore -->
| View | Question it answers |
| --- | --- |
| [Architecture](architecture.md) | How is bkit implemented, packaged and installed? |
| [Capabilities](capabilities.md) | Where are registered implementation capabilities owned, and do callers bypass their owners? |
| [Repository floorplan](../floorplan/README.md) | How can I explore the files, connections and guided flows interactively? |
| [Workflow catalog](../.bkit/workflows.md) | Which workflow should I run, and what does it do? |
| [Host and provider catalog](../.bkit/providers.md) | Which assistants and model gateways can run the process, and how do their integrations differ? |
| [Template catalog](../.bkit/templates.md) | Which starter tools can a project adopt, and how? |
| [Product guide](../DETAILS.md) | What are bkit's core ideas, user benefits and detailed capabilities? |

Installation and upgrades use the register's **Managed-version marker**. The host integrations use **Tracker block substitution** when rendering instructions and **Cursor API access** for provider discovery. The workflow engine and independent review span responsibilities beyond those three registered mechanisms.

## Open questions

The README sets no numeric scale target, live-update deadline or guarantee for disconnected workflow execution.
