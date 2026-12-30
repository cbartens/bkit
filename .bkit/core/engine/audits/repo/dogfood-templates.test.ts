// audits/repo/dogfood-templates.test.ts — this repo adopts its own templates the way a consumer does.
//
// Every file in the templates root has an entry below. An adopted copy at the repo root must
// equal the template after applying that entry's edits, in order. Each edit is one of:
//   placeholder — a value `.bkit/templates.md` tells a consumer to fill;
//   adapt       — an adaptation `.bkit/templates.md` sanctions (app roots, rows, lanes, stubs);
//   bkit-only   — a need of this repo with no consumer equivalent.
// Any difference not listed here fails. Context-fetch files (`context/`) are pasted as blocks
// into `.agents/context.md`, and the tracker guide (`tracker/`) is pasted as the body of a tracker
// issue; neither is copied as a file, so they have no entry.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
import { parse as parseYamlText } from "yaml";
import { listFilesRecursive, remapTemplateDest } from "../../install/template-copies";
import { getPkgRoot, getTemplatesRoot } from "../../shared/package-roots";

type Kind = "placeholder" | "adapt" | "bkit-only";

type Op =
  /** Exact text, replaced `count` times (default 1); the count must match. */
  | { fill: string; with: string; count?: number }
  /** A `      - name: <step>` workflow step with its trailing blank lines, `count` times. */
  | { dropStep: string; count?: number }
  /** A `# bkit-stub:<id> —` block, through the first blank line after its header. */
  | { dropStub: string }
  /**
   * Template text from `template[0]` (inclusive) up to `template[1]` (exclusive; null = end of
   * file) becomes the copy's text from `copy[0]` up to `copy[1]`. Equal template anchors mark an
   * insertion point.
   */
  | { region: { template: [string, string | null]; copy: [string, string | null] } };

type Edit = Op & { kind: Kind; what: string };

type Entry =
  | { status: "adopted"; edits: Edit[]; copyAs?: string }
  | { status: "not-adopted"; what: string }
  | { status: "generated"; what: string }
  /** The repo root has its own file under the same name; it is not an adopted copy. */
  | { status: "distinct"; what: string };

const identical: Entry = { status: "adopted", edits: [] };

function localIssueForm(_role: "Feature" | "Task" | "Bug"): Entry {
  return {
    status: "adopted",
    edits: [
      {
        kind: "placeholder",
        what: "link the local filing guide before the first input",
        fill: "[How to organise work in the tracker](<guide URL>)",
        with: "[#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080)",
      },
    ],
  };
}

const CI_UNIT_HEADER_TEMPLATE = `  # Unit lane. Parallel sibling of bkit-tests-static. Integration, E2E, deploy-await,
  # and remote db push move out of this job when you adopt the scaffold below.
  bkit-tests-unit:
    runs-on: ubuntu-latest
    # bkit-tests-check reads tests_ran (the executed-test count the Run Unit Tests step writes).
    outputs:
      tests_ran: \${{ steps.unit.outputs.ran }}
`;

const CI_UNIT_HEADER_COPY = `  # Unit lane. Parallel sibling of bkit-tests-static and bkit-tests-integration.
  bkit-tests-unit:
    needs: [bkit-tests-scope]
    if: fromJSON(needs.bkit-tests-scope.outputs.plan).run_level != 'none'
    runs-on: ubuntu-latest
    # Job-level permissions replace the workflow-level block: pull-requests: write posts
    # the coverage comment.
    permissions:
      contents: read
      pull-requests: write
    outputs:
      tests_ran: \${{ steps.vitest.outputs.ran }}
`;

const CHECKOUT =
  "      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1\n";

