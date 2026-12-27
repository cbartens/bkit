# Throwaway: prints the distinct screen lines of one of OUR OWN probe chats.
import re, sys
s = open(sys.argv[1], 'rb').read().decode('utf8', 'replace')
s = re.sub(r'\x1b\[\d*C', ' ', s)
s = re.sub(r'\x1b\[[0-9;?>=<]*[a-zA-Z]|\x1b\][^\x07]*\x07|\x1b[=>78()][B0]?', '\n', s)
out = []
for l in s.split('\n'):
    l = l.strip()
    if len(l) > 4 and l not in out: out.append(l)
print('\n'.join(x[:180] for x in out[-int(sys.argv[2]):]))
