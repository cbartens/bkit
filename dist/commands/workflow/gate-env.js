// The environment a local gate starts with: the repo's `.envrc`, whatever shell started bkit.
// The pre-push hook does the same for a push (`.bkit/templates/.husky/pre-push`).
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { parseJson } from "../../shared/json.js";
import { git } from "../lib.js";
import { classify } from "./runtime.js";
/** Set by the pre-push hook on its inner run, which has already loaded `.envrc`. */
const PRE_PUSH_LOGGED_ENV = "BKIT_PRE_PUSH_LOGGED";
const PRINT_ENV = "process.stdout.write(JSON.stringify(process.env))";
const MAX_ENV_BYTES = 16 * 1024 * 1024;
/** The key names `.bkit/.env` sets, in direnv's dotenv grammar (`KEY=v`, `KEY: v`, `export`). */
function toolingKeys(cwd) {
    const file = path.join(cwd, ".bkit", ".env");
    if (!fs.existsSync(file))
        return new Set();
    const names = fs
        .readFileSync(file, "utf-8")
        .matchAll(/^[ \t]*(?:export[ \t]+)?([A-Za-z_][A-Za-z0-9_]*)[ \t]*[=:]/gm);
    return new Set([...names].map((match) => match[1]));
}
const isBkitToken = (name) => /^BKIT_\w+_(?:API_KEY|TOKEN)$/.test(name);
/**
 * `env` with the variables of `cwd`'s `.envrc` loaded, or the reason a gate must not start.
 * Returns `env` as it is with no `.envrc`, off the `LOCAL` runtime, with `CI` set, and under the
 * pre-push hook. bkit's own tokens are never added, because a gate's output is readable by
 * agents: each keeps the value `env` had, or stays unset.
 *
 * It reads the variables out of direnv instead of running the gate under `direnv exec`, which
 * exits 1 for a missing command and would turn a gate that could not run into a failed test.
 */
export function loadGateEnv(cwd, env) {
    if (!fs.existsSync(path.join(cwd, ".envrc")))
        return { ok: true, env };
    if ((env.CI ?? "") !== "" || (env[PRE_PUSH_LOGGED_ENV] ?? "") !== "")
        return { ok: true, env };
    const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    const root = common ? path.dirname(common) : cwd;
    if (classify(env, root, () => undefined) !== "LOCAL")
        return { ok: true, env };
    const result = spawnSync("direnv", ["exec", ".", process.execPath, "-e", PRINT_ENV], {
        cwd,
        env,
        encoding: "utf-8",
        maxBuffer: MAX_ENV_BYTES,
        stdio: ["ignore", "pipe", "pipe"],
    });
    if (result.error && "code" in result.error && result.error.code === "ENOENT")
        return {
            ok: false,
            message: `.envrc exists but direnv is not installed: install it (https://direnv.net/docs/installation.html), run \`direnv allow .\` in ${cwd}, then start the gate again`,
        };
    const output = (result.stderr ?? "").trim();
    if (result.status !== 0 && / is blocked| not allowed/.test(output))
        return {
            ok: false,
            message: `.envrc is not trusted: run \`direnv allow .\` in ${cwd}, then start the gate again`,
        };
    const parsed = result.status === 0 ? parseJson(result.stdout) : null;
    if (!parsed?.ok || !parsed.value || typeof parsed.value !== "object")
        return {
            ok: false,
            message: `${output}\n.envrc failed to load (direnv output above): fix it, then start the gate again`,
        };
    const loaded = { ...parsed.value };
    const tooling = toolingKeys(cwd);
    for (const name of Object.keys(loaded)) {
        if (!tooling.has(name) && !isBkitToken(name))
            continue;
        if (env[name] === undefined)
            delete loaded[name];
        else
            loaded[name] = env[name];
    }
    return { ok: true, env: loaded };
}
