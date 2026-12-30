diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 82cc7cd76..8d8ecf085 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -1032,7 +1032,7 @@ cp .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs ~/.config/bkit/di
 - macOS clutter the steps leave out (caches, logs and temporary files outside build tools, leftovers of uninstalled apps): run Mole (`brew install mole`) by hand, `mo clean --dry-run` first, then `mo clean`.
   - Keep `mo clean` out of the step files: Mole's own whitelist, not the step, decides what it deletes, and deleted logs do not come back.
   - Keep `mo purge` out as well: it deletes build output in every project folder it scans, including checkouts in use.
-- Wiring: it is the last block of each Husky template, and `bkit branches sync-dev` / `bkit branches land` also trigger detached `--mode=min --auto` after landing to `dev`.
+- Wiring: it is the last block of each Husky template, and `bkit branches sync-dev` / `bkit branches land` / `bkit workflows close --flush` also trigger detached `--mode=min --auto` after landing to `dev`.
   - `pre-commit` → `--mode=min --auto`.
   - `post-merge` → `--mode=min --auto` (covers fast-forward local merges onto `dev`).
   - `pre-push` → `--mode=max --auto`, after every gate (workflow pushes too).
diff --git a/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts b/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts
new file mode 100644
index 000000000..b291d6a62
--- /dev/null
+++ b/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts
@@ -0,0 +1,303 @@
+// audits/repo/local-dev-reachability.test.ts — a verb that can push `dev` reports `localDev`.
+//
+// Every such push can leave local `dev` behind `origin/dev`. The walk starts at the functions
+// that push, follows their callers up to the verb specs under `commands/`, and checks that each
+// verb it reaches declares `localDev` in its output. A push that can never reach `dev` is a
+// named exemption, held to the guard in its source that makes it so.
+//
+// TypeScript 7 ships no JS compiler API, so prettier's bundled TypeScript parser reads the sources.
+
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { format, type Plugin } from "prettier";
+import * as typescriptPlugin from "prettier/plugins/typescript";
+import { beforeAll, describe, expect, it } from "vitest";
+import { localLimit } from "../../../../../vitest.timeout-budget";
+
+import { COMMANDS } from "../../commands/registry";
+
+const COMMANDS_DIR = path.join(process.cwd(), ".bkit", "core", "engine", "commands");
+
+/** Functions that push whatever they are given: every caller of one can push `dev`. */
+const PUSHERS = ["land.ts#pushToDev", "workflow/branches.ts#runPush"];
+
+interface AstNode {
+  type: string;
+  [key: string]: unknown;
+}
+
+interface Module {
+  file: string;
+  source: string;
+  /** Top-level functions and values, command specs excluded. */
+  defs: Map<string, AstNode>;
+  /** Local name → `file#name`, or `file` for a namespace import. */
+  imports: Map<string, string>;
+  verbs: Array<{ id: string; node: AstNode }>;
+}
+
+const NON_CHILD_KEYS = new Set(["loc", "range", "tokens", "comments", "parent"]);
+const TYPED_EXPRESSIONS = new Set([
+  "TSAsExpression",
+  "TSNonNullExpression",
+  "TSSatisfiesExpression",
+  "TSInstantiationExpression",
+]);
+
+function isNode(value: unknown): value is AstNode {
+  return (
+    typeof value === "object" && value !== null && "type" in value && typeof value.type === "string"
+  );
+}
+
+const nodes = (value: unknown): AstNode[] => (Array.isArray(value) ? value.filter(isNode) : []);
+
+function children(node: AstNode): AstNode[] {
+  return Object.entries(node)
+    .filter(([key]) => !NON_CHILD_KEYS.has(key))
+    .flatMap(([, value]) => (isNode(value) ? [value] : nodes(value)));
+}
+
+function every(node: AstNode): AstNode[] {
+  return [node, ...children(node).flatMap(every)];
+}
+
+const nameOf = (node: unknown): string | undefined =>
+  isNode(node) && typeof node.name === "string"
+    ? node.name
+    : isNode(node) && typeof node.value === "string"
+      ? node.value
+      : undefined;
+
+/** The value of property `key` of an object literal. */
+function property(node: unknown, key: string): AstNode | undefined {
+  if (!isNode(node) || node.type !== "ObjectExpression") return undefined;
+  const found = nodes(node.properties).find((p) => p.type === "Property" && nameOf(p.key) === key);
+  return found !== undefined && isNode(found.value) ? found.value : undefined;
+}
+
+async function parse(source: string, file: string): Promise<AstNode> {
+  let program: AstNode | undefined;
+  const typescript = typescriptPlugin.parsers.typescript;
+  // The collector keeps the parsed program and hands prettier an empty one to print.
+  const collector: Plugin = {
+    parsers: {
+      "local-dev-reachability": {
+        ...typescript,
+        astFormat: "local-dev-reachability",
+        async parse(text, options) {
+          program = (await typescript.parse(text, options)) as AstNode;
+          return { type: "Program", body: [] };
+        },
+      },
+    },
+    printers: { "local-dev-reachability": { print: () => "" } },
+  };
+  await format(source, { parser: "local-dev-reachability", filepath: file, plugins: [collector] });
+  if (program === undefined) throw new Error(`no program parsed from ${file}`);
+  return program;
+}
+
+/** `file#name` targets of one module's relative imports. */
+function importsOf(program: AstNode, file: string): Map<string, string> {
+  const imports = new Map<string, string>();
+  for (const statement of nodes(program.body)) {
+    const from = nameOf(statement.source);
+    if (statement.type !== "ImportDeclaration" || from === undefined || !from.startsWith("."))
+      continue;
+    const target = `${path.posix.join(path.posix.dirname(file), from).replace(/\.js$/, "")}.ts`;
+    for (const specifier of nodes(statement.specifiers)) {
+      const local = nameOf(specifier.local)!;
+      const imported = nameOf(specifier.imported);
+      imports.set(local, imported === undefined ? target : `${target}#${imported}`);
+    }
+  }
+  return imports;
+}
+
+async function load(file: string): Promise<Module> {
+  const source = fs.readFileSync(path.join(COMMANDS_DIR, file), "utf-8");
+  const program = await parse(source, path.join(COMMANDS_DIR, file));
+  const module: Module = {
+    file,
+    source,
+    defs: new Map(),
+    imports: importsOf(program, file),
+    verbs: [],
+  };
+  for (const statement of nodes(program.body)) {
+    const declared = isNode(statement.declaration) ? statement.declaration : statement;
+    if (declared.type === "FunctionDeclaration") {
+      module.defs.set(nameOf(declared.id)!, declared);
+      continue;
+    }
+    for (const declarator of nodes(declared.declarations)) {
+      const name = nameOf(declarator.id);
+      const noun = nameOf(property(declarator.init, "noun"));
+      const verbs = property(declarator.init, "verbs");
+      if (noun !== undefined && verbs !== undefined) {
+        for (const verb of nodes(verbs.properties)) {
+          module.verbs.push({ id: `${noun} ${nameOf(verb.key)}`, node: verb.value as AstNode });
+        }
+      } else if (name !== undefined && isNode(declarator.init)) {
+        module.defs.set(name, declarator.init);
+      }
+    }
+  }
+  return module;
+}
+
+/** The top-level definitions `node` refers to, types left out. */
+function references(node: AstNode, module: Module): string[] {
+  if (node.type.startsWith("TS") && !TYPED_EXPRESSIONS.has(node.type)) return [];
+  if (node.type === "Identifier") {
+    const name = nameOf(node)!;
+    if (module.defs.has(name)) return [`${module.file}#${name}`];
+    const imported = module.imports.get(name);
+    return imported === undefined ? [] : [imported];
+  }
+  if (node.type === "MemberExpression" && node.computed === false) {
+    const namespace = module.imports.get(nameOf(node.object) ?? "");
+    if (namespace !== undefined && !namespace.includes("#"))
+      return [`${namespace}#${nameOf(node.property)}`];
+    return references(node.object as AstNode, module);
+  }
+  if (node.type === "Property" && node.computed === false)
+    return references(node.value as AstNode, module);
+  return children(node).flatMap((child) => references(child, module));
+}
+
+/** The array literals in `node` that start `"push"`: the argument list of a `git push`. */
+function pushArgs(node: AstNode): AstNode[] {
+  return every(node).filter(
+    (n) => n.type === "ArrayExpression" && nameOf(nodes(n.elements)[0]) === "push",
+  );
+}
+
+/** True when `node` builds a `git push` argument list and runs git. */
+function pushes(node: AstNode): boolean {
+  return (
+    pushArgs(node).length > 0 &&
+    every(node).some(
+      (n) =>
+        n.type === "CallExpression" &&
+        ["runGit", "git", "spawnSync", "runPush"].includes(nameOf(n.callee) ?? ""),
+    )
+  );
+}
+
+const textOf = (module: Module, node: AstNode): string => {
+  const [start, end] = (node.range ?? [node.start, node.end]) as [number, number];
+  return module.source.slice(start, end);
+};
+
+/** True when `node` holds an `if (test)` that returns. */
+function returnsOn(module: Module, node: AstNode, test: string): boolean {
+  return every(node).some(
+    (n) =>
+      n.type === "IfStatement" &&
+      textOf(module, n.test as AstNode) === test &&
+      every(n.consequent as AstNode).some((inner) => inner.type === "ReturnStatement"),
+  );
+}
+
+/** The first fixed part of a template literal. */
+const head = (node: AstNode | undefined): string =>
+  node?.type === "TemplateLiteral"
+    ? ((nodes(node.quasis)[0]?.value as { raw: string } | undefined)?.raw ?? "")
+    : "";
+
+/** The argument objects of every call to `callee` in `module`. */
+function callsOf(module: Module, callee: string): AstNode[] {
+  return [...module.defs.values(), ...module.verbs.map((v) => v.node)]
+    .flatMap(every)
+    .filter((n) => n.type === "CallExpression" && nameOf(n.callee) === callee);
+}
+
+/**
+ * The pushes that never reach `dev`: each with the guard in its source that keeps it off,
+ * answering true while that guard still stands.
+ */
+const EXEMPT: Record<string, (module: Module, node: AstNode) => boolean> = {
+  // The re-trigger refuses a shared branch with no record, and only that case pushes this way.
+  "workflow/runs.ts#pushCurrentBranch": (module) =>
+    returnsOn(module, module.defs.get("ciDispatchGate")!, "shared && rec === null"),
+  "workflow/branches.ts#pushPlain": (module, node) =>
+    returnsOn(module, node, "isSharedBranch(branch)"),
+  // Its branch is always the caller's close branch.
+  "workflow/workflows.ts#closePr": (module) => {
+    const branches = callsOf(module, "closePr").map((call) =>
+      head(property(nodes(call.arguments)[2], "branch")),
+    );
+    return branches.length > 0 && branches.every((b) => /^ship-(close|failed)\/$/.test(b));
+  },
+  // A remote branch delete: its one refspec has no source.
+  "workflow/worktrees.ts#deleteBranch": (_module, node) =>
+    pushArgs(node).every((args) => head(nodes(args.elements).at(-1)) === ":"),
+};
+
+interface Walk {
+  /** `noun verb` of every verb that can reach a push to `dev`. */
+  verbs: string[];
+  /** Exemptions whose function is gone, no longer pushes, or lost its guard. */
+  broken: string[];
+}
+
+async function walk(): Promise<Walk> {
+  const files = fs
+    .readdirSync(COMMANDS_DIR, { recursive: true, encoding: "utf-8" })
+    .map((rel) => rel.split(path.sep).join("/"))
+    .filter((rel) => rel.endsWith(".ts") && !rel.endsWith(".test.ts"));
+  const modules = await Promise.all(files.map(load));
+  const byFile = new Map(modules.map((m) => [m.file, m]));
+  const defs = modules.flatMap((module) =>
+    [...module.defs].map(([name, node]) => ({ key: `${module.file}#${name}`, module, node })),
+  );
+
+  const broken = Object.entries(EXEMPT)
+    .filter(([key, holds]) => {
+      const [file, name] = key.split("#") as [string, string];
+      const module = byFile.get(file);
+      const node = module?.defs.get(name);
+      return module === undefined || node === undefined || !pushes(node) || !holds(module, node);
+    })
+    .map(([key]) => key);
+
+  const open = defs.filter((d) => !Object.hasOwn(EXEMPT, d.key));
+  const reached = new Set([...PUSHERS, ...open.filter((d) => pushes(d.node)).map((d) => d.key)]);
+  const calls = open.map((d) => ({ key: d.key, to: references(d.node, d.module) }));
+  for (let size = 0; size !== reached.size;) {
+    size = reached.size;
+    for (const { key, to } of calls) if (to.some((t) => reached.has(t))) reached.add(key);
+  }
+  const verbs = modules.flatMap((module) =>
+    module.verbs
+      .filter((v) => pushes(v.node) || references(v.node, module).some((t) => reached.has(t)))
+      .map((v) => v.id),
+  );
+  return { verbs: verbs.sort(), broken };
+}
+
+const declaresLocalDev = (id: string): boolean => {
+  const [noun, verb] = id.split(" ") as [string, string];
+  const spec = COMMANDS.find((c) => c.noun === noun)?.verbs[verb];
+  return spec !== undefined && Object.hasOwn(spec.output, "localDev");
+};
+
+describe("local dev reachability", () => {
+  let found: Walk;
+  beforeAll(async () => {
+    found = await walk();
+  }, localLimit(60_000));
+
+  it("every verb reachable from a push to dev declares localDev in its output spec", () => {
+    expect(found.broken).toEqual([]);
+    expect(found.verbs.filter((id) => !declaresLocalDev(id))).toEqual([]);
+  });
+
+  it("the walk reaches the known dev pushes", () => {
+    expect(found.verbs).toEqual(
+      expect.arrayContaining(["branches land", "roadmap mirror", "branches push", "runs dispatch"]),
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index d59f32065..e301fa607 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -1618,6 +1618,7 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
       prNumber: null,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     });
     expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
     // A rebased (rewritten) branch still pushes: that is what the lease is for.
@@ -1893,6 +1894,7 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
       prNumber: 12,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     });
     expect(fs.readFileSync(log, "utf-8")).toContain(
       "pr list --head feat/1-x --state open --json number,state",
@@ -1979,6 +1981,73 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
     expect(r.err).toContain("still holds the originals");
     expect(r.err).toContain("localDev");
   });
