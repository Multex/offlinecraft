# Offlinecraft 2026

<p align="center">
  <img src="assets/offlinecraft-icon.webp" alt="Logo de Offlinecraft" width="256">
</p>

Modpack de Minecraft **1.20.1** sobre **Forge 47.4.28**, empaquetado con **packwiz** (`packwiz:1.1.0`). Autoría: Multex & Kannodi.

- **296 mods**: 250 desde Modrinth, 43 desde CurseForge y 3 jars propios en el repo (Wicked Paintings, Pirate Token y SmartCraft).
- **44 solo cliente** (`side = "client"`) y **252 para ambos lados** (`side = "both"`), incluidos los 49 "Solo Server" que hoy siguen en ambos para poder probar singleplayer con worldgen, estructuras y skill trees completos. Con los 3 jars propios (Wicked Paintings, Pirate Token y SmartCraft, sin `.pw.toml`, también en el servidor) son **252 jars en el servidor** y **296 en total**.
- Los **49 "Solo Server"** están en `scripts/server-only-mods.txt`. La versión lite para jugadores va sin ellos (ver [Zips para los jugadores](#zips-para-los-jugadores-normal-y-lite)).
- **Datapacks globales** en `moonlight-global-datapacks/` (`kannodi-gliders`, `kannodi-skills`, `kannodi-mobs`, `kannodi-effects`, `kannodi-fishing`, `kannodi-loot`, `kannodi-gateways`, `offlinecraft-endrem`, `offlinecraft-nether` y `offlinecraft-enchanting`), cargados por Moonlight Lib.
- **Menú principal** con el logo de Offlinecraft hecho con *FancyMenu* (layout en `config/fancymenu/customization/`, imagen en `config/fancymenu/assets/`).

---

## Instalación rápida (Prism Launcher)

Funciona igual en **Windows** y **Linux**.

1. Crea una instancia nueva con **Minecraft 1.20.1** y **Forge 47.4.28**.
   Asigna **6–8 GB de RAM**; con shaders conviene ~8 GB.
2. Descarga [`packwiz-installer-bootstrap.jar`](https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar) y guárdalo en la carpeta `minecraft/` de la instancia.
3. Abre *Editar instancia → Configuración → Comandos personalizados → Comando previo al inicio* y pega:

   ```bash
   "$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/Multex/offlinecraft/main/pack.toml
   ```

   El instalador descarga y actualiza el pack en cada arranque.
4. **Las teclas finales del pack se aplican solas.** El pack trae *Default Options* y las 252 líneas `key_*` en [`config/defaultoptions/keybindings.txt`](config/defaultoptions/keybindings.txt): en una instancia nueva se asignan al primer arranque, y **si ya tienes una tecla puesta, el mod la respeta** (no sobrescribe tu `options.txt`). Para forzarlas sobre una instancia que ya jugaste, con Minecraft **cerrado**, fusiona esas mismas líneas en tu `options.txt` reemplazando las de la misma clave. Lista completa de teclas (asignadas, qué hacen y sin asignar) en [`docs/keybinds.md`](docs/keybinds.md). Para **cambiar o añadir** una tecla, el procedimiento está en [docs/keybinds.md §0](docs/keybinds.md): se cambia en el juego y se guarda con `python scripts/sync-keybinds.py --apply`, porque editar los archivos a mano no sirve.
5. *(Opcional)* Copia `assets/offlinecraft-icon.webp` como icono de la instancia.

### Descarga manual de CurseForge (verificado en vivo)

Verificado con `packwiz-installer-bootstrap.jar` contra este repo: de los 296 mods, **295 se descargan solos** (250 Modrinth + 42 CurseForge + 3 jars propios del repo; verificado en vivo que `goblin-traders` y `simple-online-radio` descargan sin bloqueo). **Solo 1 mod de CurseForge bloquea las descargas de terceros** y hay que bajarlo a mano **una vez**:

| Mod | Archivo `.jar` | Lado | Enlace |
| --- | --- | --- | --- |
| Custom Nether Portals | `Custom Nether Portals - Forge - MC 1.20.1- 3.0.0.jar` | both | [CurseForge](https://www.curseforge.com/minecraft/mc-mods/custom-nether-portals/files/8982140) |

Guárdalo con ese nombre exacto dentro de `minecraft/mods/` (cliente) o `mods/` (servidor) y vuelve a lanzar. Hasta que el archivo esté, el instalador **cancela toda la actualización** (no baja ningún otro mod) e imprime el enlace y el nombre del `.jar`; con GUI abre una ventana con lo mismo.

Los 43 de CurseForge: `goblin-traders`, `simple-online-radio`, `minevegas-casino`, `pool-table`, `backpacked`, `born-in-configuration`, `chunk-sending-forge-fabric`, `collective`, `connectivity`, `cosmetic-armor-reworked`, `creatures-and-beasts-continued`, `croptopia`, `croptopia-delight`, `cult-of-azazel`, `cupboard`, `custom-nether-portals`, `devourer-of-gods`, `dynamiclantern`, `entropy-lib`, `epherolib`, `fairy-lights`, `farsight`, `fast-async-world-save-forge-fabric`, `framework`, `ghost-villager`, `hadean-breathe`, `immersive-aircraft`, `immersive-pillagers`, `kung-fu-kitty`, `orcz`, `pk-craft`, `playfulcats`, `skarrier-mobs`, `smooth-chunk-save`, `stardew-fishing`, `streams-reflowing`, `studious-keybinds`, `taller-trees`, `unusual-end`, `vanilla-tools`, `villager-names`, `weather-glass`, `wrath-of-paimon`.

---

## Servidor dedicado (Forge puro)

En una carpeta limpia, ejecuta:

```bash
java -jar packwiz-installer-bootstrap.jar -g -s server https://raw.githubusercontent.com/Multex/offlinecraft/main/pack.toml
```

- `-g` desactiva la GUI (modo consola); instala en la carpeta actual.
- `-s server` aplica la variante de servidor.

Los **44 mods `side = "client"`** (`Continuity`, `Sinytra Connector`, `Forgified Fabric API`, `Embeddium`, `Ok Zoomer`, etc.) **no se descargan en el servidor**. En cambio, `moonlight-global-datapacks/` **sí se sincroniza automáticamente**, así que gliders y skills funcionan sin tocar nada.

### Zips para los jugadores (normal y lite)

Los jugadores no usan packwiz: reciben un `.zip` completo y en Prism hacen *Añadir instancia → Importar*. Este repo y packwiz quedan para pruebas y desarrollo. Los dos zips salen del mismo script:

```bash
python3 scripts/armar-clientes.py --instancia "<carpeta de Prism>/instances/Offlinecraft 2026/minecraft"
```

Los deja en `../offlinecraft-clientes/` (se cambia con `--salida`):

- `Offlinecraft 2026.zip`: los 296 mods del pack y los 2 de `scripts/rendimiento/`, con 6 GB de RAM asignados. Sirve también para singleplayer.
- `Offlinecraft 2026 Lite.zip`: 224 mods, con 3 GB de RAM y los gráficos bajados. Solo para el servidor: sin los mods de generación de mundo, un mundo propio saldría distinto.

Cuando cambie un mod o un config, actualiza la instancia, ejecuta `scripts/refresh-index.py` y vuelve a lanzar el script. Un mod nuevo entra en las dos versiones, salvo que lo apuntes en `scripts/lite/quitar.txt`. Toma los mods de `mods/*.pw.toml`, los configs de `index.toml` y comprueba el hash de cada archivo, así que se detiene si la instancia y el repo no coinciden. La lite es la normal menos lo que dicen [`scripts/lite/quitar.txt`](scripts/lite/quitar.txt) (visuales y sonido) y `scripts/server-only-mods.txt`. Las dos llevan los `.jar` de `scripts/rendimiento/`, que no están en el pack de packwiz: BadOptimizations y un parche propio que recorta las recetas de JEI (su código está en [`scripts/rendimiento/parche/`](scripts/rendimiento/parche)). También se detiene si a cualquiera de las dos le falta una dependencia obligatoria.

Para quitar los 49 "Solo Server" del pack de packwiz:

```bash
python3 scripts/refresh-index.py --apply-server-only   # pasa esos 49 mods a side = "server"
python3 scripts/refresh-index.py --restore-both        # vuelve al modo pruebas
```

Ambos comandos regeneran `index.toml` y el hash de `pack.toml`. Revisa el resultado antes de commitear.

---

## Guías y documentación

- [Catálogo de mods](docs/mods.md) · [Vida de los mobs y escalado](docs/vida-mobs.md) · [TODO de configuración](docs/TODO.md) · [Bitácora técnica](docs/bitacora-configs.md) · [Keybinds](docs/keybinds.md) · [Balanceo](docs/balanceo.md) · [Checklist de mods](docs/mods-checklist.md) · [Magia y clases](docs/magia-y-clases.md) · [Portales (Gateways)](docs/portales-gateways.md)

> **Regla de documentación (Kannodi y cualquier asistente IA que lea este repo):**
> cada cambio de configs, datapacks o mods se documenta en los **documentos principales** (`bitacora-configs.md`, `TODO.md`, `mods.md`).
> El detalle está en [Colaboración con Git](#colaboración-con-git-kannodi-y-multex).

## Colaboración con Git (Kannodi y Multex)

Flujo recomendado:

1. `git pull`
2. Edita `config/` o `moonlight-global-datapacks/`, o añade/actualiza un `.pw.toml` en `mods/`.
3. Documenta el cambio (ver regla de abajo).
4. Si tocaste `config/`, `mods/` o `moonlight-global-datapacks/`, regenera el índice: `python3 scripts/refresh-index.py` (en Windows, `python`). Los archivos **nuevos** hay que añadirlos antes con `git add`: el script solo indexa lo que git conoce y se detiene si encuentra alguno sin añadir.
5. `git add` + `commit` + `push` (o abre una rama/PR).

### Qué documentos actualizar

Cuando Kannodi (o su asistente) cambia una config, un datapack o un mod, actualiza directamente los documentos principales del proyecto:

| Documento | Cuándo se toca |
| --- | --- |
| [`docs/bitacora-configs.md`](docs/bitacora-configs.md) | cada cambio de `config/` o de un datapack |
| [`docs/TODO.md`](docs/TODO.md) | cerrar lo resuelto o abrir nuevos pendientes |
| [`docs/mods.md`](docs/mods.md) | si se añade, quita o actualiza un mod, manteniendo el `side` coherente con su `.pw.toml` |
| [`docs/balanceo.md`](docs/balanceo.md) | si cambia un balance (cooldowns, costos, generación, restricciones), con sus valores y motivo |
| [`docs/portales-gateways.md`](docs/portales-gateways.md) | si cambia un portal de Gateways (oleadas, premios, aparición) |

`scripts/refresh-index.py` reescribe `index.toml` y el hash de `pack.toml`; es idempotente cuando no hay cambios reales.

Dentro de un clon de git indexa **solo los archivos que git conoce** (versionados o añadidos con `git add`), filtrados por `.packwizignore`. Así el repo puede vivir directamente en la carpeta `minecraft/` de una instancia de Prism: los `.jar`, `options.txt`, `saves/` y los configs que generan los mods al arrancar no entran al pack hasta que se añaden a git a propósito (los únicos `.jar` permitidos están en `ALLOWED_JARS` del script). En esa configuración no uses `packwiz refresh`, que indexaría todo lo que haya en la carpeta.

En ese modo, además:

- **Los hashes salen del contenido que tiene git** (lo preparado con `git add`), así `index.toml` siempre coincide con lo que se sube a GitHub.
- **Saltos de línea:** en Windows, Forge reescribe los configs con CRLF al arrancar. Si esa es la única diferencia con git (que los guarda con LF), el script los devuelve a LF en disco.
- **Protección:** si queda algún archivo del pack modificado sin `git add`, el script se detiene y lo lista. O va al pack (`git add`) o se descarta (`git restore`).
- **Archivos nuevos:** si hay un archivo sin `git add` en una carpeta del pack (`config/`, `mods/`, `moonlight-global-datapacks/`, `resourcepacks/`, `defaultconfigs/`), el script también se detiene. Si es un config que generó el juego y no va al pack, anota su ruta en `.git/info/exclude` (ignorado solo en tu clon).
- **Ajustes locales que no van al pack** (por ejemplo `config/ixeris.toml` con tus gráficos): márcalos con `git update-index --skip-worktree <archivo>` para que git y el script los ignoren.

### Archivos con `preserve = true`

Estos 12 archivos solo se copian si **no existen** en la instancia. Nunca sobrescriben las preferencias locales del jugador:

- `config/embeddium-options.json`
- `config/fabric/indigo-renderer.properties`
- `config/presencefootsteps/userconfig.json`
- `config/combatroll/client.json5`
- `config/combatroll/hud_config.json`
- `config/audioImprovementsConfig.json`
- `config/sound_physics_remastered/soundphysics.properties`
- `config/ok_zoomer/config.json5`
- `config/ixeris.toml`
- `config/streamsreflowing-client.properties`
- `config/jei/client/jei-client.ini`
- `config/simpleonlineradio-client.json`

Son ajustes gráficos, de HUD y de controles que dependen del equipo o del gusto de cada jugador.
