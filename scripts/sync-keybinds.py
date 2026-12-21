#!/usr/bin/env python3
"""Lleva las teclas de options.txt a los dos archivos del pack.

Las teclas finales de Offlinecraft viven en el `options.txt` de la instancia DEV,
que es el unico sitio donde Minecraft las escribe. Este script las copia a:

  config/defaultoptions/keybindings.txt  el que reparte el pack (Default Options)
  assets/keybinds-offlinecraft.txt       la copia legible, con cabecera

Uso, con Minecraft CERRADO (escribe options.txt al salir):

  python scripts/sync-keybinds.py            ver que cambiaria, sin tocar nada
  python scripts/sync-keybinds.py --apply    escribir los dos archivos

Despues de --apply hay que correr `python scripts/refresh-index.py` para que
keybindings.txt entre al pack con su hash nuevo. assets/ no entra al index:
lo excluye .packwizignore, es solo la copia legible.

Las teclas sin asignar (`key.keyboard.unknown`) se copian tal cual: desasignar
una es una decision, y Default Options la aplica igual que cualquier otra.
"""
import re, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ORIGEN = RAIZ / "options.txt"
PACK = RAIZ / "config/defaultoptions/keybindings.txt"
COPIA = RAIZ / "assets/keybinds-offlinecraft.txt"
LINEA = re.compile(r"^(key_[^:]+):(.+)$")

CABECERA = """# TECLAS FINALES DE OFFLINECRAFT: las {n} lineas key_* definitivas del pack.
# El pack las reparte solo con Default Options desde config/defaultoptions/keybindings.txt;
# este archivo es la copia legible y la que se fusiona a mano en una instancia ya jugada.
# NO editar a mano: se genera con `python scripts/sync-keybinds.py --apply`
# desde el options.txt de la instancia DEV. Ver docs/keybinds.md.
"""


def leer(ruta):
    if not ruta.exists():
        return [], {}
    lineas = [l for l in ruta.read_text(encoding="utf-8").splitlines() if LINEA.match(l)]
    return lineas, {m.group(1): m.group(2) for l in lineas for m in [LINEA.match(l)]}


def main():
    aplicar = "--apply" in sys.argv[1:]
    for arg in sys.argv[1:]:
        if arg != "--apply":
            sys.exit("argumento desconocido: %s (solo --apply)" % arg)

    if not ORIGEN.exists():
        sys.exit("no encuentro %s: este script corre en la instancia DEV" % ORIGEN)

    nuevas, mapa_nuevo = leer(ORIGEN)
    if not nuevas:
        sys.exit("options.txt no tiene ni una linea key_*: no sobrescribo nada")
    _, mapa_viejo = leer(PACK)

    cambiadas = sorted(k for k in mapa_nuevo if k in mapa_viejo and mapa_nuevo[k] != mapa_viejo[k])
    agregadas = sorted(set(mapa_nuevo) - set(mapa_viejo))
    quitadas = sorted(set(mapa_viejo) - set(mapa_nuevo))

    print("options.txt: %d teclas | pack: %d" % (len(mapa_nuevo), len(mapa_viejo)))
    for k in cambiadas:
        print("  cambia   %-46s %s -> %s" % (k[4:], mapa_viejo[k], mapa_nuevo[k]))
    for k in agregadas:
        print("  nueva    %-46s %s" % (k[4:], mapa_nuevo[k]))
    for k in quitadas:
        print("  se va    %-46s %s" % (k[4:], mapa_viejo[k]))
    if not (cambiadas or agregadas or quitadas):
        print("  sin diferencias: los archivos ya estan al dia")
        return

    if not aplicar:
        print("\nnada escrito. Repite con --apply para guardarlo.")
        return

    cuerpo = "\n".join(nuevas) + "\n"
    PACK.write_text(cuerpo, encoding="utf-8", newline="\n")
    COPIA.write_text(CABECERA.format(n=len(nuevas)) + cuerpo, encoding="utf-8", newline="\n")
    print("\nescritos %s y %s (%d teclas)." % (PACK.relative_to(RAIZ), COPIA.relative_to(RAIZ), len(nuevas)))
    print("Ahora: python scripts/refresh-index.py")
    print("Y si cambio alguna tecla asignada, actualiza las tablas de docs/keybinds.md.")


if __name__ == "__main__":
    main()
