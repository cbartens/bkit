## Session Prompt — this run's, newer than everything below

[$bkit-plan](/Users/christian/Documents/GitHub/bkit/.agents/skills/bkit-plan/SKILL.md) #1079

## Issue description — oldest

### Narrative

Connecting a tracker gives bkit workflows a place to read and write issues. A new team still has to design its filing rules, hierarchy and forms. The shipped GitHub forms classify an idea and a well-defined change as `enhancement`. They also tie an idea to design although a feature may already be ready to plan. The audit filing instructions assign findings to the audit as children, which competes with the delivery hierarchy on trackers with one parent.

For the next update, ship one portable filing guide for GitHub, Linear and Jira. Every consumer migrates its responsibility map to `docs/areas.md`. Each team chooses whether to adopt the tracker guide and hierarchy. A consumer has already adopted the structure. Release acceptance ends with a fresh installation of the released version in bkit’s own repository and a successful rerun of its existing guide.

**Workstreams:** Cover all five outcomes in this issue. The sample workstream IDs, task groups and blocker references in the baseline are examples for the published guide.

### Success Criteria

1. A team can create or reuse a self-contained local tracker guide with one sentence, then follow that issue on every subsequent run.
2. Filing forms, milestone and label descriptions, and agent instructions lead to the same local guide and preserve the team’s choices.
3. Every consumer has one canonical area map at `docs/areas.md`, with local content and links preserved through upgrade.
4. A team that opts in can align areas, delivery features and audits with owner approval, preserve existing records, and repeat setup with zero duplicates.
5. The guide passes the content and portability checks below, and the released version passes live GitHub dogfooding in bkit.

#### 1. Guide and adoption

- Put **Set up the tracker** and the complete, copyable issue template in `.bkit/trackers.md`. Give the guide the exact title **How to organise work in the tracker** on all providers. Use the actual key and URL the tracker assigns. Close the local guide and leave it outside milestones and unassigned. Preserve an existing guide’s identity, edits, links and discussion.
- Offer the shipped prompt when a team connects a tracker or upgrades with one connected. The owner can run it then or later. Place it beside the template and link it from **Set up the tracker**. This is the complete adoption prompt:

  > Follow the template in `.bkit/trackers.md` to propose tracker adoption and, once I approve, create or reuse this project’s “How to organise work in the tracker” issue and follow it.

- Put the full setup procedure, ongoing filing rules and verification steps **in the templated issue body**. An owner can subsequently say “follow our tracker guide”. The prompt must work unchanged without access to a consumer. A team can decline adoption. Use the usual template-update notification when the shipped template changes. The owner decides whether to refresh the local guide. An ordinary rerun uses the local issue as written.
- The local guide must let an agent inventory types, labels, area parents, milestones and board fields, map provider equivalents, align records, configure filing forms and descriptions, verify saved state, and file, route and close work without looking up missing rules in `trackers.md` or `workflows.md`. Define role, type, label, parent, assignee, milestone, status, priority, size and closure for all six roles. Keep project-specific names, releases, IDs and commitments out of the distributable template.
- Start from the complete approved Markdown in the source appendix. Adapt the installed paths, provider mappings and verified workflow behaviour. The following checks govern the shipped guide.

<!-- prettier-ignore -->
| Guide section | What the copied issue must let an agent do |
| --- | --- |
| Purpose and hierarchy | Search open and closed work before proposing an issue, obtain owner authorisation to create it, and distinguish current scope in the description from decisions in dated comments. Keep the approved diagram and legend. Give each feature, task and bug one delivery parent. Standalone tasks and bugs belong directly to their area. Audits link to findings. |
| File an issue | Choose among all six roles, distinguish parent from assignee, and write a title of at most 70 characters. Use the earliest milestone that needs the outcome. Keep features with their open and closed children, split independently deliverable later work, and leave the cross-milestone guide unassigned. Preserve unrelated metadata. On GitHub, pair Feature, Task and Bug types with matching lowercase labels. Use one of `area`, `audit` or `manage` for standing issues and leave their type empty and their delivery-role labels unset. Keep the seed’s title conventions, standing collections, board fields, Linear project/milestone mapping and Jira hierarchy/field fallbacks. Link the area map, relevant migration rules and the separate capability register. |
| Choose a filing template | Choose the evidence to collect independently of the issue’s role and readiness. A feature with settled requirements can use the change headings and retain its Feature type and label. Verify the resulting role and intent. Include the default-branch chooser, plain-issue fallback and Linear/Jira equivalents from outcome 2. |
| Write the body | Supply every required and optional literal `###` heading for idea, change and bug, including `none yet` for missing failing evidence. Retain the five-criterion limit, edge-case and test-matrix columns, one owning task per test at the lowest sufficient tier, ordered task/group markers, file or symbol actions, `DEPENDS ON`, done conditions and failing tests. Show the filled task example, owner-confirmed `TEST FIRST` exceptions and the lighter manual-task format. |
| Route and hand off work | Give unstarted delivery work exactly one readiness-based `next:*` label and exempt standing issues and the guide. Map all five intents to commands and provider issue keys, including debug on the fix branch with `[repro]` or `[soak]`. For an open feature, prefer a completed feature-wide plan, then design, otherwise readiness. Preserve a later active phase and apply child-only evidence to the child. Specify phase-start label cleanup, active/review status, review hand-offs, additive `bkit:failed`, human opt-in to `bkit:auto`, and owner acceptance after `bkit:merged`. |
| Record dependencies and evidence | Keep one proposed plan on its design issue or propose one issue per plan in dependency order. Include issue, document and ledger citation formats and the literal parent-design, workstream and audit-report fields. If B needs A, record that A blocks B and gate build while any prerequisite is open. Name **Blocked by** on GitHub and Linear and **blocks / is blocked by** on Jira. Include the copyable GitHub body block and sync rule when the installed gate reads it. |
| Run audits and write to the tracker | Include the installed template path, `@bkit-audit-generate docs/templates/bkit-audit-<slug>.md <issue>`, report path and dated `### Audit Summary: <slug>` with gaps, findings and next trigger. Use ordinary cross-references so closing a finding leaves the audit open. Give the workflow tracker command fallback for exit 80 or `tracker.done: false`, verbatim payload handling and per-issue Markdown evidence for other material changes or blockers. Preserve `###### bkit:generated` and the owner-confirmed, standalone `###### bkit:ignore-earlier` marker. |
| Rank and close issues | Rank areas by core delivery dependency, audits by domain risk, features by milestone objective using the four defined bands, and tasks/bugs by impact, urgency and blockers. Include the XS–XL definitions for tasks and bugs only. When all children close, verify acceptance or file the missing work, accounting for Linear auto-close. Merge duplicates into the issue with the most useful history, transfer unique context and children, cross-link and close the duplicate. Assess release readiness from accepted outcomes and blockers. Explain which member items GitHub counts. |
| Keep rules discoverable | Apply the discovery and description checks in outcome 2. Keep dated scope, priority, boundary and audit-run decisions in their respective management threads. Link members in descending priority, unassigned last. Use the board for live order. |
| Practice behind the rules | Retain the official provider links beside the relevant instructions for hierarchy, milestones, forms, dependency direction, fields and status automation. Cite GitHub Projects, the Scrum Guide and Global Internal Audit Standards §9.4 for their respective practices. Identify the specific hierarchy, GitHub type/label pairs, leaf sizing and management threads as bkit conventions. |