const ADOPTED: Record<string, Entry> = {
  ".claude/hooks/bkit-cloud-bootstrap.sh": identical,
  ".github/workflows/bkit-ci.yml": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "no tenant lease or deploy job: the default branch queues per the template's one-run rule (a release-capable run queues rather than cancels)",
        region: {
          template: ["# One run per branch or pull request.", "jobs:"],
          copy: ["# One run per branch or pull request.", "jobs:"],
        },
      },
      {
        kind: "placeholder",
        what: "default branch",
        fill: "branches: [{{DEFAULT_BRANCH}}, dev]",
        with: "branches: [main, dev]",
        count: 2,
      },
      {
        kind: "adapt",
        what: "no pull-requests scope: the merged-PR API call is gone; the planner and the mirror both read actions runs",
        fill: "permissions:\n  actions: read\n  contents: read\n\n",
        with: "permissions:\n  # bkit-tests-scope reads the branch's last green run; the capstone's Mirror Push Run\n  # reads the dev push run at the promotion PR head. Both are actions: read.\n  actions: read\n  contents: read\n\n",
      },
      {
        kind: "adapt",
        what: "bkit-tests-scope lane (single-package planner)",
        region: {
          template: ["  # ── bkit-tests-static", "  # ── bkit-tests-static"],
          copy: ["  # ── bkit-tests-scope", "  # ── bkit-tests-static"],
        },
      },
      {
        kind: "adapt",
        what: "static lane waits on the planner",
        fill: "  bkit-tests-static:\n    runs-on: ubuntu-latest\n",
        with: "  bkit-tests-static:\n    needs: [bkit-tests-scope]\n    if: fromJSON(needs.bkit-tests-scope.outputs.plan).run_level != 'none'\n    runs-on: ubuntu-latest\n",
      },
      {
        kind: "placeholder",
        what: "Node version from .nvmrc",
        fill: "node-version: {{NODE_VERSION}}\n",
        with: "node-version-file: .nvmrc\n",
        count: 2,
      },
      {
        kind: "adapt",
        what: "the planner reads the markers; no turbo",
        dropStep: "Detect Direct Push",
        count: 2,
      },
      { kind: "adapt", what: "no migrations", dropStub: "migrations-immutable" },
      { kind: "adapt", what: "no E2E", dropStub: "auto-force-e2e" },
      { kind: "adapt", what: "no database", dropStub: "supabase-migrate" },
      { kind: "adapt", what: "no database", dropStub: "test-db" },
      { kind: "adapt", what: "single package", dropStub: "test-presence" },
      {
        kind: "adapt",
        what: "unit tests with coverage (coverage stub enabled; floor in vitest.unit.config.ts, reported on every event), bats (bkit-only), the bkit-tests-integration lane, a capstone that also asserts the planner and integration; other stubs and the scaffold reference dropped",
        region: {
          template: ["      - name: Run Unit Tests\n", null],
          copy: ["      # Unit coverage:", null],
        },
      },
      {
        kind: "adapt",
        what: "no turbo",
        fill: "        env:\n          TURBO_FORCE: ${{ steps.detect.outputs.turbo_force }}\n",
        with: "",
        count: 3,
      },
      {
        kind: "bkit-only",
        what: "dist freshness and status-hole steps",
        region: {
          template: [
            "      # Capability-register freshness gate:",
            "      # Capability-register freshness gate:",
          ],
          copy: [
            "      # bkit repo only: dist/ is committed",
            "      # Capability-register freshness gate:",
          ],
        },
      },
      {
        kind: "adapt",
        what: "unit lane waits on the planner and posts coverage",
        fill: CI_UNIT_HEADER_TEMPLATE,
        with: CI_UNIT_HEADER_COPY,
      },
      {
        kind: "adapt",
        what: "unit lane needs no full history without E2E / database stubs",
        fill: `${CHECKOUT}        with:\n          # Full history needed for E2E / supabase stubs when enabled.\n          fetch-depth: 0\n`,
        with: CHECKOUT,
      },
      {
        kind: "adapt",
        what: "slop delta runs on every event against the planner base (bkit has a planner)",
        fill:
          "      # The ENFORCING slop gate (lint:slop above is an advisory full-scan that never fails).\n" +
          "      # PR-only: materialises the PR base as a worktree and fails on findings this PR ADDS or\n" +
          "      # WORSENS vs base. Needs fetch-depth: 0 (set on checkout) so the base SHA is present.\n" +
          "      - name: Run Slop Delta\n" +
          "        if: github.event_name == 'pull_request'\n" +
          "        env:\n" +
          "          BASE_SHA: ${{ github.event.pull_request.base.sha }}\n" +
          '        run: pnpm bkit:slop:delta "$BASE_SHA"\n',
        with:
          "      # The ENFORCING slop gate (lint:slop above is an advisory full-scan that never fails).\n" +
          "      # Runs on every event against the planner's base — a PR's base branch, or a push's last\n" +
          "      # green run — and fails on findings this change ADDS or WORSENS vs base. Needs\n" +
          "      # fetch-depth: 0 (set on checkout) so the base SHA is present to materialise as a worktree.\n" +
          "      - name: Run Slop Delta\n" +
          "        env:\n" +
          "          BASE_SHA: ${{ fromJSON(needs.bkit-tests-scope.outputs.plan).base }}\n" +
          "        run: |\n" +
          '          if [ -z "$BASE_SHA" ]; then\n' +
          '            echo "::notice::no diff base resolved — skipping slop delta"\n' +
          "            exit 0\n" +
          "          fi\n" +
          '          pnpm bkit:slop:delta "$BASE_SHA"\n',
      },
      {
        kind: "bkit-only",
        what: "unit lane installs zsh and actionlint: bkit's workflow-fence and template tests skip themselves without them",
        region: {
          template: ["      # Unit coverage:", "      # Unit coverage:"],
          copy: ["      # Workflow-fence syntax tests run", "      # Unit coverage:"],
        },
      },
      {
        kind: "bkit-only",
        what: "pinned checksums also cover the shipped cloud setup script and Dockerfile template",
        fill:
          "      # Self-skips when the repo has no .cursor/Dockerfile.\n" +
          "      - name: Check Pinned Checksums\n" +
          "        if: hashFiles('.cursor/Dockerfile') != ''\n" +
          "        run: pnpm bkit ci pins --file=.cursor/Dockerfile\n",
        with:
          "      # The bkit repo also checks the shipped cloud setup script and Dockerfile template.\n" +
          "      - name: Check Pinned Checksums\n" +
          "        run: >-\n" +
          "          pnpm bkit ci pins --file=.cursor/Dockerfile --file=.bkit/templates/.cursor/Dockerfile\n" +
          "          --file=.bkit/shared/.claude/bkit-cloud.md\n",
      },
    ],
  },
  ".github/workflows/bkit-cloud.yml": {
    status: "adopted",
    edits: [
      {
        kind: "placeholder",
        what: "runner",
        fill: "runs-on: {{CLOUD_RUNNER}}",
        with: "runs-on: ubuntu-latest",
        count: 4,
      },
      {
        kind: "placeholder",
        what: "Node version from .nvmrc",
        fill: "node-version: {{NODE_VERSION}}\n",
        with: "node-version-file: .nvmrc\n",
        count: 3,
      },
    ],
  },
  ".github/workflows/bkit-health.yml": {
    status: "not-adopted",
    what: "bkit deploys nothing, so it has no health URL to probe",
  },
  ".github/workflows/bkit-renovate.yml": identical,
  ".github/workflows/bkit-trivy.yml": {
    status: "adopted",
    edits: [
      {
        kind: "placeholder",
        what: "default branch",
        fill: "branches: [{{DEFAULT_BRANCH}}, dev]",
        with: "branches: [main, dev]",
        count: 2,
      },
    ],
  },
  ".github/renovate.json5": {
    status: "adopted",
    edits: [
      {
        kind: "bkit-only",
        what: "vite and pnpm majors held",
        region: {
          template: ["  ],\n\n  // Where to send PRs.", "  ],\n\n  // Where to send PRs."],
          copy: [
            `\n    // ${"─".repeat(69)}\n    // bkit repo only`,
            "  ],\n\n  // Where to send PRs.",
          ],
        },
      },
    ],
  },
  ".github/dependabot.yml": { status: "not-adopted", what: "this repo uses Renovate" },
  ".github/ISSUE_TEMPLATE/bkit-feature.yml": localIssueForm("Feature"),
  ".github/ISSUE_TEMPLATE/bkit-task.yml": localIssueForm("Task"),
  ".github/ISSUE_TEMPLATE/bkit-bug.yml": localIssueForm("Bug"),
  ".husky/pre-commit": {
    status: "adopted",
    edits: [
      {
        kind: "bkit-only",
        what: "dist freshness on a staged .bkit/core/engine change",
        region: {
          template: ["pnpm bkit:gate:format\n", "\n# disk prune"],
          copy: ["pnpm bkit:gate:format\n", "\n# disk prune"],
        },
      },
    ],
  },
  ".husky/post-merge": identical,
  ".husky/pre-push": {
    status: "adopted",
    edits: [
      {
        kind: "bkit-only",
        what: "a push of only already-tested tags and release branches skips the gates",
        region: {
          template: ["set -e\n", "\n# ── delete-only push"],
          copy: ["set -e\n", "\n# ── delete-only push"],
        },
      },
      {
        kind: "bkit-only",
        what: "dist freshness and actionlint",
        region: {
          template: ["# Slop base on a dev push", "\n# disk prune"],
          copy: ["# Slop base on a dev push", "\n# disk prune"],
        },
      },
    ],
  },
  "prettierignore.example": {
    status: "adopted",
    copyAs: ".prettierignore",
    edits: [
      {
        kind: "bkit-only",
        what: ".bkit/templates/ is this repo's source, so prettier checks it",
        region: { template: ["# bkit's reference copies", null], copy: ["", ""] },
      },
    ],
  },
  "lintstagedrc.example.json": {
    status: "adopted",
    copyAs: ".lintstagedrc.json",
    edits: [
      {
        kind: "bkit-only",
        what: "staged engine files are linted, and staged hook sources are only checked, so their rendered mirrors cannot drift",
        fill: '  "!(docs/',
        with: '  ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],\n  ".bkit/core/hooks/*.js": "prettier --check",\n  "!(docs/',
      },
      {
        kind: "bkit-only",
        what: "the catch-all leaves both out, so each staged file matches exactly one entry",
        fill: '"!(docs/{plans,audits}/**/*.md)"',
        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)"',
      },
    ],
  },
  ".oxlintrc.json": {
    status: "adopted",
    edits: [
      {
        kind: "bkit-only",
        what: "every test file here is *.test.ts",
        fill: '"files": ["**/*.{test,spec}.{ts,tsx,mts,cts,js,jsx,mjs,cjs}"]',
        with: '"files": ["**/*.test.ts"]',
      },
      {
        kind: "bkit-only",
        what: "expectExit is bkit's assertion helper for CLI exit codes",
        fill: '"vitest/expect-expect": "error"',
        with: '"vitest/expect-expect": ["error", { "assertFunctionNames": ["expect", "expectExit"] }]',
      },
    ],
  },
  "scripts/ci/lanes/bkit-resolve-push-base.mjs": identical,
  "scripts/ci/bkit-unit-budget.mjs": {
    status: "not-adopted",
    what: "bkit runs Vitest directly without concurrent package runners",
  },
  "scripts/ci/lanes/bkit-resolve-push-base.test.mjs": identical,
  "scripts/ci/bkit-check-accepted-divergences.mjs": {
    status: "not-adopted",
    what: "the accepted-divergence guard is a consumer opt-in; bkit does not wire it into its own CI",
  },
  "scripts/ci/bkit-check-accepted-divergences.test.mjs": {
    status: "not-adopted",
    what: "ships with the opt-in guard",
  },
  "scripts/ci/bkit-accepted-divergences.json": {
    status: "not-adopted",
    what: "ships with the opt-in guard",
  },
  "scripts/ci/bkit-gate-changed.mjs": {
    status: "not-adopted",
    what: "bkit's own changed-files gate lives at scripts/gate/bkit-gate-changed.mjs with bkit-specific runners (node --test, bats, text ceiling)",
  },
  "scripts/ci/bkit-machine-lock.sh": identical,
  "scripts/ci/bkit-test-awake.mjs": identical,
  "scripts/ci/bkit-test-awake.test.mjs": identical,
  "scripts/ci/bkit-check-capstone.mjs": identical,
  "scripts/ci/bkit-check-capstone.test.mjs": identical,
  "scripts/ci/bkit-check-dependency-audit.mjs": identical,
  "scripts/ci/bkit-check-dependency-audit.test.mjs": identical,
  "scripts/ci/bkit-accepted-advisories.json": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "this repo's accepted advisories",
        region: { template: ['  "accepted": [', null], copy: ['  "accepted": [', null] },
      },
    ],
  },
  ".vale.ini": {
    status: "adopted",
    edits: [
      {
        kind: "bkit-only",
        what: ".bkit/templates/ is this repo's source, so Vale lints it",
        region: { template: ["\n# bkit's reference copies", null], copy: ["", ""] },
      },
      {
        kind: "bkit-only",
        what: "this repo's linted docs open no sentence with There is / There are, so a new one fails the gate here",
        fill: "write-good.ThereIs = warning\n",
        with: "write-good.ThereIs = error\n",
      },
    ],
  },
  ".vale/styles/Bkit/Filler.yml": identical,
  ".vale/styles/Bkit/Hedging.yml": identical,
  ".vale/styles/Bkit/LLMSlop.yml": identical,
  ".vale/styles/Bkit/Verbose.yml": identical,
  "slop-scan.config.json": {
    status: "adopted",
    edits: [
      {
        kind: "bkit-only",
        what: ".bkit/templates/ is this repo's source, so slop-scan scans it",
        fill: ',\n    "**/.bkit/templates/**"\n',
        with: "\n",
      },
      {
        kind: "bkit-only",
        what: "the core hook sources share their mirrors' opt-outs",
        fill: '"files": [\n        ".opencode/plugin/bkit-gateguard.js",\n        ".opencode/plugin/bkit-readguard.js",\n        ".opencode/plugin/bkit-guardrails.js",\n        ".opencode/plugin/bkit-rules.js"\n      ]',
        with: '"files": [\n        ".bkit/core/.opencode/plugin/bkit-gateguard.js",\n        ".opencode/plugin/bkit-gateguard.js",\n        ".bkit/core/.opencode/plugin/bkit-readguard.js",\n        ".opencode/plugin/bkit-readguard.js",\n        ".bkit/core/.opencode/plugin/bkit-guardrails.js",\n        ".opencode/plugin/bkit-guardrails.js",\n        ".bkit/core/.opencode/plugin/bkit-rules.js",\n        ".opencode/plugin/bkit-rules.js"\n      ]',
      },
      {
        kind: "bkit-only",
        what: "the core hook sources share their mirrors' opt-outs",
        fill: '      "files": [\n        "**/.claude/hooks/bkit-gateguard.cjs",\n',
        with: '      "files": [\n        ".bkit/core/.claude/hooks/bkit-gateguard.cjs",\n        ".bkit/core/.cursor/hooks/bkit-gateguard.cjs",\n        ".bkit/core/.codex/hooks/bkit-gateguard.cjs",\n        ".bkit/core/.opencode/plugin/bkit-gateguard.js",\n        ".bkit/core/hooks/gateguard-engine.js",\n        ".bkit/core/hooks/gateguard-edit-payload.js",\n        ".bkit/core/.claude/hooks/bkit-readguard.cjs",\n        ".bkit/core/.cursor/hooks/bkit-readguard.cjs",\n        ".bkit/core/.codex/hooks/bkit-readguard.cjs",\n        ".bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs",\n        ".bkit/core/.opencode/plugin/bkit-readguard.js",\n        ".bkit/core/hooks/readguard-engine.js",\n        ".bkit/core/hooks/readguard-payload.js",\n        ".bkit/core/hooks/shell-lex.js",\n        ".bkit/core/hooks/guardrails-cmd.js",\n        ".bkit/core/hooks/guardrails-advice.js",\n        ".bkit/core/hooks/antigravity-hook.js",\n        ".bkit/core/.opencode/plugin/bkit-rules.js",\n        ".bkit/core/hooks/session-rules-advisory.js",\n        ".bkit/core/.codex/hooks/bkit-rules.cjs",\n        ".bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs",\n        "**/.claude/hooks/bkit-gateguard.cjs",\n',
      },
      {
        kind: "bkit-only",
        what: "the core hook sources share their mirrors' opt-outs",
        fill: '      "files": [\n        "**/.claude/hooks/bkit-guardrails.cjs",\n',
        with: '      "files": [\n        ".bkit/core/.claude/hooks/bkit-guardrails.cjs",\n        ".bkit/core/.cursor/hooks/bkit-guardrails.cjs",\n        ".bkit/core/.codex/hooks/bkit-guardrails.cjs",\n        ".bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs",\n        ".bkit/core/hooks/guardrails-deny.js",\n        ".bkit/core/hooks/guardrails-read.js",\n        ".bkit/core/hooks/guardrails-shell.js",\n        ".bkit/core/hooks/guardrails-tiers.js",\n        ".bkit/core/hooks/guardrails-context.js",\n        ".bkit/core/hooks/guardrails-retry.js",\n        "**/.claude/hooks/bkit-guardrails.cjs",\n',
      },
      {
        kind: "bkit-only",
        what: "per-file opt-outs for .bkit/core/engine",
        region: {
          template: ["\n  ]\n}\n", null],
          copy: [
            ',\n    {\n      "files": [".bkit/core/engine/audits/templates/slop-type-suppression.integration.test.ts"]',
            null,
          ],
        },
      },
    ],
  },
  ".envrc": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "GRAPHIFY_OUT (graphify section) and an unset key",
        region: {
          template: ["dotenv_if_exists .bkit/.env\n", null],
          copy: ["dotenv_if_exists .bkit/.env\n", null],
        },
      },
    ],
  },
  ".cursor/settings.json": identical,
  ".cursor/environment.json": identical,
  ".cursor/Dockerfile": identical,
  ".graphifyignore": {
    status: "adopted",
    edits: [
      {
        kind: "bkit-only",
        what: ".bkit/core/engine and .bkit/core/hooks are source; dist/ is committed",
        fill: ".agents/skills/\n.agents/plugins/\n.bkit/\n",
        with: ".agents/skills/\n.agents/plugins/\n# bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install\n# payload and the committed compiler output stay out.\n.bkit/shared/\n.bkit/templates/\n.bkit/core/.agents/\n.bkit/core/.claude/\n.bkit/core/.codex/\n.bkit/core/.cursor/\n.bkit/core/.opencode/\ndist/\n",
      },
    ],
  },
  ".serena/project.yml": {
    status: "adopted",
    edits: [
      { kind: "placeholder", what: "project name", fill: '"your-repo"', with: '"bkit"' },
      {
        kind: "bkit-only",
        what: ".bkit/core/engine and .bkit/core/hooks are source",
        fill: '  - ".bkit/**"\n',
        with: '  # bkit repo only: .bkit/core/engine and .bkit/core/hooks are source; the install payload stays out.\n  - ".bkit/shared/**"\n  - ".bkit/templates/**"\n  - ".bkit/core/.agents/**"\n  - ".bkit/core/.claude/**"\n  - ".bkit/core/.codex/**"\n  - ".bkit/core/.cursor/**"\n  - ".bkit/core/.opencode/**"\n',
      },
      {
        kind: "adapt",
        what: "this repo's committed compiler output",
        fill: '  - "apps/mobile/dist-plugins/**"\n',
        with: '  - "dist/**"\n',
      },
    ],
  },
  "docs/capabilities.md": { status: "generated", what: "pnpm bkit:graph:rollup writes it" },
  "docs/architecture.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Architecture\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Architecture\n", null], copy: ["# Architecture\n", null] },
      },
    ],
  },
  "docs/technology.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Technology\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Technology\n", null], copy: ["# Technology\n", null] },
      },
    ],
  },
  "docs/security.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Security\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Security\n", null], copy: ["# Security\n", null] },
      },
    ],
  },
  "docs/data-schema.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Data Schema\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Data Schema\n", null], copy: ["# Data Schema\n", null] },
      },
    ],
  },
  "docs/testing.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Testing\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Testing\n", null], copy: ["# Testing\n", null] },
      },
    ],
  },
  "docs/deployments.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Deployments\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Deployments\n", null], copy: ["# Deployments\n", null] },
      },
    ],
  },
  "docs/observability.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Observability\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Observability\n", null], copy: ["# Observability\n", null] },
      },
    ],
  },
  "docs/design.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Design\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Design\n", null], copy: ["# Design\n", null] },
      },
    ],
  },
  "docs/noise.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Noise\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Noise\n", null], copy: ["# Noise\n", null] },
      },
    ],
  },
  "docs/setup.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the starter's introduction",
        region: { template: ["> Starter document.", "# Setup\n"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "this repo's own facts, recorded over the starter",
        region: { template: ["# Setup\n", null], copy: ["# Setup\n", null] },
      },
    ],
  },
  "docs/areas.md": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "remove the template's copy instructions",
        region: { template: ["> Starter document.", "# Areas"], copy: ["", ""] },
      },
      {
        kind: "adapt",
        what: "the project's purpose, responsibilities and journeys",
        region: {
          template: ["## Repository purpose", null],
          copy: ["## Repository purpose", null],
        },
      },
    ],
  },
  "scripts/graphify/bkit-graph-drift-rules.json": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "this repo's capability rules",
        region: { template: ['  "rules": [\n', "  ]\n}\n"], copy: ['  "rules": [\n', "  ]\n}\n"] },
      },
    ],
  },
  "scripts/graphify/bkit-graph-external-rules.json": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "this repo's providers",
        region: {
          template: ['  "providers": [\n', "  ]\n}\n"],
          copy: ['  "providers": [\n', "  ]\n}\n"],
        },
      },
    ],
  },
  "scripts/graphify/bkit-graph-drift.py": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "source roots",
        fill: 'ROOTS = ("apps", "packages", "tooling", "scripts")',
        with: 'ROOTS = (".bkit/core/engine", "scripts")',
      },
    ],
  },
  "scripts/graphify/bkit-graph-eager.py": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "source roots",
        fill: 'ROOTS = ("apps", "packages")',
        with: 'ROOTS = (".bkit/core/engine", "scripts")',
      },
    ],
  },
  "scripts/graphify/bkit-graph-imports.py": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "source roots",
        fill: 'DEFAULT_ROOTS = ("apps", "packages")',
        with: 'DEFAULT_ROOTS = (".bkit/core/engine", "scripts")',
      },
    ],
  },
  "scripts/graphify/bkit-graphify-rollup.py": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "package boxes",
        fill: 'r"(apps/[^/]+|packages/[^/]+|tooling/[^/]+|scripts|supabase)", p)',
        with: 'r"(\\.bkit/[^/]+|scripts/[^/]+)/", p)',
      },
      {
        kind: "adapt",
        what: "one package per .bkit/core/engine folder",
        fill: "def by_package(p):\n",
        with: 'def by_package(p):\n    # .bkit/core/engine: one package per top-level folder or file.\n    if p.startswith(".bkit/core/engine/"):\n        return re.sub(r"\\.[^./]+$", "", "/".join(p.split("/")[:4]))\n',
      },
      {
        kind: "adapt",
        what: "one module per file in .bkit/core/engine",
        fill: "def by_module(p):\n",
        with: 'def by_module(p):\n    # .bkit/core/engine: one module per file.\n    if p.startswith(".bkit/core/engine/"):\n        return re.sub(r"\\.[^./]+$", "", p)\n',
      },
    ],
  },
  "scripts/graphify/bkit-graphify.sh": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "Mermaid edge weight for one module per file",
        fill: 'MMD_MIN_WEIGHT="${MMD_MIN_WEIGHT:-12}"',
        with: '# bkit repo: one module per .bkit/core/engine file, so the default is 6.\nMMD_MIN_WEIGHT="${MMD_MIN_WEIGHT:-6}"',
      },
      {
        kind: "adapt",
        what: "DETAILS carries the packages diagram",
        fill: 'GRAPH_EMBED_DOCS=""',
        with: 'GRAPH_EMBED_DOCS="DETAILS.md"',
      },
    ],
  },
  "scripts/graphify/bkit-graph-eager-rules.json": identical,
  "scripts/graphify/bkit-graph-embed.py": identical,
  "scripts/graphify/bkit-graph-pre-push.sh": identical,
  "scripts/graphify/bkit-graph-repair.py": identical,
  "scripts/graphify/bkit-graph-surface.py": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "workspace package scope",
        fill: "            # Replace @scope with this repo's workspace services scope.\n            doms |= set(re.findall(r\"@scope/services/",
        with: '            doms |= set(re.findall(r"@cbartens/services/',
      },
    ],
  },
  "scripts/graphify/bkit-graphify-graphml.py": identical,
  "scripts/cleanup/bkit-disk-prune.mjs": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "header: only the worktree and outbox steps apply",
        fill: " * paths below assume a monorepo with apps under `apps/`.",
        with: " * this repo builds no apps and runs no Turborepo, so only the worktree and outbox steps are kept.",
      },
      {
        kind: "adapt",
        what: "no build-process checks: no cache step is kept",
        region: {
          template: ["/** True when a process whose full command line", "/** `text` as JSON"],
          copy: ["", null],
        },
      },
      {
        kind: "adapt",
        what: "no Turborepo, Next.js or native build caches",
        region: {
          template: [
            "  {\n    // Comes back: the next build re-runs",
            "  {\n    // Comes back: `bkit worktrees setup`",
          ],
          copy: ["", null],
        },
      },
    ],
  },
  "scripts/cleanup/bkit-disk-prune.machine.mjs": {
    status: "not-adopted",
    what: "a per-machine file copied to ~/.config/bkit/, never into a repo",
  },
  "scripts/cleanup/bkit-tmp-prune.mjs": identical,
  "scripts/prettier/bkit-insert-ignore.mjs": identical,
  "scripts/secrets/bkit-secrets.mjs": identical,
  "scripts/secrets/bkit-secrets.config.mjs": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "sources: .bkit/.env only, no production surface",
        region: {
          template: ['    preview: "apps/web/.env.preview",\n', "    // `check` reference file."],
          copy: ['    preview: ".bkit/.env",\n', "    // `check` reference file."],
        },
      },
      {
        kind: "adapt",
        what: "stores: GitHub only",
        region: {
          template: ["    github: {},\n", "  },\n\n  // Never written"],
          copy: ["    github: {},\n", "  },\n\n  // Never written"],
        },
      },
      {
        kind: "adapt",
        what: "protected, optional and secret rows",
        region: {
          template: ["  protected: [", "\n  // One row per secret"],
          copy: ["  // CLAUDE_CODE_OAUTH_TOKEN", "\n  // One row per secret"],
        },
      },
      {
        kind: "adapt",
        what: "secret rows",
        region: {
          template: ["  secrets: {\n", "  },\n};\n"],
          copy: ["  secrets: {\n", "  },\n};\n"],
        },
      },
    ],
  },
  "scripts/slop/bkit-slop-type-suppression.mjs": identical,
  "scripts/serena/bkit-serena.context.yml": identical,
  "scripts/serena/bkit-serena-mcp.sh": identical,
  "scripts/serena/bkit-serena.mcp.json": identical,
  "scripts/serena/bkit-serena.codex.toml": identical,
  "scripts/serena/bkit-serena.opencode.json": identical,
  "scripts/serena/bkit-serena.locked.context.yml": identical,
  "scripts/serena/bkit-serena.cursor.json": identical,
  ".agents/plugins/bkit-serena/plugin.json": identical,
  ".agents/plugins/bkit-serena/mcp_config.json": {
    status: "adopted",
    edits: [
      {
        kind: "adapt",
        what: "distinguish the workspace server from an existing global Serena",
        fill: '"serena": {',
        with: '"serena_ws": {',
      },
    ],
  },
  "scripts/launchd/bkit-launchd-env.sh": identical,
  "scripts/launchd/bkit-launchd.plist": {
    status: "not-adopted",
    what: "machine-local LaunchAgent plist lives in ~/Library/LaunchAgents/",
  },
  "scripts/launchd/bkit-launchd.env.example": {
    status: "not-adopted",
    what: "machine-local secrets env file lives in ~/.config/bkit/launchd.env",
  },
};

