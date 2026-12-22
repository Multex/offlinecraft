#!/usr/bin/env python3
"""Arma los dos .zip importables en Prism (normal y lite) desde este repo y una instancia de Prism.

Uso: python3 scripts/armar-clientes.py --instancia "<.../Offlinecraft 2026/minecraft>" [--salida CARPETA]

El repo decide qué mods y configs van (mods/*.pw.toml e index.toml). La instancia solo se lee: pone los
.jar (se comprueba su hash), los paquetes de recursos y los ajustes gráficos de options.txt.
La lite es la normal menos scripts/lite/quitar.txt y scripts/server-only-mods.txt, más scripts/lite/*.jar.
"""
import argparse, hashlib, io, json, sys, tomllib, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LITE = ROOT / "scripts" / "lite"
NOMBRE = "Offlinecraft 2026"
# Lo único que se copia de options.txt: el resto (ratón, volumen, FOV...) es gusto de cada jugador.
OPCIONES = ["version", "lang", "enableVsync", "renderDistance", "simulationDistance", "graphicsMode", "particles",
            "entityShadows", "renderClouds", "biomeBlendRadius", "entityDistanceScaling", "mipmapLevels", "ao",
            "resourcePacks", "incompatibleResourcePacks"]
# renderDistance: el mismo view-distance de server.properties
OPCIONES_LITE = {"renderDistance": "6", "simulationDistance": "5", "graphicsMode": "0", "particles": "1",
                 "entityShadows": "false", "renderClouds": '"false"', "biomeBlendRadius": "1",
                 "entityDistanceScaling": "0.75"}
# Van también en options.txt: Default Options pierde el Ctrl de freyr_sword_stationary al aplicarlas
TECLAS = "config/defaultoptions/keybindings.txt"
MODERNFIX = "config/modernfix-mixins.properties"
MODERNFIX_LITE = "\nmixin.perf.clear_mixin_classinfo=true\nmixin.perf.dynamic_entity_renderers=true\n"
RAM_NORMAL, RAM_LITE = 6144, 3072
JVM_LITE = "-XX:+UseStringDeduplication"
MODS_DE_FORGE = {"forge", "minecraft", "java", "javafml", "mixinextras"}


def die(msg):
    sys.exit(f"ERROR: {msg}")


def lista(path):
    return {l.split("#")[0].strip() for l in path.read_text(encoding="utf-8").splitlines()} - {""}


def leer_verificado(path, algo, esperado):
    if not path.is_file():
        die(f"falta {path}")
    data = path.read_bytes()
    if hashlib.new(algo, data).hexdigest() != esperado.lower():
        die(f"el hash no coincide con el repo: {path}\n-> actualiza la instancia o ejecuta scripts/refresh-index.py")
    return data


def cargar_pack(inst):
    """({slug: (nombre del jar, bytes)}, {ruta: bytes} de configs, kubejs y datapacks)"""
    jars, archivos = {}, {}
    for e in tomllib.loads((ROOT / "index.toml").read_text(encoding="utf-8"))["files"]:
        rel = e["file"]
        data = leer_verificado(ROOT / rel, e.get("hash-format", "sha256"), e["hash"])
        if e.get("metafile"):
            t = tomllib.loads(data.decode("utf-8"))
            d = t["download"]
            jars[rel] = t["filename"], leer_verificado(inst / "mods" / t["filename"], d["hash-format"], d["hash"])
        elif rel.endswith(".jar"):
            jars[rel] = Path(rel).name, data
        else:
            archivos[rel] = data
    return jars, archivos


def ids_y_deps(data, nombre):
    """modIds que trae un jar (incluidos los embebidos) y los que exige en cliente."""
    ids, deps = set(), {}
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        nombres = z.namelist()
        if "META-INF/mods.toml" in nombres:
            t = tomllib.loads(z.read("META-INF/mods.toml").decode("utf-8", "replace").lstrip("\ufeff"))
            ids |= {m["modId"] for m in t.get("mods", [])}
            for ds in t.get("dependencies", {}).values():
                for d in ds if isinstance(ds, list) else []:
                    if d.get("mandatory") and d.get("side", "BOTH").upper() != "SERVER":
                        deps[d["modId"]] = nombre
        elif "fabric.mod.json" in nombres:
            ids.add(json.loads(z.read("fabric.mod.json"), strict=False)["id"])
        for n in nombres:
            if n.endswith(".jar"):
                ids |= ids_y_deps(z.read(n), n)[0]
    return ids, deps


