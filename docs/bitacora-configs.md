# Bitácora de Configuraciones — Offlinecraft 2026

Registro cronológico de cambios aplicados sobre `config/` en [Offlinecraft 2026/minecraft/config](/home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config) para conservar historial y poder revertir o empaquetar las mismas reglas en el servidor dedicado.

> **Referencias:** [Catálogo de mods (mods.md)](./mods.md) · [Checklist pendiente (TODO.md)](./TODO.md) · [Cambios Kannodi (cambios-kannodi.md)](./cambios-kannodi.md)
>
> **Estado al momento del handoff:** **192 `.jar`** instalados (`121 Ambos · 34 Solo Cliente · 37 Solo Server`), **Lote 6 completo (13 jars)**, icono y 20 keybinds de Kannodi aplicados, y arranque en mundo nuevo validado **sin crashes** (48.5 s) en `logs/latest.log` — `kannodi-gliders` y `kannodi-skills` se cargan automáticamente vía `moonlight-global-datapacks/` (0 conflictos `@Overwrite` entre `Radium` y `ModernFix`).
> **Regla para editar:** por cada ajuste nuevo en `config/` / `serverconfig/` / `defaultconfigs/`, agrega una fila en la tabla (fecha, archivo, clave, valor anterior → nuevo, lado y motivo) para mantener trazabilidad al armar el pack final.

---

## Resumen de cambios aplicados

| Fecha | Archivo | Claves modificadas | Anterior → Nuevo | Lado | Motivo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `2026-12-06` | [smoothchunk.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/smoothchunk.json) | `logPOIRepair` | `true` → `false` | Solo Server | Cortar el spam de `Fixed broken POI` con `Lootr` en `logs/latest.log` *(aplicado desde side chat)* |
| `2026-12-06` | [terrablender.toml](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/terrablender.toml) | `vanilla_overworld_region_weight`<br>`overworld_region_size` | `10` → `25`<br>`3` → `2` | Ambos | Subir la presencia de la región base donde vive `Terralith` (~30% → ~52% frente a `Regions Unexplored` 19 + `YUNG's Cave Biomes` 3 + `Quark` 1) y compactar regiones *(solo mundos/chunks nuevos)* |
| `2026-12-06` | [tectonic.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/tectonic.json) | `temperature_scale`<br>`vegetation_scale`<br>`continents_scale` | `0.25` → `0.5`<br>`0.25` → `0.5`<br>`0.13` → `0.22` | Solo Server | Mantener montañas/valles de `Tectonic` duplicando la frecuencia de biomas para evitar zonas vacías de >1,000 bloques *(solo mundos nuevos)* |
| `2026-12-06` | [structure_layout_optimizer.jsonc](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/structure_layout_optimizer.jsonc) | `deduplicateShuffledTemplatePoolElementList` | `false` → `true` | Solo Server | Acelera la colocación de estructuras Jigsaw con pesos altos en pools *(cambia paridad de seed vanilla, sin romper estructuras)* |
| `2026-12-06` | [lithium.properties](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/lithium.properties) | `mixin.world.chunk_tickets`<br>`mixin.world.temperature_cache` | *(default)* → `false`<br>*(default)* → `false` | Solo Server | Resuelve los 2 conflictos `@Overwrite` entre `Radium` y `ModernFix` detectados en `logs/latest.log` (`paper_chunk_patches` y `remove_biome_temperature_cache`) |
| `2026-12-06` | [carryon-common.toml](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/carryon-common.toml) | `pickupPlayers`<br>`forbiddenTiles` | `true` → `false`<br>+ `"minecraft:spawner"`, `"lootr:*"` | Ambos | Evita troleo levantando jugadores y exploits moviendo spawners o cofres individuales de `Lootr` |
| `2026-12-06` | [attributeslib.cfg](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/attributeslib.cfg) | `S:"Hidden Attributes"` | `4` → `104` ocultos | Solo Cliente | Limpieza del GUI de Apothic por Kannodi + corrección de IDs `combatroll:count`/`combatroll:distance` y ocultado de `puffish_attributes:jump` |
| `2026-12-06` | [combatroll/server.json5](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/combatroll/server.json5) | `invulnerable_ticks_upon_roll` | `0` → `12` ticks (0.6 s) | Solo Server | Invulnerabilidad al rodar (Kannodi) |
| `2026-12-06` | [combatroll/client.json5](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/combatroll/client.json5) + [combatroll/hud_config.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/combatroll/hud_config.json) | `showKeybinding`, offset X | `true` → `false`, `108.0` → `95.0` | Solo Cliente | Ajuste visual del HUD de roll (Kannodi) |
| `2026-12-06` | [majruszsdifficulty.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/majruszsdifficulty.json) | `is_per_player_difficulty_enabled`<br>`blood_moon`<br>`bleeding.*` | dificultad por jugador `true`<br>Luna de Sangre `true` (`0.01`)<br>sangrado `4 s` con chances reducidas y mascotas/aldeanos en `immune_mobs` | Solo Server | Balance de progresión y sangrado (Kannodi) |
| `2026-12-06` | [moonlight-global-datapacks/](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/moonlight-global-datapacks) | `kannodi-gliders/`<br>`kannodi-skills/` | cargados globalmente vía `Moonlight Lib` (`global_datapacks_folder = "moonlight-global-datapacks"`) | `Solo Server` *(y singleplayer)* | Recetas de gliders sin papel reforzado + balance de skill trees; detalle completo en [cambios-kannodi.md](./cambios-kannodi.md) |
| `2026-12-06` | [instance.cfg](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/instance.cfg) | `iconKey` | `default` → `3df2240e-7c7c-4f43-b58d-515f9b6ee812` *(+ `.webp` copiado a `PrismLauncher/icons/`)* | Solo Cliente | Activa el logo oficial de Offlinecraft creado por Kannodi preservando config Linux |
| `2026-12-06` | [options.txt](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/options.txt) | 20 `key_*` de Kannodi | 5 reasignadas (`spell_wheel`→`G`, `puffish_skills`→`F8`, `openquiver`→`H`, `deeperdarker.{boost,transmit}`→`Caps Lock`) + 15 desasignadas | Solo Cliente | Limpia colisiones de teclas sin pisar gráficos/fullscreen Linux ni teclas del Lote 6 |
| `2026-12-06` | [phantasm.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/phantasm.json) | `general.dragon_fight.obsidian_tower.beautify` | `true` → `false` *(verificado `no_crystal_cages: false`, `extra_height: 0`)* | `Solo Server` *(Ambos)* | Evita colisión de torres de obsidiana con `YUNG's Better End Island` |