**Issue-first or plan-first.** Keep the seed’s two worked examples. If criteria, tests and task order are settled, put one or more task groups in the change body and start `/bkit-build <issue>`. Build converts the issue when a plan is missing, checks the plan and implements it. If the outcome is settled but sequencing, verification or rollback needs a decision, run `/bkit-plan <issue>` and review the plan before build. Use `/bkit-design <issue>` for unresolved design questions. Link the [shipped plan template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-plan.md) and its installed path `docs/templates/bkit-plan.md`.

Both routes use `docs/plans/{YYYYMM}/{FID}-plan.md` with the first workflow month and feature identifier. Keep task groups there once the plan exists. Link the plan from the issue and the issue under **Related Issues** in the plan. Record later scope changes in the issue for build to reconcile.

**Hierarchy diagram.** Use the exact Mermaid source in the appendix.

- Put **Area (parent)** and **Audit (parent)** on the same top row. Use a top-to-bottom layout with a horizontal gap between parents and a vertical gap before the features.
- Enclose both features and their three children in one box captioned **Milestone** at the top. Each smaller box represents an issue. Give it a bold first line and a smaller, closely spaced second line.
- Use solid parent–child arrows for Area → Feature A and Feature B, Feature A → Task A, and Feature B → Task B and Bug A. Draw one dotted **discovered** arrow from Audit to Bug A, clear of the ownership arrows.
- Keep the legend concise. Solid arrows show ownership, the dotted arrow shows discovery, and the annotations illustrate GitHub metadata. State the standalone task/bug and audit-finding rules in the filing instructions.
- Keep the role colours and the literal metadata labels in the source. Verify the rendered chart at narrow and wide widths. Include the text hierarchy for tracker surfaces without Mermaid rendering. Document and test a narrow exception to `.bkit/authoring.md` for this tracker-guide diagram, including its styled `block-beta` source. Keep the existing diagram rules everywhere else.

#### 2. Filing and discovery

**Milestones and labels.** Provide starter milestone/release descriptions, one management-thread template per milestone and short role/phase label descriptions. Substitute the actual guide key/link after creation. Describe ownership, delivery milestones and the open/closed child rule. Put the local guide key and management-thread key up front in each milestone or release description. Use plain issue numbers where the list view displays descriptions as text. Use the live board for current order and dated comments for decisions and priority-ranked snapshots. Explain how item-count progress differs from release acceptance. Adoption instructions must cover updating existing milestone and label descriptions as well as creating new ones. Preserve local objectives and examples. Each milestone description states what belongs there. Each role or workflow label description gives its inclusion or transition rule and the local guide key, using a link where supported. When a filing rule changes, update the guide and the affected descriptions together. Verify the saved descriptions against the guide after adoption or an owner-selected refresh. Provide a project-instructions fallback when the provider has no suitable description field.

**Filing forms.** In the shipped `.bkit/templates/.github/ISSUE_TEMPLATE/` starter, rename `bkit-change.yml` → `bkit-task.yml` and `bkit-idea.yml` → `bkit-feature.yml`. Keep `bkit-bug.yml`. Preserve GitHub’s exact `.github/ISSUE_TEMPLATE/` directory name. Update chooser names, links and filename references, and document how to migrate customised copies without leaving duplicate chooser entries. Verify the three forms appear under **Issues → New issue** after they reach the default branch. Include a blank-issue/API filing path until the forms are available. Use clear chooser names and descriptions. On GitHub set the top-level native `type` and configured role label, and document how to check those values exist. Preserve the headings and reference fields consumed by bkit. A Feature can enter design or go straight to plan based on its open questions. A well-defined Task remains independently actionable. For Linear and Jira, instruct agents to follow the bkit-provided GitHub forms as closely as possible when creating ordinary issues. Preserve the headings, evidence prompts and machine-read references. Map metadata to each provider’s native fields. Use a workspace with no preinstalled filing templates as the starting case for both provider walkthroughs in outcome 5.

Ship the renamed starters and notify consumers through the normal template update process. Each team chooses when to migrate its adopted forms, including unchanged copies. Document how to preserve customised fields, remove superseded chooser entries, and verify the saved native type and role label. Migrate bkit’s own adopted forms during dogfooding.

**Guide discovery.** When a team adopts the guide, use its actual tracker key and URL in these three places.

- **Agent instructions.** Add one line under `Project Rules → Workflows & Process` in the project-owned section of `.agents/rules.md`, which the root `AGENTS.md` directs agents to read. Suggested wording: “Before creating, moving, prioritising or closing a tracker issue, apply the [tracker filing guide](GUIDE_URL).” Preserve local edits and reuse an existing pointer on subsequent upgrades.
- **Prioritisation audit.** If the project has a pinned issue for prioritisation or a standing tracker-triage issue, link the guide from its opening instructions so the agent running the review sees the applicable ranking rules.
- **Filing forms.** Put a visible guide link in the opening instructions of the Bug, Task and Feature forms, before the first input. For Linear and Jira, put the pointer in the project’s filing instructions. Teams that maintain their own templates can also include it there.

Verify that the repository’s agent entry point leads to the guide, the filing links appear in the rendered forms, and all adopted links resolve to the same local guide.

#### 3. Area map migration

Rename the responsibility-map template and canonical output from `docs/components.md` to `docs/areas.md`. For projects that adopt the tracker guide, reconcile the map with existing tracker areas in both directions using outcome 4. For each adopted area parent (on GitHub, each issue labelled `area`), match its title, responsibility, scope boundary and neighbouring areas to one section in `docs/areas.md`. Link the section to the issue and the issue to the section. Check both directions for missing areas, duplicate sections and broken anchors. Keep current priorities and progress in the tracker. Keep `docs/capabilities.md` as the implementation register and update its references to the area map. Preserve the existing journey diagram, supporting responsibilities, constraints and evidence. Several implementation components can belong to one area. Keep the map useful with no tracker. Update document indexes, authoring instructions, examples, workflow/audit references and completion checks. Provide an upgrade path for consumer-owned files that preserves content and local links, handles installs with either or both paths, and avoids publishing two competing maps.

Apply the rename on install or upgrade for all consumers, independently of tracker connection or guide adoption. Cover an old map only, a new map only, both paths present, and a fresh install. Preserve consumer-authored text, local links and meaningful anchors. When both files exist, reconcile their content and ask the owner about conflicting area boundaries before retiring the old map. Verify one canonical output in each case.

#### 4. Tracker alignment

The pointer under `Project Rules → Workflows & Process` in the project-owned section of `.agents/rules.md` signals adoption. Agents follow that local issue, including its local choices. Projects without the pointer keep their existing audit filing behaviour. Use the pointer as the single adoption signal.

**Review and approval.** Put the following instructions near the top of the copyable guide, before any setup action. On first adoption the agent reads them from the shipped template. On a rerun it reads them from the local guide issue.

