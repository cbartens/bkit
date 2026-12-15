#!/usr/bin/env bash
# bkit-preflight.sh — Cursor Cloud sessionStart hook (failClosed: true)
#
# Validates tracker issue state before any background/cloud session does bkit
# work. Refuses the session if the issue isn't approved for automation.
#
# Trigger:  is_background_agent === true (received via stdin JSON).
# Guards:   `bkit:auto` label present; issue state not terminal by category.
# Setup:    See `.bkit/README.md` for the configured tracker.
#
# Cursor honours non-zero exit as a hard stop (failClosed: true) — non-zero
# blocks the session before the agent starts. Failures are also surfaced via
# `additional_context` so the user sees the reason.
#
# bkit generates the managed block at install: the tracker guard and the rules-read
# advisory are shared with the Claude hook (bkit's `hooks/preflight-tracker.sh` and
# `hooks/preflight-rules.sh`); the trigger, the runtime marker and the output shape
# below are Cursor's own.

# <!-- bkit:start -->

# <!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->

set -euo pipefail

# Consume stdin so the writing process doesn't block.
# Cursor sessionStart payload: { session_id, conversation_id, is_background_agent, composer_mode,
# model_id, model_params } — `is_background_agent` drives IDE detection below.
INPUT=$(cat)

# emit_context — Cursor sessionStart expects ONE JSON document { additional_context: ... }
# on stdout. Each call accumulates its string; the EXIT trap writes the document once, so
# the advisory and the tracker guard result ride one document. Defined above the bail so an
# IDE session gets the advisory too, and built with no python3: failClosed:true blocks the
# session on a non-zero exit, and an IDE session may not have python3 at all.
# (Claude variant: wraps in { hookSpecificOutput: { hookEventName, additionalContext } }.)
BKIT_CONTEXT=""
emit_context() {
  [[ -z "$BKIT_CONTEXT" ]] || BKIT_CONTEXT+=$'\n\n'
  BKIT_CONTEXT+="$1"
}