function countOf(text: string, needle: string): number {
  return needle === "" ? 0 : text.split(needle).length - 1;
}

// Text from `from` (inclusive) to `to` (exclusive; null = end), searched after `from`.
function span(text: string, from: string, to: string | null, label: string): [number, number] {
  expect(countOf(text, from), `${label}: anchor ${JSON.stringify(from)} once`).toBe(1);
  const start = text.indexOf(from);
  if (to === null) return [start, text.length];
  const end = text.indexOf(to, start);
  expect(end, `${label}: anchor ${JSON.stringify(to)} after ${JSON.stringify(from)}`).not.toBe(-1);
  return [start, end];
}

/** A failed precondition of an edit, recorded rather than thrown so the test asserts them all at once. */
function mismatch(
  problems: string[],
  label: string,
  what: string,
  actual: number,
  expected: number,
): void {
  if (actual !== expected) problems.push(`${label}: ${what} — expected ${expected}, got ${actual}`);
}

/** The template with every edit applied in order, plus each edit precondition that did not hold. */
function apply(
  template: string,
  copy: string,
  edits: Edit[],
  rel: string,
): { text: string; problems: string[] } {
  let text = template;
  const problems: string[] = [];
  for (const edit of edits) {
    const label = `${rel} — ${edit.what}`;
    if ("fill" in edit) {
      mismatch(problems, label, "occurrences", countOf(text, edit.fill), edit.count ?? 1);
      text = text.split(edit.fill).join(edit.with);
    } else if ("dropStep" in edit) {
      const name = edit.dropStep.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const step = new RegExp(`^      - name: ${name}\\n(?:(?: {8,}.*|)\\n)*`, "gm");
      mismatch(problems, label, "steps", text.match(step)?.length ?? 0, edit.count ?? 1);
      text = text.replace(step, "");
    } else if ("dropStub" in edit) {
      const stub = new RegExp(`^[ \\t]*# bkit-stub:${edit.dropStub} —.*\\n(?:.+\\n)*\\n`, "gm");
      mismatch(problems, label, "stub blocks", text.match(stub)?.length ?? 0, 1);
      text = text.replace(stub, "");
    } else {
      const [ts, te] = span(text, edit.region.template[0], edit.region.template[1], label);
      const [cs, ce] =
        edit.region.copy[0] === "" ? [0, 0] : span(copy, ...edit.region.copy, `${label} (copy)`);
      text = text.slice(0, ts) + copy.slice(cs, ce) + text.slice(te);
    }
  }
  return { text, problems };
}

