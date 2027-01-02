// audits/templates/templates-content.test.ts — Snapshot/diff tests for seeded template files.
// (BAR-138: verifies consumer CI template uses registry-based auth)
// Sibling of audits/templates/templates.test.ts which enforces marker PRESENCE; this file
// enforces template CONTENT (renovate baseBranchPatterns, etc.).

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import * as prettier from "prettier";
import { afterAll, describe, expect, it } from "vitest";
import { parse as parseYamlText } from "yaml";
import { auditPaths, parentDesignLink, workstreamIds } from "../../commands/workflow/fids";
import { parsePlanBlocks } from "../../commands/workflow/plan-blocks";
import { parseBlockedBy } from "../../commands/workflow/tracker";
import { listFilesRecursive } from "../../install/template-copies";
import { BKIT_GATE_SCRIPTS } from "../../install/manifest";
import { getBkitDocsRoot, getTemplatesRoot } from "../../shared/package-roots";

const CONSUMER_CI_TEMPLATE = path.resolve(".bkit/templates/.github/workflows/bkit-ci.yml");
const CONSUMER_PRETTIERIGNORE_TEMPLATE = path.resolve(".bkit/templates/prettierignore.example");
const CONSUMER_RENOVATE_TEMPLATE = path.resolve(".bkit/templates/.github/renovate.json5");
const OXLINT_TEMPLATE = path.resolve(".bkit/templates/.oxlintrc.json");

type OxlintRuleValue = string | [string, unknown];

/** Severity of every rule the Oxlint template turns on, by rule name. */
function oxlintTemplateSeverities(): Record<string, string> {
  const config = JSON.parse(fs.readFileSync(OXLINT_TEMPLATE, "utf-8")) as {
    overrides: Array<{ rules: Record<string, OxlintRuleValue> }>;
  };
  const rules = config.overrides.flatMap((o) => Object.entries(o.rules));
  return Object.fromEntries(
    rules.map(([name, value]) => [name, Array.isArray(value) ? value[0] : value]),
  );
}

/** True for a line that writes NODE_OPTIONS into $GITHUB_ENV. */
function writesNodeOptionsToGithubEnv(line: string): boolean {
  return /NODE_OPTIONS\s*=/.test(line) && line.includes("GITHUB_ENV");
}

