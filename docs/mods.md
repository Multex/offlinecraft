# Catálogo de Mods — Offlinecraft 2026

- **Minecraft:** `1.20.1` · **Forge:** `47.4.28`
- **Metadatos:** [`mods/*.pw.toml`](../mods) del repo (los `.jar` los descarga packwiz al instalar; las excepciones son los 3 jars propios en el repo: `WickedPaintings-forge-2.0.0+1.20.1.jar`, `piratetoken-0.2.0.jar` y `smartcraft-0.1.0-alpha.1.jar`)
- **Instalados actualmente (`✅`):** **296 jars** (**203 Ambos** · **44 Solo Cliente** · **49 Solo Server**; 250 Modrinth + 43 CurseForge + 3 jars propios en el repo)
- **Dependencias obligatorias faltantes:** **0**
- **Bitácora de configs:** [bitacora-configs.md](./bitacora-configs.md)

> **Leyenda de estado y lados:**
> - **Estado:** `✅` Instalado en Prism (catálogo cerrado — 0 pendientes)
> - **Ambos:** necesario en el modpack de server y en el de client.
> - **Solo Cliente:** **NO** va en el servidor dedicado (visuales, audio, UI o libs exclusivas de cliente).
> - **Solo Server:** en multiplayer dedicado basta con tenerlo en el servidor; en cliente solo hace falta para singleplayer.

---

## 1. Optimización — Cliente (8)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Ixeris | `4.6.11+1.20.1-forge` | Solo Cliente | ✅ | Optimizacion de renderizado multihilo (solo cliente; `server_side = unsupported`). Sin deps |
| Embeddium | `0.3.31+mc1.20.1` | Solo Cliente | ✅ | Motor de renderizado (fork de Sodium) |
| EntityCulling | `1.12.2` | Solo Cliente | ✅ | Oculta entidades/bloques fuera de visión |
| ImmediatelyFast | `1.5.5+1.20.4` | Solo Cliente | ✅ | Soporta MC `1.20`–`1.20.4` (aunque el archivo diga `+1.20.4`) |
| Dynamic FPS | `3.11.4` | Solo Cliente | ✅ | Build `+minecraft-1.20.0` (loguea warning menor de `accessTransformers`) |
| Enhanced Block Entities Reloaded | `0.13.3` | Solo Cliente | ✅ | Dep: `MatLib`. Campanas mejoradas desactivadas (`render_enhanced_bells = false`, 2026-12-06): con Amendments la campana se volvía invisible al tocarla |
| Cull Leaves | `4.1.1` | Solo Cliente | ✅ | Dep: `MidnightLib` |
| Farsight | `1.20.1-5.8` | Solo Cliente | ✅ | Dep: `Cupboard` (suave en metadata) |

---

## 2. Optimización — Server y Ambos (15)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| ModernFix | `5.28.9+mc1.20.1` | Ambos | ✅ | Parches de memoria, carga y bugfixes |
| FerriteCore | `6.0.1` | Ambos | ✅ | Ahorro de RAM (opcional en cualquiera de los dos lados) |
| Clumps | `12.0.0.4` | Ambos | ✅ | Agrupa orbes de XP (opcional en cualquiera de los dos lados) |
| Fast Suite | `5.1.2` | Ambos | ✅ | Dep: `Placebo` |
| Connectivity | `1.20.1-7.7` | Ambos | ✅ | Dep: `Cupboard` — timeouts, paquetes y verificación de chat |
| Radium | `0.12.4` | Solo Server | ✅ | Port de Lithium (`config/lithium.properties` ajustado sin choques con ModernFix ✅) |
| Noisiumed | `3.0.6+mc1.20-1.20.1` | Solo Server | ✅ | Optimización de generación de mundo |
| Fast Async World Save | `1.20.1-2.6` | Solo Server | ✅ | Dep: `Cupboard` |
| Smooth Chunk Save | `1.20.1-4.4` | Solo Server | ✅ | Dep: `Cupboard` (`logPOIRepair: false` aplicado ✅) |
| ServerCore | `1.5.2+1.20.1` | Solo Server | ✅ | Sin deps — optimizaciones de TPS, *Entity Activation Range* y ajustes dinámicos (configurar en dedicado) |
| Icterine | `1.3.0` | Solo Server | ✅ | Build `1.20.0-1`, carga sin errores en 1.20.1 |
| Structure Layout Optimizer | `1.0.12+1.20.1-forge` | Solo Server | ✅ | Dep: `Resourceful Config` ✅ — acelera colocación Jigsaw (Octree + deduplicate pools ✅) |
| Chunk Sending | `1.20.1-4.1` | Solo Server | ✅ | CurseForge — Dep: `Cupboard` ✅ — prioriza envío de chunks sin lags |
| Chunky | `1.3.146` | Solo Server | ✅ | Lote util 2026-12-16 — Modrinth — sin deps — pregeneración de chunks (`/chunky radius <r>` + `/chunky start`); en `scripts/server-only-mods.txt` |
| spark | `1.10.53-forge` | Solo Server | ✅ | Lote util 2026-12-16 — Modrinth — sin deps — profiler de TPS/MSPT (`/spark profiler`, `/spark tps`); en `scripts/server-only-mods.txt` |

---

## 3. Visual / Gráficos / Audio (22)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Ragdollified | `1.1.1-hotfix-RELEASE` | Ambos | ✅ | Sin deps (Curios opcional). Ragdolls **solo de jugadores** (`enableMobRagdolls = false`). Tuning 2026-12-08: explosiones 28 bloques/s, golpe final en extremidades ×7, `verticalLift` 0.45, `renderDistance` 150. Detalle en [bitacora-configs.md](./bitacora-configs.md) |
| Immersive Melodies | `0.8.6+1.20.1` | Ambos | ✅ | Sin deps — instrumentos para tocar melodías (y MIDI). **No** depende de `Melody`; la dependencia de `Melody` es solo de `FancyMenu`. `mobInstrumentDropFactor` 0.1 |
| Sodium Dynamic Lights | `1.0.10` | Solo Cliente | ✅ | Lote 8 — Dep: `Sodium Options API` ✅; funciona sobre `Embeddium` — luz dinámica |
| Continuity | `3.0.0+1.20.1.forge` | Solo Cliente | ✅ | **Mod Fabric vía Connector** (Deps: `Sinytra Connector`, `Forgified Fabric API`) |
| Not Enough Animations | `1.12.7` | Solo Cliente | ✅ | Animaciones extra en tercera persona |
| 3D Skin Layers | `1.11.4` | Solo Cliente | ✅ | Capas 3D en skins |
| Audio Improvements | `2.0.1` | Solo Cliente | ✅ | Dep: `YACL` |
| Sound Physics Remastered | `1.20.1-1.5.1` | Solo Cliente | ✅ | Estrictamente Solo Cliente (no se incluyó `Simple Voice Chat`) |
| Weather Glass | `0.6.2` | Solo Cliente | ✅ | Lluvia y escarcha en cristales |
| Falling Leaves (Forge) | `2.1.2` | Solo Cliente | ✅ | Hojas cayendo de los árboles |
| Better Third Person | `1.9.0` | Solo Cliente | ✅ | Cámara libre 3ª persona; probar `MATCH_VERSION` con server |
| Cave Dust | `2.0.4` | Solo Cliente | ✅ | Dep: `Architectury` ✅ — nativo Forge |
| Neko's Enchanted Books | `1.19.3-2.0.3` | Solo Cliente | ✅ | Rango `[1.19.3,1.20.5)` — texturas únicas por encantamiento |
| Presence Footsteps [FORGE] | `1.0.0` | Solo Cliente | ✅ | Port Forge (`presence-footsteps-forge`) |
| AmbientSounds | `6.3.12` | Solo Cliente | ✅ | Lote 2026-12-13 visual — Modrinth — Dep: `CreativeCore` ✅ — ambiente sonoro según bioma, hora y altura. ⚠️ Suma con `Sound Physics`, `Presence Footsteps` y `Audio Improvements`: revisar que el audio no quede saturado |
| Subtle Effects | `1.15.3` | Ambos | ✅ | Lote 2026-12-13 visual — Modrinth — Dep: `Fzzy Config` ✅ — tiene que estar también en el servidor: si falta, el cliente crashea al ver en el suelo un objeto con rareza — partículas y sonidos pequeños (chispas, salpicaduras, polvo al pisar…); trae compat con `Lootr`. Posible solape con `Cave Dust` |
| Particle Rain | `4.0.4` | Solo Cliente | ✅ | Lote 2026-12-13 visual — Modrinth — sin deps — lluvia y nieve con partículas y salpicaduras |
| Swinging Lanterns | `1.20.1-2.1.3` | Solo Cliente | ✅ | Lote 2026-12-13 visual — Modrinth — sin deps — los faroles se balancean; trae compat con Embeddium y `Create` |
| Elytra Physics | `2.6.2` | Solo Cliente | ✅ | Lote 2026-12-13 visual — Modrinth — sin deps — física de capa y élitros; elegido como complemento de `Do a Barrel Roll` |
| Beautiful Campfires | `1.0.1` | Ambos | ✅ | Lote 2026-12-13 visual — Modrinth — sin deps — hogueras distintas según la madera |
| Sooty Chimneys | `1.3.4` | Ambos | ✅ | Lote 2026-12-13 visual — Modrinth — sin deps — chimeneas con humo. Logro `just_dont_breathe_it_in` con icono no soportado (error de carga inofensivo) |
| Chimes | `2.1.1` | Ambos | ✅ | Lote 2026-12-13 visual — Modrinth — sin deps — campanillas de viento |