+
+  /** A clone on dev with the run's record and its one recorded commit. */
+  function inPlace(name: string, gates = false) {
+    const fid = "650-own-push";
+    const { origin, clone } = withOrigin(name, gates);
+    writeRecord(clone, newRecord(clone, fid, "dev"));
+    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
+    appendRecordCommit(clone, fid, sha(clone));
+    return { origin, clone };
+  }
+
+  it("--mode=dev replay emits localDev with the routine debug wording", async () => {
+    const { origin, clone } = inPlace("localdev-replay", true);
+    // origin/dev moved, so the push replays the run's commit as a copy.
+    landOnDev(origin, { "other.txt": "o\n" });
+    const local = sha(clone);
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      replayed: true,
+      localDev: { state: "divergent", ahead: 1, behind: 2 },
+    });
+    const { line } = r.json?.localDev as { line: string };
+    expect(line).toContain("expected after a debug run on dev");
+    expect(line).toContain(sha(origin, "dev").slice(0, 7));
+    expect(sha(clone, "dev")).toBe(local);
+  });
+
+  it("--mode=dev plain push emits localDev equal", async () => {
+    const { origin, clone } = inPlace("localdev-plain");
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      pushed: true,
+      replayed: false,
+      localDev: { state: "equal", to: sha(origin, "dev") },
+    });
+  });
+
+  it("--mode=dev with nothing to push still emits localDev", async () => {
+    const { origin, clone } = inPlace("localdev-nothing");
+    expect((await run(clone, ["push", "--mode=dev"])).code).toBe(0);
+    landOnDev(origin, { "other.txt": "o\n" });
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      pushed: false,
+      skipped: "no-run-commits",
+      localDev: { state: "fast-forwarded", to: sha(origin, "dev") },
+    });
+    expect(sha(clone, "dev")).toBe(sha(origin, "dev"));
+  });
+
+  it("a feature-branch push emits localDev null and fetches no dev", async () => {
+    const { origin, clone } = feature("localdev-feature");
+    landOnDev(origin, { "other.txt": "o\n" });
+    const dev = sha(clone, "dev");
+    const tracked = sha(clone, "origin/dev");
+    const calls = path.join(tmp("calls"), "git");
+    const bin = stubBin({ git: `echo "$@" >> "${calls}"\nexec "${REAL_GIT}" "$@"` });
+    const r = await run(clone, ["push", "--mode=feature"], { PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toHaveProperty("localDev", null);
+    expect(fs.readFileSync(calls, "utf-8")).not.toMatch(/(^| )fetch /m);
+    expect(sha(clone, "dev")).toBe(dev);
+    expect(sha(clone, "origin/dev")).toBe(tracked);
+  });
 });
 
 describe(
@@ -3040,6 +3109,14 @@ describe("branches force-build", { timeout: GIT_TIMEOUT }, () => {
     expect(r.json).toMatchObject({ prNumber: null, titleChanged: false, pushed: true });
   });
 
+  it("emits localDev null on a feature branch", async () => {
+    const { clone } = featureBranch("fb-localdev");
+    const r = await run(clone, args(statusOutside(), "--title-set"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true });
+    expect(r.json).toHaveProperty("localDev", null);
+  });
+
   it("refuses dev and main (exit 21)", async () => {
     const { clone } = withOrigin("fb-dev");
     expect((await run(clone, args(statusOutside(), "--title-set"))).code).toBe(21);
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index ab8b350e5..881cc6cc2 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -66,7 +66,7 @@ import {
   recordOnBranch,
   type SharedCheckoutRecord,
 } from "./ledgers.js";
-import { syncLocalDev } from "./local-dev.js";
+import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import {
@@ -986,6 +986,8 @@ export interface PushOutcome {
     /** origin/dev's docs and ledger commits were merged in before the push. */
     mergedDev: boolean;
     lockHolder?: string | null;
+    /** The local dev sync after a push of dev; null when the push was not of dev. */
+    localDev: LocalDevSync | null;
   };
 }
 
@@ -1064,6 +1066,7 @@ export async function pushBranch(
       prNumber: null,
       replayed: false,
       mergedDev: false,
+      localDev: null,
       ...extra,
     },
   });
@@ -1100,7 +1103,31 @@ export async function pushBranch(
       return notPushed(EXIT_SKIP_CI, { skipped: "skip-ci" });
     }
   }
-  if (rec !== null) return pushOwnCommits(cwd, rec, o, log, notPushed);
+  // After a push of dev, or an attempt at one, local dev follows origin/dev.
+  const withLocalDev = async (r: PushOutcome, replayedOwn?: number): Promise<PushOutcome> => {
+    if (branch !== DEV) return r;
+    r.out.localDev = await syncLocalDev(
+      repoRoot(cwd),
+      {
+        runtimeDevPushes: true,
+        landed: r.out.pushed ? (r.out.sha ?? undefined) : undefined,
+        replayedOwn,
+      },
+      log,
+    );
+    return r;
+  };
+  if (rec !== null) {
+    const r = await pushOwnCommits(cwd, rec, o, log, notPushed);
+    // The record lists the commits that went out as copies; local dev holds the originals.
+    const pushed = activeRecord(cwd, rec.fid)?.pushed ?? [];
+    const copied = pushed.filter(
+      (c) =>
+        runGit(cwd, ["merge-base", "--is-ancestor", c, DEV]).ok &&
+        !runGit(cwd, ["merge-base", "--is-ancestor", c, UPSTREAM]).ok,
+    );
+    return withLocalDev(r, copied.length);
+  }
   let mergedDev = false;
   if (mode === "feature" && o.requireCi === true && !shared) {
     const top = topLevel(cwd);
@@ -1137,10 +1164,12 @@ export async function pushBranch(
   const res = runPush(cwd, args, branch, o.fid);
   if (!res.ok) {
     log(`git ${args.join(" ")} failed: ${res.stderr}`);
-    return notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder });
+    return withLocalDev(
+      notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder }),
+    );
   }
   log(`pushed ${branch}${shared ? "" : " (--force-with-lease)"}`);
-  return {
+  return withLocalDev({
     code: EXIT.OK,
     out: {
       pushed: true,
@@ -1151,8 +1180,9 @@ export async function pushBranch(
       prNumber: null,
       replayed: false,
       mergedDev,
+      localDev: null,
     },
-  };
+  });
 }
 
 /**
@@ -1220,6 +1250,7 @@ function pushPlain(
       prNumber: null,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     },
   };
 }
@@ -1367,6 +1398,7 @@ async function pushOwnCommits(
           prNumber: null,
           replayed: false,
           mergedDev: false,
+          localDev: null,
         },
       };
     }
@@ -1408,6 +1440,7 @@ async function pushOwnCommits(
           prNumber: null,
           replayed: true,
           mergedDev: false,
+          localDev: null,
         },
       };
     case "refused":
@@ -1473,6 +1506,7 @@ async function pushVerb(ctx: RunContext): Promise<number> {
         prNumber: null,
         replayed: false,
         mergedDev: false,
+        localDev: null,
       });
       return EXIT_SKIP_CI;
     }
@@ -1965,6 +1999,7 @@ async function forceBuildVerb(ctx: RunContext): Promise<number> {
     pushed: pushed.out.pushed,
     ref: pushed.out.ref,
     sha: pushed.out.sha,
+    localDev: pushed.out.localDev,
   });
   return pushed.code;
 }
@@ -3013,7 +3048,7 @@ function syncVerb(ctx: RunContext): number {
 }
 
 /** Start a best-effort detached `min` disk prune after local dev updates; never throws. */