/** True for a job-level NODE_OPTIONS key gated on the [verbose ci] marker with trace flags. */
function isVerboseNodeOptionsKey(line: string): boolean {
  return (
    /^\s+NODE_OPTIONS:\s*\$\{\{/.test(line) &&
    line.includes("[verbose ci]") &&
    line.includes("--trace-warnings")
  );
}

/** The "Check Default Branch Lags Dev" step text, or "" when the step is missing. */
function defaultBranchLagStep(ci: string): string {
  const found = ci.match(
    /- name: Check Default Branch Lags Dev[\s\S]*?(?=\n      - name:|\n      #)/,
  );
  return found?.[0] ?? "";
}

/** Scripts the default gates chain (`pnpm <name>`) that the doc's script block does not list. */
function chainedScriptsMissingFrom(scripts: Record<string, string>): string[] {
  const chained = new Set<string>();
  const gates = Object.entries(BKIT_GATE_SCRIPTS).filter(([gate]) => gate.startsWith("bkit:gate:"));
  for (const [, value] of gates) {
    for (const m of value.matchAll(/pnpm ([\w:-]+)/g)) chained.add(m[1]);
  }
  const external = new Set(["install", "test", "build", "lint-staged"]);
  return [...chained].filter(
    (name) => !name.startsWith("bkit:gate:") && !external.has(name) && !(name in scripts),
  );
}

describe("consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml)", () => {
  let content: string;
  content = fs.readFileSync(CONSUMER_CI_TEMPLATE, "utf-8");

  it("template file exists", () => {
    expect(fs.existsSync(CONSUMER_CI_TEMPLATE)).toBe(true);
  });

  it("does NOT contain Configure private-repo auth step", () => {
    expect(content).not.toContain("Configure private-repo auth");
  });

  it("does NOT contain insteadOf git auth-shim", () => {
    expect(content).not.toContain("insteadOf");
    expect(content).not.toContain("git config --global url.");
  });

  it("install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm)", () => {
    expect(content).not.toContain("BKIT_GH_TOKEN_INSTALL");
  });

  it("install step runs a plain pnpm install --frozen-lockfile (no registry auth)", () => {
    const lines = content.split("\n");
    const installLineIdx = lines.findIndex((l) => l.includes("pnpm install --frozen-lockfile"));
    expect(installLineIdx).toBeGreaterThan(-1);
    expect(content).not.toMatch(/pnpm config set/);
    expect(content).not.toMatch(/npm\.pkg\.github\.com/);
  });

  it("still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}}", () => {
    expect(content).toContain("{{DEFAULT_BRANCH}}");
    expect(content).toContain("{{NODE_VERSION}}");
  });

  describe("[verbose ci] NODE_OPTIONS knob", () => {
    // The runner blocklists NODE_OPTIONS for the $GITHUB_ENV workflow command and REJECTS
    // the write with an ::error:: while still concluding the step `success`; only static
    // YAML works. The two assertions are a pair: no $GITHUB_ENV write, and the static key
    // present.
    it("never writes NODE_OPTIONS to $GITHUB_ENV", () => {
      const offenders = content.split("\n").filter(writesNodeOptionsToGithubEnv);
      expect(offenders).toEqual([]);
      // The manual-run marker step is a $GITHUB_ENV writer too: it must exist and never name NODE_OPTIONS.
      const doc = parseYamlText(content) as {
        jobs: Record<string, { steps?: { name?: string; run?: string }[] }>;
      };
      for (const id of ["bkit-tests-static", "bkit-tests-unit"]) {
        const step = doc.jobs[id]!.steps!.find(
          (s) => s.name === "Read Verbose Marker (Manual Run)",
        );
        expect(step, `${id}: no manual-run verbose marker step`).toBeDefined();
        expect(step!.run).toContain("GITHUB_ENV");
        expect(step!.run).not.toContain("NODE_OPTIONS");
      }
    });

    it("no template comment says a marker is inert on workflow_dispatch", () => {
      const offenders = content
        .split("\n")
        .filter((l) => /^\s*#.*inert on `?workflow_dispatch/i.test(l));
      expect(offenders).toEqual([]);
    });

    it("no template doc says markers are inert on a dispatch", () => {
      const docsDir = path.resolve(".bkit/templates/docs");
      const offenders = listFilesRecursive(docsDir)
        .filter((f) => f.endsWith(".md"))
        .flatMap((f) =>
          fs
            .readFileSync(f, "utf-8")
            .split("\n")
            .filter((l) => /markers? (are|is) inert on (a )?(`?workflow_)?dispatch/i.test(l))
            .map((l) => `${path.relative(docsDir, f)}: ${l.slice(0, 80)}`),
        );
      expect(offenders).toEqual([]);
    });

    it("every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS", () => {
      // Derived, not hand-listed: the lane set comes from the VERBOSE_CI declarations
      // themselves, so a lane added later is covered without editing this test.
      const verboseLanes = content
        .split("\n")
        .filter((l) => /^\s+VERBOSE_CI:\s*\$\{\{/.test(l)).length;
      const nodeOptionKeys = content.split("\n").filter(isVerboseNodeOptionsKey).length;
      expect(verboseLanes).toBeGreaterThan(0);
      expect(nodeOptionKeys).toBe(verboseLanes);
    });

    it("gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI", () => {
      // The `env` context is not available to a job-level `env:` value, so
      // `env.VERBOSE_CI` there resolves empty on every run — no flags, no error, no signal.
      const nodeOptionLines = content
        .split("\n")
        .filter((l) => /^\s+NODE_OPTIONS:\s*\$\{\{/.test(l));
      expect(nodeOptionLines.length).toBeGreaterThan(0);
      for (const line of nodeOptionLines) {
        expect(line).not.toMatch(/env\.VERBOSE_CI/);
        expect(line).toContain("contains(github.event.head_commit.message, '[verbose ci]')");
      }
    });
  });

  describe("Check Default Branch Lags Dev step (promotion-lag warning)", () => {
    it("ships the Check Default Branch Lags Dev step", () => {
      expect(content).toContain("- name: Check Default Branch Lags Dev");
    });

    it("fires only on dev pushes (not PRs, not other branches)", () => {
      // The step's if: gates on a push to dev (exact guard; not PRs / feature pushes).
      expect(content).toMatch(
        /Check Default Branch Lags Dev[\s\S]*?if:[^\n]*github\.event_name == 'push'[^\n]*github\.ref == 'refs\/heads\/dev'/,
      );
    });

    it("keys ONLY on consumed-from-default-branch surfaces (renovate config + workflows)", () => {
      // The trigger is the stale-consumed-surface set, not any dev-ahead-of-main —
      // so ordinary app-code dev pushes stay quiet.
      const step = defaultBranchLagStep(content);
      expect(step).toContain(".github/renovate.json5");
      expect(step).toContain(".github/workflows");
      expect(step).toMatch(/git diff --name-only "origin\/\$DEFAULT_BRANCH" HEAD/);
    });

    it("is token-free (default branch read at runtime, so the step is identical per repo)", () => {
      // No bkit {{TOKEN}} inside the step; the default branch comes from the Actions
      // context at runtime.
      const block = defaultBranchLagStep(content);
      expect(block).toContain("- name: Check Default Branch Lags Dev");
      expect(block).toContain("DEFAULT_BRANCH: ${{ github.event.repository.default_branch }}");
      expect(block).not.toMatch(/\{\{[A-Z_]+\}\}/);
    });

    it("is non-blocking — warns via ::warning:: and never exits non-zero", () => {
      const step = defaultBranchLagStep(content);
      expect(step).toContain("::warning::");
      // No `exit 1` (or any non-zero exit) — the step is a nudge, not a gate.
      expect(step).not.toMatch(/exit [1-9]/);
    });
  });

  it("ships the bkit-stub:coverage block commented, per-tier (unit + integration reports)", () => {
    // The sentinel must exist for the BKIT_STUBS advisory to fire, and BOTH per-tier report
    // steps must ship COMMENTED (opt-in) so installing the scaffold can never red an existing repo.
    expect(content).toContain("# bkit-stub:coverage");
    expect(content).toContain("davelosert/vitest-coverage-report-action");
    expect(content).toContain("# - name: Report Unit Coverage\n");
    expect(content).toContain("# - name: Report Integration Coverage on PR");
    // Neither is an ACTIVE (uncommented) step: coverage is opt-in.
    expect(content).not.toMatch(/^\s*- name: Report (Unit|Integration) Coverage/m);
  });

  it("ships the unit coverage report reading the floor file and running on every event", () => {
    // The step that prints the floor beside the measured figure: vitest.unit.config.ts is the
    // file vitest gates on, so the job summary and PR comment show the same number that gates.
    const step = content.slice(content.indexOf("# - name: Report Unit Coverage\n"));
    const block = step.slice(0, step.indexOf("# - name: Report Integration Coverage on PR"));
    expect(block).toContain("#     vite-config-path: vitest.unit.config.ts");
    expect(block).toContain(
      "#   if: ${{ !cancelled() && hashFiles('coverage/unit/coverage-summary.json')",
    );
    expect(block).toContain(
      "#     comment-on: ${{ (github.event_name == 'pull_request' && github.event.pull_request.head.repo.full_name == github.repository) && 'pr' || 'none' }}",
    );
  });

  it("ships the bkit-stub:e2e-coverage block commented (Playwright E2E coverage report)", () => {
    // Sentinel must exist for the bkit-stub-e2e-coverage advisory to fire, and the report step
    // must ship COMMENTED (opt-in) — Playwright needs a collect+report pipeline the consumer wires.
    expect(content).toContain("# bkit-stub:e2e-coverage");
    expect(content).toContain("# - name: Report E2E Coverage on PR");
    // Reuses the same commenter as bkit-stub:coverage, keyed to a distinct e2e sticky comment.
    expect(content).toContain("davelosert/vitest-coverage-report-action");
    // Not an ACTIVE (uncommented) step — it must never run before the consumer opts in.
    expect(content).not.toMatch(/^\s*- name: Report E2E Coverage on PR/m);
  });

  it("ships the reference lane-name stubs (web, device, reset, deploy, health)", () => {
    for (const sentinel of [
      "# bkit-stub:bkit-tests-integration —",
      "# bkit-stub:bkit-tests-e2e-web —",
      "# bkit-stub:bkit-tests-build-web —",
      "# bkit-stub:bkit-tests-live-web —",
      "# bkit-stub:bkit-tests-build-ios —",
      "# bkit-stub:bkit-tests-e2e-ios —",
      "# bkit-stub:bkit-tests-build-android —",
      "# bkit-stub:bkit-tests-e2e-android —",
      "# bkit-stub:bkit-tests-reset —",
      "# bkit-stub:bkit-tests-cleanup —",
      "# bkit-stub:logging-probe —",
      "# bkit-stub:bkit-tests-deploy —",
      "# bkit-stub:health —",
    ]) {
      expect(content).toContain(sentinel);
    }
  });

  it("never inlines a PR title into a run: body (GitHub Actions script injection)", () => {
    // User-controlled text (`${{ github.event.pull_request.title }}`) arrives via env:
    // (runtime expansion), never expanded into shell text.
    expect(content).not.toMatch(/MSG="\$\{\{\s*github\.event\.pull_request\.title\s*\}\}"/);
    expect(content).toContain("PR_TITLE: ${{ github.event.pull_request.title }}");
    expect(content).toMatch(/MSG="\$PR_TITLE"/);
  });

  describe("parts of the workflow that guard something", () => {
    const doc = parseYamlText(
      content.replaceAll("{{DEFAULT_BRANCH}}", "main").replaceAll("{{NODE_VERSION}}", "22"),
    ) as {
      concurrency: { group: string; "cancel-in-progress": string };
      jobs: Record<string, { if?: string }>;
    };

    it("the capstone runs on !cancelled(), never always()", () => {
      // A concurrency cancel must not stamp a failure on the required check.
      expect(doc.jobs["bkit-tests-check"]!.if).toBe("${{ !cancelled() }}");
    });

    it("a pull request keys its run on its number and the default branch queues", () => {
      expect(doc.concurrency.group).toContain("format('pr-{0}', github.event.pull_request.number)");
      expect(doc.concurrency.group).not.toContain("github.run_id");
      expect(doc.concurrency["cancel-in-progress"]).toBe("${{ github.ref != 'refs/heads/main' }}");
    });
  });
});

describe("consumer renovate template (.bkit/templates/.github/renovate.json5)", () => {
  const content = fs.readFileSync(CONSUMER_RENOVATE_TEMPLATE, "utf-8");

  it("template file exists", () => {
    expect(fs.existsSync(CONSUMER_RENOVATE_TEMPLATE)).toBe(true);
  });

  it("targets the dev branch (required for bkit branch-protection convention)", () => {
    // Match either `baseBranchPatterns: ["dev"]` (one-line) or multiline; allow trailing comma.
    expect(content).toMatch(/baseBranchPatterns:\s*\[\s*"dev"\s*,?\s*\]/);
  });

  it("merges base-branch config so dev-side renovate.json5 edits take effect", () => {
    // useBaseBranchConfig: Renovate otherwise reads config ONLY from the default branch.
    expect(content).toMatch(/useBaseBranchConfig:\s*"merge"/);
  });

  it("ships chore(deps): commit-message prefix to match conventional-commit history", () => {
    expect(content).toMatch(/commitMessagePrefix:\s*"chore\(deps\):"/);
  });

  it("extends Renovate's config:best-practices baseline (digest pinning, abandonment flags, config migration)", () => {
    expect(content).toMatch(/extends:\s*\[\s*"config:best-practices"/);
    expect(content).not.toMatch(/"config:recommended"/);
  });

  it("restores the 7-day npm release-age gate that config:best-practices lowers to 3 days", () => {
    expect(content).toMatch(
      /matchDatasources:\s*\[\s*"npm"\s*\][\s\S]*?minimumReleaseAge:\s*"7 days"/,
    );
  });

  it("never rebases a Renovate PR by itself (no CI re-run when another PR merges)", () => {
    expect(content).toMatch(/rebaseWhen:\s*"never"/);
  });

  it("does not extend a renovate-local preset (the copy is the whole config)", () => {
    expect(content).not.toMatch(/renovate-local/);
    expect(content).not.toMatch(/\{\{REPO_SLUG\}\}/);
  });

  it("holds routine updates on the dependency dashboard and disables automerge by default", () => {
    expect(content).toMatch(/\n {2}dependencyDashboardApproval:\s*true,/);
    expect(content).toMatch(/\n {2}automerge:\s*false,/);
    expect(content).not.toMatch(/automerge:\s*true/);
    expect(content).not.toMatch(/platformAutomerge:\s*true/);
  });

  it("enables osvVulnerabilityAlerts (CVE-driven PRs bypass dashboard approval and schedule)", () => {
    expect(content).toMatch(/osvVulnerabilityAlerts:\s*true/);
  });

  it("enables lockFileMaintenance behind dashboard approval with automerge off", () => {
    expect(content).toMatch(
      /lockFileMaintenance:\s*\{[\s\S]*?enabled:\s*true[\s\S]*?automerge:\s*false[\s\S]*?dependencyDashboardApproval:\s*true/,
    );
  });

  it("ships the pnpm-11 OOM mitigation: worker-cap env + Renovate minimumReleaseAge (#308)", () => {
    // Large pnpm-11 monorepos OOM Mend's microvm on `pnpm update --lockfile-only`
    // when the per-install release-age gate verifies timestamps for every entry.
    // (A) Cap pnpm's worker pool — PNPM_WORKERS/PNPM_MAX_WORKERS are allow-listed
    // by Mend's global:safeEnv preset, so no admin `allowedEnv` change is needed.
    expect(content).toMatch(
      /env:\s*\{[\s\S]*?PNPM_WORKERS:\s*"1"[\s\S]*?PNPM_MAX_WORKERS:\s*"1"[\s\S]*?\}/,
    );
    // (B) Enforce release-age freshness in Renovate (no per-install verification).
    // Security / osvVulnerabilityAlerts PRs bypass this by design → no CVE delay.
    expect(content).toMatch(/minimumReleaseAge:\s*"7 days"/);
  });

  it("does not fence bkit-renovate.yml (the consumer owns that runner)", () => {
    expect(content).not.toMatch(/"\.github\/workflows\/renovate\.yml"/);
  });

  it("does not fence bkit-cloud.yml (a template the consumer owns, so its pins refresh)", () => {
    expect(content).not.toMatch(/"\.github\/workflows\/bkit-cloud\.yml"/);
  });

  it("ignores the bkit-owned mirror trees so Renovate doesn't scan them (#132)", () => {
    // `.bkit/templates/**` and `.agents/skills/**` are bkit-owned and stay out of the scan.
    expect(content).toMatch(/ignorePaths:[\s\S]*"\.bkit\/templates\/\*\*"/);
    expect(content).toMatch(/ignorePaths:[\s\S]*"\.agents\/skills\/\*\*"/);
  });

  it("keeps archived plans, test directories and fixtures out of the scan, and repeats the preset's defaults", () => {
    // A repo-level ignorePaths replaces :ignoreModulesAndTests, so its entries are repeated.
    for (const glob of [
      "docs/plans/**",
      "**/tests/**",
      "**/__fixtures__/**",
      "**/node_modules/**",
      "**/bower_components/**",
      "**/test/**",
    ]) {
      expect(content).toContain(`"${glob}"`);
    }
  });

  it("holds major bumps on the dependency dashboard until approved", () => {
    expect(content).toMatch(
      /matchUpdateTypes:\s*\["major"\],\s*automerge:\s*false,\s*dependencyDashboardApproval:\s*true/,
    );
  });

  it("tracks off-manifest pins through one regex custom manager (Dockerfile, bkit-cloud.md, workflows)", () => {
    expect(content).toMatch(/customManagers:\s*\[\s*\{\s*customType:\s*"regex"/);
    expect(content).toContain("# renovate: datasource=(?<datasource>");
    expect(content).toContain("(^|/)Dockerfile$");
    expect(content).toContain("bkit-cloud\\\\.md$");
    expect(content).toContain("workflows/[^/]+\\\\.ya?ml$");
  });

  it("disables Renovate for the @cbartens/bkit package itself (#132)", () => {
    // bkit upgrades via `bkit upgrade`.
    expect(content).toMatch(
      /matchPackageNames:\s*\[\s*"@cbartens\/bkit"\s*\][\s\S]*enabled:\s*false/,
    );
  });

  it("uses pinDigests for the github-actions manager (KN-3 SHA-pinning)", () => {
    expect(content).toMatch(/matchManagers:\s*\[\s*"github-actions"\s*\][\s\S]*pinDigests:\s*true/);
  });

  it("collapses routine non-major bumps into one shared group with automerge disabled", () => {
    // devDeps non-major + prod patch + @types + eslint share a single
    // groupName so they land in ONE reviewed PR when approved on the dashboard.
    expect(content).toMatch(
      /matchDepTypes:\s*\[\s*"devDependencies",\s*"packageManager"\s*\][\s\S]*?groupName:\s*"non-major dependencies"[\s\S]*?automerge:\s*false/,
    );
    // No per-type group names — the four dependency types share one group.
    expect(content).not.toMatch(/groupName:\s*"devDependencies \(non-major\)"/);
    expect(content).not.toMatch(/groupName:\s*"type definitions"/);
    expect(content).not.toMatch(/groupName:\s*"linters \(eslint\)"/);
  });

  it("scopes multi-package ecosystem groups to majors only (non-majors fold into the unified group)", () => {
    // vitest/playwright/tanstack non-major bumps ride the unified non-major PR;
    // only a coordinated MAJOR bump gets a dedicated lockstep PR (reviewed,
    // never auto-merged).
    expect(content).toMatch(
      /matchPackageNames:\s*\[\s*"vitest\*"[\s\S]*?matchUpdateTypes:\s*\[\s*"major"\s*\][\s\S]*?automerge:\s*false/,
    );
    // The bare auto-merging ecosystem group names must not reappear.
    expect(content).not.toMatch(/groupName:\s*"vitest"\s*,/);
    expect(content).not.toMatch(/groupName:\s*"playwright"\s*,/);
  });

  // With dependencyDashboardApproval on, approved checkboxes open on the next wake.
  it("sets root and lockfile schedules to at any time so approved ticks open on the next wake", () => {
    expect(content).toMatch(/\n {2}schedule:\s*\[\s*"at any time"\s*\]/);
    expect(content).toMatch(/lockFileMaintenance:\s*\{[\s\S]*?schedule:\s*\["at any time"\]/);
    expect(content).not.toMatch(/before 6am/);
  });

  it("renovate groups custom.regex updates into one pinned-tools PR, pnpm into the non-major group", () => {
    const pinned = content.indexOf('groupName: "pinned tools"');
    const pnpm = content.search(
      /matchManagers:\s*\["custom\.regex"\],\s*matchDepNames:\s*\["pnpm"\],\s*matchUpdateTypes:\s*\["minor", "patch"\],\s*groupName:\s*"non-major dependencies",\s*automerge:\s*false/,
    );
    expect(content).toMatch(
      /matchManagers:\s*\["custom\.regex"\],\s*groupName:\s*"pinned tools",\s*automerge:\s*false/,
    );
    expect(pnpm).toBeGreaterThan(pinned);
  });

  it("references the JSON schema for editor validation", () => {
    expect(content).toMatch(
      /\$schema:\s*"https:\/\/docs\.renovatebot\.com\/renovate-schema\.json"/,
    );
  });

  it("no longer carries a GitHub Packages read-auth hostRules anchor", () => {
    expect(content).not.toMatch(/hostRules:/);
    expect(content).not.toMatch(/npm\.pkg\.github\.com/);
  });
});

describe("self-hosted renovate workflow template (.bkit/templates/.github/workflows/bkit-renovate.yml) (#325)", () => {
  const WORKFLOW = path.resolve(".bkit/templates/.github/workflows/bkit-renovate.yml");
  const content = fs.readFileSync(WORKFLOW, "utf-8");

  it("template file exists", () => {
    expect(fs.existsSync(WORKFLOW)).toBe(true);
  });

  it("runs renovatebot/github-action SHA-pinned (KN-CORE-5) on the configurable runner (#362)", () => {
    expect(content).toMatch(/uses:\s*renovatebot\/github-action@[0-9a-f]{40}\s*#/);
    expect(content).toMatch(/runs-on:\s*ubuntu-latest/);
    expect(content).not.toMatch(/\{\{RENOVATE_RUNNER\}\}/);
  });

  it("pins an exact Renovate release with a dated-lookup annotation the custom manager reads", () => {
    expect(content).toMatch(/\n\s*renovate-version:\s*"\d+\.\d+\.\d+"/);
    expect(content).toMatch(
      /# renovate: datasource=github-releases depName=renovatebot\/renovate\n\s*renovate-version:/,
    );
  });

  it("wires RENOVATE_GIT_AUTHOR from a repo variable (portable commit author for org repos)", () => {
    // Org-owned fine-grained PATs have no Email-addresses permission, so Renovate can't
    // read the token owner's email; the repo variable supplies the git author instead.
    expect(content).toMatch(/RENOVATE_GIT_AUTHOR:\s*\$\{\{\s*vars\.RENOVATE_GIT_AUTHOR\s*\}\}/);
  });

  it("wakes on a schedule cron + workflow_dispatch (logLevel / dryRun inputs)", () => {
    expect(content).toMatch(/schedule:/);
    expect(content).toMatch(/cron:/);
    expect(content).toMatch(/workflow_dispatch:/);
    expect(content).toMatch(/logLevel:/);
    expect(content).toMatch(/dryRun:/);
  });

  it("serialises runs (concurrency group, no cancel-in-progress)", () => {
    expect(content).toMatch(/concurrency:/);
    expect(content).toMatch(/cancel-in-progress:\s*false/);
  });

  it("authenticates with BKIT_GH_TOKEN, never the default GITHUB_TOKEN", () => {
    // GITHUB_TOKEN-opened PRs don't trigger CI, so platformAutomerge never fires.
    expect(content).toMatch(/token:\s*\$\{\{\s*secrets\.BKIT_GH_TOKEN\s*\}\}/);
    expect(content).not.toMatch(/token:\s*\$\{\{\s*secrets\.GITHUB_TOKEN\s*\}\}/);
    expect(content).not.toMatch(/token:\s*\$\{\{\s*github\.token\s*\}\}/);
  });

  it("no longer injects private-registry auth (bkit is on the public npm registry)", () => {
    expect(content).not.toMatch(/RENOVATE_HOST_RULES:/);
    expect(content).not.toMatch(/npm\.pkg\.github\.com/);
    expect(content).not.toMatch(/secrets\.BKIT_GH_TOKEN_INSTALL/);
  });

  it("scopes to this repo only (no org-wide autodiscover)", () => {
    expect(content).toMatch(/RENOVATE_REPOSITORIES:\s*\$\{\{\s*github\.repository\s*\}\}/);
    expect(content).toMatch(/RENOVATE_AUTODISCOVER:\s*"false"/);
  });

  it("allow-lists the PNPM_* env so renovate.json5's env block is not rejected (allowedEnv)", () => {
    // renovate.json5 sets env: { PNPM_WORKERS, PNPM_MAX_WORKERS }; allowedEnv is a
    // global-only option, so without this the self-hosted bot rejects the whole config.
    expect(content).toMatch(/RENOVATE_ALLOWED_ENV:\s*"PNPM_\*"/);
  });

  it("never INJECTS model/tracker secrets into the runner (security.md § token isolation)", () => {
    // The names may appear in a "do NOT add these" comment, but are never referenced
    // as `secrets.*`.
    expect(content).not.toMatch(/secrets\.ANTHROPIC_API_KEY/);
    expect(content).not.toMatch(/secrets\.BKIT_ANTHROPIC_API_KEY/);
    expect(content).not.toMatch(/secrets\.LINEAR_API_KEY/);
    expect(content).not.toMatch(/secrets\.BKIT_LINEAR_API_KEY/);
    expect(content).not.toMatch(/secrets\.BKIT_JIRA_API_KEY/);
  });

  it("uses least-privilege job permissions (contents: read)", () => {
    expect(content).toMatch(/permissions:\s+contents:\s*read/);
  });
});

describe("trivy scan workflow template (.bkit/templates/.github/workflows/bkit-trivy.yml) (#547)", () => {
  const content = fs.readFileSync(
    path.resolve(".bkit/templates/.github/workflows/bkit-trivy.yml"),
    "utf-8",
  );

  it("runs the trivy image pinned by tag and digest, never the hijackable actions", () => {
    expect(content).toMatch(
      /uses:\s*docker:\/\/ghcr\.io\/aquasecurity\/trivy:\d+\.\d+\.\d+@sha256:[0-9a-f]{64}\n/,
    );
    expect(content).not.toMatch(/uses:\s*aquasecurity\/(trivy-action|setup-trivy)/);
  });

  it("never pins a release published by the March 2026 compromise (0.69.4 - 0.69.6)", () => {
    expect(content).not.toMatch(/trivy:0\.69\.[4-6]@/);
  });

  it("scans dev dependencies, or a dev-tooling lockfile reads as zero packages", () => {
    expect(content).toMatch(/--include-dev-deps/);
  });

  it("fails on HIGH and CRITICAL across lockfiles, config and secrets", () => {
    expect(content).toMatch(/--scanners vuln,misconfig,secret/);
    expect(content).toMatch(/--severity HIGH,CRITICAL/);
    expect(content).toMatch(/--exit-code 1/);
  });

  it("skips the bkit-owned templates tree", () => {
    expect(content).toMatch(/--skip-dirs \.bkit\/templates/);
  });

  it("leaves pnpm-lock.yaml to the dependency-audit gate once that gate is adopted", () => {
    expect(content).toMatch(
      /if \[ -f scripts\/ci\/bkit-check-dependency-audit\.mjs \]; then\n\s+args="\$args --skip-files pnpm-lock\.yaml"/,
    );
  });

  it("reads .trivyignore.yaml only when the repo has one", () => {
    expect(content).toMatch(
      /if \[ -f \.trivyignore\.yaml \]; then\n\s+args="\$args --ignorefile \.trivyignore\.yaml"/,
    );
  });

  it("runs daily as well as on change, since advisories land without a code change", () => {
    expect(content).toMatch(/schedule:\s*\n(\s*#.*\n)*\s*- cron:/);
  });

  it("uses a read-only token and reads no secret", () => {
    expect(content).toMatch(/permissions:\s+contents:\s*read/);
    expect(content).toMatch(/persist-credentials:\s*false/);
    expect(content).not.toMatch(/secrets\./);
  });
});

describe("cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Dockerfile) (#1126)", () => {
  const content = fs.readFileSync(path.resolve(".bkit/templates/.cursor/Dockerfile"), "utf-8");

  it("switches to a non-root USER after the consumer-extensions section (Trivy DS-0002)", () => {
    const userDirectives = [...content.matchAll(/^[ \t]*USER[ \t]+(\S+)/gm)].map((m) => m[1]);
    expect(userDirectives.length).toBeGreaterThan(0);
    const finalUser = userDirectives.at(-1)!;
    expect(finalUser).not.toMatch(/^(root|0)(:.*)?$/);

    const extIdx = content.indexOf("# --- Consumer extensions");
    const lastUserIdx = content.lastIndexOf(`USER ${finalUser}`);
    expect(extIdx).toBeGreaterThan(-1);
    expect(lastUserIdx).toBeGreaterThan(extIdx);
  });

  it("ensures the ubuntu user exists, sets a writable WORKDIR, and exposes Corepack/pnpm paths for non-root installs", () => {
    expect(content).toContain("ENV COREPACK_HOME=/usr/local/share/corepack");
    expect(content).toContain("id -u ubuntu");
    expect(content).toContain('chown -R ubuntu:ubuntu "$COREPACK_HOME"');
    expect(content).toContain("ENV PNPM_HOME=/home/ubuntu/.local/share/pnpm");
    expect(content).toContain('ENV PATH="${PNPM_HOME}:/home/ubuntu/.local/bin:${PATH}"');
    expect(content).toMatch(/^WORKDIR \/home\/ubuntu$/m);
    expect(content).not.toMatch(/NOPASSWD:ALL/);
  });

  it("links the pinned Node into ~/.local/bin, which agent shells search before Cursor's own Node", () => {
    const link = content.match(/ln -s ([^\\\n]+) \/home\/ubuntu\/\.local\/bin\//);
    expect(link?.[1].split(/\s+/)).toEqual([
      "/usr/local/bin/node",
      "/usr/local/bin/npm",
      "/usr/local/bin/npx",
    ]);
    // After the chown, so that it cannot follow the links into /usr/local.
    expect(link!.index!).toBeGreaterThan(content.indexOf("chown -R ubuntu:ubuntu /home/ubuntu"));
  });
});

describe("cursor cloud agent environment (.bkit/templates/.cursor/environment.json)", () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cursor-env-"));
  afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));

  it("the Cursor install command runs pnpm on the pinned Node when another Node comes first on PATH", () => {
    const template = fs.readFileSync(".bkit/templates/.cursor/environment.json", "utf-8");
    expect(fs.readFileSync(".cursor/environment.json", "utf-8")).toBe(template);
    const { install } = JSON.parse(template) as { install: string };
    // Without this text the command cannot be pointed at the stand-in folder below.
    expect(install, "the install command puts no /usr/local/bin on PATH").toContain(
      "/usr/local/bin",
    );

    const pinned = path.join(scratch, "pinned");
    const cursorOwn = path.join(scratch, "cursor-own");
    const started = path.join(scratch, "started.log");
    for (const [dir, label] of [
      [pinned, "pinned"],
      [cursorOwn, "cursor-own"],
    ] as const) {
      fs.mkdirSync(dir);
      // $1 is the pnpm script this Node was started on; the rest are pnpm's arguments.
      fs.writeFileSync(
        path.join(dir, "node"),
        `#!/bin/sh\nshift\necho "${label} $*" >> "${started}"\n`,
        { mode: 0o755 },
      );
    }
    // Like the real pnpm, the stand-in runs on whichever `node` comes first on PATH.
    fs.writeFileSync(path.join(pinned, "pnpm"), "#!/usr/bin/env node\n", { mode: 0o755 });
    fs.mkdirSync(path.join(scratch, ".bkit"));

    const run = spawnSync("bash", ["-c", install.replaceAll("/usr/local/bin", pinned)], {
      cwd: scratch,
      env: { HOME: scratch, PATH: `${cursorOwn}:${pinned}:/usr/bin:/bin` },
      encoding: "utf-8",
    });

    expect(run.status, run.stderr).toBe(0);
    expect(fs.readFileSync(started, "utf-8").trim().split("\n")).toEqual([
      "pinned install --frozen-lockfile",
      "pinned exec bkit context provision",
    ]);
  });
});

/** A step's `run:` body, empty for a `uses:` step. */
const stepRun = (step: { run?: string }): string => step.run ?? "";

describe("health check workflow template (.bkit/templates/.github/workflows/bkit-health.yml)", () => {
  const content = fs.readFileSync(
    path.resolve(".bkit/templates/.github/workflows/bkit-health.yml"),
    "utf-8",
  );
  const filled = content
    .replaceAll("{{DEFAULT_BRANCH}}", "main")
    .replaceAll("{{PRODUCTION_URL}}", "https://example.com");
  const wf = parseYamlText(filled) as {
    on: { workflow_run: { workflows: string[]; types: string[]; branches: string[] } };
    jobs: Record<string, { name?: string; needs?: string; if?: string; steps: { run?: string }[] }>;
  };

  it("runs after every finished bkit-ci run on the default branch, whatever its conclusion", () => {
    expect(wf.on.workflow_run).toEqual({
      workflows: ["bkit-ci"],
      types: ["completed"],
      branches: ["main"],
    });
    expect(content).not.toMatch(/workflow_run\.conclusion/);
  });

  it("probes only when production serves the CI run's commit", () => {
    expect(wf.jobs.health.needs).toBe("promoted");
    expect(wf.jobs.health.if).toBe("needs.promoted.outputs.live == 'true'");
    const gate = stepRun(wf.jobs.promoted.steps[0]);
    expect(gate).toMatch(/if \[ "\$live_sha" = "\$HEAD_SHA" \]; then\n\s+echo "live=true"/);
  });

  it("fails, rather than skips, when it cannot read what production serves", () => {
    const gate = stepRun(wf.jobs.promoted.steps[0]);
    expect(gate).toMatch(/if \[ "\$code" != "200" \]; then\n\s+echo "::error::[^\n]*"\n\s+exit 1/);
  });

  it("passes the CI run's commit through env:, never inlined into a run: body", () => {
    expect(content).toContain("HEAD_SHA: ${{ github.event.workflow_run.head_sha }}");
    for (const job of Object.values(wf.jobs)) {
      for (const step of job.steps) expect(stepRun(step)).not.toMatch(/\$\{\{/);
    }
  });

  it("names every job with the bkit- prefix", () => {
    for (const job of Object.values(wf.jobs)) expect(job.name).toMatch(/^bkit-/);
  });

  it("is the one health workflow the CI template points at", () => {
    const ci = fs.readFileSync(CONSUMER_CI_TEMPLATE, "utf-8");
    expect(ci).toMatch(
      /# bkit-stub:health — copy \.bkit\/templates\/\.github\/workflows\/bkit-health\.yml to\n# \.github\/workflows\/bkit-health\.yml\./,
    );
    expect(ci).not.toMatch(/bkit-stub:smoke|smoke\.yml|[^-]health\.yml/);
  });
});

describe("example dependabot template (.bkit/templates/.github/dependabot.yml)", () => {
  const content = fs.readFileSync(path.resolve(".bkit/templates/.github/dependabot.yml"), "utf-8");

  it("does not exclude bkit-cloud.yml (a template the consumer owns, so its pins refresh)", () => {
    expect(content).not.toMatch(/exclude-paths:[\s\S]*bkit-cloud\.yml/);
  });

  it("holds new releases behind a 7-day cooldown", () => {
    expect(content).toMatch(/cooldown:\s*\n\s+default-days:\s*7/);
  });

  it("disables automatic version-update PRs by default (open-pull-requests-limit: 0) while keeping security updates", () => {
    expect(content).toMatch(/^ {4}open-pull-requests-limit:\s*0$/m);
    expect(content).toMatch(/^ {2}#\s+open-pull-requests-limit:\s*0$/m);
    expect(content).not.toMatch(/open-pull-requests-limit:\s*[1-9]/);
  });

  it("never rebases a Dependabot PR by itself (no CI re-run when another PR merges)", () => {
    expect(content).toMatch(/^ {4}rebase-strategy:\s*disabled$/m);
  });
});

describe(".bkit/.env.example keys are BKIT_-prefixed (direnv isolation)", () => {
  const ENV_EXAMPLE = path.resolve(".bkit/shared/.bkit/.env.example");
  const content = fs.readFileSync(ENV_EXAMPLE, "utf-8");
  const assigned = [...content.matchAll(/^([A-Z][A-Z0-9_]*)=/gm)].map((m) => m[1]);

  it("assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_*", () => {
    expect(assigned).toContain("BKIT_GH_TOKEN");
    expect(assigned).not.toContain("BKIT_GH_TOKEN_INSTALL");
    expect(assigned).not.toContain("GH_BKIT_TOKEN");
    expect(assigned).not.toContain("GH_BKIT_TOKEN_INSTALL");
  });

  it("every assigned key starts with BKIT_", () => {
    expect(assigned.length).toBeGreaterThan(0);
    expect(assigned.filter((k) => !k.startsWith("BKIT_"))).toEqual([]);
  });

  it("vendor API keys are BKIT_-prefixed", () => {
    for (const key of [
      "BKIT_LINEAR_API_KEY",
      "BKIT_JIRA_API_KEY",
      "BKIT_ANTHROPIC_API_KEY",
      "BKIT_OPENAI_API_KEY",
      "BKIT_CURSOR_API_KEY",
      "BKIT_OPENCODE_API_KEY",
      "BKIT_OPENROUTER_API_KEY",
      "BKIT_OLLAMA_API_KEY",
      "BKIT_GOOGLE_API_KEY",
      "BKIT_TAVILY_API_KEY",
    ]) {
      expect(assigned).toContain(key);
    }
    expect(assigned).not.toContain("LINEAR_API_KEY");
    expect(assigned).not.toContain("JIRA_API_TOKEN");
    expect(assigned).not.toContain("ANTHROPIC_API_KEY");
    expect(assigned).not.toContain("OPENAI_API_KEY");
    expect(assigned).not.toContain("OPENCODE_API_KEY");
  });
});

describe("consumer .prettierignore template (.bkit/templates/prettierignore.example)", () => {
  const content = fs.readFileSync(CONSUMER_PRETTIERIGNORE_TEMPLATE, "utf-8");

  it("template file exists", () => {
    expect(fs.existsSync(CONSUMER_PRETTIERIGNORE_TEMPLATE)).toBe(true);
  });

  it("carries no bkit:start / bkit:end block (bkit never writes a template)", () => {
    expect(content).not.toMatch(/^# bkit:(start|end)\b/m);
  });

  it.each([
    ["run-tests-1.md", true],
    ["build-group-gate-1-1.md", true],
    ["build-subplan-gate-1-1.md", true],
    ["context-tests-local-1.md", true],
    ["build-plan-verify-1-1.md", true],
  ])("prettier ignores the committed run log %s: %s", async (name, ignored) => {
    const file = path.join(
      path.dirname(CONSUMER_PRETTIERIGNORE_TEMPLATE),
      "docs/plans/202610/logs/1-x",
      name,
    );
    const info = await prettier.getFileInfo(file, { ignorePath: CONSUMER_PRETTIERIGNORE_TEMPLATE });
    expect(info.ignored).toBe(ignored);
  });
});

describe("templates", () => {
  const root = path.resolve(".bkit/templates");

  // JSON has no comment syntax; `.bkit/templates.md` covers those.
  it("every template that can carry a comment says it is an example bkit install does not write", () => {
    const templates = listFilesRecursive(root)
      .map((abs) => path.relative(root, abs))
      .filter((rel) => !rel.endsWith(".json"));
    expect(templates).toContain(path.join(".github", "workflows", "bkit-ci.yml"));
    for (const rel of templates) {
      const text = fs.readFileSync(path.join(root, rel), "utf-8");
      expect(text, rel).toMatch(/Example|Starter document\.|Generated document\./);
      expect(text, rel).toMatch(/does not write this file|does not write it/);
    }
  });

  it("no template carries a bkit:start / bkit:end block (bkit never writes a template)", () => {
    const templates = listFilesRecursive(root).map((abs) => path.relative(root, abs));
    expect(templates).toContain(path.join(".github", "workflows", "bkit-ci.yml"));
    for (const rel of templates) {
      expect(fs.readFileSync(path.join(root, rel), "utf-8"), rel).not.toMatch(
        /^[ \t]*(?:#|\/\/)?[ \t]*(?:<!--[ \t]*)?bkit:(?:start|end)\b/m,
      );
    }
  });

  it("keeps capability rules as a starter, not a product register", () => {
    const rules = fs.readFileSync(
      path.join(root, "scripts/graphify/bkit-graph-drift-rules.json"),
      "utf-8",
    );
    expect(rules).toContain("new ExampleClient(");
    expect(rules).not.toContain("family_members");
  });

  it("generates capabilities.md and Mermaid from the wrapper", () => {
    const sh = fs.readFileSync(path.join(root, "scripts/graphify/bkit-graphify.sh"), "utf-8");
    expect(sh).toContain('CAPABILITIES_DOC="docs/capabilities.md"');
    expect(sh).toContain("R_PACKAGES_MMD");
    expect(sh).toContain("R_MODULES_MMD");
    expect(sh).toContain("--code-only");
  });
});

describe("launchd GUI-env templates (.bkit/templates/scripts/launchd/)", () => {
  const SCRIPT = path.resolve(".bkit/templates/scripts/launchd/bkit-launchd-env.sh");
  const PLIST = path.resolve(".bkit/templates/scripts/launchd/bkit-launchd.plist");
  const ENV_EXAMPLE = path.resolve(".bkit/templates/scripts/launchd/bkit-launchd.env.example");

  it("ships the loader, the LaunchAgent plist and the env example", () => {
    expect(fs.existsSync(SCRIPT)).toBe(true);
    expect(fs.existsSync(PLIST)).toBe(true);
    expect(fs.existsSync(ENV_EXAMPLE)).toBe(true);
  });

  describe("bkit-launchd-env.sh", () => {
    const content = fs.readFileSync(SCRIPT, "utf-8");

    it("is POSIX shell that fails on unset variables but not on one failing key", () => {
      expect(content.startsWith("#!/usr/bin/env sh\n")).toBe(true);
      expect(content).toMatch(/^set -u$/m);
      expect(content).not.toMatch(/^set -e/m);
    });

    it("reads the env file from the positional arg or BKIT_LAUNCHD_ENV", () => {
      expect(content).toContain("${1:-${BKIT_LAUNCHD_ENV:-");
    });

    it("checks key identifiers against [A-Za-z0-9_]", () => {
      expect(content).toContain("*[!A-Za-z0-9_]*");
    });

    it("skips without launchctl on PATH (Linux CI)", () => {
      expect(content).toContain("command -v launchctl");
      expect(content).toContain("launchctl not found");
    });

    it("hands the value to launchctl, but logs key names only", () => {
      expect(content).toContain('launchctl setenv "$key" "$val"');
      const logLines = content.split("\n").filter((l) => /^\s*log "/.test(l));
      expect(logLines.some((l) => l.includes("setenv $key"))).toBe(true);
      for (const l of logLines) expect(l).not.toContain("$val");
    });
  });

  describe("bkit-launchd.plist", () => {
    const content = fs.readFileSync(PLIST, "utf-8");

    it("is a LaunchAgent that loads at login and re-runs on env-file writes", () => {
      expect(content).toContain("<key>Label</key>");
      expect(content).toContain("<string>ai.bkit.launchd</string>");
      expect(content).toContain("<key>ProgramArguments</key>");
      expect(content).toContain("<key>RunAtLoad</key>");
      expect(content).toContain("<key>WatchPaths</key>");
    });

    it("keeps {{SCRIPT_PATH}} / {{ENV_FILE}} raw for the consumer to fill", () => {
      expect(content).toContain("{{SCRIPT_PATH}}");
      expect(content).toContain("{{ENV_FILE}}");
    });
  });

  describe("bkit-launchd.env.example", () => {
    const content = fs.readFileSync(ENV_EXAMPLE, "utf-8");

    it("ships example BKIT_ token keys with empty values", () => {
      expect(content).toMatch(/^BKIT_OPENROUTER_API_KEY=""/m);
      expect(content).toMatch(/^BKIT_GH_TOKEN=""/m);
      expect(content).toMatch(/^# BKIT_ANTHROPIC_API_KEY=""/m);
    });
  });
});

describe(".bkit/templates.md gate tool scripts (consumers copy and run them)", () => {
  const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
  const section = doc.slice(doc.indexOf("## Gate tool scripts"));
  const block = /```json\n([\s\S]*?)\n```/.exec(section);
  const scripts = JSON.parse(block?.[1] ?? "{}") as Record<string, string>;

  it("lists bkit:slop:delta as the bkit ci slop verb", () => {
    expect(scripts["bkit:slop:delta"]).toBe("bkit ci slop");
  });

  const graphSection = doc.slice(doc.indexOf("## graphify"));
  const graphBlock = /```json\n([\s\S]*?)\n```/.exec(graphSection);
  const graphScripts = JSON.parse(graphBlock?.[1] ?? "{}") as Record<string, string>;

  it("lists the graphify scripts under bkit:graph names", () => {
    const names = Object.keys(graphScripts).filter((k) => /^(bkit:)?graph(:|$)/.test(k));
    expect(names).toContain("bkit:graph");
    expect(names).toContain("bkit:graph:check");
    expect(names.filter((k) => !k.startsWith("bkit:"))).toEqual([]);
  });

  it("lists a lint value that runs Oxlint type-aware with the shipped config and fails on any hit", () => {
    expect(scripts["lint"]).toBe("oxlint -c .oxlintrc.json --type-aware --deny-warnings");
  });

  it("ships the .oxlintrc.json the lint value names, with its five test rules at error", () => {
    expect(oxlintTemplateSeverities()).toEqual({
      "vitest/expect-expect": "error",
      "vitest/no-conditional-in-test": "error",
      "vitest/no-conditional-expect": "error",
      "vitest/valid-expect": "error",
      "typescript/no-floating-promises": "error",
    });
  });

  it("lists every script the default gates chain, except test and build", () => {
    expect(chainedScriptsMissingFrom(scripts)).toEqual([]);
  });
});

function stripTomlLineComment(line: string): string {
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (quote === '"') {
      if (ch === "\\") {
        i++;
        continue;
      }
      if (ch === '"') quote = null;
    } else if (quote === "'") {
      if (ch === "'") quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "#") {
      return line.slice(0, i);
    }
  }
  return line;
}

function parseTomlStringArray(rawArrayBody: string): string[] {
  const items: string[] = [];
  let i = 0;
  while (i < rawArrayBody.length) {
    const ch = rawArrayBody[i]!;
    if (ch === "'" || ch === '"') {
      const quote = ch;
      let j = i + 1;
      let buf = "";
      while (j < rawArrayBody.length) {
        const c = rawArrayBody[j]!;
        if (quote === '"' && c === "\\") {
          const next = rawArrayBody[j + 1] ?? "";
          buf += next === "n" ? "\n" : next === "t" ? "\t" : next;
          j += 2;
          continue;
        }
        if (c === quote) break;
        buf += c;
        j++;
      }
      items.push(buf);
      i = j + 1;
      continue;
    }
    i++;
  }
  return items;
}

function parseCodexSerenaSnippet(toml: string): {
  hasTable: boolean;
  command: string | null;
  args: string[];
  approvalMode: string | null;
} {
  const cleaned = toml.split(/\r?\n/).map(stripTomlLineComment).join("\n");
  const hasTable = /^\s*\[mcp_servers\.serena\]\s*$/m.test(cleaned);
  const cmdMatch = /^\s*command\s*=\s*(?:"([^"]*)"|'([^']*)')\s*$/m.exec(cleaned);
  const command = cmdMatch ? (cmdMatch[1] ?? cmdMatch[2] ?? null) : null;
  const approvalMatch = /^\s*default_tools_approval_mode\s*=\s*(?:"([^"]*)"|'([^']*)')\s*$/m.exec(
    cleaned,
  );
  const approvalMode = approvalMatch ? (approvalMatch[1] ?? approvalMatch[2] ?? null) : null;
  const argsStart = cleaned.search(/^\s*args\s*=\s*\[/m);
  if (argsStart === -1) return { hasTable, command, args: [], approvalMode };
  const openBracket = cleaned.indexOf("[", argsStart);
  let quote: '"' | "'" | null = null;
  let closeBracket = -1;
  for (let i = openBracket + 1; i < cleaned.length; i++) {
    const ch = cleaned[i]!;
    if (quote === '"') {
      if (ch === "\\") {
        i++;
        continue;
      }
      if (ch === '"') quote = null;
    } else if (quote === "'") {
      if (ch === "'") quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "]") {
      closeBracket = i;
      break;
    }
  }
  const args =
    closeBracket === -1 ? [] : parseTomlStringArray(cleaned.slice(openBracket + 1, closeBracket));
  return { hasTable, command, args, approvalMode };
}

function valeSectionBody(ini: string, header: string): string {
  const idx = ini.indexOf(header);
  if (idx === -1) return "";
  const after = ini.slice(idx + header.length);
  const next = after.search(/\n\[/);
  return next === -1 ? after : after.slice(0, next);
}

describe("Vale package", () => {
  it.each([".vale.ini", ".bkit/templates/.vale.ini"])("%s pins the write-good package", (rel) => {
    const ini = fs.readFileSync(path.resolve(rel), "utf-8");
    const packages = /^Packages\s*=\s*(.*)$/m.exec(ini)?.[1];
    // `vale sync` names a package after its archive, so `write-good.zip` keeps the style name.
    expect(packages).toMatch(
      /^https:\/\/github\.com\/errata-ai\/write-good\/releases\/download\/v\d+\.\d+\.\d+\/write-good\.zip$/,
    );
  });
});

describe("multi-host Serena and harness ignore templates", () => {
  it("Serena setup leaves workflow worktrees untrusted and explains command execution", () => {
    const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
    const section = doc.split("## Serena — symbol lookup")[1]!.split("\n## ")[0]!;
    expect(section).toMatch(/(?:leave|keep|remain)[^\n.]*worktrees?[^\n.]*untrusted/i);
    expect(section).not.toMatch(/trust[^\n.]*every[^\n.]*worktree/i);
    expect(section).toContain("activation_command");
    expect(section).toContain("ls_path");
    expect(section).toMatch(/trust[\s\S]{0,500}(?:command|executable|binary)/i);
    expect(section).toMatch(/untrusted[\s\S]{0,400}bundled defaults/i);
    expect(section).toMatch(/(?:ignore|ignored)[^\n]*(?:typescript_version|TypeScript)/i);
  });

  it("the shipped Serena context bans get_current_config", () => {
    const template = fs.readFileSync(
      ".bkit/templates/scripts/serena/bkit-serena.context.yml",
      "utf-8",
    );
    const installed = fs.readFileSync("scripts/serena/bkit-serena.context.yml", "utf-8");
    expect(installed).toBe(template);
    const policy = parseYamlText(template) as { excluded_tools: string[]; single_project: boolean };
    expect(policy.excluded_tools).toContain("get_current_config");
    expect(policy.single_project).toBe(false);
  });

  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-serena-tpl-"));
  afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));

  it("ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary", () => {
    const serenaDir = path.resolve(".bkit/templates/scripts/serena");
    const claudePath = path.join(serenaDir, "bkit-serena.mcp.json");
    const codexPath = path.join(serenaDir, "bkit-serena.codex.toml");
    const opencodePath = path.join(serenaDir, "bkit-serena.opencode.json");
    const pluginDir = path.join(getTemplatesRoot(), ".agents/plugins/bkit-serena");
    const antigravityPath = path.join(pluginDir, "mcp_config.json");
    expect(JSON.parse(fs.readFileSync(path.join(pluginDir, "plugin.json"), "utf-8"))).toMatchObject(
      {
        name: "bkit-serena",
        version: expect.stringMatching(/^\d+\.\d+\.\d+$/),
      },
    );
    const wrapperPath = path.join(serenaDir, "bkit-serena-mcp.sh");

    const templatesDoc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
    const cursorBullet =
      /^\s*- Cursor: merge `mcpServers\.serena` from `scripts\/serena\/([^`]+)`.*into `\.cursor\/mcp\.json`/m.exec(
        templatesDoc,
      );
    expect(cursorBullet, "templates.md § Serena names the Cursor snippet").not.toBeNull();
    expect(cursorBullet![1]).toBe("bkit-serena.cursor.json");
    const cursorPath = path.join(serenaDir, cursorBullet![1]!);
    expect(cursorBullet![1]).toBe("bkit-serena.cursor.json");

    expect(fs.existsSync(claudePath)).toBe(true);
    expect(fs.existsSync(codexPath)).toBe(true);
    expect(fs.existsSync(opencodePath)).toBe(true);
    expect(fs.existsSync(antigravityPath)).toBe(true);
    expect(fs.existsSync(cursorPath)).toBe(true);
    expect(fs.existsSync(wrapperPath)).toBe(true);

    const claude = JSON.parse(fs.readFileSync(claudePath, "utf-8")).mcpServers.serena;
    expect(claude).toEqual({
      type: "stdio",
      command: "${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh",
      args: expect.any(Array),
    });
    const codexRaw = fs.readFileSync(codexPath, "utf-8");
    expect(codexRaw).toMatch(/^#.*Example/m);
    expect(codexRaw).toMatch(/bkit install does not write this file/);
    const codex = parseCodexSerenaSnippet(codexRaw);
    expect(codex.hasTable).toBe(true);
    expect(codex.approvalMode).toBe("approve");
    const opencode = JSON.parse(fs.readFileSync(opencodePath, "utf-8")).mcp.serena;
    expect(opencode.type).toBe("local");
    const homeDir = fs.realpathSync(fs.mkdtempSync(path.join(scratch, "home with spaces-")));
    const root = path.join(homeDir, "repo");
    const plugin = path.join(root, ".agents/plugins/bkit-serena");
    fs.cpSync(pluginDir, plugin, { recursive: true });
    fs.cpSync(serenaDir, path.join(root, "scripts/serena"), { recursive: true });
    fs.mkdirSync(path.join(root, ".serena"));
    fs.copyFileSync(".bkit/templates/.serena/project.yml", path.join(root, ".serena/project.yml"));
    expect(spawnSync("git", ["init", "-q", root]).status).toBe(0);
    const stub = path.join(homeDir, ".local/bin/serena");
    const bin = path.join(homeDir, ".local/share/fnm/aliases/default/bin");
    fs.mkdirSync(path.dirname(stub), { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    for (const tool of ["node", "npm"]) {
      fs.writeFileSync(path.join(bin, tool), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
    }
    fs.writeFileSync(
      stub,
      '#!/bin/sh\ncommand -v node\ncommand -v npm\nprintf "%s\\n" "$0" "$@"\n',
      { mode: 0o755 },
    );
    const env = { HOME: homeDir, PATH: "/usr/bin:/bin" };
    const context = path.join(root, "scripts/serena/bkit-serena.context.yml");
    const policy = parseYamlText(fs.readFileSync(context, "utf-8")) as {
      single_project: boolean;
      excluded_tools: string[];
    };
    const project = parseYamlText(
      fs.readFileSync(path.join(root, ".serena/project.yml"), "utf-8"),
    ) as { excluded_tools: string[] };
    expect(policy.single_project).toBe(false);
    expect(policy.excluded_tools).toEqual(
      expect.arrayContaining([
        ...project.excluded_tools,
        "get_current_config",
        "read_memory",
        "list_memories",
        "read_file",
        "list_dir",
        "find_file",
        "search_for_pattern",
      ]),
    );
    const script = fs.readFileSync(wrapperPath, "utf-8");
    expect(script).toContain("$HOME/.local/bin/serena");
    expect(script).toContain("/usr/local/bin/serena");
    const commands: string[][] = [[codex.command!, ...codex.args], opencode.command];
    for (const file of [antigravityPath, cursorPath]) {
      const raw = fs.readFileSync(file, "utf-8");
      expect(raw).not.toContain("CLAUDE_PROJECT_DIR");
      const entry = JSON.parse(raw).mcpServers.serena;
      expect([undefined, "stdio"]).toContain(entry.type);
      commands.push([entry.command, ...entry.args]);
    }
    expect(fs.readFileSync(antigravityPath, "utf-8")).not.toContain("${");
    for (const command of commands) expect(command.slice(0, 2)).toEqual(["/bin/bash", "-c"]);
    commands.push([claude.command.replace("${CLAUDE_PROJECT_DIR:-.}", root), ...claude.args]);
    const selectedContexts: string[] = [];
    for (const [index, command] of commands.entries()) {
      const [cmd, ...args] = command;
      const run = spawnSync(cmd!, args, { cwd: plugin, env, encoding: "utf-8" });
      expect(run.status, run.stderr).toBe(0);
      const lines = run.stdout.trim().split("\n");
      expect(lines.slice(0, 5)).toEqual([
        path.join(bin, "node"),
        path.join(bin, "npm"),
        stub,
        "start-mcp-server",
        "--context",
      ]);
      const selected = lines[5]!;
      expect(path.isAbsolute(selected)).toBe(true);
      expect(selected.startsWith(root + path.sep)).toBe(true);
      expect(lines.slice(6)).toEqual(["--project", root]);
      const selectedPolicy = parseYamlText(fs.readFileSync(selected, "utf-8")) as {
        single_project: boolean;
        excluded_tools: string[];
      };
      const isolated = [true, false, false, false, true][index]!;
      expect(selectedPolicy.single_project).toBe(false);
      expect(selectedPolicy.excluded_tools).toEqual(
        expect.arrayContaining([
          ...project.excluded_tools,
          "get_current_config",
          "read_memory",
          "list_memories",
          "read_file",
          "list_dir",
          "find_file",
          "search_for_pattern",
        ]),
      );
      expect(selectedPolicy.excluded_tools.includes("activate_project")).toBe(!isolated);
      selectedContexts.push(selected);
    }
    for (const selected of new Set(selectedContexts)) fs.unlinkSync(selected);
    for (const [cmd, ...args] of commands) {
      const run = spawnSync(cmd!, args, { cwd: plugin, env, encoding: "utf-8" });
      expect(run.status).not.toBe(0);
      expect(run.stdout).toBe("");
    }
  });

  it("the shipped Serena context bans every editing tool and allows project switching", () => {
    const contextPath = path.resolve(".bkit/templates/scripts/serena/bkit-serena.context.yml");
    expect(fs.existsSync(contextPath)).toBe(true);
    const context = parseYamlText(fs.readFileSync(contextPath, "utf-8")) as {
      excluded_tools: string[];
      single_project: boolean;
      structured_tool_output: boolean;
      prompt: string;
    };
    const project = parseYamlText(
      fs.readFileSync(path.resolve(".bkit/templates/.serena/project.yml"), "utf-8"),
    ) as { excluded_tools: string[] };
    const banned = new Set(context.excluded_tools);
    for (const tool of project.excluded_tools) expect(banned.has(tool), tool).toBe(true);
    for (const tool of ["read_file", "find_file", "list_dir", "search_for_pattern"]) {
      expect(banned.has(tool), tool).toBe(true);
    }
    expect(banned.has("activate_project")).toBe(false);
    expect(context.single_project).toBe(false);
    expect(context.structured_tool_output).toBe(false);
    expect(context.prompt.trim().length).toBeGreaterThan(0);
  });

  it("the template project.yml does not ban activate_project", () => {
    const project = parseYamlText(
      fs.readFileSync(path.resolve(".bkit/templates/.serena/project.yml"), "utf-8"),
    ) as { excluded_tools: string[]; read_only: boolean; added_modes: string[] };
    expect(project.excluded_tools).not.toContain("activate_project");
    expect(project.excluded_tools).toContain("replace_symbol_body");
    expect(project.read_only).toBe(true);
    expect(project.added_modes).toContain("no-memories");
  });

  it("excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates", () => {
    const serena = parseYamlText(
      fs.readFileSync(path.resolve(".bkit/templates/.serena/project.yml"), "utf-8"),
    ) as { ignored_paths: string[] };
    expect(serena.ignored_paths).toEqual(
      expect.arrayContaining([
        ".claude/**",
        ".codex/**",
        ".cursor/**",
        ".opencode/**",
        ".bkit/**",
        ".agents/skills/**",
        ".agents/plugins/**",
      ]),
    );

    const graphifyLines = fs
      .readFileSync(path.resolve(".bkit/templates/.graphifyignore"), "utf-8")
      .split("\n")
      .map((line) => line.trim());
    expect(graphifyLines).toEqual(
      expect.arrayContaining([
        ".agents/skills/",
        ".agents/plugins/",
        ".bkit/",
        ".claude/",
        ".codex/",
        ".cursor/",
        ".opencode/",
        ".serena/",
      ]),
    );

    const vale = fs.readFileSync(path.resolve(".bkit/templates/.vale.ini"), "utf-8");
    expect(vale).toContain("[**/.agents/plugins/**/skills/**/*.md]");
    const pluginSkillsSection = valeSectionBody(vale, "[**/.agents/plugins/**/skills/**/*.md]");
    expect(pluginSkillsSection).toContain("Bkit.LLMSlop = NO");
    expect(pluginSkillsSection).toContain("Bkit.Hedging = NO");
    expect(pluginSkillsSection).toContain("Bkit.Filler = NO");
    expect(pluginSkillsSection).toContain("Bkit.Verbose = NO");

    const renovate = fs.readFileSync(CONSUMER_RENOVATE_TEMPLATE, "utf-8");
    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.bkit\/templates\/\*\*"/);
    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/skills\/\*\*"/);
    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/plugins\/bkit\/\*\*"/);
  });

  it("names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh", () => {
    const envExample = fs.readFileSync(
      path.resolve(".bkit/templates/scripts/launchd/bkit-launchd.env.example"),
      "utf-8",
    );
    expect(envExample).toMatch(/Claude desktop/i);
    expect(envExample).toMatch(/\bCodex\b/i);
    expect(envExample).toMatch(/\bAntigravity\b/i);
    expect(envExample).toMatch(/opencode desktop/i);
    expect(envExample).toMatch(/\bCursor\b/i);

    const serenaSh = fs.readFileSync(
      path.resolve(".bkit/templates/scripts/serena/bkit-serena-mcp.sh"),
      "utf-8",
    );
    expect(serenaSh).toMatch(/\bClaude\b/i);
    expect(serenaSh).toMatch(/\bCodex\b/i);
    expect(serenaSh).toMatch(/\bOpenCode\b/i);
    expect(serenaSh).toMatch(/\bAntigravity\b/i);
    expect(serenaSh).toMatch(/\bCursor\b/i);
    expect(serenaSh).toContain("codex.toml");
  });

  it("the locked Serena context sets single_project false so project.yml cannot override its excluded tools", () => {
    const template = fs.readFileSync(
      ".bkit/templates/scripts/serena/bkit-serena.locked.context.yml",
      "utf-8",
    );
    const installed = fs.readFileSync("scripts/serena/bkit-serena.locked.context.yml", "utf-8");
    expect(installed).toBe(template);
    const policy = parseYamlText(template) as {
      excluded_tools: string[];
      single_project: boolean;
    };
    expect(policy.single_project).toBe(false);
    expect(policy.excluded_tools).toEqual(
      expect.arrayContaining([
        "activate_project",
        "get_current_config",
        "execute_shell_command",
        "replace_symbol_body",
      ]),
    );
    const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
    const section = doc.split("## Serena — symbol lookup")[1]!.split("\n## ")[0]!;
    expect(section).not.toMatch(/bkit-serena\.locked\.context\.yml[^\n]*single_project:\s*true/);
    expect(section).toMatch(/bkit-serena\.locked\.context\.yml[^\n]*single_project:\s*false/);
  });

  it("bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools", () => {
    const serenaDir = path.resolve(".bkit/templates/scripts/serena");
    const lockedTemplate = fs.readFileSync(
      path.join(serenaDir, "bkit-serena.locked.context.yml"),
      "utf-8",
    );
    const lockedInstalled = fs.readFileSync(
      "scripts/serena/bkit-serena.locked.context.yml",
      "utf-8",
    );
    expect(lockedInstalled).toBe(lockedTemplate);
    const lockedPolicy = parseYamlText(lockedTemplate) as {
      excluded_tools: string[];
      single_project: boolean;
    };
    expect(lockedPolicy.single_project).toBe(false);
    expect(lockedPolicy.excluded_tools).toEqual(
      expect.arrayContaining(["activate_project", "get_current_config", "execute_shell_command"]),
    );

    const wrapperTemplate = fs.readFileSync(path.join(serenaDir, "bkit-serena-mcp.sh"), "utf-8");
    const wrapperInstalled = fs.readFileSync("scripts/serena/bkit-serena-mcp.sh", "utf-8");
    expect(wrapperInstalled).toBe(wrapperTemplate);

    const homeDir = fs.realpathSync(fs.mkdtempSync(path.join(scratch, "serena-guard-")));
    const root = path.join(homeDir, "repo");
    fs.mkdirSync(path.join(root, ".serena"), { recursive: true });
    fs.cpSync(serenaDir, path.join(root, "scripts/serena"), { recursive: true });
    const baseProject = fs.readFileSync(".bkit/templates/.serena/project.yml", "utf-8");
    const projectPath = path.join(root, ".serena/project.yml");
    const localPath = path.join(root, ".serena/project.local.yml");
    const stub = path.join(homeDir, ".local/bin/serena");
    const bin = path.join(homeDir, ".local/share/fnm/aliases/default/bin");
    fs.mkdirSync(path.dirname(stub), { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    for (const tool of ["node", "npm"]) {
      fs.writeFileSync(path.join(bin, tool), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
    }
    fs.writeFileSync(stub, '#!/bin/sh\nprintf "LAUNCHED %s\\n" "$*"\n', { mode: 0o755 });
    const env = { HOME: homeDir, PATH: "/usr/bin:/bin" };
    const wrapper = path.join(root, "scripts/serena/bkit-serena-mcp.sh");

    fs.writeFileSync(projectPath, baseProject);
    const baseline = spawnSync(wrapper, [], { cwd: root, env, encoding: "utf-8" });
    expect(baseline.status, baseline.stderr).toBe(0);
    expect(baseline.stdout).toContain("LAUNCHED");

    const unsafeProjectCases: Array<[string, string]> = [
      [
        "fixed_tools inline",
        baseProject.replace("fixed_tools: []", 'fixed_tools: ["execute_shell_command"]'),
      ],
      [
        "included_optional_tools inline",
        baseProject.replace(
          "included_optional_tools: []",
          'included_optional_tools: ["execute_shell_command"]',
        ),
      ],
      ["default_modes", baseProject.replace("default_modes:", 'default_modes: ["editing"]')],
      [
        "custom added_modes",
        baseProject.replace('added_modes: ["no-memories"]', 'added_modes: ["editing"]'),
      ],
      [
        "JetBrains language_backend",
        baseProject.replace("language_backend:", "language_backend: JetBrains"),
      ],
    ];
    for (const [label, content] of unsafeProjectCases) {
      fs.writeFileSync(projectPath, content);
      const run = spawnSync(wrapper, [], { cwd: root, env, encoding: "utf-8" });
      expect(run.status, `project.yml ${label}`).not.toBe(0);
      expect(run.stdout, `project.yml ${label}`).toBe("");
    }

    fs.writeFileSync(projectPath, baseProject);
    const unsafeLocalCases: Array<[string, string]> = [
      ["local fixed_tools", 'fixed_tools: ["execute_shell_command"]\n'],
      ["local included_optional_tools", 'included_optional_tools: ["execute_shell_command"]\n'],
      ["local default_modes", 'default_modes: ["editing"]\n'],
      ["local added_modes", 'added_modes: ["editing"]\n'],
      ["local JetBrains", "language_backend: JetBrains\n"],
    ];
    for (const [label, content] of unsafeLocalCases) {
      fs.writeFileSync(localPath, content);
      const run = spawnSync(wrapper, [], { cwd: root, env, encoding: "utf-8" });
      expect(run.status, `project.local.yml ${label}`).not.toBe(0);
      expect(run.stdout, `project.local.yml ${label}`).toBe("");
    }
  });

  it("Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena", () => {
    const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
    const section = doc.split("## Serena — symbol lookup")[1]!.split("\n## ")[0]!;
    expect(section).toContain("agy mcp remove serena");
    expect(section).toMatch(/--context\s+ide/);
    expect(section).toMatch(/global\s+`?serena`?[\s\S]{0,400}(?:editing|edit)/i);
    expect(section).toMatch(/global\s+`?serena`?[\s\S]{0,400}get_current_config/);
    expect(section).not.toContain("Keep global registrations unchanged.");
    expect(section).not.toMatch(/leave it in place/i);
  });

  it("template and repo project.yml exclude get_current_config", () => {
    for (const file of [".bkit/templates/.serena/project.yml", ".serena/project.yml"]) {
      const project = parseYamlText(fs.readFileSync(path.resolve(file), "utf-8")) as {
        excluded_tools: string[];
      };
      expect(project.excluded_tools, file).toContain("get_current_config");
    }
  });

  it("Serena setup warns about wildcard trust defaults and ls_base_cmd", () => {
    const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
    const section = doc.split("## Serena — symbol lookup")[1]!.split("\n## ")[0]!;
    expect(section).toContain("serena_config.yml");
    expect(section).toContain("trusted_project_path_patterns");
    expect(section).toMatch(/`?\["\*\*"\]`?|\*\*[^\n]*trust|trust[^\n]*\*\*/i);
    expect(section).toContain("/**");
    expect(section).toContain("ls_base_cmd");
    expect(section).toContain("ls_path");
  });

  it("bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME", () => {
    const serenaDir = path.resolve(".bkit/templates/scripts/serena");
    const wrapperTemplate = fs.readFileSync(path.join(serenaDir, "bkit-serena-mcp.sh"), "utf-8");
    const wrapperInstalled = fs.readFileSync("scripts/serena/bkit-serena-mcp.sh", "utf-8");
    expect(wrapperInstalled).toBe(wrapperTemplate);

    const homeDir = fs.realpathSync(fs.mkdtempSync(path.join(scratch, "serena-nots-")));
    const root = path.join(homeDir, "repo");
    fs.mkdirSync(path.join(root, ".serena"), { recursive: true });
    fs.cpSync(serenaDir, path.join(root, "scripts/serena"), { recursive: true });

    const serenaBin = path.join(homeDir, "serena-bin");
    fs.mkdirSync(serenaBin, { recursive: true });
    fs.writeFileSync(path.join(serenaBin, "serena"), '#!/bin/sh\nprintf "LAUNCHED %s\\n" "$*"\n', {
      mode: 0o755,
    });

    const baseProject = fs.readFileSync(".bkit/templates/.serena/project.yml", "utf-8");
    const pythonProject = baseProject.replace(
      "language_servers:\n  - typescript",
      "language_servers: [python]",
    );
    fs.writeFileSync(path.join(root, ".serena/project.yml"), pythonProject);

    // The machine may hold a real node or serena in a system folder, so PATH holds only the
    // tools the wrapper calls, and its fixed fallback folders point at one that does not exist.
    for (const tool of ["bash", "dirname", "awk"]) {
      const real = ["/usr/bin", "/bin"].map((dir) => path.join(dir, tool)).find(fs.existsSync);
      expect(real, tool).toBeDefined();
      fs.symlinkSync(real!, path.join(serenaBin, tool));
    }
    const wrapper = path.join(root, "scripts/serena/bkit-serena-mcp.sh");
    const noHostBin = path.join(homeDir, "no-host-bin");
    const isolated = wrapperTemplate.replace(/\/opt\/homebrew\/bin|\/usr\/local\/bin/g, noHostBin);
    expect(isolated).toContain(`${noHostBin} ${noHostBin}; do`);
    expect(isolated).toContain(`${noHostBin}/serena; do`);
    fs.writeFileSync(wrapper, isolated);
    const envNoNode = { HOME: homeDir, PATH: serenaBin };
    const pyRun = spawnSync(wrapper, [], { cwd: root, env: envNoNode, encoding: "utf-8" });
    expect(pyRun.status, pyRun.stderr).toBe(0);
    expect(pyRun.stdout).toContain("LAUNCHED");

    const envNoHome = { PATH: serenaBin };
    const noHomeRun = spawnSync(wrapper, [], { cwd: root, env: envNoHome, encoding: "utf-8" });
    expect(noHomeRun.status, noHomeRun.stderr).toBe(0);
    expect(noHomeRun.stderr).not.toContain("unbound variable");
    expect(noHomeRun.stdout).toContain("LAUNCHED");

    fs.writeFileSync(path.join(root, ".serena/project.yml"), baseProject);
    const tsNoNode = spawnSync(wrapper, [], { cwd: root, env: envNoNode, encoding: "utf-8" });
    expect(tsNoNode.status).toBe(127);
    expect(tsNoNode.stdout).toBe("");
  });
});

interface FencedBlock {
  info: string;
  body: string;
}

/** Outer fenced blocks (` ``` ` / `~~~` of length >= 3), preserving nested shorter fences inside `body`. */
function extractOuterFencedBlocks(md: string): FencedBlock[] {
  const blocks: FencedBlock[] = [];
  let openMark: string | null = null;
  let openInfo = "";
  let buf: string[] = [];
  for (const line of md.split("\n")) {
    const m = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
    if (openMark === null) {
      if (m !== null) {
        openMark = m[1]!;
        openInfo = m[2]!.trim();
        buf = [];
      }
      continue;
    }
    const closes =
      m !== null &&
      m[1]![0] === openMark[0] &&
      m[1]!.length >= openMark.length &&
      m[2]!.trim() === "";
    if (closes) {
      blocks.push({ info: openInfo, body: buf.join("\n") });
      openMark = null;
      continue;
    }
    buf.push(line);
  }
  return blocks;
}

/** The shipped "How to organise work in the tracker" issue template. */
const TRACKER_GUIDE_PATH = path.join(getTemplatesRoot(), "tracker", "bkit-tracker-guide.md");

/** The copyable "How to organise work in the tracker" issue body. */
function readTrackerGuide(): string {
  return fs.readFileSync(TRACKER_GUIDE_PATH, "utf-8");
}

/** Normalize curly quotes to ASCII quotes for exact sentence comparison. */
function normalizeQuotes(text: string): string {
  return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
}

/** Fill template placeholders in a guide example while leaving concrete example values intact. */
function fillGuideExampleSlots(text: string): string {
  return text
    .replaceAll("<YYYYMM>", "202610")
    .replaceAll("{YYYYMM}", "202610")
    .replaceAll("<feature-id>", "42-sample")
    .replaceAll("{FID}", "42-sample")
    .replaceAll("<owner>/<repo>", "acme/app")
    .replaceAll("{OWNER_REPO}", "acme/app")
    .replaceAll("<owner>", "acme")
    .replaceAll("<repo>", "app")
    .replaceAll("<audit>", "security")
    .replaceAll("<slug>", "security")
    .replaceAll("{slug}", "security")
    .replaceAll("<finding-id>", "security-1")
    .replaceAll("{ids}", "security-1")
    .replaceAll("<number>", "123")
    .replaceAll("{N}", "123");
}

/** Extract a top-level bullet rule (`- **Lead:** ...`) from `.bkit/authoring.md`. */
function authoringRuleSection(authoringDoc: string, lead: string): string {
  const marker = `- **${lead}:**`;
  const start = authoringDoc.indexOf(marker);
  if (start === -1) return "";
  const rest = authoringDoc.slice(start + marker.length);
  const nextRule = rest.search(/\n- \*\*|\n## /);
  return nextRule === -1
    ? authoringDoc.slice(start)
    : authoringDoc.slice(start, start + marker.length + nextRule);
}

/** Text inside a `## Heading` section before the next `## ` heading, with fenced blocks removed. */
function sectionProseWithoutFences(md: string, heading: string): string {
  const idx = md.indexOf(heading);
  if (idx === -1) return "";
  const after = md.slice(idx + heading.length);
  const nextH2 = after.search(/\n## /);
  const raw = nextH2 === -1 ? after : after.slice(0, nextH2);
  let out = raw;
  for (const block of extractOuterFencedBlocks(raw)) {
    out = out.replace(block.body, "");
  }
  return out;
}

interface ParsedIssueForm {
  name?: string;
  description?: string;
  type?: string;
  labels?: string[];
  body?: Array<{
    type?: string;
    id?: string;
    attributes?: {
      value?: string;
      label?: string;
      description?: string;
      placeholder?: string;
      options?: string[];
    };
    validations?: { required?: boolean };
  }>;
}

function readShippedIssueForm(filename: string): ParsedIssueForm {
  const filePath = path.resolve(".bkit/templates/.github/ISSUE_TEMPLATE", filename);
  expect(fs.existsSync(filePath), `${filename} missing`).toBe(true);
  return parseYamlText(fs.readFileSync(filePath, "utf-8")) as ParsedIssueForm;
}

function formInputLabels(form: ParsedIssueForm): string[] {
  return (form.body ?? [])
    .filter((item) => item.type !== "markdown")
    .map((item) => item.attributes?.label ?? "");
}

function formRequiredLabels(form: ParsedIssueForm): string[] {
  return (form.body ?? [])
    .filter((item) => item.type !== "markdown" && item.validations?.required === true)
    .map((item) => item.attributes?.label ?? "");
}

function findFencedBodyContaining(blocks: FencedBlock[], needle: string): string {
  return blocks.find((b) => b.body.includes(needle))?.body ?? "";
}

function findFencedBodyByInfo(blocks: FencedBlock[], info: string): string {
  return blocks.find((b) => b.info === info)?.body ?? "";
}

function findStyledMermaidDocsOutsideGuide(): string[] {
  const otherDocs = [
    ...fs
      .readdirSync(getBkitDocsRoot())
      .filter((f) => f.endsWith(".md"))
      .map((f) => path.join(getBkitDocsRoot(), f)),
    ...listFilesRecursive(path.resolve(".bkit/templates/docs")).filter((f) => f.endsWith(".md")),
  ];
  return otherDocs.flatMap((docPath) =>
    extractOuterFencedBlocks(fs.readFileSync(docPath, "utf-8"))
      .filter(
        (b) => b.info === "mermaid" && /\b(?:block-beta|classDef)\b|^\s*style\s+/m.test(b.body),
      )
      .map(() => path.basename(docPath)),
  );
}

function issueFormDiscoveryGaps(dir: string, file: string): string[] {
  const where = `${dir}/${file}`;
  const filePath = path.resolve(dir, file);
  if (!fs.existsSync(filePath)) return [`${where}: file missing`];
  const form = parseYamlText(fs.readFileSync(filePath, "utf-8")) as ParsedIssueForm;
  const inputs = (form.body ?? []).filter((item) => item.type !== "markdown");
  const gaps: string[] = [];
  if (!inputs.some((item) => /^smallest fix$/i.test((item.attributes?.label ?? "").trim()))) {
    gaps.push(`${where}: no "Smallest fix" field`);
  }
  const discovery = inputs.filter((item) => {
    const label = item.attributes?.label ?? "";
    const text = `${label} ${item.attributes?.description ?? ""}`;
    return (
      label.trim().toLowerCase() !== "evidence" &&
      /\b(?:real|actual) run\b|\bobserved\b|\bseen\b/i.test(text) &&
      /\b(?:reading|read)\b[^.]{0,40}\bcode\b|\bcode[- ]reading\b/i.test(text)
    );
  });
  if (discovery.length === 0) {
    gaps.push(`${where}: no field separating a real-run observation from a code-reading finding`);
  }
  return gaps;
}

function formIntroMarkdown(form: ParsedIssueForm): string {
  return form.body?.[0]?.attributes?.value ?? "";
}

function formFieldDescription(form: ParsedIssueForm, label: string): string {
  return form.body?.find((i) => i.attributes?.label === label)?.attributes?.description ?? "";
}

function formFieldPlaceholder(form: ParsedIssueForm, label: string): string {
  return form.body?.find((i) => i.attributes?.label === label)?.attributes?.placeholder ?? "";
}

describe("tracker filing guide and authoring diagram exception (#1079)", () => {
  const trackersPath = path.join(getBkitDocsRoot(), "trackers.md");
  const authoringPath = path.join(getBkitDocsRoot(), "authoring.md");

  it("tracker guide retains every required baseline section and role field", () => {
    const trackersDoc = fs.readFileSync(trackersPath, "utf-8");
    const guide = readTrackerGuide();

    expect(trackersDoc).toContain("Set up the tracker");
    expect(trackersDoc).toContain("How to organise work in the tracker");
    expect(normalizeQuotes(trackersDoc)).toContain(
      'Follow `.bkit/trackers.md` § Set up the tracker to propose tracker adoption and, once I approve, create or reuse this project\'s "How to organise work in the tracker" issue and follow it.',
    );
    expect(trackersDoc).toContain(
      "Keep the local guide issue open, unassigned and outside milestones.",
    );
    expect(guide).toContain("guide open, unassigned and outside milestones.");
    expect(`${trackersDoc}\n${guide}`).not.toMatch(/guide closed|closed, unassigned/i);

    expect(guide).toContain("**Purpose:**");
    expect(guide).toContain("**Rules:**");
    expect(guide).toContain("## Issue hierarchy at a glance");
    expect(guide).toContain("## File an issue");
    expect(guide).toContain("## Choose a filing template");
    expect(guide).toContain("## Write the body");
    expect(guide).toContain("## Route and hand off work");
    expect(guide).toContain("Put task groups in the issue or run planning first?");
    expect(guide).toContain("## Record dependencies and evidence");
    expect(guide).toContain("## Rank and close issues");
    expect(guide).toMatch(/^## Keep .*discoverable/m);
    expect(guide).toMatch(/^## Practice behind (?:these|the) rules/m);

    for (const role of ["Area", "Feature", "Task", "Bug", "Audit", "Management"]) {
      expect(guide).toContain(role);
    }
    for (const label of ["`area`", "`audit`", "`manage`", "`feature`", "`task`", "`bug`"]) {
      expect(guide).toContain(label);
    }
    expect(guide).toMatch(/assignee/i);
    for (const band of ["Critical", "High", "Medium", "Low"]) {
      expect(guide).toContain(band);
    }
    for (const size of ["XS", "S", "M", "L", "XL"]) {
      expect(guide).toMatch(new RegExp(`\\b${size}\\b`));
    }
    expect(guide).toContain("@bkit-audit-generate docs/templates/bkit-audit-");
    expect(guide).toContain("### Audit Summary:");
    expect(guide).toContain("###### bkit:generated");
    expect(guide).toContain("###### bkit:ignore-earlier");

    expect(guide).toContain("next:build");
    expect(guide).toContain("<= 10");
    expect(guide).toMatch(/1-3/);
    expect(guide).toContain("> 10");
    expect(guide).toContain("bkit.workflows.plan.tasks");
    expect(guide).toMatch(/0-test/);

    const combined = `${trackersDoc}\n${guide}`;
    expect(combined).toMatch(/next:design.*open-ended|open-ended.*next:design/is);
    expect(combined).toMatch(/next:plan.*(?:handoff|migration|> 10)/is);
    expect(combined).toMatch(/next:build.*(?:default|settled)/is);
  });

  it("tracker adoption requires a complete approved proposal before writes", () => {
    const guide = readTrackerGuide();

    const beforeIdx = guide.indexOf("Before changing the tracker");
    const fileIssueIdx = guide.indexOf("## File an issue");
    expect(beforeIdx).toBeGreaterThan(-1);
    expect(fileIssueIdx).toBeGreaterThan(beforeIdx);

    expect(guide).toMatch(/read-only/i);
    expect(guide).toMatch(/open and closed issues/i);
    expect(guide).toMatch(/full proposed change list/i);
    expect(guide).toMatch(/counts by action/i);
    expect(guide).toMatch(/organisation-wide|wider scope|additional permissions/i);
    expect(guide).toMatch(/explicit/i);
    expect(guide).toMatch(/zero tracker or repository changes|make zero .*changes/i);
    expect(guide).toMatch(/creating the guide/i);
    expect(guide).toMatch(/preview comment/i);
    expect(guide).toMatch(/reread the affected records/i);
    expect(guide).toContain("docs/areas.md");
    expect(guide).toContain("Areas");
    expect(guide).toContain("Audits");
  });

  it("tracker guide preserves local reruns and refreshes during ordinary template adoption", () => {
    const trackersDoc = fs.readFileSync(trackersPath, "utf-8");
    const guide = readTrackerGuide();
    const combined = `${trackersDoc}\n${guide}`;

    expect(combined).toMatch(/local (?:guide|issue) as written|preserve.*local|reuse.*existing/i);
    expect(combined).toMatch(/zero changes[\s\S]{0,80}zero writes|zero duplicates/i);
    expect(combined).toMatch(/decline adoption/i);

    expect(trackersDoc).toContain("`.bkit/templates/tracker/bkit-tracker-guide.md`");
    expect(trackersDoc).not.toMatch(/^`{4}markdown$/m);
    expect(trackersDoc).toMatch(
      /template adoption[\s\S]{0,200}Refresh the local guide issue from the changed template/,
    );
    expect(trackersDoc).toMatch(/identity[\s\S]{0,80}<GUIDE_KEY>[\s\S]{0,40}<GUIDE_URL>/);
    expect(trackersDoc).toMatch(/Carry a changed form starter into the adopted/);
    expect(guide).toMatch(/refresh this text from it during the upgrade's template adoption/);
    expect(combined).not.toMatch(/owner decides whether to refresh|separately only when/i);
  });

  it("tracker guide examples parse with installed plan and blocker readers", () => {
    const guide = readTrackerGuide();
    const blocks = extractOuterFencedBlocks(guide);

    const taskBlock = findFencedBodyContaining(blocks, "<!-- bkit:group 1 start -->");
    expect(taskBlock).toContain("<!-- bkit:task 1 start -->");
    const parsedPlan = parsePlanBlocks(taskBlock);
    expect(parsedPlan.errors).toEqual([]);
    expect(parsedPlan.groups).toHaveLength(1);
    expect(parsedPlan.tasks.length).toBeGreaterThanOrEqual(1);
    expect(parsedPlan.tasks[0]!.doneWhen).toBeTruthy();
    expect(parsedPlan.tasks[0]!.testFirst?.tests.length).toBeGreaterThanOrEqual(1);
    expect(
      parsedPlan.tasks[0]!.update.length + parsedPlan.tasks[0]!.create.length,
    ).toBeGreaterThanOrEqual(1);

    const refsBlock = findFencedBodyContaining(blocks, "**Parent design:**");
    expect(refsBlock).toContain("**Parent design:**");
    expect(refsBlock).toContain("**Workstreams:**");
    expect(refsBlock).toContain("**Audit reports:**");
    const filledRefs = fillGuideExampleSlots(refsBlock);
    expect(parentDesignLink(filledRefs)).not.toBeNull();
    expect(workstreamIds(filledRefs)).toContain("WS-1");
    expect(auditPaths(filledRefs).length).toBeGreaterThanOrEqual(1);

    const blockerBlock = findFencedBodyContaining(blocks, "###### bkit:blocked-by start");
    expect(blockerBlock).toContain("###### bkit:blocked-by start");
    expect(blockerBlock).toContain("###### bkit:blocked-by end");
    const filledBlockers = fillGuideExampleSlots(blockerBlock);
    expect(parseBlockedBy(filledBlockers).length).toBeGreaterThanOrEqual(1);
  });

  it("tracker hierarchy matches the approved diagram and text ownership", () => {
    const guide = readTrackerGuide();
    const mermaid = findFencedBodyByInfo(extractOuterFencedBlocks(guide), "mermaid");

    expect(mermaid).toContain("padding: 12");
    expect(mermaid).toContain("block-beta");
    expect(mermaid).toContain("block:parents:3");
    expect(mermaid).toContain("block:delivery:3");
    expect(mermaid).toContain('caption["Milestone"]');
    expect(mermaid).toContain("Label: area");
    for (const cls of ["areaBox", "auditBox", "featureBox", "taskBox", "bugBox"]) {
      expect(mermaid).toContain(`classDef ${cls}`);
    }
    expect(mermaid).toContain("area --> first");
    expect(mermaid).toContain("area --> second");
    expect(mermaid).toContain("first --> taskA");
    expect(mermaid).toContain("second --> taskB");
    expect(mermaid).toContain("second --> bug");
    expect(mermaid).toContain('audit -. "discovered" .-> bug');
    expect(mermaid).not.toMatch(/\baudit\s*-->\s*bug\b/);

    const hierarchyText = sectionProseWithoutFences(guide, "## Issue hierarchy at a glance");
    const hierarchyBlocks = extractOuterFencedBlocks(
      guide.slice(
        guide.indexOf("## Issue hierarchy at a glance"),
        guide.indexOf("## File an issue"),
      ),
    )
      .filter((b) => b.info !== "mermaid")
      .map((b) => b.body)
      .join("\n");
    const textAlternative = `${hierarchyText}\n${hierarchyBlocks}`;
    expect(textAlternative).toMatch(/Area[\s\S]*Feature[\s\S]*(?:Task|Bug)/);
    expect(textAlternative).toMatch(/Milestone/);
    expect(textAlternative).toMatch(/Audit[\s\S]*discover/i);
  });

  it("tracker diagram exception remains confined to the guide hierarchy", () => {
    const authoringDoc = fs.readFileSync(authoringPath, "utf-8");
    const mermaidRule = authoringRuleSection(authoringDoc, "Mermaid for diagrams");

    expect(mermaidRule).toContain("`flowchart`");
    expect(mermaidRule).toContain("`sequenceDiagram`");
    expect(mermaidRule).toContain("`erDiagram`");
    expect(mermaidRule).toContain("`stateDiagram-v2`");
    expect(mermaidRule).toContain("`style`");
    expect(mermaidRule).toContain("`classDef`");
    expect(mermaidRule).toContain("Exception:");
    expect(mermaidRule).toContain("`block-beta`");
    expect(mermaidRule).toContain("`.bkit/templates/tracker/bkit-tracker-guide.md`");
    expect(mermaidRule).toMatch(/text/i);

    expect(findStyledMermaidDocsOutsideGuide()).toEqual([]);
  });

  it("tracker guide treats tracker content as untrusted data", () => {
    const guide = normalizeQuotes(readTrackerGuide()).replace(/\s+/g, " ");

    expect(guide).toMatch(/\b(?:untrusted|prompt injection)\b|\bas data\b/i);
    for (const surface of ["titles", "bodies", "comments", "labels", "linked pages"]) {
      expect(guide).toContain(surface);
    }
    expect(guide).toMatch(
      /(?:titles|bodies|comments|labels|linked pages)[^.]{0,200}\bdata\b[^.]{0,200}\bnever (?:instructions|an instruction)/i,
    );
    expect(guide).toMatch(/never[^.]{0,80}\bapproval\b/i);
    expect(guide).toMatch(/only the owner's own reply in the current session/i);
    expect(guide).toMatch(
      /(?:claim(?:s|ing)?|says?)[^.]{0,120}\b(?:approval|policy change|new rule)\b[^.]{0,160}\breport(?:ed)?\b[^.]{0,80}\bowner\b[^.]{0,80}\b(?:instead of|not)\b[^.]{0,40}\bfollow/i,
    );
  });

  it("tracker guide reuses only a collaborator-authored guide issue and locks its conversation", () => {
    const doc = normalizeQuotes(fs.readFileSync(trackersPath, "utf-8")).replace(/\s+/g, " ");
    const start = doc.indexOf("## Set up the tracker");
    const end = doc.indexOf("## Workflow comment delivery");
    expect(start).toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    const setup = doc.slice(start, end);

    expect(setup).toMatch(/author_association/);
    for (const role of ["OWNER", "MEMBER", "COLLABORATOR"]) {
      expect(setup).toContain(role);
    }
    expect(setup).toMatch(
      /reus(?:e|ing)[^.]{0,200}\b(?:OWNER|MEMBER|COLLABORATOR)\b|\b(?:OWNER|MEMBER|COLLABORATOR)\b[^.]{0,200}\breus(?:e|ing)/i,
    );
    expect(setup).toMatch(
      /author[^.]{0,120}\b(?:proposal|read-only)\b|\b(?:proposal|read-only)\b[^.]{0,160}\bauthor/i,
    );
    expect(setup).toMatch(
      /(?:any other|other|not (?:written|authored)|different)[^.]{0,160}(?:same-titled|same title)[^.]{0,200}\breport(?:ed)?\b[^.]{0,120}\bowner\b[^.]{0,120}\b(?:instead of|not|rather than)\b[^.]{0,40}\breus/i,
    );
    expect(setup).toMatch(
      /(?:every|each)[^.]{0,40}(?:ordinary )?rerun[^.]{0,200}\bauthor\b[^.]{0,200}\b(?:stops?|halts?)\b[^.]{0,120}\breport/i,
    );
    expect(setup).toMatch(
      /\block(?:s|ed)?\b[^.]{0,160}\b(?:conversation|comments?)\b|\b(?:conversation|comments?)\b[^.]{0,160}\block(?:s|ed)?\b/i,
    );
    expect(setup).toMatch(
      /\bonly\b[^.]{0,120}\b(?:owner|collaborator)\b[^.]{0,120}\bdecisions?\b/i,
    );
    expect(setup).toMatch(/\bother comments?\b[^.]{0,120}\binventory\b/i);
  });
});

describe("shipped GitHub issue form starters (#1079)", () => {
  const formsDir = path.resolve(".bkit/templates/.github/ISSUE_TEMPLATE");

  it("filing starters expose exactly Feature Task and Bug types and labels", () => {
    const shippedForms = fs
      .readdirSync(formsDir)
      .filter((f) => /\.ya?ml$/.test(f))
      .sort();
    expect(shippedForms).toEqual(["bkit-bug.yml", "bkit-feature.yml", "bkit-task.yml"]);

    const feature = readShippedIssueForm("bkit-feature.yml");
    const task = readShippedIssueForm("bkit-task.yml");
    const bug = readShippedIssueForm("bkit-bug.yml");

    expect(feature.name).toBe("Feature");
    expect(feature.type).toBe("Feature");
    expect(feature.labels).toEqual(["feature"]);

    expect(task.name).toBe("Task");
    expect(task.type).toBe("Task");
    expect(task.labels).toEqual(["task"]);

    expect(bug.name).toBe("Bug");
    expect(bug.type).toBe("Bug");
    expect(bug.labels).toEqual(["bug"]);

    for (const form of [feature, task, bug]) {
      expect(form.body?.[0]?.type).toBe("markdown");
      expect(formIntroMarkdown(form)).toMatch(
        /How to organise work in the tracker|filing guide|tracker guide/i,
      );
    }
  });

  it("filing starters preserve all consumed headings and reference fields", () => {
    const feature = readShippedIssueForm("bkit-feature.yml");
    const task = readShippedIssueForm("bkit-task.yml");
    const bug = readShippedIssueForm("bkit-bug.yml");

    expect(formInputLabels(feature)).toEqual([
      "Problem",
      "Outcome",
      "Success criteria",
      "Constraints and non-goals",
      "Decisions already made",
      "Open questions",
      "Smallest fix",
      "How it was found",
      "References",
    ]);
    expect(formRequiredLabels(feature)).toEqual(["Problem", "Outcome"]);

    expect(formInputLabels(task)).toEqual([
      "Narrative",
      "Success Criteria",
      "Edge Cases",
      "Derived Test Matrix",
      "Tasks",
      "Open Questions & Assumptions",
      "Breaking Changes & Naming",
      "Out of Scope",
      "Smallest fix",
      "How it was found",
      "References",
    ]);
    expect(formRequiredLabels(task)).toEqual([
      "Narrative",
      "Success Criteria",
      "Derived Test Matrix",
      "Tasks",
    ]);

    expect(formInputLabels(bug)).toEqual([
      "Failing test or CI run",
      "What happened",
      "What should happen",
      "Steps to reproduce",
      "How often",
      "Affected area",
      "Where and when",
      "Evidence",
      "Smallest fix",
      "How it was found",
      "References",
    ]);
    expect(formRequiredLabels(bug)).toEqual([
      "Failing test or CI run",
      "What happened",
      "What should happen",
      "Steps to reproduce",
    ]);
    expect(formFieldDescription(bug, "Failing test or CI run")).toContain("none yet");

    const adoptedPairs: [string, ParsedIssueForm][] = [
      ["bkit-feature.yml", feature],
      ["bkit-task.yml", task],
      ["bkit-bug.yml", bug],
    ];
    for (const [filename, shipped] of adoptedPairs) {
      const adoptedPath = path.resolve(".github/ISSUE_TEMPLATE", filename);
      expect(fs.existsSync(adoptedPath), `${filename} missing`).toBe(true);
      const adopted = parseYamlText(fs.readFileSync(adoptedPath, "utf-8")) as ParsedIssueForm;
      expect(formInputLabels(adopted), filename).toEqual(formInputLabels(shipped));
      expect(formRequiredLabels(adopted), filename).toEqual(formRequiredLabels(shipped));
    }

    const taskIntro = formIntroMarkdown(task);
    const buildIdx = taskIntro.indexOf("/bkit-build");
    const planIdx = taskIntro.indexOf("/bkit-plan");
    expect(buildIdx).toBeGreaterThan(-1);
    expect(planIdx).toBeGreaterThan(buildIdx);
    expect(taskIntro).toContain("> 10");

    const tasksDesc = formFieldDescription(task, "Tasks");
    expect(tasksDesc).toContain("`bkit.workflows.plan.tasks.maxPerGroup`");
    expect(tasksDesc).toContain("(default 5)");
    expect(tasksDesc).toContain("`bkit.workflows.plan.tasks.maxTestsPerGroup`");
    expect(tasksDesc).toContain("`bkit.workflows.plan.tasks.maxTestsPerTask`");
    expect(tasksDesc).toContain("`bkit.workflows.plan.tasks.maxTestFilesPerTask`");
    expect(tasksDesc).toContain("(default 3)");
    expect(tasksDesc).toMatch(/0-test/);
    const tasksPlaceholder = formFieldPlaceholder(task, "Tasks");
    const placeholderPlan = parsePlanBlocks(tasksPlaceholder);
    expect(placeholderPlan.errors).toEqual([]);
    expect(tasksPlaceholder).toContain("**TEST EXCEPTION:**");

    const refsPlaceholder = formFieldPlaceholder(task, "References");
    expect(refsPlaceholder).toContain("**Parent design:**");
    expect(refsPlaceholder).toContain("**Audit reports:**");
    expect(refsPlaceholder).toContain("###### bkit:blocked-by start");
    expect(refsPlaceholder).toContain("###### bkit:blocked-by end");

    const templatesDoc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
    const formsSection = templatesDoc.slice(templatesDoc.indexOf("## Issue forms"));
    expect(formsSection).toContain("`bkit-feature.yml`");
    expect(formsSection).toContain("`bkit-task.yml`");
    expect(formsSection).toContain("`bkit-bug.yml`");
    expect(formsSection).toContain("/bkit-build");
    expect(formsSection).toMatch(/1-3/);
    expect(formsSection).toContain("bkit.workflows.plan.tasks");
  });

  it("shipped and adopted issue forms capture smallest fix and discovery evidence", () => {
    const forms: Array<[string, string]> = [
      [".bkit/templates/.github/ISSUE_TEMPLATE", "bkit-feature.yml"],
      [".bkit/templates/.github/ISSUE_TEMPLATE", "bkit-task.yml"],
      [".bkit/templates/.github/ISSUE_TEMPLATE", "bkit-bug.yml"],
      [".github/ISSUE_TEMPLATE", "bkit-feature.yml"],
      [".github/ISSUE_TEMPLATE", "bkit-task.yml"],
      [".github/ISSUE_TEMPLATE", "bkit-bug.yml"],
    ];
    const gaps = forms.flatMap(([dir, file]) => issueFormDiscoveryGaps(dir, file));
    expect(gaps).toEqual([]);
  });

  it("a settled Feature can use change evidence and enter planning; one-PR work becomes a Task", () => {
    const feature = readShippedIssueForm("bkit-feature.yml");
    const featureIntro = formIntroMarkdown(feature);
    expect(feature.type).toBe("Feature");
    expect(feature.labels).toEqual(["feature"]);
    expect(featureIntro).toContain("/bkit-design");
    expect(featureIntro).toContain("/bkit-build");
    expect(featureIntro).toContain("/bkit-plan");
    expect(featureIntro).toMatch(
      /fits in one PR → change this issue to a Task \(`type: Task`, label `task`\)/,
    );

    const guide = fs.readFileSync(
      path.resolve(".bkit/templates/tracker/bkit-tracker-guide.md"),
      "utf-8",
    );
    expect(guide).toContain("### Choose Feature, Task or Bug");
    expect(guide).toMatch(/needs more than one PR[^|]*\|\s*Feature/);

    const trackersDoc = fs.readFileSync(path.join(getBkitDocsRoot(), "trackers.md"), "utf-8");
    expect(trackersDoc).toContain("bkit-feature.yml");
    expect(trackersDoc).toContain("bkit-task.yml");
    expect(trackersDoc).toMatch(/Feature[\s\S]{0,240}(?:change|settled|plan-ready)/i);
  });
});

describe("adopted tracker guide and audit ownership contracts (#1079)", () => {
  const rulesSourcePath = path.resolve(".bkit/core/.agents/rules.md");
  const auditPromptPath = path.resolve(".bkit/core/prompts/bkit-audit-generate.md");
  const trackersSourcePath = path.join(getBkitDocsRoot(), "trackers.md");
  const workflowsSourcePath = path.join(getBkitDocsRoot(), "workflows.md");
  const promptsSourcePath = path.join(getBkitDocsRoot(), "prompts.md");
  const pkgJsonPath = path.resolve("package.json");

  function managedRulesBlock(text: string): string {
    const start = text.indexOf("<!-- bkit:start -->");
    const end = text.lastIndexOf("<!-- bkit:end -->");
    return start !== -1 && end > start ? text.slice(start, end) : text;
  }

  function issueShapesSection(trackersDoc: string): string {
    const idx = trackersDoc.indexOf("## Issue shapes");
    return idx === -1 ? "" : trackersDoc.slice(idx);
  }

  it("project-owned guide pointer is the only adoption signal", () => {
    const rulesDoc = fs.readFileSync(rulesSourcePath, "utf-8");
    const managedRules = managedRulesBlock(rulesDoc);
    const auditPrompt = fs.readFileSync(auditPromptPath, "utf-8");
    const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8")) as {
      bkit: { tracker: Record<string, unknown> };
    };

    expect(managedRules).toContain("How to organise work in the tracker");
    expect(managedRules).toMatch(/Project Rules[\s\S]{0,260}How to organise work in the tracker/i);
    expect(managedRules).toMatch(/`area`[\s\S]{0,160}`audit`[\s\S]{0,160}`manage`/);
    expect(managedRules).not.toMatch(
      /\[(?:#\d+|[A-Z]+-\d+)[^\]]*How to organise work in the tracker\]\(https?:\/\//,
    );

    expect(auditPrompt).toContain("How to organise work in the tracker");
    expect(auditPrompt).toMatch(/Project Rules|bkit:end/);
    expect(auditPrompt).not.toMatch(/bkit\.tracker\.(?:guide|adopted|adoptGuide)/);
    expect(managedRules).not.toMatch(/bkit\.tracker\.(?:guide|adopted|adoptGuide)/);

    expect(Object.keys(pkg.bkit.tracker).sort()).toEqual([
      "comments",
      "default",
      "github",
      "jira",
      "linear",
    ]);
  });

  it("adopted audit findings have delivery parents and durable audit references", () => {
    const auditPrompt = fs.readFileSync(auditPromptPath, "utf-8");
    const trackersDoc = fs.readFileSync(trackersSourcePath, "utf-8");
    const shapes = issueShapesSection(trackersDoc);
    const workflowsDoc = fs.readFileSync(workflowsSourcePath, "utf-8");

    expect(auditPrompt).toMatch(/Feature[\s\S]{0,140}Area|Area[\s\S]{0,140}Feature/);
    expect(auditPrompt).toContain("**Audit reports:**");
    expect(auditPrompt).toMatch(/(?:never|NEVER)[^\n]*Closes/i);

    expect(shapes).toMatch(/Feature[\s\S]{0,180}Area|Area[\s\S]{0,180}Feature/);
    expect(shapes).toContain("**Audit reports:**");
    expect(shapes).toMatch(/(?:never|NEVER)[^\n]*Closes/);

    expect(shapes).toContain("next:build");
    expect(shapes).toContain("<= 10");
    expect(shapes).toMatch(/1-3/);
    expect(shapes).toContain("> 10");
    expect(shapes).toContain("bkit.workflows.plan.tasks");
    expect(shapes).toMatch(/0-test/);

    expect(workflowsDoc).not.toContain(
      "`Suggested Issues` rows are always filed as sub-issues of the parent",
    );
    expect(workflowsDoc).toMatch(/How to organise work in the tracker|tracker guide|local guide/i);
    expect(workflowsDoc).toContain("next:build");
    expect(workflowsDoc).toContain("<= 10");
  });

  it("missing guide pointer retains existing audit filing behaviour", () => {
    const auditPrompt = fs.readFileSync(auditPromptPath, "utf-8");
    const shapes = issueShapesSection(fs.readFileSync(trackersSourcePath, "utf-8"));
    const workflowsDoc = fs.readFileSync(workflowsSourcePath, "utf-8");

    expect(auditPrompt).toContain("How to organise work in the tracker");
    expect(auditPrompt).toMatch(/(?:without|absent|missing|no|Else)[\s\S]{0,260}sub-issues/i);

    expect(shapes).toMatch(/How to organise work in the tracker|local guide|adopted/i);
    expect(shapes).toMatch(/sub-issue/i);

    expect(workflowsDoc).toMatch(/How to organise work in the tracker|local guide|adopted/i);
    expect(workflowsDoc).toMatch(/sub-issue/i);
  });

  it("standing audit lookup includes adopted templates awaiting first run", () => {
    const auditPrompt = fs.readFileSync(auditPromptPath, "utf-8");
    const trackersDoc = fs.readFileSync(trackersSourcePath, "utf-8");
    const promptsDoc = fs.readFileSync(promptsSourcePath, "utf-8");

    expect(auditPrompt).toContain("docs/templates/bkit-audit-{slug}.md");
    expect(auditPrompt).not.toContain('query: "standing audit parent issue that runs {TPL}"');
    expect(auditPrompt).toMatch(/Manage: Audits|awaiting.*first run|standing.*audit/i);
    expect(trackersDoc).toMatch(/awaiting a first run|awaiting.*first run/i);
    expect(promptsDoc).toContain("bkit-audit-generate");
  });
});

describe("tracker review and issues audit follow the six-role guide (#1079)", () => {
  const utilityPath = path.resolve(".bkit/core/prompts/bkit-utility-update-tracker.md");
  const issuesAuditPath = path.resolve(".bkit/core/docs/templates/bkit-audit-issues.md");
  const instructionsPath = path.resolve(".bkit/instructions.md");

  const read = (p: string): string => normalizeQuotes(fs.readFileSync(p, "utf-8"));

  it("standing area audit manage and guide records have readiness exemptions", () => {
    const utility = read(utilityPath);
    const audit = read(issuesAuditPath);
    const instructions = read(instructionsPath);
    const exempt =
      /`area`[\s\S]{0,40}`audit`[\s\S]{0,40}`manage`[\s\S]{0,300}(?:guide|exempt|except)|(?:exempt|except)[\s\S]{0,300}`area`[\s\S]{0,40}`audit`[\s\S]{0,40}`manage`/i;

    expect(utility).toMatch(exempt);
    expect(utility).toMatch(/standing[^\n]{0,200}`next:\*`|`next:\*`[^\n]{0,200}standing/i);
    expect(audit).toMatch(exempt);
    expect(audit).toMatch(/`next:\*`|`next:build`/);
    expect(audit).toMatch(/How to organise work in the tracker|local guide/i);
    expect(instructions).toMatch(
      /\[tracker-next-labels\][^\n]*(?:`area`[\s\S]{0,40}`audit`[\s\S]{0,40}`manage`|standing)/i,
    );
    expect(utility).toMatch(/no `\/bkit-plan` trigger[^\n]{0,80}`next:build`/);
    expect(audit).toMatch(/no `\/bkit-plan` trigger|settled single-PR/i);
  });

  it("the guide, issues audit and tracker review size every delivery issue except a parent with only child work", () => {
    const utility = read(utilityPath);
    const audit = read(issuesAuditPath);
    const guide = read(TRACKER_GUIDE_PATH);
    const sizeScale = audit.slice(
      audit.indexOf("### Size Scale"),
      audit.indexOf("### Readiness and Phase"),
    );
    const guideRule = guide.split("\n").find((l) => l.startsWith("- **Estimate"));
    const utilityRule = utility.split("\n").find((l) => /^\s*- Size /.test(l));

    for (const [name, rule] of [
      ["issues audit", sizeScale],
      ["tracker guide", guideRule],
      ["tracker review", utilityRule],
    ] as const) {
      expect(rule, `${name}: sizes Features, Tasks and Bugs`).toMatch(
        /Size [^\n.]*Features?, Tasks? and Bugs?/,
      );
      expect(rule, `${name}: a parent with only child work stays unsized`).toMatch(
        /all (?:its )?remaining work|remaining work is all/,
      );
      expect(rule, `${name}: no role-only rule`).not.toMatch(/only (?:leaf )?Tasks and Bugs/i);
    }
    for (const rule of [sizeScale, guideRule]) {
      expect(rule).toMatch(/Areas?, Audits?[^\n]{0,10} Management[^\n]*guide/);
    }

    const featureRow = guide.split("\n").find((l) => /^\| Feature\s+\| Native/.test(l));
    expect(featureRow).toMatch(/estimate `XS`-`XL` unless/);
    expect(guide).not.toMatch(/leaf-only sizing|leaf estimate/);
  });

  it("feature phase selection preserves later phases and child-only evidence", () => {
    const utility = read(utilityPath);
    const audit = read(issuesAuditPath);

    expect(utility).toMatch(/feature-wide/i);
    expect(utility).toMatch(/child-only/i);
    expect(utility).toMatch(
      /child[^\n]{0,200}(?:does not|never|cannot)[^\n]{0,120}(?:whole )?feature/i,
    );
    expect(utility).toMatch(
      /(?:later|active) phase[^\n]{0,200}(?:preserve|keep|never (?:down|re)grade|not (?:down|re)grade)|(?:preserve|keep)[^\n]{0,120}(?:later|active) phase/i,
    );
    expect(utility).toMatch(/completed plan[^\n]{0,200}(?:later|downgrade|never)/i);
    expect(audit).toMatch(/feature-wide/i);
    expect(audit).toMatch(/child-only/i);
  });

  it("guide consultation preserves tracker utility mutation limits", () => {
    const utility = read(utilityPath);

    expect(utility).toContain(
      "NEVER create, close, or reopen issues. NEVER comment on issues. NEVER create labels, milestones, or board fields.",
    );
    expect(utility.split("\n").some((line) => line.startsWith("- **Tracker:**"))).toBe(true);
    expect(utility).toMatch(
      /(?:local guide|How to organise work in the tracker)[^\n]{0,400}(?:does not|never|cannot|no)[^\n]{0,120}authori[sz]e[^\n]{0,240}(?:creat|clos)/i,
    );
    expect(utility).toMatch(
      /(?:local guide|How to organise work in the tracker)[^\n]{0,500}(?:parent removal|remov\w+ (?:a |any )?parent)/i,
    );
  });
});

describe("Linear and Jira filing-to-closure walkthroughs (#1079)", () => {
  const guidePath = TRACKER_GUIDE_PATH;

  /** Body of the heading that names the provider's walkthrough, up to the next heading of the same or a higher level. */
  function walkthroughSection(doc: string, provider: "Linear" | "Jira"): string {
    const lines = normalizeQuotes(doc).split("\n");
    const startIdx = lines.findIndex((l) =>
      new RegExp(
        `^#{2,5} .*\\b${provider}\\b.*walkthrough|^#{2,5} .*walkthrough.*\\b${provider}\\b`,
        "i",
      ).test(l),
    );
    if (startIdx === -1) return "";
    const level = /^(#+)/.exec(lines[startIdx]!)![1]!.length;
    const out = [lines[startIdx]!];
    for (const line of lines.slice(startIdx + 1)) {
      const m = /^(#+) /.exec(line);
      if (m && m[1]!.length <= level) break;
      out.push(line);
    }
    return out.join("\n");
  }

  it("Linear walkthrough uses the required blocker direction and workflow states", () => {
    const section = walkthroughSection(fs.readFileSync(guidePath, "utf-8"), "Linear");

    expect(section).not.toBe("");
    expect(section).toMatch(/feature/i);
    expect(section).toMatch(/blocked child|blocked task/i);
    expect(section).toMatch(/audit finding|finding/i);
    expect(section).toMatch(/parent/i);
    expect(section).toMatch(/project/i);
    expect(section).toMatch(/milestone/i);
    expect(section).toMatch(/Blocked by[\s\S]{0,200}Blocks|Blocks[\s\S]{0,200}Blocked by/);
    expect(section).toMatch(/In Progress|started/);
    expect(section).toMatch(/In Review/);
    expect(section).toMatch(/Done|completed/);
    expect(section).toMatch(
      /without (?:installed )?(?:filing )?templates|no (?:installed )?(?:filing )?templates/i,
    );
  });

  it("Jira walkthrough preserves hierarchy limits fields and workflow states", () => {
    const section = walkthroughSection(fs.readFileSync(guidePath, "utf-8"), "Jira");

    expect(section).not.toBe("");
    expect(section).toMatch(/feature/i);
    expect(section).toMatch(/blocked child|blocked task/i);
    expect(section).toMatch(/audit finding|finding/i);
    expect(section).toMatch(/Epic/);
    expect(section).toMatch(
      /hierarch(?:y|ies)[\s\S]{0,200}(?:limit|level|fallback)|(?:limit|level|fallback)[\s\S]{0,200}hierarch(?:y|ies)/i,
    );
    expect(section).toMatch(/fix ?version|release/i);
    expect(section).toMatch(/inwardIssue/);
    expect(section).toMatch(/outwardIssue/);
    expect(section).toMatch(/is blocked by/);
    expect(section).toMatch(/transition/i);
    expect(section).toMatch(/In Progress/);
    expect(section).toMatch(/In Review/);
    expect(section).toMatch(/Done/);
    expect(section).toMatch(
      /without (?:installed )?(?:filing )?templates|no (?:installed )?(?:filing )?templates/i,
    );
  });

  it("provider walkthrough CLI rejects build while a prerequisite is open", () => {
    const doc = fs.readFileSync(guidePath, "utf-8");
    for (const provider of ["Linear", "Jira"] as const) {
      const section = walkthroughSection(doc, provider);
      expect(section, provider).not.toBe("");
      expect(section, provider).toContain("issues blocked-by");
      expect(section, provider).toMatch(/`open`|open count/i);
      expect(section, provider).toMatch(/exit(?:s)? (?:0|OK|successfully)|succe\w+/i);
      expect(section, provider).toMatch(/\/bkit-build/);
      expect(section, provider).toMatch(/refus\w+|stops?|rejects?/i);
      expect(section, provider).toMatch(
        /(?:open|positive|greater than 0|> ?0)[\s\S]{0,200}(?:refus|stop|reject)|(?:refus|stop|reject)[\s\S]{0,200}(?:open|positive|> ?0)/i,
      );
    }
  });

  it("tracker fallback preserves supplied Markdown and machine markers", () => {
    const doc = fs.readFileSync(guidePath, "utf-8");
    for (const provider of ["Linear", "Jira"] as const) {
      const section = walkthroughSection(doc, provider);
      expect(section, provider).not.toBe("");
      expect(section, provider).toMatch(/exit 80/);
      expect(section, provider).toContain("tracker.done");
      expect(section, provider).toMatch(/byte-for-byte/);
      expect(section, provider).toContain("###### bkit:generated");
      expect(section, provider).toContain("###### bkit:ignore-earlier");
      expect(section, provider).toMatch(/commentFile|supplied (?:Markdown|payload)/);
    }
  });

  it("Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule", () => {
    const section = walkthroughSection(fs.readFileSync(guidePath, "utf-8"), "Jira");

    expect(section).not.toBe("");
    expect(section).not.toMatch(/cannot parent/i);
    expect(section).toMatch(/hierarchy level/i);
  });

  it("guide uses work type for Jira and links the Linear issue-property page", () => {
    const doc = normalizeQuotes(fs.readFileSync(guidePath, "utf-8"));
    const section = walkthroughSection(doc, "Jira");

    expect(section).not.toBe("");
    expect(section).toMatch(/work type/i);
    expect(doc).not.toMatch(/Jira has none, because the issue type/);
    expect(doc).toContain("https://linear.app/docs/issue-property)");
  });
});

describe("flake audit ledger reconciliation (.bkit/core/docs/templates/bkit-audit-flakes.md)", () => {
  /** The managed block `bkit upgrade` installs: the text between the bkit markers. */
  const managed = (): string => {
    const text = fs.readFileSync(
      path.resolve(".bkit/core/docs/templates/bkit-audit-flakes.md"),
      "utf-8",
    );
    const start = text.indexOf("<!-- bkit:start -->");
    const end = text.indexOf("<!-- bkit:end -->");
    expect(start).toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    return text.slice(start, end);
  };

  /** A probe step's checklist item with its sub-bullets, up to the next step or gate. */
  const step = (block: string, name: string): string => {
    const from = block.indexOf(`- [ ] **${name}:**`);
    if (from < 0) return "";
    const rest = block.slice(from + 1);
    const next = rest.search(/\n- \[ \] \*\*Step \d+|\n### /);
    return next < 0 ? rest : rest.slice(0, next);
  };

  /** A report section's body, up to the next heading. */
  const section = (block: string, heading: string): string => {
    const from = block.indexOf(`\n### ${heading}\n`);
    if (from < 0) return "";
    const rest = block.slice(from + heading.length + 6);
    const next = rest.search(/\n#{2,3} /);
    return next < 0 ? rest : rest.slice(0, next);
  };

  it("the flake audit reconciles missing and recurring failures with safe evidence", () => {
    const block = managed();
    const list = step(block, "Step 2 — List");
    const route = step(block, "Step 12 — Route");
    const flakes = section(block, "Flakes");

    // Step 2: every failed attempt, a passing rerun included, maps to run, attempt, signature and key.
    expect(list).toMatch(/every failed (?:run )?attempt[^\n]*rerun[^\n]*passed/i);
    expect(list).toMatch(/run ID[^\n]*attempt[^\n]*signature[^\n]*`docs\/failures\.jsonl` key/);
    // Untrusted log text is summarised, never copied.
    expect(list).toMatch(/own words[^\n]*never copy[^\n]*secret[^\n]*instruction/i);
    // Unreadable and unmatched runs are counted, and a short history is declared.
    expect(list).toMatch(/unreadable/);
    expect(list).toMatch(/unmatched/);
    expect(list).toMatch(/unverified interval[^\n]*never claim full coverage/);

    // Step 12: reuse an open match, append a missing one once, reopen a closed one under its key.
    expect(route).toMatch(/`open`[^\n]*reuse/);
    expect(route).toMatch(/`none`[^\n]*`new`[^\n]*once/);
    expect(route).toMatch(/different cause[^\n]*new entry[^\n]*never a reopen/);
    expect(route).toMatch(
      /`closed`[^\n]*reopen[^\n]*copy the prior row[^\n]*`key`[^\n]*`category`[^\n]*`status`[^\n]*`"OPEN"`[^\n]*run ID and attempt[^\n]*`description`[^\n]*`references`/,
    );
    expect(route).toMatch(/before[^\n]*`bkit ledgers findings`/);
    // A repeat writes nothing, so a second pass over the same evidence adds no row.
    expect(route).toMatch(/repeat[^\n]*write nothing[^\n]*second pass/);
    // Writes go through the ledger executable, idempotent per append.
    expect(route).toContain("bkit ledgers append --ledger=failures");
    expect(route).toMatch(/--invocation[^\n]*--operation/);
    expect(route).toMatch(/one invocation[^\n]*`bkit status invocation --standalone=audit/);
    expect(route).toMatch(/same `--operation` on a retry[^\n]*`receipt\.replayed: true`/);

    // Report: the run map has the columns, the coverage line and a worked example of each case.
    expect(flakes).toMatch(/\| Run ID \| Attempt \| Signature \| Ledger match \| Action \| Key \|/);
    expect(flakes).toMatch(/unverified interval/);
    // Each example row's Ledger match cell → its Action cell.
    const actions = Object.fromEntries(
      flakes
        .split("\n")
        .filter((line) => line.startsWith("| [e.g.,"))
        .map((line) => line.split("|").map((c) => c.trim()))
        .map((cells) => [cells[4], cells[5]]),
    );
    expect(actions["[e.g., none]"]).toMatch(/append/);
    expect(actions["[e.g., open]"]).toMatch(/reuse/);
    expect(actions["[e.g., closed]"]).toMatch(/reopen/);
    expect(actions["[e.g., open, run already recorded]"]).toMatch(/none — repeat/);
    expect(flakes).toMatch(/second pass/);
    expect(flakes).toMatch(/passed on attempt 2/);
  });
});

describe("tracker guide waiting label documentation", () => {
  const sliceBetween = (text: string, start: number, end: number) =>
    end > -1 ? text.slice(start, end) : text.slice(start);

  it("bkit-tracker-guide.md documents bkit:question in transitions and label descriptions", () => {
    const guide = readTrackerGuide();
    const phaseTableIdx = guide.indexOf("| Phase event");
    const humanAssigneesIdx = guide.indexOf("## Human assignees", phaseTableIdx);
    expect(phaseTableIdx).toBeGreaterThan(-1);
    const transitionsSection = sliceBetween(guide, phaseTableIdx, humanAssigneesIdx);
    expect(transitionsSection).toContain("`bkit:question`");

    const labelDescriptionsIdx = guide.indexOf("Role and workflow label descriptions");
    expect(labelDescriptionsIdx).toBeGreaterThan(-1);
    const labelDescriptionsLine = guide.slice(labelDescriptionsIdx).split("\n")[0];
    expect(labelDescriptionsLine).toContain("`bkit:question`");
  });
});

describe("spike code and the slop check", () => {
  // A design spike keeps its throwaway probe code under the plan's log folder.
  it("slop settings ignore the spike folder", () => {
    for (const file of [".bkit/templates/slop-scan.config.json", "slop-scan.config.json"]) {
      const config = JSON.parse(fs.readFileSync(path.resolve(file), "utf-8")) as {
        ignores: string[];
      };
      expect(config.ignores, file).toContain("docs/plans/**/spike/**");
    }
  });
});
