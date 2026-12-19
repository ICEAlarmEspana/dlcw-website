# Make a copy of the built site that works without a web server:
# every root-absolute link becomes relative and points at index.html files.
import os, re, shutil, sys
src, dst = sys.argv[1], sys.argv[2]
shutil.rmtree(dst, ignore_errors=True); shutil.copytree(src, dst)
def fix(target, depth):
    path, _, rest = target.partition('?')
    path, _, frag = path.partition('#')
    rel = '../' * depth + path.lstrip('/')
    if rel == '' or rel.endswith('/'): rel += 'index.html'
    out = rel or './'
    if rest: out += '?' + rest
    if frag: out += '#' + frag
    return out
for root, _, files in os.walk(dst):
    for f in files:
        p = os.path.join(root, f); rp = os.path.relpath(p, dst); depth = rp.count('/')
        if f.endswith('.html'):
            s = open(p, encoding='utf-8').read()
            s = re.sub(r'(href|src)="(/[^"/][^"]*|/)"', lambda m: f'{m.group(1)}="{fix(m.group(2), depth)}"', s)
            open(p, 'w', encoding='utf-8').write(s)
        elif f.endswith('.css'):
            s = open(p, encoding='utf-8').read()
            s = re.sub(r'url\(/assets/', 'url(./', s)
            open(p, 'w', encoding='utf-8').write(s)
