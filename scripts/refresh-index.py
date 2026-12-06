#!/usr/bin/env python3
"""Regenera index.toml y el hash de pack.toml (equivalente stdlib de `packwiz refresh`).

Uso: refresh-index.py [--apply-server-only | --restore-both]
"""
import hashlib, json, re, subprocess, sys, tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SIDES = {"client", "server", "both"}
ALWAYS_IGNORED = [".git/", "pack.toml", "index.toml"]
PRESERVE = {
    "config/embeddium-options.json", "config/oculus.properties",
    "config/fabric/indigo-renderer.properties", "config/presencefootsteps/userconfig.json",
    "config/combatroll/client.json5", "config/combatroll/hud_config.json",
    "config/audioImprovementsConfig.json", "config/sound_physics_remastered/soundphysics.properties",
    "config/ok_zoomer/config.json5",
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


def candidate_files():
    """Rutas relativas a indexar. En un clon de git solo cuenta lo que git conoce
    (tracked + staged con `git add`), así el repo puede vivir dentro de la carpeta
    minecraft/ de una instancia sin indexar jars, options.txt ni configs generados."""
    if (ROOT / ".git").exists():
        out = subprocess.run(["git", "-C", str(ROOT), "ls-files", "-c", "-z"],
                             capture_output=True, check=True).stdout.decode("utf-8")
        return sorted({r for r in out.split("\0") if r and (ROOT / r).is_file()})
    return sorted(p.relative_to(ROOT).as_posix() for p in ROOT.rglob("*")
                  if p.is_file() and ".git" not in p.relative_to(ROOT).parts)


def die(msg):
    sys.exit(f"ERROR: {msg}")


def validate():
    jars = [rel for rel in candidate_files() if rel.endswith(".jar")]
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
    files = [rel for rel in candidate_files() if not any(r.match(rel) for r in ign)]
    out = ['hash-format = "sha256"']
    for rel in files:
        out += ["", "[[files]]", f"file = {q(rel, ensure_ascii=False)}",
                f'hash = "{hashlib.sha256((ROOT / rel).read_bytes()).hexdigest()}"']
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
