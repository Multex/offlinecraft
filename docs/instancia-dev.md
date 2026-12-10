# Instancia DEV (Prism Launcher)

Documento para no volver a perder los `mods/` ni las configs al lanzar la instancia.

## Qué NO hacer

- **No dejar el "pre-launch command" de packwiz en la instancia.** El `instance.cfg` de la instancia no debe tener `PreLaunchCommand=... packwiz-installer-bootstrap.jar pack.toml`. Ese comando sincroniza el pack contra `pack.toml` cada vez que lanzas: descarga lo que falte y reemplaza archivos, y en esta instancia falla con mods que no tienen URL válida (Custom Nether Portals). Se quita en Prism en *Editar instancia → Ajustes → Comandos personalizados*, dejando el campo "Comando de pre-lanzamiento" vacío.
- **No ejecutar `packwiz-installer` dentro de la instancia.** Si aparece la ventana *Failed file downloads*, pulsar **Cancel launch**. No pulsar *Continue* ni *Ignore update*.
- **No cerrar Prism mientras cambias `instance.cfg`.** Prism guarda sus ajustes al cerrar y sobrescribe lo que hayas editado a mano.

## Lanzar la instancia

1. Abrir Prism Launcher.
2. Lanzar "Offlinecraft DEV". Debe abrir el juego sin ventana de instalador.
3. Si falta algún jar en `mods/`, ejecutar `bash scripts/descargar-mods.sh` desde la raíz del repo (ver abajo).

## Mods

- Cada mod tiene su `.pw.toml` en `mods/`. Son la fuente de verdad: nombre, URL, hash y lado.
- Los `.jar` no se versionan (están en `.gitignore`). Se regeneran con `scripts/descargar-mods.sh`, que solo descarga los que faltan y verifica el hash.
- **Custom Nether Portals:** no se descarga solo, porque su URL de CurseForge falla. Se baja a mano desde su página en CurseForge (versión 3.0.0 para Forge 1.20.1) y se copia a `mods/` con el nombre `Custom Nether Portals - Forge - MC 1.20.1- 3.0.0.jar`. Su hash SHA-1 debe ser `3a5ebac8708fc8f90b873da0bf6525c192fe7bce`.

## Configs y keybinds

- Las configs con cambios reales se versionan en `config/`. Los cambios que solo tocan saltos de línea (CRLF/LF) no se commitean.
- Las keybinds están en `docs/keybinds.md` y `assets/keybinds-kannodi.txt`.
- Los `.bak` de `options.txt` no se versionan.

## Respaldo

- `main` tiene el pack completo.
- `respaldo-2026-12-10` es una copia de `main` del 10/12/2026.
- `configs-locales-2026-12-10` tiene las configs con cambios reales, los mods nuevos (cataclysm, lionfish, mowzies, skarrier; cataclysmic combat se retiró el 2026-12-10) y `kubejs/server_scripts/ftf_pack_config.js`.

## Croptopia y EpheroLib

Sus `.pw.toml` usaban una URL directa de `edge.forgecdn.net` con hash distinto al del pack. Se dejaron como están en el commit. Si quieres la URL nueva, primero hay que verificar el hash del jar.

## Icono

- El ícono oficial es `assets/offlinecraft-icon.webp`. Es el mismo que usa la instancia en Prism (`3df2240e-7c7c-4f43-b58d-515f9b6ee812.webp` fuera de `minecraft/`) y aparece al inicio del `README.md`.
- Si cambias el logo, actualiza ese archivo y el ícono de la instancia en Prism para que sigan iguales.
