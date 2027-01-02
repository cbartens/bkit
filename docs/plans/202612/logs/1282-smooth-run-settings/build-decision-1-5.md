Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1282-smooth-run-settings-plan.md

**Q1 — Task 14 C1-1 [.bkit/core/engine/install/hosts.ts:27]:** May bkit stop treating a project's own Codex agents as a sign that bkit's Codex module is installed? Today any `.codex/agents` folder counts. In a project that uses bkit for another host and has its own Codex agents, `bkit upgrade` therefore writes bkit's Codex settings: `":workspace"` becomes `"bkit"`, and network access and write access to `.git` and two home folders are added. A plain `bkit uninstall` then edits or deletes that file. The fix counts the folder only when it holds a `bkit-*.toml` file or is empty. It changes `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts` and the fixture file names in `detect.test.ts` and `catalogue.test.ts`, which are not on the list of files this build may change.
A) Accept — the item is recorded as accepted and the build moves on; such a project gets looser Codex settings on its next `bkit upgrade`
B) Fix now — one more fix round runs before the build moves on, and the three extra files may change
C) Stop — the run stops and hands over; the next run resumes here
Recommended: B) Fix now — step 2: leaving it as it is loosens settings in projects that never installed bkit for Codex
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 15 C2-3 [.bkit/core/engine/checks/after/host-permissions.ts:259]:** May `bkit check` stop advising people to remove `sandbox_mode = "read-only"`? The warning approved in Q65 A was described as loosening nothing. That was wrong for this value: bkit adds its profile beside the read-only line, and the warning then says to remove that line, which would open the network, `.git` and two home folders, and it does not say so. The fix leaves out the advice for `"read-only"`, for the project file and for the home file, and keeps it for `"workspace-write"` and `"danger-full-access"`. It changes `projectSandboxFindings` and `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts` and one sentence in `.bkit/core/.bkit/providers.md`.
A) Accept — the item is recorded as accepted and the build moves on; the misleading advice ships
B) Fix now — the change to that file is approved as described, and one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 16 C2-4 [.bkit/core/engine/install/codex-config.ts:48]:** May the Codex config merge change once more, although Q66 B made the last round final? When a consumer turned the network off with Codex's older setting, `network_access = false` under `[sandbox_workspace_write]`, `bkit upgrade` adds a selected profile with the network on, and nothing warns about it. By bkit's own docs the new profile then applies, but nobody has checked that in Codex. The fix adds no `network.enabled` entry while that line is in the file.
A) Accept — the item is recorded as accepted and the build moves on; the weakness ships and gets a row in `docs/deferrals.jsonl`
B) Fix now — one more fix round runs before the build moves on, and `codex-config.ts` gets this one extra rule
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — you limited this file to one last round, so only you can open it again
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):

> Q69 A
