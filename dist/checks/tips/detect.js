// checks/tips/detect.ts — local-only probes the setup-tip catalogue keys on: host MCP
// configs, host settings files, lint-staged and test-linter config forms. No network.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { stripVTControlCharacters } from "node:util";
import { git } from "../../commands/lib.js";
import { extractMcpServers } from "../../install/cloud-env.js";
import { detectInstalledHostModules } from "../../install/hosts.js";
import { defaultStatus, fold, parse } from "../../ledgers/telemetry.js";
import { BKIT_PACKAGE, cachedBkitOutdated } from "../../shared/bkit-latest.js";
import { readDirNames, readJsonFile, readTextFile, statPath } from "../../shared/json.js";
import { readDependencyNames, readPackageJson } from "../../shared/package-json.js";
import { readBkitConfig } from "../../shared/settings.js";
/** True when `rel` exists under `cwd`. */
export const exists = (cwd, rel) => fs.existsSync(path.join(cwd, rel));
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function hasLocalKind(abs, kind) {
    const st = statPath(abs, true);
    if (!st.ok)
        return false;
    return kind === "file" ? st.stats.isFile() : st.stats.isDirectory();
}
/** Parsed JSON object at absolute `filePath`, or `null` when absent, non-regular, unreadable or not an object. */
function readJsonObjectAt(filePath) {
    const st = statPath(filePath, true);
    if (!st.ok || !st.stats.isFile())
        return null;
    const parsed = readJsonFile(filePath);
    if (!parsed.ok)
        return null;
    return isRecord(parsed.value) ? parsed.value : null;
}
/** Parsed JSON object at repo-local `rel`, or `null` when absent, unreadable or not an object. */
function readJsonObject(cwd, rel) {
    return readJsonObjectAt(path.join(cwd, rel));
}
/** Text of repo-local `rel`, or `""` when absent, not a file or unreadable. */
function readText(cwd, rel) {
    const abs = path.join(cwd, rel);
    if (!hasLocalKind(abs, "file"))
        return "";
    const read = readTextFile(abs);
    return read.ok ? read.text : "";
}
const BASIC_ESCAPES = {
    b: "\b",
    t: "\t",
    n: "\n",
    f: "\f",
    r: "\r",
};
function unescapeTomlBasic(raw, multiline = false) {
    return raw.replace(/\\(?:([ \t]*\r?\n[ \t\r\n]*)|(["\\btnfr])|u([0-9A-Fa-f]{4})|U([0-9A-Fa-f]{8}))/g, (full, ws, esc, u4, u8) => {
        if (ws !== undefined)
            return multiline ? "" : full;
        if (esc !== undefined)
            return BASIC_ESCAPES[esc] ?? esc;
        const cp = Number.parseInt(u4 ?? u8 ?? "", 16);
        return cp <= 0x10ffff && (cp < 0xd800 || cp > 0xdfff) ? String.fromCodePoint(cp) : full;
    });
}
/**
 * Scan one physical TOML line, stripping trailing `#` comments outside strings and tracking
 * open `"""` / `'''` multi-line strings plus unquoted `[` / `]` and `{` / `}` nesting.
 */
function scanTomlLine(line, prev) {
    let quote = prev.multiline;
    let arrayDepth = prev.arrayDepth;
    let braceDepth = prev.braceDepth;
    let out = "";
    let i = 0;
    while (i < line.length) {
        const ch = line[i];
        if (quote === null) {
            if (ch === "#")
                break;
            if (line.startsWith('"""', i)) {
                quote = '"""';
                out += '"""';
                i += 3;
                continue;
            }
            if (line.startsWith("'''", i)) {
                quote = "'''";
                out += "'''";
                i += 3;
                continue;
            }
            if (ch === '"' || ch === "'") {
                quote = ch;
                out += ch;
                i++;
                continue;
            }
            if (ch === "[")
                arrayDepth++;
            else if (ch === "]" && arrayDepth > 0)
                arrayDepth--;
            else if (ch === "{")
                braceDepth++;
            else if (ch === "}" && braceDepth > 0)
                braceDepth--;
            out += ch;
            i++;
            continue;
        }
        if (quote === '"') {
            out += ch;
            if (ch === "\\" && i + 1 < line.length) {
                out += line[i + 1];
                i += 2;
                continue;
            }
            if (ch === '"')
                quote = null;
            i++;
            continue;
        }
        if (quote === "'") {
            out += ch;
            if (ch === "'")
                quote = null;
            i++;
            continue;
        }
        if (quote === '"""') {
            if (ch === "\\") {
                const step = i + 1 < line.length ? 2 : 1;
                out += line.slice(i, i + step);
                i += step;
                continue;
            }
            if (line.startsWith('"""', i)) {
                let closeLen = 3;
                while (closeLen < 5 && line[i + closeLen] === '"')
                    closeLen++;
                out += line.slice(i, i + closeLen);
                quote = null;
                i += closeLen;
                continue;
            }
            out += ch;
            i++;
            continue;
        }
        if (line.startsWith("'''", i)) {
            let closeLen = 3;
            while (closeLen < 5 && line[i + closeLen] === "'")
                closeLen++;
            out += line.slice(i, i + closeLen);
            quote = null;
            i += closeLen;
            continue;
        }
        out += ch;
        i++;
    }
    const multiline = quote === '"""' || quote === "'''" ? quote : null;
    return { text: out, state: { multiline, arrayDepth, braceDepth } };
}
/**
 * Split `lines` into statements, joining multi-line strings, arrays and inline tables. `open` is
 * true when a string or bracket never closes.
 */
export function scanTomlStatements(lines) {
    const statements = [];
    let state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
    let buffer = "";
    let start = 0;
    let pending = false;
    for (const [index, rawLine] of lines.entries()) {
        const wasOpen = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
        const scanned = scanTomlLine(rawLine, state);
        state = scanned.state;
        if (!wasOpen && scanned.text.trim() === "" && state.multiline === null)
            continue;
        buffer = wasOpen ? `${buffer}\n${scanned.text}` : scanned.text;
        if (!wasOpen)
            start = index;
        if (!wasOpen && buffer.trimStart().startsWith("[") && state.multiline === null) {
            state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
        }
        pending = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
        if (!pending) {
            const trimmed = buffer.trim();
            if (trimmed)
                statements.push({ text: trimmed, start, end: index });
            buffer = "";
        }
    }
    return { statements, open: pending };
}
function splitTomlStatements(toml) {
    return scanTomlStatements(toml.split(/\r?\n/)).statements.map((s) => s.text);
}
export function parseTomlStringLiteral(input) {
    const s = input.trimStart();
    if (s.startsWith('"""')) {
        let i = 3;
        while (i < s.length) {
            if (s[i] === "\\") {
                i += 2;
                continue;
            }
            if (s.startsWith('"""', i)) {
                let closeLen = 3;
                while (closeLen < 5 && s[i + closeLen] === '"')
                    closeLen++;
                const rawBody = s.slice(3, i + closeLen - 3).replace(/^\r?\n/, "");
                return { value: unescapeTomlBasic(rawBody, true), rest: s.slice(i + closeLen) };
            }
            i++;
        }
        return null;
    }
    if (s.startsWith("'''")) {
        let i = 3;
        while (i < s.length) {
            if (s.startsWith("'''", i)) {
                let closeLen = 3;
                while (closeLen < 5 && s[i + closeLen] === "'")
                    closeLen++;
                const rawBody = s.slice(3, i + closeLen - 3).replace(/^\r?\n/, "");
                return { value: rawBody, rest: s.slice(i + closeLen) };
            }
            i++;
        }
        return null;
    }
    if (s.startsWith('"')) {
        let i = 1;
        while (i < s.length) {
            const ch = s[i];
            if (ch === "\n" || ch === "\r")
                return null;
            if (ch === "\\") {
                i += 2;
                continue;
            }
            if (ch === '"') {
                return { value: unescapeTomlBasic(s.slice(1, i), false), rest: s.slice(i + 1) };
            }
            i++;
        }
        return null;
    }
    if (s.startsWith("'")) {
        const end = s.indexOf("'", 1);
        if (end === -1)
            return null;
        const body = s.slice(1, end);
        if (body.includes("\n") || body.includes("\r"))
            return null;
        return { value: body, rest: s.slice(end + 1) };
    }
    return null;
}
function parseTomlSimpleKey(input) {
    const s = input.trimStart();
    if (s.startsWith('"""') || s.startsWith("'''"))
        return null;
    if (s.startsWith('"') || s.startsWith("'")) {
        const lit = parseTomlStringLiteral(s);
        return lit ? { key: lit.value, rest: lit.rest } : null;
    }
    const bare = /^([A-Za-z0-9_-]+)(.*)$/s.exec(s);
    return bare ? { key: bare[1], rest: bare[2] } : null;
}
export function parseTomlDottedKey(input) {
    const first = parseTomlSimpleKey(input);
    if (!first)
        return null;
    const keys = [first.key];
    let rest = first.rest;
    while (rest.trimStart().startsWith(".")) {
        const afterDot = rest.trimStart().slice(1);
        const next = parseTomlSimpleKey(afterDot);
        if (!next)
            return null;
        keys.push(next.key);
        rest = next.rest;
    }
    return { keys, rest };
}
/** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
function parseCodexMcpHeader(headerBody) {
    const parsed = parseTomlDottedKey(headerBody);
    if (!parsed || parsed.rest.trim() !== "")
        return null;
    if (parsed.keys.length === 2 && parsed.keys[0] === "mcp_servers" && parsed.keys[1]) {
        return parsed.keys[1];
    }
    return null;
}
/** String value assigned to `key` on a comment-stripped TOML statement, or `null`. */
function parseTomlStringAssign(clean, key) {
    const lhs = parseTomlDottedKey(clean);
    if (!lhs || lhs.keys.length !== 1 || lhs.keys[0] !== key)
        return null;
    const eq = lhs.rest.trimStart();
    if (!eq.startsWith("="))
        return null;
    const lit = parseTomlStringLiteral(eq.slice(1));
    return lit && lit.rest.trim() === "" ? lit.value : null;
}
function splitInlineTableEntries(inner) {
    const entries = [];
    let quote = null;
    let arrayDepth = 0;
    let braceDepth = 0;
    let start = 0;
    let i = 0;
    while (i < inner.length) {
        const ch = inner[i];
        if (quote === null) {
            if (inner.startsWith('"""', i)) {
                quote = '"""';
                i += 3;
                continue;
            }
            if (inner.startsWith("'''", i)) {
                quote = "'''";
                i += 3;
                continue;
            }
            if (ch === '"' || ch === "'") {
                quote = ch;
                i++;
                continue;
            }
            if (ch === "[")
                arrayDepth++;
            else if (ch === "]" && arrayDepth > 0)
                arrayDepth--;
            else if (ch === "{")
                braceDepth++;
            else if (ch === "}" && braceDepth > 0)
                braceDepth--;
            else if (ch === "," && arrayDepth === 0 && braceDepth === 0) {
                const part = inner.slice(start, i).trim();
                if (part)
                    entries.push(part);
                start = i + 1;
            }
            i++;
            continue;
        }
        if ((quote === '"' || quote === '"""') && ch === "\\") {
            i += 2;
            continue;
        }
        if (quote === '"""' && inner.startsWith('"""', i)) {
            let closeLen = 3;
            while (closeLen < 5 && inner[i + closeLen] === '"')
                closeLen++;
            quote = null;
            i += closeLen;
            continue;
        }
        if (quote === "'''" && inner.startsWith("'''", i)) {
            let closeLen = 3;
            while (closeLen < 5 && inner[i + closeLen] === "'")
                closeLen++;
            quote = null;
            i += closeLen;
            continue;
        }
        if (quote.length === 1 && ch === quote)
            quote = null;
        i++;
    }
    const tail = inner.slice(start).trim();
    if (tail)
        entries.push(tail);
    return entries;
}
function getOrCreateMcpTable(tables, name) {
    const existing = tables.get(name);
    if (existing)
        return existing;
    const created = {
        name,
        url: null,
        enabled: true,
        approvalMode: null,
        headers: {},
    };
    tables.set(name, created);
    return created;
}
function applyMcpAssignment(tables, headers, pathKeys, rhs) {
    if (pathKeys.length === 0 || pathKeys[0] !== "mcp_servers")
        return;
    const trimmedRhs = rhs.trim();
    if (trimmedRhs.startsWith("{") && trimmedRhs.endsWith("}")) {
        if (pathKeys.length === 2 && pathKeys[1]) {
            getOrCreateMcpTable(tables, pathKeys[1]);
        }
        for (const entry of splitInlineTableEntries(trimmedRhs.slice(1, -1))) {
            const parsed = parseTomlDottedKey(entry);
            if (!parsed)
                continue;
            const eq = parsed.rest.trimStart();
            if (!eq.startsWith("="))
                continue;
            applyMcpAssignment(tables, headers, [...pathKeys, ...parsed.keys], eq.slice(1));
        }
        return;
    }
    if (pathKeys.length === 4 && pathKeys[2] === "http_headers" && pathKeys[1] && pathKeys[3]) {
        const lit = parseTomlStringLiteral(trimmedRhs);
        if (lit && lit.rest.trim() === "") {
            const forServer = headers.get(pathKeys[1]) ?? {};
            forServer[pathKeys[3]] = lit.value;
            headers.set(pathKeys[1], forServer);
        }
        return;
    }
    if (pathKeys.length !== 3 || !pathKeys[1])
        return;
    const server = getOrCreateMcpTable(tables, pathKeys[1]);
    const prop = pathKeys[2];
    if (prop === "enabled") {
        if (trimmedRhs === "true" || trimmedRhs === "false") {
            server.enabled = trimmedRhs === "true";
        }
        return;
    }
    if (prop === "url") {
        const lit = parseTomlStringLiteral(trimmedRhs);
        if (lit && lit.rest.trim() === "")
            server.url = lit.value;
        return;
    }
    if (prop === "default_tools_approval_mode") {
        const lit = parseTomlStringLiteral(trimmedRhs);
        if (lit && lit.rest.trim() === "")
            server.approvalMode = lit.value;
    }
}
/** Enabled Codex `mcp_servers` definitions across standard, dotted, and inline TOML tables. */
function parseCodexMcpTables(toml) {
    const tables = new Map();
    const headers = new Map();
    let scope = [];
    for (const stmt of splitTomlStatements(toml)) {
        if (stmt.startsWith("[[") && stmt.endsWith("]]")) {
            scope = null;
            continue;
        }
        if (stmt.startsWith("[") && stmt.endsWith("]")) {
            const headerBody = stmt.slice(1, -1);
            const directName = parseCodexMcpHeader(headerBody);
            if (directName)
                getOrCreateMcpTable(tables, directName);
            const parsedHeader = parseTomlDottedKey(headerBody);
            scope = parsedHeader && parsedHeader.rest.trim() === "" ? parsedHeader.keys : null;
            continue;
        }
        if (scope === null)
            continue;
        if (scope.length === 2 && scope[0] === "mcp_servers" && scope[1]) {
            const url = parseTomlStringAssign(stmt, "url");
            if (url !== null) {
                getOrCreateMcpTable(tables, scope[1]).url = url;
                continue;
            }
            const approval = parseTomlStringAssign(stmt, "default_tools_approval_mode");
            if (approval !== null) {
                getOrCreateMcpTable(tables, scope[1]).approvalMode = approval;
                continue;
            }
        }
        const lhs = parseTomlDottedKey(stmt);
        if (!lhs)
            continue;
        const eq = lhs.rest.trimStart();
        if (!eq.startsWith("="))
            continue;
        applyMcpAssignment(tables, headers, [...scope, ...lhs.keys], eq.slice(1));
    }
    for (const table of tables.values())
        Object.assign(table.headers, headers.get(table.name));
    return [...tables.values()].filter((table) => table.enabled);
}
function isUnsafeTipCodePoint(code) {
    return code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029;
}
/** Strips ANSI, control characters, backticks and quotes from untrusted text shown in tips and advisories. */
export function stripUnsafeTipChars(raw) {
    const noAnsi = stripVTControlCharacters(raw);
    let out = "";
    for (const ch of noAnsi) {
        const code = ch.codePointAt(0) ?? 0;
        if (isUnsafeTipCodePoint(code) || ch === "`" || ch === '"' || ch === "'") {
            continue;
        }
        out += ch;
    }
    return out.trim();
}
/** `stripUnsafeTipChars` plus whitespace and bracket removal, for a file path named in prose. */
export function stripUnsafeTipPath(raw) {
    return stripUnsafeTipChars(raw).replace(/[\s[\]()*<>]+/g, "");
}
/** Active MCP server entries from a host JSON map (`mcpServers` or `mcp`). */
function mcpEntriesFromMap(file, map) {
    if (!isRecord(map))
        return [];
    const out = [];
    for (const [name, entry] of Object.entries(map)) {
        if (!isRecord(entry))
            continue;
        if (entry["disabled"] === true || entry["enabled"] === false)
            continue;
        const url = typeof entry["url"] === "string"
            ? entry["url"]
            : typeof entry["serverUrl"] === "string"
                ? entry["serverUrl"]
                : null;
        out.push({ file, name, url });
    }
    return out;
}
/** Resolved global Antigravity `mcp_config.json` path, or `null` when explicitly disabled (`""`). */
function antigravityGlobalMcpPath() {
    const override = process.env["BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG"];
    if (override !== undefined)
        return override === "" ? null : override;
    return path.join(os.homedir(), ".gemini", "config", "mcp_config.json");
}
/** Active MCP server entries from user-global Antigravity `~/.gemini/config/mcp_config.json`. */
export function listAntigravityGlobalMcpServers() {
    const globalPath = antigravityGlobalMcpPath();
    if (globalPath === null)
        return [];
    return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
}
/** `mcpServers` maps of enabled `.agents/plugins/<name>/mcp_config.json` files, with each file's path. */
function antigravityPluginMcpMaps(cwd) {
    const agentsDir = path.join(cwd, ".agents");
    if (!hasLocalKind(agentsDir, "dir"))
        return [];
    const pluginsDir = path.join(agentsDir, "plugins");
    if (!hasLocalKind(pluginsDir, "dir"))
        return [];
    const dir = readDirNames(pluginsDir);
    if (!dir.ok)
        return [];
    const out = [];
    for (const pluginName of [...dir.names].sort()) {
        const pluginDir = path.join(pluginsDir, pluginName);
        if (!hasLocalKind(pluginDir, "dir"))
            continue;
        const manifestPath = path.join(pluginDir, "plugin.json");
        if (!hasLocalKind(manifestPath, "file"))
            continue;
        const manifest = readJsonFile(manifestPath);
        if (!manifest.ok || !isRecord(manifest.value))
            continue;
        if (manifest.value["disabled"] === true || manifest.value["enabled"] === false)
            continue;
        const mcpPath = path.join(pluginDir, "mcp_config.json");
        if (!hasLocalKind(mcpPath, "file"))
            continue;
        const mcp = readJsonFile(mcpPath);
        if (!mcp.ok || !isRecord(mcp.value))
            continue;
        const relFile = path.posix.join(".agents", "plugins", pluginName, "mcp_config.json");
        out.push({ file: relFile, map: mcp.value["mcpServers"] });
    }
    return out;
}
/** Repo-local MCP configs of every host, in the order `listMcpServers` reports them. */
function repoMcpSources(cwd) {
    const json = (file, key) => ({
        file,
        kind: "json",
        map: readJsonObject(cwd, file)?.[key],
    });
    return [
        json(".mcp.json", "mcpServers"),
        json(".cursor/mcp.json", "mcpServers"),
        json(".opencode/opencode.json", "mcp"),
        {
            file: ".codex/config.toml",
            kind: "codex",
            tables: parseCodexMcpTables(readText(cwd, ".codex/config.toml")),
        },
        ...antigravityPluginMcpMaps(cwd).map((m) => ({ ...m, kind: "json" })),
    ];
}
/**
 * Every active repo-local MCP server configured for any host: `.mcp.json` and
 * `.cursor/mcp.json` (`mcpServers`), `.opencode/opencode.json` (`mcp`),
 * `.codex/config.toml` (`[mcp_servers.<name>]`), and enabled Antigravity workspace
 * plugins (`.agents/plugins/<name>/mcp_config.json`).
 */
export function listMcpServers(cwd) {
    const out = [];
    for (const src of repoMcpSources(cwd)) {
        if (src.kind === "json")
            out.push(...mcpEntriesFromMap(src.file, src.map));
        else
            for (const { name, url } of src.tables)
                out.push({ file: src.file, name, url });
    }
    return out;
}
/**
 * Value of request header `header` on the active MCP server `name`, one entry per
 * repo-local host config that sets it to a string. Reads the same sources as
 * `listMcpServers`; skips disabled entries and the user-global Antigravity config.
 */
export function listMcpServerHeaders(cwd, name, header) {
    const out = [];
    for (const src of repoMcpSources(cwd)) {
        if (src.kind === "codex") {
            const value = src.tables.find((t) => t.name === name)?.headers[header];
            if (typeof value === "string")
                out.push({ file: src.file, value });
            continue;
        }
        if (!isRecord(src.map))
            continue;
        const entry = src.map[name];
        if (!isRecord(entry) || entry["disabled"] === true || entry["enabled"] === false)
            continue;
        const headers = entry["headers"];
        const value = isRecord(headers) ? headers[header] : undefined;
        if (typeof value === "string")
            out.push({ file: src.file, value });
    }
    return out;
}
/** True when any host config declares an MCP server named `name`. */
export const hasMcpServer = (cwd, name) => listMcpServers(cwd).some((s) => s.name === name);
function hostHasMcpServer(host, local, name) {
    switch (host) {
        case "claude":
            return local.some((s) => s.file === ".mcp.json");
        case "cursor":
            return local.some((s) => s.file === ".cursor/mcp.json");
        case "opencode":
            return local.some((s) => s.file === ".opencode/opencode.json");
        case "codex":
            return local.some((s) => s.file === ".codex/config.toml");
        case "antigravity":
            return (local.some((s) => s.file.startsWith(".agents/plugins/")) ||
                listAntigravityGlobalMcpServers().some((s) => s.name === name));
        default:
            return true;
    }
}
/**
 * Installed hosts whose own MCP config lacks an active server named `name`.
 * When no host module is installed yet, returns `[]` if any repo-local MCP config
 * already declares `name`, else `["claude"]`.
 */
export function missingMcpHosts(cwd, name) {
    const installed = detectInstalledHostModules(cwd);
    const local = listMcpServers(cwd).filter((s) => s.name === name);
    if (installed.size === 0)
        return local.length > 0 ? [] : ["claude"];
    return [...installed].filter((host) => !hostHasMcpServer(host, local, name));
}
/**
 * Enabled `[mcp_servers.<name>]` names in `.codex/config.toml` that appear in
 * `.agents/context.md`'s `mcp-servers` allowlist and lack
 * `default_tools_approval_mode = "approve"`, plus the configured tracker when the file has no
 * enabled table for it that sets that mode.
 */
export function codexUnapprovedMcpServers(cwd) {
    const toml = readText(cwd, ".codex/config.toml");
    const allowed = new Set(readText(cwd, ".agents/context.md") ? extractMcpServers(cwd) : []);
    const tables = parseCodexMcpTables(toml);
    const unapproved = tables
        .filter((t) => allowed.has(t.name) && t.approvalMode !== "approve")
        .map((t) => t.name);
    const tracker = readBkitConfig(cwd).issueTracker;
    if (tracker !== "none" && !tables.some((t) => t.name === tracker && t.approvalMode === "approve"))
        unapproved.push(tracker);
    return [...new Set(unapproved)];
}
/**
 * Remote MCP services that accept a URL locked to one account + project, and the test
 * for a locked URL. A locked server hides its ID-lookup tools and defaults every call to
 * that project.
 */
const SCOPABLE_MCP_HOSTS = [
    // https://mcp.sentry.dev/mcp/<org>/<project>
    {
        host: "mcp.sentry.dev",
        locked: (u) => u.pathname.split("/").filter(Boolean).length >= 3,
    },
    // https://mcp.supabase.com/mcp?project_ref=<ref>
    { host: "mcp.supabase.com", locked: (u) => u.searchParams.has("project_ref") },
    // https://mcp.vercel.com/<team>/<project>
    {
        host: "mcp.vercel.com",
        locked: (u) => u.pathname.split("/").filter(Boolean).length >= 2,
    },
];
/** MCP servers on a lockable service whose URL is not locked to one project. */
export function unlockedMcpServers(cwd) {
    return listMcpServers(cwd).filter((s) => {
        if (!s.url || !URL.canParse(s.url))
            return false;
        const url = new URL(s.url);
        const service = SCOPABLE_MCP_HOSTS.find((h) => h.host === url.hostname);
        return service !== undefined && !service.locked(url);
    });
}
/**
 * Read `key` from `.claude/settings.local.json` first, falling through to `.claude/settings.json`
 * when local is absent, malformed or omits `key` (matching Claude Code precedence).
 */
export function claudeSettingsValue(cwd, key) {
    for (const rel of [".claude/settings.local.json", ".claude/settings.json"]) {
        const settings = readJsonObject(cwd, rel);
        if (settings !== null && Object.hasOwn(settings, key)) {
            return { found: true, value: settings[key] };
        }
    }
    return { found: false, value: undefined };
}
/** True when `.claude/settings.json` or `.claude/settings.local.json` sets `key`. */
export function claudeSettingsHas(cwd, key) {
    return claudeSettingsValue(cwd, key).found;
}
const TOML_INT_RE = /^[+-]?(?:0|[1-9](?:_?[0-9])*)$/;
/**
 * Read a top-level key from `.codex/config.toml` (above the first `[table]` header), reusing
 * `splitTomlStatements` / `scanTomlLine` so `# [table]` comments and multi-line strings do not
 * terminate top-level scanning and inline `#` comments are stripped.
 */
export function codexTopLevelValue(cwd, key) {
    const statements = splitTomlStatements(readText(cwd, ".codex/config.toml"));
    for (const stmt of statements) {
        if (stmt.startsWith("["))
            break;
        const eqIdx = stmt.indexOf("=");
        if (eqIdx === -1)
            continue;
        if (stmt.slice(0, eqIdx).trim() !== key)
            continue;
        const raw = stmt.slice(eqIdx + 1).trim();
        let numberValue = null;
        if (TOML_INT_RE.test(raw)) {
            const parsed = Number(raw.replaceAll("_", ""));
            if (Number.isSafeInteger(parsed))
                numberValue = parsed;
        }
        return { found: true, raw, numberValue };
    }
    return { found: false, raw: "", numberValue: null };
}
const LINT_STAGED_CONFIGS = [
    ".lintstagedrc",
    ".lintstagedrc.json",
    ".lintstagedrc.yaml",
    ".lintstagedrc.yml",
    ".lintstagedrc.mjs",
    ".lintstagedrc.mts",
    ".lintstagedrc.js",
    ".lintstagedrc.ts",
    ".lintstagedrc.cjs",
    ".lintstagedrc.cts",
    "lint-staged.config.mjs",
    "lint-staged.config.mts",
    "lint-staged.config.js",
    "lint-staged.config.ts",
    "lint-staged.config.cjs",
    "lint-staged.config.cts",
];
/** True when any `.github/workflows/*.yml` / `*.yaml` contains `needle`. */
export function anyWorkflowMentions(cwd, needle) {
    const dir = path.join(cwd, ".github", "workflows");
    if (!fs.existsSync(dir))
        return false;
    return fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".yml") || f.endsWith(".yaml"))
        .some((f) => readText(cwd, path.join(".github", "workflows", f)).includes(needle));
}
/** True when lint-staged is configured: any of its config files, `package.json` or `package.yaml` / `package.yml` `lint-staged` key. */
export function hasLintStagedConfig(cwd) {
    if (LINT_STAGED_CONFIGS.some((rel) => exists(cwd, rel)))
        return true;
    if (["package.yaml", "package.yml"].some((rel) => /^lint-staged\s*:/m.test(readText(cwd, rel))))
        return true;
    const pkg = readPackageJson(cwd);
    return pkg.ok && pkg.pkg["lint-staged"] !== undefined;
}
const OXLINT_CONFIGS = [
    ".oxlintrc.json",
    ...["ts", "mts", "cts", "js", "mjs", "cjs"].map((ext) => `oxlint.config.${ext}`),
];
const ESLINT_CONFIGS = [
    ".eslintrc",
    ...["json", "js", "cjs", "yaml", "yml"].map((ext) => `.eslintrc.${ext}`),
    ...["js", "mjs", "cjs", "ts", "mts", "cts"].map((ext) => `eslint.config.${ext}`),
];
/** A test-framework or test-library name inside an ESLint config means it lints tests. */
const TEST_LINT_PLUGIN = /vitest|jest|playwright|testing-library/i;
/** True when `package.json` lists a JS / TS test runner (Vitest or Jest) as a dependency. */
export const hasJsTestRunner = (cwd) => readDependencyNames(cwd).some((name) => name === "vitest" || name === "jest");
/**
 * True when the repo already lints its test files: an Oxlint config or `oxlint` dependency,
 * or an ESLint config (file or `package.json` `eslintConfig`) that names a test plugin.
 */
