// audits/repo/local-dev-reachability.test.ts — a verb that can push `dev` reports `localDev`.
//
// Every such push can leave local `dev` behind `origin/dev`. The walk starts at the functions
// that push, follows their callers up to the verb specs under `commands/`, and checks that each
// verb it reaches declares `localDev` in its output. A push that can never reach `dev` is a
// named exemption, held to the guard in its source that makes it so.
//
// TypeScript 7 ships no JS compiler API, so prettier's bundled TypeScript parser reads the sources.

import * as fs from "node:fs";
import * as path from "node:path";
import { format, type Plugin } from "prettier";
import * as typescriptPlugin from "prettier/plugins/typescript";
import { beforeAll, describe, expect, it } from "vitest";
import { localLimit } from "../../../../../vitest.timeout-budget";

import { COMMANDS } from "../../commands/registry";

const COMMANDS_DIR = path.join(process.cwd(), ".bkit", "core", "engine", "commands");

/** Functions that push whatever they are given: every caller of one can push `dev`. */
const PUSHERS = ["land.ts#pushToDev", "workflow/branches.ts#runPush"];

interface AstNode {
  type: string;
  [key: string]: unknown;
}

interface Module {
  file: string;
  source: string;
  /** Top-level functions and values, command specs excluded. */
  defs: Map<string, AstNode>;
  /** Local name → `file#name`, or `file` for a namespace import. */
  imports: Map<string, string>;
  verbs: Array<{ id: string; node: AstNode }>;
}

const NON_CHILD_KEYS = new Set(["loc", "range", "tokens", "comments", "parent"]);
const TYPED_EXPRESSIONS = new Set([
  "TSAsExpression",
  "TSNonNullExpression",
  "TSSatisfiesExpression",
  "TSInstantiationExpression",
]);

function isNode(value: unknown): value is AstNode {
  return (
    typeof value === "object" && value !== null && "type" in value && typeof value.type === "string"
  );
}

const nodes = (value: unknown): AstNode[] => (Array.isArray(value) ? value.filter(isNode) : []);

function children(node: AstNode): AstNode[] {
  return Object.entries(node)
    .filter(([key]) => !NON_CHILD_KEYS.has(key))
    .flatMap(([, value]) => (isNode(value) ? [value] : nodes(value)));
}

function every(node: AstNode): AstNode[] {
  return [node, ...children(node).flatMap(every)];
}

const nameOf = (node: unknown): string | undefined =>
  isNode(node) && typeof node.name === "string"
    ? node.name
    : isNode(node) && typeof node.value === "string"
      ? node.value
      : undefined;

/** The value of property `key` of an object literal. */
function property(node: unknown, key: string): AstNode | undefined {
  if (!isNode(node) || node.type !== "ObjectExpression") return undefined;
  const found = nodes(node.properties).find((p) => p.type === "Property" && nameOf(p.key) === key);
  return found !== undefined && isNode(found.value) ? found.value : undefined;
}

async function parse(source: string, file: string): Promise<AstNode> {
  let program: AstNode | undefined;
  const typescript = typescriptPlugin.parsers.typescript;
  // The collector keeps the parsed program and hands prettier an empty one to print.
  const collector: Plugin = {
    parsers: {
      "local-dev-reachability": {
        ...typescript,
        astFormat: "local-dev-reachability",
        async parse(text, options) {
          program = (await typescript.parse(text, options)) as AstNode;
          return { type: "Program", body: [] };
        },
      },
    },
    printers: { "local-dev-reachability": { print: () => "" } },
  };
  await format(source, { parser: "local-dev-reachability", filepath: file, plugins: [collector] });
  if (program === undefined) throw new Error(`no program parsed from ${file}`);
  return program;
}

