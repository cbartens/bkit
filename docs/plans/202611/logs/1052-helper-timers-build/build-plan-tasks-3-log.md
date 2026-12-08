Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 9: Invoking `tests base --diagnose` through a symlinked checkout path fails to exempt `statusPath` and mismatches `manifest.row.resolvedLog` — matched `statusPath` via `checkoutRelPath(top, statusPath)` and compared `gateLog`, `receipt.log`, and `manifest.row.resolvedLog` via `resolvePreservingLeaf` (.bkit/core/engine/commands/workflow/tests-base.ts)
DONE — TASK 10: `tests progress --checkout` compares a raw resolved path against `bkit-machine-lock.sh`'s canonical toplevel, charging verified waits on symlinked checkouts — canonicalized existing `--checkout` directories via `fs.realpathSync` with `path.resolve` fallback (.bkit/core/engine/commands/workflow/tests.ts)
DONE — TASK 11: Symlinked subdirectories and XML files inside report folders let `inventoryJunitReports` and `readFailureReports` read and copy arbitrary external `.xml` files — traversed report directories with `lstatSync` and strict `realpathSync` containment without following symlinked directories or `.xml` files (.bkit/core/engine/commands/workflow/junit.ts)
DONE — TASK 12: `checkoutRelPath` lexical fast-path bypasses canonical path containment for symlinked directories inside the checkout — canonicalized existing ancestors of `top` and `fullPath` before evaluating containment in `checkoutRelPath` (.bkit/core/engine/commands/workflow/junit.ts)
DONE — TASK 13: `tests base --out` follows a pre-existing symlink (or symlinked checkout directory) to overwrite arbitrary target files even after detecting `sourceStatus: "changed"` — refused symlink/non-regular `--out` leaves and symlinked checkout-relative ancestor directories before writing `outFull` (.bkit/core/engine/commands/workflow/tests-base.ts)
