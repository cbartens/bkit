Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1000-build-one-engine-plan.md

**Q1 — Task 27 C2-1 [.bkit/core/engine/commands/workflow/decisions.ts:436]:** In-goal challenge findings rose from 2 to 4 (`2->4`). Fix the interrupted gate rerun check so it ignores an automatic Stop row written under default `ask: false` or headless mode? When an automated run writes an automatic Stop before a live gate rerun is interrupted, `status resume` currently fails to restore the gate rerun and repeating `decisions route --rerun` exits 2 (`decisions.ts:436`, `status.ts:1195`).
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting would leave a broken interrupted gate rerun path under the default ask: false and headless runtime
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 28 C2-2 [.bkit/core/workflows/bkit-auto.md:36]:** In-goal challenge findings rose from 2 to 4 (`2->4`). Restore the auto-only Commands wording in `bkit-auto.md` so it does not route exit 80 to a missing `gh MCP fallback` section? Syncing the shared clause injected `exit 80 → mapped MCP tool (**gh MCP fallback**);` into `bkit-auto.md:36`, which has no `gh MCP fallback` section and contradicts `bkit-auto.md:48`.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting would leave a broken exit 80 route pointing to a non-existent section in bkit-auto.md
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 29 C2-3 [.bkit/core/engine/commands/workflow/status.ts:1171]:** In-goal challenge findings rose from 2 to 4 (`2->4`). Scope `status resume`'s interrupted gate rerun lookup to the currently open decision file? Today `status.ts:1171` scans old `by: "rerun"` rows even after a pause is superseded or closed, causing a phantom `gateRerun: true` that breaks later resumes.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting would leave a resume bug where a superseded interrupted gate rerun breaks later pauses and takeovers
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 30 C2-4 [.bkit/core/workflows/bkit-auto.md:36]:** In-goal challenge findings rose from 2 to 4 (`2->4`). Pin that `bkit-auto.md:36` fails closed on exit 80 instead of routing `bkit runs context` to `gh MCP fallback`? Leaving exit 80 routed to GitHub MCP would let `/bkit-auto` bypass `runs context`'s FID slug allowlist and open-PR gate when `gh` is unavailable.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting would loosen the fail-closed security boundary on bkit runs context in bkit-auto.md
Default if unanswered: the run waits for you; taken as B when nobody can be asked
