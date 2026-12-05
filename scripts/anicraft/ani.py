"""Minimal driver for `anicraft-cli serve` (JSON lines): one request per call, returns the result or raises."""
import json, os, subprocess

CLI = os.environ.get('ANICRAFT_CLI', r'C:\Program Files\ArtCraft\AniCraft\anicraft-cli.exe')


class Ani:
    def __init__(self, doc, root):
        args = [CLI, 'serve', '--automation-read-root', root, '--automation-write-root', root]
        if doc:
            args.append(doc)
        self.p = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, encoding='utf-8')
        self.n = 0
        self.log = []
        self.banner = json.loads(self.p.stdout.readline())

    def __call__(self, cmd, **params):
        self.n += 1
        self.p.stdin.write(json.dumps({'id': self.n, 'cmd': cmd, 'params': params}, ensure_ascii=False) + '\n')
        self.p.stdin.flush()
        line = self.p.stdout.readline()
        if not line:
            raise RuntimeError(f'anicraft exited during {cmd}')
        r = json.loads(line)
        self.log.append((cmd, params, r))
        if r.get('error') or r.get('ok') is False:
            raise RuntimeError(f'{cmd} {params}: {r}')
        return r.get('result', r)

    def close(self):
        self.p.stdin.close()
        self.p.wait(10)