---

## 4. UI / QoL / Utilidad / Transporte (39)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Default Options | `18.0.5+forge-1.20.1` | Solo Cliente | ✅ | Reparte las teclas del pack desde `config/defaultoptions/keybindings.txt` sin pisar el `options.txt` del jugador (2026-12-20) — Modrinth — sin deps |
| Villager Names | `9.0` | Ambos | ✅ | Nombres de aldeanos; lista propia en `config/serilum/villagernames/customnames.txt`. Dep: `Collective [8.84,)` |
| Immersive Aircraft | `1.5.0` | Ambos | ✅ | Biplanos, zeppelines y aeronaves. Dep **opcional**: `Ad Astra [1.15.6,)` (`mandatory = false`, no instalado) |
| Small Ships | `2.0.2` | Ambos | ✅ | Lote 9 — sin deps — barcos con velas y cañones |
| Skin Restorer | `2.11.1+1.20-forge` | Solo Server | ✅ | Lote 8 — sin deps — skins en el server offline (`/skin set`); en `scripts/server-only-mods.txt` |
| Jade | `11.13.3` | Ambos | ✅ | Inspector HUD (server envía info extra de bloques/entidades) |
| AppleSkin | `2.5.1+mc1.20.1` | Ambos | ✅ | Opcional en server (sincroniza saturación exacta al cliente) |
| Better Advancements | `0.6.0.73` | Solo Cliente | ✅ | Interfaz de logros mejorada |
| Chat Heads | `0.15.7` | Solo Cliente | ✅ | Cabeza del jugador en el chat |
| No Chat Reports | `1.20.1-v2.2.6` | Ambos | ✅ | Opcional por lado (`demandOnClient = false` para server privado) |
| Carry On | `2.1.2.7` | Ambos | ✅ | Configurado `maxDistance = 1.5` (solo lo que está pegado a ti), `pickupPlayers = false` y blacklist `minecraft:spawner` / `lootr:*` ✅ |
| Visual Workbench | `8.0.1` | Ambos | ✅ | Dep: `Puzzles Lib` |
| Not Enough Recipe Book | `0.4.1` | Ambos | ✅ | Deps: `Architectury`, `OctoLib` |
| OpenBlocks Elevator | `1.20.1-1.9.2-forge` | Ambos | ✅ | Bloques elevadores |
| Waystones | `14.1.21` | Ambos | ✅ | Dep: `Balm` |
| Lootr | `0.7.35.94` | Ambos | ✅ | Obligatorio en ambos lados — loot individual por jugador |
| Death Finder | `8.0.1` | Ambos | ✅ | Dep: `Puzzles Lib` — cliente **obligatorio** (`MATCH_VERSION`) |
| KubeJS | `2001.6.5-build.26` | Ambos | ✅ | Scripts de servidor, cliente y startup. Deps: `Rhino` ✅, `Architectury` ✅. Mensajes de muerte (`death_messages.js`), portales naturales y agresividad (`portales_naturales.js`, `gateways_agresivos.js`), gliders en Curios/indestructibles, amuleto ARPHEX, libros de magia, nerf de Vanilla+ Tools, retirada de Dashing Leggings y config de FTF |
| Horseman | `1.3.17` | Ambos | ✅ | QoL de rienda/valla en caballos (cuerno es 1.21+) |
| MmmMmmMmmMmm | `2.0.12-forge` | Ambos | ✅ | Dep: `Moonlight Lib` — Target Dummy para medir DPS |
| Custom Nether Portals | `3.0.0` | Ambos | ✅ | Deps: `Architectury` ✅, `NightLib` ✅ |
| Minecraft Transit Railway | `4.0.5+1.20.1` | Ambos | ✅ | 84 MB — **NO instalar NTE**; probar render con `Embeddium` |
| JEI | `15.75.0.244` | Ambos | ✅ | Deps: `MezzConfig` ✅, `MezzConfigGUI` ✅; server opcional pero recomendado |
| Studious Keybinds | `1.0.10-beta.1` | Solo Cliente | ✅ | Exige Forge ≥`47.4.10` ✅ |
| Backpacked | `3.0.9` | Ambos | ✅ | Dep: `Framework 0.8.0` ✅ — slot propio, no Curios |
| Ok Zoomer | `5.4.0-beta.9+forge` | Solo Cliente | ✅ | Sin deps externas; embebe `wrench_wrapper` — zoom configurable |
| FancyMenu | `3.11.1` | Solo Cliente | ✅ | Deps: `Konkrete` ✅, `Melody` ✅. Logo de Offlinecraft en el menú principal (layout en `config/fancymenu/customization/`) — Lote 7 |
| Crawl on Demand | `1.3.0` | Ambos | ✅ | Sin deps (solo Forge). Gatear con tecla: *Crawl* (mantener) en `Alt izq.`, *Toggle Crawl* sin asignar (teclas del pack) — Lote 7 |
| Fireproof Boats | `1.20.1-1.0.3` | Ambos | ✅ | Barcos que no se queman en lava/fuego. Sin deps |
| Storage Drawers | `1.20.1-12.15.1` | Ambos | ✅ | Cajones de almacenamiento. Sin deps |
| Simple Online Radio | `9.2` | Ambos | ✅ | CurseForge (NMSRB95). Radio en bloque/ítem portátil. Sin deps. **Se conecta a `nmsrb95.com`** (comprobación de actualizaciones, lista de emisoras, favoritos y votos). **No subir a la 10.0:** envía el UUID del jugador a esa web cada vez que entra a un mundo, aunque la sincronización de favoritos esté apagada |
| NetherPortalFix | `13.0.1` | Solo Server | ✅ | Lote Nether — Modrinth — arregla los destinos de retorno al usar portales del Nether; usa `Balm` ✅ ya instalado; en `scripts/server-only-mods.txt` |
| Better Nether Map | `1.2-1.20.1` | Ambos | ✅ | Lote Nether — Modrinth — mapas legibles en el Nether y dimensiones tipo cueva. El cliente también lo necesita: registra 3 objetos y el servidor echa a quien no lo tiene (2026-12-22) |
| Mouse Tweaks | `2.25.1` | Solo Cliente | ✅ | Lote 2026-12-13 visual — Modrinth — sin deps — arrastrar para repartir y rueda para mover ítems |
| ClickThrough Plus | `3.5.1+1.20.1` | Solo Cliente | ✅ | Lote 2026-12-13 visual — Modrinth — Dep: `Architectury` ✅ — clic a través de carteles y marcos para abrir el cofre de detrás |
| Loot Journal | `7.1.0` | Solo Cliente | ✅ | Lote 2026-12-13 visual — Modrinth — Dep: `Fragmentum` ✅ — avisos animados al recoger ítems |
| Do a Barrel Roll | `3.5.6+1.20.1` | Ambos | ✅ | Lote 2026-12-13 visual — Modrinth (`6FtRfnLg`, build Forge nativa de 2024; la Fabric va por 3.6.1) — sin deps (config con `YACL` ✅) — vuelo con élitros libre, con alabeo. Va en ambos lados para sincronizar el giro en multijugador. ⚠️ Probar con `Better Third Person`/`Ok Zoomer` (tocan `Camera.setup`) y con los planeadores |
| Polymorph | `0.49.11+1.20.1` | Ambos | ✅ | Lote util 2026-12-16 — Modrinth (`beta`, única rama 1.20.1) — sin deps externas (`spectrelib 0.13.17` embebida; compat `FastSuite` ✅ y `JEI` ✅) — selector de receta cuando dos mods chocan en el crafteo |
| Simple Backups | `1.20.1-3.1.19` | Solo Server | ✅ | Lote util 2026-12-16 — Modrinth — sin deps (`displayTest = IGNORE_ALL_VERSION`) — backups automáticos del mundo; en `scripts/server-only-mods.txt` |

