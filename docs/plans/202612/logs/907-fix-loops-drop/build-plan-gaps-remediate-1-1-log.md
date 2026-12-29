Verdict: FAIL
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 1 decisions.test.ts "decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly" — locked planned test writes invalid decision-file syntax rejected by checkProblem (exit 6); requires planned-test takeover rewrite without loosening source validation
BLOCKED — Gap 2: TASK 2 workflow-shape.test.ts "workflows pass Repeat tests without Strategy, --strategy, or --require=strategy" — locked planned test slices only 1500 chars from --step=build-plan-gaps-remediate, stopping before Repeat tests in bkit-build.md Step 9; requires planned-test takeover rewrite to widen slice window
BLOCKED — Gap 3: TASK 4 run-facts.test.ts "buildBlock omits strategy from gapsRemediate entries" — locked planned test fails tsc -p tsconfig.test.json at line 2464 (TS18048: block.gapsRemediate is possibly undefined); BuildBlock.gapsRemediate is intentionally optional in telemetry.ts, so requires planned-test takeover rewrite to block.gapsRemediate![0]!
DONE — Gap 4: TASK 5 docs/capabilities.md / DETAILS.md graphify drift — rebuilt capability register and verified pnpm bkit:graph:check exits 0 (docs/capabilities.md, DETAILS.md)
