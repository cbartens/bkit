#!/bin/sh
# Probe 1: featureBase in a full clone with no local dev, branch cut from a local dev two
# commits ahead of origin/dev; then the same after pointing refs/heads/dev at baseSha.
set -u
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=probe GIT_AUTHOR_EMAIL=probe@localhost GIT_COMMITTER_NAME=probe GIT_COMMITTER_EMAIL=probe@localhost
WT=/Users/christian/Documents/GitHub/bkit/.worktrees/1293-feature-run-cloud
SPIKE="$WT/docs/plans/202612/logs/1293-feature-run-cloud/spike"
T=$(mktemp -d /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p1.XXXX)
FID=1234-probe
ROWS=docs/plans/202612/logs/$FID/status.jsonl
fb() { (cd "$WT" && ./node_modules/.bin/tsx "$SPIKE/fb.ts" "$1"); }
q() { git -C "$1" log --oneline --format='%h %s' "$2"; }

git init -q --bare -b dev "$T/remote.git"
git clone -q "$T/remote.git" "$T/here" 2>/dev/null
cd "$T/here" || exit 1
git switch -q -c dev
echo a > a.txt && git add a.txt && git commit -q -m "A: on origin/dev"
git push -q origin dev
echo l1 > landed1.txt && git add landed1.txt && git commit -q -m "L1: landed build, unpushed"
echo l2 > landed2.txt && git add landed2.txt && git commit -q -m "L2: landed build, unpushed"
BASE=$(git rev-parse HEAD)
git switch -q -c "feat/$FID"
mkdir -p "$(dirname "$ROWS")"
printf '{"type":"manage-bound","workflow":"build","parent":"1293-feature-run-cloud","host":"claude","baseSha":"%s","at":"2026-12-26T00:00:00Z"}\n' "$BASE" > "$ROWS"
git add "$ROWS" && git commit -q -m "chore($FID): bind to managed run bkit [skip ci]"
git push -q -u origin "feat/$FID" 2>&1
echo "== here: local dev two ahead of origin/dev =="
echo "rev-list --count origin/dev..dev: $(git rev-list --count origin/dev..dev)"
echo "baseSha (local dev tip at the cut): $(git rev-parse --short "$BASE")"

git clone -q --branch "feat/$FID" "$T/remote.git" "$T/cloud" 2>&1
cd "$T/cloud" || exit 1
echo "== cloud clone refs =="
git for-each-ref --format='%(refname) %(objectname:short)'
echo own > own.txt && git add own.txt && git commit -q -m "W1: the build's own work"

echo "== case 1: no local dev =="
fb "$T/cloud"
R=$(git merge-base HEAD origin/dev)
echo "files in origin/dev...HEAD:"; git diff --name-only "origin/dev...HEAD"

echo "== case 2: local dev created from origin/dev (git branch dev origin/dev) =="
git branch -q dev origin/dev
fb "$T/cloud"
git branch -q -D dev

echo "== case 3: refs/heads/dev pointed at the recorded baseSha =="
READ_BASE=$(sed -n 's/.*"type":"manage-bound".*"baseSha":"\([0-9a-f]*\)".*/\1/p' "$ROWS" | tail -1)
echo "baseSha read from $ROWS: $(git rev-parse --short "$READ_BASE")"
git update-ref refs/heads/dev "$READ_BASE"
OUT=$(fb "$T/cloud"); echo "$OUT"
FB=$(printf '%s' "$OUT" | sed -n 's/.*"featureBase":"\([0-9a-f]*\)".*/\1/p')
echo "featureBase == baseSha: $([ "$FB" = "$READ_BASE" ] && echo yes || echo no)"
echo "files in $(git rev-parse --short "$FB")..HEAD:"; git diff --name-only "$FB..HEAD"
echo "origin/dev meeting point was: $(git rev-parse --short "$R")"
echo "probe dir: $T"
