#!/bin/sh
# Throwaway probe for claim C7: with the design's per-file ignore, does actionlint
# 1.7.12 pass the filled bkit-cloud.yml carrying `queue: max`, and only that file?
# Run from the repository root: sh docs/plans/.../spike/c7-actionlint.sh
set -u
ROOT=$(pwd)
SPIKE="$ROOT/docs/plans/202612/logs/397-bkit-cloud-concurrency/spike"
W="$SPIKE/c7-work"
rm -rf "$W"; mkdir -p "$W"
TPL="$ROOT/.bkit/templates/.github/workflows/bkit-cloud.yml"

# Filled copy, exactly as the test fills it (workflow-templates.integration.test.ts:582-584).
sed -e 's/{{CLOUD_RUNNER}}/ubuntu-latest/g' -e 's/{{NODE_VERSION}}/22/g' "$TPL" > "$W/filled.yml"
# Design block 1: workflow-level cancel-in-progress false + queue: max (2-space indent = workflow level only).
awk '/^  cancel-in-progress: /{print "  cancel-in-progress: false"; print "  queue: max"; next} {print}' "$W/filled.yml" > "$W/queued.yml"
echo "workflow-level block lines changed:"; diff "$W/filled.yml" "$W/queued.yml"

CFG='paths:
  .github/workflows/bkit-cloud.yml:
    ignore:
      - '"'"'unexpected key "queue" for "concurrency" section'"'"'
'
OTHER='name: other
on: workflow_dispatch
concurrency:
  group: other
  cancel-in-progress: false
  queue: max
jobs:
  a:
    runs-on: ubuntu-latest
    steps:
      - run: echo hi
'

run() { label=$1; shift; echo "== $label"; echo "\$ $*"; "$@"; echo "exit=$?"; }

# (f) baseline: unmodified filled template, test layout.
mkdir -p "$W/f"; cp "$W/filled.yml" "$W/f/bkit-cloud.yml"
(cd "$W/f" && run "f baseline, no queue, test layout" actionlint -no-color bkit-cloud.yml)

# (a) test layout today: file alone in a temp dir, no config.
mkdir -p "$W/a"; cp "$W/queued.yml" "$W/a/bkit-cloud.yml"
(cd "$W/a" && run "a queue, test layout, no config" actionlint -no-color bkit-cloud.yml)

# (b) repo layout with config, no .git.
mkdir -p "$W/b/.github/workflows"; cp "$W/queued.yml" "$W/b/.github/workflows/bkit-cloud.yml"; printf '%s' "$CFG" > "$W/b/.github/actionlint.yaml"
(cd "$W/b" && run "b queue, repo layout + config, no .git" actionlint -no-color .github/workflows/bkit-cloud.yml)

# (c) repo layout with config and .git, plus a second workflow carrying the same key.
mkdir -p "$W/c/.github/workflows"; cp "$W/queued.yml" "$W/c/.github/workflows/bkit-cloud.yml"; printf '%s' "$CFG" > "$W/c/.github/actionlint.yaml"
printf '%s' "$OTHER" > "$W/c/.github/workflows/other.yml"
git -C "$W/c" init -q
(cd "$W/c" && run "c1 queue, repo layout + config + .git, bkit-cloud.yml only" actionlint -no-color .github/workflows/bkit-cloud.yml)
(cd "$W/c" && run "c2 same repo, other.yml with the same key" actionlint -no-color .github/workflows/other.yml)
(cd "$W/c" && run "c3 same repo, no args (all workflows)" actionlint -no-color)

# (d) test layout with -config-file pointing at the same config.
mkdir -p "$W/d"; cp "$W/queued.yml" "$W/d/bkit-cloud.yml"; printf '%s' "$CFG" > "$W/d/actionlint.yaml"
(cd "$W/d" && run "d queue, test layout, -config-file" actionlint -no-color -config-file actionlint.yaml bkit-cloud.yml)

# (d2) repo layout, no .git, -config-file pointing at the config.
(cd "$W/b" && run "d2 queue, repo layout, no .git, -config-file" actionlint -no-color -config-file .github/actionlint.yaml .github/workflows/bkit-cloud.yml)