---

## 5. Tech / Construcción / Decoración (16)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Advanced Netherite | `2.1.3` | Ambos | ✅ | Tiers extra de armadura/herramientas de Netherite |
| Netherite Tweaks | `1.2.3` | Ambos | ✅ | Fix de spawn de Ancient Debris en biomas modded (no choca con Advanced Netherite) |
| Another Furniture | `1.20.1-3.0.4` | Ambos | ✅ | Muebles y decoración vanilla-friendly |
| Create | `6.0.8` | Ambos | ✅ | Flywheel 1.0 embebido (**no** bajar Flywheel suelto) |
| Fairy Lights | `7.0.0` | Ambos | ✅ | Luces colgantes decorativas |
| Whimsy Deco | `1.2` | Ambos | ✅ | Dep: `GeckoLib` — decoración cosmética |
| Quark | `4.0-462` | Ambos | ✅ | Dep: `Zeta` ✅ — requerido por `IDA`/`ISS`, añade mecánicas/bloques vanilla+ |
| Supplementaries | `3.1.45` | Ambos | ✅ | Dep: `Moonlight Lib` ✅ — requerido por `IDA`/`ISS` |
| Amendments | `2.2.6` | Ambos | ✅ | Dep: `Moonlight Lib` ✅ — requerido por `IDA` |
| Diagonal Fences | `v8.1.5-1.20.1-Forge` | Ambos | ✅ | Dep: `Puzzles Lib` ✅ — embebe `Diagonal Blocks`; añade bloques nuevos |
| Wicked Paintings | `2.0.0+1.20.1` | Ambos | ✅ | Fork propio en el repo (`mods/WickedPaintings-forge-2.0.0+1.20.1.jar`, con soporte para GIFs animados; build del 2026-12-21, sha256 `5d18378a…`); dep: `Architectury >= 9.2.14` ✅ |
| Pirate Token | `0.2.0` | Ambos | ✅ | Mod propio en el repo (`mods/piratetoken-0.2.0.jar`, MIT, sha256 `b422b03f…`, `modId = piratetoken`). Fichas pirata en el loot de cofres (global loot modifier; compatible con `Lootr` y `Quark`) que desbloquean una tienda de tesoros. Sin deps (Forge `>= 47.4`). ⚠️ Falta probarlo en juego con los mods de cofres |
| MineVegas Casino | `1.1.4` | Ambos | ✅ | CurseForge (byMehd, MIT con atribución). Blackjack, póker, ruleta, tragaperras y más; apuestas con lingotes/diamantes/esmeraldas. `modId = roulettecasino`. Sin deps (solo Forge `>= 47.1.60`) |
| Pool Table | `1.8.1` | Ambos | ✅ | CurseForge (FunkyMonkey95, MIT). Mesa de billar 3x5 para dos jugadores con física de bolas y reglas de 8-ball. Sin deps |
| Create: Liquid Fuel | `2.2.0-1.20.1` | Solo Server | ✅ | Lote Nether — Modrinth — combustible líquido (lava, etc.) para los Blaze Burners de `Create`; en `scripts/server-only-mods.txt` |
| Offgrid | `1.0.7+1.20.1` | Ambos | ✅ | Lote 2026-12-13 — Modrinth `vvgTqF0n`, sin deps (compat opcional con `Create`, `Quark`, `Embeddium`, `Jade`, `Resourceful Lib`, todas dentro de rango) — colocar bloques fuera de la rejilla: desplazados, losas mezcladas, bloques en ventanas, capas y cuadros en cualquier cara. Revisados sus mixins contra los 266 jars: sin `@Redirect`/`@Overwrite` y sin choques; probar en juego `Radium` (`Level.getBlockState`), pistones de `Quark` y `Wicked Paintings` |

---

