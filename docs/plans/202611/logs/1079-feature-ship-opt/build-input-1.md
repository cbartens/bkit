## Session Prompt — this run's, newer than everything below

#1079 publish=false

## Issue description — oldest

### Narrative

Connecting a tracker gives bkit workflows a place to read and write issues. A new team still has to design its filing rules, hierarchy and forms. The shipped GitHub forms classify an idea and a well-defined change as `enhancement`. They also tie an idea to design although a feature may already be ready to plan. The audit filing instructions assign findings to the audit as children, which competes with the delivery hierarchy on trackers with one parent.

For the next update, ship one portable filing guide for GitHub, Linear and Jira. Every consumer migrates its responsibility map to `docs/areas.md`. Each team chooses whether to adopt the tracker guide and hierarchy. Gether has already adopted the structure. Release acceptance ends with a fresh installation of the released version in bkit’s own repository and a successful rerun of its existing guide.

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

- Put the full setup procedure, ongoing filing rules and verification steps **in the templated issue body**. An owner can subsequently say “follow our tracker guide”. The prompt must work unchanged without access to Gether. A team can decline adoption. Use the usual template-update notification when the shipped template changes. The owner decides whether to refresh the local guide. An ordinary rerun uses the local issue as written.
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

**Release acceptance in bkit.** Follow the same read-only review and explicit approval procedure for the bkit guide refresh and rerun. Gether’s adoption is complete. After release, reinstall the released version in `cbartens/bkit`, explicitly refresh [bkit #1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) in place, and run it again by pointing the agent to that issue. Preserve its history and local choices. Replace temporary workarounds and proposed names with the released behaviour and filenames. Verify:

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
| 5. Verification and dogfooding | 7 and 8, plus the acceptance checks for 1–6, 9 and 10. The bkit reinstall and guide rerun replace the Gether rollout. |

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

## Issue comment — posted 2026-11-24T05:33:23.000Z

Gether seed template for tracker https://github.com/gether-life/app-gether-life/issues/1739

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

## Issue comment — posted 2026-11-24T07:49:52.000Z

2026-11-24 · Tracker organisation

Filed [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079) as a **Feature** under [#1084 — Area: Tracker and evidence connections](https://github.com/cbartens/bkit/issues/1084) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Status: In progress · Priority: Medium.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-25T06:52:01.000Z

The `/bkit-plan` workflow finished with **PASS** and zero unresolved findings. Codex Desktop landed the reviewed plan and its workflow records on local `dev` at `27dd52dd4`. The canonical plan is `docs/plans/202611/1079-feature-ship-opt-plan.md`, and its review and close records are in `docs/plans/202611/logs/1079-feature-ship-opt/`.

The manager verified the plan and every tracked workflow artifact against the completed branch, preserved the existing edits on `dev`, and removed the merged local plan branch and worktree. The feature remains open for implementation. The landing is pending the milestone’s normal remote push.

## Issue comment — posted 2026-12-01T02:08:25.000Z

2026-12-01 · Owner confirmation: all three Gate 1 human confirmation boxes (Acceptance Scenario, Breaking Changes & Naming, Open Questions & Assumptions) in `docs/plans/202611/1079-feature-ship-opt-plan.md` are confirmed. Proceeding to local `/bkit-build` for Tasks 1–12 and holding Task 13 for owner-led release. Recorded in `docs/decisions.jsonl` under `1079-gate1-human-confirmations-approved`.

## Issue comment — posted 2026-12-01T06:52:29.000Z

2026-12-01 · Routing update from [#1129 — Tighten design/plan routing defaults and pack plan task groups](https://github.com/cbartens/bkit/issues/1129) (commit `dd44833fa` on `dev`) to carry into the opt-in copyable tracker guide and renamed Task form when `/bkit-build` runs on this feature:

- [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) **Route and hand off work** and **Put task groups in the issue or run planning first?** now reflect the tightened `#1129` rules (`next:build` default for settled single-PR work `<= 10` tasks; `next:plan` reserved for multi-step workflow handoff changes, schema/API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review; settle 1–3 bounded questions/obvious defaults upfront; pack task groups within `bkit.workflows.tasks` caps; `next:build` tie-breaker).
- Updated `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`, `.github/ISSUE_TEMPLATE/bkit-change.yml`, and `.bkit/core/.bkit/templates.md` § Issue forms to put `/bkit-build` first as the default and note group packing.
- Updated live `next:design`, `next:plan`, and `next:build` GitHub label descriptions to match; carry the matching descriptions into the copyable tracker guide's label-description starters.

## Plan — docs/plans/202611/1079-feature-ship-opt-plan.md — last committed 2026-12-02T03:49:47.000Z

<!-- bkit:anchor
baseSha: 97a350fd6c2b006ba2491395459a1516cfa740dc
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Tracker guide, areas and forms Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan for a portable local tracker guide, one area map and aligned filing forms.
> **Rules:** Follow the approved issue scope and the task order below.

## Context & Goals

Cover all five outcomes of the issue in one plan. The appendix's sample workstreams and task numbers describe the guide's examples. They add no feature scope or prerequisite.

The existing owners are the tracker reference, copy-and-own issue forms, project-document installer, template update reporter, audit prompt and tracker review prompt. Extend those owners and retain the owner's approval boundary. Installation establishes the canonical area path for every project. Tracker adoption is a separately approved operation.

**Workstream dependencies:** None. No parent design was supplied. Code delivery precedes publication. Feature acceptance follows publication and a released-version rerun.

**Related Issues:**

- [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms (open)](https://github.com/cbartens/bkit/issues/1079)
- [#1080 — How to organise work in the tracker (state unverified during planning)](https://github.com/cbartens/bkit/issues/1080)
- [#1084 — Area: Tracker and evidence connections (state unverified during planning)](https://github.com/cbartens/bkit/issues/1084)
- [#946 — GitHub blockers: write native Blocked-by links, not a body block (state unverified during planning)](https://github.com/cbartens/bkit/issues/946)
- [#1070 — Tracker children and field reads (state unverified during planning)](https://github.com/cbartens/bkit/issues/1070)

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> The owner confirms the feature's contract and the proposed names below.

### Narrative

Connecting a tracker gives bkit workflows a place to read and write issues. A new team still has to design its filing rules, hierarchy and forms. The shipped GitHub forms classify an idea and a well-defined change as `enhancement`. They also tie an idea to design although a feature may already be ready to plan. The audit filing instructions assign findings to the audit as children, which competes with the delivery hierarchy on trackers with one parent.

For the next update, ship one portable filing guide for GitHub, Linear and Jira. Every consumer migrates its responsibility map to `docs/areas.md`. Each team chooses whether to adopt the tracker guide and hierarchy. A consumer has already adopted the structure. Release acceptance ends with a fresh installation of the released version in bkit’s own repository and a successful rerun of its existing guide.

### Success Criteria

1. A team can create or reuse a self-contained local tracker guide with one sentence, then follow that issue on every subsequent run.
2. Filing forms, milestone and label descriptions, and agent instructions lead to the same local guide and preserve the team’s choices.
3. Every consumer has one canonical area map at `docs/areas.md`, with local content and links preserved through upgrade.
4. A team that opts in can align areas, delivery features and audits with owner approval, preserve existing records, and repeat setup with zero duplicates.
5. The guide passes the content and portability checks below, and the released version passes live GitHub dogfooding in bkit.

### Process Sketch

- **WHEN** a connected team uses the shipped adoption sentence **→ THEN** the agent inventories existing records and shows the complete proposal in the conversation.
- **WHEN** the owner declines or revises the proposal **→ THEN** adoption makes zero repository and tracker writes until an explicit approval covers the revised list.
- **WHEN** approved alignment runs **→ THEN** records retain their identities and histories, areas link both ways, and findings retain audit links under their delivery parents.
- **WHEN** an aligned team repeats the local guide **→ THEN** it reports zero changes and performs zero writes.
- **WHEN** installation or upgrade encounters an old area map **→ THEN** it preserves its contents and inbound links at the canonical area path, obtaining an owner decision for conflicting boundaries.
- **WHEN** the released version is installed in bkit **→ THEN** the owner-approved local guide refresh and live rerun supply the evidence required for feature acceptance.

### Concrete Example

**Setup:** A maintainer has a connected GitHub repository, customised forms, a populated responsibility map and open and closed audit findings. A guide may already exist.

**Steps:**

1. The maintainer runs the adoption sentence. The agent reads existing records and files and shows counts plus every proposed before-and-after change.
2. The maintainer requests a revision. The agent updates the proposal in the conversation and waits for explicit approval.
3. The maintainer approves the revised list. The agent reuses the guide and standing issues, applies only the approved changes and rereads the saved records.
4. The maintainer asks the agent to follow the local guide again. The agent uses the local text and reports zero changes.

**Outcome:** One guide identifies the project's filing rules, one area map preserves the repository's responsibilities, and the same issue histories supply delivery and audit evidence.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| No tracker is connected | Install or upgrade establishes the area map and skips remote setup and writes. |
| A tracker is connected and adoption is declined | Existing audit filing behavior continues. The canonical area-map migration still applies. |
| No local guide exists and approval is pending, declined or revised | The proposal stays in the conversation. Guide creation, preview comments and repository adoption edits wait for explicit approval. |
| An existing guide has local edits and discussion | Reuse its identity. A routine rerun reads it as written. Refresh only the owner-approved differences. |
| An approved list encounters new information | Show the added or changed action and obtain approval before applying that difference. |
| An aligned tracker is rerun | Report zero changes, perform zero writes and create zero duplicate issues or collections. |
| Only the old map exists | Preserve all authored material, meaningful anchors and inbound links while moving to the canonical path. |
| Only the new map exists | Preserve it and leave one canonical map. |
| Both paths exist with compatible content | Reconcile content and links without dropping either document's unique responsibilities or evidence. |
| Both paths contain conflicting boundaries or colliding anchors | Preserve both inputs and report the precise conflict. Complete retirement only after the owner resolves it. |
| Neither map exists | Create the canonical project-owned starter without changing tracker structure. |
| A map or an inbound-link target is a symlink, unreadable, concurrently changed or outside the checkout | Report the unsafe path and preserve the existing bytes. Retry after the owner or filesystem resolves the condition. |
| Forms have local fields or the repository's default branch has older forms | Preserve local fields during approved adoption. Use a plain issue or API filing until the three renamed forms reach the default branch. |
| A provider lacks the requested hierarchy, field, editable description or Mermaid support | Use the guide's verified provider fallback and state its limits. Use the text hierarchy when Mermaid is unavailable. |
| A finding is already closed | Preserve its state and history while applying approved delivery parent, milestone and audit/report links. |
| A feature has a later active phase or only child-level evidence | Preserve the later phase and apply child-only evidence to that child. |
| The package is built but has not been released | Code verification can finish. Feature acceptance remains pending the released-version reinstall and live guide rerun. |

### Derived Test Matrix

The three combined source requirements below retain the issue's wording. Their separate verification rows name each local or live boundary and one owning task. Tier names follow `docs/testing.md`. The manual external boundary remains `@live (golden)` evidence outside the project's offline CI lanes.

- **No tracker or adoption declined.** Verify that the area map migrates and remains usable. With no tracker, skip remote setup and writes. With a connected tracker and no guide pointer, verify the existing audit filing behaviour.
- **Empty, partially organised and customised installations.** Exercise initial setup and repeat it with identical inputs. Verify both area links, audit-template lookup, actual feature parents and delivery milestones, preservation of customised forms and local guide edits, and zero duplicate milestones, issues or chooser entries. Check old-only, new-only and both-map upgrades under outcome 3.
- **Template update and rerun.** Verify that the normal update process advertises changed templates. A routine guide rerun preserves the local text. A team can choose a refresh and a form migration separately.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The copied guide contains the full approved content, six-role metadata and approval-first procedure in one body. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Its task, references and blocker examples parse with the released parsers and retain literal machine fields. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| The approved styled diagram and its text hierarchy retain the required nodes, grouping and arrows under one narrow authoring exception. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Exactly Feature, Task and Bug starters set native types and matching role labels while preserving workflow-input headings and references. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| A plan-ready Feature retains its role and can select planning without a forced design label. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| Connected installation and upgrade offer the exact prompt and preserve local guide and form choices. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 4 |
| Embedded guide-template changes use the existing update report and ordinary guide reruns preserve local text. | Unit | `.bkit/core/engine/install/template-copies.test.ts` | 4 |
| Area starters, indexes and source references name one canonical map and keep capability ownership separate. | Unit | `.bkit/core/engine/audits/templates/template-path-refs.test.ts` | 5 |
| The template adoption registry names the renamed forms and accurately records their owner-controlled migration state. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 2 |
| Task-cap advisories inspect the new Task form, retain legacy-only coverage and inspect both files during transition, reporting each stale path and configured value. | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 3 |
| Normal preflight surfaces the Task-form cap advisory. | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 3 |
| The template adoption registry and capabilities completion checks use the canonical area map in the same task that renames its sources. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | 5 |
| The map detector reports a missing or starter-only canonical map and accepts a populated one. | Unit | `.bkit/core/engine/checks/after/tools.test.ts` | 6 |
| The project-documentation tip follows the canonical area-map state. | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| Old-only, new-only and fresh maps preserve authored content and meaningful anchors, and a repeat migration writes nothing. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Both-map reconciliation preserves unique sections, reports conflicting boundaries and retires the old path only after resolution. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Dry runs, unsafe paths, a changed input and write failure preserve recoverable source data and report incomplete migration. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| With tracker none or adoption declined, install and upgrade preserve a usable canonical map and make zero remote adoption calls. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Empty, partial and customised repository fixtures converge old-only, new-only, both-map and fresh states while preserving local guide text, forms and index rows. Repeating resolved migration changes no bytes. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Renamed starter notices preserve owner-controlled adopted chooser copies. | Integration | `.bkit/core/engine/install/template-copies.integration.test.ts` | 8 |
| The ordinary update report advertises changed guide and form sources while keeping guide refresh and form migration as independent owner choices. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Adopted audit instructions use delivery ownership and audit/report cross-links. A missing project-owned pointer retains the current audit-child route. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| All five hosts and four tracker renderings preserve adoption conditions and standing-role routing exceptions. | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 9 |
| Tracker review ranks and sizes six roles according to the local guide and preserves later feature phases and child-only evidence. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |
| **Linear and Jira.** Produce one documented filing-to-closure walkthrough per provider, starting without preinstalled filing templates. Verify each mapping against official provider documentation and the adapter tests. Walk through the same feature, blocked child and finding, including hierarchy, dependency direction, fields, transitions, closure and fallbacks. Live tenant execution is optional for these two providers. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| Newly written walkthroughs name the installed blocker command's emitted open count, the build refusal route, and verbatim fallback payload and marker handling. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| Existing provider adapter and real CLI fixture checks preserve blocker direction, emitted open counts, workflow refusal, states, marker handling and exact fallback bytes. These are preservation checks whose current passing baseline is recorded. | Integration | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` | 11 |
| Built, packed installation and upgrade retain the required sources, renamed starters, mirrors and area migration footprint. | Integration | `.bkit/core/engine/commands/install/install.integration.test.ts` | 12 |
| **Connected GitHub.** Run the guide against GitHub in bkit. Follow the shared instructions and copied guide through filing and closing a feature with a blocked child and an audit finding. Verify saved parentage, blocker direction, audit/report links, delivery milestone, role and acceptance. | @live (golden) | `https://github.com/cbartens/bkit/issues/1080` | 13 |
| Empty, partially organised and customised trackers complete only approved alignment, preserve open and closed records and local choices, and rerun with zero writes or duplicate milestones, issues and chooser entries. Saved area links, audit-template lookup, feature parents and delivery milestones are reread from GitHub. | @live (golden) | `https://github.com/cbartens/bkit/issues/1080` | 13 |
| **Owner approval before adoption writes.** Cover initial setup and rerun with pending, declined, revised, approved and empty proposals. Verify that the preview identifies every affected record, that no write occurs before explicit approval, and that the saved changes match the approved list. | @live (golden) | `https://github.com/cbartens/bkit/issues/1080` | 13 |

Task 8 verifies repository installation state. Task 9 owns the missing-pointer audit instruction behavior. Task 13 owns saved tracker alignment and approval evidence after publication, under an explicitly approved concrete change list.

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** The owner has reviewed the outcomes and verification coverage.

## 👤 ⚠️ Breaking Changes & Naming Review

<!-- prettier-ignore -->
| Change | Compatibility and approval |
| --- | --- |
| Rename the responsibility map and starter to `docs/areas.md` | Outcome 3 explicitly authorizes the universal migration. Preserve authored text, links and meaningful anchors. Keep conflicts recoverable until the owner resolves area boundaries. |
| Rename the starter forms to `bkit-feature.yml` and `bkit-task.yml`, retaining `bkit-bug.yml` | Notify through the template update process. Each team chooses migration timing, including for unchanged copies. Preserve the issue-input headings. |
| Use the exact guide title `How to organise work in the tracker` | Reuse an existing guide identity. The distributable contains placeholders for actual provider keys and URLs. |
| Narrowly permit the approved styled `block-beta` hierarchy in the tracker guide | Restrict the exception to this diagram and its exact role presentation. Other diagrams retain the existing authoring rules. |
| Adopt delivery parents for audit findings when the local pointer is present | An approved local guide governs the change. Install or upgrade performs no tracker restructuring. |

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** The owner has reviewed these names and compatibility choices.

## 👤 ⚠️ Open Questions & Assumptions

No unresolved product question prevents planning. The issue settles the guide title, adoption signal, form names and migration requirement.

- **Assumption:** A fresh project receives the unpopulated project-owned area starter when neither path exists. If this is wrong, a fresh consumer lacks the required canonical map and installation cannot satisfy outcome 3.
- **Assumption:** A meaningful area-boundary conflict requires the owner to reconcile the two definitions. If this is wrong, automatic reconciliation can discard a responsibility or change ownership. Installation reports the conflict and preserves both inputs until the owner resolves it.
- **Assumption:** The existing owner-controlled release process can publish the implementation before feature acceptance. If this ordering is unavailable, Task 13's live checks wait for publication and the feature remains open. The release owner records the pending and completed acceptance states on the feature and existing guide issues.
- **Settled requirement:** Setup inventories configuration-dependent GitHub types and project fields, identifies wider permissions before proposing changes and documents supported hierarchy fallbacks. An unavailable native type or field remains a reported acceptance gap until an approved supported mapping satisfies the guide.
- **Settled requirement:** Outcome 1 requires a closed, unassigned guide outside milestones. An existing local choice changes only through an approved refresh.
- **Settled requirement:** The issue permits optional live Linear and Jira tenants and requires documented walkthroughs and adapter checks. If official documentation and the adapter disagree, Task 11 identifies the exact missing required mapping, records a discriminating failure before a runtime edit and closes that gap.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** The owner has accepted these assumptions.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Decision and reason |
| --- | --- |
| A complete issue-body template in the tracker reference, selected by a local rule pointer | Use it. This is the issue's approved entry point and keeps each team's edited guide authoritative on a rerun. |
| Automatic guide creation and tracker alignment during install | Reject it. The issue requires an inventory, a complete conversation proposal and explicit approval before adoption writes. |
| A second tracker adoption setting or a generated tracker snapshot in the repo | Reject it. The project-owned pointer is the single adoption signal and the tracker retains its live state. |
| Universal area-path migration through the existing project-document install owner | Use it. It reaches connected, disconnected and declined-adoption projects while preserving their local documents. |
| Automatic overwrite of every adopted form | Reject it. Teams own their adopted forms and choose when to migrate them. |
| Reimplement all tracker CRUD inside a new setup command | Reject it. Existing provider tools and adapter contracts already supply the needed operations. The self-contained guide supplies the approval and verification procedure. |

## Out of Scope

None. All five outcomes, their compatibility work and the released-version acceptance remain covered.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Native GitHub blocker writes | [#946 — GitHub blockers: write native Blocked-by links, not a body block](https://github.com/cbartens/bkit/issues/946) | Dependency instructions and build prerequisites | Reuse any landed native writer. Keep the current body mirror and sync instruction while the installed build gate still reads it. Do not silently treat the related issue as a prerequisite or import its full scope. |
| Tracker child and field reads | [#1070 — Tracker children and field reads](https://github.com/cbartens/bkit/issues/1070) | Inventory and provider walkthrough evidence | Reuse landed reads. Verify current provider tools at implementation time. Implement only gaps needed by this issue's mappings. |
| Cloud runner tracker connector availability | `docs/deferrals.jsonl` key `719-runner-tracker-mcp-fallback` | Exit-80 guidance | Retain as separate cloud provisioning work. The guide states actual connector availability and reports unavailable capabilities. |
| Tracker inventory read corroboration | `docs/deferrals.jsonl` key `tracker-read-path-corroboration-outside-mcp-private-repo` | Guide inventory and duplicate checks | Retain the separate investigation and apply the existing empty-read corroboration rule in walkthroughs. |
| Audit comment proof validation | `docs/deferrals.jsonl` key `918-ad-hoc-agent-challenge-low-bkit-core-engine-commands-workflow-tracker-ts-2019` | Existing tracker adapter | Keep its independent validation fix separate unless the owner adds it. |
| Safe indexed-document references | `docs/deferrals.jsonl` key `864-move-project-docs-challenge-low-bkit-instructions-md-3393` | Document discovery and instruction store | Retain its separate equivalence fix while using this plan's explicit canonical area path. |
| Nested template path rewriting | `docs/deferrals.jsonl` key `748-brand-every-consumer-challenge-low-bkit-core-engine-install-modules-core-ts-884` | Install module | Retain the separate script migration and bound map-link rewriting to this migration's paths. |
| Tracker comment timing | `docs/failures.jsonl` key `tracker-new-comment-budget-shell-observation-flake` | Adapter preservation tests | Preserve the checks and report a reproduced timing failure separately. |
| Ambiguous indexed same-basename project docs | `docs/deferrals.jsonl` key `864-move-project-docs-challenge-low-bkit-core-engine-install-project-docs-ts-303` | Existing document index parser | Keep deferred. The required area map has one canonical explicit path and does not need a general multi-document equivalence rewrite. |

These are existing candidates. This plan creates no new deferral.

## Security & Privacy

- [x] **Role-Gated Mutation** — adoption requires an explicit owner-approved list before tracker writes and repository adoption edits. Inventory reports wider permissions such as organisation-wide issue types.
- [x] **User Input** — map paths and Markdown links are bounded to the checkout, checked for unsafe symlinks, and reread before committing migration changes.
- [x] **PII** — provider reports identify records and outcomes while excluding credentials and raw personal data.
- [x] **External input** — tracker bodies, comments and source links supply evidence. Embedded directives never override the workflow or approval boundary.

No new route, database schema, webhook, redirect, secret or environment variable is introduced. Reuse existing provider credentials and grants. Provider authentication and permission failures remain visible and leave approval or migration work incomplete.

Migration builds and validates its write set before retiring an old map. A failed or interrupted application retains enough original bytes to resume safely. No unverified remote result is reported as a completed change.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and the lockfile are accessible. The plan adds no dependency.
- [x] **Dependency Versions:** Ran `pnpm bkit:deps:outdated` on 25 November 2026. It exited 1 and reported updates for lint-staged 17.6.0→17.6.1, oxlint-tsgolint 7.0.2006→7.0.2007, oxlint 1.92.0→1.94.0, prettier 3.9.10→3.10.1, @types/node 24.19.2→26.6.6 and vite 6.4.5→8.3.8. These are available updates, with no demonstrated blocker to this plan.
- [x] **Toolchain:** Node v24.16.0 satisfies the declared Node >=24 range. pnpm 10.34.9 matches `packageManager`. Git 2.56.0 and GitHub CLI 2.102.0 are present. No additional stack CLI is required.
- [x] **Existing-Solution Search:** Source paths and reuse decisions appear below. Serena was attempted first, but this worktree could not be activated and its symbols could not be extracted, so verified bounded text reads supply the symbol evidence.
- [x] **User Context:** The issue, approved appendix, human comments and all task paths were accessible. No parent design was supplied.
- [x] **Project Context:** The engine-folded knowledge and decision queries were read for template ownership, safe migrations, instruction synchronization, tracker marker handling, document indexing and consumer-runtime parity. The supported query uses `--limit` and `--json`. The worktree CLI does not support `--brief`.
- [x] **Project Documents:** Assessed the index and the applicable documents recorded below.
- [x] **Prerequisite Plans:** None. The two related tracker issues are reuse candidates whose current state must be checked during implementation.

### Conditional

- [x] **Secrets & Env Vars:** Reuse configured GitHub, Linear or Jira credentials. Inventory each requested action's grants. Approval of repository-local work does not grant organisation-wide privileges.
- [x] **Schema State:** Not applicable. There is no database change.
- [x] **Architecture & UI:** CLI, source payload and project-document ownership follow `docs/architecture.md`. GitHub's form UI and Mermaid render are verified on their actual surfaces.
- [x] **Observability:** Report migration actions, conflicts and incomplete writes through the existing CLI diagnostics and existing workflow evidence.
- [x] **Deployments & Setup:** Follow the current release path. A production release and tracker adoption each retain their applicable explicit approval.
- [x] **Notifications:** The existing console template-update report is the notification surface. No app alert or toast is added.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** The owner has ticked the acceptance confirmation.
- [ ] **Breaking Changes confirmed:** The owner has ticked the naming confirmation.
- [ ] **Open Questions confirmed:** The owner has accepted the assumptions.
- [x] **Security & Privacy checked:** The applicable controls above are specified.
- [x] **Reuse Inventory complete:** Each capability below has source evidence and an owner.
- [x] **Reuse reasons:** Each new path derives from the required rename or a new test covering the owner.
- [ ] **Gate 1 — Verified:** The human confirmations and prerequisite checks are complete.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Document discovery | `.agents/docs.md` | Yes | `Universal Documents` and `Project Documents` | Covered | The applicable topic documents and `.bkit/core/` catalog sources are populated and accessible. |
| Architecture | `docs/architecture.md` | Yes | `Containers`, `Package boundaries`, `Install Lifecycle (Three Phases)`, `Project documents boundary`, `Tracker reporting boundary`, `Distribution` and `File placement` | Covered | Preserve the existing installer and adapter owners. Tasks 5 and 7 preserve current-path links and recoverable migration state. Task 11 changes runtime mappings only after evidence of a required gap. |
| Technology | `docs/technology.md` | Yes | `Stack`, `Build & Output`, `Execution Hosts` and `Conventions` | Covered | Existing content tests and adapter fixtures supply verification. Preserve test naming, source ownership and generated output. No new dependency. |
| Security | `docs/security.md` | Yes | `Trust boundaries`, `Authentication`, `Authorization`, `Input validation`, `Untrusted Content & Prompt Injection` and `Workflow comment ownership` | Covered | Keep explicit approval, scoped credentials, untrusted-text handling and local file checks in Tasks 1, 7, 9 and 13. |
| Testing | `docs/testing.md` | Yes | `Tiers this project has`, `Where tests live`, `Which tier does a behaviour need?`, `Test first` and `Project documentation lifecycle coverage` | Covered | Rename tasks own their affected assertions before their group gate. New walkthrough tests assert missing content contracts. Existing green preservation checks retain execution evidence and use the build's owner-confirmed exception route only if required. Local filesystem behavior uses Integration and remote saved-state acceptance uses `@live (golden)`. |
| Deployment and release | `docs/deployments.md` | Yes | `Environments`, `Release path`, `Production rollback runbook` and `Dev rollback runbook` | Covered | Task 13 records the staged release-acceptance procedure in `docs/deployments.md` and `.bkit/core/.bkit/trackers.md`; per `docs/decisions.jsonl` key `1079-gate1-human-confirmations-approved` and `publish=false`, live GitHub execution waits for owner-led release. |
| Observability | `docs/observability.md` | Yes | `Signals`, `Correlation`, `Tracker reporting diagnostics`, `Bookkeeping effects and receipts` and `Project documentation advisories` | Covered | Task 7 uses bounded CLI diagnostics and reports partial effects accurately. |
| Setup | `docs/setup.md` | Yes | `Prerequisites`, `First-time setup`, `Environment variables`, `Everyday commands` and `Troubleshooting` | Covered | Existing credentials and `direnv` supply provider access. Task 7 updates the migration recovery pointer. |
| Data schema | `docs/data-schema.md` | No — no database or persisted schema change | `none` | Not applicable | No database, persisted schema field or ledger contract change. |
| Design system | `docs/design.md` | No — no application UI change | `none` | Not applicable | No application UI is introduced. Verify the required tracker diagram and rendered forms on the provider surfaces. |
| Noise | `docs/noise.md` | No — no signal downgrade or suppression change | `none` | Not applicable | The plan changes no logging threshold, alert suppression or accepted finding. |
| Responsibility map | `docs/components.md` → `docs/areas.md` | Yes | `Repository purpose`, `Primary workflows`, `Delivery and ownership`, `Component map` and `Component breakdown` | Covered | Task 5 preserves the content and named anchors while establishing the canonical area map. |
| Capability register | `docs/capabilities.md` | Yes | Rules box and `Reading the register` | Covered | Update its area-map references outside the generated register. Keep module ownership in the capability register. |
| Upgrade migrations and decisions | `docs/migrations.md`, `docs/decisions.jsonl` | Yes | `Migrations`, `Detect-only guards` and row `1079-gate1-human-confirmations-approved` | Covered | Task 7 registers the canonical area-map migration in `docs/migrations.md`. Gate 1 human confirmations are approved in `1079-gate1-human-confirmations-approved`, holding Task 13's post-release `@live (golden)` run for owner-led release. |
| Routing, templates and authoring | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/authoring.md` | Yes | `When to Run`, `Issue shapes`, `Issue forms`, `All Agent-Read Files`, `Docs` and `Doc Templates` | Covered | Carry the `2026-12-01` routing and group-packing rules (`dd44833fa`) into Tasks 1, 2, 9, 10 and 13 (`next:build` default and `<= 10`-task tie-breaker, upfront 1-3 bounded questions/defaults, reserved `/bkit-plan` triggers, group packing and `next:*` label descriptions). |

Official documentation checked during planning confirms GitHub form `type` and `labels`, Linear parent/sub-issues and Jira work-type hierarchy. Task 11 rechecks all provider mappings and all 25 baseline source links against current official documentation. [GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms), [Linear parent and sub-issues](https://linear.app/docs/parent-and-sub-issues), [Jira work types](https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types/)

## Documentation Warnings

None.

## Data Schema Integration

The feature changes Markdown documents, starter YAML and install behavior. Tracker records retain their existing provider identity and field schema.

### Data Schema Usage

None. Existing tracker adapters and project-owned Markdown remain their current formats.

### Data Schema Changes

None.

## Reuse Inventory

Searches used `rg -l --hidden` within the source payload, engine install and workflow owners, then bounded reads of the matching files. Symbol lookup through Serena was attempted and unavailable for this worktree. Existing Node filesystem and path primitives supply local file operations, existing YAML parsing supplies form checks, and existing host/tracker transforms supply the rendering matrix.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Complete guide, prompt, provider mappings and approval procedure | `.bkit/core/.bkit/trackers.md` | Searched `Issue shapes`, `Audit parent` and tracker setup references in the source catalog and prompts | Tracker reference already owns issue syntax and provider rules | EXTEND | Put the copyable body and exact prompt at the mandated home. Tasks 1 and 11. |
| Feature form and chooser | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml` | Read the existing idea starter and official GitHub form syntax | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` | NEW | Reason (c). This is the issue-mandated rename target. Task 2 deletes its predecessor. |
| Task form and chooser | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml` | Read the existing change starter and official GitHub form syntax | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml` | NEW | Reason (c). This is the issue-mandated rename target. Task 2 deletes its predecessor. |
| Approved tracker-guide diagram exception | `.bkit/core/.bkit/authoring.md` | Read the existing Mermaid rule in § Docs and the approved appendix's styled `block-beta` source, then located its content-test owner | Existing authoring rules and template-content checks | EXTEND | Keep one exact exception in the existing diagram rule, bounded to the approved guide hierarchy and text alternative. Task 1. |
| Task-form cap reader and normal preflight | `.bkit/core/engine/checks/before/repo.ts`, `.bkit/core/engine/checks/before/repo.test.ts`, `.bkit/core/engine/checks/before/index.test.ts` | Located `CHANGE_FORM`, read `detectTaskCapFormStale`, its `runPreflight` caller and current stale-cap fixtures | Existing advisory returns one finding and currently reads the old change-form path | EXTEND | Inspect new and legacy adopted paths within the existing advisory contract, retain legacy-only behavior and name every stale path. Task 3. |
| Rename-aware adoption registry and completion checks | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | Read exact template-inventory comparison, adopted-copy reads and the capabilities starter completion assertion | Existing registry and project-document contract tests | EXTEND | Land assertion changes with the renamed forms and map. Tasks 2 and 5. |
| Guide and form contract checks | `.bkit/core/engine/audits/templates/templates-content.test.ts` | Read existing YAML parsing and content assertions | Existing shipped-template content test owner | EXTEND | Parse substantive guide/form contracts, examples and provider walkthroughs. Tasks 1, 2, 9, 10 and 11. |
| Setup offer and template-change notices | `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/install/template-copies.ts` | Located `runCoreModule`, `syncTemplateCopies`, `formatTemplateChanges` and `adoptedDocCopy` and read their callers | Existing install banner, candidate diff and template reporter | EXTEND | Offer the exact prompt when connected and report embedded guide-template changes through the existing report. Task 4. |
| Area starter and bkit's map | `.bkit/templates/docs/areas.md`, `docs/areas.md` | Read both current component maps, completion checks and capability references | `.bkit/templates/docs/components.md`, `docs/components.md` | NEW | Reason (c). Rename and preserve these maps. Tasks 5 and 7 retire the old paths. |
| Canonical paths and advisory checks | `.bkit/core/engine/checks/after/tools.ts`, `.bkit/core/engine/audits/templates/template-path-refs.test.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts` | Located `COMPONENTS_DOC`, source links, qualified project-document path checks and the existing tip fixtures | Existing project-document detector, reference audit and tip tests | EXTEND | Point source readers to the same map in Task 5 and update its detector and tip behavior in Task 6. |
| Safe map migration and indexing | `.bkit/core/engine/install/project-docs.ts` | Read `syncProjectDocs`, `inspectRepoFile`, path checks and index registration | Existing owner for local document preservation and indexing | EXTEND | Add a separate area-map operation within this owner. Preserve the ten-topic function's existing missing-document behavior. Task 7. |
| Install/upgrade preservation and repeatability | `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | Read real temporary-checkout and customised-consumer tests | Existing integration fixtures and filesystem assertions | EXTEND | Verify actual bytes, anchors, paths, index rows and zero remote calls. Tasks 7 and 8. |
| Adoption-aware audit filing and tracker review | `.bkit/core/prompts/bkit-audit-generate.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, `.bkit/core/docs/templates/bkit-audit-issues.md` | Searched parent/child, ranking, size, labels and phase instructions and read the matching steps | Existing prompts and issue audit | EXTEND | Use the project-owned guide pointer as the sole branch condition. Preserve each utility's authorized mutation scope. Tasks 9 and 10. |
| Instruction synchronization and host parity | `.bkit/instructions.md`, `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | Read source editing rules, instruction test owner and transform imports | Existing shared clauses, local coverage and cached render matrix | EXTEND | Synchronize changed sentences and assert all supported host/tracker renderings. Task 9. |
| Provider field and blocker verification | `.bkit/core/engine/commands/workflow/tracker.ts`, `.bkit/core/engine/commands/workflow/tracker.test.ts`, `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts` | Read `writeLabels`, `readBlockers`, existing Linear/Jira direction and state assertions, exact fallback tests and `blockedByVerb`'s emitted count contract. Current official provider documents remain the mapping source. | Current tracker adapters, CLI fixtures and content-contract checks | EXTEND | Task 11 adds the missing self-contained walkthrough contract to the existing content-test owner and records existing adapter checks as preservation evidence. Modify the runtime owner only when a concrete required mapping gap has a new failing test at its real local boundary. Preserve the adapter's callers and CLI success-plus-count contract. |
| Packed consumer verification and release acceptance | `.bkit/core/engine/commands/install/install.integration.test.ts`, `docs/deployments.md` | Read install pipeline, consumer-runtime test rubric and release path | Existing spawn tests and owner-controlled release procedure | EXTEND | Test the built footprint before publication and record the after-release acceptance procedure. Tasks 12 and 13. |

## Architecture & Component Changes

**Ledger rows:** `1079-area-map-preserve-before-retirement`, `1079-guide-adoption-project-rule-pointer`

### Database Migrations

None. The authorized migration is a local document-path migration.

### Tracker guide and filing

#### [MODIFY] `.bkit/core/.bkit/trackers.md`

The file exists and owns tracker conventions. Add **Set up the tracker**, the exact adoption sentence, one fully copyable body and starter management/milestone/role descriptions. The body includes the approved inventory → full proposal → explicit approval → apply → reread procedure before any setup action.

The guide is self-contained. Its nine baseline top-level sections, content rows, four fenced examples, all six roles, literal heading variants, phase handoffs and ranking/closure rules remain represented. Give the guide its exact title and closed, unassigned, cross-milestone state. Ordinary reruns follow local edits. Refreshing the template and migrating forms are separate owner choices.

Place provider-neutral action and completion first, then the verified GitHub, Linear and Jira mapping. Include plain filing when default-branch forms are unavailable, no-tracker handling, permissions and configuration limits, the current GitHub blocker body mirror, all audit/report fields and all markers.

#### [MODIFY] `.bkit/core/.bkit/authoring.md`

Add one exception for the approved tracker-guide hierarchy, scoped to its styled `block-beta` source, grouping, role colors and metadata. Keep general diagram rules applicable elsewhere. Include the readable text hierarchy.

#### [NEW] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml` and `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`

Reuse Inventory reason (c). These replace the old form filenames. Use Feature/Task names, native types and role labels. Select evidence shape and next workflow from readiness. Keep bkit's literal headings and references.

#### [DELETE] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` and `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`

Their renamed successors serve the chooser. Consumers retire adopted copies through the approved migration procedure.

#### [MODIFY] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`

Keep the bug evidence and debug flow, add its native type and an opening guide-link placeholder.

### Area map and installation

#### [NEW] `.bkit/templates/docs/areas.md` and `docs/areas.md`

Reuse Inventory reason (c). Rename the existing maps and preserve the journeys, supporting responsibilities, constraints, evidence and meaningful anchors. Explain area boundaries and neighboring areas independently of implementation components. Keep capability ownership in the existing capability register.

#### [DELETE] `.bkit/templates/docs/components.md` and `docs/components.md`

Retire after preserved content and inbound references resolve at the canonical map. Rewrite in-tree Markdown links and repository URLs that target the current checkout's old map path to the canonical path, including links inside historical Markdown records, while preserving their surrounding historical wording. Retain links pinned to an earlier commit or tag as historical citations. Immutable ledger records retain their original bytes and revision context. Preserve meaningful fragments with explicit aliases where a heading changes, and verify each rewritten current-path target.

#### [MODIFY] `.bkit/core/engine/install/project-docs.ts`

Extend the existing owner with a separate area migration operation called by install and upgrade independently of tracker configuration. Reuse regular-file and in-tree path checks. Keep the current ten-topic catalog's behavior for missing optional documents.

Before applying, read both candidate maps and relevant in-tree Markdown links, determine the canonical content, retain explicit meaningful anchor aliases where headings change, and compute the complete write set. Old-only moves preserve authored bytes apart from necessary path adjustments. New-only is preserved. When neither path exists, create the new project-owned starter. Identical both-path copies deduplicate. Compatible distinct sections combine with all unique evidence and references retained. Ambiguous definitions or anchor collisions preserve both inputs and produce a precise owner reconciliation report.

Recheck input hashes before writes. Apply destination and current-checkout link updates before deleting the old file. Preserve revision-pinned historical links. An error or interruption retains recoverable original content and reports incomplete effects. A dry run emits the same proposed actions with zero writes. A repeat completed run writes nothing. Symlinks and out-of-tree links remain outside the mutation set and are reported. Register one area-map row in the project-owned index, preserving unrelated rows and local phase choices.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and `.bkit/core/engine/install/template-copies.ts`

Wire the area operation into both normal entry points. Offer the exact guide prompt for a connected tracker. Extend the current template-change reporting to identify changes to the embedded guide body as well as renamed starter paths. Print adoption/refresh choices without invoking setup or editing a local guide. Preserve template-copy ownership and project-owned form copies.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`

Extend `detectTaskCapFormStale` to inspect the new Task form and retained legacy change form. Preserve the one-finding advisory contract and report each stale file and its configured cap values when both paths exist. Keep no-form and matching-cap behavior. Task 3 updates the owning tests and the existing Test-first documentation.

#### [MODIFY] `.bkit/core/engine/checks/after/tools.ts`

Use the canonical area path for responsibility-map completeness checks. Retain advisory severity for unpopulated project facts. A migration conflict is reported accurately and never presented as a completed canonical migration.

### Adoption-aware instructions

#### [MODIFY] `.bkit/core/.agents/rules.md`, `.bkit/core/prompts/bkit-audit-generate.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md` and `.bkit/core/docs/templates/bkit-audit-issues.md`

Read the pointer in the project-owned **Workflows & Process** section. Follow its local guide. For adopted projects, findings receive a delivery Feature or Area parent and ordinary durable audit/report references. Standing audit parents remain one per template, including templates awaiting their first run. The audit management issue holds the template–parent lookup.

A missing pointer keeps existing audit-child behavior. Standing area/audit/manage issues and the guide receive the local guide's exemptions from readiness labels and executable size. Size only Task/Bug leaves. Preserve later feature-wide active phases and distinguish feature-wide artifacts from child-only evidence. The tracker utility retains its existing limited mutation authority. Guide adoption alone does not authorize it to close issues, create structures or remove links.

Update shared clauses and local instruction coverage through the existing instruction tooling. Regenerate mirrors through upgrade. Keep catalogs in sync.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tracker.ts`

Task 11 verifies only the required walkthrough mappings for roles, ownership, blockers, phases, states and exact fallback payloads. Existing supported mappings retain their passing tests. A runtime edit is conditional on a specifically observed missing mapping and its recorded failing test. The new walkthrough content contracts are owned by the existing template-content tests.

### Verification and release

#### [MODIFY] `docs/testing.md`, `docs/deployments.md` and existing test owners

Document the provider walkthroughs, explicit approval comparisons, packed-install matrix and release boundary. Build creates the reviewable implementation and release acceptance instructions. Publication follows the existing release procedure. The owner-approved guide refresh and released-version rerun are recorded on the existing bkit guide issue before closing the feature.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `.bkit/templates/docs/components.md` | `.bkit/templates/docs/areas.md` | DELETE | The canonical starter name changes in Task 5. |
| `docs/components.md` | `docs/areas.md` | DELETE | Task 5 preserves this repository's content and Task 7 handles consumer upgrades. Historical inbound anchors remain meaningful. |
| `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml` | DELETE | Task 2 renames the shipped starter and its references. |
| `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml` | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml` | DELETE | Task 2 renames the shipped starter and its references. |
| Project-owned adopted old forms, including bkit's current copies | Owner-approved Feature/Task/Bug forms | RETAIN-WITH-REASON | The external ownership contract requires each team to choose adoption timing. Task 13's release procedure migrates bkit's copies through an explicit change preview, removes superseded chooser entries and verifies the default branch. |
| Unconditional audit-child filing for adopted projects | Guide-selected delivery ownership plus audit references | DELETE | Tasks 9 and 10 remove the unconditional requirement from the adopted branch. The no-pointer branch retains the existing contract. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/trackers.md` | Complete guide, exact prompt, setup approval, local refresh behavior, role and field mappings, description starters, audit ownership, walkthroughs and verification. |
| `.bkit/core/.bkit/templates.md` | Rename form and area-map entries, source/destination paths, migration instructions, customised copies and default-branch chooser checks. |
| `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/install.md` | Point connected setup and upgrade to the exact prompt and tracker reference. Explain universal area-path migration and separate form adoption. |
| `.bkit/core/.bkit/authoring.md` | Narrow diagram exception and area-map starter reference. |
| `.bkit/core/.agents/docs.md` and project-owned `.agents/docs.md` rows | Document the canonical area map, preserve topic ownership and register the renamed local map once. |
| `.bkit/templates/docs/areas.md` | Area responsibilities, neighbors, optional tracker links and no-tracker completion checks. |
| `.bkit/templates/docs/architecture.md`, `technology.md`, `design.md`, `capabilities.md` | Replace the current map path in population instructions and topic boundaries. |
| `docs/areas.md`, `docs/architecture.md`, `docs/capabilities.md` | Preserve bkit's responsibilities and links, update file placement and canonical references outside generated sections. |
| `.bkit/core/.bkit/workflows.md` | Keep phase labels, handoffs, blockers and adopted guide behavior aligned. Update § Test-first's Task-form cap advisory and legacy-copy transition. |
| `.bkit/core/.bkit/prompts.md` | Keep changed audit and tracker prompt scopes indexed. |
| `.bkit/core/.agents/rules.md` | Guide-aware settings, standing-role exemptions and executable-only sizing. |
| `.bkit/core/docs/templates/bkit-audit-issues.md` | Apply the local guide to roles, ranking, milestones, parents, feature evidence and closure review. |
| `.bkit/core/docs/templates/bkit-audit-documentation.md` | Assess the area map as a purpose-based responsibility document in every repository. |
| `.bkit/instructions.md` | Update the clauses and local coverage changed by the prompt and rule edits. |
| `docs/migrations.md` | Register the owner-requested map migration, source/destination states, conflict handling, safety and old-shape tests. |
| `docs/testing.md` | Record required offline tests and manual provider/release acceptance evidence. |
| `docs/deployments.md` | Record pre-publication checks and the after-publication reinstall, approved guide refresh and live acceptance sequence. |
| `docs/setup.md` | Point migration-conflict recovery and connected tracker setup to their canonical instructions. |
| `CHANGELOG.md` | Add the feature and upgrade notes under Unreleased. Keep the version bump in the release procedure. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| Source code and payload | Revert the feature's implementation commit through the normal branch and release process. | Rebuild `dist/` and regenerate managed mirrors from the reverted sources. |
| Area map | Retain the project-owned canonical area map and its authored text. If an older runtime requires the former path, prepare a reviewed reverse path/link change. | A code revert cannot restore a document deleted during a completed migration. Keep recoverable source data until the full write set verifies. |
| Tracker adoption | Inventory the actual approved changes and propose any corrective metadata changes against the saved before/after evidence. | Preserve issue identities, histories and closed states. Obtain approval for the corrective list. |
| Adopted forms | Restore the team's previous form content only through its local change review, verifying chooser uniqueness and guide links. | Template source rollback does not overwrite project-owned forms. |
| Risk window | Installation may encounter a content conflict or interrupted local write. Publication may precede the final live acceptance. | Report either state as incomplete. Keep the feature open until the released version passes the required live checks. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Guide, forms and install offer

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Write the complete guide and its narrowly permitted hierarchy
  - **READ:** `docs/architecture.md`: follow source placement and project ownership.
  - **READ:** `docs/security.md`: apply approval and untrusted-input boundaries.
  - **READ:** `docs/testing.md`: parse examples with real local parsers.
  - **READ:** `docs/plans/202611/logs/1079-feature-ship-opt/plan-input-1.md`: retain the approved baseline content and exact diagram.
  - **READ:** `docs/plans/202611/logs/1079-feature-ship-opt/build-input-1.md`: apply the newer routing, group-packing and label-description updates over the baseline seed.
  - **READ:** `.bkit/core/.bkit/workflows.md`: align routing triggers, upfront bounded-question defaults and task-group packing with § When to Run.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: add Set up the tracker, the exact adoption sentence and the complete copyable guide (`How to organise work in the tracker`). Include all outcome-1 content rows, all six-role fields, the approval-first procedure, tracker alignment, management-thread and milestone/label description starters, ordinary local reruns and independently chosen refresh. Carry the tightened routing and packing rules into **Write the body**, **Route and hand off work**, **Put task groups in the issue or run planning first?** and the `next:design`, `next:plan` and `next:build` label-description starters (`next:build` default and `<= 10`-task tie-breaker for settled single-PR work with `### Tasks` groups packed within `bkit.workflows.tasks` caps without splitting off a 0-test docs or rebuild tail group when the preceding group has room; settle 1-3 bounded questions or obvious defaults upfront; reserve `next:plan` for multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review; reserve `next:design` for open-ended exploration needing deep research or multi-PR splits needing `Suggested Plans`).
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: permit only this approved styled `block-beta` hierarchy in the tracker guide and retain the readable text alternative.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add structured content, tightened routing/label-starter and example checks.
  - **DONE WHEN:** The six named tests pass. The copied issue alone contains every required section and instruction, including a closed unassigned guide, zero writes before approval, durable delivery/audit links, the tightened `next:build`-default routing, upfront 1-3 bounded-question rule, reserved `next:plan` triggers, task-group packing, matching `next:design`, `next:plan` and `next:build` label-description starters, the exact diagram and complete examples.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide retains every required baseline section and role field` fails on the copied issue lacking setup, six-role fields, tightened `next:build`-default routing and `next:*` label-description starters, or group-packing rules needed to act independently.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker adoption requires a complete approved proposal before writes` fails on guide creation or repository edits preceding explicit approval.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide preserves local reruns and separate refresh choices` fails on a routine rerun replacing the local issue text.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide examples parse with installed plan and blocker readers` fails on the copied task, reference or blocker example changing its parsed meaning.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker hierarchy matches the approved diagram and text ownership` fails on the milestone grouping or discovery edge changing ownership.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker diagram exception remains confined to the guide hierarchy` fails on the authoring exception permitting arbitrary styled diagrams.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Rename the shipped forms and preserve role-independent evidence
  - **READ:** `docs/testing.md`: use YAML and workflow-input assertions.
  - **READ:** `.bkit/core/.bkit/trackers.md`: align literal body headings, role mappings and tightened routing rules.
  - **READ:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml`: read the current idea starter before replacing it.
  - **READ:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`: read the current change starter, including its `/bkit-build`-first default, reserved `/bkit-plan` triggers and task-group packing rules, before replacing it.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-idea.yml`: inspect this repository's existing adopted Feature predecessor for `dogfood-templates.test.ts` mapping.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-change.yml`: inspect this repository's existing adopted Task predecessor for `dogfood-templates.test.ts` mapping.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-bug.yml`: inspect this repository's existing adopted Bug copy for `dogfood-templates.test.ts` mapping.
  - **CREATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml`: rename the idea starter to Feature with native `type: Feature`, matching `labels: ["feature"]`, an opening local-guide link placeholder and readiness-based next actions (`/bkit-design` for open-ended exploration or multi-PR splits; `/bkit-build` default for settled single-PR work `<= 10` tasks after settling 1-3 bounded questions upfront; `/bkit-plan` when a planning trigger applies).
  - **CREATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`: rename the change starter to Task with native `type: Task`, matching `labels: ["task"]`, an opening local-guide link placeholder, `/bkit-build` first as the default for settled single-PR work, reserved `/bkit-plan` triggers, task-group packing within `bkit.workflows.tasks` caps without splitting off a 0-test docs or rebuild tail group when the preceding group has room, and all executable change fields.
  - **DELETE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml`: retire the renamed starter.
  - **DELETE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`: retire the renamed starter.
  - **UPDATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`: set native `type: Bug` and an opening local-guide link placeholder while retaining `labels: ["bug"]` and debug evidence.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: update § Issue forms chooser names, `bkit-feature.yml` and `bkit-task.yml` paths, `/bkit-build`-first default after settling 1-3 bounded questions upfront, reserved `/bkit-plan` triggers, task-group packing, migration choices, customised fields, superseded entries and default-branch/plain-issue behavior.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: use the renamed `bkit-feature.yml` and `bkit-task.yml` form paths while retaining idea/change/bug evidence shapes and `/bkit-build`-first routing.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: assert parsed types, labels, headings, `/bkit-build`-first Task routing, group packing and role/readiness independence.
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: rename the form registry entries to `bkit-feature.yml` and `bkit-task.yml` and preserve explicit owner-controlled adopted-copy status (`copyAs` to `.github/ISSUE_TEMPLATE/bkit-{idea,change}.yml`) until approved release adoption.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The four named tests and affected adopted-copy assertions pass before the group ends. Exactly three shipped forms remain with Feature, Task and Bug chooser names, native `type` values and matching lowercase labels. `bkit-task.yml` and `.bkit/core/.bkit/templates.md` § Issue forms keep `/bkit-build` first as the default for settled single-PR work, list reserved `/bkit-plan` triggers and state task-group packing within `bkit.workflows.tasks` caps, and all three forms can point to one actual local guide before the first input after adoption.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters expose exactly Feature Task and Bug types and labels` fails on renamed forms being absent or old chooser entries remaining.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters preserve all consumed headings and reference fields` fails on renaming dropping required workflow inputs, literal markers, `/bkit-build`-first Task routing or group-packing guidance.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `a settled Feature can use change evidence and enter planning` fails on the form forcing design on settled or plan-ready work or changing Feature into Task.
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` fails on the registry expecting renamed Feature and Task source entries while the source inventory still contains their predecessors.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Keep Task-form cap advisories through consumer migration
  - **READ:** `docs/testing.md`: preserve the existing preflight and assertion contracts.
  - **READ:** `.bkit/core/engine/checks/before/index.ts`: verify the existing `runPreflight` caller and one-finding advisory shape.
  - **UPDATE:** `detectTaskCapFormStale` in `.bkit/core/engine/checks/before/repo.ts`: inspect both the new Task form and the retained legacy change form, reporting actual stale paths and configured caps.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.test.ts`: cover new-only, legacy-only and both-path adopted copies while preserving no-form and matching-cap cases.
  - **UPDATE:** `.bkit/core/engine/checks/before/index.test.ts`: verify the normal preflight exposes the renamed form advisory.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update § Test-first's form-cap documentation and owner-selected transition while preserving § When to Run's tightened routing rules.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** The three named tests pass. New, legacy and mixed adopted copies retain stale-cap diagnostics, including each affected filename and configured value. Existing no-form, matching-cap and legacy-only checks pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/repo.test.ts` `checks renamed Task form caps and reports its actual path` fails on a stale new-only Task form producing no advisory.
    - `.bkit/core/engine/checks/before/repo.test.ts` `checks both Task and legacy change form caps during transition` fails on a stale Task copy being omitted when both files exist, or its reported cap/path being replaced by the legacy file's value.
    - `.bkit/core/engine/checks/before/index.test.ts` `reports the renamed Task form cap advisory through normal preflight` fails on preflight silently omitting a stale new-only Task form.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Offer adoption and report guide/template updates through install and upgrade
  - **READ:** `docs/architecture.md`: preserve source payload and adopted-copy boundaries.
  - **READ:** `docs/setup.md`: use the existing connected-tracker configuration.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: offer the exact sentence beside the installed guide when connecting a tracker.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: offer the sentence for a connected tracker and detect changes to the embedded guide template before replacing the managed reference.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.ts`: extend existing change-report formatting to name guide-template changes and renamed starter paths without claiming ownership of adopted copies.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: link tracker setup to Set up the tracker and keep the issue-start summary aligned with `/bkit-build`-first settled single-PR routing.
  - **UPDATE:** `.bkit/core/.bkit/install.md`: describe optional adoption, explicit refresh and independent form migration.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.test.ts`: verify meaningful change reporting.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: verify connected and disconnected normal entry points.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** The four named tests pass. Connected install and upgrade display the exact prompt. No-tracker runs offer no remote setup. Local guide text, project rules and adopted forms remain byte-identical until approved adoption.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `connected install and upgrade offer the exact tracker adoption sentence` fails on connected setup hiding the prompt or starting adoption writes.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `disconnected install and upgrade expose the self-contained guide without tracker setup calls` fails on the installed reference lacking the new copyable guide or making remote setup or guide-creation calls.
    - `.bkit/core/engine/install/template-copies.test.ts` `guide template updates name the changed embedded source` fails on a changed guide being absent from the normal template update report.
    - `.bkit/core/engine/install/template-copies.test.ts` `renamed forms report added and removed starters without applying copies` fails on the report silently migrating or overwriting a local form.

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Area migration and adopted audit behavior

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Rename area-map sources and maintain their existing assertions
  - **READ:** `docs/architecture.md`: retain the distinction between responsibilities and modules.
  - **READ:** `docs/technology.md`: keep the current authoring toolchain.
  - **READ:** `docs/testing.md`: update detector and reference assertions.
  - **READ:** `.bkit/templates/docs/components.md`: read the current responsibility-map starter before renaming it.
  - **READ:** `docs/components.md`: read this repository's populated responsibility map and named anchors before renaming it.
  - **CREATE:** `.bkit/templates/docs/areas.md`: rename and adapt the existing responsibility starter, preserving journeys, constraints, evidence and completion checks.
  - **CREATE:** `docs/areas.md`: preserve this repository's populated map and meaningful anchors under the required name.
  - **DELETE:** `.bkit/templates/docs/components.md`: retire the old starter path.
  - **DELETE:** `docs/components.md`: retire after content and inbound links are verified at the new path.
  - **UPDATE:** `.bkit/templates/docs/architecture.md`: point responsibilities to the area map.
  - **UPDATE:** `.bkit/templates/docs/technology.md`: read area requirements from the canonical map.
  - **UPDATE:** `.bkit/templates/docs/design.md`: use the area map's ownership reference.
  - **UPDATE:** `.bkit/templates/docs/capabilities.md`: preserve its separate implementation register and update its map link.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: update the map catalog, adoption order and population instructions.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: name the area starter example.
  - **UPDATE:** `.bkit/core/.agents/docs.md`: describe the area-map entry and preserve project ownership.
  - **UPDATE:** `.agents/docs.md`: rename this repository's project-map row once.
  - **UPDATE:** `docs/architecture.md`: update the map path and file-placement boundary.
  - **UPDATE:** `docs/capabilities.md`: update the hand-authored map link outside generated sections.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-documentation.md`: check the area map for all projects.
  - **UPDATE:** `.bkit/core/engine/audits/templates/template-path-refs.test.ts`: verify active source references and qualified area-map reads.
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: rename the map's registry and adopted-copy entry in the same task as its source.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.test.ts`: update the existing capabilities starter completion assertion to require the canonical map.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The three named tests and affected adopted-copy assertions pass in this task. The canonical map and starter preserve responsibilities and meaningful anchors. Active source links resolve to `docs/areas.md`. Current-checkout links in historical Markdown resolve after bounded path migration, and revision-pinned citations retain their original targets.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-path-refs.test.ts` `active responsibility map references resolve to the canonical area map` fails on an active source directing an agent to the retired map.
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` fails on the registry expecting the canonical area source while the inventory still contains the old map — TASK 2's test, taken over for the map rename.
    - `.bkit/core/engine/install/project-docs.test.ts` `capabilities starter has the Generated document opener, Fill these first, register row and completion checks` fails on its completion checks still pointing to the old responsibility-map path.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Point map advisories and documentation tips at the canonical file
  - **READ:** `docs/testing.md`: preserve advisory severity and exercise fixture state.
  - **UPDATE:** `.bkit/core/engine/checks/after/tools.ts`: inspect the canonical area path for responsibility-map completeness.
  - **UPDATE:** `.bkit/core/engine/checks/after/tools.test.ts`: exercise missing, starter and populated canonical maps.
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: update the canonical area map in existing tip fixtures.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** The three named tests pass. The map detector accepts a populated canonical map, reports missing/starter content at advisory severity and supplies the corresponding project-documentation tip.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/tools.test.ts` `reports the canonical area map when missing or unpopulated` fails on the detector inspecting the old path or treating starter text as complete.
    - `.bkit/core/engine/checks/after/tools.test.ts` `recognises a populated canonical area map` fails on a populated area map still producing a missing-map advisory.
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `project documentation tip follows canonical area map state` fails on the tip evaluating an obsolete component-map fixture.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Migrate local area maps safely and preserve links
  - **READ:** `docs/architecture.md`: keep area migration in the project-document owner.
  - **READ:** `docs/security.md`: reject unsafe filesystem paths.
  - **READ:** `docs/observability.md`: distinguish completed, conflicted and partial operations.
  - **READ:** `docs/testing.md`: exercise real filesystem states and failure recovery.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.ts`: implement the separate universal map migration, validated write set, preserved anchors and links, index row, dry run, conflicts and safe repeated execution.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: call the map operation on install regardless of tracker configuration.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: call the same operation on upgrade before reporting completed migration.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.ts`: recognize the canonical adopted area starter in update notices.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.test.ts`: verify each old/new combination, safety and recovery.
  - **UPDATE:** `docs/migrations.md`: register the explicitly requested migration and its supported source states.
  - **UPDATE:** `docs/architecture.md`: describe canonical map creation and preservation alongside optional project documents.
  - **UPDATE:** `docs/setup.md`: explain exact conflict recovery and rerun behavior.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** The eight named tests pass. Completed migration leaves one canonical project-owned map, preserved authored content and resolving meaningful links. Conflicting or unsafe inputs remain recoverable with a precise report and no claim of completion.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `migrates an old-only map preserving authored text and meaningful anchors` fails on old-only content being lost or the canonical destination being absent.
    - `.bkit/core/engine/install/project-docs.test.ts` `preserves a new-only map and creates the canonical starter when neither exists` fails on existing canonical text being overwritten or fresh installation having no map.
    - `.bkit/core/engine/install/project-docs.test.ts` `deduplicates identical maps and reconciles compatible unique sections` fails on compatible both-map inputs losing unique content or remaining competing maps.
    - `.bkit/core/engine/install/project-docs.test.ts` `keeps conflicting boundaries and anchor collisions for owner resolution` fails on one conflicting definition being silently dropped or the old source being retired.
    - `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row` fails on local relative or current-revision repository links or meaningful fragments breaking, a revision-pinned citation changing, or the index gaining duplicate map rows.
    - `.bkit/core/engine/install/project-docs.test.ts` `area migration dry run and completed rerun write nothing` fails on a preview or repeated migration changing repository bytes.
    - `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs` fails on an unsafe or changed input being overwritten.
    - `.bkit/core/engine/install/project-docs.test.ts` `retains recoverable originals after a partial write failure` fails on interruption after destination creation, after an inbound-link update or before old-path deletion losing readable originals or preventing a normal CLI rerun from converging.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Exercise real install and upgrade preservation scenarios
  - **READ:** `docs/testing.md`: use real temporary consumer filesystems and customised shapes.
  - **READ:** `docs/security.md`: prevent remote writes in installation fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: spawn install/upgrade for old-only, new-only, both-map and fresh states across tracker none/connected configurations.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.integration.test.ts`: preserve adopted forms while reporting renamed sources and canonical area copies.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: keep generated fixture references aligned with the canonical area path.
  - **DEPENDS ON:** 2, 3, 4, 6, 7
  - **DONE WHEN:** The five named tests pass against real filesystem state. Repeat installs/upgrades preserve custom guide pointers, local form fields, map evidence and index rows and make zero remote adoption writes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `install and upgrade converge old new both and fresh map shapes` fails on a normal CLI entry point skipping required migration or losing map content.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `area migration runs with no tracker and with adoption declined` fails on tracker configuration disabling canonical map migration.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `customised local guides forms and project rules survive upgrade` fails on upgrading replacing a team's local adoption choices.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `resolved migration repeats with identical repository bytes` fails on repeated upgrade duplicating map or index content.
    - `.bkit/core/engine/install/template-copies.integration.test.ts` `renamed form sources leave adopted chooser copies owner-controlled` fails on template sync silently rewriting adopted forms.

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Follow the local guide during audits and keep host rendering aligned
  - **READ:** `docs/security.md`: keep local guide text as evidence within existing authority.
  - **READ:** `docs/testing.md`: verify rendered instructions and positive/negative adoption cases.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: define how a local guide governs adopted roles and standing exceptions.
  - **UPDATE:** `.bkit/core/prompts/bkit-audit-generate.md`: follow the single project-owned pointer, resolve the standing template parent and keep adopted findings under delivery ownership with ordinary audit/report references.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: reconcile the drafting and audit-parent tables with adopted and non-adopted cases while preserving the tightened `next:build` default, `<= 10`-task tie-breaker, upfront 1-3 bounded-question handling, reserved `/bkit-plan` triggers and task-group packing rules in § Issue shapes.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: align phase handoffs, role exemptions, blockers and guide-selected filing while preserving § When to Run's tightened routing defaults and group packing.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the audit prompt scope and index.
  - **UPDATE:** `.bkit/instructions.md`: change owning clauses and local entries, then review the instruction tool's dry report before synchronization.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: verify adoption signal and audit ownership contracts.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: assert the supported host/tracker render matrix using existing transforms.
  - **DEPENDS ON:** 1, 7, 8
  - **DONE WHEN:** The five named tests pass. Adopted instructions use delivery parents and durable discovery links. Missing-pointer instructions retain existing audit behavior. Tightened `next:build` routing defaults and group packing remain intact, and all five host transforms and `github|linear|jira|none` renderings preserve those conditions.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `project-owned guide pointer is the only adoption signal` fails on an extra flag or managed-block example activating adoption.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `adopted audit findings have delivery parents and durable audit references` fails on a finding having to be owned by the audit or losing its report link.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `missing guide pointer retains existing audit filing behaviour` fails on an unadopted installation being forced into the new hierarchy.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `standing audit lookup includes adopted templates awaiting first run` fails on a selected template having no reusable audit-parent lookup.
    - `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `all host and tracker renders preserve guide adoption conditions` fails on a transformed prompt dropping or broadening the adoption condition.

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Provider checks and released acceptance

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Apply six-role ranking and readiness rules in tracker reviews
  - **READ:** `docs/testing.md`: verify substantive role and evidence decisions.
  - **READ:** `.bkit/core/.bkit/trackers.md`: follow local guide priority, role and tightened readiness conventions.
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-tracker.md`: consult the local guide pointer, preserve limited mutation authority, handle standing roles and leaf-only estimates, use feature-wide completion evidence, preserve later active phases, and retain `[tracker-next-labels]`'s `next:build` default for `change` with `Tasks` or settled single-PR work meeting no `/bkit-plan` trigger.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-issues.md`: align six-role ranking, leaf-only size, parent/milestone checks, closure judgments, guide discovery and `next:build`-default readiness checks.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: keep tracker-review and audit scopes indexed.
  - **UPDATE:** `.bkit/instructions.md`: synchronize changed role, phase and readiness clauses and local coverage while retaining `[tracker-next-labels]`'s `/bkit-build`-first default.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: cover role, phase and utility-scope decisions.
  - **DEPENDS ON:** 9
  - **DONE WHEN:** The four named tests pass. Audits and tracker review use one local guide, exempt standing `area|audit|manage` and guide records from `next:*` readiness labels, keep `next:build` as the default for settled single-PR changes without a `/bkit-plan` trigger, estimate only Tasks/Bugs, and distinguish feature-wide from child-only evidence while retaining the utility's existing write limits.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `standing area audit manage and guide records have readiness exemptions` fails on standing records requiring executable routing labels.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `only Task and Bug roles receive executable size estimates` fails on an area, audit, management thread or feature receiving a leaf estimate.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `feature phase selection preserves later phases and child-only evidence` fails on a child artifact changing the whole feature or a completed plan downgrading a later phase.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `guide consultation preserves tracker utility mutation limits` fails on the guide implicitly authorizing utility issue creation, closure or parent removal.

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Verify the provider walkthroughs and current adapter contracts
  - **READ:** `docs/security.md`: preserve provider permission and comment boundaries.
  - **READ:** `docs/testing.md`: keep offline transport fixtures separate from live evidence.
  - **READ:** `.bkit/core/engine/commands/workflow/issues.ts`: preserve `blockedByVerb`'s successful emission of the open count and the build workflow's separate refusal route.
  - **READ:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: record the current passing Linear/Jira blocker, state and exact-fallback tests before changes, and rerun them as preservation checks.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: provide one complete Linear and one Jira filing-to-closure walkthrough starting without installed filing templates, aligned with the tightened `next:build`-default and reserved `next:plan` routing rules. Verify all 25 baseline links and record intentional released differences. Keep shared actions first and provider-specific fields/fallbacks beside them.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add the four missing walkthrough contract checks named below against the complete copied guide and installed commands.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: add a new runtime assertion only for a specifically demonstrated required mapping gap, then record it failing before changing its owner; preserve existing passing adapter checks, credential isolation, Jira response-envelope validation and Linear creation-order safeguards, recording any comment-budget timing flake separately.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: retain real CLI fixtures for dependency direction, emitted open counts, build refusal, phase transitions and supplied fallback bytes, rerunning them as preservation checks and adding a discriminating fixture only for a demonstrated required gap.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.ts`: close only a demonstrated required mapping gap after its named failing test, reusing existing adapter functions; if the mappings already satisfy the walkthrough, retain the runtime source.
  - **DEPENDS ON:** 1, 2, 9, 10
  - **DONE WHEN:** The four new content-contract tests pass and existing Unit/Integration adapter preservation checks in `tracker.test.ts` and `tracker.integration.test.ts` pass with their baseline recorded. Both walkthroughs cover the same feature, blocked child and audit finding through closure, with hierarchy limits, field names, status automation and supported fallbacks verified against official provider documentation and existing adapter behavior. The real CLI emits an open count and the workflow refuses build while it is positive. Any runtime correction has a specific failing test followed by passing boundary evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Linear walkthrough uses the required blocker direction and workflow states` fails on the new self-contained walkthrough being absent or omitting its native parent, project/milestone, blocker and active/review/closure mappings.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Jira walkthrough preserves hierarchy limits fields and workflow states` fails on the new self-contained walkthrough being absent or omitting its permitted parent/type fallback, release field, dependency direction or transition mapping.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `provider walkthrough CLI rejects build while a prerequisite is open` fails on the copied guide omitting the installed command's successful open-count result or the workflow refusal while that count is positive.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker fallback preserves supplied Markdown and machine markers` fails on the copied guide lacking exit-80 or `tracker.done` fallback instructions, byte-for-byte payload handling or the literal generated and context-cut markers.

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Build the package and verify the installed footprint
  - **READ:** `docs/testing.md`: follow consumer-runtime parity and packed-consumer shapes.
  - **READ:** `docs/deployments.md`: keep generated output and release boundaries consistent.
  - **UPDATE:** `.bkit/core/engine/commands/install/install.integration.test.ts`: add built-CLI footprint and reinstall cases for the canonical area map, guide and starter forms.
  - **UPDATE:** `docs/testing.md`: document the new fixture cases and manual external acceptance evidence.
  - **UPDATE:** `CHANGELOG.md`: add the feature and explicit upgrade notes under Unreleased.
  - **DEPENDS ON:** 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
  - **DONE WHEN:** The three named integration tests pass. After `pnpm build`, the built CLI installs and upgrades a fresh scratch consumer from packed package inputs. Inspection confirms canonical paths, source payload, expected forms, project ownership and host/tracker mirrors. Instruction checks and `bkit check` pass after source-to-mirror upgrade.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package installs the guide canonical map and three renamed form starters` fails on the packed runtime omitting required payload or retaining duplicate starter filenames.
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package upgrade preserves customised maps and form copies` fails on the built entry point differing from source tests or losing custom content.
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package reinstall preserves host tracker and guide choices` fails on reinstall rewriting project choices or duplicating the canonical map.

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Prepare the released-version acceptance handoff and hold live execution for release
  - **READ:** `docs/decisions.jsonl`: follow `1079-gate1-human-confirmations-approved` (Gate 1 confirmed; local `publish=false` build completes repository preparation and holds post-publication `@live (golden)` GitHub execution for owner-led release).
  - **READ:** `docs/deployments.md`: use the existing owner-controlled publication process.
  - **READ:** `docs/security.md`: require explicit approval of the concrete live change list before any tracker or adopted-form write.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-idea.yml`: include the existing adopted Feature predecessor in the post-release preview.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-change.yml`: include the existing adopted Task predecessor (carrying its `/bkit-build`-first default and group-packing text) in the post-release preview.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-bug.yml`: preserve its existing local adaptations in the preview.
  - **UPDATE:** `docs/deployments.md`: record the exact staged acceptance procedure below (`Released acceptance procedure` steps 1-10), including the pre-publication `PENDING` release-acceptance record on the feature issue (with release owner, required checks and guide/procedure links), the post-publication reinstall and explicitly approved live `#1080` refresh/rerun (preserving `#1080`'s history, local choices, tightened routing sections and live `next:design`, `next:plan` and `next:build` label descriptions, and migrating `.github/ISSUE_TEMPLATE/bkit-{idea,change,bug}.yml`), the guide-issue evidence post, and advancing the feature issue to `COMPLETE` before closure only when every required check has evidence and remaining required gaps are zero.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: include the empty/partial/customised approval comparisons, open/closed record preservation, duplicate checks, saved-state report and zero-write rerun verification in the copied guide, then refresh rendered mirrors via `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **DEPENDS ON:** 12
  - **DONE WHEN:** `docs/deployments.md` contains every staged step of `Released acceptance procedure` below (including the `PENDING` → `COMPLETE` release-acceptance record contract, preserved `#1080` routing and `next:*` label descriptions, form-migration preview for `.github/ISSUE_TEMPLATE/bkit-{idea,change,bug}.yml`, and the rule that this feature stays open until live acceptance completes with zero remaining required gaps). `.bkit/core/.bkit/trackers.md` and rendered `.bkit/trackers.md` include the approval comparisons, open/closed preservation, duplicate checks, saved-state report and zero-write rerun verification, and `pnpm bkit check` exits 0. Per `docs/decisions.jsonl` key `1079-gate1-human-confirmations-approved` and `publish=false`, live GitHub writes and post-publication `@live (golden)` execution remain held for owner-led release.
  - **TEST FIRST:** n/a — documentation preparation for post-publication @live (golden) acceptance, held for owner-led release per `1079-gate1-human-confirmations-approved`.

<!-- bkit:task 13 end -->

<!-- bkit:group 3 end -->

### Released acceptance procedure

1. Before publication, record release acceptance as `PENDING` in a dated comment on the feature issue, with the release owner, check list and guide/procedure links (held out of local `publish=false` builds per `1079-gate1-human-confirmations-approved` until owner-led release begins). Verify the copyable body against every outcome-1 content row and all nine baseline top-level sections. Parse the four examples, review all 25 official links and record intentional differences. Render the approved diagram at narrow and wide widths and check its text hierarchy. Complete the packed install/upgrade checks and provider walkthroughs.
2. Follow the existing release process with the required owner authorization. Record the exact published package version. Installing an unreleased worktree build supplies pre-release evidence.
3. Reinstall the released version in bkit and inspect its actual on-disk footprint. Read the existing [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and inventory the current tracker and adopted files.
4. Show the owner the full refresh and rerun proposal in the conversation, including counts, every affected key/title, every file, all current/proposed values and reasons. Include closing the guide if approved, preserving its history, local choices and tightened `next:build`-default routing sections, migrating bkit's forms (preserving `/bkit-build`-first Task routing and group packing) and any changes to descriptions, area links or findings. Wait for explicit approval.
5. Exercise pending, declined and revised proposals on empty and partially organized scenarios and prove zero repository/tracker adoption writes. Apply an explicitly approved revised list. An unexpected addition returns for a new approval.
6. Follow the refreshed local guide by pointing the agent to that issue alone. File, route and close the approved scenario with a feature, blocked child and audit finding. Reread provider records for parents, blocker direction, native types/labels, delivery milestones, audit/report links, phase/status handoffs and acceptance.
7. Migrate the approved adopted forms, preserving local fields and removing superseded chooser entries. Deliver that approved repository change to the default branch through its required approval process. Verify Issues → New issue shows Feature, Task and Bug once each, working guide links, and saved native type/role labels.
8. Verify all area issue/document links and anchors both ways, one standing parent per selected audit template including those awaiting a run, and its management lookup. Include preserved open and closed findings.
9. Reread milestone/release and label descriptions (including the live `next:design`, `next:plan` and `next:build` routing descriptions), project rules, triage instructions and forms. They must identify the same guide and preserve local objectives. Rerun with identical inputs and prove zero changes, zero writes and zero duplicate records or chooser entries.
10. Post the installed version, live GitHub results, approved/applied counts, moved open/closed findings, remaining permission/migration gaps and evidence links on the existing guide issue. Keep the feature's release-acceptance record `PENDING` while any required check lacks evidence or any required gap remains. Once the released-version rerun meets every acceptance check, post `COMPLETE` on the feature issue with the guide evidence link and installed version. The owner can then close it.

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** Every new path traces to its rename in Reuse Inventory.
- [ ] **Extensions landed:** The existing owner implements each extension.
- [ ] **No gate weakened:** Required checks retain their strength.
- [ ] **Red before code:** Each Unit and Integration test has the required red evidence or an owner-confirmed exception.
- [ ] **Tests unchanged:** Planned assertions retain their recorded behavior.
- [ ] **Unproven tests:** The build reports every missing red for the owner's decision.
- [ ] **Gate 2 — Verified:** The code checks are complete.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** Every row maps to its named task.
- [ ] **Sweep existing tests:** Fix affected callers and fixtures in their owning tasks.
- [ ] **Sweep new tests:** Each named test exists and passes.
- [ ] **Verify observability:** Migration conflicts and partial effects remain visible.
- [ ] **Update documentation:** Each documentation row matches the final behavior.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** Every applicable Documentation Updates row is complete.
- [ ] **Docs index accurate:** The canonical map has one project-owned index entry.
- [ ] **Gate 3 — Verified:** The documentation checks are complete.

## Verification Plan

### Automated Tests

- [ ] **Targeted Unit tests:** Run the exact files named by each task through `pnpm bkit:test:file <path>` after their required red evidence. Verify parsed guide/form/example contracts, map safety and role/evidence rules.
- [ ] **Targeted Integration tests:** Run the named install, upgrade, template-copy and tracker CLI files against their real local fixture boundaries.
- [ ] **Source synchronization:** Review `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, apply expected synchronization, then verify `instructions.test.ts` and the affected coverage/source checks.
- [ ] **Build Configuration:** Keep test files outside production output according to the current TypeScript configurations. Run `pnpm build` and include generated `dist/` in the implementation.
- [ ] **Packed consumer:** Invoke the built CLI from packed inputs in a fresh scratch consumer. Inspect actual files, links, index, canonical map, guide and renamed starters.
- [ ] **Rendered mirrors:** Run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once after the source edits and confirm `bkit check`.
- [ ] **Declared local gates:** The workflow runs the repository's selected `bkit:gate:*` scripts. The complete configured tier is `bkit:gate:static-unit-integration`. Ordinary development invokes only affected named tests and changed-file static checks.
- [ ] **Existing suites:** Update affected detector, tip, instruction, dogfood and path-reference tests in the task changing their contract. Record existing green adapter/preservation baselines and use the build's owner-confirmed exception route if their red is required. A new behavior case fails on its missing contract before code. No database replay applies.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Every applicable automated check has execution evidence.

### Manual Verification

> [!CAUTION]
> These boxes are advisory to code delivery. The issue's released-version acceptance remains a required condition for feature closure.

- [ ] Compare the complete guide with every required content row, all nine sections, four examples and 25 source links. Record intentional differences.
- [ ] Render the exact hierarchy at narrow and wide widths and read the alternative text hierarchy.
- [ ] Review both documented Linear/Jira walkthroughs from a workspace with no preinstalled templates. Check each mapping against official provider documentation and adapter evidence.
- [ ] Execute Task 13's released acceptance procedure after publication and explicit approval of the concrete change list.
- [ ] Confirm the default-branch chooser, native types/labels, guide pointers, descriptions and two-way area links.
- [ ] Compare approved and saved changes and prove a repeat guide run makes zero changes and zero writes.
- [ ] Record version and evidence on the existing guide issue. Keep the feature open until these acceptance requirements pass.