/** `file#name` targets of one module's relative imports. */
function importsOf(program: AstNode, file: string): Map<string, string> {
  const imports = new Map<string, string>();
  for (const statement of nodes(program.body)) {
    const from = nameOf(statement.source);
    if (statement.type !== "ImportDeclaration" || from === undefined || !from.startsWith("."))
      continue;
    const target = `${path.posix.join(path.posix.dirname(file), from).replace(/\.js$/, "")}.ts`;
    for (const specifier of nodes(statement.specifiers)) {
      const local = nameOf(specifier.local)!;
      const imported = nameOf(specifier.imported);
      imports.set(local, imported === undefined ? target : `${target}#${imported}`);
    }
  }
  return imports;
}

async function load(file: string): Promise<Module> {
  const source = fs.readFileSync(path.join(COMMANDS_DIR, file), "utf-8");
  const program = await parse(source, path.join(COMMANDS_DIR, file));
  const module: Module = {
    file,
    source,
    defs: new Map(),
    imports: importsOf(program, file),
    verbs: [],
  };
  for (const statement of nodes(program.body)) {
    const declared = isNode(statement.declaration) ? statement.declaration : statement;
    if (declared.type === "FunctionDeclaration") {
      module.defs.set(nameOf(declared.id)!, declared);
      continue;
    }
    for (const declarator of nodes(declared.declarations)) {
      const name = nameOf(declarator.id);
      const noun = nameOf(property(declarator.init, "noun"));
      const verbs = property(declarator.init, "verbs");
      if (noun !== undefined && verbs !== undefined) {
        for (const verb of nodes(verbs.properties)) {
          module.verbs.push({ id: `${noun} ${nameOf(verb.key)}`, node: verb.value as AstNode });
        }
      } else if (name !== undefined && isNode(declarator.init)) {
        module.defs.set(name, declarator.init);
      }
    }
  }
  return module;
}

/** The top-level definitions `node` refers to, types left out. */
function references(node: AstNode, module: Module): string[] {
  if (node.type.startsWith("TS") && !TYPED_EXPRESSIONS.has(node.type)) return [];
  if (node.type === "Identifier") {
    const name = nameOf(node)!;
    if (module.defs.has(name)) return [`${module.file}#${name}`];
    const imported = module.imports.get(name);
    return imported === undefined ? [] : [imported];
  }
  if (node.type === "MemberExpression" && node.computed === false) {
    const namespace = module.imports.get(nameOf(node.object) ?? "");
    if (namespace !== undefined && !namespace.includes("#"))
      return [`${namespace}#${nameOf(node.property)}`];
    return references(node.object as AstNode, module);
  }
  if (node.type === "Property" && node.computed === false)
    return references(node.value as AstNode, module);
  return children(node).flatMap((child) => references(child, module));
}

/** The array literals in `node` that start `"push"`: the argument list of a `git push`. */
function pushArgs(node: AstNode): AstNode[] {
  return every(node).filter(
    (n) => n.type === "ArrayExpression" && nameOf(nodes(n.elements)[0]) === "push",
  );
}

/** True when `node` builds a `git push` argument list and runs git. */
function pushes(node: AstNode): boolean {
  return (
    pushArgs(node).length > 0 &&
    every(node).some(
      (n) =>
        n.type === "CallExpression" &&
        ["runGit", "git", "gitRaw", "spawnSync", "runPush"].includes(nameOf(n.callee) ?? ""),
    )
  );
}

const textOf = (module: Module, node: AstNode): string => {
  const [start, end] = (node.range ?? [node.start, node.end]) as [number, number];
  return module.source.slice(start, end);
};

/** True when `node` holds an `if (test)` that returns. */
function returnsOn(module: Module, node: AstNode, test: string): boolean {
  return every(node).some(
    (n) =>
      n.type === "IfStatement" &&
      textOf(module, n.test as AstNode) === test &&
      every(n.consequent as AstNode).some((inner) => inner.type === "ReturnStatement"),
  );
}

/** The first fixed part of a template literal. */
const head = (node: AstNode | undefined): string =>
  node?.type === "TemplateLiteral"
    ? ((nodes(node.quasis)[0]?.value as { raw: string } | undefined)?.raw ?? "")
    : "";