function templatePaths(): string[] {
  const root = getTemplatesRoot();
  return listFilesRecursive(root)
    .map((abs) => remapTemplateDest(path.relative(root, abs)).split(path.sep).join("/"))
    .filter((rel) => !rel.startsWith("context/") && !rel.startsWith("tracker/"))
    .sort();
}

/** The `ADOPTED` entries with one status, narrowed to that status's shape. */
function entriesWith<S extends Entry["status"]>(
  status: S,
): Array<[string, Extract<Entry, { status: S }>]> {
  return Object.entries(ADOPTED).filter(([, e]) => e.status === status) as Array<
    [string, Extract<Entry, { status: S }>]
  >;
}

describe("this repo adopts its own templates", () => {
  const repo = getPkgRoot();
  const templatesRoot = getTemplatesRoot();

  it("every template has an entry, and every entry is a template", () => {
    const paths = templatePaths();
    expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-feature.yml");
    expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-task.yml");
    expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-idea.yml");
    expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-change.yml");
    for (const form of ["bkit-feature.yml", "bkit-task.yml"]) {
      const entry = ADOPTED[`.github/ISSUE_TEMPLATE/${form}`];
      expect(entry).toMatchObject({ status: "adopted" });
      expect(entry).not.toHaveProperty("copyAs");
    }
    for (const superseded of ["bkit-idea.yml", "bkit-change.yml"]) {
      expect(fs.existsSync(path.join(repo, ".github/ISSUE_TEMPLATE", superseded)), superseded).toBe(
        false,
      );
    }
    expect(paths).toContain("docs/areas.md");
    expect(paths).not.toContain("docs/components.md");
    expect(ADOPTED["docs/areas.md"]).toMatchObject({ status: "adopted" });
    expect(Object.keys(ADOPTED).sort()).toEqual(paths);
  });

  const copyPathOf = (rel: string) => {
    const entry = ADOPTED[rel];
    return path.join(repo, entry?.status === "adopted" ? (entry.copyAs ?? rel) : rel);
  };

  it.each(entriesWith("not-adopted"))("%s", (rel, entry) => {
    expect(fs.existsSync(copyPathOf(rel)), `${rel}: ${entry.what}`).toBe(false);
  });

  // Generated and distinct files only have to exist; their content is not a copy of the template.
  const existenceOnly = [...entriesWith("generated"), ...entriesWith("distinct")].map(
    ([rel]) => rel,
  );
  it.each(existenceOnly)("%s", (rel) => {
    expect(fs.existsSync(copyPathOf(rel)), rel).toBe(true);
  });

  /** Adopted files whose copy is also pinned to carry no unprefixed `pnpm graph` hint (#748). */
  const GRAPHIFY_BRANDED = [
    "scripts/graphify/bkit-graphify.sh",
    "scripts/graphify/bkit-graphify-rollup.py",
  ];
  const UNPREFIXED_GRAPH = /pnpm graph(?!ify)/;

  /** Adopted workflows whose copy is also pinned to carry `bkit-` workflow and job display names (#748). */
  const BRANDED_WORKFLOWS = [
    ".github/workflows/bkit-cloud.yml",
    ".github/workflows/bkit-renovate.yml",
    ".github/workflows/bkit-trivy.yml",
  ];

  /** Workflow and job display names (`name`, else the job id) in a workflow text that lack `bkit-`. */
  function unprefixedDisplayNames(text: string): string[] {
    const doc = parseYamlText(text) as { name?: unknown; jobs?: Record<string, unknown> };
    const bad: string[] = [];
    if (typeof doc.name !== "string" || !doc.name.startsWith("bkit-"))
      bad.push(`name: ${doc.name}`);
    for (const [id, job] of Object.entries(doc.jobs ?? {})) {
      const named = (job as { name?: unknown }).name;
      const display = typeof named === "string" ? named : id;
      if (!display.startsWith("bkit-")) bad.push(`job ${id}: ${display}`);
    }
    return bad;
  }

  function expectCopyMatchesTemplate(rel: string, entry: Extract<Entry, { status: "adopted" }>) {
    const copyPath = copyPathOf(rel);
    expect(fs.existsSync(copyPath), rel).toBe(true);
    const template = fs.readFileSync(path.join(templatesRoot, rel), "utf-8");
    const copy = fs.readFileSync(copyPath, "utf-8");
    const applied = apply(template, copy, entry.edits, rel);
    expect(applied.problems).toEqual([]);
    expect(copy).toBe(applied.text);
    return { template, copy };
  }

  const OWN_TESTS = new Set([...GRAPHIFY_BRANDED, ...BRANDED_WORKFLOWS]);
  it.each(entriesWith("adopted").filter(([rel]) => !OWN_TESTS.has(rel)))("%s", (rel, entry) => {
    const { template, copy } = expectCopyMatchesTemplate(rel, entry);
    expect(copy.length).toBeGreaterThan(0);
    // The static and unit jobs of bkit-ci.yml each carry the manual-run verbose marker step, in the template and the copy.
    const step = "- name: Read Verbose Marker (Manual Run)";
    const expected: Record<string, number> = {
      ...Object.fromEntries(entriesWith("adopted").map(([r]) => [r, 0])),
      ".github/workflows/bkit-ci.yml": 2,
    };
    expect(template.split(step).length - 1).toBe(expected[rel]);
    expect(copy.split(step).length - 1).toBe(expected[rel]);
  });

  it("scripts/graphify/bkit-graphify.sh", () => {
    const entry = ADOPTED["scripts/graphify/bkit-graphify.sh"] as Extract<
      Entry,
      { status: "adopted" }
    >;
    const { template, copy } = expectCopyMatchesTemplate(
      "scripts/graphify/bkit-graphify.sh",
      entry,
    );
    expect(template).not.toMatch(UNPREFIXED_GRAPH);
    expect(copy).not.toMatch(UNPREFIXED_GRAPH);
    expect(copy).toContain("pnpm bkit:graph");
  });

  it("scripts/graphify/bkit-graphify-rollup.py", () => {
    const entry = ADOPTED["scripts/graphify/bkit-graphify-rollup.py"] as Extract<
      Entry,
      { status: "adopted" }
    >;
    const { template, copy } = expectCopyMatchesTemplate(
      "scripts/graphify/bkit-graphify-rollup.py",
      entry,
    );
    expect(template).not.toMatch(UNPREFIXED_GRAPH);
    expect(copy).not.toMatch(UNPREFIXED_GRAPH);
    expect(copy).toContain("pnpm bkit:graph:rollup");
  });

  it(".github/workflows/bkit-cloud.yml", () => {
    const rel = ".github/workflows/bkit-cloud.yml";
    const entry = ADOPTED[rel] as Extract<Entry, { status: "adopted" }>;
    const { template, copy } = expectCopyMatchesTemplate(rel, entry);
    expect(copy.length).toBeGreaterThan(0);
    expect(unprefixedDisplayNames(template)).toEqual([]);
    expect(unprefixedDisplayNames(copy)).toEqual([]);
  });

  it(".github/workflows/bkit-renovate.yml", () => {
    const rel = ".github/workflows/bkit-renovate.yml";
    const entry = ADOPTED[rel] as Extract<Entry, { status: "adopted" }>;
    const { template, copy } = expectCopyMatchesTemplate(rel, entry);
    expect(copy.length).toBeGreaterThan(0);
    expect(unprefixedDisplayNames(template)).toEqual([]);
    expect(unprefixedDisplayNames(copy)).toEqual([]);
  });

  it(".github/workflows/bkit-trivy.yml", () => {
    const rel = ".github/workflows/bkit-trivy.yml";
    const entry = ADOPTED[rel] as Extract<Entry, { status: "adopted" }>;
    const { template, copy } = expectCopyMatchesTemplate(rel, entry);
    expect(copy.length).toBeGreaterThan(0);
    expect(unprefixedDisplayNames(template)).toEqual([]);
    expect(unprefixedDisplayNames(copy)).toEqual([]);
  });

  it("adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies", () => {
    for (const rel of [
      "scripts/serena/bkit-serena.context.yml",
      "scripts/serena/bkit-serena-mcp.sh",
      "scripts/serena/bkit-serena.mcp.json",
      "scripts/serena/bkit-serena.codex.toml",
      "scripts/serena/bkit-serena.opencode.json",
      "scripts/serena/bkit-serena.locked.context.yml",
      "scripts/serena/bkit-serena.cursor.json",
      ".agents/plugins/bkit-serena/plugin.json",
    ]) {
      expect(ADOPTED[rel], rel).toEqual(identical);
      expect(fs.existsSync(path.join(repo, rel)), rel).toBe(true);
      expect(fs.existsSync(path.join(templatesRoot, rel)), rel).toBe(true);
      expect(fs.readFileSync(path.join(repo, rel), "utf-8"), rel).toBe(
        fs.readFileSync(path.join(templatesRoot, rel), "utf-8"),
      );
    }

    const workspaceConfig = ".agents/plugins/bkit-serena/mcp_config.json";
    expect(ADOPTED[workspaceConfig]).toEqual({
      status: "adopted",
      edits: [
        {
          kind: "adapt",
          what: "distinguish the workspace server from an existing global Serena",
          fill: '"serena": {',
          with: '"serena_ws": {',
        },
      ],
    });
    expect(fs.existsSync(path.join(repo, workspaceConfig))).toBe(true);
    expect(fs.existsSync(path.join(templatesRoot, workspaceConfig))).toBe(true);
    const templateConfig = fs.readFileSync(path.join(templatesRoot, workspaceConfig), "utf-8");
    const adoptedConfig = fs.readFileSync(path.join(repo, workspaceConfig), "utf-8");
    expect(Object.keys(JSON.parse(templateConfig).mcpServers)).toEqual(["serena"]);
    expect(Object.keys(JSON.parse(adoptedConfig).mcpServers)).toEqual(["serena_ws"]);
    expect(countOf(templateConfig, '"serena": {')).toBe(1);
    expect(countOf(adoptedConfig, '"serena_ws": {')).toBe(1);
    expect(adoptedConfig).toBe(templateConfig.replace('"serena": {', '"serena_ws": {'));

    expect(fs.existsSync(path.join(repo, "scripts/serena/bkit-serena.antigravity.json"))).toBe(
      false,
    );
    expect(ADOPTED["scripts/serena/bkit-serena.antigravity.json"]).toBeUndefined();

    const serena = parseYamlText(
      fs.readFileSync(path.join(repo, ".serena/project.yml"), "utf-8"),
    ) as { ignored_paths: string[]; excluded_tools: string[] };
    expect(serena.excluded_tools).not.toContain("activate_project");
    expect(serena.ignored_paths).toEqual(
      expect.arrayContaining([".codex/**", ".agents/plugins/**", ".bkit/core/.agents/**"]),
    );

    const graphifyLines = fs
      .readFileSync(path.join(repo, ".graphifyignore"), "utf-8")
      .split("\n")
      .map((line) => line.trim());
    expect(graphifyLines).toEqual(
      expect.arrayContaining([".agents/plugins/", ".bkit/core/.agents/"]),
    );

    const vale = fs.readFileSync(path.join(repo, ".vale.ini"), "utf-8");
    expect(vale).toContain("[**/.agents/plugins/**/skills/**/*.md]");

    const renovate = fs.readFileSync(path.join(repo, ".github/renovate.json5"), "utf-8");
    expect(renovate).toMatch(/ignorePaths:\s*\[[\s\S]*?"\.agents\/plugins\/bkit\/\*\*"/);
  });
});