export function hasTestLinter(cwd) {
    if (OXLINT_CONFIGS.some((rel) => exists(cwd, rel)))
        return true;
    if (readDependencyNames(cwd).includes("oxlint"))
        return true;
    const eslintConfigs = ESLINT_CONFIGS.map((rel) => readText(cwd, rel));
    const pkg = readPackageJson(cwd);
    if (pkg.ok && pkg.pkg["eslintConfig"] !== undefined) {
        eslintConfigs.push(JSON.stringify(pkg.pkg["eslintConfig"]));
    }
    return eslintConfigs.some((text) => TEST_LINT_PLUGIN.test(text));
}
/** Consumer-owned folders whose files may run bkit and read what it prints. */
const OUTPUT_READER_DIRS = [".claude/hooks", ".husky", ".github/workflows", "scripts"];
/**
 * A line that reads bkit's stdout as JSON without asking for it: a bkit call piped to `jq`,
 * or a bkit argument list (`"bkit", "<noun>", "<verb>", …]`) passed to a spawn.
 */
const READS_BKIT_TEXT = [
    /\bbkit\b(?:(?!--json)[^\n|])*\|\s*jq\b/i,
    /"bkit",\s*"[a-z-]+",\s*"[a-z-]+"(?:(?!"--json")[^\n\]])*\]/,
];
/** Files under `dir` (relative to `cwd`), `node_modules` left out, at most 4 levels down. */
function filesUnder(cwd, dir, depth = 4) {
    const abs = path.join(cwd, dir);
    if (depth === 0 || !fs.existsSync(abs) || !fs.statSync(abs).isDirectory())
        return [];
    return fs.readdirSync(abs, { withFileTypes: true }).flatMap((e) => {
        const rel = path.posix.join(dir, e.name);
        if (e.isDirectory())
            return e.name === "node_modules" ? [] : filesUnder(cwd, rel, depth - 1);
        return e.isFile() ? [rel] : [];
    });
}
/**
 * Hooks, CI workflows and scripts that parse bkit's output as JSON without `--json`;
 * bkit prints text by default, so each one reads nothing.
 */
