# Task 11 provider documentation check (#1079)

Checked 2026-12-03 by the v6.3 manager, on the owner's instruction, with web-fetch agents. Each page was fetched live; quotes are verbatim.

## Links

All 28 non-placeholder URLs in `.bkit/core/.bkit/trackers.md` returned HTTP 200 with no redirect. The rest are placeholders such as `https://<site`, `https://github.com/<owner` and `{OWNER_REPO}`.

<!-- prettier-ignore -->
| URL | Result |
| --- | --- |
| https://linear.app/docs/issue-properties-home | 200 but empty: the page holds only the heading "Issue properties". Use https://linear.app/docs/issue-property instead. |
| https://id.atlassian.com/manage-profile/security/api-tokens, https://admin.atlassian.com | 200 behind an account gate; reachable only. |
| https://www.theiia.org/.../globalinternalauditstandards_2024january9_printable.pdf | 200, a 4.6 MB PDF; reachable, content not read. |
| All other links | 200 with content matching the guide's use. |

## Mappings

<!-- prettier-ignore -->
| Claim in the guide | Verdict | Source and quote |
| --- | --- | --- |
| GitHub issue forms set `type` and `labels` | Supported | syntax-for-issue-forms: "The issue type that will be automatically added to issues created with this template." The page also says issue forms are "currently in public preview". |
| GitHub sub-issue limits | Supported | adding-sub-issues: "up to 100 sub-issues per parent issue", "up to eight levels of nested sub-issues". |
| GitHub blocked-by / blocking | Supported | creating-issue-dependencies: "blocked by, or blocking, other work". |
| GitHub issue types | Released difference | managing-issue-types: "across your organization and user-owned repositories". User-owned repos now have issue types too, but the issue-forms page still says "defined at the organization level". |
| GitHub milestones | Supported | about-milestones: "track progress on groups of issues or pull requests". |
| Linear parent and sub-issues; status automation | Supported | parent-and-sub-issues: "the parent issue will also be marked as done automatically" (optional team setting). |
| Linear Blocked by / Blocks | Supported | issue-property: "with an orange flag under Blocked by"; Blocks shows a red flag. |
| Linear project milestones | Supported | project-milestones: "divide and organize work inside projects". |
| Linear has no issue type; use the `task` label | Not stated | The property list has no type field and says "Use labels to categorize issues", but no page says types are labels. Holds as adapter behaviour. |
| Linear default states; no `In Review` | Supported | issue-property: "Backlog > Todo > In Progress > Done > Canceled". |
| Jira "a Task cannot parent a Task" | **Contradicted** | what-are-issue-types: "any work type can be both a parent and a child work item"; only subtasks are child-only. Reword in terms of hierarchy levels. |
| Jira terminology | **Changed** | Atlassian now says "work types" and "work items" ("What are work types?"); the URL slug still says issue-types. |
| Jira `Blocks` link, inward blocker / outward blocked | Partly stated | link-issues lists "blocks" and "is blocked by" but not the inward/outward direction. Holds as adapter behaviour covered by the tracker tests. |
| Jira fixVersions must already exist | Not stated | view-and-manage-versions: "Entering a version in the Fix versions field adds the work item to the release version." Existence is not stated; holds as adapter behaviour (`Unapplied` on rejection). |
| Jira has no standard size field | Supported | estimate-an-issue names only story points and time estimates. |
| Jira status changes via transitions | Supported (first half) | transition-an-issue: "Transitioning a work item can mean moving it to another status". That only transitions offered from the current status are available is not stated. The adapter's list-then-pick behaviour and `Unapplied` fallback stand. |
| Scrum Guide backlog and Definition of Done | Supported | 2020 Scrum Guide: "The Product Backlog is an emergent, ordered list". |

## Recorded differences and decisions (Task 16)

<!-- prettier-ignore -->
| Item | Record |
| --- | --- |
| Jira hierarchy fallback | The guide no longer says a Task cannot parent a Task; the fallback is worded by the project's hierarchy levels. |
| Jira terminology | The guide names the type concept "work type". Released difference: the guide's earlier text said "issue type". |
| Linear property link | `https://linear.app/docs/issue-properties-home` (empty page) replaced by `https://linear.app/docs/issue-property`. |
| GitHub issue types | Released difference: they also work in user-owned repositories. The guide does not call them organisation-only, so it needs no edit. |
| Jira `Blocks` inward/outward direction, `fixVersions` needing an existing version, Linear having no type field | Hold as adapter behaviour, not documented provider rules. Covered by the existing `.bkit/core/engine/commands/workflow/tracker.test.ts` and `tracker.integration.test.ts`. |
| `.bkit/core/engine/commands/workflow/tracker.ts` | Unchanged: no required mapping gap was demonstrated. |
