#!/bin/sh
# Probe 3: what .husky/pre-push selects for a code-carrying work-in-progress push of a bound
# feat/* branch whose last commit carries ` bkit [skip ci]`. Runs the hook's own lines
# 81-528 verbatim (disk prune left out) in a full clone of bkit's dev, with git's real ref
# line on stdin. `pnpm -s bkit ci skip-token|min-push|bookkeeping-push` run the real engine.
# The heavy checks and the gate itself are NOT run (scope: no full gate, no tests lock):
# their command lines are printed as "WOULD RUN".
set -u
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=probe GIT_AUTHOR_EMAIL=probe@localhost GIT_COMMITTER_NAME=probe GIT_COMMITTER_EMAIL=probe@localhost
WT=/Users/christian/Documents/GitHub/bkit/.worktrees/1293-feature-run-cloud
T=$(mktemp -d /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p3.XXXX)
FID=9999-probe
B="feat/$FID"
ROWS=docs/plans/202612/logs/$FID/status.jsonl

git clone -q --bare --single-branch --branch dev /Users/christian/Documents/GitHub/bkit "$T/remote.git"
git clone -q --branch dev "$T/remote.git" "$T/cloud"
cd "$T/cloud" || exit 1
echo "hook blob in clone: $(git hash-object .husky/pre-push)"
git switch -q -c "$B"
mkdir -p "$(dirname "$ROWS")"
echo '{"type":"manage-bound","workflow":"build","parent":"1293-feature-run-cloud"}' > "$ROWS"
git add "$ROWS" && git commit -q -m "chore($FID): bind bkit [skip ci]"
git push -q -u origin "$B"
REMOTE_SHA=$(git rev-parse HEAD)
# The work-in-progress step commit: one engine source file plus a status row.
echo '// probe edit' >> .bkit/core/engine/commands/workflow/feature-base.ts
echo '{"type":"step-done","step":"build-task-1"}' >> "$ROWS"
git add -A && git commit -q -m "chore($FID): build-task-1 bkit [skip ci]"
LOCAL_SHA=$(git rev-parse HEAD)
echo "pushed files: $(git diff --name-only "$REMOTE_SHA..$LOCAL_SHA" | tr '\n' ' ')"

E() { "$WT/node_modules/.bin/tsx" "$WT/.bkit/core/engine/cli.ts" "$@"; }
echo "== engine shape checks, one by one =="
E ci skip-token < /dev/null > /dev/null 2>&1; echo "bkit ci skip-token: exit $?"
E ci min-push "--update=$REMOTE_SHA:$LOCAL_SHA" < /dev/null; echo "bkit ci min-push --update=...: exit $?"
E ci bookkeeping-push "--from=$REMOTE_SHA" < /dev/null; echo "bkit ci bookkeeping-push --from=...: exit $?"

SEG="$T/hook-segment.sh"
{
  cat <<EOF
set -e
WT='$WT'
EOF
  cat <<'EOF'
pnpm() {
  case "$*" in
    "-s bkit ci skip-token"*|"-s bkit ci min-push"*|"-s bkit ci bookkeeping-push"*)
      shift 2; "$WT/node_modules/.bin/tsx" "$WT/.bkit/core/engine/cli.ts" "$@" ;;
    *) echo "[probe] WOULD RUN: pnpm $*" >&2 ;;
  esac
}
node() { echo "[probe] WOULD RUN: node $*" >&2; }
bash() { echo "[probe] WOULD RUN: bash $*" >&2; }
EOF
  sed -n '81,512p' "$T/cloud/.husky/pre-push"
  echo 'echo "[probe] BRANCH=$BRANCH IS_REVERT=$IS_REVERT PR_LOOKUP=$PR_LOOKUP OPEN_PR=$OPEN_PR MIN_PUSH=$MIN_PUSH PUSH_DEV_SHA=$PUSH_DEV_SHA" >&2'
  sed -n '513,528p' "$T/cloud/.husky/pre-push"
  echo 'echo "[probe] reached the end of the gate line block" >&2'
} > "$SEG"

REFLINE="refs/heads/$B $LOCAL_SHA refs/heads/$B $REMOTE_SHA"
echo "== hook run V1: gh cannot answer (origin is a local path; the cloud proxy's GraphQL 403 behaves the same) =="
printf '%s\n' "$REFLINE" | sh "$SEG" origin "$T/remote.git"; echo "segment exit=$?"
echo "== hook run V2: gh answers for cbartens/bkit (GH_REPO), no open PR for $B =="
printf '%s\n' "$REFLINE" | GH_REPO=cbartens/bkit sh "$SEG" origin "https://github.com/cbartens/bkit.git"; echo "segment exit=$?"
echo "probe dir: $T"
