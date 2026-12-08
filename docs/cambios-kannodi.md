# Cambios Kannodi — Offlinecraft 2026

Registro de los cambios de **balance / contenido** (puntos marcados como **(Amigo)** en [TODO.md](./TODO.md)) y de cualquier otro ajuste de config o datapack hecho por Kannodi.

> **Referencias:** [Catálogo de mods (mods.md)](./mods.md) · [Checklist pendiente (TODO.md)](./TODO.md) · [Bitácora técnica (bitacora-configs.md)](./bitacora-configs.md)
>
> **Dónde se trabaja:** en una instancia de Prism cuya carpeta `minecraft/` es un clon de este repo (Minecraft `1.20.1` · Forge `47.4.28`). Todas las rutas de este documento son **relativas a la raíz del repo** (= la carpeta `minecraft/` de la instancia), por ejemplo `config/…` o `moonlight-global-datapacks/…`.
>
> **Regla para editar:** por cada ajuste en `config/` / `serverconfig/` / `defaultconfigs/`, en un datapack de `moonlight-global-datapacks/` (o un gamerule), agrega una fila en la tabla con fecha, archivo, clave, valor anterior → nuevo, lado y motivo.

---

## Resumen de cambios aplicados

| Fecha | Archivo | Claves modificadas | Anterior → Nuevo | Lado | Motivo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `2026-12-06` | `config/attributeslib.cfg` | `general` → `Hidden Attributes` | 4 ocultos *(default)* → **104 ocultos** | Solo Cliente *(va en el modpack de cliente)* | Limpiar el GUI de Attributes de Apothic: solo quedan visibles los 42 stats que cambian por skills, armadura, pociones o amuletos |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-gliders/data/vc_gliders/recipes/` | `paraglider_wood/iron/gold/diamond/netherite`<br>`reinforced_paper*` (5) | 3 papeles reforzados (24 del material + 15 cuero + 12 papel) → **2 del material + 1 cuero**<br>Recetas activas → **desactivadas** (`forge:false`) | Solo Server *(datapack global)* | Abaratar los gliders y quitar el papel reforzado de todo el crafteo |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-skills/data/puffish_skills/puffish_skills/categories/combat/` | `experience.json` (`experience_per_level`)<br>`definitions.json` (`health+2`, `root_health+2`) | `min(level^1.432 + 10, 200)` → `720 + 300 * level`<br>`+2` vida → `+1` (medio corazón) | Solo Server *(datapack global)* | Combat subía ~100 veces más rápido que lo deseado y daba 1 corazón completo por nodo |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-skills/data/puffish_skills/puffish_skills/categories/combat/` | `definitions.json` (valores y títulos)<br>`skills.json` (nodos de salto) | Resistencia 1 %→0.5 % · Melee/Ranged 3 %→1 % · Vel. ataque y movimiento 5 %→1 % · Healing 5 %→2.5 % · Stamina 5 %→1.5 % · 10 nodos Jump → Stamina | Solo Server *(datapack global)* | Bajar el poder por nodo de Combat (ver detalle 0.2) |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-skills/data/puffish_skills/puffish_skills/categories/mining/` | `experience.json`<br>`definitions.json` (`mining_speed+3%`, `fortune+0.1`) | 250×10, 500×10, 750 → `300, 350, … 1300` (21 niveles)<br>`0.03` → `0.01` · `0.1` → `0.5` | Solo Server *(datapack global)* | Mining: nivel inicial 300 XP +50 por nivel; minado 1 % por nodo; fortuna +0.5 por nodo |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-skills/data/irons_skills/puffish_skills/categories/magic1/` | `experience.json` (niveles 1–8) | `250` c/u → `300` c/u | Solo Server *(datapack global)* | Magic I subía muy rápido al inicio; el resto de la curva (300, 335 … 1720) sin cambios |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-skills/data/skill_tree_rpgs/puffish_skills/categories/class_skills/` | `experience.json` (`experience_per_level`, `team_sharing`) | `min((level*12)^1.6 + 100, 20000)` → `... + 155 ...`<br>XP compartida con el equipo (200 bloques) → **eliminada** | Solo Server *(datapack global)* | Class Skills: la XP pasa a ser individual y todos los niveles piden +55 XP |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-skills/data/skill_tree_rpgs/puffish_skills/categories/weapon_skills/` | `experience.json` (`team_sharing`) | XP compartida (200 bloques) → **eliminada** | Solo Server *(datapack global)* | Weapon Skills: XP individual, igual que Class Skills |
| `2026-12-06` | `config/majruszsdifficulty.json` | `game_stages.is_per_player_difficulty_enabled` | `false` → `true` | Solo Server | Cada jugador avanza su propia etapa (Normal/Expert/Master) |
| `2026-12-06` | `config/majruszsdifficulty.json` | `blood_moon.is_enabled`<br>`blood_moon.night_trigger_chance` | `false` → `true`<br>`0.0666` → `0.01` | Solo Server | Activar Luna de Sangre con 1 % por noche |
| `2026-12-06` | `config/majruszsdifficulty.json` | `bleeding.effect.*.duration`<br>`bleeding.sources.*.chance`<br>`bleeding.other_applicable_mobs` / `immune_mobs` | `24` s → `4` s<br>flechas 6 %, mordiscos y cactus 10 %, armas/herramientas 10 %<br>sin aldeanos; mascotas y aldeanos inmunes | Solo Server | Sangrado más corto y menos frecuente; no afecta aldeanos ni mascotas |
| `2026-12-06` | `config/combatroll/server.json5` | `invulnerable_ticks_upon_roll` | `0` → `12` (0.6 s) | Solo Server *(config del server)* | El roll no daba ninguna inmunidad; ahora da 0.6 s de invulnerabilidad al rodar |
| `2026-12-06` | [raided-common.toml](../config/raided-common.toml) | `inquisitor/incinerator/savager/necromancer/electromancerSpawnsPerWave` | Inquisitor `[0,0,0,3,0,0,0,0]` → `[0,0,0,1,1,2,2,3]`<br>Incinerator `[0,0,0,0,1,0,0,1]` → `[0,0,0,1,1,1,2,2]`<br>Savager `[0,0,0,2,0,0,1,0]` → `[0,0,1,1,1,2,1,2]`<br>Necromancer `[0,0,1,0,0,1,0,0]` → `[0,0,1,1,1,1,2,2]`<br>Electromancer `[0,1,0,2,0,1,0,0]` → `[0,1,1,2,1,2,1,2]` | Ambos | Raids más difíciles y variadas (Kannodi): los illagers de Raided aparecen desde las primeras oleadas y crecen hacia la última |
| `2026-12-06` | [illagerinvasion-server.toml](../config/illagerinvasion-server.toml) | `[invoker] participate_in_raids` | `false` → `true` | Ambos | El Invoker (jefe con barra de vida) entra en las raids |
| `2026-12-06` | [majruszsdifficulty.json](../config/majruszsdifficulty.json) | `undead_army.waves[0..5].mobs` (añadidos) | Ola 1 + 2 Decaying Zombie · Ola 2 + 2 Decrepit Skeleton, 1 Barrel Zombie · Ola 3 + 1 Zombie Bruiser, 1 Skeleton Thrasher · Ola 4 + 1 Bonescaller, 2 Zombie Bruiser · Ola 5 + 1 Fallen Chaos Knight, 2 Skeleton Thrasher · Ola 6 + 1 Supreme Bonescaller, 1 Fallen Chaos Knight *(sin `equipment`; mobs de Born in Chaos)* | Solo Server | Undead Army más variada y dura con no muertos de Born in Chaos |
| `2026-12-06` | [borninconfiguration-general.toml](../config/borninconfiguration-general.toml) *(nuevo en el pack)* | `[General] ROTTEN_CONSUMPTION_ENABLED` | `true` → `false` | Ambos | Comer carne podrida ya no da *Rotten Stink* de Born in Chaos (Kannodi) |
| `2026-12-06` | [borninconfiguration-general.toml](../config/borninconfiguration-general.toml) | `[Weapons.Mobs."Fallen Chaos Knight"]`<br>`[Weapons.Mobs."Supreme Bonescaller"]`<br>`[Weapons.Mobs."Supreme Bonescaller Phase 2"]` | Fallen Chaos Knight vida `40` → `90`, daño `5` → `8`<br>Supreme Bonescaller vida `65` → `120`, daño `5` → `7`<br>Fase 2 vida `60` → `100`, daño `5` → `7` | Ambos | Minijefes de Born in Chaos acordes al árbol de skills (antes caían antes que un Zombie Bruiser de 60) |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-mobs/data/kannodi_mobs/functions/` | `big_orc_boss.mcfunction` (+ `load`/`loop`) | Big Orc Boss vida base `65` → `200` | Solo Server *(datapack global)* | El jefe orco era más débil que un minijefe; Orcz no tiene config de stats |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-mobs/data/kannodi_mobs/functions/` | `ender_dragon.mcfunction` | Ender Dragon vida base `200` → `450` | Solo Server *(datapack global)* | Pelea final más larga junto a los ataques de Ender Trigon |
| `2026-12-06` | [tallertrees-common.toml](../config/tallertrees-common.toml) | `treeHeight` | `2` → `4` | Solo Server | Árboles 2 bloques más altos (Kannodi). Actúa sobre `TrunkPlacer`: todos los árboles vanilla y de mods que lo usan, también los que crecen de brotes. Solo en chunks nuevos |
| `2026-12-06` | [punchingcats-server.json](../config/punchingcats-server.json) | `wolfLikeCats` | `false` → `true` | Ambos | Kung Fu Kitty (Kannodi): los gatos domesticados atacan como lobos: a quien ataca a su dueño, a lo que ataca su dueño y a quien les pega (mobs y también jugadores si el PvP lo permite). Nunca a creepers, ghasts, soportes de armadura ni mascotas del mismo dueño |
| `2026-12-06` | `config/fancymenu/` *(nuevo)*: [offlinecraft_title_screen.txt](../config/fancymenu/customization/offlinecraft_title_screen.txt) + `assets/offlinecraft_logo.png` + `customizablemenus.txt` + `options.txt` | Layout de la pantalla de título · `show_customization_overlay` · `show_welcome_screen` | Logo de Alpha Below → logo de Offlinecraft apilado · `true` → `false` · `true` → `false` | Solo Cliente | Menú principal según la propuesta de Kannodi: se ocultan el logo vanilla (que Alpha Below reemplaza por "MINECRAFT ALPHA BELOW") y su splash, y se dibuja `offlinecraft_logo.png` (OFFLINE arriba, CRAFT justo debajo; 254×107 de interfaz a 1920×1080 con escala 2, imagen 1016×428) centrado arriba con `auto_sizing`, que lo escala con el tamaño de la ventana para que no pise *Un jugador* en ventanas pequeñas; el splash amarillo va a la derecha de CRAFT, con la posición calculada en el layout (placeholders `calc`/`minnum`) para que siga al logo escalado y no tape OFFLINE. `customizablemenus.txt` activa FancyMenu solo en `TitleScreen`; en `options.txt` se apagan la barra de edición de FancyMenu y su pantalla de bienvenida (se puede volver a activar para editar el layout). Sustituye al resource pack `offlinecraft-logo` + *Resource Pack Overrides* probado antes el mismo día: vanilla dibuja el logo en una franja fija de 256×44 y no permitía el tamaño de la propuesta |
| `2026-12-06` | [plugins.json](../config/jade/plugins.json) | `minecraft.item_tooltip` | `true` → `false` | Solo Cliente | Jade (Kannodi): al mirar un objeto tirado en el suelo (armadura, espada…) ya no muestra sus stats ni descripción, que ocupaban media pantalla; solo queda el nombre y el mod |
| `2026-12-06` | `options.txt` *(local, fuera del pack; teclas en [assets/keybinds-kannodi.txt](../assets/keybinds-kannodi.txt))* | `key_key.crawlondemand.crawl`<br>`key_key.crawlondemand.toggle_crawl` | `Z` → `Alt izq.`<br>`Alt izq.` → sin asignar | Solo Cliente | Crawl on Demand trae 2 teclas: *Crawl* (mantener, por defecto `Z`) y *Toggle Crawl* (alternar, por defecto `Alt izq.`). Kannodi lo quiere en Alt y en modo mantener: se gatea solo mientras se pulsa. ⚠️ `Alt izq.` también lo usan *Relics* (lista de habilidades), *Nullnite's Echo* (habilidad del colgante) y *Create* (menú de herramienta y cinturón): se activan a la vez |
| `2026-12-06` | `options.txt` *(local, fuera del pack; teclas en [assets/keybinds-kannodi.txt](../assets/keybinds-kannodi.txt))* | `key_create.keyinfo.toolmenu`<br>`key_create.keyinfo.toolbelt`<br>`key_key.nullnite_echo.pendant_ability` | `Alt izq.` → `Y`<br>`Alt izq.` → `Y`<br>`Alt izq.` → `X` | Solo Cliente | Libera `Alt izq.` para gatear con Crawl on Demand (Kannodi). `H` estaba ocupada por el carcaj (`openquiver`), por eso el colgante va en `X`. ⚠️ `Y` también es el modificador de la barra de hechizos de *Iron's Spells* (`spell_bar_modifier`) y `X` el *Cargar barra* vanilla (solo creativo). *Relics* (`ability_list`) sigue en `Alt izq.` a la espera de decisión |
| `2026-12-06` | `options.txt` *(local, fuera del pack; teclas en [assets/keybinds-kannodi.txt](../assets/keybinds-kannodi.txt))* | `key_key.relics.ability_list` | `Alt izq.` → `P` | Solo Cliente | HUD de habilidades activas de *Relics* (Kannodi): se usa en momentos tranquilos (en casa), no en combate, así que va a una tecla apartada y libre. `Alt izq.` queda solo para gatear |
| `2026-12-06` | **Datapack** `moonlight-global-datapacks/kannodi-skills/` (8 `experience.json`) | `experience_per_level` de todos los árboles | **×1.1** (+10 %): Combat `720+300·level` → `1.1*(…)` · Mining 300…1300 → 330…1430 · Class/Weapon Skills `1.1*(…)` · Magic I 300…1720 → 330…1892 · **nuevos en el datapack** Magic II 3000…3100 → 3300…3410, School I 1000…10500 → 1100…11550, School II 2000…10200 → 2200…11220 | Solo Server *(datapack global)* | Progresión 10 % más lenta en todos los árboles (Kannodi). Magic II y School I/II se copiaron del jar de *Iron's Dynamic Skill Tree* solo para escalar sus valores (las fuentes de XP no cambian) |
| `2026-12-06` | [enhanced_bes.properties](../config/enhanced_bes.properties) | `render_enhanced_bells` | `true` → `false` | Solo Cliente | La campana se volvía invisible al tocarla (probando la raid, Kannodi). Choque de render: *Enhanced Block Entities* dibuja la campana como modelo estático y solo usa el renderizador animado mientras suena, y *Amendments* (`BellRendererMixin`, cadenas en campanas) modifica ese mismo renderizador. Con `false` vuelve el renderizador vanilla (el de Amendments) |
| `2026-12-07` | **Datapack** `moonlight-global-datapacks/offlinecraft-endrem/` | sala del portal de *Integrated Stronghold* | marcos vanilla → 12 marcos antiguos de *End Remastered* | Solo Server *(datapack global)* | La progresión de 12 ojos vuelve a la fortaleza nueva, sin marcos prerrellenados |
| `2026-12-07` | `mods/responsiveshields.pw.toml`<br>`mods/cut-through.pw.toml` *(Lote 10)* | +2 mods | 214 → **216** mods | Solo Server (`responsiveshields`, con `side = "both"` en pruebas)<br>Solo Cliente (`cut-through`) | Bloqueo instantáneo de escudo sin delay de 5 ticks y ataques a través de pasto/bloques sin colisión (Cut Through usa `Puzzles Lib` ya instalado) |
| `2026-12-07` | `mods/equipable-lanterns.pw.toml`<br>`mods/radiant-gear.pw.toml`<br>`resourcepacks/kannodi-luces/` | -2 mods + resource pack | 216 → **214** mods | Ambos / Solo Cliente | Quitados (Kannodi): se elimina el sistema de faroles equipables en cinturón (`Sodium Dynamic Lights` + `Sodium Options API` y `Curios API` se mantienen para el resto del pack) |
| `2026-12-07` | `mods/dynamiclantern.pw.toml` *(Lote 10)* | +1 mod | 214 → **215** mods | Ambos | Reemplazo para farol en cintura (CurseForge, `2.0.0-mc1.20.1`; deps `Curios API` y `Architectury` ya instaladas) |
| `2026-12-07` | [tallertrees-common.toml](../config/tallertrees-common.toml) | `treeHeight` | `4` → `3` | Solo Server | Ajuste de altura de árboles (Kannodi) |
| `2026-12-07` | `config/phantasm.json` | `obsidian_tower.beautify` | `false` → `true` | Ambos | Ya no está YUNG's Better End Island |
| `2026-12-07` | `mods/simply-tooltips.pw.toml` | `side` | `both` → `client` | Solo Cliente | El server no la necesita |
| `2026-12-07` | [docs/keybinds.md](./keybinds.md) *(nuevo)* + [keybinds-kannodi.txt](../assets/keybinds-kannodi.txt) | Lista de teclas<br>`key_create.keyinfo.toolmenu` / `toolbelt` | —<br>`Y` → `,` / `Y` → sin asignar | Solo Cliente | Lista completa de las 200 teclas del pack (91 asignadas con lo que hacen, teclas compartidas y 109 sin asignar), sacada del `options.txt` de Kannodi. El archivo de teclas se iguala a lo que Kannodi cambió en el juego para Create *(hoy 197 teclas: 90/107, tras quitar Nyf's Quivers)* |
| `2026-12-07` | `mods/nyfs-quivers.pw.toml`<br>`config/nyfsquiver-{client,common}.toml`<br>`keys.nyfsquiver.*` en [keybinds-kannodi.txt](../assets/keybinds-kannodi.txt) | −1 mod + 2 configs + 3 teclas | 215 → **214** mods | Ambos / Solo Cliente | Quitado *Nyf's Quivers* (Kannodi): *Archers* ya trae su propio carcaj (`data/archers/tags/items/quivers.json`, `QuiverCurioItem`), así que era redundante. `H` queda libre |
| `2026-12-07` | **Datapack** [moonlight-global-datapacks/kannodi-effects/](../moonlight-global-datapacks/kannodi-effects/) *(nuevo)* | `#minecraft:tick` | — → `effect clear @s born_in_chaos_v1:rotten_smell` | Solo Server *(datapack global)* | *Born In Configuration* solo permite desactivar el efecto al comer carne podrida; el de los golpes (Decaying Zombie, Swarmer, Zombie Fisherman) está en código. Se limpia cada tick (ventana <1 tick): no tickea ni spawnea moscas/peces cadáver |
| `2026-12-07` | [mods/stardew-fishing.pw.toml](../mods/stardew-fishing.pw.toml) *(nuevo)* | +1 mod | 214 → **215** mods | Ambos | Lote 11 (Kannodi): *Stardew Fishing* `3.9` (CurseForge, sin deps) añade un minijuego de pesca estilo *Stardew Valley* (barra de progreso y peces con comportamiento). Prepara el terreno para el buff de pesca/loot que se investigará después |
| `2026-12-07` | **Datapack** [moonlight-global-datapacks/kannodi-fishing/](../moonlight-global-datapacks/kannodi-fishing/) *(nuevo)* | `minecraft:gameplay/fishing` | pool custom `kannodi_fishing:fishing/custom_treasure` (`weight` 5, solo agua abierta) | Solo Server *(datapack global)* | Crea una pool de tesoros de pesca propia y editable para añadir tesoros personalizados sin tocar código; conserva peces/basura/tesoro vanilla |
| `2026-12-07` | [mods/cult-of-azazel.pw.toml](../mods/cult-of-azazel.pw.toml)<br>[mods/entropy-lib.pw.toml](../mods/entropy-lib.pw.toml)<br>[mods/vzlinglib.pw.toml](../mods/vzlinglib.pw.toml)<br>[mods/hadean-breathe.pw.toml](../mods/hadean-breathe.pw.toml)<br>[mods/wrath-of-paimon.pw.toml](../mods/wrath-of-paimon.pw.toml)<br>[mods/devourer-of-gods.pw.toml](../mods/devourer-of-gods.pw.toml) *(nuevos)* | +6 mods | 215 → **221** mods | Ambos | Lote 12 (Kannodi): *Cult of Azazel* `1.1.4.12` (CF), *Entropy Lib/Cosmic Entropy* `0.0.2` (CF), *VzlingLib* `0.98.8` (Modrinth), *Hadean Breathe* `0.25.7` (CF), *Cult of Azazel: Wrath of Paimon* `0.0.3` (CF) y *Devourer of Gods* `1.2.0` (CF). Cadena de dependencias obligatorias resuelta (Wrath of Paimon → GeckoLib 4.8.6 + Cult of Azazel + Cosmic Entropy; Hadean Breathe → VzlingLib). DoG requiere GeckoLib `[4.8,5.0)` y Cloth Config opcional; se excluyeron sus 5 entidades en `config/entityculling.json` |
| `2026-12-07` | [mods/hedges-bestiary.pw.toml](../mods/hedges-bestiary.pw.toml)<br>[mods/spectacular-mobs-of-peligro.pw.toml](../mods/spectacular-mobs-of-peligro.pw.toml)<br>[mods/deluxe-lib.pw.toml](../mods/deluxe-lib.pw.toml) *(nuevos)* | +3 mods | 221 → **224** mods | Ambos | Lote 13 (Kannodi): *Hedge's Bestiary* `1.1.6` (CF), *Spectacular Mobs of Peligoro Legacy* `1.0.2` (CF) y su librería *Deluxe_Lib* `1.0.3` (CF). SMOP requiere `deluxelib [1.0.3,1.1)`. Teclas nuevas: `key.hedges_bestiary.mountSpecialKey`, `key.smop.{descend,open_inventory,toggle_hitboxes}` |
| `2026-12-07` | [mods/cosmetic-armor-reworked.pw.toml](../mods/cosmetic-armor-reworked.pw.toml) *(nuevo)* | +1 mod | 224 → **225** mods | Ambos | Lote 13 (Kannodi): *Cosmetic Armor Reworked* `1.20.1-v1a` (CurseForge). Dos sets de armadura (visual + funcional) y armadura oculta en la skin. Sin dependencias. Tecla `cos.key.opencosarmorinventory` |
| `2026-12-07` | [mods/ghost-villager.pw.toml](../mods/ghost-villager.pw.toml) *(nuevo)* | +1 mod | 225 → **226** mods | Ambos | Lote 13 (Kannodi): *Ghost Villager* `1.0.0` (CurseForge). Aldeano fantasma. Requiere `architectury [9.2.14,)` (pack tiene 9.2.14) |

