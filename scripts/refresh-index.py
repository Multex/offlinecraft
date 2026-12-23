#!/usr/bin/env python3
"""Regenera index.toml y el hash de pack.toml (equivalente stdlib de `packwiz refresh`).

Uso: refresh-index.py [--apply-server-only | --restore-both]
"""
import hashlib, json, re, subprocess, sys, tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SIDES = {"client", "server", "both"}
ALLOWED_JARS = {"mods/WickedPaintings-forge-2.0.0+1.20.1.jar", "mods/piratetoken-0.2.0.jar", "mods/smartcraft-0.1.0-alpha.1.jar",
                "scripts/rendimiento/BadOptimizations-3.0.1-1.20.1.jar", "scripts/rendimiento/offlinecraft-lite-1.0.0.jar"}
ALWAYS_IGNORED = [".git/", "pack.toml", "index.toml"]
PRESERVE = {
    "config/embeddium-options.json",
    "config/fabric/indigo-renderer.properties", "config/presencefootsteps/userconfig.json",
    "config/combatroll/client.json5", "config/combatroll/hud_config.json",
    "config/audioImprovementsConfig.json", "config/sound_physics_remastered/soundphysics.properties",
    "config/ok_zoomer/config.json5",
    "config/ixeris.toml",
    "config/streamsreflowing-client.properties",
    "config/jei/client/jei-client.ini",
    "config/simpleonlineradio-client.json",
}
q = json.dumps  # JSON string escaping is valid TOML basic-string escaping


def compile_pattern(p):
    p = p.strip()
    if p.endswith("/"):
        p += "**"
    anchored = "/" in p.rstrip("*").rstrip("/") or p.startswith("/")
    p = p.lstrip("/")
    rx = re.escape(p).replace(r"\*\*", "\0").replace(r"\*", "[^/]*").replace("\0", ".*")
    # shortcut: gitignore negation (!) and [] classes unsupported; add if .packwizignore ever needs them
    return re.compile(("" if anchored else r"(?:.*/)?") + rx + r"(?:/.*)?$")


def load_ignores():
    pats = list(ALWAYS_IGNORED)
    f = ROOT / ".packwizignore"
    if f.exists():
        pats += [l for l in f.read_text(encoding="utf-8").splitlines() if l.strip() and not l.lstrip().startswith("#")]
    return [compile_pattern(p) for p in pats]


IN_GIT = (ROOT / ".git").exists()


def git(*args, data=None):
    return subprocess.run(["git", "-C", str(ROOT), *args], input=data,
                          capture_output=True, check=True).stdout


def git_entries():
    """{ruta: blob} de lo que está en el índice de git (versionado o añadido con `git add`)."""
    out = {}
    for rec in git("ls-files", "-s", "-z").decode("utf-8").split("\0"):
        if rec:
            meta, rel = rec.split("\t", 1)
            out[rel] = meta.split()[1]
    return out


def read_blobs(blobs):
    """Contenido de cada blob vía `git cat-file --batch` (una sola llamada)."""
    raw = git("cat-file", "--batch", data="".join(b + "\n" for b in blobs).encode())
    res, i = {}, 0
    for b in blobs:
        nl = raw.index(b"\n", i)
        size = int(raw[i:nl].split()[2])
        res[b] = raw[nl + 1:nl + 1 + size]
        i = nl + 1 + size + 1
    return res


def candidate_files():
    """Rutas relativas a indexar. En un clon de git solo cuenta lo que git conoce
    (tracked + staged con `git add`), así el repo puede vivir dentro de la carpeta
    minecraft/ de una instancia sin indexar jars, options.txt ni configs generados."""
    if IN_GIT:
        return sorted(git_entries())
    return sorted(p.relative_to(ROOT).as_posix() for p in ROOT.rglob("*")
                  if p.is_file() and ".git" not in p.relative_to(ROOT).parts)