## 6. Comida / Agricultura / Pesca (12)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Croptopia | `4.0.1` | Ambos | ✅ | Lote 9 — CurseForge — Dep: `EpheroLib` ✅ — cultivos y comidas |
| Croptopia Delight | `2.0.0` | Ambos | ✅ | Lote 9 — CurseForge — Deps: `Croptopia` ✅, `Farmer's Delight` ✅ |
| Farmer's Delight | `1.20.1-1.3.4` | Ambos | ✅ | Mod base de cocina/cultivos |
| Chef's Delight | `1.0.5` | Ambos | ✅ | Dep: `Farmer's Delight` — aldeanos Cook/Chef y casas culinarias |
| My Nether's Delight | `1.10.4-backport.1` | Ambos | ✅ | Dep: `Farmer's Delight` — cocina y cultivos del Nether |
| Ocean's Delight | `1.0.2-1.20` | Ambos | ✅ | Dep: `Farmer's Delight` — ⚠️ textura faltante en `guardian_soup` |
| Display Delight | `1.7.0` | Ambos | ✅ | Dep: `Farmer's Delight` — variante normal instalada |
| Brewin' and Chewin' | `1.20.1-3.2.1` | Ambos | ✅ | Dep: `Farmer's Delight` ✅ — barriles, bebidas y quesos |
| Stardew Fishing | `3.9` | Ambos | ✅ | Lote 11 — CurseForge, sin deps — minijuego de pesca estilo *Stardew Valley* (integración opcional con *Aquaculture*, *Tide*, *Quality Food* y *Nether Depths Upgrade* si están) |
| Nether Depths Upgrade | `3.1.5` | Ambos | ✅ | Lote Nether — Modrinth — peces/fauna de lava, pesca en lava, encantamientos y pociones para mares de lava |
| Ender's Delight | `1.1.4` | Ambos | ✅ | Lote End — Modrinth — Dep: `Farmer's Delight` ✅ — cultivos y comidas del End (chorusflame, voidpepper…) y estructura `end_house`; solo en biomas vanilla del End
| Hands-On Delight | `1.9.0` | Ambos | ✅ | Lote 2026-12-13 — Modrinth — Deps: `Farmer's Delight` ✅, `Diegesis` ✅ — cocina interactiva en el mundo (sin menús) para las estaciones de `Farmer's Delight`; probar con los addons *Delight* |

---

## 7. Combate / Equipamiento / Accesorios (26)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Dynamic Lantern | `2.0.0-mc1.20.1` | Ambos | ✅ | Lote 10 — CurseForge — Deps: `Curios API` ✅, `Architectury` ✅ — farol vanilla en la cintura con físicas y soporte de shaders/luz dinámica |
| Cut Through | `8.0.2` | Solo Cliente | ✅ | Lote 10 — Dep: `Puzzles Lib` ✅ — permite golpear mobs a través de bloques sin colisión (ej. pasto alto) |
| Vanilla+ Tools | `1.20-1.0.4` | Ambos | ✅ | Lote 8 — CurseForge, sin deps — martillos/excavadoras 3×3 estilo vanilla — ⚠️ **nerf de velocidad de picado y excavado −40 %** (script KubeJS `vanillaplustools-nerf.js`, pendiente de probar) |
| Simply Swords | `1.70.2-1.20.1` | Ambos | ✅ | Deps: `Architectury`, `Fzzy Config`, `Kotlin for Forge`, `Simply Tooltips` |
| Better Combat | `1.9.0+1.20.1` | Ambos | ✅ | Combate/animaciones elegido junto a `Simply Swords` |
| Combat Roll | `1.3.3+1.20.1` | Ambos | ✅ | Deps: `playerAnimator`, `Cloth Config` |
| Fantasy Armor (Medieval Series) | `1.3.1-1.20.1` | Ambos | ✅ | Dep: `GeckoLib` |
| Artifacts | `9.5.20` | Ambos | ✅ | Deps: `Curios API`, `Cloth Config`, `Architectury` — ⚠️ **nerfear botas de velocidad** |
| Relics | `0.8.0.13` | Ambos | ✅ | Deps: `Curios API`, `OctoLib` |
| Reliquified Artifacts | `0.5` | Ambos | ✅ | Deps: `Relics`, `Artifacts`, `Curios API`, `OctoLib` — reescribe ~35% de Artifacts |
| Elytra Slot | `6.4.4+1.20.1` | Ambos | ✅ | Deps: `Curios API`, `Caelus API` |
| Charm of Undying | `6.5.0+1.20.1` | Ambos | ✅ | Dep: `Curios API` |
| Gliders | `1.2.0` | Ambos | ✅ | Embebe `PalladiumCore` + `playerAnimator` (arrancó sin conflictos) Netherite y diamante indestructibles (KubeJS `gliders_fire_resistant.js`). |
| Jewelry (RPG Series) | `2.4.0+1.20.1` | Ambos | ✅ | Deps: `Spell Power Attributes`, `Structure Pool API` Pesca a 0.47 % desde el 2026-12-10. |
| Cult of Azazel | `1.1.4.12` | Ambos | ✅ | Lote 12 — CurseForge (`modId` `netherman`) — estructura tipo mansión en el Nether; dep. obligatoria de `Wrath of Paimon`. Sin deps propias |
| Entropy Lib / Cosmic Entropy | `0.0.2` | Ambos | ✅ | Lote 12 — CurseForge (`modId` `cosmicentropy`) — framework de shaders/luces/partículas; dep. obligatoria de `Wrath of Paimon` (`[0.0.1,)`). Exige Forge `[47.4.10,48)` |
| VzlingLib | `0.98.8` | Ambos | ✅ | Lote 12 — Modrinth (`modId` `vzling`) — librería de Vzling; dep. obligatoria de `Hadean Breathe` (`[0.98.8,)`). Sin deps propias |
| Hadean Breathe | `0.25.7` | Ambos | ✅ | Lote 12 — CurseForge — jefes del Nether; requiere `vzling ≥ 0.98.8` |
| Cult of Azazel: Wrath of Paimon | `0.0.3` | Ambos | ✅ | Lote 12 — CurseForge — addon de `Cult of Azazel` (Paimon, misiones, recompensas, castillo); requiere `geckolib [4.4.9,5.0.0)` ✓, `netherman` y `cosmicentropy` |
| Devourer of Gods | `1.2.0-hotfix1` | Ambos | ✅ | Lote 12 — CurseForge (`modId` `dog`) — jefe de Terraria Calamity; requiere `geckolib [4.8,5.0)` ✓ y `cloth_config` opcional. Incompat con `Entity Culling` (5 entidades en whitelist) |
| Cosmetic Armor Reworked | `1.20.1-v1a` | Ambos | ✅ | CurseForge (`modId` `cosmeticarmorreworked`) — set visual + funcional y armadura oculta en la skin; sin deps propias (solo `forge [47,)`). Tecla `cos.key.opencosarmorinventory` |
| Marium's Soulslike Weaponry | `1.4.10-1.20.1-forge` | Ambos | ✅ | Armas estilo Soulslike. Deps: `Geckolib` ✅, `AttributeFix` ✅, `Ranged Weapon API` ✅ |
| Too Many Bows | `4.2.3` | Ambos | ✅ | Arcos y ballestas nuevas. Deps: `Curios` ✅ (`[5.7.0+1.20.1,)`), `Architectury` ✅ |
| Shield Expansion | `1.3.7` | Ambos | ✅ | Escudos nuevos. Deps **opcionales**: `Cloth Config`, `Better Combat`, `Savage & Ravage`, `Mining Master` |
| Aquamirae | `7.1.14` (beta) | Ambos | ✅ | Armas/aventura. Deps: `Fragmentum` ✅ (`[5.0.0,)`), `Geckolib` ✅ (`[4.8.0,)`) |
| Distracting Trims | `2.0.5` | Ambos | ✅ | Lote Nether — Modrinth — las armaduras con trim de oro calman a los piglins. Sin deps |

---

## 8. Magia / Clases RPG / Skill Trees (14)

> Toda la serie **Spell Engine / RPG Series** usa builds nativas de **Forge 1.20.1** (sin `Sinytra Connector`).

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Iron's Spells 'n Spellbooks | `3.16.4` | Ambos | ✅ | Deps: `GeckoLib`, `playerAnimator`, `Curios API`, `Iron's Lib` (Forge ≥47.4.0 ✅) Análisis y equipo en [magia-y-clases.md](magia-y-clases.md). Pyrium solo en la Citadel. Todos empiezan con el Libro de Hechizos de Hierro equipado y los libros puestos en Curios no se pierden al morir (KubeJS). |
| Spell Engine | `1.10.10+1.20.1` | Ambos | ✅ | Deps: `Cloth Config`, `playerAnimator`, `Spell Power Attributes` (Curios opcional) |
| Spell Power Attributes | `1.6.1+1.20.1` | Ambos | ✅ | Sin deps — base de daño/atributos mágicos de la serie RPG |
| Runes | `1.3.2+1.20.1` | Ambos | ✅ | Sin deps — munición/crafteo de hechizos |
| Archers (RPG Series) | `3.1.4+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Ranged Weapon API`, `Structure Pool API` |
| Rogues & Warriors (RPG Series) | `3.1.3+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Structure Pool API` **Buff 2026-12-10:** Berserker con dureza, Assassin +1 de armadura. |
| Wizards (RPG Series) | `3.1.3+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Structure Pool API` (`Runes` opcional) **Buff 2026-12-10:** bastones de netherite 9, túnicas de netherite +40 %, túnicas +1 de armadura. Ver [magia-y-clases.md](magia-y-clases.md). |
| Paladins & Priests (RPG Series) | `3.1.3+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Shield API`, `Structure Pool API` (`Runes` opcional) **Buff 2026-12-10:** Crusader con dureza, túnicas +1 de armadura. |
| Relics (RPG Series) | `1.4.0+1.20.1` | Ambos | ✅ | Dep: `Spell Engine` (distinto al `Relics` de SSKirillSS) |
| Pufferfish's Skills | `0.19.2` *(beta)* | Ambos | ✅ | Motor base de Skill Trees (tecla `K`, sin árboles propios) |
| Default Skill Trees | `1.1` | Solo Server | ✅ | Deps: `Pufferfish's Skills`, `Pufferfish's Attributes` — ⚠️ verificar formato con Skills `0.19.2` |
| Iron's Spells Dynamic Skill Trees | `1.1.0` | Ambos | ✅ | Deps: `Iron's Spells`, `Pufferfish's Skills`, `Pufferfish's Attributes`, `Pufferfish's Unofficial Additions` |
| Skill Tree (RPG Series) | `1.6.2+1.20.1` | Ambos | ✅ | Deps: `Pufferfish's Skills`, `Spell Engine` (+ `Pufferfish's Attributes` / las 4 clases RPG) Nodos de clase reajustados el 2026-12-10. ⚠️ 6 nodos de arma piden `critical_strike`, que no está instalado. |
| Immersive Enchanting | `6.0.1` (beta) | Ambos | ✅ | Lote 2026-12-13 — Modrinth `DfWQAvS4` — Dep: `AlfinoLib` ✅ — rehace la mesa de encantar: cada encantamiento se desbloquea con *Ancient Books* (loot de estructuras) y se guarda en librerías cinceladas. Defaults (`serverconfig/immersiveenchanting-server.toml`): `enchantedBookLootMode = "REPLACE"` (los libros encantados del loot pasan a *Ancient Books*) y `disableEnchantedBookTrades = true` (los bibliotecarios dejan de vender libros encantados). 3 errores de carga inofensivos: costes para objetos de 1.21 (`breeze_rod`, `wind_charge`, `heavy_core`). Los 71 encantamientos de otros mods tienen su coste en el datapack `offlinecraft-enchanting` (68 activos y 3 maldiciones apagadas); si se añade un mod con encantamientos, hay que crearle los suyos. |