> **Before changing the tracker**
>
> 1. First review the existing tracker in read-only mode. Read open and closed issues, their bodies, parents, milestones, blockers and audit links. Inventory existing labels, types, fields, guide and management issues. Compare them with the local area map, adopted audit templates, filing forms and project rules. Use existing records and preserve their history wherever possible.
> 2. Show the owner the full proposed change list in the conversation. Start with counts by action, then identify every affected issue by key and title, every proposed new record by name and role, and every affected repository file by path. For each, show what will change from its current state to the proposed state and why. Include guide creation or refresh, issue-body conversions, new or reused milestones and standing issues, parent and blocker changes, moves of open or closed findings, state changes, labels, native types, board fields, descriptions, filing forms and guide pointers wherever applicable. Identify changes that require additional permissions or affect a wider scope, such as an organisation-wide issue type. For a large migration, group identical changes and list every affected key. Use placeholders for links whose IDs will be assigned on creation.
> 3. Ask the owner to approve that list and wait for an explicit answer. Starting setup, selecting areas or audits, and asking to follow the guide authorise the review only. Until the owner approves, make zero tracker or repository changes for adoption, including creating the guide, editing an issue, or posting a preview comment. If the owner requests revisions, show the revised list and wait again. If there are no proposed changes, report that and finish.
> 4. Apply only the approved changes. Create or reuse the guide as agreed, follow its instructions, then reread the affected records and report what actually changed. If new information changes a proposed action or adds an item, show that difference and obtain approval before applying it.

The universal area-map rename in outcome 3 belongs to install or upgrade. Adding tracker links or changing area content as part of adoption belongs in the approval preview.

Include the following alignment procedure in the same guide. Use steps 1–2 to prepare the proposal and steps 3–6 to apply the approved changes.

1. Inventory the sections in `docs/areas.md` (or the existing `docs/components.md` during migration), the installed `docs/templates/bkit-audit-*.md` templates, and existing tracker milestones and issues, including closed work. Show the owner which records match, which are missing on either side, and which names or scopes need a decision.
2. Ask which areas, delivery outcomes and audit templates the owner wants to adopt. Use those choices to prepare the full change list above. Include how existing issues will map to bkit roles, body headings and evidence fields, which missing milestones, labels or types are needed, and which new Features, Tasks or Bugs are justified by actual work. Mark missing evidence for review and preserve useful content, discussion and issue identities.
3. Create or reuse the **Areas** organisational milestone and one **Area** parent per agreed area. Give each parent the milestone and the matching document-section link. Put the parent’s tracker link in that section of `docs/areas.md`. If either side is missing, create it from the agreed responsibility and boundaries.
4. Under each area, create or reuse **Feature** parents for agreed delivery outcomes (stories). Put each feature and its open and closed children in the delivery milestone that needs the outcome. A standalone task or bug can sit directly under the area. Create a feature only when there is an outcome to track.
5. Create or reuse the **Audits** organisational milestone and one standing **Audit** parent per adopted audit template, including templates awaiting their first run. Link the parent to the installed template and list each template–parent pair in the audit management issue so agents can look it up before a run. Record cadence and triggers on the parent. File findings under the delivery feature or area and cross-link the audit.
6. Use the provider’s equivalent collections and parent relationships in outcome 5. Repeat alignment when an area is added or renamed or an audit template is adopted or renamed. Reuse existing issue identities and preserve history.

**Acceptance check.** Exercise setup on an empty tracker and a partially organised one. Check that an initial preview, a declined proposal and a request for revisions each leave tracker records and repository files untouched, including when the guide does not yet exist. Approve a revised list and compare the saved changes against it item by item. Verify that an unapproved addition waits for a new decision. Rerun the guide on an aligned tracker and verify it reports zero changes and performs zero writes. Verify one area parent per agreed area, both area links, one audit parent per adopted template, the template–parent lookup, and the features’ actual parents and delivery milestones. Rerun setup with the same inputs and verify it creates zero duplicate milestones or issues.

**Existing repositories.** Apply the local guide to open and closed work. Use product scope, release history and evidence to identify records to create, move, rename, reopen or close. Preserve meaningful history and unrelated metadata. Create only structure justified by actual work or an owner-selected area or audit template. Replace duplicated filing-convention sections with the local guide pointer. Reuse the original delivery issues, including open and closed findings nested under audit runs. Preserve two-way links between finding and audit, move the finding to its delivery Feature or Area with the provider’s parent relation, and apply its delivery milestone and Task or Bug classification. Preserve issue state unless evidence warrants a change. Retain existing audits and run records.