---

## Detalle por categoría

### 1. Worldgen y generación de chunks
- **[smoothchunk.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/smoothchunk.json)** (`Smooth Chunk Save`): `logPOIRepair` puesto en `false` manteniendo `detectBrokenPOIs: true` y `disableProtoSave: true`. Elimina miles de líneas de consola por POIs de `lootr:lootr_barrel`.
- **[terrablender.toml](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/terrablender.toml)** (`TerraBlender`):
  - `vanilla_overworld_region_weight = 25` (antes `10`): equilibra el espacio asignado a la región vanilla/Terralith frente al peso `19` de `Regions Unexplored` (`11` primary + `8` secondary), `3` de `YUNG's Cave Biomes` y `1` de `Quark`.
  - `overworld_region_size = 2` (antes `3`): reduce el tamaño de cada mancha regional para ver transiciones entre `Terralith` y `Regions Unexplored` sin recorrer miles de bloques.
- **[tectonic.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/tectonic.json)** (`Tectonic 3.0.17`):
  - `temperature_scale = 0.5` y `vegetation_scale = 0.5` (antes `0.25`): duplica el ritmo de cambio climático/biomas manteniendo la topografía macro de `Tectonic`.
  - `continents_scale = 0.22` (antes `0.13`): reduce ligeramente el estiramiento de continentes/llanuras.
- **[structure_layout_optimizer.jsonc](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/structure_layout_optimizer.jsonc)** (`Structure Layout Optimizer`): `deduplicateShuffledTemplatePoolElementList = true` (antes `false`) para acelerar Jigsaw en un pack con ~15 mods de estructuras.

