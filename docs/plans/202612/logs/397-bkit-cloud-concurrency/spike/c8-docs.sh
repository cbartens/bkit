#!/bin/sh
# Throwaway probe for claim C8 (and a docs check for C1, C5, C6): fetch the live
# GitHub docs pages as markdown and print the exact lines on the facts the design
# rests on. Downloads go to their own directory and are only grepped.
set -u
D="$(dirname "$0")/c8-work"
rm -rf "$D"; mkdir -p "$D"
B='https://docs.github.com/api/article/body?pathname='
curl -sS -o "$D/concurrency.md" -w 'concurrency page http=%{http_code} bytes=%{size_download}\n' \
  "${B}/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency"
curl -sS -o "$D/syntax.md" -w 'workflow-syntax page http=%{http_code} bytes=%{size_download}\n' \
  "${B}/en/actions/reference/workflows-and-actions/workflow-syntax"
for f in concurrency syntax; do
  echo "== $f: case"; grep -n -i 'case insensitive\|case-insensitive' "$D/$f.md"
  echo "== $f: queue"; grep -n 'queue' "$D/$f.md"
  echo "== $f: deadlock / skipped"; grep -n -i 'deadlock\|skipped' "$D/$f.md"
done
echo "== concurrency: every cancel-in-progress line"; grep -n 'cancel-in-progress' "$D/concurrency.md"