**Audit workflows.** When the project-owned rules point to a local guide, a finding has a delivery parent and durable links to its audit and report. Update audit generation, filing, tracker checks and prompts wherever they currently require the audit to own every child. In the copy-paste tracker guide, state the audit rule explicitly: for each installed audit template the owner selects, including those awaiting a first run, create or reuse one standing audit parent across all runs. Record the installed template path, scope, cadence and triggers on the parent. Post each run’s dated summary and report there and cross-link its findings to their delivery issues. Include working links in the guide body to the [shipped audit templates](https://github.com/cbartens/bkit/tree/main/.bkit/core/docs/templates), the [Security Audit example](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-audit-security.md) and [templates.md](https://github.com/cbartens/bkit/blob/main/.bkit/templates.md) for general adoption. Reconcile workflow-owned labels, standing-issue exceptions, leaf-only estimates and the evidence used for feature phase labels with the installed rules. Use the provider evidence and customised-installation checks in outcome 5.

**Verification report.** Report the guide URL, adopted milestones and areas, counts of changed issues, open and closed findings moved, and any unresolved decisions, migration gaps or permission gaps. Follow local approval rules for pushes.

#### 5. Verification and dogfooding

**Content and rendering.** Compare the rendered copyable issue with every content row in outcome 1 and all nine top-level sections of the approved baseline. Check its four fenced examples (hierarchy, task group, references and blockers) against the approved diagram or released parser as applicable. Review all 25 source links and verify replacements. Apply `.bkit/authoring.md`, including the Purpose/Rules box, action-first wording, one home per rule, and the diagram-specific exception. Record intentional release differences from the baseline.

**Portability.** Review the full baseline, shipped guide, `.bkit/trackers.md`, tracker rules, workflow prompts, filing forms, audit and management templates, and install/upgrade guidance.

- State the shared action, direction of the relationship and completion condition in ordinary project-management terms first.
- Follow with the verified GitHub, Linear and Jira field, relation or action wherever the implementation differs. Identify configuration-dependent names. Where a provider lacks a native equivalent, give the supported fallback and its limits.
- Keep provider-only mechanics in the corresponding mapping. For an installation with no tracker, skip remote setup and writes. Keep the repository-side area map usable.
- Check ownership and assignment, hierarchy, milestones/releases, types and labels, status, priority and sizing, blockers, filing forms, phase transitions, comments, closure, guide discovery and the diagram legend. For example, GitHub’s Issues chooser, Projects fields and matching type/label pair belong in the GitHub mapping.

**Release acceptance in bkit.** Follow the same read-only review and explicit approval procedure for the bkit guide refresh and rerun. A consumer’s adoption is complete. After release, reinstall the released version in `cbartens/bkit`, explicitly refresh [bkit #1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) in place, and run it again by pointing the agent to that issue. Preserve its history and local choices. Replace temporary workarounds and proposed names with the released behaviour and filenames. Verify:

- The chart renders at narrow and wide widths and the text alternative is usable.
- The default-branch **Issues → New issue** chooser shows Feature, Task and Bug exactly once each, with working guide links and the expected native type and label.
- Area issues and document sections link both ways. Features and their open and closed children have the correct parents and delivery milestones. Audit templates map to their standing issues, and findings have delivery parents and durable audit/report links.
- Milestone and label descriptions, agent rules, applicable prioritisation or triage instructions, and forms all point to the same local guide. A repeat pass with the same inputs reuses existing records and creates zero duplicates.
- Record the installed bkit version, the verified GitHub results and any remaining migration gaps in the existing bkit guide issue. Close this feature after the live rerun meets the acceptance checks.

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file or live record |
| --- | --- | --- |
| **Connected GitHub.** Run the guide against GitHub in bkit. Follow the shared instructions and copied guide through filing and closing a feature with a blocked child and an audit finding. Verify saved parentage, blocker direction, audit/report links, delivery milestone, role and acceptance. | Live GitHub walkthrough | bkit’s filing guide and the GitHub records used for the walkthrough |
| **Linear and Jira.** Produce one documented filing-to-closure walkthrough per provider, starting without preinstalled filing templates. Verify each mapping against official provider documentation and the adapter tests. Walk through the same feature, blocked child and finding, including hierarchy, dependency direction, fields, transitions, closure and fallbacks. Live tenant execution is optional for these two providers. | Documented walkthrough plus adapter tests | `.bkit/trackers.md` and the applicable cases in `.bkit/core/engine/commands/workflow/tracker.test.ts` and `tracker.integration.test.ts` |
| **No tracker or adoption declined.** Verify that the area map migrates and remains usable. With no tracker, skip remote setup and writes. With a connected tracker and no guide pointer, verify the existing audit filing behaviour. | Install/upgrade integration and workflow checks | `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `docs/areas.md` and project rules |
| **Empty, partially organised and customised installations.** Exercise initial setup and repeat it with identical inputs. Verify both area links, audit-template lookup, actual feature parents and delivery milestones, preservation of customised forms and local guide edits, and zero duplicate milestones, issues or chooser entries. Check old-only, new-only and both-map upgrades under outcome 3. | Setup and upgrade scenarios | `docs/areas.md`, `.github/ISSUE_TEMPLATE/`, project rules and the affected tracker records |
| **Owner approval before adoption writes.** Cover initial setup and rerun with pending, declined, revised, approved and empty proposals. Verify that the preview identifies every affected record, that no write occurs before explicit approval, and that the saved changes match the approved list. | Read-only inventory and before/after comparison, exercised during GitHub dogfooding | Local guide, affected GitHub records, project rules, forms and area links |
| **Template update and rerun.** Verify that the normal update process advertises changed templates. A routine guide rerun preserves the local text. A team can choose a refresh and a form migration separately. | Upgrade and manual acceptance | `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, shipped templates and the customised local guide |

### Tasks

Plan the guide and template update, filing and discovery changes, universal area-map migration, and adoption-aware workflow changes against outcomes 1–4. Derive ordered implementation tasks and assign each verification case to one task at the lowest sufficient tier. Arrange outcome 5 so the pre-release checks can run before publication and the reinstall and live bkit guide rerun can be completed after publication.

**Coverage of the original criteria**

<!-- prettier-ignore -->
| Outcome | Original criteria carried forward |
| --- | --- |
| 1. Guide and adoption | 1 and 10, including the full seed content and diagram |
| 2. Filing and discovery | 2, 3 and 6 |
| 3. Area map migration | 4, with the area-link checks shared with 9 |
| 4. Tracker alignment | 5 and 9, including the migration of existing findings from 10 |
| 5. Verification and dogfooding | 7 and 8, plus the acceptance checks for 1–6, 9 and 10. The bkit reinstall and guide rerun replace the consumer rollout. |

### References

- `.bkit/trackers.md` § Issue shapes, § Audit parent and provider notes. `.bkit/workflows.md` § Tracker Integration. `.bkit/templates.md` § Issue forms.
- Existing GitHub blocker work and cross-provider child/field reads can be reused where applicable. [GitHub blockers: write native Blocked-by links, not a body block #946](https://github.com/cbartens/bkit/issues/946) · [Tracker children and field reads #1070](https://github.com/cbartens/bkit/issues/1070)
- GitHub forms support separate top-level `type` and `labels` fields. [GitHub issue form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms)

### Source appendix — approved guide Markdown

This is the 24 November 2026 seed baseline copied into the issue for planning and release comparison. The five outcomes above specify the changes to make for the shipped version. The blockquote keeps the sample task and dependency fields separate from this feature’s own metadata. [Original baseline comment](https://github.com/cbartens/bkit/issues/1079#issuecomment-7123057938)

<details>
<summary>Full seed guide, including the approved diagram, examples and source links</summary>

> > [!CAUTION]
> > **Purpose:** File, route and close work in the connected tracker.
> >
> > **Rules:**
> >
> > - Search open and closed issues before proposing work.
> > - Create an issue once the owner authorises it.
> > - Keep current scope in the description and decisions in dated comments. Workflow input comes from the description and human comments.
>
> ## Issue hierarchy at a glance
>
> Solid arrows show delivery ownership and the dotted arrow links an audit to a finding. Box annotations show GitHub metadata.
>
> ```mermaid
> ---
> config:
>   block:
>     padding: 12
> ---
> block-beta
>     columns 3
>     block:parents:3
>         columns 3
>         area("<strong style='font-size:18px'>Area (parent)</strong><br/>Label: area") space audit("<strong style='font-size:18px'>Audit (parent)</strong><br/>Label: audit")
>         space:3
>     end
>     block:delivery:3
>         columns 3
>         space caption["Milestone"] space
>         first("<strong style='font-size:18px'>Feature A (parent)</strong><br/>Type/Label: feature") second("<strong style='font-size:18px'>Feature B (parent)</strong><br/>Type/Label: feature") space
>         space:3
>         taskA("<strong style='font-size:18px'>Task A (child)</strong><br/>Type/Label: task") taskB("<strong style='font-size:18px'>Task B (child)</strong><br/>Type/Label: task") bug("<strong style='font-size:18px'>Bug A (child)</strong><br/>Type/Label: bug")
>     end
>
>     style parents fill:none,stroke:none
>     style delivery fill:#f0f3f7,stroke:#8491a3
>     style caption fill:none,stroke:none,color:#253247,font-size:18px,font-weight:bold
>     classDef areaBox fill:#dcecfb,stroke:#799bc1,color:#173651,font-size:13px
>     classDef auditBox fill:#eee5f7,stroke:#a48aba,color:#49335a,font-size:13px
>     classDef featureBox fill:#d7f0e9,stroke:#73a798,color:#1c4138,font-size:13px
>     classDef taskBox fill:#fff2cd,stroke:#bc9b50,color:#4b3d1d,font-size:13px
>     classDef bugBox fill:#fce3df,stroke:#c58a80,color:#572b26,font-size:13px
>     class area areaBox
>     class audit auditBox
>     class first,second featureBox
>     class taskA,taskB taskBox
>     class bug bugBox
>
>     area --> first
>     area --> second
>     first --> taskA
>     second --> taskB
>     second --> bug
>     audit -. "discovered" .-> bug
> ```
>
> ## File an issue
>
> 1. Choose the role and parent below. The parent owns the outcome. The assignee does the work.
> 2. Give the issue a title of at most 70 characters (about two mobile lines).
> 3. Assign the earliest milestone that needs the outcome. Keep a feature and its open and closed children together. Split later work when it has an independent outcome.
> 4. Set the role, parent, milestone, status, priority, applicable estimate and blockers. Preserve unrelated metadata.
>
> | Role | Parent or milestone | Description |
> | --- | --- | --- |
> | Area | Standing Areas collection | Define responsibilities, boundaries and where neighbouring areas take over. |
> | Feature | One area and one delivery milestone | Describe one observable outcome, its acceptance criteria and any design or plan. |
> | Task | Its feature, or its area for standalone work | Specify the change and how to verify it. |
> | Bug | Its feature, or its area for a standalone defect | Record expected and observed behaviour, reproduction steps and evidence. |
> | Audit | Standing Audits collection | Reuse one parent per shipped bkit audit template. Record its title, scope, cadence and rerun triggers. |
> | Management | One open thread per milestone | Define the objective, inclusion criteria and priority rules. Link members in comments so they keep their delivery parents. |
>
> Leave the milestone empty for this cross-milestone guide. Without a connected tracker, maintain the area map in the repository and skip remote writes.
>
> | Tracker | Role and parent | Milestone and status |
> | --- | --- | --- |
> | GitHub | Use sub-issues. Pair Feature, Task and Bug types with their matching lowercase labels. Standing issues take one of `area`, `audit`, `manage` and no issue type or delivery-role label. Use `Area: `, `Feature: ` and `Manage: ` prefixes, the audit template title, an action for a task and a symptom or correction for a bug. [Sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) · [Issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types) | Set the repository milestone. Add the issue to Projects and set Status and Priority. [GitHub planning and tracking](<https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/planning-and-tracking-work-for-your-team-or-project>) · [GitHub milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones) |
> | Linear | Use role labels and native parent/sub-issues. [Linear parent and sub-issues](https://linear.app/docs/parent-and-sub-issues) | Set the project, its milestone if used, and team issue status. [Project milestones](https://linear.app/docs/project-milestones) |
> | Jira | Use a permitted work type and parent level. If the hierarchy cannot express the area, use the agreed area field or link. Use an administrative type for standing work. [Jira work types and hierarchy](https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types) | Set **Fix versions** for releases where enabled, the agreed grouping for standing work, and the workflow status for progress. [Jira versions](https://support.atlassian.com/jira-software-cloud/docs/view-and-manage-versions-in-business-projects/) |
>
> Match area names and scope to the responsibility map (`docs/components.md` until migrated to `docs/areas.md`). Link the area’s section and applicable migration rules. Use `docs/capabilities.md` for an operation’s implementing module, callers and bypasses across areas.
>
> ## Choose a filing template
>
> Choose by evidence. Use `bkit-idea.yml` for an unresolved outcome, `bkit-change.yml` for settled work (including a plan-ready feature), and `bkit-bug.yml` for a defect. Verify the role and routing label after filing. For standing issues, use the role table.
>
> | Tracker | Filing rule |
> | --- | --- |
> | GitHub | **Issues → New issue** loads forms from `.github/ISSUE_TEMPLATE/` on the default branch. Older forms apply `enhancement` or `bug` and omit the type. Set both `type` and `labels` when maintaining forms. [GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) |
> | Linear and Jira | Follow the shipped GitHub forms in `.bkit/templates/.github/ISSUE_TEMPLATE/` as closely as possible. Use native fields for metadata and the description for headings, evidence and machine-read references. [Linear issue templates](https://linear.app/docs/issue-templates) · [Jira Cloud description templates by work type](https://support.atlassian.com/automation/kb/how-to-set-a-default-description-template-for-an-issue-type-in-jira-cloud) |
>
> ## Write the body
>
> Use these literal `###` headings, including in a plain issue when a form is unavailable. The role stays the same as work advances.
>
> | Form | Required headings | When applicable |
> | --- | --- | --- |
> | Idea | `Problem`, `Outcome` | `Success criteria`, `Constraints and non-goals`, `Decisions already made`, `Open questions`, `References` |
> | Change | `Narrative`, `Success Criteria`, `Derived Test Matrix`, `Tasks` | `Edge Cases`, `Open Questions & Assumptions`, `Breaking Changes & Naming`, `Out of Scope`, `References` |
> | Bug | `Failing test or CI run` (enter `none yet` if needed), `What happened`, `What should happen`, `Steps to reproduce` | `How often`, `Affected area`, `Where and when`, `Evidence`, `References` |
>
> For an executable change, follow these steps.
>
> 1. Give up to five observable success criteria.
> 2. Record edge cases as `Scenario | Expected Behavior`.
> 3. Write test rows as `Test description | Type | Target file`. Assign each to one task at the lowest test tier that verifies it.
> 4. Number tasks in build order. Use `DEPENDS ON` for prerequisite task numbers.
> 5. For each task, name the files or symbols to create, read, update or delete, the done condition and a test that fails before the change.
>
> ```markdown
> <!-- bkit:group 1 start -->
> ### TASK GROUP 1: Input validation
> <!-- bkit:task 1 start -->
> - [ ] **TASK 1:** Reject an empty name
>   - **UPDATE:** `saveItem` in `src/items.ts`: validate the name
>   - **DONE WHEN:** saving an empty name returns a validation error
>   - **TEST FIRST:**
>     - `tests/items.test.ts` `rejects an empty name` fails because the item is saved
> <!-- bkit:task 1 end -->
> <!-- bkit:group 1 end -->
> ```
>
> For docs, configuration, pure refactors or end-to-end/live-only coverage, use `n/a — <reason>` under `TEST FIRST` with owner confirmation. For a manual task, give the action, context and done condition.
>
> ## Route and hand off work
>
> Give delivery work exactly one `next:*` label before its first workflow. Standing issues and this guide need none. Substitute the tracker key for `<issue>`, such as `#123` on GitHub or `TEAM-123` on Linear or Jira.
>
> | When | Label | Command |
> | --- | --- | --- |
> | Material questions remain | `next:design` | `/bkit-design <issue>` |
> | The outcome is settled and implementation needs planning | `next:plan` | `/bkit-plan <issue>` |
> | A checked plan or detailed change is ready | `next:build` | `/bkit-build <issue>` |
> | A defect needs diagnosis | `next:debug` | Run `/bkit-debug <issue>` on the fix branch. Add `[repro]` when no failing test or CI run exists or `[soak]` for intermittent failures. |
> | Shipping is the first workflow | `next:ship` | `/bkit-ship <issue>` |
>
> ### Put task groups in the issue or run planning first?
>
> | Can someone implement and verify the change from the issue? | Route |
> | --- | --- |
> | **Yes.** For example, reject an empty name, display the error and test both behaviours. | Use the **Well-defined change** form or its headings. Put criteria, tests and ordered task groups in the issue, even if it takes several groups. Build converts the issue to a plan when needed, checks it and implements it. |
> | **Implementation decisions remain.** For example, a migration needs a backfill sequence, verification gates and a rollback strategy. | Record the outcome, constraints and references. Run planning first and review the generated plan before build. Planning uses `docs/templates/bkit-plan.md`. [shipped plan template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-plan.md) |
>
> Both routes produce `docs/plans/{YYYYMM}/{FID}-plan.md` using the feature’s first workflow month and identifier. Keep task groups there once it exists. Link the plan from the issue and the issue under **Related Issues** in the plan. Record scope changes on the issue for build to reconcile.
>
> | Phase event | Tracker action |
> | --- | --- |
> | Review an open feature | Use `bkit:plan` for a completed plan covering the feature, otherwise `bkit:design` for a completed design. Preserve a later active phase. A child-only artifact counts for that child. With neither artifact, use the readiness table. |
> | Start a phase | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label. Clear previous phase, next-step and failure labels. Set the active status. |
> | Hand off | Retain the phase label through review. Design leads to plan, plan to build, and build or debug to ship. Add `bkit:failed` on failure. A human opts in to `bkit:auto`. |
> | Accept | Ship sets `bkit:merged` and leaves the issue open for the owner to review and close. |
>
> Map active and review to GitHub Project Status, Linear team status or Jira workflow transitions.
>
> ## Record dependencies and evidence
>
> - Keep a single proposed plan on its design issue. For multiple plans, propose one issue per plan in dependency order, with its workstreams and prerequisite issues.
> - Cite issues by key, title and URL, documents by path and section, and ledger entries by path and key. Put applicable machine-read fields under `### References`.
>
> ```markdown
> **Parent design:** [<feature-id>-design.md](<URL-of-design-file>)
> **Workstreams:** WS-1, WS-2
> **Audit reports:** docs/audits/<YYYYMM>/<audit>.md (findings <finding-id>)
> ```
>
> **Blockers.** If B needs A to finish, A blocks B. Record the native dependency where available. Keep B out of build while any prerequisite is open.
>
> | Tracker | Record the dependency |
> | --- | --- |
> | GitHub | On B, add A under **Blocked by**. [GitHub issue dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies) |
> | Linear | On B, add A under **Blocked by**. A shows **Blocks** B. [Linear blocked and blocking issues](https://linear.app/docs/issue-property#blocked-and-blocking) |
> | Jira | Link A to B with **blocks**. B shows **is blocked by** A. [Jira work item links](https://support.atlassian.com/jira-software-cloud/docs/link-issues/) |
>
> If bkit reads GitHub blockers from the issue body, also paste this block into B without the fences. Replace `#123` with A’s issue number and keep the list in sync with native links. Linear and Jira use their native relations.
>
> ```markdown
> ###### bkit:blocked-by start
> - #123
> ###### bkit:blocked-by end
> ```
>
> **Audit runs**
>
> 1. Put the template path, report path (`docs/audits/<YYYYMM>/<slug>.md`) and this command in the audit parent. `@bkit-audit-generate docs/templates/bkit-audit-<slug>.md <issue>`. [Shipped audit templates](https://github.com/cbartens/bkit/tree/main/.bkit/core/docs/templates) · [Security Audit template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-audit-security.md) · [General template adoption guide](https://github.com/cbartens/bkit/blob/main/.bkit/templates.md)
> 2. Post a dated `### Audit Summary: <slug>` comment with the report, coverage gaps, findings and next trigger.
> 3. File each finding as a task or bug under its delivery feature or area. Cross-link the finding and audit with ordinary references so closing the finding leaves the audit open.
>
> **Tracker writes**
>
> - For a workflow result, use the step’s bkit tracker command. On exit 80 or `tracker.done: false`, use the configured tracker connector for the indicated fallback. Post supplied comment payloads verbatim.
> - Outside workflows, post a Markdown comment with the outcome and evidence on each issue affected by a material change or blocker.
> - Reserve `###### bkit:generated` for workflow output. To exclude earlier context, get owner confirmation and put `###### bkit:ignore-earlier` on its own line.
>
> ## Rank and close issues
>
> Set priority and effort separately using the tracker’s fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-properties-home) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)
>
> | Role | Priority |
> | --- | --- |
> | Area | Rank by how early and how heavily core delivery depends on it. |
> | Audit | Rank by ongoing domain risk. Schedule runs by last report, cadence and recent changes. Rank findings separately. |
> | Feature | Rank within its milestone. **Critical** means required for the objective, **High** a core capability, dependency or safeguard, **Medium** supporting work, and **Low** a narrow improvement or evaluation. |
> | Task or bug | Rank by impact, urgency and blockers. |
>
> - **Estimate only tasks and bugs.** XS covers one file and its test, S one surface, M one package or pattern sweep, L several packages or clients, and XL a new subsystem.
> - **Close a feature** when all children are closed and the outcome meets its acceptance criteria. If work remains, file the missing task or bug. Check Linear’s parent auto-close setting before treating Done as acceptance. [Linear status automation](https://linear.app/docs/parent-and-sub-issues#status-automation)
> - **Merge duplicates** into the issue with the most useful history. Transfer unique context and children, cross-link both issues and close the duplicate.
> - **Assess release readiness** from accepted outcomes and open blockers. GitHub’s milestone percentage counts every member item, including feature parents, children and the management thread.
>
> ## Keep filing instructions discoverable
>
> | Where agents look | What to put there |
> | --- | --- |
> | Agent rules and standing prioritisation review | Link this guide at the tracker entry point. |
> | Milestone or collection description | Start with the local guide and management issue identifiers, then give the objective and inclusion rule. Use GitHub milestones, Linear projects or milestones, or Jira versions. |
> | Role and phase descriptions | Give the inclusion or transition rule and the guide identifier. Use label descriptions, work-type instructions or the filing form. |
> | Filing templates | Link the guide before the first input. If a surface lacks editable instructions, use the project overview or filing form. |
> | Management comments | Date decisions, give reasons and link affected issues. Record audit runs, area-boundary changes and release scope moves in their respective threads. Rank snapshots by descending priority, unassigned last. Use the board for live order. |
>
> Update this guide and the affected descriptions together when a rule changes.
>
> ## Practice behind these rules
>
> | Practice | Source |
> | --- | --- |
> | Break large issues into smaller deliverables and group them under a goal. | [GitHub Projects best practices](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects) |
> | Order and refine backlog items. Check completed work against a shared Definition of Done. | [Scrum Guide](https://scrumguides.org/scrum-guide.html) |
> | Schedule audits by documented risk and revise the plan as risks change. | [Global Internal Audit Standards, §9.4](https://www.theiia.org/globalassets/site/standards/globalinternalauditstandards_2024january9_printable.pdf) |
>
> The hierarchy, matching GitHub types and labels, estimates on executable work and one management thread per milestone are bkit conventions.

</details>

## Issue comment — no date, counts as oldest

A consumer’s seed template for tracker https://github.com/cbartens/bkit/issues/1079#issuecomment-7123057938

---

> [!CAUTION]
> **Purpose:** File, route and close work in the connected tracker.
>
> **Rules:**
>
> - Search open and closed issues before proposing work.
> - Create an issue once the owner authorises it.
> - Keep current scope in the description and decisions in dated comments. Workflow input comes from the description and human comments.

## Issue hierarchy at a glance

Solid arrows show delivery ownership and the dotted arrow links an audit to a finding. Box annotations show GitHub metadata.

```mermaid
---
config:
  block:
    padding: 12
---
block-beta
    columns 3
    block:parents:3
        columns 3
        area("<strong style='font-size:18px'>Area (parent)</strong><br/>Label: area") space audit("<strong style='font-size:18px'>Audit (parent)</strong><br/>Label: audit")
        space:3
    end
    block:delivery:3
        columns 3
        space caption["Milestone"] space
        first("<strong style='font-size:18px'>Feature A (parent)</strong><br/>Type/Label: feature") second("<strong style='font-size:18px'>Feature B (parent)</strong><br/>Type/Label: feature") space
        space:3
        taskA("<strong style='font-size:18px'>Task A (child)</strong><br/>Type/Label: task") taskB("<strong style='font-size:18px'>Task B (child)</strong><br/>Type/Label: task") bug("<strong style='font-size:18px'>Bug A (child)</strong><br/>Type/Label: bug")
    end

    style parents fill:none,stroke:none
    style delivery fill:#f0f3f7,stroke:#8491a3
    style caption fill:none,stroke:none,color:#253247,font-size:18px,font-weight:bold
    classDef areaBox fill:#dcecfb,stroke:#799bc1,color:#173651,font-size:13px
    classDef auditBox fill:#eee5f7,stroke:#a48aba,color:#49335a,font-size:13px
    classDef featureBox fill:#d7f0e9,stroke:#73a798,color:#1c4138,font-size:13px
    classDef taskBox fill:#fff2cd,stroke:#bc9b50,color:#4b3d1d,font-size:13px
    classDef bugBox fill:#fce3df,stroke:#c58a80,color:#572b26,font-size:13px
    class area areaBox
    class audit auditBox
    class first,second featureBox
    class taskA,taskB taskBox
    class bug bugBox

    area --> first
    area --> second
    first --> taskA
    second --> taskB
    second --> bug
    audit -. "discovered" .-> bug
```

## File an issue

1. Choose the role and parent below. The parent owns the outcome. The assignee does the work.
2. Give the issue a title of at most 70 characters (about two mobile lines).
3. Assign the earliest milestone that needs the outcome. Keep a feature and its open and closed children together. Split later work when it has an independent outcome.
4. Set the role, parent, milestone, status, priority, applicable estimate and blockers. Preserve unrelated metadata.

<!-- prettier-ignore -->
| Role | Parent or milestone | Description |
| --- | --- | --- |
| Area | Standing Areas collection | Define responsibilities, boundaries and where neighbouring areas take over. |
| Feature | One area and one delivery milestone | Describe one observable outcome, its acceptance criteria and any design or plan. |
| Task | Its feature, or its area for standalone work | Specify the change and how to verify it. |
| Bug | Its feature, or its area for a standalone defect | Record expected and observed behaviour, reproduction steps and evidence. |
| Audit | Standing Audits collection | Reuse one parent per shipped bkit audit template. Record its title, scope, cadence and rerun triggers. |
| Management | One open thread per milestone | Define the objective, inclusion criteria and priority rules. Link members in comments so they keep their delivery parents. |

Leave the milestone empty for this cross-milestone guide. Without a connected tracker, maintain the area map in the repository and skip remote writes.

<!-- prettier-ignore -->
| Tracker | Role and parent | Milestone and status |
| --- | --- | --- |
| GitHub | Use sub-issues. Pair Feature, Task and Bug types with their matching lowercase labels. Standing issues take one of `area`, `audit`, `manage` and no issue type or delivery-role label. Use `Area: `, `Feature: ` and `Manage: ` prefixes, the audit template title, an action for a task and a symptom or correction for a bug. [Sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) · [Issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types) | Set the repository milestone. Add the issue to Projects and set Status and Priority. [GitHub planning and tracking](<https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/planning-and-tracking-work-for-your-team-or-project>) · [GitHub milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones) |
| Linear | Use role labels and native parent/sub-issues. [Linear parent and sub-issues](https://linear.app/docs/parent-and-sub-issues) | Set the project, its milestone if used, and team issue status. [Project milestones](https://linear.app/docs/project-milestones) |
| Jira | Use a permitted work type and parent level. If the hierarchy cannot express the area, use the agreed area field or link. Use an administrative type for standing work. [Jira work types and hierarchy](https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types) | Set **Fix versions** for releases where enabled, the agreed grouping for standing work, and the workflow status for progress. [Jira versions](https://support.atlassian.com/jira-software-cloud/docs/view-and-manage-versions-in-business-projects/) |

Match area names and scope to the responsibility map (`docs/components.md` until migrated to `docs/areas.md`). Link the area’s section and applicable migration rules. Use `docs/capabilities.md` for an operation’s implementing module, callers and bypasses across areas.

## Choose a filing template

Choose by evidence. Use `bkit-idea.yml` for an unresolved outcome, `bkit-change.yml` for settled work (including a plan-ready feature), and `bkit-bug.yml` for a defect. Verify the role and routing label after filing. For standing issues, use the role table.

<!-- prettier-ignore -->
| Tracker | Filing rule |
| --- | --- |
| GitHub | **Issues → New issue** loads forms from `.github/ISSUE_TEMPLATE/` on the default branch. Older forms apply `enhancement` or `bug` and omit the type. Set both `type` and `labels` when maintaining forms. [GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) |
| Linear and Jira | Follow the shipped GitHub forms in `.bkit/templates/.github/ISSUE_TEMPLATE/` as closely as possible. Use native fields for metadata and the description for headings, evidence and machine-read references. [Linear issue templates](https://linear.app/docs/issue-templates) · [Jira Cloud description templates by work type](https://support.atlassian.com/automation/kb/how-to-set-a-default-description-template-for-an-issue-type-in-jira-cloud) |

## Write the body

Use these literal `###` headings, including in a plain issue when a form is unavailable. The role stays the same as work advances.

<!-- prettier-ignore -->
| Form | Required headings | When applicable |
| --- | --- | --- |
| Idea | `Problem`, `Outcome` | `Success criteria`, `Constraints and non-goals`, `Decisions already made`, `Open questions`, `References` |
| Change | `Narrative`, `Success Criteria`, `Derived Test Matrix`, `Tasks` | `Edge Cases`, `Open Questions & Assumptions`, `Breaking Changes & Naming`, `Out of Scope`, `References` |
| Bug | `Failing test or CI run` (enter `none yet` if needed), `What happened`, `What should happen`, `Steps to reproduce` | `How often`, `Affected area`, `Where and when`, `Evidence`, `References` |

For an executable change, follow these steps.

1. Give up to five observable success criteria.
2. Record edge cases as `Scenario | Expected Behavior`.
3. Write test rows as `Test description | Type | Target file`. Assign each to one task at the lowest test tier that verifies it.
4. Number tasks in build order. Use `DEPENDS ON` for prerequisite task numbers.
5. For each task, name the files or symbols to create, read, update or delete, the done condition and a test that fails before the change.

```markdown
<!-- bkit:group 1 start -->
### TASK GROUP 1: Input validation
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Reject an empty name
  - **UPDATE:** `saveItem` in `src/items.ts`: validate the name
  - **DONE WHEN:** saving an empty name returns a validation error
  - **TEST FIRST:**
    - `tests/items.test.ts` `rejects an empty name` fails because the item is saved
<!-- bkit:task 1 end -->
<!-- bkit:group 1 end -->
```

For docs, configuration, pure refactors or end-to-end/live-only coverage, use `n/a — <reason>` under `TEST FIRST` with owner confirmation. For a manual task, give the action, context and done condition.

## Route and hand off work

Give delivery work exactly one `next:*` label before its first workflow. Standing issues and this guide need none. Substitute the tracker key for `<issue>`, such as `#123` on GitHub or `TEAM-123` on Linear or Jira.

<!-- prettier-ignore -->
| When | Label | Command |
| --- | --- | --- |
| Material questions remain | `next:design` | `/bkit-design <issue>` |
| The outcome is settled and implementation needs planning | `next:plan` | `/bkit-plan <issue>` |
| A checked plan or detailed change is ready | `next:build` | `/bkit-build <issue>` |
| A defect needs diagnosis | `next:debug` | Run `/bkit-debug <issue>` on the fix branch. Add `[repro]` when no failing test or CI run exists or `[soak]` for intermittent failures. |
| Shipping is the first workflow | `next:ship` | `/bkit-ship <issue>` |

### Put task groups in the issue or run planning first?

<!-- prettier-ignore -->
| Can someone implement and verify the change from the issue? | Route |
| --- | --- |
| **Yes.** For example, reject an empty name, display the error and test both behaviours. | Use the **Well-defined change** form or its headings. Put criteria, tests and ordered task groups in the issue, even if it takes several groups. Build converts the issue to a plan when needed, checks it and implements it. |
| **Implementation decisions remain.** For example, a migration needs a backfill sequence, verification gates and a rollback strategy. | Record the outcome, constraints and references. Run planning first and review the generated plan before build. Planning uses `docs/templates/bkit-plan.md`. [shipped plan template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-plan.md) |

Both routes produce `docs/plans/{YYYYMM}/{FID}-plan.md` using the feature’s first workflow month and identifier. Keep task groups there once it exists. Link the plan from the issue and the issue under **Related Issues** in the plan. Record scope changes on the issue for build to reconcile.

<!-- prettier-ignore -->
| Phase event | Tracker action |
| --- | --- |
| Review an open feature | Use `bkit:plan` for a completed plan covering the feature, otherwise `bkit:design` for a completed design. Preserve a later active phase. A child-only artifact counts for that child. With neither artifact, use the readiness table. |
| Start a phase | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label. Clear previous phase, next-step and failure labels. Set the active status. |
| Hand off | Retain the phase label through review. Design leads to plan, plan to build, and build or debug to ship. Add `bkit:failed` on failure. A human opts in to `bkit:auto`. |
| Accept | Ship sets `bkit:merged` and leaves the issue open for the owner to review and close. |

Map active and review to GitHub Project Status, Linear team status or Jira workflow transitions.

## Record dependencies and evidence

- Keep a single proposed plan on its design issue. For multiple plans, propose one issue per plan in dependency order, with its workstreams and prerequisite issues.
- Cite issues by key, title and URL, documents by path and section, and ledger entries by path and key. Put applicable machine-read fields under `### References`.

```markdown
**Parent design:** [<feature-id>-design.md](<URL-of-design-file>)
**Workstreams:** WS-1, WS-2
**Audit reports:** docs/audits/<YYYYMM>/<audit>.md (findings <finding-id>)
```

**Blockers.** If B needs A to finish, A blocks B. Record the native dependency where available. Keep B out of build while any prerequisite is open.

<!-- prettier-ignore -->
| Tracker | Record the dependency |
| --- | --- |
| GitHub | On B, add A under **Blocked by**. [GitHub issue dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies) |
| Linear | On B, add A under **Blocked by**. A shows **Blocks** B. [Linear blocked and blocking issues](https://linear.app/docs/issue-property#blocked-and-blocking) |
| Jira | Link A to B with **blocks**. B shows **is blocked by** A. [Jira work item links](https://support.atlassian.com/jira-software-cloud/docs/link-issues/) |

If bkit reads GitHub blockers from the issue body, also paste this block into B without the fences. Replace `#123` with A’s issue number and keep the list in sync with native links. Linear and Jira use their native relations.

```markdown
###### bkit:blocked-by start
- #123
###### bkit:blocked-by end
```

**Audit runs**

1. Put the template path, report path (`docs/audits/<YYYYMM>/<slug>.md`) and this command in the audit parent. `@bkit-audit-generate docs/templates/bkit-audit-<slug>.md <issue>`. [Shipped audit templates](https://github.com/cbartens/bkit/tree/main/.bkit/core/docs/templates) · [Security Audit template](https://github.com/cbartens/bkit/blob/main/.bkit/core/docs/templates/bkit-audit-security.md) · [General template adoption guide](https://github.com/cbartens/bkit/blob/main/.bkit/templates.md)
2. Post a dated `### Audit Summary: <slug>` comment with the report, coverage gaps, findings and next trigger.
3. File each finding as a task or bug under its delivery feature or area. Cross-link the finding and audit with ordinary references so closing the finding leaves the audit open.

**Tracker writes**

- For a workflow result, use the step’s bkit tracker command. On exit 80 or `tracker.done: false`, use the configured tracker connector for the indicated fallback. Post supplied comment payloads verbatim.
- Outside workflows, post a Markdown comment with the outcome and evidence on each issue affected by a material change or blocker.
- Reserve `###### bkit:generated` for workflow output. To exclude earlier context, get owner confirmation and put `###### bkit:ignore-earlier` on its own line.

## Rank and close issues

Set priority and effort separately using the tracker’s fields. [GitHub Project single-select fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields) · [Linear issue properties](https://linear.app/docs/issue-properties-home) · [Jira estimation](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/)

<!-- prettier-ignore -->
| Role | Priority |
| --- | --- |
| Area | Rank by how early and how heavily core delivery depends on it. |
| Audit | Rank by ongoing domain risk. Schedule runs by last report, cadence and recent changes. Rank findings separately. |
| Feature | Rank within its milestone. **Critical** means required for the objective, **High** a core capability, dependency or safeguard, **Medium** supporting work, and **Low** a narrow improvement or evaluation. |
| Task or bug | Rank by impact, urgency and blockers. |

- **Estimate only tasks and bugs.** XS covers one file and its test, S one surface, M one package or pattern sweep, L several packages or clients, and XL a new subsystem.
- **Close a feature** when all children are closed and the outcome meets its acceptance criteria. If work remains, file the missing task or bug. Check Linear’s parent auto-close setting before treating Done as acceptance. [Linear status automation](https://linear.app/docs/parent-and-sub-issues#status-automation)
- **Merge duplicates** into the issue with the most useful history. Transfer unique context and children, cross-link both issues and close the duplicate.
- **Assess release readiness** from accepted outcomes and open blockers. GitHub’s milestone percentage counts every member item, including feature parents, children and the management thread.

## Keep filing instructions discoverable

<!-- prettier-ignore -->
| Where agents look | What to put there |
| --- | --- |
| Agent rules and standing prioritisation review | Link this guide at the tracker entry point. |
| Milestone or collection description | Start with the local guide and management issue identifiers, then give the objective and inclusion rule. Use GitHub milestones, Linear projects or milestones, or Jira versions. |
| Role and phase descriptions | Give the inclusion or transition rule and the guide identifier. Use label descriptions, work-type instructions or the filing form. |
| Filing templates | Link the guide before the first input. If a surface lacks editable instructions, use the project overview or filing form. |
| Management comments | Date decisions, give reasons and link affected issues. Record audit runs, area-boundary changes and release scope moves in their respective threads. Rank snapshots by descending priority, unassigned last. Use the board for live order. |

Update this guide and the affected descriptions together when a rule changes.

## Practice behind these rules

<!-- prettier-ignore -->
| Practice | Source |
| --- | --- |
| Break large issues into smaller deliverables and group them under a goal. | [GitHub Projects best practices](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects) |
| Order and refine backlog items. Check completed work against a shared Definition of Done. | [Scrum Guide](https://scrumguides.org/scrum-guide.html) |
| Schedule audits by documented risk and revise the plan as risks change. | [Global Internal Audit Standards, §9.4](https://www.theiia.org/globalassets/site/standards/globalinternalauditstandards_2024january9_printable.pdf) |

The hierarchy, matching GitHub types and labels, estimates on executable work and one management thread per milestone are bkit conventions.

## Issue comment — no date, counts as oldest

2026-11-24 · Tracker organisation

Filed [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079) as a **Feature** under [#1084 — Area: Tracker and evidence connections](https://github.com/cbartens/bkit/issues/1084) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Status: In progress · Priority: Medium.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->