# JSON-escape one string, so a context carrying a quote or a backslash cannot break the
# document.
bkit_json_escape() {
  local s=$1 i oct ch esc
  s=${s//\\/\\\\}
  s=${s//\"/\\\"}
  s=${s//$'\n'/\\n}
  s=${s//$'\r'/\\r}
  s=${s//$'\t'/\\t}
  # The rest of the C0 range (U+0000–U+001F) — bash cannot hold NUL, so 1–31 minus the
  # three above. A raw control byte makes the whole document unparseable and the host
  # discards it, taking the advisory and the Linear guard result with it.
  for (( i = 1; i < 32; i++ )); do
    case $i in 9 | 10 | 13) continue ;; esac
    printf -v oct '%03o' "$i"
    printf -v ch "\\$oct"
    printf -v esc '\\u%04x' "$i"
    s=${s//$ch/$esc}
  done
  printf '%s' "$s"
}

bkit_write_document() {
  [[ -n "$BKIT_CONTEXT" ]] || return 0
  printf '{"additional_context":"%s"}\n' "$(bkit_json_escape "$BKIT_CONTEXT")"
}

trap bkit_write_document EXIT

# The host record keys the session by `conversation_id` (the composer id), not `session_id`.
BKIT_HOST=cursor
BKIT_SESSION_FIELD=conversation_id

# --- Rules-read advisory: the one session-start nudge (bkit renders it from this one
# source into each SessionStart host's hook). Advisory only: it names `.agents/rules.md`
# and no other file, never blocks a session and never changes the exit code. Needs
# `emit_context`, the hook payload in `INPUT`, the host's name in `BKIT_HOST` and the payload
# field holding its session id in `BKIT_SESSION_FIELD`, which the host's own code above defines.

BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.'

# A session start whose payload carries `"source": "compact"` follows a context
# compaction: the summary replaced the earlier read of the rules, so the nudge says so.
BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.'
BKIT_COMPACT_SOURCE='"source"[[:space:]]*:[[:space:]]*"compact"'

if [[ "${INPUT:-}" =~ $BKIT_COMPACT_SOURCE ]]; then
  emit_context "$BKIT_RULES_COMPACT_ADVISORY"
else
  emit_context "$BKIT_RULES_ADVISORY"
fi

# The host record: the host's name in the session's state file, in the same per-user temp dir
# the JS hooks keep theirs in, so `bkit workflows start` in this chat can confirm its host.
# Fail-open: any error skips the record and leaves the advisory and the exit code alone.
bkit_record_host() {
  local re="\"${BKIT_SESSION_FIELD}\"[[:space:]]*:[[:space:]]*\"([^\"]*)\""
  [[ "${INPUT:-}" =~ $re ]] || return 0
  local id=${BASH_REMATCH[1]//[^a-zA-Z0-9_-]/_}
  id=${id:0:128}
  [[ -n "$id" ]] || return 0
  local dir="${TMPDIR:-/tmp}"
  dir="${dir%/}/bkit-rules-advisory-$(id -u)"
  mkdir -p -m 700 "$dir" || return 0
  # Only a dir this user owns that no one else can write, as the JS hooks require.
  [[ -d "$dir" && ! -L "$dir" && -O "$dir" ]] || return 0
  local perms
  perms=$(ls -ld "$dir") || return 0
  [[ "${perms:5:1}" != "w" && "${perms:8:1}" != "w" ]] || return 0
  local tmp
  tmp=$(mktemp "$dir/.host.XXXXXX") || return 0
  if printf '{"at":%s000,"host":"%s"}' "$(date +%s)" "$BKIT_HOST" >"$tmp"; then
    mv -f "$tmp" "$dir/$id.json" || rm -f "$tmp"
  else
    rm -f "$tmp"
  fi
}
bkit_record_host 2>/dev/null || true

# IDE session bailout — grep only, no python3 on the skip path (failClosed:true in
# .cursor/hooks.json blocks the session if this exits non-zero). Background-agent
# sessions run inside the bkit Dockerfile, where python3 is present for the code below.
# (Claude variant: uses the issue env vars as the proxy.)
if ! printf '%s' "$INPUT" | grep -q '"is_background_agent"[[:space:]]*:[[:space:]]*true'; then
  exit 0
fi

# Runtime bridge — `is_background_agent` arrives ONLY on this hook's stdin JSON,
# so a workflow shell has no way to see it. Drop a marker `bkit runtime detect`
# reads back as RUNTIME=CLOUD_CURSOR. Gitignored, and a Cursor Cloud Agent gets
# a fresh clone per session, so it cannot go stale. Best-effort: a failure here
# degrades detection to LOCAL, it must never block the session.
if BKIT_REPO_ROOT=$(git rev-parse --show-toplevel 2>/dev/null) && [[ -d "$BKIT_REPO_ROOT/.bkit" ]]; then
  printf 'CLOUD_CURSOR\n' > "$BKIT_REPO_ROOT/.bkit/.runtime-cursor" 2>/dev/null \
    || echo "[bkit-runtime] could not write .bkit/.runtime-cursor — runtime will resolve as LOCAL" >&2
fi

# Allowlist fingerprint compare — compares BKIT_CLOUD_ALLOWLIST_FINGERPRINT with
# `widenedFingerprint` in .bkit/allowlist.json. Warns on stderr and carries on;
# never exits non-zero because .cursor/hooks.json runs this hook failClosed: true.
BKIT_ALLOWLIST_FILE="${BKIT_REPO_ROOT:+$BKIT_REPO_ROOT/.bkit/allowlist.json}"
if [[ -n "$BKIT_ALLOWLIST_FILE" && -f "$BKIT_ALLOWLIST_FILE" ]]; then
  if ! command -v jq >/dev/null 2>&1; then
    echo "[bkit-allowlist] jq is not on PATH — skipping allowlist fingerprint check" >&2
  else
    BKIT_EXPECTED_FP=$(jq -r '.widenedFingerprint // empty' "$BKIT_ALLOWLIST_FILE" 2>/dev/null || printf '')
    if [[ "$BKIT_EXPECTED_FP" =~ ^[0-9a-f]{8}$ ]]; then
      BKIT_FP_REFRESH="Refresh: run 'bkit upgrade', re-paste the list from .cursor/bkit-cloud.md § Network access into the Cursor dashboard, then set BKIT_CLOUD_ALLOWLIST_FINGERPRINT to the fingerprint printed there."
      if [[ -z "${BKIT_CLOUD_ALLOWLIST_FINGERPRINT:-}" ]]; then
        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not set — set it to $BKIT_EXPECTED_FP from .cursor/bkit-cloud.md § Network access so stale dashboard lists are caught. $BKIT_FP_REFRESH" >&2
      elif ! [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" =~ ^[0-9a-f]{8}$ ]]; then
        echo "[bkit-allowlist] WARNING: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is not an 8-hex fingerprint (value not shown); the dashboard list may be stale (repo expects $BKIT_EXPECTED_FP). $BKIT_FP_REFRESH" >&2
      elif [[ "$BKIT_CLOUD_ALLOWLIST_FINGERPRINT" != "$BKIT_EXPECTED_FP" ]]; then
        echo "[bkit-allowlist] WARNING: the dashboard network allowlist is stale: BKIT_CLOUD_ALLOWLIST_FINGERPRINT is $BKIT_CLOUD_ALLOWLIST_FINGERPRINT, repo expects $BKIT_EXPECTED_FP. $BKIT_FP_REFRESH" >&2
      fi
    fi
  fi
fi

# Brew dep preflight — N/A on Cursor Cloud.
# Cursor Cloud runs in a containerised env where required CLIs (gh, jq, vale, pnpm, bun) are
# pre-installed via .cursor/Dockerfile, so the laptop-side brew check makes no sense here.
# (Claude variant: validates required CLIs are on PATH; missing → HARD STOP with brew install hint.)

# --- Tracker guard: identical in the Claude and Cursor preflight hooks (bkit renders it
# from one source). Uses bash + python3 + curl, and bkit for Jira. Needs `emit_context`,
# which the host's code above defines in that host's output shape. Dispatches on
# `bkit.tracker.default` in the repo's package.json. An unset tracker uses Linear only
# when LINEAR_ISSUE_ID is present. Passes on a readable issue carrying `bkit:auto` that is not finished by
# the tracker's state category; any unreadable answer is a HARD STOP naming tracker + reason.

CURL_LIMITS=(--connect-timeout 5 --max-time 15)

# bkit_guard_fail TRACKER ID REASON — HARD STOP naming the tracker and the reason.
bkit_guard_fail() {
  echo "Guard pre-check: FAIL. ${1} issue ${2}: ${3}" >&2
  emit_context "Guard pre-check: FAIL. ${1} issue ${2}: ${3}. HARD STOP: refuse any ${1}-related work on this issue. Report the failure to the user, then stop."
  exit 1
}

BKIT_GUARD_ROOT=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
BKIT_GUARD_TRACKER=$(ROOT="$BKIT_GUARD_ROOT" python3 -c '
import json, os
try:
    with open(os.path.join(os.environ["ROOT"], "package.json")) as f:
        print(((json.load(f).get("bkit") or {}).get("tracker") or {}).get("default") or "none")
except Exception:
    print("none")
' 2>/dev/null || echo none)

if [[ "$BKIT_GUARD_TRACKER" == "none" ]]; then
  if [[ -n "${LINEAR_ISSUE_ID:-}" ]]; then
    BKIT_GUARD_TRACKER="linear"
  else
    exit 0
  fi
fi

case "$BKIT_GUARD_TRACKER" in
  github)
    # Issue id: GITHUB_ISSUE_ID, else the leading digits of the `feat/{FID}` branch.
    GH_ISSUE="${GITHUB_ISSUE_ID:-}"
    if [[ -z "$GH_ISSUE" ]]; then
      GH_BRANCH=$(git symbolic-ref --quiet --short HEAD 2>/dev/null || true)
      if [[ "$GH_BRANCH" =~ ^feat/([0-9]+) ]]; then GH_ISSUE="${BASH_REMATCH[1]}"; fi
    fi
    if [[ -z "$GH_ISSUE" ]]; then
      emit_context "Guard pre-check: SKIPPED — no issue id; bkit:auto not verified"
      exit 0
    fi
    # The id goes into the API address, so only an issue number is accepted.
    if [[ ! "$GH_ISSUE" =~ ^[0-9]+$ ]]; then
      bkit_guard_fail "GitHub" "(GITHUB_ISSUE_ID)" "GITHUB_ISSUE_ID must be digits only, got \"${GH_ISSUE}\""
    fi
    # BKIT_GH_TOKEN reads the issue over the GitHub REST API.
    if [[ -z "${BKIT_GH_TOKEN:-}" ]]; then
      echo "Guard pre-check: FAIL. BKIT_GH_TOKEN not set, so the GitHub issue cannot be validated." >&2
      emit_context "Guard pre-check: FAIL. BKIT_GH_TOKEN is not set, so bkit cannot check the GitHub issue. HARD STOP: refuse any GitHub-related work. Report the failure to the user, then stop."
      exit 1
    fi
    GH_REMOTE=$(git remote get-url origin 2>/dev/null || true)
    GH_REPO=$(printf '%s' "$GH_REMOTE" | sed -E 's#^(https://([^@/]*@)?|ssh://git@|git@)github\.com[:/]##; s#\.git$##')
    if [[ "$GH_REPO" != */* ]]; then
      bkit_guard_fail "GitHub" "#${GH_ISSUE}" "could not read owner/repo from the origin remote"
    fi
    GH_RESPONSE=$(curl -sS --fail "${CURL_LIMITS[@]}" \
      -H "Authorization: Bearer ${BKIT_GH_TOKEN}" \
      -H "Accept: application/vnd.github+json" \
      "https://api.github.com/repos/${GH_REPO}/issues/${GH_ISSUE}" 2>/dev/null) \
      || bkit_guard_fail "GitHub" "#${GH_ISSUE}" "the GitHub API request failed (network, auth or not found)"
    IFS=$'\t' read -r ISSUE_STATE LABELS < <(RESPONSE="$GH_RESPONSE" python3 -c '
import json, os
try:
    d = json.loads(os.environ["RESPONSE"])
    state = d["state"]
    labels = ",".join((l["name"] if isinstance(l, dict) else str(l)) for l in (d.get("labels") or []))
    print(state + "\t" + (labels if labels else "-"))
except Exception:
    print("UNKNOWN\t-")
')
    if [[ "$ISSUE_STATE" == "UNKNOWN" ]]; then
      bkit_guard_fail "GitHub" "#${GH_ISSUE}" "the GitHub API answer could not be read"
    fi
    ISSUE_ID_DISPLAY="#${GH_ISSUE}"
    TRACKER_NAME="GitHub"
    TERMINAL="false"
    [[ "$ISSUE_STATE" == "closed" ]] && TERMINAL="true"
    ;;
  linear)
    # BKIT_LINEAR_API_KEY required to call the Linear GraphQL API.
    if [[ -z "${BKIT_LINEAR_API_KEY:-}" ]]; then
      echo "Guard pre-check: FAIL. BKIT_LINEAR_API_KEY not set, so ${LINEAR_ISSUE_ID:-(unset)} cannot be validated." >&2
      emit_context "Guard pre-check: FAIL. BKIT_LINEAR_API_KEY is not set, so bkit cannot check ${LINEAR_ISSUE_ID:-(unset)}. HARD STOP: refuse any Linear-related work. Report the failure to the user, then stop."
      exit 1
    fi

    # LINEAR_ISSUE_ID required (Claude's trigger above already demands it; a Cursor Cloud
    # Agent sets it from workflow context).
    if [[ -z "${LINEAR_ISSUE_ID:-}" ]]; then
      echo "Guard pre-check: FAIL. LINEAR_ISSUE_ID not set." >&2
      emit_context "Guard pre-check: FAIL. LINEAR_ISSUE_ID is not set. HARD STOP: refuse any Linear-related work. Report the failure to the user, then stop."
      exit 1
    fi

    # Query Linear for issue state (name + category type) and labels.
    QUERY='query($id: String!) { issue(id: $id) { identifier title state { name type } labels { nodes { name } } } }'

    BODY=$(LINEAR_ISSUE_ID="$LINEAR_ISSUE_ID" Q="$QUERY" python3 -c '
import json, os
print(json.dumps({"query": os.environ["Q"], "variables": {"id": os.environ["LINEAR_ISSUE_ID"]}}))
')

    RESPONSE=$(curl -sS "${CURL_LIMITS[@]}" \
      -X POST \
      -H "Content-Type: application/json" \
      -H "Authorization: ${BKIT_LINEAR_API_KEY}" \
      --data "$BODY" \
      "https://api.linear.app/graphql" 2>/dev/null) \
      || bkit_guard_fail "Linear" "$LINEAR_ISSUE_ID" "the Linear API request failed (could not be reached)"

    # Parse response: identifier, state name, state type, labels (tab-separated, "-" empty).
    IFS=$'\t' read -r ISSUE_ID_DISPLAY ISSUE_STATE STATE_TYPE LABELS < <(RESPONSE="$RESPONSE" LINEAR_ISSUE_ID="$LINEAR_ISSUE_ID" python3 -c '
import json, os
try:
    d = json.loads(os.environ["RESPONSE"])
except Exception:
    d = {}
issue = (d.get("data") or {}).get("issue")
if not issue:
    print(os.environ["LINEAR_ISSUE_ID"] + "\tUNKNOWN\t-\t-")
else:
    state = issue.get("state") or {}
    labels = ",".join(n["name"] for n in ((issue.get("labels") or {}).get("nodes") or []))
    print("\t".join([issue.get("identifier") or os.environ["LINEAR_ISSUE_ID"], state.get("name") or "-", state.get("type") or "-", labels if labels else "-"]))
')
    if [[ "$ISSUE_STATE" == "UNKNOWN" ]]; then
      bkit_guard_fail "Linear" "$LINEAR_ISSUE_ID" "the Linear API answer carried no issue"
    fi
    TRACKER_NAME="Linear"
    TERMINAL="false"
    [[ "$STATE_TYPE" == "completed" || "$STATE_TYPE" == "canceled" ]] && TERMINAL="true"
    ;;
  jira)
    JIRA_BRANCH=$(git symbolic-ref --quiet --short HEAD 2>/dev/null || true)
    JIRA_ISSUE=""
    if [[ "$JIRA_BRANCH" =~ ^feat/([A-Za-z][A-Za-z0-9]*-[0-9]+)(-|$) ]]; then
      JIRA_ISSUE=$(printf '%s' "${BASH_REMATCH[1]}" | tr '[:lower:]' '[:upper:]')
    fi
    if [[ -z "$JIRA_ISSUE" ]]; then
      emit_context "Guard pre-check: SKIPPED — no issue id; bkit:auto not verified"
      exit 0
    fi
    BKIT_JIRA_BIN="$BKIT_GUARD_ROOT/node_modules/.bin/bkit"
    if [[ ! -x "$BKIT_JIRA_BIN" ]]; then
      bkit_guard_fail "Jira" "$JIRA_ISSUE" "node_modules/.bin/bkit is missing or not executable"
    fi
    BKIT_JIRA_TMPDIR=$(mktemp -d "${TMPDIR:-/tmp}/bkit-guard.XXXXXX") \
      || bkit_guard_fail "Jira" "$JIRA_ISSUE" "could not create a temporary issue outbox"
    JIRA_FETCH=("$BKIT_JIRA_BIN" issues fetch --issue "$JIRA_ISSUE" --outbox "$BKIT_JIRA_TMPDIR" --json)
    if command -v timeout >/dev/null 2>&1; then
      JIRA_FETCH=(timeout 20 "${JIRA_FETCH[@]}")
    fi
    JIRA_STATUS=0
    JIRA_RESPONSE=$("${JIRA_FETCH[@]}" 2>/dev/null) || JIRA_STATUS=$?
    rm -rf -- "$BKIT_JIRA_TMPDIR"
    if [[ "$JIRA_STATUS" == "124" ]]; then
      bkit_guard_fail "Jira" "$JIRA_ISSUE" "the issue fetch timed out"
    fi
    if [[ "$JIRA_STATUS" != "0" ]]; then
      JIRA_REASON=$(RESPONSE="$JIRA_RESPONSE" python3 -c '
import json, os
try:
    reason = json.loads(os.environ["RESPONSE"]).get("reason")
    print(reason if reason in {"auth", "network", "not-found", "unavailable"} else "unreadable reply")
except Exception:
    print("unreadable reply")
')
      bkit_guard_fail "Jira" "$JIRA_ISSUE" "the issue fetch failed (exit ${JIRA_STATUS}, ${JIRA_REASON})"
    fi
    IFS=$'\t' read -r ISSUE_STATE TERMINAL LABELS < <(RESPONSE="$JIRA_RESPONSE" python3 -c '
import json, os
try:
    d = json.loads(os.environ["RESPONSE"])
    state, terminal, labels = d["state"], d["terminal"], d["labels"]
    if not isinstance(state, str) or not state or not isinstance(terminal, bool) or not isinstance(labels, list) or not all(isinstance(label, str) for label in labels):
        raise ValueError("invalid issue facts")
    print(state + "\t" + str(terminal).lower() + "\t" + (",".join(labels) or "-"))
except Exception:
    print("UNKNOWN\t-\t-")
')
    if [[ "$ISSUE_STATE" == "UNKNOWN" ]]; then
      bkit_guard_fail "Jira" "$JIRA_ISSUE" "the issue fetch answer could not be read"
    fi
    ISSUE_ID_DISPLAY="$JIRA_ISSUE"
    TRACKER_NAME="Jira"
    ;;
  *)
    echo "Guard pre-check: FAIL. bkit.tracker.default in package.json is \"${BKIT_GUARD_TRACKER}\", not a tracker bkit knows (valid: github, linear, jira, none)." >&2
    emit_context "Guard pre-check: FAIL. bkit.tracker.default in package.json is \"${BKIT_GUARD_TRACKER}\", not a tracker bkit knows (valid: github, linear, jira, none). HARD STOP: refuse any tracker-related work. Report the failure to the user, then stop."
    exit 1
    ;;
esac

FAIL_REASON=""

# Guard 1: `bkit:auto` label must be present.
if [[ ",${LABELS}," != *",bkit:auto,"* ]]; then
  FAIL_REASON="bkit:auto label missing (labels: ${LABELS})"
fi

# Guard 2: Issue must not be finished (terminal by state category, never by name).
if [[ "$TERMINAL" == "true" ]]; then
  FAIL_REASON="the issue is in a terminal state (${ISSUE_STATE})"
fi

if [[ -n "$FAIL_REASON" ]]; then
  echo "Guard pre-check: FAIL. Issue ${ISSUE_ID_DISPLAY}: ${FAIL_REASON}" >&2
  emit_context "Guard pre-check: FAIL. Issue ${ISSUE_ID_DISPLAY}: ${FAIL_REASON}. HARD STOP: refuse any ${TRACKER_NAME}-related work on this issue. Report the failure to the user, then stop."
  exit 1
fi

emit_context "Guard pre-check: PASS | issue: ${ISSUE_ID_DISPLAY} | status: ${ISSUE_STATE} | labels: ${LABELS}"
exit 0

# <!-- bkit:end -->
