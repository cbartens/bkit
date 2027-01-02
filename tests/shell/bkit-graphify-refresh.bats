#!/usr/bin/env bats
# tests/shell/bkit-graphify-refresh.bats — scripts/graphify/bkit-graphify.sh refresh against a stub `graphify`.
#
# refresh runs the build in a throwaway checkout. The scratch repo stages its own stand-in
# scripts/graphify/bkit-graphify.sh, which that checkout runs: `build` writes a graph.json and a
# manifest.json that name src.txt's text, and `register` writes src.txt into docs/capabilities.md
# as its packages diagram, so each output shows which tree was built. The real bkit-graph-embed.py
# then copies that diagram into the DETAILS, the one doc bkit's GRAPH_EMBED_DOCS lists.
# Run: bats tests/shell/bkit-graphify-refresh.bats

GRAPHIFY="$(cd "$(dirname "$BATS_TEST_FILENAME")/../.." && pwd)/scripts/graphify/bkit-graphify.sh"
EMBED="$(dirname "$GRAPHIFY")/bkit-graph-embed.py"

setup() {
  WORK="$(mktemp -d)"
  REPO="$WORK/repo"
  mkdir -p "$WORK/bin" "$REPO/scripts/graphify" "$REPO/docs"
  local spec
  spec="$(bash "$GRAPHIFY" spec)"
  printf '#!/bin/sh\necho "graphify %s"\n' "${spec##*==}" > "$WORK/bin/graphify"
  chmod +x "$WORK/bin/graphify"
  export PATH="$WORK/bin:$PATH"
  unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE
  cd "$REPO"
  git init --quiet
  git config user.name test
  git config user.email test@example.invalid
  cat > scripts/graphify/bkit-graphify.sh <<'STANDIN'
#!/usr/bin/env bash
case "$1" in
  build)
    mkdir -p docs/graphify-out
    echo "graph from $(cat src.txt)" > docs/graphify-out/graph.json
    echo "manifest from $(cat src.txt)" > docs/graphify-out/manifest.json
    ;;
  register)
    body=$(cat src.txt) || exit 1
    printf '## Architecture — packages\n\n```mermaid\n%s\n```\n' "$body" > docs/capabilities.md
    ;;
esac
STANDIN
  cp "$EMBED" scripts/graphify/bkit-graph-embed.py
  printf '# Details\n\n<!-- graph:packages:start -->\n<!-- graph:packages:end -->\n\nTail\n' > DETAILS.md
  echo committed > src.txt
  echo stale > docs/capabilities.md
  echo graphify-out/ > .gitignore
  git add -A
  git commit --quiet -m init
}

# The diagram body between the DETAILS markers, fences and markers dropped.
details_diagram() {
  sed -n '/^```mermaid$/,/^```$/p' DETAILS.md | sed '1d;$d'
}

teardown() {
  cd /
  rm -rf "$WORK"
}

@test "refresh --worktree reflects unstaged code edits instead of reverting to HEAD" {
  echo staged > src.txt
  git add src.txt
  echo unstaged > src.txt
  run bash "$GRAPHIFY" refresh --worktree
  [ "$status" -eq 0 ]
  grep -qx unstaged docs/capabilities.md
  [ "$(details_diagram)" = "unstaged" ]
  [ "$(git show :src.txt)" = "staged" ]
  [ "$(cat src.txt)" = "unstaged" ]
}

@test "worktree refresh preserves staged defaults and writes only graph documents" {
  echo staged > src.txt
  git add src.txt
  echo unstaged > src.txt
  echo untouched > local-note.txt
  run bash "$GRAPHIFY" refresh
  [ "$status" -eq 0 ]
  grep -qx staged docs/capabilities.md
  [ "$(details_diagram)" = "staged" ]
  before_index="$(git write-tree)"
  before_files="$(git status --porcelain --untracked-files=all)"
  run bash "$GRAPHIFY" refresh --worktree
  [ "$status" -eq 0 ]
  grep -qx unstaged docs/capabilities.md
  [ "$(details_diagram)" = "unstaged" ]
  [ "$(head -1 DETAILS.md)" = "# Details" ]
  [ "$(tail -1 DETAILS.md)" = "Tail" ]
  [ "$(cat local-note.txt)" = "untouched" ]
  [ "$(cat src.txt)" = "unstaged" ]
  [ "$(git write-tree)" = "$before_index" ]
  [ "$(git status --porcelain --untracked-files=all)" = "$before_files" ]
  [ "$(git diff --name-only -- src.txt local-note.txt scripts)" = "src.txt" ]
}

@test "refresh builds the register from the staged files, not HEAD or unstaged edits" {
  echo staged > src.txt
  git add src.txt
  echo unstaged > src.txt
  run bash "$GRAPHIFY" refresh
  [ "$status" -eq 0 ]
  grep -qx staged docs/capabilities.md
}

