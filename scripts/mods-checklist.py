"""Genera docs/mods-checklist.md: los mods del pack del más nuevo al más viejo.
Uso (desde la raíz del repo): python scripts/mods-checklist.py
Conserva las casillas [x] ya marcadas (por nombre del mod)."""
import glob, os, re, subprocess

OUT = 'docs/mods-checklist.md'
LOCAL_JARS = {'mods/piratetoken-': 'Pirate Token', 'mods/WickedPaintings-': 'Wicked Paintings', 'mods/smartcraft-': 'SmartCraft'}
REPO_MODS = 'https://github.com/Multex/offlinecraft/tree/main/mods'
SIDE = {'both': 'Ambos', 'client': 'Cliente', 'server': 'Servidor'}

# Primer commit (más viejo) en que apareció cada archivo; renombres cuentan como el mismo jar local.
log = subprocess.run(['git', 'log', '--diff-filter=A', '--format=@@%ad|%h', '--date=short', '--name-only',
                      '--', 'mods/*.pw.toml', 'mods/*.jar'], capture_output=True, text=True, encoding='utf-8').stdout
added, cur, order = {}, None, 0
for line in log.splitlines():
    line = line.strip()
    if line.startswith('@@'):
        order += 1
        cur = (order, *line[2:].split('|'))
    elif line:
        key = next((n for p, n in LOCAL_JARS.items() if line.startswith(p)), line)
        added[key] = cur  # el log va del más nuevo al más viejo: gana el más viejo

checked = set()
if os.path.exists(OUT):
    for l in open(OUT, encoding='utf-8'):
        m = re.match(r'\| \[x\] \|[^|]*\|[^|]*\| ((?:\\.|[^|])+?) \|', l)
        if m:
            checked.add(m.group(1).replace(r'\|', '|'))

rows = []
for f in sorted(glob.glob('mods/*.pw.toml')):
    f = f.replace('\\', '/')
    t = open(f, encoding='utf-8').read()
    g = lambda k: (re.search(r'^\s*' + k + r' = "?([^"\n]+)"?', t, re.M) or [None, ''])[1]
    if '[update.modrinth]' in t:
        src, url = 'Modrinth', 'https://modrinth.com/mod/' + g('mod-id')
    else:
        src, url = 'CurseForge', 'https://www.curseforge.com/projects/' + g('project-id')
    rows.append((added.get(f, (10**6, '?', '')), g('name'), src, url, g('side')))
for name in LOCAL_JARS.values():
    rows.append((added.get(name, (10**6, '?', '')), name, 'Jar local (repo)', REPO_MODS, 'both'))
rows.sort(key=lambda r: (r[0][0], r[1].lower()))

out = ['# Checklist de mods', '',
       f'Los {len(rows)} mods del pack, **del más nuevo al más viejo** según el commit en que entraron al repo. '
       'Marca `[x]` cuando lo hayas revisado en el juego.', '',
       'Se regenera con `python scripts/mods-checklist.py`, que conserva las casillas marcadas. '
       'Enlace a Modrinth si el mod se baja de ahí; si no, a CurseForge.', '',
       '| ✔ | Añadido | Commit | Mod | Lado | Fuente |', '|---|---|---|---|---|---|']
for (_, d, h), n, s, u, side in rows:
    mark = 'x' if n in checked else ' '
    esc = n.replace('|', r'\|')
    out.append(f'| [{mark}] | {d} | `{h}` | {esc} | {SIDE.get(side, side)} | [{s}]({u}) |')
open(OUT, 'w', encoding='utf-8', newline='\n').write('\n'.join(out) + '\n')
print(f'{OUT}: {len(rows)} mods, {len(checked)} marcados')
