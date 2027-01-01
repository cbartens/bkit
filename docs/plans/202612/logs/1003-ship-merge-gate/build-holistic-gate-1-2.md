
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate

 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts (7 tests) 36831ms
   ✓ fails a test whose spawnSync child hangs within the test's own timeout 5392ms
   ✓ gives a file's afterEach child call the hook timeout after a test that used most of its time 6405ms
   ✓ gives an async afterEach child call the hook timeout after an await 6435ms
   ✓ does not take a slow beforeEach off the test body's child limit 7405ms
   ✓ counts the body's child limit from when the body starts, not from its first child call 5398ms
   ✓ keeps the body's child limit on the real clock when the test sets a future system time 410ms
   ✓ stops a hung child at the test's timeout when the test sets a past system time 5384ms

 Test Files  1 passed (1)
   Affected  1 of 290 test files (related to .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts)
      Tests  7 passed (7)
   Start at  16:23:09
   Duration  36.98s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798698188619-43368-3f79a29508fe-vgopva/reports/vitest-43594.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate

 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts (7 tests) 36836ms
   ✓ fails a test whose spawnSync child hangs within the test's own timeout 5389ms
   ✓ gives a file's afterEach child call the hook timeout after a test that used most of its time 6415ms
   ✓ gives an async afterEach child call the hook timeout after an await 6417ms
   ✓ does not take a slow beforeEach off the test body's child limit 7418ms
   ✓ counts the body's child limit from when the body starts, not from its first child call 5401ms
   ✓ keeps the body's child limit on the real clock when the test sets a future system time 411ms
   ✓ stops a hung child at the test's timeout when the test sets a past system time 5383ms

 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:23:46
   Duration  36.98s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798698188619-43368-3f79a29508fe-vgopva/reports/vitest-44108.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> bkit ci slop

[bkit-ci] base 28f899219d0af485ab21916cec9530e653b6c110 (28f899219d0af485ab21916cec9530e653b6c110) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 28f899219d0af485ab21916cec9530e653b6c110
base: 28f899219d0af485ab21916cec9530e653b6c110
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 589 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-31/
Graph has 10538 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 301 community nodes, 1750 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10538 nodes, 29079 edges, 301 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (29080 links total)
Loading existing graph...
Graph: 10538 nodes, 29079 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-31/
Done - 301 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 6769ebc9e.

[bkit:gate:changed] every stage passed