@test "refresh rewrites the DETAILS copy of the packages diagram from the new register" {
  echo staged > src.txt
  git add src.txt
  run bash "$GRAPHIFY" refresh
  [ "$status" -eq 0 ]
  [ "$(details_diagram)" = "staged" ]
  [ "$(head -1 DETAILS.md)" = "# Details" ]
  [ "$(tail -1 DETAILS.md)" = "Tail" ]
}

@test "refresh replaces a damaged saved graph with the one it built, so the next check starts from it" {
  mkdir -p docs/graphify-out
  echo damaged > docs/graphify-out/graph.json
  echo damaged > docs/graphify-out/manifest.json
  echo staged > src.txt
  git add src.txt
  run bash "$GRAPHIFY" refresh
  [ "$status" -eq 0 ]
  [ "$(cat docs/graphify-out/graph.json)" = "graph from staged" ]
  [ "$(cat docs/graphify-out/manifest.json)" = "manifest from staged" ]
}

@test "refresh drops a file deleted in the index from the build" {
  git rm --quiet src.txt
  run bash "$GRAPHIFY" refresh
  [ "$status" -ne 0 ]
  [ "$(cat docs/capabilities.md)" = "stale" ]
  [ -z "$(details_diagram)" ]
}

@test "refresh replaces the text between the graphify markers and keeps an unstaged edit outside them" {
  cat > scripts/graphify/bkit-graphify.sh <<'STANDIN'
#!/usr/bin/env bash
case "$1" in
  build)
    mkdir -p docs/graphify-out
    echo "graph from $(cat src.txt)" > docs/graphify-out/graph.json
    echo "manifest from $(cat src.txt)" > docs/graphify-out/manifest.json
    ;;
  register)
    body=$(cat src.txt) || exit 1
    printf '# Capabilities\n\n<!-- graphify:start -->\n\n## Architecture — packages\n\n```mermaid\n%s\n```\n\n<!-- graphify:end -->\n\nStaged tail\n' "$body" > docs/capabilities.md
    ;;
esac
STANDIN
  printf '# Capabilities\n\n<!-- graphify:start -->\n\nold region\n\n<!-- graphify:end -->\n\nStaged tail\n' > docs/capabilities.md
  echo staged > src.txt
  git add -A
  printf '# Capabilities\n\nUnstaged note\n\n<!-- graphify:start -->\n\nold region\n\n<!-- graphify:end -->\n\nStaged tail\n' > docs/capabilities.md
  run bash "$GRAPHIFY" refresh
  [ "$status" -eq 0 ]
  grep -qx 'Unstaged note' docs/capabilities.md
  grep -qx staged docs/capabilities.md
  [ "$(tail -1 docs/capabilities.md)" = "Staged tail" ]
  run grep -qx 'old region' docs/capabilities.md
  [ "$status" -ne 0 ]
  [ "$(details_diagram)" = "staged" ]
}

@test "refresh --worktree cleans up its scratch index and prints its error when snapshotting fails" {
  local snap_tmp="$WORK/snap-tmp"
  mkdir -p "$snap_tmp"
  # Git refuses to add a repository without a commit, for root too.
  git init -q nested
  local rc=0
  TMPDIR="$snap_tmp" bash "$GRAPHIFY" refresh --worktree >"$WORK/stdout.txt" 2>"$WORK/stderr.txt" || rc=$?
  [ "$rc" -ne 0 ]
  grep -q 'could not snapshot the working tree' "$WORK/stderr.txt"
  local remaining
  remaining=$(find "$snap_tmp" -maxdepth 1 -name 'graph-index-*')
  [ -z "$remaining" ]
}

@test "refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched" {
  git checkout -q -b side
  echo side-change > src.txt
  git add src.txt
  git commit -q -m side
  git checkout -q -
  echo main-change > src.txt
  git add src.txt
  git commit -q -m main
  run git merge side
  [ "$status" -ne 0 ]
  [ -n "$(git ls-files -u)" ]
  local before_caps before_details rc=0
  before_caps="$(cat docs/capabilities.md)"
  before_details="$(cat DETAILS.md)"
  bash "$GRAPHIFY" refresh --worktree >"$WORK/stdout.txt" 2>"$WORK/stderr.txt" || rc=$?
  [ "$rc" -eq 1 ]
  grep -q 'the index has unmerged paths — resolve them first' "$WORK/stderr.txt"
  [ "$(cat docs/capabilities.md)" = "$before_caps" ]
  [ "$(cat DETAILS.md)" = "$before_details" ]
  run grep -q '<<<<<<<' docs/capabilities.md DETAILS.md
  [ "$status" -ne 0 ]
}