---

## Datapacks globales (`moonlight-global-datapacks/`)

Los cambios que necesitan datapack viven en [`moonlight-global-datapacks/`](../moonlight-global-datapacks) del repo. **No hay que copiarlos a `world/datapacks/`**: `Moonlight Lib` los carga solos en cada mundo (`global_datapacks_folder = "moonlight-global-datapacks"` en `config/moonlight-common.toml`). Arranque verificado en mundo nuevo: aparecen como `file/kannodi-gliders` y `file/kannodi-skills` en `/datapack list`.

- **Cómo llegan:** la carpeta es parte del pack, así que packwiz la instala en el cliente (sirve para singleplayer) y en el servidor dedicado (`-s server`) sin pasos manuales.
- **Para editarlos:** cambia el archivo dentro de `moonlight-global-datapacks/<datapack>/data/…`, documenta la fila en la tabla de arriba, regenera el índice (`python scripts/refresh-index.py`) y prueba con `/reload` o reiniciando el mundo.
- **Lado:** la lógica (recetas y árboles de skills) la aplica el **servidor**. En la tabla figuran como *Solo Server (datapack global)* aunque el archivo también se descargue en los clientes.

| Datapack | Contenido | `pack_format` |
| :--- | :--- | :--- |
| `kannodi-gliders` | Recetas de gliders sin papel reforzado + recetas de papel reforzado desactivadas (`data/vc_gliders/recipes/`) | `15` (1.20.1) |
| `kannodi-skills` | Balance de árboles de Pufferfish's Skills: Combat y Mining (`data/puffish_skills/`), Magic I (`data/irons_skills/`), Class Skills y Weapon Skills (`data/skill_tree_rpgs/`). Reemplaza los archivos completos de cada categoría | `15` (1.20.1) |
| `kannodi-mobs` | Balance de vida de jefes cuyos stats están fijos en código: Ender Dragon → 450 y Big Orc Boss de Orcz → 200 (`data/kannodi_mobs/functions/`, función `load` + bucle cada 10 ticks) | `15` (1.20.1) |
| `kannodi-fishing` | Pool de tesoros de pesca propia: `data/minecraft/loot_tables/gameplay/fishing.json` añade `kannodi_fishing:fishing/custom_treasure` (`weight` 5, solo agua abierta); los tesoros se editan en `data/kannodi_fishing/loot_tables/fishing/custom_treasure.json` | `15` (1.20.1) |