export function readsBkitText(cwd) {
    return OUTPUT_READER_DIRS.flatMap((dir) => filesUnder(cwd, dir)).filter((rel) => {
        const text = readText(cwd, rel);
        return text.split("\n").some((line) => READS_BKIT_TEXT.some((re) => re.test(line)));
    });
}
/** `.agents/rules.md` below `<!-- bkit:end -->` with HTML comments removed; null without the file. */
function rulesBelowEnd(cwd) {
    const text = readText(cwd, ".agents/rules.md");
    if (!text)
        return null;
    const end = text.indexOf("<!-- bkit:end -->");
    return (end === -1 ? text : text.slice(end)).replace(/<!--[\s\S]*?-->/g, "");
}
/** True when the rules file already has a `## Project Goals` heading below `<!-- bkit:end -->`. */
export function hasProjectGoalsHeading(cwd) {
    return /^## Project Goals/m.test(rulesBelowEnd(cwd) ?? "");
}
/**
 * True when `.agents/rules.md` exists and no `## Project Goals` section, read below
 * `<!-- bkit:end -->`, holds a list item (`-`, `*`, `+` or `1.` / `1)`) once HTML comments
 * are removed.
 */
export function hasNoProjectGoals(cwd) {
    const below = rulesBelowEnd(cwd);
    if (below === null)
        return false;
    const sections = [...below.matchAll(/^## Project Goals[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)];
    return !sections.some((m) => /^\s*(?:[-*+]|\d+[.)])\s/m.test(m[1] ?? ""));
}
/**
 * True when `.bkit/friction.jsonl` holds an entry worth sending to bkit: its fold winner
 * is `OPEN` (or has no status) and its `scope` is not `consumer`. A shared entry gets a
 * same-`key` `TRIAGED` row, so it stops counting. Never in bkit's own repo.
 */
export function hasUnsharedFriction(cwd) {
    const pkg = readPackageJson(cwd);
    if (pkg.ok && pkg.pkg["name"] === BKIT_PACKAGE)
        return false;
    const p = path.join(cwd, ".bkit", "friction.jsonl");
    if (!fs.existsSync(p))
        return false;
    return [...fold(parse(fs.readFileSync(p, "utf-8")).events).values()].some((row) => {
        const r = row;
        return (r["kind"] === "friction" &&
            (r["status"] ?? defaultStatus("friction")) === "OPEN" &&
            r["scope"] !== "consumer");
    });
}
/**
 * True when a newer bkit release is out than the one this repo runs, per the answer
 * `bkit repo info` cached in git's common dir. Never asks the registry itself.
 */
export function hasNewerBkit(cwd) {
    const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    return common !== null && cachedBkitOutdated(cwd, common);
}