def comprobar_deps(etiqueta, jars):
    ids, deps = set(MODS_DE_FORGE), {}
    for nombre, data in jars.values():
        i, d = ids_y_deps(data, nombre)
        ids |= i
        deps |= d
    faltan = {k: v for k, v in deps.items() if k not in ids}
    if faltan:
        die(f"{etiqueta}: dependencias que faltan: " + ", ".join(f"{k} (la pide {v})" for k, v in faltan.items()))


def leer_opciones(txt):
    return dict(l.split(":", 1) for l in txt.splitlines() if ":" in l)


def escribir_zip(salida, nombre, jars, archivos, opts, inst, ram, jvm):
    cfg = ["[General]", "ConfigVersion=1.3", "InstanceType=OneSix", f"name={nombre}", "iconKey=offlinecraft",
           "OverrideMemory=true", "MinMemAlloc=512", f"MaxMemAlloc={ram}"]
    if jvm:
        cfg += ["OverrideJavaArgs=true", f"JvmArgs={jvm}"]
    v = tomllib.loads((ROOT / "pack.toml").read_text(encoding="utf-8"))["versions"]
    mmc = {"formatVersion": 1, "components": [
        {"uid": "net.minecraft", "version": v["minecraft"], "important": True},
        {"uid": "net.minecraftforge", "version": v["forge"]}]}
    contenido = {"instance.cfg": "\n".join(cfg) + "\n", "mmc-pack.json": json.dumps(mmc, indent=4) + "\n",
                 "offlinecraft.webp": (ROOT / "assets" / "offlinecraft-icon.webp").read_bytes(),
                 "minecraft/options.txt": "".join(f"{k}:{x}\n" for k, x in opts.items())}
    for p in json.loads(opts["resourcePacks"]):
        if p.startswith("file/"):
            contenido[f"minecraft/resourcepacks/{p[5:]}"] = (inst / "resourcepacks" / p[5:]).read_bytes()
    contenido |= {f"minecraft/{r}": d for r, d in archivos.items()}
    contenido |= {f"minecraft/mods/{n}": d for n, d in jars.values()}
    # Prism llama a la instancia como el archivo, no como dice instance.cfg
    destino = salida / f"{nombre}.zip"
    parcial = destino.with_suffix(".part")
    with zipfile.ZipFile(parcial, "w") as z:
        for ruta, data in sorted(contenido.items()):
            # fecha fija: el mismo contenido da siempre el mismo zip
            i = zipfile.ZipInfo(f"{nombre}/{ruta}", (2026, 1, 1, 0, 0, 0))
            i.external_attr = 0o644 << 16
            i.compress_type = zipfile.ZIP_STORED if ruta.endswith((".jar", ".zip")) else zipfile.ZIP_DEFLATED
            z.writestr(i, data)
    parcial.replace(destino)
    print(f"{destino}: {len(jars)} mods, {destino.stat().st_size / 1e6:.0f} MB, "
          f"sha256 {hashlib.sha256(destino.read_bytes()).hexdigest()[:16]}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--instancia", type=Path, required=True)
    ap.add_argument("--salida", type=Path, default=ROOT.parent / "offlinecraft-clientes")
    a = ap.parse_args()

    normal, archivos = cargar_pack(a.instancia)
    fuera = lista(LITE / "quitar.txt") | lista(ROOT / "scripts" / "server-only-mods.txt")
    if fuera - normal.keys():
        die(f"las listas de la lite nombran mods que ya no están en el pack: {sorted(fuera - normal.keys())}")
    lite = {k: v for k, v in normal.items() if k not in fuera}
    lite |= {f"lite/{p.name}": (p.name, p.read_bytes()) for p in LITE.glob("*.jar")}
    comprobar_deps("normal", normal)
    comprobar_deps("lite", lite)
    todas = leer_opciones((a.instancia / "options.txt").read_text(encoding="utf-8"))
    opts = {k: todas[k] for k in OPCIONES if k in todas} | leer_opciones(archivos[TECLAS].decode("utf-8"))
    archivos_lite = archivos | {MODERNFIX: archivos[MODERNFIX].rstrip() + MODERNFIX_LITE.encode()}

    a.salida.mkdir(parents=True, exist_ok=True)
    escribir_zip(a.salida, NOMBRE, normal, archivos,
                 opts, a.instancia, RAM_NORMAL, "")
    escribir_zip(a.salida, NOMBRE + " Lite", lite, archivos_lite,
                 opts | OPCIONES_LITE, a.instancia, RAM_LITE, JVM_LITE)


if __name__ == "__main__":
    main()