> ⚠️ En un mundo donde ya se jugó, los jugadores conservan su XP y nodos al cambiar `kannodi-skills`; los niveles se recalculan con la curva nueva. Lo ideal es dejar el balance cerrado antes de abrir el server.

---

## Mods añadidos

| Fecha | Mod (`.pw.toml`) | Versión | Fuente | Lado | Motivo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `2026-12-06` | Integrated Villages (`mods/integrated-villages.pw.toml`) | `1.4.0+1.20.1-forge` | Modrinth | Solo Server | Aldeas más detalladas, integradas con Create y Supplementaries; se suman a las de CTOV |
| `2026-12-06` | Raids: Enhanced (`mods/raidsenhanced.pw.toml`) + FDLib (`mods/fdlib.pw.toml`) | `1.0.2` + `1.0.9` | Modrinth | Ambos | Minijefes en las raids |
| `2026-12-06` | Born in Chaos (`mods/borninchaos.pw.toml`) | `1.7.5` | Modrinth | Ambos | Mobs hostiles y eventos nuevos |
| `2026-12-06` | Born In Configuration (`mods/born-in-configuration.pw.toml`) | `4.0` | CurseForge | Ambos | Configuración ampliada de Born in Chaos |
| `2026-12-06` | Ender Trigon (`mods/ender-trigon.pw.toml`) | `1.20.1-1.1` | Modrinth | Ambos | Pelea del Ender Dragon más difícil (3 cabezas, ataques nuevos); revisado en el jar: trae `CrackersLib 0.3.2.1` embebida (JarJar), sin otras deps. Mixins sobre el dragón sin choque: ModernFix inyecta en `render`/`aiStep` y Trigon solo reemplaza la geometría del modelo y empuje/montura; Phantasm y Amendments tocan `DragonFireball` sin `@Overwrite`. YUNG's Better End Island lo declara totalmente compatible |
| `2026-12-06` | FancyMenu (`mods/fancymenu.pw.toml`) + Konkrete (`mods/konkrete.pw.toml`) + Melody (`mods/melody.pw.toml`) | `3.11.1` + `1.8.0` + `1.0.3` | Modrinth | Solo Cliente | Menú principal con el logo de Offlinecraft en grande. Revisado en el jar: FancyMenu exige `Konkrete` y `Melody` (opcionales no instalados: `rinku`, `watermedia`, `drippyloadingscreen`); en el servidor no hace falta. packwiz los marcó `both` por el valor `client_only_server_optional`/`unknown` de Modrinth y se corrigieron a `client` |
| `2026-12-06` | Crawl on Demand (`mods/crawl-on-demand.pw.toml`) | `1.3.0` | Modrinth | Ambos | Gatear a voluntad (Kannodi). Revisado en el jar: sin dependencias (solo Forge `[46.0.1,48)`), sincroniza la postura con un paquete de red, por eso va en ambos lados. Config en `config/crawlondemand.json` (`onlyAllowCrawlingOnGround`, `hideNameTagsWhileCrawling`, por defecto) |
| `2026-12-06` | Sodium Dynamic Lights (`mods/sodium-dynamic-lights.pw.toml`) + Sodium Options API (`mods/sodium-options-api.pw.toml`) | `1.0.10` + `1.0.10` | Modrinth | Solo Cliente | Luz dinámica (antorchas, faroles en mano o en el suelo; se instaló para Immersive Lanterns, que luego se quitó). Funcionan sobre *Embeddium*; Sodium Options API añade su página de opciones en Vídeo. Sin otro mod de luz dinámica en el pack |
| `2026-12-06` | Vanilla+ Tools (`mods/vanilla-tools.pw.toml`) | `1.20-1.0.4` | CurseForge *(se descarga solo)* | Ambos | Martillos y excavadoras de estilo vanilla que pican en 3×3 (Kannodi). Revisado en el jar: sin dependencias (solo Forge); no usa luz dinámica |
| `2026-12-06` | Skin Restorer (`mods/skinrestorer.pw.toml`) | `2.11.1+1.20-forge` | Modrinth | Solo Server *(en `scripts/server-only-mods.txt`)* | Skins en el servidor offline (Kannodi): `/skin set <nombre o URL>`. Revisado en el jar: sin dependencias; el cliente no lo necesita |
| `2026-12-06` | Immersive Melodies (`mods/immersive-melodies.pw.toml`) | `0.8.6+1.20.1` | Modrinth | Ambos | Instrumentos (laúd, flauta, piano…) para tocar melodías, también importadas de MIDI (Kannodi). Revisado en el jar: sin dependencias (solo Forge) |
| `2026-12-06` | P.E.K.K.A. Craft (`mods/pk-craft.pw.toml`) | `1.1-1.20.1` | CurseForge | Ambos | Mini P.E.K.K.A. invocable como compañero, al estilo de los gólems (Kannodi). Dependencia `GeckoLib` (ya instalada, 4.8.6; el jar no la declara en `mods.toml` pero usa sus clases). `packwiz` intentó reemplazar el `geckolib.pw.toml` de Modrinth por el de CurseForge; se restauró el original |
| `2026-12-06` | Equipable Lanterns (`mods/equipable-lanterns.pw.toml`) + Radiant Gear (`mods/radiant-gear.pw.toml`) + resource pack `resourcepacks/kannodi-luces/` | `1.0.0` + `2.2.0+1.20.1` | Modrinth | Ambos + Solo Cliente *(Radiant Gear y el pack)* | Farol en el cinturón que alumbra siempre (Kannodi), sustituto de Immersive Lanterns sin `TxniLib`. Equipable Lanterns añade *Belt Lantern* y *Belt Soul Lantern* para el slot `belt` de Curios (con modelo visible; MCreator, sin deps obligatorias). Radiant Gear (dep: `Curios`) hace que lo equipado en Curios dé luz con `Sodium Dynamic Lights` (módulo `SDLModule` en el jar). Como el farol de cinturón no es un bloque, SDL no sabe su luz: el resource pack `kannodi-luces` define `belt_lantern` = 15 y `belt_soul_lantern` = 10 (`assets/equipablelanterns/dynamiclights/item/`). Hay que **activarlo** en *Opciones → Paquetes de recursos* (en el DEV ya activo en `options.txt`) |
| `2026-12-06` | Croptopia (`mods/croptopia.pw.toml`) + EpheroLib (`mods/epherolib.pw.toml`) + Croptopia Delight (`mods/croptopia-delight.pw.toml`) | `4.0.1` + `1.2.0` + `2.0.0` | CurseForge | Ambos | Cultivos, frutas y comidas nuevas, integradas con Farmer's Delight (Kannodi, instalados desde Prism). Revisado en el jar: Croptopia pide `epherolib`; Croptopia Delight pide `croptopia` + `farmersdelight` ✅ |
| `2026-12-06` | Small Ships (`mods/small-ships.pw.toml`) | `2.0.2` | Modrinth | Ambos | Barcos pequeños con velas y cañones (Kannodi). Sin dependencias |
| `2026-12-06` | Towns and Towers (`mods/towns-and-towers.pw.toml`) + Cristel Lib (`mods/cristel-lib.pw.toml`) | `1.12` + `1.1.6` | Modrinth | Solo Server *(en `scripts/server-only-mods.txt`)* | Pueblos y torres de saqueadores nuevos (Kannodi). T&T pide `cristellib` ✅ |
| `2026-12-06` | Dungeons and Taverns (`mods/dungeons-and-taverns.pw.toml`) | `3.0.3.f` | Modrinth | Solo Server *(en `scripts/server-only-mods.txt`)* | Mazmorras, tabernas y otras estructuras (datapack empaquetado como mod, Kannodi). Sin dependencias |
| `2026-12-06` | Integrated Stronghold (`mods/integrated-stronghold.pw.toml`) | `1.1.1+1.20.1` | Modrinth | Solo Server *(en `scripts/server-only-mods.txt`)* | Fortaleza del End rediseñada (Kannodi), sustituye a YUNG's Better Strongholds. Deps: `Integrated API`, `Create`, `Supplementaries`, `Quark`, `Zeta` ✅ (todas ya instaladas) |
| `2026-12-06` | Ragdollified (`mods/ragdollified.pw.toml`) | `1.1.1-hotfix-RELEASE` | Modrinth | Ambos | Los mobs y jugadores caen como muñecos de trapo (física) al morir (Kannodi). Revisado en el jar: sin dependencias obligatorias (pide Forge ≥ 47.4.0 ✅; `Curios` opcional ✅). En Modrinth es obligatorio en cliente y opcional en server; va en ambos |
| `2026-12-07` | Immersive Pillagers (`mods/immersive-pillagers.pw.toml`) | `0.1.6` | CurseForge | Ambos | Saqueadores con asedios y estructuras. Deps: `immersive_aircraft [1.4.1,)`, `immersive_melodies [0,)` |
| `2026-12-07` | Better Blood Overlay (`mods/better-blood-overlay.pw.toml`) | `3.0.1` | CurseForge | Solo Cliente | Overlay de sangre. Solo cliente; sin deps |
| `2026-12-07` | Psycho Villagers (`mods/psycho-villagers.pw.toml`) | `0.8.4` | CurseForge | Ambos | Aldeanos hostiles. Dep: `mca [7.0,)` |
| `2026-12-07` | Villager Names (`mods/villager-names.pw.toml`) | `9.0` | CurseForge | Ambos | Nombres de aldeanos; lista en `config/serilum/villagernames/customnames.txt`. Dep: `collective [8.84,)` |
| `2026-12-07` | Luxium (`mods/luxium.pw.toml`) | `2.8.6-pre-alpha` | CurseForge | Solo Cliente | Iluminacion dinamica sin shaders. Deps: `embeddium [0.3.31,0.4)` (0.3.31), `forge [47.1.3,)` |
| `2026-12-07` | Immersive Aircraft (`mods/immersive-aircraft.pw.toml`) | `1.5.0` | CurseForge | Ambos | Biplanos, zeppelines y aeronaves. Dep: `ad_astra [1.15.6,)` |
| `2026-12-07` | MCA Reborn (`mods/minecraft-comes-alive.pw.toml`) | `7.7.3+1.20.1` | Modrinth | Ambos | Rehace aldeanos (relaciones, familias, misiones). Dep. obligatoria de Psycho Villagers; contenido grande |
| `2026-12-07` | Ad Astra (`mods/ad-astra.pw.toml`) | `1.15.21` | Modrinth | Ambos | Dimensiones espaciales (Luna, Marte...). Deps: `resourcefullib`, `resourcefulconfig`, `botarium` |
| `2026-12-07` | Botarium (`mods/botarium.pw.toml`) | `2.3.4` | Modrinth | Ambos | Libreria de Ad Astra (energia, fluidos, multibloques). Deps: `resourcefullib`, `resourcefulconfig` |
| `2026-12-07` | Collective (`mods/collective.pw.toml`) | `8.88` | CurseForge | Ambos | Libreria compartida de Serilum. Dep: `forge` |
| `2026-12-07` | Ixeris (`mods/ixeris.pw.toml`) | `4.6.11+1.20.1-forge` | Modrinth | Solo Cliente | Optimizacion de renderizado multihilo (cliente obligatorio; server no soportado). Sin deps |
| `2026-12-07` | Streams Reflowing (`mods/streams-reflowing.pw.toml`) | `2.17.5` | CurseForge | Ambos | Rios y arroyos con corriente en cualquier terreno (worldgen). Sin deps |

