# Throwaway probe driver: runs one terminal chat of our own in a pty and types scripted lines.
# usage: python3 tui.py <raw log> <steps.json> -- <command...>
# steps: [{"send": "text"} | {"key": "\r"} | {"wait_file": path, "lines": n, "timeout": s}
#         | {"quiet": s, "timeout": s} | {"sleep": s} | {"note": "..."}]
# Every CLAUDE*/CODEX*/... variable of the outer chat is removed, so the chat starts clean.
import json, os, pty, re, select, signal, struct, fcntl, sys, termios, time

raw_path, steps_path = sys.argv[1:3]
cmd = sys.argv[sys.argv.index("--") + 1:]
env = {k: v for k, v in os.environ.items() if not re.match(r"(CLAUDE|ANTHROPIC|CODEX|CURSOR|OPENCODE|ANTIGRAVITY|AGY)", k)}
env.update({"TERM": "xterm-256color"})
env.update(json.loads(os.environ.get("SPIKE_ENV", "{}")))
pid, fd = pty.fork()
if pid == 0:
    os.execvpe(cmd[0], cmd, env)
fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 50, 160, 0, 0))
raw = open(raw_path, "ab")
last = time.time()
alive = True
mark = os.path.getsize(raw_path)

def pump(t=0.2):
    global last, alive
    r, _, _ = select.select([fd], [], [], t)
    if r:
        try:
            b = os.read(fd, 65536)
        except OSError:
            b = b""
        if not b:
            alive = False
            return
        raw.write(b); raw.flush(); last = time.time()
        if b"\x1b[6n" in b: os.write(fd, b"\x1b[1;1R")
        if b"\x1b[c" in b: os.write(fd, b"\x1b[?1;2c")

def lines(p):
    try: return sum(1 for _ in open(p))
    except FileNotFoundError: return 0

t0 = time.time()
say = lambda s: print(f"[{time.time() - t0:6.1f}s] {s}", flush=True)
say(f"started pid {pid}")
for s in json.load(open(steps_path)):
    if not alive: say("chat ended"); break
    if "note" in s: say(s["note"])
    if "send" in s or "key" in s:
        # never type into a dialog the script did not expect
        tail = re.sub(rb"\x1b\[[0-9;?>=<]*[a-zA-Z]", b" ", open(raw_path, "rb").read()[mark:])
        hit = re.search(rb"enter +to +confirm|esc +to +cancel|Do +you +(want|trust)|Yes, +I +trust", tail, re.I)
        mark = os.path.getsize(raw_path)
        if hit and not s.get("dialog_ok"):
            say("ABORT: unexpected dialog on screen: " + hit.group(0).decode()); break
    if "send" in s:
        os.write(fd, s["send"].encode()); end = time.time() + 1.5
        while time.time() < end and alive: pump()
        if s.get("enter", True): os.write(fd, b"\r")
        say("sent: " + s["send"][:150])
    if "key" in s: os.write(fd, s["key"].encode()); say("key " + repr(s["key"]))
    if "sleep" in s:
        end = time.time() + s["sleep"]
        while time.time() < end and alive: pump()
    if "wait_file" in s:
        end = time.time() + s.get("timeout", 120)
        while time.time() < end and alive and lines(s["wait_file"]) < s["lines"]: pump()
        n = lines(s["wait_file"]); say(f"{os.path.basename(s['wait_file'])}: {n} lines" + ("" if n >= s["lines"] else "  TIMEOUT"))
    if "quiet" in s:
        end = time.time() + s.get("timeout", 180); last = time.time()
        while time.time() < end and alive and time.time() - last < s["quiet"]: pump()
        say("quiet" if time.time() - last >= s["quiet"] else "still busy")
if alive:
    os.kill(pid, signal.SIGHUP); time.sleep(2)
try: os.kill(pid, signal.SIGKILL)
except ProcessLookupError: pass
say(f"exit status {os.waitpid(pid, 0)[1]}")