/** The argument objects of every call to `callee` in `module`. */
function callsOf(module: Module, callee: string): AstNode[] {
  return [...module.defs.values(), ...module.verbs.map((v) => v.node)]
    .flatMap(every)
    .filter((n) => n.type === "CallExpression" && nameOf(n.callee) === callee);
}

/**
 * The pushes that never reach `dev`: each with the guard in its source that keeps it off,
 * answering true while that guard still stands.
 */
const EXEMPT: Record<string, (module: Module, node: AstNode) => boolean> = {
  // The re-trigger refuses a shared branch with no record, and only that case pushes this way.
  "workflow/runs.ts#pushCurrentBranch": (module) =>
    returnsOn(module, module.defs.get("ciDispatchGate")!, "shared && rec === null"),
  "workflow/branches.ts#pushPlain": (module, node) =>
    returnsOn(module, node, "isSharedBranch(branch)"),
  // Its branch is always the caller's close branch.
  "workflow/workflows.ts#closePr": (module) => {
    const branches = callsOf(module, "closePr").map((call) =>
      head(property(nodes(call.arguments)[2], "branch")),
    );
    return branches.length > 0 && branches.every((b) => /^ship-(close|failed)\/$/.test(b));
  },
  // A remote branch delete: its one refspec has no source.
  "workflow/worktrees.ts#deleteBranch": (_module, node) =>
    pushArgs(node).every((args) => head(nodes(args.elements).at(-1)) === ":"),
};

interface Walk {
  /** `noun verb` of every verb that can reach a push to `dev`. */
  verbs: string[];
  /** Exemptions whose function is gone, no longer pushes, or lost its guard. */
  broken: string[];
}

async function walk(): Promise<Walk> {
  const files = fs
    .readdirSync(COMMANDS_DIR, { recursive: true, encoding: "utf-8" })
    .map((rel) => rel.split(path.sep).join("/"))
    .filter((rel) => rel.endsWith(".ts") && !rel.endsWith(".test.ts"));
  const modules = await Promise.all(files.map(load));
  const byFile = new Map(modules.map((m) => [m.file, m]));
  const defs = modules.flatMap((module) =>
    [...module.defs].map(([name, node]) => ({ key: `${module.file}#${name}`, module, node })),
  );

  const broken = Object.entries(EXEMPT)
    .filter(([key, holds]) => {
      const [file, name] = key.split("#") as [string, string];
      const module = byFile.get(file);
      const node = module?.defs.get(name);
      return module === undefined || node === undefined || !pushes(node) || !holds(module, node);
    })
    .map(([key]) => key);

  const open = defs.filter((d) => !Object.hasOwn(EXEMPT, d.key));
  const reached = new Set([...PUSHERS, ...open.filter((d) => pushes(d.node)).map((d) => d.key)]);
  const calls = open.map((d) => ({ key: d.key, to: references(d.node, d.module) }));
  for (let size = 0; size !== reached.size;) {
    size = reached.size;
    for (const { key, to } of calls) if (to.some((t) => reached.has(t))) reached.add(key);
  }
  const verbs = modules.flatMap((module) =>
    module.verbs
      .filter((v) => pushes(v.node) || references(v.node, module).some((t) => reached.has(t)))
      .map((v) => v.id),
  );
  return { verbs: verbs.sort(), broken };
}

const declaresLocalDev = (id: string): boolean => {
  const [noun, verb] = id.split(" ") as [string, string];
  const spec = COMMANDS.find((c) => c.noun === noun)?.verbs[verb];
  return spec !== undefined && Object.hasOwn(spec.output, "localDev");
};

describe("local dev reachability", () => {
  let found: Walk;
  beforeAll(async () => {
    found = await walk();
  }, localLimit(60_000));

  it("every verb reachable from a push to dev declares localDev in its output spec", () => {
    expect(found.broken).toEqual([]);
    expect(found.verbs.filter((id) => !declaresLocalDev(id))).toEqual([]);
  });

  it("the walk reaches the known dev pushes", () => {
    expect(found.verbs).toEqual(
      expect.arrayContaining(["branches land", "roadmap mirror", "branches push", "runs dispatch"]),
    );
  });
});