def git_contents(ign):
    """Modo git: el pack es exactamente lo que hay en el índice de git.

    1. Los mods reescriben sus configs con saltos de línea CRLF al arrancar en Windows:
       si git guarda el archivo con LF y la única diferencia es el CRLF, se devuelve a LF
       en disco (los mods leen igual ambos formatos).
    2. Si queda algún archivo del pack modificado sin `git add`, se aborta: o va al pack
       (git add) o se descarta (git restore). Así index.toml nunca declara un hash que
       no coincida con lo que se sube a GitHub.
    3. Los hashes se calculan sobre el contenido del índice de git."""
    entries = {r: b for r, b in git_entries().items() if not any(rx.match(r) for rx in ign)}
    blobs = read_blobs(sorted(set(entries.values())))
    fixed = 0
    for rel, b in entries.items():
        f = ROOT / rel
        if f.is_file() and b"\r" not in blobs[b]:
            work = f.read_bytes()
            if b"\r\n" in work and work.replace(b"\r\n", b"\n") == blobs[b]:
                f.write_bytes(blobs[b])
                fixed += 1
    if fixed:
        print(f"{fixed} archivos devueltos de CRLF a LF (reescritos por el juego)")
    # git ls-files no ve los archivos sin `git add`: sin este aviso quedan fuera del pack en silencio.
    areas = {r.split("/")[0] for r in entries} | {"defaultconfigs"}
    new = [r for r in git("ls-files", "-z", "--others", "--exclude-standard").decode("utf-8").split("\0")
           if r.split("/")[0] in areas and not any(rx.match(r) for rx in ign)]
    if new:
        die("archivos nuevos sin `git add` (quedarían fuera del pack):\n  " + "\n  ".join(new[:20])
            + ("\n  ..." if len(new) > 20 else "")
            + "\n-> `git add <archivo>` si va al pack, o bórralo / añádelo a .gitignore.")
    dirty = [r for r in git("diff", "--name-only", "-z").decode("utf-8").split("\0")
             if r and r in entries]
    if dirty:
        die("archivos del pack modificados sin `git add`:\n  " + "\n  ".join(dirty[:20])
            + ("\n  ..." if len(dirty) > 20 else "")
            + "\n-> `git add <archivo>` si el cambio va al pack, o `git restore <archivo>` para descartarlo.")
    return {rel: blobs[b] for rel, b in sorted(entries.items())}


def die(msg):
    sys.exit(f"ERROR: {msg}")


def validate():
    jars = [rel for rel in candidate_files() if rel.endswith(".jar") and rel not in ALLOWED_JARS]
    if jars:
        die(f"hay .jar en el repo: {jars[:5]}")
    for f in sorted((ROOT / "mods").glob("*.pw.toml")):
        try:
            t = tomllib.loads(f.read_text(encoding="utf-8"))
        except tomllib.TOMLDecodeError as e:
            die(f"{f.name}: TOML inválido ({e})")
        if t.get("side") not in SIDES:
            die(f"{f.name}: side inválido {t.get('side')!r}")


def set_sides(side):
    lst = ROOT / "scripts" / "server-only-mods.txt"
    paths = [l.strip() for l in lst.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
    for rel in paths:
        f = ROOT / rel
        txt = f.read_text(encoding="utf-8")
        new, n = re.subn(r'(?m)^side = ".*"$', f'side = "{side}"', txt, count=1)
        if n != 1:
            die(f"{rel}: no encontré la línea side")
        f.write_text(new, encoding="utf-8", newline="\n")
    print(f"{len(paths)} mods -> side = {side}")


def refresh():
    validate()
    ign = load_ignores()
    if IN_GIT:
        contents = git_contents(ign)
    else:
        contents = {rel: (ROOT / rel).read_bytes() for rel in candidate_files()
                    if not any(r.match(rel) for r in ign)}
    files = list(contents)
    out = ['hash-format = "sha256"']
    for rel in files:
        out += ["", "[[files]]", f"file = {q(rel, ensure_ascii=False)}",
                f'hash = "{hashlib.sha256(contents[rel]).hexdigest()}"']
        if rel.startswith("mods/") and rel.endswith(".pw.toml"):
            out.append("metafile = true")
        if rel in PRESERVE:
            out.append("preserve = true")
    data = ("\n".join(out) + "\n").encode("utf-8")
    (ROOT / "index.toml").write_bytes(data)
    pack = ROOT / "pack.toml"
    txt, n = re.subn(r'(?ms)(^\[index\].*?^hash = )"[0-9a-f]*"', rf'\g<1>"{hashlib.sha256(data).hexdigest()}"', pack.read_text(encoding="utf-8"), count=1)
    if n != 1:
        die("no encontré [index].hash en pack.toml")
    pack.write_text(txt, encoding="utf-8", newline="\n")
    tomllib.loads(txt), tomllib.loads(data.decode())  # sanity
    print(f"index.toml: {len(files)} archivos")


if __name__ == "__main__":
    args = sys.argv[1:]
    if args == ["--apply-server-only"]:
        set_sides("server")
    elif args == ["--restore-both"]:
        set_sides("both")
    elif args:
        die("uso: refresh-index.py [--apply-server-only | --restore-both]")
    refresh()
