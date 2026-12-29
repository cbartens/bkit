Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1192-feature-fix-loops-plan.md
Holistic attempt: 4

**Q2 — Capability register drift after Group 5 helper addition:** After adding a new frontmatter validation helper in Group 5, the generated capability register fell one symbol behind the worktree source, causing the graph freshness check that guards pre-push and CI to fail. Should we refresh the capability register in one more fix round rather than accepting the drift? (`docs/capabilities.md` drifted from `.bkit/core/engine/render/hosts.ts` after `assertSafeFrontmatterValue` was added in commit `c74575024`: `n_bkit_core_engine_render` 83 -> 84 symbols, `n_bkit_core_engine_render_hosts` 34 -> 35 symbols; `pnpm bkit:graph:check` exits 1.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the graph freshness check fails on this drift and blocks pre-push and CI, while rebuilding the worktree graph with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` resolves it mechanically
Default if unanswered: the run waits for you; taken as B when nobody can be asked
