import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import {
  ASK_POINTS,
  AUTO_COMPACT_WINDOW_MAX,
  AUTO_COMPACT_WINDOW_MIN,
  CI_GENERATED_FLOOR,
  CONFIG_DEFAULTS,
  ciGeneratedSteps,
  invalidAskSettings,
  invalidAutoCompactWindow,
  invalidBuildPublish,
  invalidEscalateSettings,
  invalidTaskCaps,
  readBkitConfig,
  readEscalateSetting,
} from "./settings";
import {
  LOCKFILE_REGENERATE,
  PACKAGE_RUNNER,
  installCommand,
  scriptCommand,
} from "./package-manager";

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

function root(pkg?: string) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-config-"));
  dirs.push(d);
  if (pkg !== undefined) fs.writeFileSync(path.join(d, "package.json"), pkg);
  return d;
}

describe("readBkitConfig", () => {
  it("defaults every key without package.json, without a bkit key, or with unparseable JSON", () => {
    expect(readBkitConfig(root())).toEqual(CONFIG_DEFAULTS);
    expect(readBkitConfig(root('{"name":"x"}'))).toEqual(CONFIG_DEFAULTS);
    expect(readBkitConfig(root("{nope"))).toEqual(CONFIG_DEFAULTS);
  });

  it("reads each key", () => {
    const cfg = readBkitConfig(
      root(
        JSON.stringify({
          bkit: {
            testing: {
              ciWorkflow: "test.yml",
              ciCapstone: "decide",
              ciRequired: ["bkit-tests-e2e", ""],
            },
            workflows: { worktrees: { copy: [".env", "apps/web/.env.preview"], install: false } },
            tracker: {
              default: "linear",
              github: { project: "https://github.com/users/me/projects/1/views/2", review: "QA" },
            },
          },
        }),
      ),
    );
    expect(cfg).toEqual({
      ...CONFIG_DEFAULTS,
      ciWorkflow: "test.yml",
      capstoneJob: "decide",
      worktreeCopy: [".env", "apps/web/.env.preview"],
      worktreeInstall: false,
      issueTracker: "linear",
      issueTrackerExplicit: true,
      github: {
        project: { ownerType: "user", owner: "me", number: 1 },
        projectUrl: "https://github.com/users/me/projects/1/views/2",
        progress: "In progress",
        review: "QA",
      },
      ciRequired: ["bkit-tests-e2e"],
    });
  });

  it.each(["github", "linear", "jira", "none"])("reads tracker.default %s", (tracker) => {
    const cfg = readBkitConfig(root(JSON.stringify({ bkit: { tracker: { default: tracker } } })));
    expect(cfg.issueTracker).toBe(tracker);
    expect(cfg.issueTrackerExplicit).toBe(true);
  });

  it("reads an unsupported tracker.default as the default", () => {
    const cfg = readBkitConfig(root(JSON.stringify({ bkit: { tracker: { default: "asana" } } })));
    expect(cfg.issueTracker).toBe(CONFIG_DEFAULTS.issueTracker);
    expect(cfg.issueTrackerUnknown).toBe("asana");
  });

  it.each([undefined, "", "github", "none"])(
    "records no unknown tracker for tracker.default %s",
    (tracker) => {
      const cfg = readBkitConfig(root(JSON.stringify({ bkit: { tracker: { default: tracker } } })));
      expect(cfg.issueTrackerUnknown).toBeNull();
    },
  );

  it("reads the per-moment tracker states, defaulting each missing or blank one", () => {
    const cfg = readBkitConfig(
      root(
        JSON.stringify({
          bkit: {
            tracker: {
              linear: { team: " ENG ", project: "Mobile app", review: "Code Review" },
              jira: {
                site: "https://acme.atlassian.net/",
                project: "MBA",
                progress: " Doing ",
                review: "",
              },
            },
          },
        }),
      ),
    );
    expect(cfg.linear).toEqual({
      team: "ENG",
      project: "Mobile app",
      progress: "started",
      review: "Code Review",
    });
    expect(cfg.jira).toEqual({
      site: "https://acme.atlassian.net",
      project: "MBA",
      progress: "Doing",
      review: "In Review",
    });
    const wrong = readBkitConfig(
      root(JSON.stringify({ bkit: { tracker: { linear: "x", jira: [1] } } })),
    );
    expect(wrong.linear).toEqual(CONFIG_DEFAULTS.linear);
    expect(wrong.jira).toEqual(CONFIG_DEFAULTS.jira);
  });

  it("reads the opencode provider, the installed providers and the cloud variant", () => {
    const cfg = readBkitConfig(
      root(
        JSON.stringify({
          bkit: {
            providers: {
              opencode: { default: "opencode-go", installed: ["openrouter", "opencode-go"] },
            },
            cloud: { agent: "claude" },
          },
        }),
      ),
    );
    expect(cfg.opencodeProvider).toBe("opencode-go");
    expect(cfg.opencodeProviders).toEqual(["openrouter", "opencode-go"]);
    expect(cfg.cloudAgents).toBe("claude");
    expect(cfg.cloudAgentsExplicit).toBe(true);
  });

  it("reads an unsupported or wrongly typed opencode provider as none", () => {
    const provider = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { providers: { opencode: { default: v } } } })))
        .opencodeProvider;
    expect(provider("not-a-provider")).toBeNull();
    expect(provider("")).toBeNull();
    expect(provider(7)).toBeNull();
    expect(provider(["openrouter"])).toBeNull();
  });

  it("keeps only supported provider names in providers.opencode.installed, and reads a non-array as none", () => {
    const providers = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { providers: { opencode: { installed: v } } } })))
        .opencodeProviders;
    expect(providers(["ollama", "bogus", 3, null, "opencode-zen"])).toEqual([
      "ollama",
      "opencode-zen",
    ]);
    expect(providers("ollama")).toEqual([]);
    expect(providers({ 0: "ollama" })).toEqual([]);
  });

  it("falls back to the default cloud variant on an unknown or wrongly typed cloud.agent", () => {
    const cloud = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { cloud: { agent: v } } })));
    expect(cloud("cursor").cloudAgents).toBe("cursor");
    expect(cloud("opencode").cloudAgents).toBe("opencode");
    expect(cloud("none").cloudAgents).toBe("none");
    expect(cloud("gitlab").cloudAgents).toBe(CONFIG_DEFAULTS.cloudAgents);
    expect(cloud(true).cloudAgents).toBe(CONFIG_DEFAULTS.cloudAgents);
  });

  it("reads the dependency updater as renovate, dependabot or none; anything else is unset", () => {
    const updater = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { dependencies: { updater: v } } }))).depUpdater;
    expect(updater("renovate")).toBe("renovate");
    expect(updater("dependabot")).toBe("dependabot");
    expect(updater("none")).toBe("none");
    expect(updater("")).toBeNull();
    expect(updater("Renovate")).toBeNull();
    expect(updater(true)).toBeNull();
    expect(readBkitConfig(root('{"bkit":{}}')).depUpdater).toBeNull();
  });

  it("tells an explicitly set tracker.default and cloud.agent from an absent or empty one, whatever the value", () => {
    const explicit = (bkit: unknown) => {
      const cfg = readBkitConfig(root(JSON.stringify({ bkit })));
      return [cfg.issueTrackerExplicit, cfg.cloudAgentsExplicit];
    };
    expect(explicit({})).toEqual([false, false]);
    expect(explicit(null)).toEqual([false, false]);
    expect(explicit({ tracker: { default: "none" }, cloud: { agent: "none" } })).toEqual([
      true,
      true,
    ]);
    expect(explicit({ tracker: { default: 5 } })).toEqual([true, false]);
    expect(explicit({ cloud: { agent: "bogus" } })).toEqual([false, true]);
    expect(explicit({ tracker: { default: null } })).toEqual([true, false]);
    expect(explicit({ tracker: { default: "" }, cloud: { agent: "" } })).toEqual([false, false]);
  });

  it("reports nothing explicit without package.json or with unparseable JSON", () => {
    for (const dir of [root(), root("{nope"), root("[]")]) {
      const cfg = readBkitConfig(dir);
      expect(cfg.issueTrackerExplicit).toBe(false);
      expect(cfg.cloudAgentsExplicit).toBe(false);
    }
  });

  it("reads workflows.worktrees.minFreeGb as a number 0 or more, else the default", () => {
    const minFree = (worktrees: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { workflows: { worktrees } } }))).diskMinFreeGb;
    expect(minFree({ minFreeGb: 80 })).toBe(80);
    expect(minFree({ minFreeGb: 0 })).toBe(0);
    for (const bad of [{ minFreeGb: -1 }, { minFreeGb: "80" }, { minFreeGb: null }, {}, 5, null])
      expect(minFree(bad)).toBe(CONFIG_DEFAULTS.diskMinFreeGb);
  });

  it("reads tracker.github.project as a board, false as an opt-out, anything else as not configured", () => {
    const project = (value: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { tracker: { github: { project: value } } } })))
        .github;
    expect(project("https://github.com/orgs/acme/projects/7").project).toEqual({
      ownerType: "org",
      owner: "acme",
      number: 7,
    });
    expect(project(false)).toMatchObject({ project: false, projectUrl: null });
    for (const bad of [
      "https://github.com/acme/web",
      "https://github.com/orgs/acme/projects/0",
      "http://github.com/orgs/acme/projects/7",
    ])
      expect(project(bad)).toMatchObject({ project: null, projectUrl: bad });
    for (const unset of [undefined, "", 7, true, { owner: "acme", number: 7 }])
      expect(project(unset)).toMatchObject({ project: null, projectUrl: null });
  });

  it("falls back per key on a wrongly typed value", () => {
    const cfg = readBkitConfig(
      root(
        JSON.stringify({
          bkit: {
            testing: { ciWorkflow: "", ciCapstone: 3 },
            workflows: { worktrees: { copy: [".env", 1], install: "yes" } },
          },
        }),
      ),
    );
    expect(cfg).toEqual(CONFIG_DEFAULTS);
  });

  it("keeps only non-empty string lanes, and reads a non-array testing.ciRequired as none", () => {
    const lanes = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { testing: { ciRequired: v } } }))).ciRequired;
    expect(lanes(["bkit-tests-unit", 42, null])).toEqual(["bkit-tests-unit"]);
    expect(lanes("bkit-tests-unit")).toEqual([]);
  });

  it("reads testing.minPushPaths as non-empty strings, else []: the floor is not a setting", () => {
    const book = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { testing: { minPushPaths: v } } }))).minPushPaths;
    expect(book(["notes/**", "", 3])).toEqual(["notes/**"]);
    expect(book([])).toEqual([]);
    for (const bad of ["docs/plans/**", null, { 0: "docs/**" }]) expect(book(bad)).toEqual([]);
    // What bkit writes is always a min push, and `docs/**` is a repo's own call.
    expect(CONFIG_DEFAULTS.minPushPaths).toEqual([]);
  });

  it("reads testing.ciSkipPaths as non-empty strings, else []", () => {
    const book = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { testing: { ciSkipPaths: v } } }))).ciSkipPaths;
    expect(book(["CHANGELOG.md", "", 3])).toEqual(["CHANGELOG.md"]);
    expect(book([])).toEqual([]);
    for (const bad of ["CHANGELOG.md", null, { 0: "CHANGELOG.md" }]) expect(book(bad)).toEqual([]);
    expect(readBkitConfig(root()).ciSkipPaths).toEqual([]);
    expect(CONFIG_DEFAULTS.ciSkipPaths).toEqual([]);
  });

  it("reads testing.ciGenerated as non-empty strings, else []: the floor is not a setting", () => {
    const steps = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { testing: { ciGenerated: v } } }))).ciGenerated;
    expect(steps(["app/Check Client Drift", "", 3])).toEqual(["app/Check Client Drift"]);
    expect(steps([])).toEqual([]);
    for (const bad of ["app/Check Client Drift", null, { 0: "x/y" }])
      expect(steps(bad)).toEqual([]);
    expect(readBkitConfig(root()).ciGenerated).toEqual([]);
    expect(CONFIG_DEFAULTS.ciGenerated).toEqual([]);
  });

  it("ciGeneratedSteps always holds the floor, and adds the repo's steps once each", () => {
    expect(ciGeneratedSteps({ ciGenerated: [] })).toEqual([...CI_GENERATED_FLOOR]);
    expect(
      ciGeneratedSteps({
        ciGenerated: ["app/Check Client Drift", "bkit-tests-static/Run bkit Check"],
      }),
    ).toEqual([...CI_GENERATED_FLOOR, "app/Check Client Drift"]);
  });

  it("defaults design.grill ask to true and every other ask point to false", () => {
    const asks = readBkitConfig(root()).asks;
    expect(Object.keys(asks)).toEqual([...ASK_POINTS]);
    expect(CONFIG_DEFAULTS.asks["design.grill"]).toEqual({ ask: true, max: 6 });
    expect(asks["design.grill"]).toEqual({ ask: true, max: 6 });
    expect(CONFIG_DEFAULTS.asks["build.plan"]).toEqual({ ask: true });
    expect(asks["build.plan"]).toEqual({ ask: true });
    for (const p of ASK_POINTS.slice(2)) {
      expect(CONFIG_DEFAULTS.asks[p]).toEqual({ ask: false, max: 3 });
      expect(asks[p]).toEqual({ ask: false, max: 3 });
    }
  });

  it("build.holistic defaults to ask false, max 3", () => {
    expect(ASK_POINTS).toContain("build.holistic");
    expect(CONFIG_DEFAULTS.asks["build.holistic"]).toEqual({ ask: false, max: 3 });
    expect(readBkitConfig(root()).asks["build.holistic"]).toEqual({ ask: false, max: 3 });
  });

  it("includes build.plan in ASK_POINTS with ask true by default", () => {
    const askPoints: readonly string[] = ASK_POINTS;
    expect(askPoints).toContain("build.plan");
    const defaultAsks: Readonly<Partial<Record<string, { ask: boolean; max?: number }>>> =
      CONFIG_DEFAULTS.asks;
    const readAsks: Readonly<Partial<Record<string, { ask: boolean; max?: number }>>> =
      readBkitConfig(root()).asks;
    expect(defaultAsks["build.plan"]).toEqual({ ask: true });
    expect(readAsks["build.plan"]).toEqual({ ask: true });
  });

  it("plan settings contain ask only and ignore retired maxAttempts", () => {
    expect(CONFIG_DEFAULTS.asks["build.plan"]).toEqual({ ask: true });
    expect(readBkitConfig(root()).asks["build.plan"]).toEqual({ ask: true });
    const retired = (plan: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { workflows: { build: { plan } } } }))).asks[
        "build.plan"
      ];
    expect(retired({ ask: false, maxAttempts: 5 })).toEqual({ ask: false });
    expect(retired({ maxAttempts: 4 })).toEqual({ ask: true });
    expect(retired({ maxAttempts: "many" })).toEqual({ ask: true });
    expect(invalidAskSettings({ build: { plan: { ask: true, maxAttempts: 3 } } })).toEqual([]);
  });

  it("plan validation ignores a malformed retired limit while rejecting malformed ask", () => {
    expect(invalidAskSettings({ build: { plan: { ask: true, maxAttempts: "x" } } })).toEqual([]);
    expect(invalidAskSettings({ build: { plan: { ask: true, maxAttempts: 0 } } })).toEqual([]);
    expect(invalidAskSettings({ build: { plan: { ask: "yes", maxAttempts: "x" } } })).toEqual([
      "build.plan.ask",
    ]);
    expect(invalidAskSettings({ build: { plan: 3 } })).toEqual(["build.plan"]);
  });

  it("preserves explicit ask true on a non-grill point over the false default", () => {
    const asks = readBkitConfig(
      root(JSON.stringify({ bkit: { workflows: { build: { verify: { ask: true } } } } })),
    ).asks;
    expect(asks).toEqual({
      ...Object.fromEntries(ASK_POINTS.map((p) => [p, { ask: false, max: 3 }])),
      "build.plan": { ask: true },
      "build.verify": { ask: true, max: 3 },
      "design.grill": { ask: true, max: 6 },
    });
  });

  it("reads each ask point's ask and limit, falling back per key", () => {
    const asks = (workflows: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { workflows } }))).asks;
    const set = asks({
      design: { grill: { ask: false, maxTurns: 4 } },
      build: { verify: { ask: false, maxAttempts: 4 }, tests: { maxAttempts: 0, ask: "no" } },
      debug: { fix: 5 },
      ship: { merge: { ask: false } },
    });
    expect(set["design.grill"]).toEqual({ ask: false, max: 4 });
    expect(set["build.verify"]).toEqual({ ask: false, max: 4 });
    expect(set["build.tests"]).toEqual({ ask: false, max: 3 });
    expect(set["debug.fix"]).toEqual({ ask: false, max: 3 });
    expect(set["ship.merge"]).toEqual({ ask: false, max: 3 });
    // The grill counts turns, not attempts: maxAttempts on it is ignored.
    expect(asks({ design: { grill: { maxAttempts: 9 } } })["design.grill"].max).toBe(6);
  });

  it("names each invalid ask setting by its dotted key", () => {
    expect(
      invalidAskSettings({
        build: { verify: { ask: "yes", maxAttempts: 2.5 }, tests: 3 },
        design: { grill: { maxTurns: 0 } },
      }),
    ).toEqual([
      "design.grill.maxTurns",
      "build.verify.ask",
      "build.verify.maxAttempts",
      "build.tests",
    ]);
    expect(invalidAskSettings({})).toEqual([]);
  });

  it("tasks defaults to 5, 25, 10 and 3", () => {
    const want = {
      maxPerGroup: 5,
      maxTestsPerGroup: 25,
      maxTestsPerTask: 10,
      maxTestFilesPerTask: 3,
    };
    expect(CONFIG_DEFAULTS.tasks).toEqual(want);
    expect(readBkitConfig(root()).tasks).toEqual(want);
    expect(readBkitConfig(root(JSON.stringify({ bkit: {} }))).tasks).toEqual(want);
    const set = {
      maxPerGroup: 4,
      maxTestsPerGroup: 20,
      maxTestsPerTask: 12,
      maxTestFilesPerTask: 4,
    };
    expect(
      readBkitConfig(root(JSON.stringify({ bkit: { workflows: { plan: { tasks: set } } } }))).tasks,
    ).toEqual(set);
  });

  it("tasks falls back on an invalid value", () => {
    const caps = (tasks: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { workflows: { plan: { tasks } } } }))).tasks;
    for (const bad of [0, -1, 2.5, "4", null, true, [4]])
      expect(caps({ maxPerGroup: bad, maxTestsPerTask: 12 })).toEqual({
        ...CONFIG_DEFAULTS.tasks,
        maxTestsPerTask: 12,
      });
    for (const bad of ["x", 4, null, [1]]) expect(caps(bad)).toEqual(CONFIG_DEFAULTS.tasks);
    expect(
      invalidTaskCaps({ maxPerGroup: 0, maxTestsPerGroup: 20, maxTestFilesPerTask: "3" }),
    ).toEqual(["maxPerGroup", "maxTestFilesPerTask"]);
    expect(invalidTaskCaps(undefined)).toEqual([]);
    expect(invalidTaskCaps(7)).toEqual(["tasks"]);
  });

  it("defaults build.publish to true", () => {
    expect(CONFIG_DEFAULTS.buildPublish).toEqual({ remote: true, local: true });
    expect(readBkitConfig(root()).buildPublish).toEqual({ remote: true, local: true });
    expect(readBkitConfig(root(JSON.stringify({ bkit: {} }))).buildPublish).toEqual({
      remote: true,
      local: true,
    });
  });

  const publish = (value: unknown) =>
    readBkitConfig(root(JSON.stringify({ bkit: { workflows: { build: { publish: value } } } })))
      .buildPublish;

  it("reads an explicit publish.local false", () => {
    expect(publish({ local: false })).toEqual({ remote: true, local: false });
    expect(publish({ local: "no" })).toEqual({ remote: true, local: true });
  });

  it("coerces publish.remote false to true", () => {
    expect(publish({ remote: false, local: false })).toEqual({ remote: true, local: false });
  });

  it("lists every invalid build.publish key", () => {
    expect(invalidBuildPublish({ publish: { local: "no", remote: false } })).toEqual([
      "build.publish.local",
    ]);
    expect(invalidBuildPublish({ publish: { local: false, remote: true } })).toEqual([]);
    expect(invalidBuildPublish(undefined)).toEqual([]);
    expect(invalidBuildPublish(7)).toEqual(["build"]);
  });

  it("reports a non-object publish block", () => {
    expect(publish(false)).toEqual({ remote: true, local: true });
    expect(invalidBuildPublish({ publish: false })).toEqual(["build.publish"]);
    expect(invalidBuildPublish({ publish: [1] })).toEqual(["build.publish"]);
  });

  it("readBkitConfig reads testing.maxLoadPerCore as a finite number 0 or more, else 3", () => {
    const read = (v: unknown) =>
      readBkitConfig(root(JSON.stringify({ bkit: { testing: { maxLoadPerCore: v } } })))
        .maxLoadPerCore;
    expect(CONFIG_DEFAULTS.maxLoadPerCore).toBe(3);
    expect(readBkitConfig(root()).maxLoadPerCore).toBe(3);
    expect(readBkitConfig(root(JSON.stringify({ bkit: {} }))).maxLoadPerCore).toBe(3);
    expect(read(2.5)).toBe(2.5);
    expect(read(0)).toBe(0);
    expect(read(-1)).toBe(3);
    expect(read(-0.1)).toBe(3);
    expect(read("2")).toBe(3);
    expect(read(null)).toBe(3);
    expect(read(true)).toBe(3);
    expect(read([2])).toBe(3);
  });

  it("defaults autoCompactWindow to 400000 and reads valid integers", () => {
    expect(AUTO_COMPACT_WINDOW_MIN).toBe(100_000);
    expect(AUTO_COMPACT_WINDOW_MAX).toBe(1_000_000);
    expect(CONFIG_DEFAULTS.autoCompactWindow).toBe(400000);
    expect(readBkitConfig(root()).autoCompactWindow).toBe(400000);
    expect(readBkitConfig(root(JSON.stringify({ bkit: {} }))).autoCompactWindow).toBe(400000);
    expect(
      readBkitConfig(root(JSON.stringify({ bkit: { providers: { autoCompactWindow: 250000 } } })))
        .autoCompactWindow,
    ).toBe(250000);
    expect(invalidAutoCompactWindow(undefined)).toBe(false);
    expect(invalidAutoCompactWindow(250000)).toBe(false);
  });

  it("accepts autoCompactWindow range bounds 100000 and 1000000", () => {
    expect(
      readBkitConfig(root(JSON.stringify({ bkit: { providers: { autoCompactWindow: 100_000 } } })))
        .autoCompactWindow,
    ).toBe(100_000);
    expect(
      readBkitConfig(
        root(JSON.stringify({ bkit: { providers: { autoCompactWindow: 1_000_000 } } })),
      ).autoCompactWindow,
    ).toBe(1_000_000);
    expect(invalidAutoCompactWindow(100_000)).toBe(false);
    expect(invalidAutoCompactWindow(1_000_000)).toBe(false);
  });

  it("falls back to 400000 on out-of-range or non-integer autoCompactWindow", () => {
    for (const bad of [99_999, 1_000_001, 250_000.5, "300k", "300000", null, true, Number.NaN]) {
      expect(invalidAutoCompactWindow(bad)).toBe(true);
      expect(
        readBkitConfig(root(JSON.stringify({ bkit: { autoCompactWindow: bad } })))
          .autoCompactWindow,
      ).toBe(400000);
    }
  });

  it("readEscalateSetting returns ok with ask and maxEscalate when configured", () => {
    const dir = root(
      JSON.stringify({
        bkit: {
          workflows: {
            design: { escalate: { ask: true, maxEscalate: 2 } },
            plan: { escalate: { ask: false, maxEscalate: 3 } },
            build: { escalate: { ask: true, maxEscalate: 1 } },
            debug: { escalate: { ask: false, maxEscalate: 4 } },
            ship: { escalate: { ask: true, maxEscalate: 2 } },
          },
        },
      }),
    );
    expect(readEscalateSetting(dir, "design")).toEqual({ ok: true, ask: true, maxEscalate: 2 });
    expect(readEscalateSetting(dir, "plan")).toEqual({ ok: true, ask: false, maxEscalate: 3 });
    expect(readEscalateSetting(dir, "build")).toEqual({ ok: true, ask: true, maxEscalate: 1 });
    expect(readEscalateSetting(dir, "debug")).toEqual({ ok: true, ask: false, maxEscalate: 4 });
    expect(readEscalateSetting(dir, "ship")).toEqual({ ok: true, ask: true, maxEscalate: 2 });
    expect(invalidEscalateSettings({ build: { escalate: { ask: true, maxEscalate: 2 } } })).toEqual(
      [],
    );
  });

  it("readEscalateSetting fails loudly with no fallback default when missing or invalid", () => {
    for (const dir of [
      root(),
      root("{nope"),
      root(JSON.stringify({ bkit: {} })),
      root(JSON.stringify({ bkit: { workflows: { build: {} } } })),
      root(JSON.stringify({ bkit: { workflows: { build: { escalate: { ask: true } } } } })),
      root(JSON.stringify({ bkit: { workflows: { build: { escalate: { maxEscalate: 2 } } } } })),
      root(
        JSON.stringify({
          bkit: { workflows: { build: { escalate: { ask: "yes", maxEscalate: 2 } } } },
        }),
      ),
      root(
        JSON.stringify({
          bkit: { workflows: { build: { escalate: { ask: true, maxEscalate: -1 } } } },
        }),
      ),
      root(
        JSON.stringify({
          bkit: { workflows: { build: { escalate: { ask: true, maxEscalate: 1.5 } } } },
        }),
      ),
      root(JSON.stringify({ bkit: { workflows: { build: { escalate: "bad" } } } })),
    ]) {
      const res = readEscalateSetting(dir, "build");
      expect(res.ok).toBe(false);
      expect(JSON.stringify(res)).toContain("bkit.workflows");
    }
    expect(
      invalidEscalateSettings({
        build: { escalate: { ask: "yes", maxEscalate: -1 } },
        plan: { escalate: 3 },
      }),
    ).toEqual(["plan.escalate", "build.escalate.ask", "build.escalate.maxEscalate"]);
  });

  it("readEscalateSetting accepts maxEscalate 0 to disable episodes", () => {
    const dir = root(
      JSON.stringify({
        bkit: { workflows: { build: { escalate: { ask: false, maxEscalate: 0 } } } },
      }),
    );
    expect(readEscalateSetting(dir, "build")).toEqual({ ok: true, ask: false, maxEscalate: 0 });
    expect(
      invalidEscalateSettings({ build: { escalate: { ask: false, maxEscalate: 0 } } }),
    ).toEqual([]);
  });

  it("invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate", () => {
    expect(
      invalidEscalateSettings({
        build: { escalate: { maxEscalate: 2 } },
        plan: { escalate: { ask: true } },
        ship: { escalate: {} },
      }),
    ).toEqual([
      "plan.escalate.maxEscalate",
      "build.escalate.ask",
      "ship.escalate.ask",
      "ship.escalate.maxEscalate",
    ]);
    expect(
      invalidEscalateSettings({
        design: { escalate: { ask: true, maxEscalate: 2 } },
      }),
    ).toEqual([]);
  });
});

describe("package manager", () => {
  it("builds script and install commands from the one runner", () => {
    expect(scriptCommand("bkit:gate:static-unit")).toEqual([
      PACKAGE_RUNNER,
      "bkit:gate:static-unit",
    ]);
    expect(installCommand({ frozen: true })).toEqual([
      PACKAGE_RUNNER,
      "install",
      "--frozen-lockfile",
    ]);
    expect(installCommand({ frozen: false })).toEqual([PACKAGE_RUNNER, "install"]);
    expect(LOCKFILE_REGENERATE["pnpm-lock.yaml"]![0]).toBe(PACKAGE_RUNNER);
  });
});