-function maybePruneDisk(root: string, log: (m: string) => void): void {
+export function maybePruneDisk(root: string, log: (m: string) => void): void {
   try {
     const plan = scheduleDiskPrune({
       cwd: root,
@@ -3967,6 +4002,8 @@ export const branchesCommand: CommandSpec = {
           "why the push did not run: open-pr | skip-ci | no-run-commits (an in-place run on dev with nothing new to push) (null otherwise)",
         prNumber: "the open PR that stopped an abort push (null otherwise)",
         mergedDev: `--require-ci: ${UPSTREAM} was merged in before the push`,
+        localDev:
+          "local dev after a push of dev, or an attempt at one: {state, reason, line, …}; line is the one-sentence report. null otherwise",
         commit: "--commit: the marker commit's sha",
         deduped: "--commit: the marker commit was already made this run (not made again)",
       },
@@ -4109,6 +4146,7 @@ export const branchesCommand: CommandSpec = {
         pushed: "the push ran and succeeded",
         ref: "the branch pushed",
         sha: "HEAD pushed",
+        localDev: "always null: force-build pushes a feature branch only",
       },
       exitCodes: {
         [EXIT_DETACHED]: "no branch checked out",
diff --git a/.bkit/core/engine/commands/workflow/local-dev.test.ts b/.bkit/core/engine/commands/workflow/local-dev.test.ts
index 48761bd63..7d0965d50 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.test.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.test.ts
@@ -378,6 +378,24 @@ describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
     },
   );
 
+  it("a staged change to a file the update changes is kept and named in the log", async () => {
+    const { origin, clone } = withOrigin("local-staged-named");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "staged edit\n");
+    git(clone, "add", "src.txt");
+    write(clone, "docs/testing.md", "unrelated staged edit\n");
+    git(clone, "add", "docs/testing.md");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.reason).toBe("edited-files");
+    expect(r.logs).toContain("a staged change to a file the update changes is kept: src.txt");
+    expect(r.logs).not.toContain("docs/testing.md");
+    expect(git(clone, "show", ":src.txt").out).toBe("staged edit");
+    expect(devTip(clone)).toBe(before);
+  });
+
   it("an edit to an unrelated file still fast-forwards and keeps the edit", async () => {
     const { origin, clone } = withOrigin("local-unrelated-edit");
     landOnDev(origin, { "src.txt": "landed\n" });
diff --git a/.bkit/core/engine/commands/workflow/local-dev.ts b/.bkit/core/engine/commands/workflow/local-dev.ts
index 6dced6207..d0d1f2063 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.ts
@@ -173,6 +173,16 @@ function onDisk(file: string): boolean {
   }
 }
 
+/** The files the move changes that have a staged change in the main checkout. */
+function stagedInTheWay(root: string, from: string, target: string): string[] {
+  const diff = (...args: string[]) =>
+    (git(root, ["diff", "--name-only", "--no-renames", "-z", ...args]) ?? "")
+      .split("\0")
+      .filter((p) => p !== "");
+  const changed = new Set(diff(from, target));
+  return diff("--cached").filter((p) => changed.has(p));
+}
+
 /**
  * True when the main checkout has an uncommitted edit to a file the move changes,
  * or anything, ignored or not, at a path the move adds.
@@ -213,6 +223,14 @@ async function bringLevel(
   if (behind === 0) return report(o, "equal", seen);
 
   const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
+  // git fast-forwards over a staged change that equals the target, and so commits it away.
+  const staged = onDev ? stagedInTheWay(root, from, target) : [];
+  if (staged.length > 0) {
+    log(
+      `warning: local ${DEV} sync: a staged change to a file the update changes is kept: ${staged.join(", ")}`,
+    );
+    return report(o, "blocked", { ...seen, reason: "edited-files" });
+  }
   const moved = onDev
     ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
       runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
diff --git a/.bkit/core/engine/commands/workflow/roadmap.test.ts b/.bkit/core/engine/commands/workflow/roadmap.test.ts
index 297e08687..21b70dd0f 100644
--- a/.bkit/core/engine/commands/workflow/roadmap.test.ts
+++ b/.bkit/core/engine/commands/workflow/roadmap.test.ts
@@ -751,6 +751,16 @@ describe("bkit roadmap mirror", () => {
     expect(fs.existsSync(path.join(main, ".worktrees", "_land-12-csv"))).toBe(false);
   });
 
+  it("emits localDev after landing the row", async () => {
+    const { main, remote, wt } = fixture();
+    const r = await mirror(wt, "--workflow=build", "--fid=12-csv");
+    expect(r.code, r.err).toBe(0);
+    const tip = git(remote, "rev-parse", "dev");
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+    expect(r.json.localDev.line).toContain(tip.slice(0, 7));
+    expect(git(main, "rev-parse", "dev")).toBe(tip);
+  });
+
   it("lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart", async () => {
     const { remote, wt } = fixture();
     const iso = Date.prototype.toISOString;
diff --git a/.bkit/core/engine/commands/workflow/roadmap.ts b/.bkit/core/engine/commands/workflow/roadmap.ts
index de8909cc7..c975bf7fb 100644
--- a/.bkit/core/engine/commands/workflow/roadmap.ts
+++ b/.bkit/core/engine/commands/workflow/roadmap.ts
@@ -40,6 +40,7 @@ import {
   type RunContext,
 } from "../lib.js";
 import { landDir, pushToDev } from "../land.js";
+import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
 import { str } from "./status.js";
 
 /** Roadmap status each workflow's close moves the feature to. */
@@ -481,10 +482,14 @@ async function mirror(ctx: RunContext): Promise<number> {
   const root = repoRoot(ctx.cwd);
   const now = refreshStamp();
   const feat = appendFeature(wt, { workflow, fid }, ctx.log, now);
-  const done = (mirrored: boolean, skipped: string | null) => {
+  const done = (
+    mirrored: boolean,
+    skipped: string | null,
+    localDev: LocalDevSync | null = null,
+  ) => {
     if (skipped)
       ctx.log(`skipping the dev-side roadmap mirror — ${skipped} (feat-side row already written)`);
-    ctx.emit({ row: feat.row, appended: feat.appended, mirrored, skipped });
+    ctx.emit({ row: feat.row, appended: feat.appended, mirrored, skipped, localDev });
     return EXIT.OK;
   };
   if (git(wt, ["branch", "--show-current"]) === DEV) return done(false, "on dev");
@@ -515,7 +520,13 @@ async function mirror(ctx: RunContext): Promise<number> {
   });
   switch (res.kind) {
     case "landed":
-      return committed ? done(false, committed) : done(true, null);
+      return committed
+        ? done(false, committed)
+        : done(
+            true,
+            null,
+            await syncLocalDev(root, { runtimeDevPushes: true, landed: res.sha }, ctx.log),
+          );
     case "refused":
       return done(false, `dev push refused: ${res.stderr}`);
     case "push-failed":
@@ -620,6 +631,8 @@ export const roadmapCommand: CommandSpec = {
         mirrored: "the row was committed and pushed on dev",
         skipped:
           "why the dev side was skipped: on dev | row not appended on dev | dev push refused | dev moved before each push | fetch of dev failed | throwaway checkout failed (null when mirrored)",
+        localDev:
+          "when mirrored: local dev afterwards, {state, reason, line, …}; line is the one-sentence report. null otherwise",
       },
       run: (ctx) => mirror(ctx),
     },
diff --git a/.bkit/core/engine/commands/workflow/runs.test.ts b/.bkit/core/engine/commands/workflow/runs.test.ts
index ca0fc5704..a697a3cc9 100644
--- a/.bkit/core/engine/commands/workflow/runs.test.ts
+++ b/.bkit/core/engine/commands/workflow/runs.test.ts
@@ -2967,6 +2967,47 @@ describe(
       });
     });
 
+    /** `runs dispatch` on a gh that never shows a run, so the gate re-triggers once. */
+    async function dispatchWithRetrigger(cwd: string) {
+      fakeGhBin({ "pr-list": "[]", "run-list": "[]" });
+      const { id } = await issueInvocation(cwd);
+      return cli(cwd, [
+        "dispatch",
+        `--fid=${FID}`,
+        `--invocation=${id}`,
+        "--budget-s=1",
+        "--interval-s=1",
+      ]);
+    }
+
+    it("empty re-trigger via landEmptyOwnCommits emits localDev", async () => {
+      const { cwd, remoteTip } = devRepo({ record: true });
+      const r = await dispatchWithRetrigger(cwd);
+      expect(r.code, r.err).toBe(0);
+      // Local dev keeps its foreign commit and both originals; origin holds the two copies.
+      expect(r.json.localDev).toMatchObject({ state: "divergent", ahead: 3, behind: 2 });
+      expect(r.json.localDev.line).toContain(remoteTip().slice(0, 7));
+    });
+
+    it("non-empty re-trigger via pushBranch emits localDev", async () => {
+      const { cwd, remote, remoteTip } = devRepo({ record: true });
+      fs.writeFileSync(path.join(cwd, "fix.txt"), "fix\n");
+      // A landing with content needs a declared full gate.
+      const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8")) as {
+        scripts: Record<string, string>;
+      };
+      pkg.scripts["bkit:gate:static-unit"] = pkg.scripts["bkit:gate:min"]!;
+      fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(pkg));
+      gitIn(cwd, "add", "fix.txt", "package.json");
+      gitIn(cwd, "commit", "-q", "-m", `fix(${FID}): content`);
+      appendRecordCommit(cwd, FID, gitIn(cwd, "rev-parse", "HEAD"));
+      const r = await dispatchWithRetrigger(cwd);
+      expect(r.code, r.err).toBe(0);
+      expect(gitIn(remote, "show", "dev:fix.txt")).toBe("fix");
+      expect(r.json.localDev).toMatchObject({ state: "divergent", ahead: 4, behind: 3 });
+      expect(r.json.localDev.line).toContain(remoteTip().slice(0, 7));
+    });
+
     it("re-trigger on dev with a record pushes through the own-commit push", async () => {
       const { cwd, remote, remoteTip, remoteLog } = devRepo({ record: true });
       const r = await ciDispatchGate(gateBase(cwd), {
diff --git a/.bkit/core/engine/commands/workflow/runs.ts b/.bkit/core/engine/commands/workflow/runs.ts
index 055fdda9e..44f49e461 100644
--- a/.bkit/core/engine/commands/workflow/runs.ts
+++ b/.bkit/core/engine/commands/workflow/runs.ts
@@ -45,6 +45,7 @@ import {
   commitMessage,
   CommandError,
   DEV,
+  repoRoot,
   EXIT,
   git,
   INVOCATION_FLAG,
@@ -67,6 +68,7 @@ import { FID_PATTERNS, fromBranch, fromMarker, issueIdOf, readIssueTracker } fro
 import type { IssueTracker } from "../../install/manifest.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { fetchRemoteRef, pushBranch } from "./branches.js";
+import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
 import {
   activeRecord,
   appendRecordCommit,
@@ -790,6 +792,8 @@ export interface DispatchResult {
   ciWorkflow: string;
   /** The branch the CI run is looked up on when there is no PR to read, else null. */
   runBranch: string | null;
+  /** The local dev sync after a re-trigger on dev; null when this call saw none. */
+  localDev: LocalDevSync | null;
 }
 
 /** Exit code: the re-trigger commit or its push failed. */
@@ -941,6 +945,15 @@ export async function ciDispatchGate(
     retrigger: false,
     ciWorkflow: declared.ciWorkflow,
     runBranch: byRun ? branch : null,
+    localDev: null,
+  };
+  /** Bring local dev level after the re-trigger commit `sha` reached dev. */
+  const levelDev = async (sha: string) => {
+    res.localDev = await syncLocalDev(
+      repoRoot(o.cwd),
+      { runtimeDevPushes: true, landed: sha },
+      deps.log,
+    );
   };
   const target: WaitTarget = byRun
     ? {
@@ -1144,10 +1157,13 @@ export async function ciDispatchGate(
               curRt = cur;
               persist("poll", lastResult);
             });
-        if (empties.kind === "landed") remoteSha = empties.sha;
-        else if (empties.kind === "failed") remoteSha = null;
+        if (empties.kind === "landed") {
+          remoteSha = empties.sha;
+          if (branch === DEV) await levelDev(empties.sha);
+        } else if (empties.kind === "failed") remoteSha = null;
         else {
           const out = await pushBranch(o.cwd, { mode: "feature", fid: o.fid }, deps.log);
+          res.localDev = out.out.localDev;
           remoteSha = out.out.pushed
             ? out.out.sha
             : out.out.skipped === "no-run-commits"
@@ -1234,7 +1250,11 @@ export async function ciDispatchGate(
     deps.log("re-trigger pushed; re-polling");
   }
   res.retrigger = true;
-  if (shared && curRt?.remote !== undefined) landed = curRt.remote;
+  if (shared && curRt?.remote !== undefined) {
+    landed = curRt.remote;
+    // A resumed re-trigger pushes nothing in this process, so the sync runs here.
+    if (branch === DEV && res.localDev === null) await levelDev(curRt.remote);
+  }
   res.head = head();
 
   const second = await poll("repoll");
@@ -2290,6 +2310,7 @@ async function runDispatch(ctx: RunContext): Promise<number> {
           ciWorkflow: r.ciWorkflow,
           row,
           transport,
+          localDev: r.localDev,
           ...(progressLine === undefined ? {} : { progressLine }),
         });
         return EXIT.NO;
@@ -2312,6 +2333,7 @@ async function runDispatch(ctx: RunContext): Promise<number> {
     ciWorkflow: r.ciWorkflow,
     row,
     transport,
+    localDev: r.localDev,
     ...(progressLine === undefined ? {} : { progressLine }),
   });
   return code;
@@ -3361,6 +3383,8 @@ export const runsCommand: CommandSpec = {
         ciWorkflow: "the CI workflow file the no-ci check looked for",
         row: "--file: the step-done row written (null on a hand-off)",
         transport: "--file: the close-transport row written for a passed verdict, else null",
+        localDev:
+          "local dev after a re-trigger on dev: {state, reason, line, …}; line is the one-sentence report. null when this call saw none",
         progressLine:
           "--file: the exact chat progress line after a numbered completion is recorded",
       },
diff --git a/.bkit/core/engine/commands/workflow/workflows-close.test.ts b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
index 253ef389b..54c41fb9f 100644
--- a/.bkit/core/engine/commands/workflow/workflows-close.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
@@ -3510,6 +3510,79 @@ describe("bkit workflows close --flush (ship)", () => {
     return { cwd, remote, wt, close };
   }
 
+  it("fast-forwards local dev after ship DONE and ends finalReturn with the line", async () => {
+    const { cwd, remote, wt, close } = shipping(true);
+    const summary = path.join(cwd, ".git", "bkit-outbox", FID, "ship-summary.md");
+    fs.writeFileSync(summary, "# Ship Summary\n\nShipped.\n");
+    const r = await run(wt, [
+      ...close,
+      "--final-return",
+      `--summary-file=${summary}`,
+      "--line=After the summary.",
+    ]);
+    expect(r.code, r.err).toBe(0);
+    const tip = git(remote, "rev-parse", "dev");
+    expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip, installed: true });
+    const text = String(r.json.finalReturn);
+    const line = `Local dev: synced to origin/dev (${tip.slice(0, 7)})`;
+    expect(text).toContain(line);
+    expect(text.indexOf(line)).toBeGreaterThan(text.indexOf("After the summary."));
+    expect(text.indexOf(line)).toBeLessThan(text.indexOf("## Suggested Replies"));
+  });
+
+  it("a blocked local dev sync still exits 0", async () => {
+    const { cwd, remote, wt, close } = shipping(true);
+    // `dev` checked out in another worktree: the sync cannot move it.
+    git(cwd, "checkout", "-q", "-b", "elsewhere");
+    git(cwd, "worktree", "add", "-q", path.join(cwd, ".worktrees", "holds-dev"), "dev");
+    const before = git(cwd, "rev-parse", "dev");
+    const r = await run(wt, close);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.landed).toMatchObject({ ref: "dev", via: "head-push" });
+    expect(r.json.localDev).toMatchObject({ state: "blocked", reason: "occupied" });
+    expect(git(cwd, "rev-parse", "dev")).toBe(before);
+    expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain('"workflow-done"');
+  });
+
+  it("a failed frozen install after the fast-forward exits 0 and names the re-run", async () => {
+    const { cwd, remote, wt, close } = shipping(true);
+    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-pnpm-")));
+    dirs.push(bin);
+    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
+    // Only the main checkout's install fails; every other call runs as usual.
+    fs.writeFileSync(
+      path.join(bin, "pnpm"),
+      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then exit 1; fi\nexec "${gateRunner}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    const r = await withGhOnPath(bin, () => run(wt, close));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", installed: false });
+    expect(r.json.localDev.line).toContain("the dependency install failed");
+    expect(r.json.localDev.line).toContain("--frozen-lockfile");
+    expect(git(cwd, "rev-parse", "dev")).toBe(git(remote, "rev-parse", "dev"));
+  });
+
+  it("starts the detached min disk clean-up after the close", async () => {
+    const { cwd, wt, close } = shipping(true);
+    write(cwd, "scripts/cleanup/bkit-disk-prune.mjs", "export default [];\n");
+    const cache = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-cache-")));
+    dirs.push(cache);
+    vi.stubEnv("CI", "");
+    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
+    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
+    vi.stubEnv("XDG_CACHE_HOME", cache);
+    vi.stubEnv("XDG_CONFIG_HOME", path.join(cache, "config"));
+    const r = await run(wt, close);
+    expect(r.code, r.err).toBe(0);
+    expect(r.err).toContain("disk prune");
+    const stamps = fs
+      .readdirSync(path.join(cache, "bkit"))
+      .filter((n) => /^disk-prune-min-.*\.stamp$/.test(n));
+    expect(stamps.length).toBeGreaterThanOrEqual(1);
+  });
+
   it("preserves newer feature work when closing an already merged PR", async () => {
     const { cwd, remote, wt, close } = shipping(true);
     write(wt, "new-fix.ts", "export const fix = true;\n");
@@ -3647,7 +3720,9 @@ describe("bkit workflows close --flush (ship)", () => {
     const landed = git(remote, "show", `dev:${REL}/status.jsonl`);
     expect(landed).toContain('"workflow-done"');
     expect(landed).toContain('"ship-close-workflow"');
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    // The main checkout is on dev: it follows origin/dev by that one commit.
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "rev-parse", "HEAD^")).toBe(head);
     expect(r.json.landed).toEqual({ ref: "dev", via: "head-push" });
     expect(r.json.worktree).toMatchObject({ removed: true, branchDeleted: true });
     expect(fs.existsSync(wt)).toBe(false);
@@ -3774,6 +3849,29 @@ describe("bkit workflows close --flush (ship)", () => {
       expect(gh.calls().filter((c) => c.includes(`--match-head-commit ${pushed}`))).toHaveLength(1);
     });
 
+    it("an unmerged close PR reports localDev pending and fetches nothing", async () => {
+      const { cwd, wt, close, bin } = refusedDev("none");
+      const realGit = spawnSync("sh", ["-c", "command -v git"], {
+        encoding: "utf-8",
+      }).stdout.trim();
+      const calls = path.join(bin, "git-calls");
+      fs.writeFileSync(
+        path.join(bin, "git"),
+        `#!/bin/sh\necho "$*" >> "${calls}"\nexec "${realGit}" "$@"\n`,
+        { mode: 0o755 },
+      );
+      const before = git(cwd, "rev-parse", "dev");
+      const r = await withGh(bin, () => run(wt, close));
+      expect(r.code, r.err).toBe(0);
+      expect(r.json.localDev).toMatchObject({ state: "pending", reason: "close-pr-open" });
+      expect(r.json.localDev.line).toContain("landing pending on close PR #9");
+      const made = fs.readFileSync(calls, "utf-8").split("\n");
+      const published = made.findIndex((c) => c.includes(`HEAD:refs/heads/ship-close/${FID}`));
+      expect(published).toBeGreaterThanOrEqual(0);
+      expect(made.slice(published + 1).filter((c) => /\bfetch\b.*\bdev\b/.test(c))).toEqual([]);
+      expect(git(cwd, "rev-parse", "dev")).toBe(before);
+    });
+
     it("closePr refuses when the PR base is unknown", async () => {
       const { wt, close, bin, calls } = refusedDev("none");
       const r = await withGh(bin, () => run(wt, close));
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3dd40d2e3..21fe77947 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5,12 +5,12 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
 import { localLimit } from "../../../../../vitest.timeout-budget";
-import { useGateRunner } from "../../../../../vitest.gate-fixture";
+import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
 
 import { isManagedRun, runCommand } from "../lib";
 import { countersCommand } from "./counters";
 import { tipsText } from "../tips";
-import { newRecord, writeRecord } from "./ledgers";
+import { appendRecordCommit, newRecord, writeRecord } from "./ledgers";
 import { EXIT_LOCK_BUSY } from "./locks";
 import { chatFingerprint } from "./run-facts";
 import { sessionPublication } from "./tracker";
@@ -3177,7 +3177,7 @@ describe("bkit workflows handover", () => {
   }
   const devSubject = (remote: string) => git(remote, "log", "-1", "--format=%s", "dev");
 
-  it("--flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched", async () => {
+  it("--flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows", async () => {
     const { cwd, remote, wt } = withDevRemote();
     write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
     const head = git(cwd, "rev-parse", "HEAD");
@@ -3185,7 +3185,8 @@ describe("bkit workflows handover", () => {
     expect(r.code).toBe(0);
     expect(devSubject(remote)).toBe("chore(12-export-csv): ship FAILED bkit [skip ci]");
     expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain("workflow-failed");
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "rev-parse", "HEAD^")).toBe(head);
     expect(git(cwd, "branch", "--show-current")).toBe("dev");
     expect(fs.existsSync(path.join(cwd, ".worktrees", `_land-${FID}`))).toBe(false);
     expect(r.json).toMatchObject({ pushed: true, ref: "dev", handover: null, comment: null });
@@ -3206,7 +3207,9 @@ describe("bkit workflows handover", () => {
     const r = await run(cwd, wf("handover", "ship", `--month=${M}`, "--flush", `--worktree=${wt}`));
     expect(r.code).toBe(0);
     expect(git(remote, "show", `dev:${REL}/ship-handover.md`)).toBe("# Handover");
-    expect(fs.existsSync(path.join(cwd, REL, "ship-handover.md"))).toBe(false);
+    // The main checkout holds it only as part of the dev it fast-forwarded to.
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "status", "--porcelain", "--", `${REL}/ship-handover.md`)).toBe("");
     expect(r.json.handover).toBe(`${REL}/ship-handover.md`);
   });
 
@@ -3972,7 +3975,8 @@ describe("bkit workflows handover", () => {
     expect(devSubject(remote)).toBe("chore(12-export-csv): debug FAILED bkit [skip ci]");
     expect(git(remote, "show", `dev:${REL}/debug-handover.md`)).toBe("# Handover");
     expect(git(remote, "ls-tree", "--name-only", "dev")).not.toContain("src.ts");
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "rev-parse", "HEAD^")).toBe(head);
     expect(git(cwd, "status", "--porcelain")).toContain("src.ts");
     expect(r.json).toMatchObject({ pushed: true, ref: "dev" });
     expect(r.json.comment).toContain(`https://github.com/o/r/blob/dev/${REL}/debug-handover.md`);
@@ -4017,6 +4021,175 @@ describe("bkit workflows handover", () => {
     expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(false);
   });
 
+  /** Lands a commit on the remote's dev from a scratch clone, so local dev is behind. */
+  function advanceDev(remote: string) {
+    const other = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-other-")));
+    dirs.push(other);
+    git(other, "clone", "-q", "-b", "dev", remote, ".");
+    git(other, "config", "user.email", "t@t");
+    git(other, "config", "user.name", "t");
+    write(other, "elsewhere.txt", "landed\n");
+    git(other, "add", "-A");
+    git(other, "commit", "-qm", "chore: landed elsewhere");
+    git(other, "push", "-q", "origin", "dev");
+  }
+
+  /** A gh answering one open PR for `ship-failed/{FID}`; `pr merge` moves the remote's dev onto it. */
+  function mergingGh(remote: string) {
+    const branch = `ship-failed/${FID}`;
+    const oid = `$(git --git-dir="${remote}" rev-parse refs/heads/${branch})`;
+    const open = `{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN","baseRefName":"dev","headRefName":"${branch}","headRefOid":"'"${oid}"'","isCrossRepository":false}`;
+    return ghScript((bin) => [
+      `  "pr create") : > "${bin}/created"; exit 0 ;;`,
+      `  "pr list") echo '[${open}]' ;;`,
+      `  "pr view") if [ -f "${bin}/merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else echo '${open}'; fi ;;`,
+      `  "pr merge") git --git-dir="${remote}" update-ref refs/heads/dev refs/heads/${branch}; : > "${bin}/merged"; exit 0 ;;`,
+    ]);
+  }
+
+  it("--push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing", async () => {
+    const { cwd, remote } = withDevRemote();
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({ ...gatePackage, bkit: { tracker: { default: "linear" } } }),
+    );
+    git(cwd, "add", "package.json");
+    git(cwd, "commit", "-qm", "linear tracker");
+    git(cwd, "push", "-q", "origin", "dev");
+    const base = git(cwd, "rev-parse", "dev");
+    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", Date.now() - 1000));
+    write(
+      cwd,
+      `${REL}/debug-handover.md`,
+      "# Handover\n\n**Q1 — Open:** Which run?\n\nStopped headless.\n",
+    );
+    const tracker = waitingTracker(["customer", "bkit:debug"]);
+    const r = await run(
+      cwd,
+      wf("handover", "debug", `--month=${M}`, "--push", "--question", "--post", "--issue=ENG-4"),
+    );
+    vi.unstubAllGlobals();
+    expect(r.code, r.err).toBe(0);
+    expect(tracker.comments).toHaveLength(1);
+    expect(git(remote, "rev-list", "--count", `${base}..dev`)).toBe("2");
+    const first = git(remote, "rev-parse", "dev~1");
+    const second = git(remote, "rev-parse", "dev");
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: second });
+    expect(git(cwd, "rev-parse", "dev")).toBe(second);
+    expect(r.json.localDev.line).toContain(second.slice(0, 7));
+    expect(r.json.localDev.line).not.toContain(first.slice(0, 7));
+  });
+
+  it("--push on dev with a kept staged ledger reports the routine failure-handover line and exits 0", async () => {
+    const { cwd } = withDevRemote();
+    const start = Date.now() - 1000;
+    write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a", workflow: "debug", ts: start + 1 }]));
+    git(cwd, "add", "docs/decisions.jsonl");
+    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
+    const before = git(cwd, "rev-parse", "dev");
+    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "blocked", reason: "edited-files" });
+    expect(r.json.localDev.line).toContain("expected after a failure handover on dev");
+    expect(git(cwd, "rev-parse", "dev")).toBe(before);
+    expect(git(cwd, "diff", "--cached", "--name-only")).toBe("docs/decisions.jsonl");
+  });
+
+  it("--flush from a feature worktree emits localDev with the plain wording", async () => {
+    const { cwd, remote, wt } = withDevRemote();
+    write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
+    // An untracked file where the landing adds one, so the sync has a reason to word.
+    write(cwd, `${REL}/status.jsonl`, "mine\n");
+    const r = await run(wt, wf("handover", "ship", `--month=${M}`, "--flush"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "blocked", reason: "edited-files" });
+    const { line } = r.json.localDev;
+    expect(line).toContain(git(remote, "rev-parse", "dev").slice(0, 7));
+    expect(line).toContain("an uncommitted or ignored file is in the way");
+    expect(line).not.toContain("expected after a failure handover on dev");
+    expect(fs.readFileSync(path.join(cwd, REL, "status.jsonl"), "utf-8")).toBe("mine\n");
+  });
+
+  it("--flush via merged ship-failed PR emits localDev fast-forwarded", async () => {
+    const { cwd, remote, wt } = devOnlyRefused();
+    leftBranch(remote, `ship-failed/${FID}`, { [`${REL}/ship-earlier.md`]: "# Earlier\n" });
+    const gh = mergingGh(remote);
+    const r = await withGhOnPath(gh.bin, () =>
+      run(wt, wf("handover", "ship", `--month=${M}`, "--flush")),
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(gh.calls().filter((c) => c.startsWith("pr create"))).toEqual([]);
+    const tip = git(remote, "rev-parse", "dev");
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+    expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+  });
+
+  it("--flush via unmerged ship-failed PR emits localDev pending and fetches nothing", async () => {
+    const { cwd, wt } = devOnlyRefused();
+    const gh = ghStub(`ship-failed/${FID}`, "none");
+    const realGit = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    const calls = path.join(gh.bin, "git-calls");
+    fs.writeFileSync(
+      path.join(gh.bin, "git"),
+      `#!/bin/sh\necho "$*" >> "${calls}"\nexec "${realGit}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    const before = git(cwd, "rev-parse", "dev");
+    const r = await withGhOnPath(gh.bin, () =>
+      run(wt, wf("handover", "ship", `--month=${M}`, "--flush")),
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "pending", reason: "close-pr-open" });
+    expect(r.json.localDev.line).toContain("close PR #9");
+    const made = fs.readFileSync(calls, "utf-8").split("\n");
+    const published = made.findIndex((c) => c.includes(`HEAD:refs/heads/ship-failed/${FID}`));
+    expect(published).toBeGreaterThanOrEqual(0);
+    expect(made.slice(published + 1).filter((c) => /\bfetch\b.*\bdev\b/.test(c))).toEqual([]);
+    expect(git(cwd, "rev-parse", "dev")).toBe(before);
+  });
+
+  it("--push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched", async () => {
+    const { cwd, remote } = withDevRemote();
+    writeRecord(cwd, newRecord(cwd, FID, "dev"));
+    write(cwd, "fix.ts", "export const fix = true;\n");
+    git(cwd, "add", "fix.ts");
+    git(cwd, "commit", "-qm", "fix: before the Stop");
+    const fix = git(cwd, "rev-parse", "HEAD");
+    appendRecordCommit(cwd, FID, fix);
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "debug", at: new Date().toISOString() }]),
+    );
+    write(cwd, `${REL}/debug-handover.md`, "# Handover\n");
+    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "divergent", ahead: 1, behind: 1 });
+    expect(git(cwd, "rev-parse", "dev")).toBe(fix);
+    const parked = path.resolve(
+      cwd,
+      git(cwd, "rev-parse", "--git-path", `bkit/shared-checkout-parked/${FID}.json`),
+    );
+    expect(JSON.parse(fs.readFileSync(parked, "utf-8"))).toMatchObject({ commits: [fix] });
+    expect(git(remote, "ls-tree", "dev", "fix.ts")).toBe("");
+  });
+
+  it("abort-mode --push on a feature branch emits localDev null", async () => {
+    const { cwd, remote } = withRemote();
+    git(cwd, "push", "-q", "origin", "dev");
+    advanceDev(remote);
+    const local = git(cwd, "rev-parse", "dev");
+    const tracked = git(cwd, "rev-parse", "origin/dev");
+    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "design" }]));
+    const r = await run(cwd, wf("handover", "design", `--month=${M}`, "--push", "--open-pr=none"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true });
+    expect(r.json).toHaveProperty("localDev", null);
+    expect(git(cwd, "rev-parse", "dev")).toBe(local);
+    expect(git(cwd, "rev-parse", "origin/dev")).toBe(tracked);
+  });
+
   it("--push on dev carries only this run's rows: other sessions' rows and older rows stay put", async () => {
     const { cwd, remote } = withDevRemote();
     write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a" }]));
@@ -5131,6 +5304,91 @@ describe("bkit workflows close --final-return", () => {
   const PLAIN =
     "Would you like me to explain any of this in plain English? Then write 'yes, explain in plain english'.";
 
+  /** `closable()` on a runtime that pushes dev, its origin a bare remote one commit ahead. */
+  function behindDev(workflow: "build" | "debug") {
+    const cwd = closable();
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow,
+          at: "2020-01-01T00:00:00Z",
+          parentSha: git(cwd, "rev-parse", "HEAD"),
+        },
+      ]),
+    );
+    const temp = (name: string) => {
+      const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `bkit-wf-${name}-`)));
+      dirs.push(dir);
+      return dir;
+    };
+    const remote = temp("remote");
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    git(cwd, "push", "-q", "origin", "dev");
+    const other = temp("other");
+    git(other, "clone", "-q", "-b", "dev", remote, ".");
+    write(other, "landed.txt", "landed\n");
+    git(other, "add", "-A");
+    git(other, "commit", "-qm", "chore: landed elsewhere");
+    git(other, "push", "-q", "origin", "dev");
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    return { cwd, remote };
+  }
+
+  /** Close that run and read what it left: the tips and where the line sits in `finalReturn`. */
+  async function closeBehindDev(workflow: "build" | "debug") {
+    const { cwd, remote } = behindDev(workflow);
+    const r = await run(
+      cwd,
+      wf("close", workflow, "--final-return", "--summary-file=out/build-summary.md"),
+    );
+    const tip = git(remote, "rev-parse", "dev");
+    const text = String(r.json.finalReturn);
+    const line = `Local dev: synced to origin/dev (${tip.slice(0, 7)})`;
+    const order = ["All green.", line, "## Suggested Replies"].map((s) => text.indexOf(s));
+    return { r, tip, local: git(cwd, "rev-parse", "dev"), text, line, order };
+  }
+
+  it("a build close re-observes local dev and adds its line to finalReturn", async () => {
+    const { r, tip, local, text, line, order } = await closeBehindDev("build");
+    expect(r.code, r.err).toBe(0);
+    expect(local).toBe(tip);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+    expect(text).toContain(line);
+    expect(order[1]).toBeGreaterThan(order[0]!);
+    expect(order[1]).toBeLessThan(order[2]!);
+  });
+
+  it("a debug close re-observes local dev and adds its line to finalReturn", async () => {
+    const { r, tip, local, text, line, order } = await closeBehindDev("debug");
+    expect(r.code, r.err).toBe(0);
+    expect(local).toBe(tip);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+    expect(text).toContain(line);
+    expect(order[1]).toBeGreaterThan(order[0]!);
+    expect(order[1]).toBeLessThan(order[2]!);
+  });
+
+  it("a held local-only build close skips syncLocalDev and emits localDev null", async () => {
+    for (const flag of ["--publish=false", "--ending=held"]) {
+      const { cwd } = behindDev("build");
+      const local = git(cwd, "rev-parse", "dev");
+      const tracked = git(cwd, "rev-parse", "origin/dev");
+      const r = await run(
+        cwd,
+        wf("close", "build", flag, "--final-return", "--summary-file=out/build-summary.md"),
+      );
+      expect(r.code, r.err).toBe(0);
+      expect(r.json, flag).toHaveProperty("localDev", null);
+      expect(r.json.finalReturn, flag).not.toContain("Local dev:");
+      expect(git(cwd, "rev-parse", "origin/dev"), flag).toBe(tracked);
+      expect(git(cwd, "rev-parse", "dev"), flag).toBe(local);
+    }
+  });
+
   it("prints the summary verbatim, the issue link, the suggested replies and the tips", async () => {
     const cwd = closable();
     const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 097401260..48b510950 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -93,8 +93,11 @@ import {
   type FlagValue,
   type RunContext,
 } from "../lib.js";
+import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
+import { classifyAt } from "./runtime.js";
 import {
   anchorBkitStatus,
+  maybePruneDisk,
   pushBranch,
   readAnchor,
   restoreBranchRows,
@@ -1311,6 +1314,9 @@ async function landFailedRecord(
   linkRef?: string | null;
   skipped: string | null;
   sha?: string;
+  /** How a refused push was published: through the `ship-failed/{FID}` PR. */
+  via?: string;
+  prNumber?: number;
   carried?: Carried;
 }> {
   const root = repoRoot(ctx.cwd);
@@ -1330,7 +1336,7 @@ async function landFailedRecord(
   const startMs = starts.length > 0 ? Math.max(...starts) : NaN;
   let carried: Carried | undefined;
   let res: DevPush;
-  let pr: { ref: string; via: string; sha: string } | { failed: string } | null = null;
+  let pr: Awaited<ReturnType<typeof closePr>> | null = null;
   let refusal = "";
   try {
     res = await pushToDev({
@@ -1396,7 +1402,7 @@ async function landFailedRecord(
     case "landed":
       return { code: EXIT.OK, pushed: true, ref: DEV, skipped: null, sha: res.sha, carried };
     case "refused": {
-      const landedPr = pr as { ref: string; via: string; sha: string } | { failed: string } | null;
+      const landedPr = pr as Awaited<ReturnType<typeof closePr>> | null;
       if (landedPr === null) return stop(EXIT_PUSH_FAILED, `dev refused the push: ${res.stderr}`);
       if ("failed" in landedPr)
         return stop(
@@ -1409,6 +1415,8 @@ async function landFailedRecord(
         ref: landedPr.ref,
         linkRef: landedPr.via === "close-pr" ? DEV : landedPr.sha,
         skipped: null,
+        via: landedPr.via,
+        prNumber: landedPr.prNumber,
       };
     }
     case "push-failed":
@@ -1485,6 +1493,9 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     return EXIT.OK;
   }
   let handed: { sha: string; carried: Carried } | undefined;
+  // Where the record last reached dev, or the PR that holds it: what local dev's sync reads.
+  let landing: { sha?: string; via?: string; prNumber?: number } = {};
+  let localDev: LocalDevSync | null = null;
   const rec = shared && (push || flush) ? activeRecord(tree, fid) : null;
   // A run that stays open keeps its commit list, because the record goes below: a parked
   // copy in this clone's git dir, and a row in its status log that lands with the handover.
@@ -1532,6 +1543,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       viaPr: false,
     });
     if (r.sha !== undefined && r.carried !== undefined) handed = { sha: r.sha, carried: r.carried };
+    landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
     code = r.code;
     pushed = r.pushed;
     ref = r.ref;
@@ -1546,6 +1558,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     pushed = r.out.pushed;
     ref = r.out.ref;
     skipped = r.out.skipped;
+    localDev = r.out.localDev;
     code =
       r.code === EXIT.OK
         ? EXIT.OK
@@ -1562,6 +1575,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       viaPr: true,
     });
     if (r.sha !== undefined && r.carried !== undefined) handed = { sha: r.sha, carried: r.carried };
+    landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
     code = r.code;
     pushed = r.pushed;
     ref = r.ref;
@@ -1631,6 +1645,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       pushed = false;
       skipped = receipt.skipped;
     } else if (receipt.pushed && receipt.ref !== null) {
+      landing = { sha: receipt.sha, via: receipt.via, prNumber: receipt.prNumber };
       pushed = true;
       ref = receipt.ref;
       if (receipt.linkRef !== undefined) linkRef = receipt.linkRef;
@@ -1638,6 +1653,19 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
   }
   // The run is over once its record is handed back: the next run starts a fresh one.
   if (rec !== null) removeRecord(tree, fid);
+  // Once, after the last landing and hand-back.
+  if (landing.sha !== undefined || landing.via !== undefined) {
+    localDev = await syncLocalDev(
+      repoRoot(ctx.cwd),
+      {
+        runtimeDevPushes: true,
+        landed: landing.sha,
+        pendingPr: landing.via === "close-pr-open" ? landing.prNumber : undefined,
+        routine: shared && landing.sha !== undefined ? "failure-handover" : undefined,
+      },
+      ctx.log,
+    );
+  }
   if (push && !shared && fs.existsSync(statusAbs)) {
     const statusRel = statusRelPath(month, fid);
     const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
@@ -1668,6 +1696,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
             ctx.log,
           );
           if (receiptPush.code === EXIT.USE_MCP) return receiptPush.code;
+          localDev = receiptPush.out.localDev ?? localDev;
           if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) {
             ref = receiptPush.out.ref;
           } else {
@@ -1723,6 +1752,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       ? { add: transition.add, remove: transition.remove, labels, trackerState: questionState }
       : {}),
     ...(labelsWrite === undefined ? {} : { labelsWrite }),
+    localDev,
     route: "stop",
     message,
   });
@@ -3084,7 +3114,7 @@ async function closePr(
   ctx: RunContext,
   dir: string,
   o: { title: string; branch: string; subject: string; fid: string; book: string },
-): Promise<{ ref: string; via: string; sha: string } | { failed: string }> {
+): Promise<{ ref: string; via: string; sha: string; prNumber: number } | { failed: string }> {
   const { branch, title, subject } = o;
   // An empty answer is no branch; a failed read is not.
   const tipRead = runGit(dir, ["ls-remote", "origin", `refs/heads/${branch}`]);
@@ -3160,7 +3190,8 @@ async function closePr(
   );
   if (!merged.out.merged)
     ctx.log(`close PR #${number} (${branch}) opened but not merged — merge it by hand`);
-  return { ref: branch, via: merged.out.merged ? "close-pr" : "close-pr-open", sha: head };
+  const via = merged.out.merged ? "close-pr" : "close-pr-open";
+  return { ref: branch, via, sha: head, prNumber: number };
 }
 
 /**
@@ -3185,7 +3216,7 @@ async function shipClose(
   const kept = `close bookkeeping kept in ${book}`;
   const out = closeWorkflow(book, { ...o, recordStep: true, message: undefined }, ctx.log);
 
-  let viaPr: { ref: string; via: string; sha: string } | { failed: string } | null = null;
+  let viaPr: Awaited<ReturnType<typeof closePr>> | null = null;
   let res: DevPush;
   try {
     res = await pushToDev({
@@ -3223,18 +3254,22 @@ async function shipClose(
   }
 
   // A close that did not land keeps the lock: the Failure Path releases it.
-  let landed: { ref: string; via: string; sha?: string } | null = null;
+  let landed: { ref: string; via: string } | null = null;
+  // What local dev's sync is told about the landing.
+  let landing: { landed?: string; pendingPr?: number; fetched?: boolean } = {};
   switch (res.kind) {
     case "landed":
       landed = { ref: DEV, via: "head-push" };
+      landing = { landed: res.sha };
       break;
     case "refused": {
-      const pr = viaPr as { ref: string; via: string; sha: string } | { failed: string } | null;
+      const pr = viaPr as Awaited<ReturnType<typeof closePr>> | null;
       if (pr === null || "failed" in pr) {
         ctx.log(`${pr === null ? "close PR not attempted" : pr.failed} — ${kept}`);
         return { code: EXIT_FLUSH_FAILED, out: null };
       }
       landed = { ref: pr.ref, via: pr.via };
+      if (pr.via === "close-pr-open") landing = { pendingPr: pr.prNumber };
       break;
     }
     case "push-failed":
@@ -3257,10 +3292,13 @@ async function shipClose(
   if (landed.via === "close-pr-open") {
     ctx.log(`close PR not merged — ${kept} until it is`);
   } else {
-    if (landed.via === "close-pr" && !fetchDev(root).ok)
-      ctx.log(
-        `fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`,
-      );
+    if (landed.via === "close-pr") {
+      if (fetchDev(root).ok) landing = { fetched: true };
+      else
+        ctx.log(
+          `fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`,
+        );
+    }
     try {
       worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
     } catch (err) {
@@ -3277,7 +3315,10 @@ async function shipClose(
     ctx.log("Lock removal failed");
     return { code: EXIT_FLUSH_FAILED, out: null };
   }
-  return { code: EXIT.OK, out: { ...out, landed, worktree } };
+  // The close is on dev or in its PR and the lock is released: the sync only reports.
+  const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+  maybePruneDisk(root, ctx.log);
+  return { code: EXIT.OK, out: { ...out, landed, worktree, localDev }, localDev };
 }
 
 // ---------------------------------------------------------------------------
@@ -3657,12 +3698,37 @@ function finalReturnText(
   ctx: RunContext,
   workflow: string,
   parts: string[] | null,
+  localDev: LocalDevSync | null,
 ): {
   finalReturn?: string;
 } {
   if (parts === null) return {};
+  const body = [...parts];
+  // A runtime that never pushes dev has nothing to say about its local branch.
+  if (localDev !== null && localDev.state !== "not-applicable")
+    body.splice(body.lastIndexOf("## Suggested Replies"), 0, localDev.line);
   const tips = tipsText(false, workflow as TipsContext, ctx.cwd);
-  return { finalReturn: [...parts, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+  return { finalReturn: [...body, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+}
+
+/**
+ * A published build / debug close reads local dev against origin/dev again. Other
+ * closes, and a held local-only build, push and fetch nothing: null.
+ */
+async function closeLocalDev(ctx: RunContext, input: CloseInput): Promise<LocalDevSync | null> {
+  const workflow = workflowName(input.workflow);
+  if (workflow !== "build" && workflow !== "debug") return null;
+  if (input.publish === false || input.ending === "held") return null;
+  const root = repoRoot(ctx.cwd);
+  const recorded = readStatusRows(whereInTree(ctx.cwd, input).status)
+    .filter((r) => r.type === "runtime-resolved" && r.workflow === workflow)
+    .at(-1)?.runtimeDevPushes;
+  // With no row, this must answer as `runtime detect` does for `runtimeDevPushes`.
+  const runtimeDevPushes =
+    typeof recorded === "boolean"
+      ? recorded
+      : ["LOCAL", "GITHUB_ACTION", "CLOUD_CURSOR"].includes(classifyAt(root));
+  return syncLocalDev(root, { runtimeDevPushes }, ctx.log);
 }
 
 // ---------------------------------------------------------------------------
@@ -4196,6 +4262,8 @@ export const workflowsCommand: CommandSpec = {
         labels: "--question: full label set, or null after a failed read for MCP fallback",
         trackerState: "--question: Linear or Jira review state; null for GitHub or none",
         labelsWrite: "--question --post: label and state write result",
+        localDev:
+          "local dev after the record reached dev or a ship-failed PR: {state, reason, line, …}; line is the one-sentence report. null when nothing did",
         route:
           "stop: the record is kept (pushed, or left in the run's tree on exit 9, 10 or 11) and the run ends here; workflows route on this, not on the exit code",
         message:
@@ -4349,9 +4417,11 @@ export const workflowsCommand: CommandSpec = {
         landed: "--flush: {ref, via: head-push | close-pr | close-pr-open}",
         worktree:
           "--flush: the `bkit worktrees remove` result once the close is on dev; null while the close PR is unmerged or the removal failed",
+        localDev:
+          "--flush and published build / debug closes: local dev afterwards, {state, reason, line, …}; line is the one-sentence report. null for other closes",
         sessionRemoved: SESSION_REMOVED_OUTPUT,
         finalReturn:
-          "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
+          "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, localDev's line (unless not-applicable), `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
       },
       textOmit: ["row", "counterRow", "outcomeRow"],
       exitCodes: {
@@ -4403,14 +4473,16 @@ export const workflowsCommand: CommandSpec = {
               typeof out.comment === "string"
                 ? await postClose(ctx, input.fid, out)
                 : { ...out, commentFile: null };
-            const final = finalReturnText(ctx, input.workflow, finalParts);
+            const localDev = "localDev" in r ? (r.localDev ?? null) : null;
+            const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
             ctx.emit({ ...posted, ...final, ...sessionRemoval(ctx) });
           }
           return r.code;
         }
         const out = await postClose(ctx, input.fid, { ...closeWorkflow(ctx.cwd, input, ctx.log) });
-        const final = finalReturnText(ctx, input.workflow, finalParts);
-        ctx.emit({ ...out, ...final, ...sessionRemoval(ctx) });
+        const localDev = await closeLocalDev(ctx, input);
+        const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+        ctx.emit({ ...out, localDev, ...final, ...sessionRemoval(ctx) });
         return EXIT.OK;
       },
     },
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 2fa9ca5b7..c54768c10 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -22,3 +22,7 @@
 {"schema":3,"ts":1798610888457,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":18,"lastConfirmed":1798610888457}
 {"schema":3,"ts":1798611011468,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":19,"lastConfirmed":1798611011468}
 {"schema":3,"ts":1798611529484,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":20,"lastConfirmed":1798611529484}
+{"schema":3,"ts":1798612088747,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":21,"lastConfirmed":1798612088747}
+{"schema":3,"ts":1798614805745,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":22,"lastConfirmed":1798614805745}
+{"schema":3,"ts":1798615318837,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":23,"lastConfirmed":1798615318837}
+{"schema":3,"ts":1798616338678,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":24,"lastConfirmed":1798616338678}
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 9dd7bc7f0..499e4267d 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -1032,7 +1032,7 @@ cp .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs ~/.config/bkit/di
 - macOS clutter the steps leave out (caches, logs and temporary files outside build tools, leftovers of uninstalled apps): run Mole (`brew install mole`) by hand, `mo clean --dry-run` first, then `mo clean`.
   - Keep `mo clean` out of the step files: Mole's own whitelist, not the step, decides what it deletes, and deleted logs do not come back.
   - Keep `mo purge` out as well: it deletes build output in every project folder it scans, including checkouts in use.
-- Wiring: it is the last block of each Husky template, and `bkit branches sync-dev` / `bkit branches land` also trigger detached `--mode=min --auto` after landing to `dev`.
+- Wiring: it is the last block of each Husky template, and `bkit branches sync-dev` / `bkit branches land` / `bkit workflows close --flush` also trigger detached `--mode=min --auto` after landing to `dev`.
   - `pre-commit` → `--mode=min --auto`.
   - `post-merge` → `--mode=min --auto` (covers fast-forward local merges onto `dev`).
   - `pre-push` → `--mode=max --auto`, after every gate (workflow pushes too).
diff --git a/.bkit/version b/.bkit/version
index 946108c23..b936ba20d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "925c839cf3e000b0eff04617499370d0f30c2bd12670734160af751fe00863a4",
+    ".bkit/templates.md": "2092a70022bd1817c6a3c61c556b1e8baf8d4893cf408584e70271f261793138",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
     ".bkit/cloud.md": "1547cff805dd5dba5c18d7050871def5f74fc18ae184d7d6629bdb122f7612c5",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 6617fdfad..9db3f3449 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -835,6 +835,7 @@ export async function pushBranch(cwd, o, log) {
             prNumber: null,
             replayed: false,
             mergedDev: false,
+            localDev: null,
             ...extra,
         },
     });
@@ -868,8 +869,25 @@ export async function pushBranch(cwd, o, log) {
             return notPushed(EXIT_SKIP_CI, { skipped: "skip-ci" });
         }
     }
-    if (rec !== null)
-        return pushOwnCommits(cwd, rec, o, log, notPushed);
+    // After a push of dev, or an attempt at one, local dev follows origin/dev.
+    const withLocalDev = async (r, replayedOwn) => {
+        if (branch !== DEV)
+            return r;
+        r.out.localDev = await syncLocalDev(repoRoot(cwd), {
+            runtimeDevPushes: true,
+            landed: r.out.pushed ? (r.out.sha ?? undefined) : undefined,
+            replayedOwn,
+        }, log);
+        return r;
+    };
+    if (rec !== null) {
+        const r = await pushOwnCommits(cwd, rec, o, log, notPushed);
+        // The record lists the commits that went out as copies; local dev holds the originals.
+        const pushed = activeRecord(cwd, rec.fid)?.pushed ?? [];
+        const copied = pushed.filter((c) => runGit(cwd, ["merge-base", "--is-ancestor", c, DEV]).ok &&
+            !runGit(cwd, ["merge-base", "--is-ancestor", c, UPSTREAM]).ok);
+        return withLocalDev(r, copied.length);
+    }
     let mergedDev = false;
     if (mode === "feature" && o.requireCi === true && !shared) {
         const top = topLevel(cwd);
@@ -906,10 +924,10 @@ export async function pushBranch(cwd, o, log) {
     const res = runPush(cwd, args, branch, o.fid);
     if (!res.ok) {
         log(`git ${args.join(" ")} failed: ${res.stderr}`);
-        return notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder });
+        return withLocalDev(notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder }));
     }
     log(`pushed ${branch}${shared ? "" : " (--force-with-lease)"}`);
-    return {
+    return withLocalDev({
         code: EXIT.OK,
         out: {
             pushed: true,
@@ -920,8 +938,9 @@ export async function pushBranch(cwd, o, log) {
             prNumber: null,
             replayed: false,
             mergedDev,
+            localDev: null,
         },
-    };
+    });
 }
 /**
  * `git fetch` of `ref` when it names a branch of origin (`origin/<b>`); null when
@@ -979,6 +998,7 @@ function pushPlain(cwd, branch, o, log, notPushed) {
             prNumber: null,
             replayed: false,
             mergedDev: false,
+            localDev: null,
         },
     };
 }
@@ -1102,6 +1122,7 @@ async function pushOwnCommits(cwd, rec, o, log, notPushed) {
                     prNumber: null,
                     replayed: false,
                     mergedDev: false,
+                    localDev: null,
                 },
             };
         }
@@ -1142,6 +1163,7 @@ async function pushOwnCommits(cwd, rec, o, log, notPushed) {
                     prNumber: null,
                     replayed: true,
                     mergedDev: false,
+                    localDev: null,
                 },
             };
         case "refused":
@@ -1199,6 +1221,7 @@ async function pushVerb(ctx) {
                 prNumber: null,
                 replayed: false,
                 mergedDev: false,
+                localDev: null,
             });
             return EXIT_SKIP_CI;
         }
@@ -1637,6 +1660,7 @@ async function forceBuildVerb(ctx) {
         pushed: pushed.out.pushed,
         ref: pushed.out.ref,
         sha: pushed.out.sha,
+        localDev: pushed.out.localDev,
     });
     return pushed.code;
 }
@@ -2523,7 +2547,7 @@ function syncVerb(ctx) {
     return EXIT.OK;
 }
 /** Start a best-effort detached `min` disk prune after local dev updates; never throws. */
-function maybePruneDisk(root, log) {
+export function maybePruneDisk(root, log) {
     try {
         const plan = scheduleDiskPrune({
             cwd: root,
@@ -3300,6 +3324,7 @@ export const branchesCommand = {
                 skipped: "why the push did not run: open-pr | skip-ci | no-run-commits (an in-place run on dev with nothing new to push) (null otherwise)",
                 prNumber: "the open PR that stopped an abort push (null otherwise)",
                 mergedDev: `--require-ci: ${UPSTREAM} was merged in before the push`,
+                localDev: "local dev after a push of dev, or an attempt at one: {state, reason, line, …}; line is the one-sentence report. null otherwise",
                 commit: "--commit: the marker commit's sha",
                 deduped: "--commit: the marker commit was already made this run (not made again)",
             },
@@ -3433,6 +3458,7 @@ export const branchesCommand = {
                 pushed: "the push ran and succeeded",
                 ref: "the branch pushed",
                 sha: "HEAD pushed",
+                localDev: "always null: force-build pushes a feature branch only",
             },
             exitCodes: {
                 [EXIT_DETACHED]: "no branch checked out",
diff --git a/dist/commands/workflow/local-dev.js b/dist/commands/workflow/local-dev.js
index 5187f55eb..baf02d239 100644
--- a/dist/commands/workflow/local-dev.js
+++ b/dist/commands/workflow/local-dev.js
@@ -109,6 +109,14 @@ function onDisk(file) {
         throw err;
     }
 }
+/** The files the move changes that have a staged change in the main checkout. */
+function stagedInTheWay(root, from, target) {
+    const diff = (...args) => (git(root, ["diff", "--name-only", "--no-renames", "-z", ...args]) ?? "")
+        .split("\0")
+        .filter((p) => p !== "");
+    const changed = new Set(diff(from, target));
+    return diff("--cached").filter((p) => changed.has(p));
+}
 /**
  * True when the main checkout has an uncommitted edit to a file the move changes,
  * or anything, ignored or not, at a path the move adds.
@@ -143,6 +151,12 @@ async function bringLevel(root, from, o, log) {
     if (behind === 0)
         return report(o, "equal", seen);
     const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
+    // git fast-forwards over a staged change that equals the target, and so commits it away.
+    const staged = onDev ? stagedInTheWay(root, from, target) : [];
+    if (staged.length > 0) {
+        log(`warning: local ${DEV} sync: a staged change to a file the update changes is kept: ${staged.join(", ")}`);
+        return report(o, "blocked", { ...seen, reason: "edited-files" });
+    }
     const moved = onDev
         ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
             runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
diff --git a/dist/commands/workflow/roadmap.js b/dist/commands/workflow/roadmap.js
index 430de92f9..e941f45e4 100644
--- a/dist/commands/workflow/roadmap.js
+++ b/dist/commands/workflow/roadmap.js
@@ -20,6 +20,7 @@ import { SCHEMA, compareTs, mintTs, parse, resolveRepoSlug, validate, withLineag
 import { readBkitVersion } from "../../install/version-file.js";
 import { CommandError, DEV, EXIT, git, parseJson, repoRoot, runGit, } from "../lib.js";
 import { landDir, pushToDev } from "../land.js";
+import { syncLocalDev } from "./local-dev.js";
 import { str } from "./status.js";
 /** Roadmap status each workflow's close moves the feature to. */
 export const FEATURE_STATUS = {
@@ -383,10 +384,10 @@ async function mirror(ctx) {
     const root = repoRoot(ctx.cwd);
     const now = refreshStamp();
     const feat = appendFeature(wt, { workflow, fid }, ctx.log, now);
-    const done = (mirrored, skipped) => {
+    const done = (mirrored, skipped, localDev = null) => {
         if (skipped)
             ctx.log(`skipping the dev-side roadmap mirror — ${skipped} (feat-side row already written)`);
-        ctx.emit({ row: feat.row, appended: feat.appended, mirrored, skipped });
+        ctx.emit({ row: feat.row, appended: feat.appended, mirrored, skipped, localDev });
         return EXIT.OK;
     };
     if (git(wt, ["branch", "--show-current"]) === DEV)
@@ -418,7 +419,9 @@ async function mirror(ctx) {
     });
     switch (res.kind) {
         case "landed":
-            return committed ? done(false, committed) : done(true, null);
+            return committed
+                ? done(false, committed)
+                : done(true, null, await syncLocalDev(root, { runtimeDevPushes: true, landed: res.sha }, ctx.log));
         case "refused":
             return done(false, `dev push refused: ${res.stderr}`);
         case "push-failed":
@@ -519,6 +522,7 @@ export const roadmapCommand = {
                 appended: "false when the worktree ledger could not be written",
                 mirrored: "the row was committed and pushed on dev",
                 skipped: "why the dev side was skipped: on dev | row not appended on dev | dev push refused | dev moved before each push | fetch of dev failed | throwaway checkout failed (null when mirrored)",
+                localDev: "when mirrored: local dev afterwards, {state, reason, line, …}; line is the one-sentence report. null otherwise",
             },
             run: (ctx) => mirror(ctx),
         },
diff --git a/dist/commands/workflow/runs.js b/dist/commands/workflow/runs.js
index 8f6267a93..16d1542c6 100644
--- a/dist/commands/workflow/runs.js
+++ b/dist/commands/workflow/runs.js
@@ -23,12 +23,13 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { readJsonFile } from "../../shared/json.js";
 import { appendLine, CI_HANDOFF_RESULTS, CI_TIERS, foldCiHandoff, lastRun, statusTimestamp, validateCiHandoffEvent, validateCiSelection, } from "../../ledgers/status.js";
-import { bodySkipToken, commitMessage, CommandError, DEV, EXIT, git, INVOCATION_FLAG, isSharedBranch, parseJson, runGh, runGit, runTool, SKIP_CI_TOKEN, wholeNumber, } from "../lib.js";
+import { bodySkipToken, commitMessage, CommandError, DEV, repoRoot, EXIT, git, INVOCATION_FLAG, isSharedBranch, parseJson, runGh, runGit, runTool, SKIP_CI_TOKEN, wholeNumber, } from "../lib.js";
 import { ciGeneratedSteps, readBkitConfig } from "../../shared/settings.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
 import { FID_PATTERNS, fromBranch, fromMarker, issueIdOf, readIssueTracker } from "./fids.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { fetchRemoteRef, pushBranch } from "./branches.js";
+import { syncLocalDev } from "./local-dev.js";
 import { activeRecord, appendRecordCommit, checkMonthFid, checkOnlyBookkeeping, commitOwnSet, markRecordPushed, readRecord, retriggerCommit, } from "./ledgers.js";
 import { closeTransportRow, crossCheckFile, devRequiresChecks, prRepoSlug, probePr, validPrFacts, } from "./prs.js";
 import { originOwnerRepo, resolveOwnerRepo, splitSlug } from "./repo.js";
@@ -639,6 +640,11 @@ export async function ciDispatchGate(o, deps) {
         retrigger: false,
         ciWorkflow: declared.ciWorkflow,
         runBranch: byRun ? branch : null,
+        localDev: null,
+    };
+    /** Bring local dev level after the re-trigger commit `sha` reached dev. */
+    const levelDev = async (sha) => {
+        res.localDev = await syncLocalDev(repoRoot(o.cwd), { runtimeDevPushes: true, landed: sha }, deps.log);
     };
     const target = byRun
         ? {
@@ -826,12 +832,16 @@ export async function ciDispatchGate(o, deps) {
                         curRt = cur;
                         persist("poll", lastResult);
                     });
-                if (empties.kind === "landed")
+                if (empties.kind === "landed") {
                     remoteSha = empties.sha;
+                    if (branch === DEV)
+                        await levelDev(empties.sha);
+                }
                 else if (empties.kind === "failed")
                     remoteSha = null;
                 else {
                     const out = await pushBranch(o.cwd, { mode: "feature", fid: o.fid }, deps.log);
+                    res.localDev = out.out.localDev;
                     remoteSha = out.out.pushed
                         ? out.out.sha
                         : out.out.skipped === "no-run-commits"
@@ -910,8 +920,12 @@ export async function ciDispatchGate(o, deps) {
         deps.log("re-trigger pushed; re-polling");
     }
     res.retrigger = true;
-    if (shared && curRt?.remote !== undefined)
+    if (shared && curRt?.remote !== undefined) {
         landed = curRt.remote;
+        // A resumed re-trigger pushes nothing in this process, so the sync runs here.
+        if (branch === DEV && res.localDev === null)
+            await levelDev(curRt.remote);
+    }
     res.head = head();
     const second = await poll("repoll");
     if (second === null)
@@ -1708,6 +1722,7 @@ async function runDispatch(ctx) {
                     ciWorkflow: r.ciWorkflow,
                     row,
                     transport,
+                    localDev: r.localDev,
                     ...(progressLine === undefined ? {} : { progressLine }),
                 });
                 return EXIT.NO;
@@ -1730,6 +1745,7 @@ async function runDispatch(ctx) {
         ciWorkflow: r.ciWorkflow,
         row,
         transport,
+        localDev: r.localDev,
         ...(progressLine === undefined ? {} : { progressLine }),
     });
     return code;
@@ -2685,6 +2701,7 @@ export const runsCommand = {
                 ciWorkflow: "the CI workflow file the no-ci check looked for",
                 row: "--file: the step-done row written (null on a hand-off)",
                 transport: "--file: the close-transport row written for a passed verdict, else null",
+                localDev: "local dev after a re-trigger on dev: {state, reason, line, …}; line is the one-sentence report. null when this call saw none",
                 progressLine: "--file: the exact chat progress line after a numbered completion is recorded",
             },
             exitCodes: {
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 4208caf7a..005dca391 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -36,7 +36,9 @@ import { requiredPushGate, runPushGate } from "../ci/push-gate.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { fetchDev, landDir, pushToDev, sleep } from "../land.js";
 import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, managedRunFor, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
-import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
+import { syncLocalDev } from "./local-dev.js";
+import { classifyAt } from "./runtime.js";
+import { anchorBkitStatus, maybePruneDisk, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { scrubSecrets } from "./scrub-secrets.js";
 export { scrubSecrets };
@@ -1061,6 +1063,8 @@ async function landFailedRecord(ctx, o) {
                 ref: landedPr.ref,
                 linkRef: landedPr.via === "close-pr" ? DEV : landedPr.sha,
                 skipped: null,
+                via: landedPr.via,
+                prNumber: landedPr.prNumber,
             };
         }
         case "push-failed":
@@ -1127,6 +1131,9 @@ async function handoverVerb(ctx) {
         return EXIT.OK;
     }
     let handed;
+    // Where the record last reached dev, or the PR that holds it: what local dev's sync reads.
+    let landing = {};
+    let localDev = null;
     const rec = shared && (push || flush) ? activeRecord(tree, fid) : null;
     // A run that stays open keeps its commit list, because the record goes below: a parked
     // copy in this clone's git dir, and a row in its status log that lands with the handover.
@@ -1165,6 +1172,7 @@ async function handoverVerb(ctx) {
         });
         if (r.sha !== undefined && r.carried !== undefined)
             handed = { sha: r.sha, carried: r.carried };
+        landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
         code = r.code;
         pushed = r.pushed;
         ref = r.ref;
@@ -1183,6 +1191,7 @@ async function handoverVerb(ctx) {
         pushed = r.out.pushed;
         ref = r.out.ref;
         skipped = r.out.skipped;
+        localDev = r.out.localDev;
         code =
             r.code === EXIT.OK
                 ? EXIT.OK
@@ -1201,6 +1210,7 @@ async function handoverVerb(ctx) {
         });
         if (r.sha !== undefined && r.carried !== undefined)
             handed = { sha: r.sha, carried: r.carried };
+        landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
         code = r.code;
         pushed = r.pushed;
         ref = r.ref;
@@ -1258,6 +1268,7 @@ async function handoverVerb(ctx) {
             skipped = receipt.skipped;
         }
         else if (receipt.pushed && receipt.ref !== null) {
+            landing = { sha: receipt.sha, via: receipt.via, prNumber: receipt.prNumber };
             pushed = true;
             ref = receipt.ref;
             if (receipt.linkRef !== undefined)
@@ -1267,6 +1278,15 @@ async function handoverVerb(ctx) {
     // The run is over once its record is handed back: the next run starts a fresh one.
     if (rec !== null)
         removeRecord(tree, fid);
+    // Once, after the last landing and hand-back.
+    if (landing.sha !== undefined || landing.via !== undefined) {
+        localDev = await syncLocalDev(repoRoot(ctx.cwd), {
+            runtimeDevPushes: true,
+            landed: landing.sha,
+            pendingPr: landing.via === "close-pr-open" ? landing.prNumber : undefined,
+            routine: shared && landing.sha !== undefined ? "failure-handover" : undefined,
+        }, ctx.log);
+    }
     if (push && !shared && fs.existsSync(statusAbs)) {
         const statusRel = statusRelPath(month, fid);
         const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
@@ -1298,6 +1318,7 @@ async function handoverVerb(ctx) {
                     const receiptPush = await pushBranch(tree, { mode: "abort", openPr: str(ctx.flags.openPr) }, ctx.log);
                     if (receiptPush.code === EXIT.USE_MCP)
                         return receiptPush.code;
+                    localDev = receiptPush.out.localDev ?? localDev;
                     if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) {
                         ref = receiptPush.out.ref;
                     }
@@ -1341,6 +1362,7 @@ async function handoverVerb(ctx) {
             ? { add: transition.add, remove: transition.remove, labels, trackerState: questionState }
             : {}),
         ...(labelsWrite === undefined ? {} : { labelsWrite }),
+        localDev,
         route: "stop",
         message,
     });
@@ -2566,7 +2588,8 @@ async function closePr(ctx, dir, o) {
     const merged = mergePr(dir, { number: String(number), subject, matchHead: head, deleteBranch: true }, ctx.log);
     if (!merged.out.merged)
         ctx.log(`close PR #${number} (${branch}) opened but not merged — merge it by hand`);
-    return { ref: branch, via: merged.out.merged ? "close-pr" : "close-pr-open", sha: head };
+    const via = merged.out.merged ? "close-pr" : "close-pr-open";
+    return { ref: branch, via, sha: head, prNumber: number };
 }
 /**
  * Ship's close, in the run's tree (the feature worktree, or the adopted
@@ -2622,9 +2645,12 @@ async function shipClose(ctx, o, token) {
     }
     // A close that did not land keeps the lock: the Failure Path releases it.
     let landed = null;
+    // What local dev's sync is told about the landing.
+    let landing = {};
     switch (res.kind) {
         case "landed":
             landed = { ref: DEV, via: "head-push" };
+            landing = { landed: res.sha };
             break;
         case "refused": {
             const pr = viaPr;
@@ -2633,6 +2659,8 @@ async function shipClose(ctx, o, token) {
                 return { code: EXIT_FLUSH_FAILED, out: null };
             }
             landed = { ref: pr.ref, via: pr.via };
+            if (pr.via === "close-pr-open")
+                landing = { pendingPr: pr.prNumber };
             break;
         }
         case "push-failed":
@@ -2655,8 +2683,12 @@ async function shipClose(ctx, o, token) {
         ctx.log(`close PR not merged — ${kept} until it is`);
     }
     else {
-        if (landed.via === "close-pr" && !fetchDev(root).ok)
-            ctx.log(`fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`);
+        if (landed.via === "close-pr") {
+            if (fetchDev(root).ok)
+                landing = { fetched: true };
+            else
+                ctx.log(`fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`);
+        }
         try {
             worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
         }
@@ -2673,7 +2705,10 @@ async function shipClose(ctx, o, token) {
         ctx.log("Lock removal failed");
         return { code: EXIT_FLUSH_FAILED, out: null };
     }
-    return { code: EXIT.OK, out: { ...out, landed, worktree } };
+    // The close is on dev or in its PR and the lock is released: the sync only reports.
+    const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+    maybePruneDisk(root, ctx.log);
+    return { code: EXIT.OK, out: { ...out, landed, worktree, localDev }, localDev };
 }
 // ---------------------------------------------------------------------------
 // promote
@@ -2990,11 +3025,35 @@ function summaryOrMissing(ctx, rel) {
     }
     return text;
 }
-function finalReturnText(ctx, workflow, parts) {
+function finalReturnText(ctx, workflow, parts, localDev) {
     if (parts === null)
         return {};
+    const body = [...parts];
+    // A runtime that never pushes dev has nothing to say about its local branch.
+    if (localDev !== null && localDev.state !== "not-applicable")
+        body.splice(body.lastIndexOf("## Suggested Replies"), 0, localDev.line);
     const tips = tipsText(false, workflow, ctx.cwd);
-    return { finalReturn: [...parts, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+    return { finalReturn: [...body, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+}
+/**
+ * A published build / debug close reads local dev against origin/dev again. Other
+ * closes, and a held local-only build, push and fetch nothing: null.
+ */
+async function closeLocalDev(ctx, input) {
+    const workflow = workflowName(input.workflow);
+    if (workflow !== "build" && workflow !== "debug")
+        return null;
+    if (input.publish === false || input.ending === "held")
+        return null;
+    const root = repoRoot(ctx.cwd);
+    const recorded = readStatusRows(whereInTree(ctx.cwd, input).status)
+        .filter((r) => r.type === "runtime-resolved" && r.workflow === workflow)
+        .at(-1)?.runtimeDevPushes;
+    // With no row, this must answer as `runtime detect` does for `runtimeDevPushes`.
+    const runtimeDevPushes = typeof recorded === "boolean"
+        ? recorded
+        : ["LOCAL", "GITHUB_ACTION", "CLOUD_CURSOR"].includes(classifyAt(root));
+    return syncLocalDev(root, { runtimeDevPushes }, ctx.log);
 }
 // ---------------------------------------------------------------------------
 // input
@@ -3490,6 +3549,7 @@ export const workflowsCommand = {
                 labels: "--question: full label set, or null after a failed read for MCP fallback",
                 trackerState: "--question: Linear or Jira review state; null for GitHub or none",
                 labelsWrite: "--question --post: label and state write result",
+                localDev: "local dev after the record reached dev or a ship-failed PR: {state, reason, line, …}; line is the one-sentence report. null when nothing did",
                 route: "stop: the record is kept (pushed, or left in the run's tree on exit 9, 10 or 11) and the run ends here; workflows route on this, not on the exit code",
                 message: "the line to add to the owner's final message: `Record not pushed: …` on exit 9, 10 or 11, empty otherwise",
                 shared: "--list-stray: the checkout is dev / main / detached (remove nothing)",
@@ -3631,8 +3691,9 @@ export const workflowsCommand = {
                 progressLine: "--record-step: the exact chat progress line after a numbered completion is recorded",
                 landed: "--flush: {ref, via: head-push | close-pr | close-pr-open}",
                 worktree: "--flush: the `bkit worktrees remove` result once the close is on dev; null while the close PR is unmerged or the removal failed",
+                localDev: "--flush and published build / debug closes: local dev afterwards, {state, reason, line, …}; line is the one-sentence report. null for other closes",
                 sessionRemoved: SESSION_REMOVED_OUTPUT,
-                finalReturn: "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
+                finalReturn: "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, localDev's line (unless not-applicable), `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
             },
             textOmit: ["row", "counterRow", "outcomeRow"],
             exitCodes: {
@@ -3677,14 +3738,16 @@ export const workflowsCommand = {
                         const posted = typeof out.comment === "string"
                             ? await postClose(ctx, input.fid, out)
                             : { ...out, commentFile: null };
-                        const final = finalReturnText(ctx, input.workflow, finalParts);
+                        const localDev = "localDev" in r ? (r.localDev ?? null) : null;
+                        const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
                         ctx.emit({ ...posted, ...final, ...sessionRemoval(ctx) });
                     }
                     return r.code;
                 }
                 const out = await postClose(ctx, input.fid, { ...closeWorkflow(ctx.cwd, input, ctx.log) });
-                const final = finalReturnText(ctx, input.workflow, finalParts);
-                ctx.emit({ ...out, ...final, ...sessionRemoval(ctx) });
+                const localDev = await closeLocalDev(ctx, input);
+                const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+                ctx.emit({ ...out, localDev, ...final, ...sessionRemoval(ctx) });
                 return EXIT.OK;
             },
         },
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 9d22f65fa..bc6dea3f3 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1078,3 +1078,5 @@
 {"schema":3,"ts":1798588125908,"firstTs":1794710170710,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-877","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:877: An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching. Done when: The owner decides whether the Claude § 4 environment-variables block (`writeClaudeCloudDoc`, `@@CLOUD_ENV_VARS@@`) carries `BKIT_CLOUD_ALLOWLIST_FINGERPRINT=<fingerprint>` so a re-paste keeps it, or whether the § 2 note and `cloud.md` § Network access tell the operator to re-add the line after every § 4 paste. No agent can settle it, because the plan decided `renderCloudEnvBlock` stays unchanged (it is shared with the Cursor and Codex docs), and changing that is a plan change. Today the variable lives only in the § 2 prose, while § 4 is the block bkit tells operators to paste whole.","source":".bkit/core/engine/install/cloud-env.ts:877","status":"CLOSED"}
 {"schema":3,"ts":1798603325075,"firstTs":1794292127344,"updates":4,"kind":"deferral","key":"849-publish-dev-advice-stays-with-842","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-implement"},"references":["849","842","849 issue comment 2026-11-10","docs/plans/202611/849-keep-local-dev-plan.md § Out of Scope",".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","#1315 — Reword the publish-dev advice in the ship refusals","https://github.com/cbartens/bkit/issues/1315",".bkit/core/engine/commands/workflow/worktrees.test.ts"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"The publish dev (git push origin dev) advice in unpushedDevCause, inheritedDevRefusal, assertShipEligible and the setup help text is reworded","description":"The issue comment of 2026-11-10 leaves this advice unchanged in the local dev sync plan. #842 has shipped (842-ship-fails-local) without rewording it, so no open issue owns it; this row is its record until the owner files one. Tracked by #1315 (Reword the publish-dev advice in the ship refusals), filed 2026-12-21 from the 202612 triage audit.","remediation":"Done: the four sites point at git log --oneline origin/dev..dev and bringing local dev level with origin/dev by hand.","source":"phase","status":"CLOSED"}
 {"schema":3,"ts":1798606214003,"firstTs":1798606214003,"updates":1,"kind":"deferral","key":"849-local-dev-sync-low-review-points","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["849-keep-local-dev","docs/plans/202611/849-keep-local-dev-plan.md",".bkit/core/engine/commands/workflow/local-dev.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Three low points of the local dev sync: its fetch has no time limit, a branch switch during the merge moves the other branch, and a commit made on dev during the fetch reads as level","description":"LOW findings of the review of the sync core (`syncLocalDev`). 1) The fetch of `origin/dev` has no time limit, so a silent remote blocks the calling command; `fetchDev` had none before this change either. 2) If the main checkout switches to another branch between the branch check and the merge, the merge moves that other branch and the line says local dev was synced. 3) Local `dev` is read before the fetch, so a commit made on `dev` while the fetch runs is reported as level with `origin/dev`. No code change was made for them.","remediation":"Give the fetch a time limit, read the main checkout's branch again after the merge, and read local `dev` after the fetch.","source":".bkit/core/engine/commands/workflow/local-dev.ts","status":"OPEN"}
+{"schema":3,"ts":1798612316599,"firstTs":1798606214003,"updates":2,"kind":"deferral","key":"849-local-dev-sync-low-review-points","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["849-keep-local-dev","docs/plans/202611/849-keep-local-dev-plan.md",".bkit/core/engine/commands/workflow/local-dev.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Low points of the local dev sync: no fetch time limit, wrong advice for a staged edit, and results that can name the wrong state or reason in rare cases","description":"LOW findings of three landing reviews of `syncLocalDev`. No code change was made for them. 1) The fetch of `origin/dev` has no time limit, so a silent remote blocks the calling command; `fetchDev` had none before this change either. 2) Local `dev` is read before the fetch, so a commit made on `dev` while the fetch runs is reported as level with `origin/dev`. 3) `bringLevel` reports `synced` although `dev` did not move when `branch.dev.mergeOptions=--squash` is set, or when the main checkout switches to another branch between the branch check and the merge; in that second case the merge moves the other branch. 4) `lineFor`: `Move it aside` does not unblock a staged edit (`git add a.txt`, sync, move `a.txt` away, sync again: blocked with the same sentence). Nothing is lost, and git's own text above the line is right. 5) With `refs/heads/dev.lock` or `HEAD.lock` held, git writes the new files and then cannot move `dev`: the update stays staged, and the line blames a file of the user. Another run after the lock is gone finishes it. 6) `editsInTheWay` can give the wrong reason when git refused for another cause; git's real reason is logged.","remediation":"1) Give the fetch a time limit. 2) Read local `dev` after the fetch. 3) Pass `--no-squash`, and report success only when the target is an ancestor of the new `dev`. 4) Name `git stash push -- {file}` for a staged edit. 5) Report `git-refused` when the index already equals the target. 6) Covered by the logged reason until one of the others is fixed.","source":".bkit/core/engine/commands/workflow/local-dev.ts","status":"OPEN"}
+{"schema":3,"ts":1798615458622,"firstTs":1798606214003,"updates":3,"kind":"deferral","key":"849-local-dev-sync-low-review-points","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["849-keep-local-dev","docs/plans/202611/849-keep-local-dev-plan.md",".bkit/core/engine/commands/workflow/local-dev.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Low points of the local dev sync: no fetch time limit, wrong advice for a staged edit, and results that can name the wrong state or reason in rare cases","description":"LOW findings of three landing reviews of `syncLocalDev`. No code change was made for them. 1) The fetch of `origin/dev` has no time limit, so a silent remote blocks the calling command; `fetchDev` had none before this change either. 2) Local `dev` is read before the fetch, so a commit made on `dev` while the fetch runs is reported as level with `origin/dev`. 3) `bringLevel` reports `synced` although `dev` did not move when `branch.dev.mergeOptions=--squash` is set, or when the main checkout switches to another branch between the branch check and the merge; in that second case the merge moves the other branch. 4) `lineFor`: `Move it aside` does not unblock a staged edit (`git add a.txt`, sync, move `a.txt` away, sync again: blocked with the same sentence). Nothing is lost, and the warning above the line names the file. 5) With `refs/heads/dev.lock` or `HEAD.lock` held, git writes the new files and then cannot move `dev`: the update stays staged, and the line blames a file of the user. Another run after the lock is gone finishes it. 6) `editsInTheWay` can give the wrong reason when git refused for another cause; git's real reason is logged.","remediation":"1) Give the fetch a time limit. 2) Read local `dev` after the fetch. 3) Pass `--no-squash`, and report success only when the target is an ancestor of the new `dev`. 4) Name `git stash push -- {file}` for a staged edit. 5) Report `git-refused` when the index already equals the target. 6) Covered by the logged reason until one of the others is fixed.","source":".bkit/core/engine/commands/workflow/local-dev.ts","status":"OPEN"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 32ee25b40..0c40ffaee 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -185,3 +185,4 @@
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
 {"schema":3,"ts":1798609195629,"firstTs":1798609195629,"updates":1,"kind":"knowledge","key":"git-ff-merge-overwrites-ignored-files-and-autostashes","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts"],"summary":"git merge --ff-only replaces an ignored file and, with merge.autoStash=true, stashes an edit instead of refusing","description":"An unattended fast-forward of a user's checkout with plain `git merge --ff-only` can change files the user never committed.","rootCause":"git treats ignored files as expendable by default and honours the user's merge.autoStash setting.","remediation":"Pass `--no-autostash --no-overwrite-ignore` to the merge, so git refuses instead.","status":"ACTIVE"}