### 2. Estabilidad y mixins
- **[lithium.properties](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/lithium.properties)** (`Radium`): agregados `mixin.world.chunk_tickets=false` y `mixin.world.temperature_cache=false` para ceder esas dos funciones a `ModernFix` (`mixin.bugfix.paper_chunk_patches=true` y `mixin.perf.remove_biome_temperature_cache=true`) y evitar `@Overwrite` duplicados.

### 3. Seguridad multiplayer
- **[carryon-common.toml](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/carryon-common.toml)** (`Carry On`):
  - `pickupPlayers = false` (antes `true`) en `[settings]`.
  - Agregados `"minecraft:spawner"` y `"lootr:*"` a `forbiddenTiles` en `[blacklist]` (`create:*` y `waystones:*` ya venían bloqueados por defecto).

### 4. Balance, interfaz y datapacks globales (consolidación de Kannodi)
- **Datapacks globales ([moonlight-global-datapacks/](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/moonlight-global-datapacks))** (`Moonlight Lib`): con `global_datapacks_folder = "moonlight-global-datapacks"` en `config/moonlight-common.toml`, `kannodi-gliders` y `kannodi-skills` se cargan automáticamente en cualquier mundo nuevo o regenerado, por encima de los jars de mods. `kannodi-gliders` abarata las recetas de gliders y desactiva el papel reforzado; `kannodi-skills` rebalancea los árboles de `Pufferfish's Skills` (Combat, Mining, Magic I, Class Skills y Weapon Skills).
- Detalle nodo por nodo, curvas de XP y valores anteriores → nuevos en [cambios-kannodi.md](./cambios-kannodi.md).

### 5. Icono, keybinds y arranque validado (Lote 6 cerrado)

- **Icono ([instance.cfg](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/instance.cfg))** (`Prism Launcher`): `iconKey` apunta a `3df2240e-7c7c-4f43-b58d-515f9b6ee812` tras copiar `3df2240e-7c7c-4f43-b58d-515f9b6ee812.webp` a `PrismLauncher/icons/` (antes `default`).
- **Keybinds ([options.txt](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/options.txt))** (`Kannodi`): 20 entradas `key_*` mergeadas. 5 reasignadas: `spell_wheel`→`G`, `puffish_skills.open`→`F8`, `openquiver`→`H` y `deeperdarker.{boost,transmit}`→`Caps Lock`. 15 desasignadas: `Iris/Oculus` (×3), `Quark` (×3), `Simply Tooltips` (×2), `Nyf's Quiver` next/prev, `Curios`, `Backpacked`, `Supplementaries` quiver, `Spell Engine` bypass y `Social Interactions`. Se preservan `fullscreen:true` y las teclas del Lote 6 (`ok_zoomer`, `nullnite_echo`).
- **End's Phantasm ([phantasm.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/phantasm.json))** (`End's Phantasm`): `general.dragon_fight.obsidian_tower.beautify = false` (antes `true`), con `no_crystal_cages: false` y `extra_height: 0` ya por defecto — evita torres de obsidiana duplicadas con `YUNG's Better End Island`.
- **Arranque validado (`saves/New World`, 12:16):** boot limpio de 48.5 s, 0 crashes. Los 266 datapacks habilitados incluyen `file/kannodi-gliders` y `file/kannodi-skills` desde `moonlight-global-datapacks/`; `Pufferfish's Skills` carga `irons_skills`, `puffish_skills` y `skill_tree_rpgs`; `Radium`/`ModernFix` sin conflictos y `Ribbits` + `GeckoLib`, `Ok Zoomer`, `Immersive Paintings`, `Kung Fu Kitty` y `Default Skill Trees` sin errores propios.

---

## Cómo revertir
1. Abre el archivo enlazado y restaura el valor indicado en la columna **Anterior → Nuevo**, o borra el archivo de config para que el mod regenere sus valores por defecto al arrancar.
2. En el caso de [terrablender.toml](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/terrablender.toml), [tectonic.json](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/tectonic.json) y [structure_layout_optimizer.jsonc](file:///home/ruginit/.local/share/PrismLauncher/instances/Offlinecraft%202026/minecraft/config/structure_layout_optimizer.jsonc), los cambios solo aplican en chunks nuevos — para probar un ajuste de biomas/terreno limpio crea siempre un **mundo nuevo**.
