// commands/install/check.ts — `bkit check`: the parts only check runs. Check is install in
// dry-run mode (commands/install/install.ts runInstall); this file holds the installed-module
// detection that scopes its drift gate and the drift verdict.
import { detectInstalledHostModules } from "../../install/hosts.js";
import { describeMissingOwnedHook } from "../../checks/after/managed.js";
import { LOG_PREFIX } from "../../shared/log-prefix.js";
/**
 * Installed-module set, detected by sentinel-file presence. Always core, plus the installed
 * hosts (detectInstalledHostModules). Two callers:
 *   - `bkit check` — scopes the drift gate, so a `--cursor`-only repo does not
 *     report `.claude/**` as drift.
 *   - `bkit upgrade` — scopes the template walk, so upgrade does NOT force-create files for a
 *     module the consumer never installed.
 *
 * opencode IS gated: the render inputs fall back to the INSTALLED provider/tracker
 * (renderOpencodeProvider + the package.json tracker resolution), so an openrouter/opencode/…
 * consumer is checked against its own config, and the dry-run path is read-only (installFile /
 * writeTier1 / reconcileOpencodeJson honour dryRun; ensureDir is dryRun-gated). The remaining
 * opt-in (cloud) stays out of the gate.
 * Dependency-updater files are not modules: bkit never drift-checks them.
 */
export function detectInstalledModules(cwd) {
    return new Set(["core", ...detectInstalledHostModules(cwd)]);
}
export function reportCheckDrift(postFindings, totalWrites, missingHooks, drift) {
    const managedStale = postFindings.some((f) => f.id === "bkit-managed-stale" && f.severity === "blocker");
    if (totalWrites > 0 || managedStale || missingHooks.length > 0) {
        if (totalWrites > 0) {
            console.error(`${LOG_PREFIX} check: ${totalWrites} write(s) would occur — DRIFT DETECTED`);
        }
        if (drift?.autoCompactWindowOnlyDrift && drift.autoCompactWindow !== undefined) {
            console.error(`${LOG_PREFIX} bkit.providers.autoCompactWindow changed to ${drift.autoCompactWindow}: run bkit upgrade`);
        }
        if (managedStale) {
            console.error(`${LOG_PREFIX} check: bkit-managed files are stale (managed-version marker drift) — ` +
                `see the bkit-managed-stale blocker above. Run \`pnpm bkit upgrade\` (or re-run install) and commit.`);
        }
        for (const hook of missingHooks) {
            console.error(`${LOG_PREFIX} check: ${describeMissingOwnedHook(hook)}`);
        }
        process.exit(1);
    }
}
