# Throwaway: which of our own probe chats started the teammate, and which one its reports woke.
import json, glob, os, hashlib
fp = lambda i: 'fp:' + hashlib.sha256(('claude-code:' + i).encode()).hexdigest()[:12]
for f in sorted(glob.glob(os.path.expanduser('~/.claude/projects/*1301-warn-hand-manager-docs*-spike/*.jsonl')), key=os.path.getmtime)[-2:]:
    i = os.path.basename(f)[:-6]; tools = {}; status = set(); team = set(); reports = 0; clear = 0; first = None
    for l in open(f):
        d = json.loads(l); first = first or d.get('timestamp')
        if d.get('teamName'): team.add(d['teamName'][:8] + '…')
        r = d.get('toolUseResult')
        if isinstance(r, dict) and r.get('status'): status.add(str(r['status']))
        c = (d.get('message') or {}).get('content') if isinstance(d.get('message'), dict) else None
        if isinstance(c, str):
            if '<teammate-message' in c or '<task-notification' in c or 'agent-message' in c: reports += 1
            if '<command-name>/clear' in c: clear += 1
        for b in c if isinstance(c, list) else []:
            if b.get('type') == 'tool_use': tools[b['name']] = tools.get(b['name'], 0) + 1
            if b.get('type') == 'text' and ('<teammate-message' in b['text'] or '<task-notification' in b['text']): reports += 1
    sub = glob.glob(f[:-6] + '/subagents/*.jsonl')
    print(fp(i), {'first': first and first[11:19], 'tools': tools, 'agentStatus': sorted(status), 'team': sorted(team), 'reportsReceived': reports, 'clearCommand': clear, 'subagentFiles': len(sub)})