+{"schema":3,"ts":1798614508351,"firstTs":1798614508351,"updates":1,"kind":"knowledge","key":"git-ff-merge-absorbs-a-staged-change-equal-to-the-target","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"summary":"git merge --ff-only goes through when a staged change equals the target, and the change is no longer staged afterwards","description":"A fast-forward does not refuse a staged file whose content equals the incoming one, so an unattended merge turns the user's staged change into committed history.","rootCause":"git's two-way merge accepts an index entry that already matches the new tree.","remediation":"Before an unattended fast-forward, refuse when `git diff --cached` names a file the move changes.","status":"ACTIVE"}
diff --git a/docs/observability.md b/docs/observability.md
index 321069d52..8a7874f36 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -119,7 +119,7 @@ One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` 
 The local `dev` sync (`commands/workflow/local-dev.ts`) logs under the calling command's prefix (`[bkit-branches]`, `[bkit-workflows]`, `[bkit-roadmap]`, `[bkit-runs]`). Canonical grep patterns:
 
 - `Local dev:` — the result sentence, in the output's `localDev.line` and wherever a command logs it.
-- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, `warning: local dev sync could not count {from}...{target}`, or `warning: local dev sync: git refused the fast-forward: {git's error text}`; the command's exit code is unchanged.
+- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, `warning: local dev sync could not count {from}...{target}`, `warning: local dev sync: git refused the fast-forward: {git's error text}`, or `warning: local dev sync: a staged change to a file the update changes is kept: {files}`; the command's exit code is unchanged.
 - `git fetch origin dev failed` — `git fetch origin dev failed: {stderr}`, when the sync's own fetch fails.
 
 ### `[bkit-decisions]` prefix
diff --git a/vitest.workflows-fixture.ts b/vitest.workflows-fixture.ts
index c8ce93b12..a7c9362b6 100644
--- a/vitest.workflows-fixture.ts
+++ b/vitest.workflows-fixture.ts
@@ -18,6 +18,9 @@ beforeEach(() => {
   const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-empty-home-")));
   dirs.push(home);
   vi.stubEnv("HOME", home);
+  // `repo()`'s origin is on github.com: under a runtime that never pushes dev, no
+  // close reads it. A test of the local dev sync sets LOCAL and its own remote.
+  vi.stubEnv("BKIT_RUNTIME", "CLOUD_CLAUDE");
 });
 afterEach(() => {
   vi.unstubAllEnvs();
