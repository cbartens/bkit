# External signal (read-only): OpenCode permission config shape, which decides what text a
# repo-root opencode.json can place in ask rules.
# Customised for 1354: query names the third-party config schema, not bkit symbols.
QUERY="${QUERY:-opencode.json permission ask rules schema}"
[ -n "$QUERY" ] \
  || { echo "[context-fetch:tavily] skipped — QUERY unset; substitute error-signature keywords into this block before running it" >&2; exit 0; }
[ -n "${BKIT_TAVILY_API_KEY:-}" ] \
  || { echo "[context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset. FALLBACK: run this same query with your host's own web tools (Claude WebSearch + WebFetch; Codex, Antigravity, Cursor or OpenCode equivalent) and record url + verbatim quote per claim. No such tool available => external signal is UNCHECKED this attempt, NEVER 'no known upstream issue'." >&2; exit 0; }
RESP=$(mktemp)
CODE=$(curl -s -o "$RESP" -w '%{http_code}' --max-time 40 https://api.tavily.com/search \
  -H "Authorization: Bearer ${BKIT_TAVILY_API_KEY}" -H "Content-Type: application/json" \
  -d "$(jq -nc --arg q "$QUERY" '{query:$q, search_depth:"advanced", max_results:5, include_raw_content:false, include_answer:false}')")
if [ "$CODE" != "200" ]; then
  echo "[context-fetch:tavily] skipped — api.tavily.com HTTP ${CODE:-000}: $(jq -r '.detail.error // .detail // "no body"' "$RESP" 2>/dev/null | head -c 140). FALLBACK: re-run this query with your host's own web tools and record url + verbatim quote per claim. Unavailable => external signal is UNCHECKED this attempt, NEVER 'no known upstream issue'." >&2
  rm -f "$RESP"; exit 0
fi
jq -r '
  "query: \(.query)",
  "request_id: \(.request_id)   results: \(.results | length)",
  "",
  (.results[] | "----- \(.title)\nurl: \(.url)   score: \(.score)\n\(.content)\n")
' "$RESP"
rm -f "$RESP"
