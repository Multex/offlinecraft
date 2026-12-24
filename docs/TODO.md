# TODO de Configuración — Offlinecraft 2026

Checklist viva basada en la auditoría del pack (rutas relativas a la raíz del repo · **295 `.jar` en `mods/`** (292 `.pw.toml` + 3 jars propios), **0 dependencias obligatorias faltantes** · Registro de cambios aplicados en [bitacora-configs.md](./bitacora-configs.md)).

> **Handoff para configuración (división de trabajo):** comparte [mods.md](./mods.md), [TODO.md](./TODO.md), [bitacora-configs.md](./bitacora-configs.md) y tu carpeta `config/` (o el export de la instancia en Prism) para partir sobre los ajustes ya aplicados. Los puntos marcados con **(Amigo)** son de balance/contenido, y conviene anotar cualquier cambio nuevo de config en [bitacora-configs.md](./bitacora-configs.md).

---

## 1. Decisiones cerradas en esta ronda (sin bloqueadores activos)

- [x] **Dungeons (Opción A completada):** `Integrated Dungeons Arise` + `Integrated Seven Seas` con toda su cadena (`Integrated API 1.10.1`, `Quark 4.0-462`, `Zeta 1.0-31`, `Supplementaries 3.1.45`, `Amendments 2.2.6`, `Integrated Patches 1.3.0` y `When Dungeons Arise: Seven Seas 1.20.x`).
- [x] **`Starlight` eliminado (`starlight-1.1.2+forge`):** resuelto el crash con contraptions de `Create 6.0.8` (`BlockStarLightEngine.initNibble`).
- [x] **`NightLib` (`1.4.0`):** instalado en `mods/` para `Custom Nether Portals 3.0.0`.
- [x] **Escalado por tiempo:** `Majrusz's Progressive Difficulty 1.9.10` + `Majrusz Library 7.0.8` *(descartado `Scaling Health` + `Silent Lib`)*.
- [x] **Simply Swords + Combate:** rama `1.70.2` + `Fzzy Config 0.7.7` + `Kotlin for Forge 4.12.0` + `Simply Tooltips 0.1.5` + `Better Combat 1.9.0+1.20.1` *(descartada `1.56.0`)*.
- [x] **Puente `Create 6` + `Oculus`:** `Colorwheel 1.3.3+mc1.20.1` *(descartado `Iris & Oculus Flywheel Compat`)*. *Oculus y Colorwheel se retiraron el 2026-12-07 (ver [bitacora-configs.md](./bitacora-configs.md)).*
- [x] **Extras definidos:** `Display Delight 1.7.0` (variante normal) y `From The Fog 1.9.2` (`.jar` de mod Forge-Fabric).
- [x] **Chat / Teléfonos:** descartados `Mobile Networks` + `Simple Voice Chat` (se conserva el chat normal y `Sound Physics Remastered` queda solo cliente).
- [x] **Lote 5 instalado completo (25 jars nuevos):** se mantuvo `Noisiumed 3.0.6` *(descartado `ZFastNoise`)*, `Tectonic 3.0.17` + `Terralith 2.5.4` *(en vez de `Terratonic`)*, `CTOV 3.3.3` + 3 compat packs *(descartado `Better Village`)*, `MVS 5.2.0` + `Moog's Structure Lib 4.1.0` *(descartado `Repurposed Structures`)*, `JEI 15.75.0.244` (`MezzConfig 0.7.1` + `MezzConfigGUI 0.7.2`), `Backpacked 3.0.9` (`Framework 0.8.0`), `Soul Fire'd 4.0.11` (`Cobweb 1.0.1`), `Presence Footsteps [FORGE] 1.0.0`, `Cave Dust 2.0.4`, `Ribbits 3.0.5`, `Wither: Reincarnated 1.0.5`, `Studious Keybinds 1.0.10-beta.1`, `Weather Glass 0.6.2`, `Falling Leaves 2.1.2`, `Better Third Person 1.9.0` y `Neko's Enchanted Books 1.19.3-2.0.3`.
- [x] **Lote 6 instalado desde Modrinth (12 jars + `.pw.toml`):** `Kung Fu Kitty 1.0.0` se descargó manualmente desde CurseForge; `Nirvana Library` y `Common Network` verificados seguros `Solo Cliente` en bytecode.
- [x] **Ajuste de worldgen y chunkgen:** eliminado `Tectonic 3.0.17`, instalados `Regions Unexplored F-0.5.6+1.20.1` (Ambos) y `Structure Layout Optimizer 1.0.12` (Solo Server), y desactivado `"logPOIRepair": false` en `config/smoothchunk.json`.
- [x] **Optimización de TPS y envío de chunks:** eliminados `DoesPotatoTick 5.6.3` + `Duplicationless 1.2.1`, instalados `ServerCore 1.5.2+1.20.1` (Modrinth, Solo Server, 0 deps) y confirmado `Chunk Sending 1.20.1-4.1` (CurseForge, Solo Server).
- [x] **Reinstalación de `Tectonic 3.0.17` + configs P1 y worldgen aplicadas:** ver detalle exacto en [bitacora-configs.md](./bitacora-configs.md) (`terrablender.toml`, `tectonic.json`, `structure_layout_optimizer.jsonc`, `lithium.properties`, `carryon-common.toml`).
- [x] **Validación post-ajuste de worldgen y mixins:** confirmado en juego que `Tectonic 3.0.17` + `Regions Unexplored` + `Terralith` cargan limpios (`overlay.terratonic`) con buen balance de biomas, y confirmado en `logs/latest.log` **0 conflictos `@Overwrite` entre `Radium` y `ModernFix`**.
- [x] **Consolidación de los cambios de Kannodi:** `attributeslib.cfg` corregido (`combatroll:*` + `puffish_attributes:jump`), `combatroll/*` y `majruszsdifficulty.json` aplicados, datapacks globales `kannodi-gliders` + `kannodi-skills` en `moonlight-global-datapacks/`, y eliminados `Redirected 1.0.0` + `TxniLib 1.0.24` + `CTOV – Farmer's Delight Compat 2.1`.
- [x] **Árboles de habilidades +10 % de coste (Kannodi, 2026-12-06):** `experience_per_level` ×1.1 en los 8 árboles (Combat, Mining, Class/Weapon Skills, Magic I/II, School I/II) en `kannodi-skills`.
- [x] **Campana invisible al tocarla (2026-12-06):** choque *Enhanced Block Entities* + *Amendments*; `render_enhanced_bells = false` en `config/enhanced_bes.properties`.
- [x] **Lote 8 instalado (Kannodi, 2026-12-06):** `Toni's Immersive Lanterns 1.0.6` + `TxniLib` *(quitados después: TxniLib embebe Fabric API)*, `Sodium Dynamic Lights` + `Sodium Options API` (solo cliente), `Vanilla+ Tools 1.0.4` (CurseForge) `Skin Restorer 2.11.1` (Solo Server), `Immersive Melodies 0.8.6` y `P.E.K.K.A. Craft 1.1` (CurseForge) → **207 jars**.
- [x] **Lote 9 (Kannodi, 2026-12-06):** `Croptopia` + `EpheroLib` + `Croptopia Delight`, `Small Ships`, `Towns and Towers` + `Cristel Lib`, `Dungeons and Taverns`, `Integrated Stronghold`, `Ragdollified`; quitados `YUNG's Better Strongholds` y `YUNG's Better End Island` → **214 jars**.
- [x] ~~**Farol en el cinturón que alumbre (Kannodi, 2026-12-06):**~~ *(quitado 2026-12-07: eliminados `Equipable Lanterns`, `Radiant Gear` y `resourcepacks/kannodi-luces/`)*.
- [x] **Rotten Stink suprimido + Nyf's Quivers eliminado (Kannodi, 2026-12-07):** datapack global `kannodi-effects` (`#minecraft:tick` → `effect clear @a born_in_chaos_v1:rotten_smell`) para que los golpes de *Born in Chaos* no dejen el efecto, y quitado `Nyf's Quivers` (redundante con el carcaj de *Archers*) → **214 jars** (134 Ambos · 38 Solo Cliente · 42 Solo Server).
- [x] **Stardew Fishing instalado (Kannodi, 2026-12-07):** `Stardew Fishing 3.9` (CurseForge, `project-id` 1066037, `file-id` 9695555, sin deps) — minijuego de pesca estilo *Stardew Valley* → **215 jars** (135 Ambos · 38 Solo Cliente · 42 Solo Server). Pendiente de probar en juego; genera `config/stardew_fishing-{server,client}.toml` y la tecla `key.stardew_fishing.minigame_button`. Ver [mods.md](./mods.md) §6.
- [x] **Pool de pesca propia creada (Kannodi, 2026-12-07):** datapack global `kannodi-fishing` sobrescribe `minecraft:gameplay/fishing` para añadir `kannodi_fishing:fishing/custom_treasure` (`weight` 5, solo agua abierta) — un archivo editable donde Kannodi añade tesoros personalizados. Se conservan peces/basura/tesoro vanilla.
- [ ] **Ajustar pesos/tesoros de la pool de pesca (Kannodi):** decidir el `weight` de `kannodi_fishing:fishing/custom_treasure` (hoy 5) y qué ítems/tesoros añadir; valorar *Tide 2* o *Aquaculture 2* solo si se quiere contenido de pesca extra (no necesario para la pool).
- [x] **Lote 12 — jefes instalados (Kannodi, 2026-12-07):** *Cult of Azazel* `1.1.4.12` + *Entropy Lib/Cosmic Entropy* `0.0.2` + *VzlingLib* `0.98.8` + *Hadean Breathe* `0.25.7` + *Cult of Azazel: Wrath of Paimon* `0.0.3` + *Devourer of Gods* `1.2.0` → **221 jars** (141 Ambos · 38 Solo Cliente · 42 Solo Server; 193 Modrinth + 28 CurseForge). Dependencias obligatorias resueltas (GeckoLib 4.8.6 y Forge 47.4.28 cumplen los rangos). Ver [mods.md](./mods.md) §7. El proyecto `dog` (1630975) es Devourer of Gods.
- [ ] **Probar Lote 12 en juego:** arrancar y comprobar que *Cult of Azazel*, *Wrath of Paimon*, *Hadean Breathe*, *Devourer of Gods* y sus librerías cargan sin crash; visitar la estructura/mansión del Nether, el castillo de Paimon y probar la invocación de DoG (gusano cósmico); revisar `logs/latest.log` por errores de *Cosmic Entropy* (shaders) o *GeckoLib*, y que las entidades de DoG no desaparecen (Entity Culling ya las excluye).
- [x] ~~**Lote 13 — mobs instalados (Kannodi, 2026-12-07):**~~ *Hedge's Bestiary*, *SMOP (Legacy)* y *Deluxe_Lib* retirados (2026-12-08). Registro en [bitacora-configs.md](./bitacora-configs.md).
- [x] ~~**Probar Lote 13 en juego**~~ — retirado (2026-12-08).
- [x] **Cosmetic Armor Reworked instalado (Kannodi, 2026-12-07):** *Cosmetic Armor Reworked* `1.20.1-v1a` (CF `project-id` 237307, `file-id` 4600191) → **225 jars** (145 Ambos · 38 Solo Cliente · 42 Solo Server; 193 Modrinth + 32 CurseForge). Sin deps (solo `forge`). Tecla `cos.key.opencosarmorinventory`. Ver [mods.md](./mods.md) §7.
- [ ] **Probar Cosmetic Armor Reworked en juego:** abrir la pestaña de armadura cosmética (tecla `cos.key.opencosarmorinventory`), equipar un set visual distinto del funcional y comprobar que stats/protección salen del set funcional y la skin muestra el visual; probar ocultar la armadura y que persiste al reconectar.
- [x] **Ghost Villager instalado (Kannodi, 2026-12-07):** *Ghost Villager* `1.0.0` (CF `project-id` 1564000, `file-id` 8193063) → **226 jars** (146 Ambos · 38 Solo Cliente · 42 Solo Server; 193 Modrinth + 33 CurseForge). Requiere `architectury [9.2.14,)` (pack tiene 9.2.14). Ver [mods.md](./mods.md) §9.
- [ ] **Probar Ghost Villager en juego:** confirmar en `logs/latest.log` que carga `ghost_villager` sin crash; en creativo/localizar un aldeano fantasma y comprobar aparición, sonidos e IA (comercio si aplica) y que no rompe aldeas normales.
- [x] **Lote 6 cerrado + icono/keybinds y arranque validado:** `Kung Fu Kitty 1.0.0` instalado desde CurseForge (**192 jars** totales: 121 Ambos · 34 Solo Cliente · 37 Solo Server), icono oficial de Kannodi (`iconKey` + `.webp`) y 20 keybinds mergeados en `options.txt`, y `phantasm.json` con `obsidian_tower.beautify = false`. Arranque en mundo nuevo validado: **0 crashes** (48.5 s), `moonlight-global-datapacks` cargó `kannodi-gliders` + `kannodi-skills` automáticamente, **0** conflictos `Radium`/`ModernFix` y `Ribbits` + `GeckoLib` limpios.

- [x] **Lote 7 instalado (Kannodi, 2026-12-06) con el CLI de packwiz:** `Integrated Villages 1.4.0` (Solo Server), `Raids: Enhanced 1.0.2` + `FDLib 1.0.9`, `Alpha Below 1.0.3` *(quitado después)*, `Born in Chaos 1.7.5` y `Born In Configuration 4.0` (CurseForge, descarga automática) → **198 jars**. Dependencias verificadas en el `mods.toml` de cada jar (ver [mods.md](./mods.md) §9, §11 y §12).

---

## 2. Prioridad alta — Conflictos técnicos, seguridad y pruebas en juego

- [x] **Resolver colisiones de mixins entre Radium y ModernFix** (confirmadas en `logs/latest.log`):
  - [x] En `config/lithium.properties`, agregar `mixin.world.chunk_tickets=false` para dejar que ModernFix (`mixin.bugfix.paper_chunk_patches=true`) maneje esa parte.
  - [x] En el choque de caché de temperatura de bioma, desactivar **solo uno**: `mixin.world.temperature_cache=false` en `config/lithium.properties` *(elegido — ver [bitacora-configs.md](./bitacora-configs.md))*.
- [ ] **Asegurar Carry On antes de abrir multiplayer (`config/carryon-common.toml`):**
  - [x] Cambiar `[settings]` → `pickupPlayers = false`.
  - [x] En `[blacklist]` → `forbiddenTiles`, agregar `"minecraft:spawner"` y `"lootr:*"` (`create:*` y `waystones:*` ya están en la lista por defecto).
  - [ ] Revisar si agregar `"minecraft:villager"` u otros mobs a `forbiddenEntities`.
  - [ ] Vigilar el warning `defineId called ... CarryOnDataManager` al probar en servidor multiplayer.
- [ ] **Frenar el bug de velocidad de `Artifacts` + `Reliquified Artifacts` (`rarcompat`):** *(Amigo / Ambos)*
  - [ ] `RunningShoesItem` aplica velocidad con `Operation.MULTIPLY_TOTAL` (`artifacts.running_shoes.speedBonus = 40`), lo que al combinarse con otros buffs dispara la velocidad más rápido que la carga de chunks. Ajustar por gamerule:
    - `/gamerule artifacts.running_shoes.speedBonus 10` *(o `artifacts.running_shoes.enabled false`)*
    - `/gamerule artifacts.cowboy_hat.speedLevel 0`
    - `/gamerule artifacts.aqua_dashers.enabled false` *(opcional, si también rompe chunks en agua)*
  - [ ] **Probar in-game las botas convertidas por `Reliquified Artifacts`:** al reescribir ~35% de los Artifacts como Relics, esos gamerules pueden no aplicarles — revisar también la config de *Relics / Reliquified* para limitar velocidad máxima.
- [x] **Crash de `Loot Beams: Refork 3.4.7` con `Simply Swords 1.70.2`** *(2026-12-06, `crash-reports/crash-2026-12-06_15.17.39-client.txt`)*: al renderizar en el suelo un ítem de Simply Swords, el módulo `SimpleSwordCompatModule` de Loot Beams llama a `HelperMethods.getStyle(String)`, que ya no existe en Simply Swords 1.70.2 (`NoSuchMethodError`). El módulo se activa solo si Simply Swords está cargado y no tiene opción de config; `3.4.7` es la última versión para Forge 1.20.1. Decidir: quitar `Loot Beams: Refork` (+ `Nirvana Library` + `Common Network`, que solo usa él), cambiarlo por otro mod de haces de botín, o bajar Simply Swords (descartado: rama `1.70.2` elegida). ✅ **Resuelto (2026-12-06):** eliminados `Loot Beams: Refork` + `Nirvana Library` + `Common Network` y `config/lootbeams/` (195 jars).
- [x] **Buscar reemplazo de `Loot Beams`** *(Kannodi)*: un mod de haces/brillo de botín para Forge 1.20.1 que **no** tenga integración con `Simply Swords` (o que funcione con la `1.70.2`). Antes de añadirlo, revisar en su jar si trae módulos de compat que llamen a clases de Simply Swords, y probar a tirar al suelo un arma de Simply Swords. ✅ Se probó `Loot Beams: Relooted! 1.2.6` y **se quitó el 2026-12-06** (no gustó el haz; el pack queda sin mod de haces) (CurseForge, Solo Cliente): revisado en el jar: sin dependencias (solo Forge), **ninguna referencia a Simply Swords**; su única compat es con Apotheosis (no instalado) y solo se activa con `ModList.isLoaded("apotheosis")`.
  - [x] **Jade (2026-12-06):** `item_tooltip = false` (sin stats al mirar objetos en el suelo).
- [ ] **`Crawl on Demand` (2026-12-06):** gatear manteniendo `Alt izq.` (Toggle sin asignar). *Create* (menú de herramienta y cinturón) pasó a `Y` y el colgante de *Nullnite's Echo* a `X`. *Relics* (`ability_list`, HUD de habilidades activas) pasó a `P`. Pendiente: `Y` choca con el modificador de barra de hechizos de *Iron's Spells*.
- [ ] **Probar Pirate Token `0.2.0` (mod propio, 2026-12-12; incluye `LootrCompat`):** que las fichas salgan en cofres de `Lootr` (por jugador, sin duplicarse), `Quark` y estructuras (`YUNG's`, `IDA`, `Dungeons and Taverns`); que no choque con otros global loot modifiers; abrir la tienda en cliente ↔ servidor dedicado. Probar también la build nueva de `Wicked Paintings` (sha256 `5d18378a…`): ya probado en juego con un GIF y un JPG; falta pegar una URL caída, ver la textura de bloqueado y que `Load` vuelva a intentarlo; aplicar también con la URL vacía.
- [ ] **Probar Lote End (2026-12-12) en cliente:** *Unusual End* (+ *Blueprint*), *Enlightend*, *Ender's Delight*, *Ender Beetles*, *End Villager Outpost* y *Creatures and Beasts: Continued*. En dedicado ya conviven los biomas de *Unusual End* y *End's Phantasm* (`/locate biome`). Falta: recorrer el End exterior en un mundo nuevo, mirar densidad de estructuras junto a *Cataclysm* y *Phantasm*, y comprobar si el *Void Tracker* de Unusual End funciona (su tag `void_tracker_located` falla al cargar).
- [ ] **Probar Lote 2026-12-13 en cliente:** *Offgrid* (colocar bloques desplazados/losas mezcladas en el dedicado con `Radium`, empujarlos con pistones de `Quark`, moverlos en un contraption de `Create` y poner un *Wicked Painting* al lado), *Hands-On Delight* (estaciones de `Farmer's Delight` y addons *Delight*), *Nether Descent* (`/locate structure netherdescent:blue_fortress` y sus biomas junto a *Incendium*/*Jaden's*; que bastiones y `blue_fortress` no salgan pegados a las estructuras grandes de *Incendium* ni al sanctum de *Jaden's*, datapack `offlinecraft-nether`) y *PlayfulCats*.
- [ ] **Probar Immersive Enchanting `6.0.1` (2026-12-13):** `Easy Magic` retirado; probar mesa de encantar con estanterías cinceladas, *Ancient Books* en cofres de estructuras, Mending habilitado vía `offlinecraft-enchanting` (`1× Echo Shard` en mesa + pool de Ancient Books/Transmute), bibliotecarios sin libros encantados (`disableEnchantedBookTrades = true`) y *Matrix Enchanting* de `Quark`. Decidir si se quedan los defaults de loot/tratos. Revisar también los 71 costes de encantamientos de otros mods (2026-12-21; 68 con precio propio, ajustar los que se sientan regalados o imposibles): que salga un nodo activo en la mesa y que ya no aparezca el aviso rojo en el chat.
- [ ] **Probar lote visual 2026-12-13 en cliente (FPS con Embeddium):** *Subtle Effects* (¿duplica a `Cave Dust`?), *Particle Rain*, *Swinging Lanterns*, *AmbientSounds* (¿audio saturado con `Sound Physics`/`Presence Footsteps`/`Audio Improvements`?), *Mouse Tweaks*, *ClickThrough Plus* (carteles y marcos sobre cofres), *Loot Journal*, *Beautiful Campfires*, *Chimes*, *Sooty Chimneys*, *Elytra Physics* y *Do a Barrel Roll* (élitros con `Better Third Person`, `Ok Zoomer` y planeadores; y en el dedicado, que el giro se vea desde otro jugador).
- [ ] **Probar Touhou Little Maid `1.5.3` + Touhou Maid: Affection `1.7.5.3` (2026-12-13):** cuántas hadas salen con `MaidFairySpawnProbability = 20` (bajado de 70; reajustar si son pocas o demasiadas), doncellas trabajando, el slot de `Curios`, el loot extra en cofres de estructuras, y las interacciones de *Affection* (besos, *Bond*, *Lap Pillow* y sus 5 teclas nuevas frente a `docs/keybinds.md`).
- [ ] **Pruebas pendientes con los 295 mods actuales** *(las de la ronda del 2026-12-08 están en la sección 7)*:
  - [ ] **Lote 7 (2026-12-06):**
    - [ ] `Integrated Villages 1.4.0`: comprobar con `/locate structure #minecraft:village` y `/locate structure integrated_villages:…` que sus aldeas conviven con las de `CTOV 3.3.3` (son estructuras propias, no reemplazan las de CTOV) sin saturar el Overworld.
    - [ ] `Born in Chaos 1.7.5` + `Born In Configuration 4.0`: densidad de spawns y eventos junto a `Majrusz`, `Orcz` y `From The Fog`; ajustar en la config de Born In Configuration si satura.
    - [ ] `Raids: Enhanced 1.0.2`: minijefes en raids junto a los otros 5 mods de raids y la *Undead Army*.
  - [ ] **Revisar ríos (`Climate Rivers`) y cuevas (`YUNG's Better Caves`)** junto al combo ya validado `Tectonic 3.0.17 + Regions Unexplored + Terralith` (`Structure Layout Optimizer 1.0.12`, `Chunk Sending 4.1`, `ServerCore 1.5.2` y `Radium`/`ModernFix` ya comprobados sin choques de log) — decidir si quitar `Climate Rivers` si se pisan.
  - [ ] **Revisar situación de CTOV (`ctov-3.3.3.jar` + 2 compat packs):**
    - [ ] Al instalar los compat packs desde Prism, Prism hizo downgrade automático de `CTOV 3.4.14` → `3.3.3` (`Lithostitched 1.4.12` quedó instalado pero inofensivo); decidir si mantener `3.3.3` con sus compat packs o volver a `3.4.14`.
    - [x] Evaluar quitar **`ctov-farmers-delight-compat-2.1.jar`** (su ficha en Modrinth indica *"No longer needed for Minecraft 1.20 or later"*) — eliminado.
    - [ ] Probar aldeas de CTOV con `/locate` y revisar integración con `Chef's Delight`, `Friends & Foes` y `Waystones`.
  - [ ] **Medir densidad de estructuras con `MVS` usando `/locate`:** si satura el Overworld junto a `YUNG's` + `IDA`, descargar aparte **`mvs-moogs-voyager-structure-config-pack`** como datapack del mundo (en Modrinth está etiquetado como `datapack`/`fabric`, por eso no aparece en Prism con filtro Forge) y subir el `spacing`.
  - [x] **Verificar `Ribbits 3.0.5` con `GeckoLib 4.8.6`** al arrancar (confirmado en `logs/latest.log` sin warnings).
  - [ ] **Probar `Better Third Person 1.9.0` (`MATCH_VERSION`) y `Presence Footsteps [FORGE] 1.0.0`** (port no oficial) tanto en singleplayer como al conectar cliente ↔ server dedicado.
  - [ ] **Mantener `blacklist_async_jei_plugins` de `ModernFix` por defecto** con `JEI 15.75.0.244`.
  - [x] Confirmar en creativo que `Default Skill Trees` (`1.1`, oct-2024) carga bien sus árboles bajo `Pufferfish's Skills 0.19.2` (confirmado en `logs/latest.log`; queda pendiente solo verificar visualmente las recetas de `kannodi-gliders` en JEI).
  - [ ] Probar el combo `Better Combat 1.9.0` + `Simply Swords 1.70.2` + `Combat Roll` + `Spell Engine` (animaciones y swings).
  - [ ] Probar `Minecraft Transit Railway 4.0.5` y `Create 6.0.8` en render con `Embeddium` (sin shaders: Oculus retirado 2026-12-07).
  - [ ] Probar `End Remastered` en mundo test junto a `Lootr` + `Integrated Stronghold` (sustituye a YUNG's Better Strongholds desde el Lote 9): la sala del portal debe traer 12 marcos antiguos vacíos (datapack `offlinecraft-endrem`) y el portal abrir con los 12 ojos. Solo afecta a fortalezas en chunks nuevos.
  - [ ] **Revisión 2026-12-07:** conectar un cliente (con `Simply Tooltips`) al dedicado (sin él) y mirar el tooltip de un arma de `Simply Swords`; comprobar que `Sound Physics Remastered` regenera `sound_rates.properties` al arrancar.
- [x] **Lote 6 — Instalado completo:**
  - [x] **Instalar los 12 jars de Modrinth del Lote 6** (`Diagonal Fences`, `Brewin' and Chewin'`, `Ok Zoomer`, `Immersive Paintings`, `Dungeon Now Loading`, `Jaden's Nether Expansion` + `Elysium API 1.1.3`, `End's Phantasm`, `Nullnite's Echo`, `Loot Beams: Refork` + `Nirvana Library 2.2.0` + `Common Network`) con sus `.pw.toml`.
  - [x] **`Kung Fu Kitty 1.0.0`** instalado manualmente desde CurseForge (`kung-fu-kitty-1.20.1-forge-1.0.0.jar` · `modId: punchingcats` · `0` deps extra); `wolfLikeCats` venía en `false`; **activado (`true`) el 2026-12-06** en `config/punchingcats-server.json`: los gatos domesticados atacan como lobos: a quien ataca a su dueño, a lo que ataca su dueño y a quien les pega (mobs y también jugadores si el PvP lo permite). Nunca a creepers, ghasts, soportes de armadura ni mascotas del mismo dueño.
  - [x] **`End's Phantasm` (`config/phantasm.json`):** `general.dragon_fight.obsidian_tower.beautify` vuelve a `true` (2026-12-07): el `false` era solo para no chocar con `YUNG's Better End Island`, ya quitado. Pendiente ver las torres en juego.
  - [x] ~~**`Immersive Paintings`**~~ — mod retirado (2026-12-08), junto con su config y carpetas de imágenes.
  - [ ] **`Jaden's Nether Expansion`:** revisar proporción de biomas del Nether junto a `Regions Unexplored` (ajustar `vanilla_nether_region_weight` en `config/terrablender.toml` si hace falta) y **no** mezclarlo con `Nether Descent`.
  - [ ] **`Dungeon Now Loading`:** `toggle_destructive_blocks = false` y `toggle_pvp = false` ya vienen así por defecto en `serverconfig/dungeonnowloading-server.toml` ✅ — queda vigilar el escalado de jefes con `Majrusz's Progressive Difficulty`.
  - [x] ~~**`Loot Beams: Refork`:** probar con `Oculus` shaders + `ImmediatelyFast`~~ — eliminado del pack por crash con Simply Swords (2026-12-06).

---

## 3. Optimización — Limpieza, estabilidad y configs base

- [x] **Quitar Starlight (`starlight-1.1.2+forge.jar`):** eliminado tras crashear con Create 6.0.8 (Minecraft 1.20+ ya incluye motor de iluminación reescrito).
- [ ] **Ajustar `ServerCore` para el servidor dedicado (`config/servercore/` o `/servercore`):** por defecto deja desactivadas sus optimizaciones agresivas; configurar *Entity Activation Range*, límites dinámicos (*view/simulation distance*, *mobcaps*), lobotomía de aldeanos 1×1 y *breeding caps* cuando se arme el server. *(2026-12-22: límites dinámicos activados solo en la carpeta del servidor, ver [bitácora](./bitacora-configs.md). Lo demás sigue apagado: medir primero con jugadores.)*
- [x] **Evaluar quitar Redirected + TxniLib (`redirected-forge-1.0.0-1.20.1.jar` + `txnilib`):** eliminados — en `latest.log`, sus `@Redirect` en pistón, redstone y `CacheMixin` ya se saltaban por `Radium` y `ModernFix`, y `TxniLib` embebe `Forgified Fabric API 0.92.2` vía Jar-in-Jar (rompe server Forge puro).
- [ ] **Asegurar guardado con Fast Async World Save + Smooth Chunk Save:**
  - [x] Desactivar spam de POIs con `Lootr` en `config/smoothchunk.json` (`"logPOIRepair": false`).
  - [ ] Configurar backups automáticos del server antes de dejar `fastasyncworldsave` activo.
  - [ ] Revisar `config/smoothchunk.json` (`chunkSaveDelay: 300`, `chunkUnloadLimit: 20`, `disableProtoSave: true`).
- [ ] **Evitar culling duplicado (`EntityCulling` vs `Embeddium`):** `config/embeddium-options.json` tiene `performance.use_entity_culling: true` junto a `entityculling.json` (`tracingDistance: 64`); elegir cuál dejar activo si hay solapamiento.
- [ ] **Validar `ModernFix` (`dynamic_resources=true` + `deduplicate_location=true`):** comprobar en cliente que `Create`, `Continuity` y `FancyMenu` no muestran modelos rotos ni parpadeos (si falla alguno, volver `dynamic_resources` a `false`).
- [x] **Oculus eliminado (2026-12-07) junto con su puente `Colorwheel` (dependencia obligatoria):** incluso sin shaderpack desactiva mixins de Embeddium y marca la instancia como `tainted`.
- [ ] **Enhanced Block Entities (`config/enhanced_bes.properties`):** bajar `experimental_chests`, `experimental_beds` o `experimental_signs` a `false` si aparecen bugs visuales.
- [ ] **Dynamic FPS (`dynamic-fps-3.11.4+minecraft-1.20.0-forge.jar`):** loguea un warning menor de `accessTransformers` por ser build `+1.20.0` — verificar si hay build 1.20.1 o dejarlo si es estable.
- [ ] **Revisar configs de `Quark` / `Supplementaries` / `Amendments`:** `Quark` activa por defecto varios tweaks de jugabilidad/worldgen que conviene validar; además `Amendments` logueó warnings menores de carteles de `deeperdarker` (sin crash, solo revisar visualmente esos carteles).

---

## 4. Balance de gameplay, visuales y audio

- [ ] **Balancear combo de Illagers / Pillagers / Mobs + escalado (6 mods de raids con `Raids: Enhanced` + Orcz + `Born in Chaos` + Majrusz):** *(Amigo)*
  - [x] **Raids más difíciles y variadas (2026-12-06):** oleadas de `Raided` redistribuidas, `Invoker` de Illager Invasion en raids y mobs de Born in Chaos en las 6 oleadas de la *Undead Army*.
  - [x] `MISSIONER_RAID_ENABLED` ya es `true` por defecto en `config/borninconfiguration-general.toml` (Missioner en raids).
  - [ ] Revisar `raidDrill` en la config de Raids: Enhanced (se genera al cargar un mundo).
  - [ ] Probar raid en Difícil y Undead Army completa con los cambios (que Majrusz acepte los mobs de Born in Chaos y que no sea imposible).
  - [x] **Balance de minijefes y jefes (2026-12-06):** Fallen Chaos Knight 90, Supreme Bonescaller 120/100 (Born In Configuration) y Big Orc Boss 200 (datapack `kannodi-mobs`). Majrusz sigue escalando a todos (+15/+30 %); criterio de Kannodi: los jefes deben tener **450 de vida o más**.
  - [x] **Ender Dragon (2026-12-06):** `Ender Trigon 1.20.1-1.1` (ataques nuevos) + vida base 450 en `kannodi-mobs`. Descartados: `True Ending` (YUNG's lo marca no recomendado), `Mob AI Tweaks` (pide Sinytra Connector y rehace el Wither, choca con Wither: Reincarnated), `BeyondBosses`, `Savage Ender Dragon` y `Dragons Revamped` (sin versión Forge 1.20.1 confirmada o no compatibles con servidor).
  - [ ] Probar la pelea con Ender Trigon: `config/endertrigon-common.toml` (se genera al arrancar) tiene `crashPhaseDestroysBlocks`, `maxBabyEnderDragons` (4), `attacksUntilPerch` (4) y `skipLandingPhase`; decidir si la embestida rompe bloques de las torres de obsidiana.
  - [ ] Krampus (250): subir a 450 por Born In Configuration si se confirma que es raro. El resto (Invoker, Cerberus, Stalker, Sir Pumpkinhead, Missioner, Wildfire) se queda: aparecen con frecuencia y subirlos haría tediosas las peleas.
  - [ ] `config/takesapillage-common.toml`: `"Replace Iron Golems" = true` (`0.5` Normal / `1.0` Hard) y `"Enable Pillage Sieges" = true`.
  - [ ] `config/illagerinvasion-server.toml`: revisar `participate_in_raids` por tipo de illager.
  - [ ] `config/friendsandfoes.json`: pesos de Mauler, Illusioner/Iceologer en raids, `generateCitadelStructure` y `enableWildfire`.
  - [ ] Revisar config/spawns de **`Raided`** y **`Vanilla Expanded - Orcz`** (campamentos cerca del spawn y densidad de mobs).
  - [ ] Ajustar **`Majrusz's Progressive Difficulty`**: Kannodi ya aplicó dificultad por jugador, Luna de Sangre al `1 %` y sangrado reducido (`4 s`, chances menores, mascotas/aldeanos inmunes); queda revisar el disparador de Expert (`{regex}.*`), los bonos por etapa y la *Undead Army* para que no se acumule con los 5 mods de raids.
- [ ] **`Wither: Reincarnated`:** *(Amigo)* probar pelea completa y revisar que no escale en exceso al combinarse con `Majrusz's Progressive Difficulty` y `Gateways to Eternity`.
- [ ] **`Soul Fire'd`:** *(Amigo)* validar daño/efectos del fuego de almas en el Nether y en PvP.
- [x] **`Backpacked`:** revisado por Kannodi; se mantiene por defecto (9 × 5 slots, hasta 5 mochilas y `keepOnDeath = false`).
- [ ] **Controlar el power creep / progresión paralela:** *(Amigo)*
  - [ ] Decidir qué packs de `Pufferfish's Skills` quedan activos (`Default` vs `Iron's Dynamic` vs `Skill Tree RPG Series`) para no saturar stats ni la UI (`K`). *(Kannodi ya balanceó `combat`, `mining`, `magic1`, `class_skills` y `weapon_skills` en `kannodi-skills`; queda decidir el tope de nivel/puntos de Combat — `spent_points_limit` — y validar en juego la Fortuna `+0.5` de Mining.)*
  - [ ] Testear DPS real con **`MmmMmmMmmMmm`** (Target Dummy) combinando `Apothic Attributes` (*Gateways*), 2 sistemas de magia (`Iron's Spells` + `Spell Engine`), 2 mods de Relics (`Relics` + `Relics RPG`), `Artifacts`, `Jewelry` y `Better Combat`.
- [ ] **`From The Fog`:** *(Amigo)* desactivar o limitar eventos que coloquen bloques/estructuras destructivas cerca de bases de jugadores.
- [x] **`Alpha Below` quitado (2026-12-06):** mod, `config/alpha_below.json`, su parte de `kannodi-mobs` y la dimensión del mundo de pruebas. `Architectury` se queda.
  - [x] **Logo de Offlinecraft en el menú principal (2026-12-06):** con *FancyMenu* (layout `config/fancymenu/customization/offlinecraft_title_screen.txt`): oculta el logo de Alpha Below y el splash vanilla, dibuja el logo apilado (OFFLINE / CRAFT) escalado según la ventana y pone el splash a la derecha de CRAFT. Antes se probó un resource pack con *Resource Pack Overrides*, pero vanilla limita el logo a 256×44 y quedaba pequeño. La marca de agua del HUD (`alphaVersionWatermark`) es texto fijo en código (`"Minecraft Alpha v" + versión`), no una imagen: solo se puede dejar o apagar (sigue en `true`).
  - [ ] Revisar `data/watching/functions/check.mcfunction` de From The Fog: solo contiene `check lol` y da `Failed to load function watching:check` en el log (fallo del propio mod, sin efecto).
- [ ] **`Waystones` (`config/waystones-*.toml`):** *(Amigo)* ajustar coste en XP, cooldown y `spawnInVillages` para que no anule la exploración ni el transporte en trenes/caballos.
- [ ] **`Nyf's Spiders`:** tener en cuenta en el server que las arañas escalan techos y rompen granjas clásicas de arañas.
- [ ] **Ocean's Delight (`guardian_soup`):** `latest.log` reporta textura faltante (`farmersdelight:block/tray_pie_leftover`); revisar update o resourcepack fix si molesta.
- [ ] **Audio (`Presence Footsteps [FORGE]` + `Audio Improvements` + `Sound Physics Remastered`):** probar en juego que el volumen de pasos, reverb y mono en discos/note blocks (`config/audioImprovementsConfig.json`) suenen equilibrados juntos.
- [ ] **Cámara (`Better Third Person` + `Combat Roll` + `Not Enough Animations`):** verificar en juego que el roll/combate en 3ª persona se sienta cómodo.
- [ ] **Farsight (`config/farsight.json`):** bajar `maxRenderDistance` de `64` a `16`–`24` por defecto para PCs modestas.
- [ ] **YUNG's Cave Biomes (`config/YungsCaveBiomes-forge-1_20_1.toml`):** `"Render Extra Particles During Sandstorms" = true` — bajar si cae FPS en clientes.

---

## 5. Armado final de los Modpacks (Server vs Client)

- [ ] **Modpack de Server (100% Forge puro):**
  - [x] Excluir los **44 mods Solo Cliente** (ver [mods.md](./mods.md): incluye `Presence Footsteps`, `Better Third Person`, `Falling Leaves`, `Weather Glass`, `Cave Dust`, `Neko's Enchanted Books`, `Studious Keybinds`, `Ok Zoomer`, `Simply Tooltips` y `FancyMenu` + `Konkrete` + `Melody`). ✅ Automático: los 44 tienen `side = "client"` en su `.pw.toml` y packwiz no los instala con `-s server`.
  - [x] **NO** meter `Continuity`, `Sinytra Connector` ni `Forgified Fabric API` en el server. ✅ Automático: los 3 son `side = "client"`.
- [ ] **Modpack de Client:**
  - [x] **Dos versiones en `.zip` (2026-12-22):** normal con 298 mods (los 296 del pack, BadOptimizations y un parche propio de JEI) y lite con 224, solo para el servidor. Las arma `scripts/armar-clientes.py` (ver [README](../README.md#zips-para-los-jugadores-normal-y-lite)). La lite va sin 49 de los "Solo Server", sin lo decorativo y sin Farsight.
  - [x] `Illager Warship`, `Better Nether Map` e `Integrated Stronghold` pasan de Solo Server a Ambos: sin ellos en el cliente, el servidor no deja entrar.
  - [ ] Probar la lite en un PC real de 8 GB con gráfica integrada y en Windows. Las medidas de la bitácora son de un PC con Linux y una RX 6600.
- [ ] **Servidor dedicado:**
  - [ ] Mantener `config/NoChatReports/NCR-Common.json` (`demandOnClient: false`) + `config/connectivity.json` (`disableChatVerificationDisconnect: true`).
  - [x] `moonlight-global-datapacks/` (`kannodi-gliders` + `kannodi-skills` + `kannodi-mobs` + `offlinecraft-endrem`) en la raíz del server dedicado: lo instala packwiz automáticamente con `-s server` (ver README), sin copiar nada a `world/datapacks/`.
  - [x] **`Chunky` (`1.3.146`, Solo Server, 0 deps)** instalado (commit `4fde289`).
  - [x] Pregenerar el mundo normal con `/chunky` antes de abrir: hecho con radio 7.000 (769.129 chunks). El Nether no se pregenera, por decisión del dueño del servidor; la primera entrada sin generar congeló el servidor de prueba unos 24 s.
  - [x] Memoria (Kinetic, 18 GB): Startup flags en Custom con opciones Aikar, 14 GB para Minecraft y 4 GB para Java. Con 16 GB para Minecraft llegó a 17,83 de 18 GB.
  - [ ] Configurar `server.properties` (`online-mode`, `view-distance`, `simulation-distance`, `motd`) y empaquetar configs finales (`config/`, `serverconfig/`, `defaultconfigs/`).
  - [ ] *(Al descartarse `Simple Voice Chat`, no hace falta abrir el puerto UDP 24454.)*

## 6. Lote 14 - Aldeanos, aeronaves y optimizacion (2026-12-07)

- [x] ~~**Immersive Pillagers + MCA:**~~ *MCA retirado (2026-12-07), ya no aplica.*
- [ ] **Immersive Pillagers vs raids:** balancear sus asedios junto a `Raided` e `Illager Invasion` (¿se acumulan oleadas o se vuelve imposible?).
- [x] ~~**Immersive Aircraft + Ad Astra:**~~ *Ad Astra retirado (2026-12-07); `immersive_aircraft` solo lo pedía como dep opcional (`mandatory = false`).*
- [ ] **Streams Reflowing + Climate Rivers:** explorar chunks nuevos y comprobar visualmente que los ríos/arroyos con corriente no se pisan con los de `Climate Rivers` ni cortan el terreno; decidir si sobra uno.
- [x] ~~**Luxium + Embeddium:**~~ *Luxium retirado (2026-12-07) por bugs visuales en pre-alpha.*
- [ ] **Buscar alternativa ligera a Luxium para PC potata:** iluminación dinámica sin shaders con buen rendimiento (`Sodium Dynamic Lights 1.0.10` sigue instalado como base).
- [ ] **Ixeris:** medir stutter en vuelo/carga de chunks; si hay conflicto con Embeddium, revisar `logs/latest.log`.
- [ ] **Villager Names:** probar `/villagernames name` y editar `config/serilum/villagernames/customnames.txt` (un nombre por línea; 308 nombres).
- [x] ~~**MCA en servidor dedicado:**~~ *Cerrado/mitigado: MCA se retiró (2026-12-07), con lo que desaparece el `AsyncLocator` → `RejectedExecutionException` al apagar el server.*
- [x] ~~**Sospecha Ixeris ↔ Oculus**~~ — Oculus retirado (2026-12-07), ya no aplica.
- [ ] **Bugs menores de mods nuevos:**
  - [ ] `wrathofpaimon`: tag de pico con coma mal puesta. *(Los bloques `impaled_player_1/2/3` ya tienen su textura corregida por `kubejs/assets/wrathofpaimon/`; los diálogos de MCA ya no aplican, MCA retirado.)*
  - [ ] `devourer-of-gods`: warning de invisibilidad con `view-distance=10`. Pide visión 12 y simulación 8: se ponen a mano antes de la pelea con `servercore settings view_distance 12` y `servercore settings simulation_distance 8`.

- [x] **Jewelry `unique_lightning_necklace/ring` y `unique_soul_necklace/ring`:** confirmado que no existen en el registro; quitados de `jewelry.json`.
- [ ] **Raids con pillagers voladores (gyrodyne):** hoy solo salen en las hordas de Immersive Pillagers (`ticksBetweenWaves = 240000`), no en las raids de aldea. Decidir si se acortan las hordas o se meten en las raids por datapack.

---

## 7. Lote 15 — Pruebas de la ronda 2026-12-08

Cambios de esta ronda: 11 mods nuevos (Marium's Soulslike Weaponry + AttributeFix, Too Many Bows, Fireproof Boats, Illager Warship, Shield Expansion, Aquamirae + Fragmentum, Storage Drawers, Goblin Traders y Simple Online Radio), `Wicked Paintings` (fork propio, ya incluido en el repo), retirados `Immersive Paintings` y `Responsive Shields`, y ajustes de KubeJS, gliders, Carry On, Majrusz, Jewelry, Death Finder, Ragdollified y Better Blood Overlay. Registro completo en [bitacora-configs.md](./bitacora-configs.md).

> **Tracker de pruebas:** actualizado a **v4 (91 pruebas)** en `https://claude.ai/artifact/6fz6U4Ybxa2EV65Ju6Bcnq` con toda la ronda 2026-12-08 (240 mods).

- [ ] **Arranque limpio:** `packwiz-installer` con `-s client` y `-s server` (exit 0) y revisar `logs/latest.log` por `ERROR`, `FATAL` o mixins rotos. Incluye `Wicked Paintings`, que ya va en el repo; colocar un cuadro con una URL ya está probado en juego (2026-12-21).
- [ ] **Mods nuevos:** que cargan sin crash y aparecen en su sección de creativo o de config:
  - [ ] `Marium's Soulslike Weaponry` + `AttributeFix`: armas nuevas y atributos sin errores en el log; probar también sus 8 teclas nuevas (Z, Alt der., J, Y, Alt izq., K, M, N) y confirmar que `Alt izq.` (habilidad) no estorba al gatear de `Crawl on Demand`.
  - [ ] `Too Many Bows`, `Shield Expansion` e `Illager Warship`: crafteo y uso básico.
  - [ ] `Fireproof Boats` y `Aquamirae` (beta, con `Fragmentum` como dependencia): que la barca no arde en lava y que Aquamirae carga en worldgen.
  - [ ] `Storage Drawers`: colocar y abrir un cajón (no verificado si choca con `Lootr` o `Carry On`).
  - [ ] `Goblin Traders` (dep. `Framework 0.8.0`): que aparecen goblins comerciantes y que `Enchantment`/reparación/comercio de aldeanos no se rompen.
  - [ ] `MineVegas Casino`: colocar una mesa/máquina, apostar con lingotes y revisar que no pierde ítems al cerrar la GUI ni al desconectar; probar blackjack/ruleta en multijugador y que no choca con `Create` (movimiento de bloques).
  - [ ] `Pool Table`: colocar la mesa, jugar una partida de 8-ball entre dos jugadores (cámara de bola, tiro, bolsillos) y guardar tacos en el soporte.
  - [ ] `Simple Online Radio`: abrir la radio y revisar el tráfico a `nmsrb95.com` (lo usa el autor para actualizaciones, emisoras y votos). Decidir si pasa a solo cliente.
- [x] **Descarga de CurseForge:** verificado en vivo con `packwiz-installer` que `goblin-traders` y `simple-online-radio` descargan sin bloqueo; solo `Custom Nether Portals` bloquea (ver [README.md](../README.md)).
- [ ] **Mensajes de muerte (KubeJS):** `kubejs/server_scripts/death_messages.js`. Al morir sale siempre el mensaje normal de Minecraft y, en el 5 % de las muertes, también una de las 7 frases. Las coordenadas solo las ve el jugador que murió. Ya no hace falta cambiar `showDeathMessages` a mano.
- [ ] **Death Finder:** avisa de jugadores (`player_deaths = true`) y mascotas (`pet_deaths = true`); las muertes de aldeanos y entidades con nombre están apagadas en `config/deathfinder-server.toml`.
- [ ] **Gliders (`kubejs/startup_scripts/gliders_fire_resistant.js`):** el paraglider de netherite y el de diamante no se queman en lava o fuego, y su durabilidad no baja (`setMaxDamage(0)`). Confirmar también que el resto de gliders sigue con durabilidad normal.
- [ ] **Carry On (`config/carryon-common.toml`):** no se pueden recoger barcos de `Small Ships` ni vehículos de `Vehicle`; `quark:totem` también está bloqueado. Confirmar que los spawners no se pueden cargar (`minecraft:spawner` en `forbiddenTiles`).
- [ ] **Majrusz + Friends & Foes:** `block_illusioner_from_joining_raids = false` en `config/majruszsdifficulty.json`. Comprobar que los Illusioners de Friends & Foes aparecen en raids.
- [ ] **Jewelry (+5 % en `config/jewelry/items_v8.json`):** revisar en juego que los atributos suben levemente y que no se rompe el balance de los 50 ítems. Los `unique_lightning_*` y `unique_soul_*` no existen (ver arriba).
- [ ] **Ragdollified (`config/ragdollified-*.toml`):** `renderDistance = 150`, `explosionLaunchSpeed = 28`, `verticalLift = 0.45`, `ragdollLifetime = 500`. Probar una muerte con explosión y comprobar que las partes no desaparecen antes de tiempo.
- [x] ~~**Better Blood Overlay**~~ retirado el 2026-12-10. (`config/betterbloodoverlay_1_20_1-client.toml`):** sin viñeta ni efectos de choque; `bloodOnSkinOverlay = false` y `bloodAmount = 1.1953125`.
- [ ] **Immersive Melodies:** `mobInstrumentDropFactor = 0.1` en `config/immersive_melodies.json`.

---

## 8. Lote 16 — Cataclysm y mobs (2026-12-09)

Añadidos **6 mods** (`241 → 247` en su momento; el pack cerró en **245** tras los retiros del 2026-12-10): `L_Ender's Cataclysm 3.31`, `Lionfish API 3.0`, `Mowzie's Mobs 1.8.2`, `Saint's Dragons 0.9.88`, `Skarrier Mobs 1.1.3` y `Cataclysmic Combat 1.4.1`. Los 6 jars están en `mods/`, los 6 `.pw.toml` creados y `packwiz refresh` completado (`packwiz list` los reconoce). Registro en [bitacora-configs.md](./bitacora-configs.md).

- [x] **Dependencias resueltas:** GeckoLib `4.8.6` cubre Mowzie's (`[4.4.2,)`), Saint's (`[4.8.1,)`) y Skarrier; Curios `5.14.1` presente. **No añadir Citadel**: Cataclysm 3.31 no lo declara y Mowzie's 1.8.2 tampoco.
- [x] **Compatibilidad Lionfish/Cataclysm:** `Cursed_Bow_Model` de Cataclysm 3.31 implementa `root()`, que es lo que espera Lionfish 3.0; el crash documentado era Cataclysm 3.16 + Lionfish 3.0.
- [x] **Skarrier:** no existe en Modrinth (404); se usa CurseForge `1566041` / file `9543936`. `packwiz curseforge add` había sobrescrito `mods/geckolib.pw.toml`; restaurado a Modrinth.
- [x] **Arranque limpio:** verificado el 2026-12-09 (menú principal, sin `FATAL` ni `AbstractMethodError`); persistieron solo avisos preexistentes de `born_in_chaos`, `Moonlight` y `Amendments`.
- [ ] **Cataclysm en juego:** generar/entrar a una estructura, comprobar jefes, armas (Cataclysmic Combat se retiró el 2026-12-10).
- [ ] **Mowzie's / Skarrier:** (Skarrier reducido al Tunnel Gore el 2026-12-10) verificar spawns, modelos y animaciones; viejos mundos pueden necesitar chunks nuevos.
- [ ] **EntityCulling:** decidir si añadir los IDs de jefes a `entityWhitelist` en `config/entityculling.json` para evitar que desaparezcan al mirar fuera de cámara.
- [ ] **Docs:** conteos actualizados a `296` jars (`203 Ambos · 44 Solo Cliente · 49 Solo Server`); revisar `docs/mods.md` y el tracker de pruebas si se añaden casos.
- [x] **Saint's Dragons retirado (2026-12-10):** se quitan su `.pw.toml`, su jar y `config/saintsdragons/`. GeckoLib se queda: lo usan Mowzie's, Skarrier y Cataclysm. Sus teclas salen de `docs/keybinds.md` y de `assets/keybinds-kannodi.txt`; el `options.txt` local aún las conserva, sin efecto.
- [x] **FNF:** no estaba en el pack (sin jar, `.pw.toml`, config ni entrada en `index.toml`). No hay nada que quitar.
- [x] **Aether:** en ese momento no estaba instalado (sin jar ni `.pw.toml`); el `aethers_call` de Too Many Bows era solo el nombre de un arco. Se añadió después (The Aether 1.5.2, Lote 17).

## 9. Lote 17 — The Aether (2026-12-10)

- [x] **The Aether 1.5.2 añadido** (Modrinth `YhmgMVyu`, versión `2411kUqF`, `side = "both"`): el jar trae `META-INF/mods.toml` de Forge; el SHA-512 coincide con la API de Modrinth.
- [ ] **Arranque limpio:** `packwiz-installer` con `-s client` y `-s server` (exit 0) y revisar `logs/latest.log` por `ERROR` o `FATAL`. Vigilar Curios: Aether trae embebido `curios-forge 5.6.1` y el pack tiene 5.14.1.
- [ ] **Dimensión Aether en juego:** portal de Glowstone, aterrizar y comprobar que no choca con Terralith, Regions Unexplored, Tectonic ni YUNG's (solo en mundos nuevos).
- [ ] **Keybinds:** comprobar si Aether añade teclas; si las hay, actualizar `docs/keybinds.md` y `assets/keybinds-offlinecraft.txt`.
- [ ] **Nerf al picar −40 % en Vanilla+ Tools:** script único `kubejs/startup_scripts/vanillaplustools-nerf.js` (`ForgeEvents.onEvent`). Falta probar en juego picando con martillo y pala. Ver [balanceo.md](./balanceo.md).

## Magia y clases (2026-12-10)

- [ ] Arreglar los 6 nodos de arma de Skill Tree RPGs que piden `critical_strike` (instalar Critical Strike o cambiarlos por +5 % de daño o velocidad). Ver [magia-y-clases.md](magia-y-clases.md).
- [ ] Probar en el juego contra un dummy: Iron's Firebolt/Fireball y Wizards Fireball tras el buff de netherite.
- [ ] Confirmar en el juego el nerf de Vanilla+ Tools (−40 %).
- [ ] Valorar buff a los anillos de oro (no da nada) y cobre (+0.5 de armadura) de Jewelry.
- [x] Fuego de las explosiones de Majrusz quitado (`deadlier_explosions.fire_chance` = 0, 2026-12-10).
- [ ] Probar en un mundo nuevo que de Skarrier solo aparezca el Tunnel Gore.
- [ ] Multijugador: conseguir el `latest.log` del error de registro con JEI (2026-12-10) y confirmar la causa. Ver [instancia-dev.md](instancia-dev.md#jugar-con-un-amigo-lan-o-e4mc).

## 10. Auditoría PR #5 (2026-12-11)

- [x] **Índice resincronizado** con `scripts/refresh-index.py` tras los retiros y limpiezas del 2026-12-10.
- [x] **Nerf de Vanilla+ Tools:** los dos scripts duplicados (`server_scripts/` y `client_scripts/`) se unificaron en `kubejs/startup_scripts/vanillaplustools-nerf.js` con `ForgeEvents.onEvent`.
- [x] **From The Fog:** `kubejs/server_scripts/ftf_pack_config.js` crea el objetivo `ftf.configOptions` antes de fijar valores, así `ServerEvents.loaded` funciona en mundos nuevos.
- [x] **Aether y Cataclysm:** sin mensajes de login ni botones extra en el menú (`Show Patreon message`, `showLoginNotice` y botones de Aether en `false`).
- [x] **Skill Tree RPGs:** eliminado el override no-op `weapon_skills/definitions.json` (9306 líneas).
- [x] **Saint's Dragons:** limpiadas sus entradas huérfanas en 5 configs.
- [x] **`config/jei/client/jei-client.ini`** añadido a `PRESERVE` (11 archivos).
- [x] **`scripts/descargar-mods.sh`** endurecido: `exit 1` ante errores, limpia `.part`, verifica el hash de jars existentes y soporta sha256.
- [x] **Docs:** conteos, CurseForge (40, `skarrier-mobs` en lugar de `better-blood-overlay`), keybinds y bitácora alineados con el estado real.

## 11. Lote Nether (2026-12-11)

- [x] **Nether expandido (+13 mods, 245 → 258):** `Incendium 5.3.5`, `MNS - Moog's Nether Structures 3.1.0`, `Formations 1.0.4`, `Formations Nether 1.0.5`, `Create: Liquid Fuel 2.2.0-1.20.1`, `NetherPortalFix 13.0.1` y `Better Nether Map 1.2-1.20.1` (Solo Server, en `scripts/server-only-mods.txt`); `Bygone Nether 1.3.2`, `Bosses of Mass Destruction 1.1.2` + `CERBON's API 1.1.0`, `Nether Depths Upgrade 3.1.5`, `Piglin Proliferation 1.20.1-1.2.8` y `Distracting Trims 2.0.5` (Ambos). Todos desde Modrinth, `side = "both"` en el repo. *Hadean Breathe 0.25.7* ya estaba instalado vía CurseForge (no se re-añadió).
- [x] **Compatibilidad TerraBlender:** `nether_region_weight = 0` y los 5 toggles `#nether_biomes` (`blackstone_basin`, `glistering_meadow`, `infernal_holt`, `mycotoxic_undergrowth`, `redstone_hell`) en `false` en [ru-common.toml](../config/regions_unexplored/ru-common.toml) para ceder el Nether a *Incendium*.
- [ ] **Probar en juego:** mundo nuevo (solo chunks nuevos), revisar biomas y estructuras del Nether, jefes de BOMD (Nether Gauntlet, Night Lich, Obsidilith, Void Blossom) y pesca/fauna de lava de NDU; vigilar `logs/latest.log` por conflictos de worldgen.
- [ ] **Probar en el juego (2026-12-13):** choque de avión con `crashDamage` 6, radio 4 y rotura de bloques (¿mata con armadura de hierro o diamante?); Soul Reaper con 5 aliados sin bonus y Soulmass de 35 de vida; que los Dashing Leggings no salgan en JEI ni se crafteen tras reiniciar.
- [ ] **Nullnited Pendant (Nullnite's Echo):** probar las habilidades Solar, Aqua y Void con un colgante cargado (`/give @s nullnite_echo:nullnited_pendant{solar_energy:1000,aqua_energy:1000,void_energy:1000,energy_mode:"solar_mode"}`), con el colgante en la ranura del casco y las dos manos vacías; `Shift + J` cambia de modo. Documentar qué hace cada una y decidir si ocupar el casco es un coste aceptable.
- [x] **Teclas de Touhou (2026-12-14):** defaults sacadas del código y movidas a teclas libres (`K` besar, `L` escoba); ver [keybinds.md](keybinds.md).
- [ ] **Botín (2026-12-13):** al abrir el juego, revisar la config nueva de Relics (`enabledExtendedConfigs: true`) y proponer valores de aparición; probar que los *power points* de Touhou salen menos. Revisar la config de servidor de Immersive Enchanting que se genera al abrir un mundo.
- [ ] **Probar ArPhEx + amuleto ARPHEX (2026-12-14):** craftear el amuleto (hilo / ojo fermentado + ojo de araña + ojo fermentado / lingote de oro), ponerlo en el slot de collar y comprobar que de noche aparecen mobs de ArPhEx, que no se puede quitar en Survival (`binding_curse`) y que no se pierde al morir (`ALWAYS_KEEP`). En Creativo/sin amuleto, comprobar que dejan de aparecer (`/kill @e[type=arphex:spider_recluse]` para limpiar). Revisar en `logs/latest.log` que no salga `[amuleto_artropodos]` y validar `config/ArPhEx Configurations.toml` tras el primer arranque.
- [ ] **Probar lote utilidades SMP (2026-12-16):** *Polymorph* (selector de receta en mesa de crafteo con `FastSuite` y `JEI`), *Chunky* (`/chunky radius` + `start`), *spark* (`/spark tps` + `/spark profiler`) y *Simple Backups* (hacer backup y restaurar para comprobar que `flush=false` no deja chunks incompletos con `FAWS`/`Smooth Chunk Save`).
- [ ] **Probar libros de Iron's Spells (2026-12-20):** en un mundo nuevo, aparecer con el Libro de Hechizos de Hierro ya equipado; salir y volver a entrar sin recibir otro; morir con un libro con hechizos puesto y comprobar que sigue igual; quitarlo y cambiarlo. Revisar en `logs/latest.log` que no salga `[libro_inicial]` ni `[amuleto_artropodos]`.
- [ ] **Jugar el portal de los Endermans (2026-12-20):** ya está probado que las 5 oleadas atacan, de día y mirándolos; falta ver si la dificultad y el tiempo son los adecuados ahora que pelean de verdad. Ver [portales-gateways.md](portales-gateways.md).
- [ ] **Probar los otros 6 portales y la aparición natural (2026-12-20):** abrir cada uno con `/open_gateway ~ ~ ~ kannodi:orcos` (o `piedra`, `illagers`, `nether`, `caos`, `sculk`) en supervivencia, y revisar dificultad, tiempos y premios. Para la aparición, subir `PROB_INICIAL` a 100 en un mundo nuevo y pasar un día.
- [ ] **Probar la segunda tanda de portales (2026-12-20):** `selva`, `aether`, `draugr`, `almas`, `magos`, `end` y, en campo abierto, `raid`. En la raid, comprobar que el Golem de Guerra ataca, que salen 26–33 tótems y 59–68 manzanas doradas y que el tiempo alcanza. Confirmar que las 7 perlas de fábrica ya no salen en JEI.
- [ ] **Probar la tercera tanda de portales (2026-12-20):** `aranas`, `cripta`, `invierno`, `calabazas`, `nether_profundo`, `malditos`, `marea` y `bestias`. En `marea`, comprobar que los Deepling pelean bien en tierra
- [x] **Probar el arma legendaria (2026-12-20):** `/loot give @s loot kannodi:gateways/legendaria` varias veces; debe salir una sola arma cada vez, de Simply Swords, Soulslike, Cataclysm, Too Many Bows o Aether
- [x] **Probar los portales de ArPhEx (2026-12-20):** `/open_gateway ~ ~ ~5 kannodi:plaga` y `kannodi:enjambre`, con y sin amuleto: los bichos deben aparecer y atacar en los dos casos. Comprobar que alejarse más de 100 bloques cierra el portal y que la dificultad es la esperada
- [ ] **Probar SmartCraft con un cliente real (build del 2026-12-23):** entrar al servidor con el jar nuevo en los dos lados y revisar los sectores y la misión del Anillo Smart, los mobs nuevos, los ataques de Matiasmanco y La Pulga de Franco.