### Mods eliminados

| Fecha | Mod (`.pw.toml`) | Versión | Lado | Motivo |
| :--- | :--- | :--- | :--- | :--- |
| `2026-12-07` | Oculus (`mods/oculus.pw.toml`) | `1.8.0` | Solo Cliente | Eliminado (Kannodi) para arrancar el cliente sin Oculus: el 2026-12-07 cerro con crash nativo `EXCEPTION_ACCESS_VIOLATION` en `nvoglv64.dll` (Render thread). Se borro tambien el jar |
| `2026-12-07` | Colorwheel (`mods/colorwheel.pw.toml`) | `1.3.3+mc1.20.1` | Solo Cliente | Eliminado porque su dependencia obligatoria era Oculus (`oculus [1.7.0,)`); sin Oculus el juego no arrancaria. Se borro el jar |
| `2026-12-06` | Loot Beams: Refork (`mods/loot-beams-refork.pw.toml`) + `config/lootbeams/` | `forge-1.20.1-3.4.7` | Solo Cliente | Crash al ver en el suelo un arma de Simply Swords: `NoSuchMethodError`: el módulo `SimpleSwordCompatModule` de Loot Beams llama a `HelperMethods.getStyle(String)`, que no existe en Simply Swords 1.70.2, al renderizar en el suelo un ítem de Simply Swords (`crash-2026-12-06_15.17.39-client.txt`) |
| `2026-12-06` | Nirvana Library (`mods/nirvana-library.pw.toml`) | `forge-1.20.1-2.2.0` | Solo Cliente | Librería que solo usaba Loot Beams |
| `2026-12-06` | Common Network (`mods/common-network.pw.toml`) | `1.0.6-1.20.1` | Solo Cliente | Dependencia de Nirvana Library, sin otros usuarios |
| `2026-12-06` | Alpha Below (`mods/alpha-below.pw.toml`) + `config/alpha_below.json` | `1.0.3-forge` | Ambos | Quitado (Kannodi). Se borró también su parte del datapack `kannodi-mobs` (`functions/fog/alpha_below.mcfunction`, `predicates/in_alpha_below.json` y `fog_alpha_below_chance.json`, línea en `load.mcfunction`) y la dimensión `dimensions/alpha_below` del mundo de pruebas. Su dependencia `Architectury` se queda (la usan 6 mods más). El logo de Offlinecraft (FancyMenu) sigue igual |
| `2026-12-06` | Toni's Immersive Lanterns (`mods/immersive-lanterns.pw.toml`) + TxniLib (`mods/txnilib.pw.toml`) + `config/immersivelanterns-client.toml` | `1.0.6` + `1.0.24` | Ambos | Quitados (Kannodi): `TxniLib` es obligatoria en ambos lados y embebe `Forgified Fabric API 0.92.2` (Jar-in-Jar), que en el server dedicado cargaría Fabric API; es el mismo motivo por el que ya se había quitado junto a `Redirected`. Se buscan alternativas para el farol en el cinturón. `Sodium Dynamic Lights` + `Sodium Options API` (solo cliente) se quedan |
| `2026-12-06` | YUNG's Better Strongholds (`mods/yungs-better-strongholds.pw.toml`) + YUNG's Better End Island (`mods/yungs-better-end-island.pw.toml`) | `4.0.3` + `2.0.6` | Solo Server | Quitados por Kannodi desde Prism: Better Strongholds lo sustituye `Integrated Stronghold`. `YUNG's API` se queda (la usan los demás YUNG's) |
| `2026-12-06` | Loot Beams: Relooted! (`mods/loot-beams.pw.toml`) + `config/lootbeams-client.toml` | `1.20.1-1.2.6` | Solo Cliente | Quitado (Kannodi): no gustó la implementación del haz. Se revirtió también `minecraft:item` en `entityWhitelist` de Entity Culling (solo servía para ver el haz). No tenía dependencias. El pack queda sin mod de haces de botín |

> Se probó `Loot Beams: Relooted! 1.2.6` como reemplazo y también se quitó (ver fila de arriba): el pack no tiene mod de haces de botín.

> Compatibilidad revisada antes de instalar (dependencias leídas del `mods.toml` de cada jar) — detalle en [mods.md §15](./mods.md). Pruebas pendientes en [TODO.md](./TODO.md) §2.

---

## Detalle por categoría

### 0. Gliders (Gliders 1.2.0) — recetas *(datapack `kannodi-gliders`)*

**Receta nueva (igual forma para los 5 tiers):**
```
[M][L][M]   M = material del tier · L = cuero
[S][W][S]   S = hilo · W = palo
[W][O][W]   O = pluma
```

| Glider | Material (M) | Antes | Ahora | Durabilidad *(del mod)* |
| :--- | :--- | :--- | :--- | :--- |
| Básico (`paraglider_wood`) | Papel | 15 cuero + 12 papel | 2 papel + 1 cuero | 50 |
| Hierro | Lingote de hierro | 24 hierro + 15 cuero + 12 papel | 2 hierro + 1 cuero | 100 |
| Oro | Lingote de oro | 24 oro + 15 cuero + 12 papel | 2 oro + 1 cuero | 200 |
| Diamante | Diamante | 24 diamantes + 15 cuero + 12 papel | 2 diamantes + 1 cuero | 300 |
| Netherite | Netherite scrap | 24 scrap + 15 cuero + 12 papel | 2 scrap + 1 cuero | 500 |

*(Todos llevan además 2 hilos, 4 palos y 1 pluma.)*

**Papel reforzado:** sus 5 recetas (`reinforced_paper`, `_iron`, `_gold`, `_diamond`, `_netherite`) quedan **desactivadas** con la condición `forge:false` (desaparecen del crafteo y de JEI). Las mejoras de cobre y Nether no se tocaron.

**Reparación — ⚠️ pendiente:** el mod fija por código (`GliderItem.isValidRepairItem`) que cada glider se repara en el yunque **con su papel reforzado**, no con el material. Eso **no se puede cambiar con datapack**. Mientras tanto, la única reparación disponible es la vanilla: **juntar dos gliders iguales en el yunque** (o la piedra de afilar). Reparar con el material del tier requiere KubeJS o un mini-mod (mismo bloque de trabajo que el slot de Curios).

**Estado:** ✅ **Cerrado por ahora** (decisión de Kannodi, 2026-12-06): las recetas quedan así. Cambiar la forma de reparar (con el material del tier) se verá más adelante.

**¿Netherite inmune al fuego?** ❌ No. El glider de netherite **no** tiene la propiedad de resistencia al fuego (no llama a `fireResistant()`): tirado en lava o fuego se quema como cualquier ítem. Lo único relacionado con el Nether es la **mejora Nether** (`nether_upgrade`), que activa una lógica especial al planear en el Nether.

### 0.2 Skill trees — Combat y Mining *(datapack `kannodi-skills`, revisión nodo por nodo)*

**Combat** (Default Skill Trees 1.1) — XP por kill sin cambios: orbes + vida máx. / 20 (zombie ≈ 6 XP), antifarmeo 15 kills/chunk cada 5 min.

| Nivel | Antes (XP / zombies) | Ahora (XP / zombies) | Acumulado ahora |
| :--- | :--- | :--- | :--- |
| 1 | 10 / 2 | 720 / 120 | 720 / 120 |
| 2 | 11 / 2 | 1.020 / 170 | 1.740 / 290 |
| 3 | 13 / 2 | 1.320 / 220 | 3.060 / 510 |
| 4 | 15 / 3 | 1.620 / 270 | 4.680 / 780 |
| 5 | 17 / 3 | 1.920 / 320 | 6.600 / 1.100 |
| 6 | 20 / 3 | 2.220 / 370 | 8.820 / 1.470 |
| 7 | 23 / 4 | 2.520 / 420 | 11.340 / 1.890 |
| 8 | 26 / 4 | 2.820 / 470 | 14.160 / 2.360 |
| 9 | 30 / 5 | 3.120 / 520 | 17.280 / 2.880 |
| 10 | 33 / 6 | 3.420 / 570 | 20.700 / 3.450 |

- Fórmula: `720 + 300 * level` (sigue sumando +50 zombies por nivel después del 10, sin tope de nivel).
**Valores de los nodos de Combat** (`definitions.json` + `skills.json`; títulos de los nodos actualizados al valor nuevo):

| Nodo | Nodos | Antes | Ahora |
| :--- | :--- | :--- | :--- |
| Vida (`generic.max_health`) | 18 | +2 (1 corazón) | **+1 (medio corazón)** |
| Resistencia | 25 | +1 % | **+0.5 %** |
| Daño cuerpo a cuerpo | 25 | +3 % | **+1 %** |
| Daño a distancia | 25 | +3 % | **+1 %** |
| Velocidad de ataque | 10 | +5 % | **+1 %** |
| Velocidad de movimiento | 10 | +5 % | **+1 %** |
| Curación (Healing) | 7 | +5 % | **+2.5 %** |
| Salto (Jump) | 10 | +5 % | **Eliminados → convertidos en nodos de Stamina** |
| Stamina | 10 + 10 = **20** | +5 % | **+1.5 %** |
| Suerte (Luck) | 8 | +0.25 | +0.25 *(sin cambios)* |

- ⏳ Pendiente en Combat: decidir si poner nivel máximo / `spent_points_limit`.

**Mining** (Default Skill Trees 1.1) — XP por bloque sin cambios (piedra 1, deepslate 2, mena 10, mena deepslate 12; Silk Touch 0).

- XP por nivel: **300 inicial, +50 por nivel** → `300, 350, 400 … 1300` (21 niveles, igual tope que antes). Nivel 10 = 5.250 XP acumulada (antes 2.500); los 21 niveles = 16.800 XP (antes 8.250).
- Nodos de velocidad de minado (69): `+3 %` → **`+1 %`**.
- Títulos de los nodos actualizados: "+1% Mining Speed" y "+0.5 Fortune" (antes mostraban "+3%" y "+0.1" aunque el valor ya era el nuevo).
- Nodos de fortuna (16): `+0.1` → **`+0.5`** ⚠️ es 5 veces más fuerte que antes; verificar en juego que no rompa la economía de menas.

**Magic I** (Iron's Spells Dynamic Skill Trees 1.1.0) — XP por hechizo sin cambios: rareza (1/3/5/7/10) + nivel del hechizo + maná/10, ×1.5 si es Eldritch; sin antifarmeo.

- Niveles 1–8: `250` → **`300`** XP cada uno. Del 9 al 50 igual que antes (`300, 335, 370 … 1720`).
- Nivel 10: 2.635 → **3.035 XP**. Los 50 niveles: 44.720 → 45.120 XP.
- Valores por nodo (Max Mana +5/10/15, Spell Power/Resist/CDR +1/2/3 %, Mana Regen +0.02): ✅ **se dejan como están** (decisión de Kannodi: tras bajar Combat, Magic I queda equilibrada).

**Class Skills** (Skill Tree RPG Series 1.6.2) — XP por kill: orbes + vida máx. / 40 (zombie ≈ 5.5 XP), antifarmeo 15 kills/chunk cada 5 min; 1 clase de 8, **13 puntos gastables**.

- XP compartida con el equipo (`team_sharing`, 200 bloques): **eliminada** → cada jugador sube solo con sus kills.
- Base de la curva `100` → **`155`** (todos los niveles +55 XP): `min((level * 12) ^ 1.6 + 155, 20000)`.

| Nivel | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| XP del nivel | 155 | 208 | 317 | 464 | 645 | 855 | 1.092 | 1.354 | 1.640 | 1.948 | 2.277 | 2.626 | 2.995 |
| Zombies acumulados | 28 | 66 | 124 | 208 | 325 | 481 | 679 | 925 | 1.224 | 1.578 | 1.992 | 2.469 | 3.014 |

- 13 puntos completos: 15.860 → **16.575 XP** (~3.014 zombies).
**Weapon Skills** (Skill Tree RPG Series 1.6.2) — XP compartida con el equipo (`team_sharing`, 200 bloques): **eliminada** → XP individual. Curva sin cambios: `min((level * 10) ^ 1.6 + 100, 20000)`, 6 puntos gastables.

**Ramas ocultas** (se desbloquean en cadena, sin cambios por ahora): Magic I (nodo "+0.03 Spell Power") → **Primary School** (14 niv., 1.000→10.500 XP/nivel) → nodo "Unlock Secondary School" → **Secondary School** (15 niv., 2.000→10.200) → nodo "Unlock Magic II" (2 pts) → **Magic II** (17 niv., ~3.000 fijo).

### 0.3 Majrusz's Progressive Difficulty 1.9.10 — `config/majruszsdifficulty.json`

**Qué es:** dificultad por etapas (inspirada en Terraria). Normal desde el inicio → **Expert** al entrar a cualquier otra dimensión (`{regex}.*`) → **Master** al matar al Ender Dragon. Por etapa: mobs +15/+30 % vida y +10/+20 % daño, spawn ×1.1/×1.2, doble botín 5/10 %, XP +20/40 %, sangrado nivel I/II/III, mobs especiales (Tank, Illusioner, Cerberus), grupos con líder, Undead Army (25 kills la primera vez, luego 100; 6 oleadas con jefes Tank, Cerberus y Giant). Archivo JSON sin comentarios; va en el **server**. Los valores originales están en la columna *Antes* de la tabla de cambios.

**Cambios aplicados:**

| Ajuste | Antes | Ahora |
| :--- | :--- | :--- |
| Dificultad por jugador (`is_per_player_difficulty_enabled`) | `false` (global: el primero en cruzar un portal pone a todos en Expert) | **`true`** (cada jugador avanza su etapa) |
| Luna de Sangre (`blood_moon`) | desactivada (6.66 % por noche si se activaba) | **activada, 1 % por noche** (spawns ×2, penalización CRD +0.5, sin cambios) |
| Duración del sangrado (Normal / Expert / Master) | 24 s (nivel I / II / III) | **4 s** (mismos niveles I / II / III) |
| Sangrado por flechas | 33.3 % | **6 %** |
| Sangrado por mordiscos | 50 % | **10 %** |
| Sangrado por cactus | 50 % | **10 %** |
| Sangrado por armas y herramientas | tridente 30 %, espadas 30 %, hachas 26 %, picos/tijeras 22 %, palas 18 %, azadas 14 % | **10 % todas** (bonus por nivel de Sharpness/Impaling 4 %→2 %, Smite/Bane 2 %→1 %) |
| Mobs afectados (`other_applicable_mobs`) | jugador, aldeano | **solo jugador** |
| Inmunes (`immune_mobs`) | caballo zombi, caballo esqueleto | + **lobo, gato, loro, caballo, burro, mula, llama, llama de comerciante, camello, aldeano, comerciante errante** |

> **Sangrado entre jugadores (PvP):** ✅ decisión de Kannodi: **PvP sigue activo** y el sangrado se compensa bajando las probabilidades. No se puede desactivar solo para PvP. El mod no tiene opción para eso (revisado config y código de `BleedingConfig`): decide por la fuente (flecha, mordisco, cactus, arma) y no por quién ataca. Alternativas: `pvp=false` en `server.properties` (sin PvP no hay sangrado entre jugadores), quitar `minecraft:player` de `other_applicable_mobs` (los jugadores dejan de sangrar por todo, incluidos mobs) o KubeJS / mini-mod.
>
> Nota: la inmunidad es por especie (Minecraft no distingue domesticados de salvajes): un lobo salvaje tampoco sangra. La armadura sigue reduciendo la probabilidad (`chance_multiplier_per_armor` sin cambios).

- ⏳ Pendiente: revisar disparador de Expert (`{regex}.*` = cualquier dimensión, incluida la de Deeper and Darker), bonos por etapa, Undead Army y acumulación con los 5 mods de raids.

### 0.4 Raids y Undead Army — más difíciles y variadas *(2026-12-06)*

**Objetivo (Kannodi):** raids más difíciles y con algo distinto en cada oleada.

| Sistema | Archivo | Cambio |
| :--- | :--- | :--- |
| Raided | `config/raided-common.toml` | Sus 5 illagers (Inquisitor, Incinerator, Savager, Necromancer, Electromancer) reparten apariciones desde la oleada 1–2 y crecen hacia la 7 (ver tabla de arriba). El índice de cada lista es el número de oleada; el `0` no se usa |
| Illager Invasion | `config/illagerinvasion-server.toml` | `Invoker` activado en raids (antes era el único desactivado) |
| Majrusz — Undead Army | `config/majruszsdifficulty.json` | 2–3 mobs no muertos de Born in Chaos por oleada, de más débiles (Decaying Zombie) a minijefes (Fallen Chaos Knight, Supreme Bonescaller en la ola 6) |

**Sin cambiar (ya activos):** Illusioner e Iceologer de Friends & Foes en raids; asedios de It Takes A Pillage. **Fijo por código:** las oleadas vanilla y en qué oleada salen los minijefes de Raids: Enhanced (Drill 2 · Golem 3 · Zapper 4 · Blimp 5+).

**Missioner de Born in Chaos:** ya entra en raids por defecto (`MISSIONER_RAID_ENABLED = true` en `config/borninconfiguration-general.toml`, verificado tras el primer arranque). **Pendiente:** la config de Raids: Enhanced (`raidDrill.minRaidersSpawn` / `maxRaidersSpawn`) se genera al cargar un mundo.

> ⚠️ Probar una raid en Difícil (7 oleadas + Bad Omen alto) y una Undead Army completa: confirmar que Majrusz acepta los mobs de Born in Chaos sin `equipment` y que la suma de 6 mods de raids no se vuelve imposible.

### 0.1 Combat Roll 1.3.3 — inmunidad al rodar

**Archivo:** `config/combatroll/server.json5` (lo lee el servidor; en el hosting va en su `config/combatroll/`).

- `invulnerable_ticks_upon_roll`: `0` → **`12`** ticks = **0.6 s** de invulnerabilidad desde que empieza el roll (20 ticks = 1 s). Antes el roll no daba ninguna inmunidad.
- Referencia: el roll dura `roll_duration = 8` ticks (0.4 s), así que la inmunidad cubre todo el roll y **0.2 s extra** al terminarlo.
- Sin tocar: `roll_cooldown = 4.0` s, `food_level_required = 6`, `exhaust_on_roll = 0.1`, sin roll en el aire, sin roll con el arma en cooldown. Encantamientos (`enchantments.json`): Longfooted (distancia, máx. 5), Acrobat (recarga −10 %/nivel, máx. 10), Multi-Roll (rolls extra, máx. 4).

### 1. Interfaz — GUI de Attributes (Apothic Attributes 1.3.7)

**Archivo:** `config/attributeslib.cfg` → `general` → `S:"Hidden Attributes"`. Solo afecta a lo que se ve en el GUI (no cambia el combate). Apothic guarda la lista como un conjunto de IDs: un ID que no exista simplemente no hace nada.

**Quedan visibles (42):**

| Origen | Atributos | De dónde sube |
| :--- | :--- | :--- |
| Vanilla (6) | Max Health, Armor, Attack Damage, Attack Speed, Movement Speed, Luck | Árbol Combat, armaduras, armas, pociones, relics |
| Pufferfish (8) | Resistance, Melee Damage, Ranged Damage, Stamina, Healing, Jump · Fortune, Mining Speed | Árbol Combat · Árbol Mining |
| Iron's Spells (16) | Max Mana, Mana Regen, Spell Power, Spell Resistance, Cooldown Reduction, Cast Time Reduction, Summon Damage, poder de 9 escuelas (Fire, Ice, Lightning, Holy, Ender, Blood, Evocation, Nature, Eldritch) | Magic I/II, Primary/Secondary School, libros y equipo de mago |
| Spell Power — RPG Series (7) | Arcane, Fire, Frost, Healing Power, Spell Haste, Spell Critical Chance, Spell Critical Damage | Class Skills, equipo de Wizards/Paladins, Jewelry, Relics RPG |
| Combate (5) | Evasion Chance, Healing Taken *(Spell Engine)* · Ranged Damage, Draw Speed, Arrow Velocity *(Ranged Weapon API)* | Relics RPG, Class Skills, Archers, poción de Draw Speed |

> `Ranged Damage` aparece **dos veces** (Pufferfish + Ranged Weapon API) porque ambas se modifican.

**Ocultados (96 nuevos + 4 por defecto = 100):**
- **Vanilla:** `armor_toughness`, `knockback_resistance` *(decisión de Kannodi)*.
- **Forge / Caelus:** `swim_speed`, `entity_gravity`, `step_height_addition`, `block_reach`, `entity_reach`, `caelus:fall_flying`.
- **Apothic (`attributeslib:*`, 18):** ningún objeto, poción ni skill del pack se los da al jugador; `Gateways to Eternity` solo los aplica a los **mobs de las oleadas** (verificado en sus `data/gateways/gateways/*.json`).
- **Iron's Lib (`irons_lib:*`, 8):** duplicados de los de Apothic (causa de los "Armor Pierce" repetidos).
- **Pufferfish (`puffish_attributes:*`, 32):** los que ningún árbol usa (por herramienta, `*_shred`, resistencias, stealth, mount/sprint speed, etc.).
- **Spell Power (13):** `generic`, las 10 escuelas que no usa ningún mod instalado (`air`, `blood`, `earth`, `holy`, `lightning`, `nature`, `shadow`, `soul`, `unholy`, `water`) y la resistencia genérica.
- **Iron's Spells (10):** las 9 resistencias por escuela y `casting_movespeed`.
- **Otros:** `spell_engine:damage_taken`, `ranged_weapon:pull_time`, Better Combat `attack_range`, Combat Roll `count` / `distance` / `recharge` *(si alguien los sube, lo verá en el tooltip del ítem o amuleto)*.

**IDs a verificar en juego:** `spell_power:resistance` / `spell_power:resistance.generic` y `bettercombat:generic.attack_range` / `bettercombat:attack_range` se incluyeron en sus dos formas posibles. Si queda visible algún stat que debería estar oculto, ver su ID con **F3+H** en el GUI y agregarlo a la lista.

**Ajuste tras prueba en juego (2026-12-06):** se ocultaron 4 más (total 104 ocultos, 38 visibles): `puffish_attributes:fall_reduction`, `puffish_attributes:fortune`, `puffish_attributes:healing` (mostraban "?" sin modificadores) y `combatroll:recharge` (el ID real usa `combatroll`, no `combat_roll`). Fortune y Healing siguen funcionando en los árboles; solo dejan de verse en el GUI.

---

## Análisis y decisiones pendientes (sin cambios aplicados)

### Paragliders → slot `Glider` de Curios por defecto *(2026-12-06)*

**Objetivo:** al hacer clic derecho con un paraglider en la mano, que se equipe en el slot especial **Glider** de Curios y no en la pechera.

**Mods involucrados:** `Gliders 1.2.0` (`vc_gliders`, jar `gliders-forge-1.2.0.jar`) · `Curios API 5.14.1+1.20.1`.

**Ítems:** `vc_gliders:paraglider_wood`, `_iron`, `_gold`, `_diamond`, `_netherite` (tag `#vc_gliders:gliders`). Las mejoras (cobre / nether) y el estado (roto, activado) se guardan en NBT.

**Comportamiento actual (leído del bytecode, sin probar en juego):**
- `GliderItem` implementa `Equipable` con `EquipmentSlot.CHEST`, y su `use()` llama a `swapWithEquipmentSlot`: **el clic derecho lo pone en la pechera** y, si hay una pechera puesta, la intercambia (se pierde la protección de armadura).
- Sin validación previa: no revisa si el slot Glider de Curios está libre.
- Los dispensadores también lo equipan en el pecho (`ArmorItem.DISPENSE_ITEM_BEHAVIOR`).
- Para planear busca el glider en este orden: **pechera → slot Curios `glider` → `back` → `cape`**, así que funciona en cualquiera de esos lugares.
- El slot `glider` lo registra el propio mod por IMC (`register_type`, tamaño 1, icono `vc_gliders:item/glider_slot`). El tag `curios:glider` incluye `#vc_gliders:gliders`.

**Por qué Curios no lo intercepta:** `CuriosEventHandler.curioRightClick` solo actúa si el ítem tiene la capacidad `ICurio` y además `canEquipFromUse()` devuelve `true` (por defecto `false`). Gliders no le da esa capacidad (solo usa el tag) y `config/curios-common.toml` no tiene ninguna opción para forzarlo.

**Opciones evaluadas:**

| Opción | Viable | Notas |
| :--- | :--- | :--- |
| Config / datapack / tags | ❌ | Los tags no cambian el comportamiento del clic derecho |
| **KubeJS** (+ `Rhino`; `Architectury` ya instalado) | ✅ | Script de servidor sobre `ItemEvents.rightClicked` para `#vc_gliders:gliders`: cancela el equipado al pecho y mueve el ítem al slot `glider` vía `CuriosApi` (intercambia si está ocupado). Suma 2 mods en ambos lados, reutilizables para otros ajustes |
| **Mini-mod propio** (Forge) | ✅ | Misma lógica en Java (`PlayerInteractEvent.RightClickItem` o adjuntar `ICurio` con `canEquipFromUse = true`). Más limpio y ligero, pero hay que compilarlo y mantenerlo |

**Limitación de ambas soluciones:** solo cubren el clic derecho. Arrastrarlo manualmente a la pechera en el inventario seguiría funcionando, salvo que se bloquee aparte.

**Estado:** ⏳ Solo análisis — no se implementó nada.

### Backpacked — revisión de balance *(2026-12-06)*

**Mod:** `Backpacked 3.0.9` (dep. `Framework 0.8.0`). **Configs** (globales en `config/`, no por mundo; en el hosting basta con subir `config/`):
- `backpacked.backpack.toml` — tamaño, slots, costes, muerte y cosméticos.
- `backpacked.server.toml` — robo entre jugadores y mochila del comerciante errante.
- `backpacked.augments.toml` — mejoras (augments).
- `backpacked.client.toml` — solo interfaz de cada jugador.

**Valores revisados (por defecto, sin tocar):**
- Inventario: `9 × 5` = **45 slots**; **9** desbloqueados al inicio, el resto cuesta de **1 a 20 niveles** de XP (curva `CUBIC`); Unlock Tokens permitidos.
- Mochilas equipadas: hasta **5** (`maxEquipable = 5`), la primera gratis, las siguientes **30 / 30 / 30 / 40 niveles**.
- Bahías de mejoras: todas bloqueadas, **10 / 20 / 30 / 40 niveles**.
- `keepOnDeath = false` (la mochila se pierde al morir) · `enabledPickpocketing = true` (alcance 2 bloques, ángulo 80°).

**Observación de Kannodi:**
- ⚠️ Las **mejoras (augments) son fáciles de conseguir**.
- ⚠️ Se pueden **llevar muchas mochilas a la vez** (hasta 5 = 225 slots extra con todo desbloqueado).
- ✅ **Se deja como está:** el coste en niveles de XP lo justifica. Si en el server se nota exceso de almacenamiento, las palancas son `maxEquipable`, las listas `customCosts` y `disabledAugments`.

**Estado:** ✅ Revisado — sin cambios.

---

## Cómo revertir
1. Abre el archivo indicado y restaura el valor de la columna **Anterior → Nuevo**, o borra el archivo de config para que el mod regenere sus valores por defecto al arrancar.
2. Los gamerules se revierten con el mismo comando y el valor anterior (`/gamerule <regla> <valor>`), por mundo.
