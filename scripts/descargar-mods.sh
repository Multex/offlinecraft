#!/usr/bin/env bash
# Descarga los jars de mods/ a partir de los .pw.toml y verifica el hash.
# Uso (desde la raiz del repo): bash scripts/descargar-mods.sh
# Solo baja los que faltan o no coinciden con su hash. No toca configs ni ningun otro archivo.
# Sale con codigo 1 si alguna descarga o verificacion falla.
set -u
cd "$(dirname "$0")/../mods" || exit 1
part=""
trap 'rm -f "$part"; exit 130' INT TERM

hash_of() { # $1 = sha512|sha256|sha1, $2 = archivo
  case "$1" in sha512|sha256|sha1) "${1}sum" "$2" | cut -d' ' -f1;; *) return 1;; esac
}

ok=0; skip=0; fail=0
for f in *.pw.toml; do
  fn=$(grep -m1 '^filename = ' "$f" | sed 's/^filename = "\(.*\)"/\1/')
  [ -z "$fn" ] && { echo "SIN FILENAME: $f"; fail=$((fail+1)); continue; }
  algo=$(grep -m1 '^hash-format = ' "$f" | sed 's/.*"\(.*\)"/\1/')
  hash=$(grep -m1 '^hash = ' "$f" | sed 's/.*"\(.*\)"/\1/')
  case "$algo" in sha512|sha256|sha1) ;; *) echo "HASH-FORMAT DESCONOCIDO ($algo): $f"; fail=$((fail+1)); continue;; esac
  if [ -s "$fn" ]; then
    [ "$(hash_of "$algo" "$fn")" = "$hash" ] && { skip=$((skip+1)); continue; }
    echo "HASH NO COINCIDE EN DISCO, se vuelve a bajar: $fn"
  fi
  url=$(grep -m1 '^url = ' "$f" | sed 's/^url = "\(.*\)"/\1/')
  url="${url// /%20}"
  if [ -z "$url" ]; then
    fid=$(grep -m1 '^file-id = ' "$f" | sed 's/[^0-9]//g')
    [ -z "$fid" ] && { echo "SIN URL: $f"; fail=$((fail+1)); continue; }
    url="https://edge.forgecdn.net/files/$((fid/1000))/$((fid%1000))/${fn// /%20}"
  fi
  part="$fn.part"
  if ! curl -sSL --fail -o "$part" "$url"; then echo "FALLO DESCARGA: $f"; rm -f "$part"; fail=$((fail+1)); continue; fi
  if [ "$(hash_of "$algo" "$part")" = "$hash" ]; then mv -f "$part" "$fn"; ok=$((ok+1)); else echo "HASH NO COINCIDE: $f"; rm -f "$part"; fail=$((fail+1)); fi
  part=""
done
echo "Listo: descargados=$ok ya_existian=$skip fallos=$fail"
echo "Custom Nether Portals no se descarga solo: bajarlo a mano (ver docs/instancia-dev.md)."
[ "$fail" -eq 0 ]