---

## 9. Mobs / Raids / Dificultad / Eventos (33)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Immersive Pillagers | `0.1.6` | Ambos | ✅ | Saqueadores con asedios y estructuras. Deps: `Immersive Aircraft [1.4.1,)`, `Immersive Melodies [0,)` |
| P.E.K.K.A. Craft | `1.1-1.20.1` | Ambos | ✅ | Lote 8 — CurseForge — Dep: `GeckoLib` ✅ — Mini P.E.K.K.A. compañero invocable |
| Illager Invasion | `8.0.7` | Ambos | ✅ | Dep: `Puzzles Lib` — nuevos illagers y raids |
| It Takes A Pillage | `1.0.3` | Ambos | ✅ | Pillagers, asedios y campamentos |
| Friends & Foes | `5.0.6` | Ambos | ✅ | Dep: `Resourceful Lib` (Opcional: `YACL`) |
| Flowery Mooblooms | `2.0.2` | Ambos | ✅ | Dep: `Friends & Foes` |
| Raided | `0.1.6` | Ambos | ✅ | 5 variantes nuevas de illagers en raids (5.º mod de illagers — revisar dificultad) |
| Vanilla Expanded - Orcz | `0.87` | Ambos | ✅ | Orcos, goblins y campamentos — vigilar densidad de spawns y campamentos cerca del spawn |
| Nyf's Spiders | `3.0.2` | Ambos | ✅ | Arañas trepan paredes y techos (AWCAPI embebida) |
| Enderman Overhaul | `1.0.4` | Ambos | ✅ | Deps: `Resourceful Config`, `GeckoLib`, `Resourceful Lib` |
| From The Fog | `1.9.2` | Ambos | ✅ | Mod jar Forge-Fabric instalado (funciona con funciones de datapack, namespace `watching`) — ⚠️ desactivar eventos destructivos. |
| Gateways to Eternity | `4.2.6` | Ambos | ✅ | Deps: `Placebo`, `Apothic Attributes` — portales de oleadas. 24 portales propios (2 de ArPhEx, solo con el amuleto) en el datapack `kannodi-gateways` y aparición natural por KubeJS; ver [portales-gateways.md](portales-gateways.md) |
| Majrusz's Progressive Difficulty | `1.9.10` | Ambos | ✅ | Dep: `Majrusz Library` — escalado por tiempo/progreso elegido **Sangrado desactivado (2026-12-10).** Su `deadlier_explosions` ya no deja fuego (`fire_chance` 0). |
| Wither: Reincarnated | `1.0.5` | Ambos | ✅ | Overhaul completo del Wither — balancear con `Majrusz` y `Gateways` |
| Soul Fire'd | `4.0.11` | Ambos | ✅ | Dep: `Cobweb 1.0.1` ✅ — obligatorio en ambos lados |
| Kung Fu Kitty | `1.0.0` | Ambos | ✅ | CurseForge (`modId: punchingcats`, 0 deps extra; `wolfLikeCats: true` en `punchingcats-server.json` desde 2026-12-06: los gatos atacan como lobos) |
| Born in Chaos | `1.7.5` | Ambos | ✅ | Lote 7 — Deps: `GeckoLib` ✅ (opcionales `Better Combat` ✅, `JEI` ✅) — mobs hostiles nuevos y eventos; vigilar densidad junto a `Majrusz` y los mods de raids |
| Born In Configuration | `4.0` | Ambos | ✅ | Lote 7 — CurseForge (`modId: borninconfiguration`); config ampliada de `Born in Chaos` (pide `≥1.7.5`) |
| Raids: Enhanced | `1.0.2` | Ambos | ✅ | Lote 7 — Dep: `FDLib` ✅ — minijefes en raids (6.º mod que toca raids — revisar dificultad) |
| Ghost Villager | `1.0.0` | Ambos | ✅ | CurseForge (`modId` `ghost_villager`) — aldeano fantasma; requiere `architectury [9.2.14,)` ✓. Sin más deps |
| Illager Warship | `1.0.1` | Ambos | ✅ | Barco de ilagers (mobs). Sin deps. El cliente también lo necesita: usa un canal de red obligatorio y el servidor echa a quien no lo tiene (2026-12-22) |
| Goblin Traders | `1.11.5` | Ambos | ✅ | CurseForge (MrCrayfish, MIT). Goblins comerciantes. Deps: `Framework` ✅ (`[0.6.13,)`); opcionales `Catalogue` y `Configured` no instalados |
| L_Ender's Cataclysm | `3.31` | Ambos | ✅ | Modrinth/CurseForge (`551586`) — jefes, mazmorras y armas; `mods.toml` exige `lionfishapi [3.0,)` y Forge `[36.0.42,)`; sin Citadel. Curios API ya instalado (la página CF lo lista) |
| Mowzie's Mobs | `1.8.2` | Ambos | ✅ | Modrinth — jefes clásicos; Dep: `GeckoLib` ✅ (`[4.4.2,)`). Sin Citadel en esta versión |
| Bosses of Mass Destruction | `1.1.2` | Ambos | ✅ | Lote Nether — Modrinth (build Forge) — Nether Gauntlet + Night Lich, Obsidilith y Void Blossom; dep: `CERBON's API 1.1.0` ✅ |
| Skarrier Mobs | `1.1.3-forge-1.20.1` | Ambos | ✅ | CurseForge (`1566041`, file `9543936`) — mobs hostiles estilo MCreator; `GeckoLib` declarado opcional pero presente (`4.8.6`). No está en Modrinth **Desde 2026-12-10 solo genera el Tunnel Gore:** el datapack `kannodi-mobs` anula sus 30 `biome_modifier` y el círculo de golems; quedan las guaridas y túneles del Tunnel Gore. |
| Piglin Proliferation | `1.20.1-1.2.8` | Ambos | ✅ | Lote Nether — Modrinth — variantes de piglins (Alchemist, Traveler) y mejoras a los piglins zombificados. Sin deps |
| Creatures and Beasts: Continued | `1.7.12` | Ambos | ✅ | Lote End — CurseForge (`1197295`) — Dep: `GeckoLib [4.0,4.9]` ✅ — mobs nuevos con spawns propios (no es del End)
| Ender Beetles | `1.0.0` | Ambos | ✅ | Lote End — Modrinth — GeckoLib opcional ✅ — escarabajos y colmenas de endermites en `end_highlands`/`end_midlands`
| PlayfulCats | `1.20.1-1.0.2` | Ambos | ✅ | Lote 2026-12-13 — CurseForge (`1810038`), sin deps ni mixins — los gatos juegan, se acicalan, se abrazan y persiguen lana tirada; modelo/animaciones propios del gato |
| Touhou Little Maid | `1.5.3` | Ambos | ✅ | Lote 2026-12-13 — Modrinth `R0bDWFAW` (= CF `355044`), sin deps (GeckoLib propio embebido; compat opcional con `Curios`, `Cloth Config`, `JEI`, `Jade`, `Farmer's Delight`, `KubeJS`) — doncellas que trabajan (granja, combate, cocina…), altar, hadas y minijuegos. Mixins sin `@Redirect`/`@Overwrite`; comparte `PersistentEntitySectionManager.tick` con el `@Redirect` de `Smooth Chunk Save`, probado en dedicado (carga y descarga de chunks y guardado sin errores). Config en el repo (`config/touhou_little_maid-common.toml`): `MaidFairySpawnProbability = 20` (default 70; zombi = 100; no salen en Nether, End ni Twilight Forest), `ReplaceAllayPercent = 0.2` (default) y 20 loot modifiers sin condiciones en cofres de estructuras vanilla. Con `Patchouli` instalado, cada jugador recibe su manual al entrar por primera vez (`GivePatchouliBook = true`) |
| Touhou Maid: Affection | `1.7.5.3` | Ambos | ✅ | Lote 2026-12-13 — Modrinth `u2V1XW0t` (= CF `1484836`, byte-idéntico) — Dep: `Touhou Little Maid [1.5.0,)` ✅ (opcional: `maid_file_manager`) — interacciones de afecto y sistema de *Bond* (besos, *Lap Pillow*, *Morning Kiss*, *Emergency Rescue*, *Random Gift* y buff *Maid's Prayer*). Añade 5 teclas propias. Mixins sin `@Overwrite` y sin choques de `@Redirect` contra el resto del pack |
| Arthropod Phobia Expansions (ArPhEx) | `6.0.5c` | Ambos | ✅ | Lote 2026-12-14 — Modrinth `k0RPP4IO` — Dep: `GeckoLib` ✅ — terror de arañas e insectos: ~45 mobs por bioma, 10 minijefes, 6 jefes y 2 dimensiones (*The Crawling*, *The Webrooms*). **Opcional por jugador:** sus mobs solo aparecen alrededor de quien lleva el amuleto **ARPHEX** (KubeJS, slot collar de Curios); `vanilla_replacement_mode = 0`. Se empieza **sin** él; hay que craftearlo. Una vez puesto es **permanente**, no se puede quitar: sale con Maldición de ligamiento y no se pierde al morir. Solo decide si el mob nace; después sigue el spawn/despawn normal (jefes persistentes) |

---

## 10. Dimensión / Biomas / Progresión del End (14)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Deeper and Darker | `1.3.3` | Ambos | ✅ | Dimensión *The Otherside*, mobs y equipo sculk |
| YUNG's Cave Biomes | `1.20.1-Forge-2.0.5` | Ambos | ✅ | Deps: `YUNG's API`, `TerraBlender`, `GeckoLib` |
| End Remastered | `5.3.3-R-1.20.1` | Ambos | ✅ | 12 ojos para el End — probar interacción con `Lootr` e `Integrated Stronghold` (marcos antiguos vía datapack `offlinecraft-endrem`) |
| Regions Unexplored | `F-0.5.6+1.20.1` | Ambos | ✅ | Dep: `TerraBlender` ✅ — +70 biomas con bloques propios; balanceado con `Terralith` y `Tectonic` en `terrablender.toml` ✅ |
| Jaden's Nether Expansion | `2.3.5` | Ambos | ✅ | Dep: `Elysium API` ✅ — revisar peso del Nether junto a `Regions Unexplored` |
| Incendium | `5.3.5` | Solo Server | ✅ | Lote Nether — Modrinth — overhaul de biomas, terreno (altura 192) y estructuras del Nether; en `scripts/server-only-mods.txt` |
| End's Phantasm | `1.4-forge` | Ambos | ✅ | Sin deps — `general.dragon_fight.obsidian_tower.beautify = true` (valor por defecto, 2026-12-07; estaba en `false` solo por `YUNG's Better End Island`, ya quitado) |
| Ender Trigon | `1.20.1-1.1` | Ambos | ✅ | Lote 7 — Modrinth — dragón de 3 cabezas con ataques nuevos (carga con fuego, atrapar, embestida que rompe bloques, huevos de dragones bebé domesticables); revisado en el jar: trae `CrackersLib 0.3.2.1` embebida (JarJar), sin otras deps. Mixins sobre el dragón sin choque: ModernFix inyecta en `render`/`aiStep` y Trigon solo reemplaza la geometría del modelo y empuje/montura; Phantasm y Amendments tocan `DragonFireball` sin `@Overwrite`. Sin `YUNG's Better End Island` en el pack: la isla principal es la vanilla, con las torres de `End's Phantasm`. Vida del dragón en 450 por el datapack `kannodi-mobs` |
| Nullnite's Echo | `1.1-forge` | Ambos | ✅ | Deps: `End's Phantasm` ✅, `playerAnimator` ✅ — addon pequeño de `End's Phantasm` |
| The Aether | `1.20.1-1.5.2` | Ambos | ✅ | Modrinth `YhmgMVyu` — dimensión de islas flotantes. Forge (`META-INF/mods.toml`, `loaderVersion [47,)`) aunque el nombre del jar diga `neoforge`. Deps: `Curios` ✅ (`[5.3.1+1.20.1,)`); embebidos `MixinExtras`, `Nitrogen`, `Cumulus` y `Curios 5.6.1` (Forge usa la versión más alta de Curios) |
| Enlightend | `5.0.14` | Ambos | ✅ | Lote End — Modrinth — sin deps; estructuras, mobs y features en biomas vanilla del End. ⚠️ Sin actualizar desde 2023: el log da tags/loot rotos propios (`cerulean_stalk_block`, `sacrifice_statue_gift`, encantamiento `frost_aspect`), no fatales. Dashing Leggings retirados por KubeJS (2026-12-13): sin receta y ocultos en JEI. |
| Unusual End | `2.3.1d` | Ambos | ✅ | Lote End — CurseForge (`617757`) — Dep: `Blueprint` ✅ — biomas `gloopstone_lands` y `warped_reef` vía *modded biome slices* de Blueprint; convive con `End's Phantasm` (verificado con `/locate biome` en dedicado). ⚠️ Tag `void_tracker_located` roto (falta `gloopy_citadel`)
| Nether Descent | `1.0.14` | Ambos | ✅ | Lote 2026-12-13 — Modrinth — Dep: `Oh The Trees You'll Grow` ✅ (opc. `TerraBlender` ✅) — 5 biomas del Nether vía región de `TerraBlender`, mobs, bloques y la estructura `blue_fortress`. Sobrescribe `structure_set/nether_complexes.json`, igual que `Incendium` y `Jaden's`; lo unifica el datapack global `offlinecraft-nether` (las 3 estructuras + zonas de exclusión de ambos) |
| SmartCraft | `0.1.0-alpha.1` | Ambos | ✅ | Mod propio en el repo (`mods/smartcraft-0.1.0-alpha.1.jar`, `AweonasosOfflineDevs/smartcraft`, build del 2026-12-23 con el orden de carga fijado, sha256 `c5fec100…`, `modId = smartcraft`). Dimensión Smart, Anillo Smart de 8 sectores con salas y misión, bloques/minerales (`Smartgorita`, `Darkgonita`, `Aweonanium`), herramientas de Darkgonita y Aweonanium, Smartsword, Smartizador, jefes/mobs personalizados, armaduras con habilidades y soporte opcional de JEI `[15,)` ✅ |

---

## 11. Worldgen / Estructuras (34)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Streams Reflowing | `2.17.5` | Ambos | ✅ | Rios y arroyos con corriente en cualquier terreno (worldgen). Sin deps |
| Towns and Towers | `1.12` | Solo Server | ✅ | Lote 9 — Dep: `Cristel Lib` ✅ — pueblos y torres de saqueadores |
| Dungeons and Taverns | `3.0.3.f` | Solo Server | ✅ | Lote 9 — sin deps (datapack como mod) — mazmorras y tabernas |
| Integrated Stronghold | `1.1.1+1.20.1` | Ambos | ✅ | Lote 9 — Deps: `Integrated API`, `Create`, `Supplementaries`, `Quark`, `Zeta` ✅ — sustituye a `YUNG's Better Strongholds` (quitado). Desactiva la fortaleza vanilla; el datapack `offlinecraft-endrem` pone en su sala del portal los marcos de `End Remastered`. El cliente también lo necesita: registra 3 objetos y 2 sonidos y el servidor echa a quien no lo tiene (2026-12-22) |
| YUNG's Better Caves | `1.20.1-Forge-2.0.7` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Better Desert Temples | `1.20-Forge-3.0.3` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Better Dungeons | `1.20-Forge-4.0.4` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Better Jungle Temples | `1.20-Forge-2.0.5` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Better Mineshafts | `1.20-Forge-4.0.4` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Better Nether Fortresses | `1.20-Forge-2.0.6` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Better Ocean Monuments | `1.20-Forge-3.0.4` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Better Witch Huts | `1.20-Forge-3.0.3` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Bridges | `1.20-Forge-4.0.3` | Solo Server | ✅ | Dep: `YUNG's API` |
| YUNG's Extras | `1.20-Forge-4.0.3` | Solo Server | ✅ | Dep: `YUNG's API` |
| Climate Rivers | `20.1.0` | Solo Server | ✅ | Deps: `Puzzles Lib`, `TerraBlender` |
| Villages & Pillages | `2.0.0` | Solo Server | ✅ | Estructuras y aldeas hostiles de pillagers |
| Friends & Foes – Beekeeper Hut | `2.0.1` | Solo Server | ✅ | Dep: `Friends & Foes` |
| Taller Trees | `1.0.1` | Solo Server | ✅ | Árboles más altos en chunks nuevos — `treeHeight = 3` (bajado de `4` en `f700f51`) |
| Integrated Dungeons Arise | `2.1.3` | Solo Server | ✅ | Deps completas (`Integrated API`, `Quark`, `Supplementaries`, `Amendments`, `Integrated Patches` ✅) |
| Integrated Seven Seas | `1.2.0` | Solo Server | ✅ | Deps completas (`Integrated API`, `Quark`, `Supplementaries`, `WDA: Seven Seas` ✅) |
| When Dungeons Arise: Seven Seas | `1.0.2` *(jar `1.20.x`)* | Solo Server | ✅ | Requerido por `Integrated Seven Seas` |
| Tectonic | `3.0.17` | Solo Server | ✅ | Mod Forge; escalas ajustadas en `config/tectonic.json` junto a `Terralith` + `Regions Unexplored` |
| Terralith | `2.5.4` | Solo Server | ✅ | Biomas vanilla-block; peso subido en `terrablender.toml` ✅ para convivir con `Regions Unexplored`, `Tectonic`, `Climate Rivers` y `YUNG's Better Caves` |
| Ribbits | `3.0.5` | Ambos | ✅ | Deps: `YUNG's API` ✅, `GeckoLib` ✅ — aldeas de ranas en pantanos |
| ChoiceTheorem's Overhauled Village (CTOV) | `3.3.3` | Solo Server | ✅ | Prism hizo downgrade automático al instalar los compat packs (`3.3.3` no exige `Lithostitched`; ver TODO) |
| CTOV – Chef's Delight Compat | `2.0` | Solo Server | ✅ | Compat aldeas CTOV + `Chef's Delight` |
| CTOV – Friends & Foes Compat | `2.0` | Solo Server | ✅ | Compat aldeas CTOV + `Friends & Foes` |
| MVS - Moog's Voyager Structures | `5.2.0` | Solo Server | ✅ | Dep: `Moog's Structure Lib` ✅ — si `/locate` muestra exceso, bajar aparte su Config Pack (datapack) |
| MNS - Moog's Nether Structures | `3.1.0` | Solo Server | ✅ | Lote Nether — Modrinth — estructuras vanilla-plus del Nether; dep: `Moog's Structure Lib` ✅; en `scripts/server-only-mods.txt` |
| Bygone Nether | `1.3.2` | Ambos | ✅ | Lote Nether — Modrinth — estructuras únicas por bioma del Nether y mobs temáticos |
| Dungeon Now Loading | `2.2` | Ambos | ✅ | Sin deps — espaciado 64–80 chunks, compat `Lootr`; vigilar jefes con `Majrusz` y `toggle_destructive_blocks` |
| Integrated Villages | `1.4.0+1.20.1-forge` | Solo Server | ✅ | Lote 7 — Deps: `Integrated API` ✅, `Create` ✅, `Supplementaries` ✅ — aldeas nuevas propias (no reemplaza las de `CTOV`, se suman al tag `#minecraft:village`); medir densidad con `/locate` |
| Formations Nether | `1.0.5` | Solo Server | ✅ | Lote Nether — Modrinth — estructuras y ruinas adicionales para el Nether; dep: `Formations 1.0.4` ✅; en `scripts/server-only-mods.txt` |
| End Villager Outpost | `1.0.0` | Ambos | ✅ | Lote End — Modrinth — sin deps — puesto de aldeanos en el End (jigsaw, solo biomas vanilla del End); verificado con `/locate structure`

---

## 12. Librerías / APIs y dependencias

### Instaladas actualmente (62)
| Mod | Versión 1.20.1 | Lado | Estado | Usado por |
| :--- | :--- | :--- | :--- | :--- |
| Collective | `8.88` | Ambos | ✅ | `Villager Names` |
| Sinytra Connector | `1.0.0-beta.49+1.20.1` | Solo Cliente | ✅ | `Continuity` (único mod Fabric instalado) |
| Konkrete | `1.8.0` | Solo Cliente | ✅ | `FancyMenu` (Lote 7) |
| EpheroLib | `1.2.0` | Ambos | ✅ | `Croptopia` (Lote 9) |
| Cristel Lib | `1.1.6` | Solo Server | ✅ | `Towns and Towers` (Lote 9) |
| Sodium Options API | `1.0.10` | Solo Cliente | ✅ | `Sodium Dynamic Lights` (Lote 8) |
| Melody | `1.0.3` | Solo Cliente | ✅ | `FancyMenu` (Lote 7) |
| Forgified Fabric API | `0.92.6+1.11.15+1.20.1` | Solo Cliente | ✅ | `Continuity` |
| MatLib | `1.0.2` | Solo Cliente | ✅ | `Enhanced Block Entities Reloaded` |
| MidnightLib | `1.9.2` | Solo Cliente | ✅ | `Cull Leaves` |
| YetAnotherConfigLib (YACL) | `3.6.6+1.20.1` | Solo Cliente | ✅ | `Audio Improvements` (opcional en `Friends & Foes`) |
| MezzConfigGUI | `0.7.2` | Ambos | ✅ | `JEI 15.75.0.244` — abre un canal de red; desde el 2026-12-10 `side = "both"` (sin él un amigo no puede entrar) |
| Simply Tooltips | `0.1.5-1.20.1` | Solo Cliente | ✅ | `Simply Swords 1.70.2` (la pide solo en cliente; server dedicado arranca sin ella, 2026-12-07) |
| Integrated Patches | `1.3.0` | Solo Server | ✅ | Fixes worldgen de `Integrated API` (`IDA` / `ISS`) |
| Lithostitched | `1.4.12` | Solo Server | ✅ | `CTOV ≥3.4.4` *(inofensivo con `CTOV 3.3.3`)* |
| Moog's Structure Lib | `4.1.0` | Solo Server | ✅ | `MVS - Moog's Voyager Structures` |
| Architectury | `9.2.14` | Ambos | ✅ | `Not Enough Recipe Book`, `OctoLib`, `Artifacts`, `Simply Swords`, `Custom Nether Portals`, `Cave Dust`, `Dynamic Lantern` |
| Rhino | `2001.2.3-build.10` | Ambos | ✅ | Dependencia obligatoria de `KubeJS` (`[2001.2.2-build.1,)`) |
| Cupboard | `1.20.1-4.2` | Ambos | ✅ | `Connectivity`, `Farsight`, `Fast Async World Save`, `Smooth Chunk Save`, `Chunk Sending` |
| GeckoLib 4 | `4.8.6` | Ambos | ✅ | `YUNG's Cave Biomes`, `Whimsy Deco`, `Fantasy Armor`, `Iron's Spells`, `Enderman Overhaul`, `Ribbits`, `Born in Chaos`, `P.E.K.K.A. Craft` |
| OctoLib | `0.5.0.2` | Ambos | ✅ | `Not Enough Recipe Book`, `Relics`, `Reliquified Artifacts` |
| Placebo | `8.6.3` | Ambos | ✅ | `Fast Suite`, `Gateways to Eternity` |
| Puzzles Lib | `8.1.36` | Ambos | ✅ | `Visual Workbench`, `Illager Invasion`, `Climate Rivers`, `Death Finder`, `Cut Through`, `Diagonal Fences` (`puzzlesaccessapi` embebida) |
| Resourceful Lib | `2.1.29` | Ambos | ✅ | `Friends & Foes`, `Enderman Overhaul` |
| TerraBlender | `3.0.1.11` | Ambos | ✅ | `YUNG's Cave Biomes`, `Climate Rivers`, `Regions Unexplored` |
| YUNG's API | `1.20-Forge-4.0.6` | Ambos | ✅ | 14 mods de YUNG + `Ribbits` (en cliente por `Cave Biomes` y `Ribbits`) |
| Curios API | `5.14.1+1.20.1` | Ambos | ✅ | `Artifacts`, `Relics`, `Reliquified Artifacts`, `Elytra Slot`, `Charm of Undying`, `Iron's Spells`, `Dynamic Lantern` |
| Cloth Config | `11.1.136` | Ambos | ✅ | `Combat Roll`, `Artifacts`, `Spell Engine` |
| playerAnimator | `1.0.2-rc1+1.20` | Ambos | ✅ | `Iron's Spells`, `Spell Engine`, `Combat Roll` |
| Balm | `7.3.44` | Ambos | ✅ | `Waystones` |
| Caelus API | `3.2.0+1.20.1` | Ambos | ✅ | `Elytra Slot` |
| Resourceful Config | `2.1.3` | Ambos | ✅ | `Enderman Overhaul`, `Structure Layout Optimizer` |
| Moonlight Lib | `1.20-2.16.39` | Ambos | ✅ | `MmmMmmMmmMmm`, `Supplementaries`, `Amendments` |
| Iron's Lib | `1.20.1-2.4.0` | Ambos | ✅ | `Iron's Spells 'n Spellbooks` |
| Armor Model API | `1.0.0+1.20.1` | Ambos | ✅ | `Archers`, `Rogues & Warriors`, `Wizards`, `Paladins & Priests` |
| Structure Pool API | `1.2.1+1.20.1` | Ambos | ✅ | `Jewelry`, `Archers`, `Rogues & Warriors`, `Wizards`, `Paladins & Priests` |
| Ranged Weapon API | `2.3.4+1.20.1` | Ambos | ✅ | `Archers` (opcional en `Jewelry` y `Relics RPG`) |
| AttributeFix | `21.0.5` | Ambos | ✅ | Dep de `Marium's Soulslike Weaponry` (`[21.0.4,)`) |
| Shield API | `2.2.0+1.20.1` | Ambos | ✅ | `Paladins & Priests` |
| Pufferfish's Attributes | `0.8.4` | Ambos | ✅ | `Default Skill Trees`, `Iron's Dynamic Skill Trees`, `Skill Tree (RPG Series)` |
| Pufferfish's Unofficial Additions | `2.2.4` | Ambos | ✅ | `Iron's Spells Dynamic Skill Trees` |
| Apothic Attributes | `1.3.7` | Ambos | ✅ | `Gateways to Eternity` |
| Fzzy Config | `0.7.7` | Ambos | ✅ | `Simply Swords 1.70.2` |
| Kotlin for Forge | `4.12.0` | Ambos | ✅ | `Fzzy Config` |
| Majrusz Library | `7.0.8` | Ambos | ✅ | `Majrusz's Progressive Difficulty` |
| NightLib | `1.4.0` | Ambos | ✅ | `Custom Nether Portals 3.0.0` |
| Integrated API | `1.10.1` | Ambos | ✅ | `Integrated Dungeons Arise`, `Integrated Seven Seas`, `Integrated Villages`, `Integrated Stronghold` |
| Zeta | `1.0-31` | Ambos | ✅ | `Quark` |
| Framework | `0.8.0` *(beta)* | Ambos | ✅ | `Backpacked 3.0.9` |
| Cobweb | `1.0.1` | Ambos | ✅ | `Soul Fire'd 4.0.11` |
| MezzConfig | `0.7.1` | Ambos | ✅ | `JEI 15.75.0.244` |
| Elysium API | `1.20.1-1.1.3` | Ambos | ✅ | `Jaden's Nether Expansion` |
| FDLib | `1.0.9-1.20.1` | Ambos | ✅ | `Raids: Enhanced` (Lote 7) |
| Fragmentum | `5.6.0` | Ambos | ✅ | Dep de `Aquamirae` (`[5.0.0,)`) |
| Lionfish API | `3.0` | Ambos | ✅ | Dep de `L_Ender's Cataclysm 3.31`; API de animación/modelos. Verificado que `Cursed_Bow_Model` implementa `root()` (sin el `AbstractMethodError` de Cataclysm 3.16 + Lionfish 3.0) |
| CERBON's API | `1.1.0` | Ambos | ✅ | Lote Nether — dep de `Bosses of Mass Destruction 1.1.2` |
| Formations (Structure Library) | `1.0.4` | Solo Server | ✅ | Lote Nether — Modrinth — librería de estructuras, requerida por `Formations Nether 1.0.5`; en `scripts/server-only-mods.txt` |
| Blueprint | `7.1.5` | Ambos | ✅ | `Unusual End` |
| Oh The Trees You'll Grow | `1.20.1-1.7.4` | Ambos | ✅ | `Nether Descent` |
| Diegesis | `1.0.0-beta.26` | Ambos | ✅ | `Hands-On Delight` |
| AlfinoLib | `1.2.0` | Ambos | ✅ | `Immersive Enchanting` |
| Patchouli | `1.20.1-85` | Ambos | ✅ | Modrinth `nU0bVIaL`, sin deps. Opcional: abre los libros guía de `Touhou Little Maid`, `Croptopia` e `Iron's Spells` |
| CreativeCore | `2.12.42` | Solo Cliente | ✅ | `AmbientSounds` |

*(No hay dependencias obligatorias faltantes.)*

---
