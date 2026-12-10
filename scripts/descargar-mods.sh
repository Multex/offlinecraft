#!/usr/bin/env bash
# Descarga los jars de mods/ a partir de los .pw.toml y verifica el hash.
# Uso (desde la raiz del repo): bash scripts/descargar-mods.sh
# Solo descarga los que faltan. No toca configs ni ningun otro archivo.
set -u
cd "$(dirname "$0")/../mods" || exit 1
ok=0; skip=0; fail=0
for f in *.pw.toml; do
  fn=$(grep -m1 '^filename = ' "$f" | sed 's/^filename = "\(.*\)"/\1/')
  [ -z "$fn" ] && { echo "SIN FILENAME: $f"; fail=$((fail+1)); continue; }
  if [ -s "$fn" ]; then skip=$((skip+1)); continue; fi
  url=$(grep -m1 '^url = ' "$f" | sed 's/^url = "\(.*\)"/\1/')
  url="${url// /%20}"
  if [ -z "$url" ]; then
    fid=$(grep -m1 '^file-id = ' "$f" | sed 's/[^0-9]//g')
    [ -z "$fid" ] && { echo "SIN URL: $f"; fail=$((fail+1)); continue; }
    url="https://edge.forgecdn.net/files/$((fid/1000))/$((fid%1000))/${fn// /%20}"
  fi
  algo=$(grep -m1 '^hash-format = ' "$f" | sed 's/.*"\(.*\)"/\1/')
  hash=$(grep -m1 '^hash = ' "$f" | sed 's/.*"\(.*\)"/\1/')
  if ! curl -sSL --fail -o "$fn.part" "$url"; then echo "FALLO DESCARGA: $f"; rm -f "$fn.part"; fail=$((fail+1)); continue; fi
  case "$algo" in sha512) got=$(sha512sum "$fn.part" | cut -d' ' -f1);; *) got=$(sha1sum "$fn.part" | cut -d' ' -f1);; esac
  if [ "$got" = "$hash" ]; then mv "$fn.part" "$fn"; ok=$((ok+1)); else echo "HASH NO COINCIDE: $f"; rm -f "$fn.part"; fail=$((fail+1)); fi
done
echo "Listo: descargados=$ok ya_existian=$skip fallos=$fail"
echo "Custom Nether Portals no se descarga solo: bajarlo a mano (ver docs/instancia-dev.md)."
