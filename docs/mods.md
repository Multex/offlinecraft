# Catálogo de Mods — Offlinecraft 2026

- **Minecraft:** `1.20.1` · **Forge:** `47.4.28`
- **Metadatos:** [`mods/*.pw.toml`](../mods) del repo (los `.jar` los descarga packwiz al instalar)
- **Instalados actualmente (`✅`):** **230 jars** (**150 Ambos** · **38 Solo Cliente** · **42 Solo Server**; 194 Modrinth + 36 CurseForge)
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

## 2. Optimización — Server y Ambos (13)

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

---

## 3. Visual / Gráficos / Audio (15)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Better Blood Overlay | `3.0.1` | Solo Cliente | ✅ | Superposicion de sangre (overlay). Solo cliente, sin deps |
| Ragdollified | `1.1.1-hotfix-RELEASE` | Ambos | ✅ | Lote 9 — sin deps (Curios opcional) — muertes con física de muñeco de trapo |
| Immersive Melodies | `0.8.6+1.20.1` | Ambos | ✅ | Lote 8 — sin deps — instrumentos para tocar melodías (y MIDI) |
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

---

## 4. UI / QoL / Utilidad / Transporte (29)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Villager Names | `9.0` | Ambos | ✅ | Nombres de aldeanos; lista propia en `config/serilum/villagernames/customnames.txt`. Dep: `Collective [8.84,)` |
| Immersive Aircraft | `1.5.0` | Ambos | ✅ | Biplanos, zeppelines y aeronaves. Dep **opcional**: `Ad Astra [1.15.6,)` (`mandatory = false`, no instalado) |
| Small Ships | `2.0.2` | Ambos | ✅ | Lote 9 — sin deps — barcos con velas y cañones |
| Skin Restorer | `2.11.1+1.20-forge` | Solo Server | ✅ | Lote 8 — sin deps — skins en el server offline (`/skin set`); en `scripts/server-only-mods.txt` |
| Jade | `11.13.3` | Ambos | ✅ | Inspector HUD (server envía info extra de bloques/entidades) |
| AppleSkin | `2.5.1+mc1.20.1` | Ambos | ✅ | Opcional en server (sincroniza saturación exacta al cliente) |
| Better Advancements | `0.6.0.73` | Solo Cliente | ✅ | Interfaz de logros mejorada |
| Chat Heads | `0.15.7` | Solo Cliente | ✅ | Cabeza del jugador en el chat |
| YUNG's Menu Tweaks | `1.20.1-Forge-1.0.2` | Solo Cliente | ✅ | Dep: `YUNG's API` |
| No Chat Reports | `1.20.1-v2.2.6` | Ambos | ✅ | Opcional por lado (`demandOnClient = false` para server privado) |
| Carry On | `2.1.2.7` | Ambos | ✅ | Configurado `pickupPlayers = false` y blacklist `minecraft:spawner` / `lootr:*` ✅ |
| Easy Magic | `8.0.1` | Ambos | ✅ | Dep: `Puzzles Lib` |
| Visual Workbench | `8.0.1` | Ambos | ✅ | Dep: `Puzzles Lib` |
| Not Enough Recipe Book | `0.4.1` | Ambos | ✅ | Deps: `Architectury`, `OctoLib` |
| OpenBlocks Elevator | `1.20.1-1.9.2-forge` | Ambos | ✅ | Bloques elevadores |
| Waystones | `14.1.21` | Ambos | ✅ | Dep: `Balm` |
| Lootr | `0.7.35.94` | Ambos | ✅ | Obligatorio en ambos lados — loot individual por jugador |
| Death Finder | `8.0.1` | Ambos | ✅ | Dep: `Puzzles Lib` — cliente **obligatorio** (`MATCH_VERSION`) |
| KubeJS | `2001.6.5-build.26` | Ambos | ✅ | Scripts de servidor. Deps: `Rhino` ✅, `Architectury` ✅. Usado para los mensajes de muerte aleatorios (`kubejs/server_scripts/death_messages.js`) |
| Horseman | `1.3.17` | Ambos | ✅ | QoL de rienda/valla en caballos (cuerno es 1.21+) |
| MmmMmmMmmMmm | `2.0.12-forge` | Ambos | ✅ | Dep: `Moonlight Lib` — Target Dummy para medir DPS |
| Custom Nether Portals | `3.0.0` | Ambos | ✅ | Deps: `Architectury` ✅, `NightLib` ✅ |
| Minecraft Transit Railway | `4.0.5+1.20.1` | Ambos | ✅ | 84 MB — **NO instalar NTE**; probar render con `Embeddium` (`Oculus` retirado 2026-12-07) |
| JEI | `15.75.0.244` | Ambos | ✅ | Deps: `MezzConfig` ✅, `MezzConfigGUI` ✅; server opcional pero recomendado |
| Studious Keybinds | `1.0.10-beta.1` | Solo Cliente | ✅ | Exige Forge ≥`47.4.10` ✅ |
| Backpacked | `3.0.9` | Ambos | ✅ | Dep: `Framework 0.8.0` ✅ — slot propio, no Curios |
| Ok Zoomer | `5.4.0-beta.9+forge` | Solo Cliente | ✅ | Sin deps externas; embebe `wrench_wrapper` — zoom configurable |
| FancyMenu | `3.11.1` | Solo Cliente | ✅ | Deps: `Konkrete` ✅, `Melody` ✅. Logo de Offlinecraft en el menú principal (layout en `config/fancymenu/customization/`) — Lote 7 |
| Crawl on Demand | `1.3.0` | Ambos | ✅ | Sin deps (solo Forge). Gatear con tecla: *Crawl* (mantener) en `Alt izq.`, *Toggle Crawl* sin asignar (teclas de Kannodi) — Lote 7 |

---

## 5. Tech / Construcción / Decoración (11)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Advanced Netherite | `2.1.3` | Ambos | ✅ | Tiers extra de armadura/herramientas de Netherite |
| Netherite Tweaks | `1.2.3` | Ambos | ✅ | Fix de spawn de Ancient Debris en biomas modded (no choca con Advanced Netherite) |
| Another Furniture | `1.20.1-3.0.4` | Ambos | ✅ | Muebles y decoración vanilla-friendly |
| Create | `6.0.8` | Ambos | ✅ | Flywheel 1.0 embebido (**no** bajar Flywheel suelto); puente `Colorwheel` retirado junto a `Oculus` (2026-12-07) |
| Fairy Lights | `7.0.0` | Ambos | ✅ | Luces colgantes decorativas |
| Whimsy Deco | `1.2` | Ambos | ✅ | Dep: `GeckoLib` — decoración cosmética |
| Quark | `4.0-462` | Ambos | ✅ | Dep: `Zeta` ✅ — requerido por `IDA`/`ISS`, añade mecánicas/bloques vanilla+ |
| Supplementaries | `3.1.45` | Ambos | ✅ | Dep: `Moonlight Lib` ✅ — requerido por `IDA`/`ISS` |
| Amendments | `2.2.6` | Ambos | ✅ | Dep: `Moonlight Lib` ✅ — requerido por `IDA` |
| Diagonal Fences | `v8.1.5-1.20.1-Forge` | Ambos | ✅ | Dep: `Puzzles Lib` ✅ — embebe `Diagonal Blocks`; añade bloques nuevos |
| Immersive Paintings | `0.6.13+1.20.1` | Ambos | ✅ | Sin deps — limitar `maxUserImages`/`maxUserImageWidth`/`maxPaintingResolution` en `config/immersive_paintings.json` y probar render con `Embeddium` |

---

## 6. Comida / Agricultura / Pesca (9)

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

---

## 7. Combate / Equipamiento / Accesorios (22)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Dynamic Lantern | `2.0.0-mc1.20.1` | Ambos | ✅ | Lote 10 — CurseForge — Deps: `Curios API` ✅, `Architectury` ✅ — farol vanilla en la cintura con físicas y soporte de shaders/luz dinámica |
| Responsive Shields | `2.3` | Solo Server | ✅ | Lote 10 — sin deps — elimina el delay de 5 ticks al levantar escudo; en `scripts/server-only-mods.txt` |
| Cut Through | `8.0.2` | Solo Cliente | ✅ | Lote 10 — Dep: `Puzzles Lib` ✅ — permite golpear mobs a través de bloques sin colisión (ej. pasto alto) |
| Vanilla+ Tools | `1.20-1.0.4` | Ambos | ✅ | Lote 8 — CurseForge, sin deps — martillos/excavadoras 3×3 estilo vanilla |
| Simply Swords | `1.70.2-1.20.1` | Ambos | ✅ | Deps: `Architectury`, `Fzzy Config`, `Kotlin for Forge`, `Simply Tooltips` |
| Better Combat | `1.9.0+1.20.1` | Ambos | ✅ | Combate/animaciones elegido junto a `Simply Swords` |
| Combat Roll | `1.3.3+1.20.1` | Ambos | ✅ | Deps: `playerAnimator`, `Cloth Config` |
| Fantasy Armor (Medieval Series) | `1.3.1-1.20.1` | Ambos | ✅ | Dep: `GeckoLib` |
| Artifacts | `9.5.20` | Ambos | ✅ | Deps: `Curios API`, `Cloth Config`, `Architectury` — ⚠️ **nerfear botas de velocidad** |
| Relics | `0.8.0.13` | Ambos | ✅ | Deps: `Curios API`, `OctoLib` |
| Reliquified Artifacts | `0.5` | Ambos | ✅ | Deps: `Relics`, `Artifacts`, `Curios API`, `OctoLib` — reescribe ~35% de Artifacts |
| Elytra Slot | `6.4.4+1.20.1` | Ambos | ✅ | Deps: `Curios API`, `Caelus API` |
| Charm of Undying | `6.5.0+1.20.1` | Ambos | ✅ | Dep: `Curios API` |
| Gliders | `1.2.0` | Ambos | ✅ | Embebe `PalladiumCore` + `playerAnimator` (arrancó sin conflictos) |
| Jewelry (RPG Series) | `2.4.0+1.20.1` | Ambos | ✅ | Deps: `Spell Power Attributes`, `Structure Pool API` |
| Cult of Azazel | `1.1.4.12` | Ambos | ✅ | Lote 12 — CurseForge (`modId` `netherman`) — estructura tipo mansión en el Nether; dep. obligatoria de `Wrath of Paimon`. Sin deps propias |
| Entropy Lib / Cosmic Entropy | `0.0.2` | Ambos | ✅ | Lote 12 — CurseForge (`modId` `cosmicentropy`) — framework de shaders/luces/partículas; dep. obligatoria de `Wrath of Paimon` (`[0.0.1,)`). Exige Forge `[47.4.10,48)` |
| VzlingLib | `0.98.8` | Ambos | ✅ | Lote 12 — Modrinth (`modId` `vzling`) — librería de Vzling; dep. obligatoria de `Hadean Breathe` (`[0.98.8,)`). Sin deps propias |
| Hadean Breathe | `0.25.7` | Ambos | ✅ | Lote 12 — CurseForge — jefes del Nether; requiere `vzling ≥ 0.98.8` |
| Cult of Azazel: Wrath of Paimon | `0.0.3` | Ambos | ✅ | Lote 12 — CurseForge — addon de `Cult of Azazel` (Paimon, misiones, recompensas, castillo); requiere `geckolib [4.4.9,5.0.0)` ✓, `netherman` y `cosmicentropy` |
| Devourer of Gods | `1.2.0-hotfix1` | Ambos | ✅ | Lote 12 — CurseForge (`modId` `dog`) — jefe de Terraria Calamity; requiere `geckolib [4.8,5.0)` ✓ y `cloth_config` opcional. Incompat con `Entity Culling` (5 entidades en whitelist) |
| Cosmetic Armor Reworked | `1.20.1-v1a` | Ambos | ✅ | CurseForge (`modId` `cosmeticarmorreworked`) — set visual + funcional y armadura oculta en la skin; sin deps propias (solo `forge [47,)`). Tecla `cos.key.opencosarmorinventory` |

---

## 8. Magia / Clases RPG / Skill Trees (13)

> Toda la serie **Spell Engine / RPG Series** usa builds nativas de **Forge 1.20.1** (sin `Sinytra Connector`).

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Iron's Spells 'n Spellbooks | `3.16.4` | Ambos | ✅ | Deps: `GeckoLib`, `playerAnimator`, `Curios API`, `Iron's Lib` (Forge ≥47.4.0 ✅) |
| Spell Engine | `1.10.10+1.20.1` | Ambos | ✅ | Deps: `Cloth Config`, `playerAnimator`, `Spell Power Attributes` (Curios opcional) |
| Spell Power Attributes | `1.6.1+1.20.1` | Ambos | ✅ | Sin deps — base de daño/atributos mágicos de la serie RPG |
| Runes | `1.3.2+1.20.1` | Ambos | ✅ | Sin deps — munición/crafteo de hechizos |
| Archers (RPG Series) | `3.1.4+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Ranged Weapon API`, `Structure Pool API` |
| Rogues & Warriors (RPG Series) | `3.1.3+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Structure Pool API` |
| Wizards (RPG Series) | `3.1.3+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Structure Pool API` (`Runes` opcional) |
| Paladins & Priests (RPG Series) | `3.1.3+1.20.1` | Ambos | ✅ | Deps: `Spell Engine`, `Armor Model API`, `Shield API`, `Structure Pool API` (`Runes` opcional) |
| Relics (RPG Series) | `1.4.0+1.20.1` | Ambos | ✅ | Dep: `Spell Engine` (distinto al `Relics` de SSKirillSS) |
| Pufferfish's Skills | `0.19.2` *(beta)* | Ambos | ✅ | Motor base de Skill Trees (tecla `K`, sin árboles propios) |
| Default Skill Trees | `1.1` | Solo Server | ✅ | Deps: `Pufferfish's Skills`, `Pufferfish's Attributes` — ⚠️ verificar formato con Skills `0.19.2` |
| Iron's Spells Dynamic Skill Trees | `1.1.0` | Ambos | ✅ | Deps: `Iron's Spells`, `Pufferfish's Skills`, `Pufferfish's Attributes`, `Pufferfish's Unofficial Additions` |
| Skill Tree (RPG Series) | `1.6.2+1.20.1` | Ambos | ✅ | Deps: `Pufferfish's Skills`, `Spell Engine` (+ `Pufferfish's Attributes` / las 4 clases RPG) |

---

## 9. Mobs / Raids / Dificultad / Eventos (20)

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
| Gateways to Eternity | `4.2.6` | Ambos | ✅ | Deps: `Placebo`, `Apothic Attributes` — portales de oleadas |
| Majrusz's Progressive Difficulty | `1.9.10` | Ambos | ✅ | Dep: `Majrusz Library` — escalado por tiempo/progreso elegido |
| Wither: Reincarnated | `1.0.5` | Ambos | ✅ | Overhaul completo del Wither — balancear con `Majrusz` y `Gateways` |
| Soul Fire'd | `4.0.11` | Ambos | ✅ | Dep: `Cobweb 1.0.1` ✅ — obligatorio en ambos lados |
| Kung Fu Kitty | `1.0.0` | Ambos | ✅ | CurseForge (`modId: punchingcats`, 0 deps extra; `wolfLikeCats: true` en `punchingcats-server.json` desde 2026-12-06: los gatos atacan como lobos) |
| Born in Chaos | `1.7.5` | Ambos | ✅ | Lote 7 — Deps: `GeckoLib` ✅ (opcionales `Better Combat` ✅, `JEI` ✅) — mobs hostiles nuevos y eventos; vigilar densidad junto a `Majrusz` y los mods de raids |
| Born In Configuration | `4.0` | Ambos | ✅ | Lote 7 — CurseForge (`modId: borninconfiguration`); config ampliada de `Born in Chaos` (pide `≥1.7.5`) |
| Raids: Enhanced | `1.0.2` | Ambos | ✅ | Lote 7 — Dep: `FDLib` ✅ — minijefes en raids (6.º mod que toca raids — revisar dificultad) |
| Ghost Villager | `1.0.0` | Ambos | ✅ | CurseForge (`modId` `ghost_villager`) — aldeano fantasma; requiere `architectury [9.2.14,)` ✓. Sin más deps |

---

## 10. Dimensión / Biomas / Progresión del End (8)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Deeper and Darker | `1.3.3` | Ambos | ✅ | Dimensión *The Otherside*, mobs y equipo sculk |
| YUNG's Cave Biomes | `1.20.1-Forge-2.0.5` | Ambos | ✅ | Deps: `YUNG's API`, `TerraBlender`, `GeckoLib` |
| End Remastered | `5.3.3-R-1.20.1` | Ambos | ✅ | 12 ojos para el End — probar interacción con `Lootr` e `Integrated Stronghold` (marcos antiguos vía datapack `offlinecraft-endrem`) |
| Regions Unexplored | `F-0.5.6+1.20.1` | Ambos | ✅ | Dep: `TerraBlender` ✅ — +70 biomas con bloques propios; balanceado con `Terralith` y `Tectonic` en `terrablender.toml` ✅ |
| Jaden's Nether Expansion | `2.3.5` | Ambos | ✅ | Dep: `Elysium API` ✅ — revisar peso del Nether junto a `Regions Unexplored` |
| End's Phantasm | `1.4-forge` | Ambos | ✅ | Sin deps — `general.dragon_fight.obsidian_tower.beautify = true` (valor por defecto, 2026-12-07; estaba en `false` solo por `YUNG's Better End Island`, ya quitado) |
| Ender Trigon | `1.20.1-1.1` | Ambos | ✅ | Lote 7 — Modrinth — dragón de 3 cabezas con ataques nuevos (carga con fuego, atrapar, embestida que rompe bloques, huevos de dragones bebé domesticables); revisado en el jar: trae `CrackersLib 0.3.2.1` embebida (JarJar), sin otras deps. Mixins sobre el dragón sin choque: ModernFix inyecta en `render`/`aiStep` y Trigon solo reemplaza la geometría del modelo y empuje/montura; Phantasm y Amendments tocan `DragonFireball` sin `@Overwrite`. Sin `YUNG's Better End Island` en el pack: la isla principal es la vanilla, con las torres de `End's Phantasm`. Vida del dragón en 450 por el datapack `kannodi-mobs` |
| Nullnite's Echo | `1.1-forge` | Ambos | ✅ | Deps: `End's Phantasm` ✅, `playerAnimator` ✅ — addon pequeño de `End's Phantasm` |

---

## 11. Worldgen / Estructuras (30)

| Mod | Versión 1.20.1 | Lado | Estado | Notas / Dependencias |
| :--- | :--- | :--- | :--- | :--- |
| Streams Reflowing | `2.17.5` | Ambos | ✅ | Rios y arroyos con corriente en cualquier terreno (worldgen). Sin deps |
| Towns and Towers | `1.12` | Solo Server | ✅ | Lote 9 — Dep: `Cristel Lib` ✅ — pueblos y torres de saqueadores |
| Dungeons and Taverns | `3.0.3.f` | Solo Server | ✅ | Lote 9 — sin deps (datapack como mod) — mazmorras y tabernas |
| Integrated Stronghold | `1.1.1+1.20.1` | Solo Server | ✅ | Lote 9 — Deps: `Integrated API`, `Create`, `Supplementaries`, `Quark`, `Zeta` ✅ — sustituye a `YUNG's Better Strongholds` (quitado). Desactiva la fortaleza vanilla; el datapack `offlinecraft-endrem` pone en su sala del portal los marcos de `End Remastered` |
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
| Taller Trees | `1.0.1` | Solo Server | ✅ | Árboles más altos en chunks nuevos — `treeHeight = 4` (+4 bloques, Kannodi 2026-12-06) |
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
| Dungeon Now Loading | `2.2` | Ambos | ✅ | Sin deps — espaciado 64–80 chunks, compat `Lootr`; vigilar jefes con `Majrusz` y `toggle_destructive_blocks` |
| Integrated Villages | `1.4.0+1.20.1-forge` | Solo Server | ✅ | Lote 7 — Deps: `Integrated API` ✅, `Create` ✅, `Supplementaries` ✅ — aldeas nuevas propias (no reemplaza las de `CTOV`, se suman al tag `#minecraft:village`); medir densidad con `/locate` |

---

## 12. Librerías / APIs y dependencias

### Instaladas actualmente (52)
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
| MezzConfigGUI | `0.7.2` | Solo Cliente | ✅ | `JEI 15.75.0.244` |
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
| Puzzles Lib | `8.1.36` | Ambos | ✅ | `Easy Magic`, `Visual Workbench`, `Illager Invasion`, `Climate Rivers`, `Death Finder`, `Cut Through` (`puzzlesaccessapi` embebida) |
| Resourceful Lib | `2.1.29` | Ambos | ✅ | `Friends & Foes`, `Enderman Overhaul` |
| TerraBlender | `3.0.1.11` | Ambos | ✅ | `YUNG's Cave Biomes`, `Climate Rivers`, `Regions Unexplored` |
| YUNG's API | `1.20-Forge-4.0.6` | Ambos | ✅ | 14 mods de YUNG + `Ribbits` (en cliente por `Cave Biomes`, `Menu Tweaks` y `Ribbits`) |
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

*(No hay dependencias obligatorias faltantes.)*

---

## 13. Descartados / Incompatibles en Forge 1.20.1

| Mod | Motivo | Reemplazo / Acción |
| :--- | :--- | :--- |
| `Redirected` (`1.0.0`) + `TxniLib` (`1.0.24`) | Mixins saltados por `Radium`/`ModernFix` y `TxniLib` embebe `Forgified Fabric API 0.92.2` vía Jar-in-Jar (rompe server Forge puro) | Eliminados de `mods/`. `TxniLib` volvió con `Immersive Lanterns` (Lote 8) y se quitó otra vez por lo mismo (2026-12-06) |
| `CTOV – Farmer's Delight Compat` (`2.1`) | Innecesario en MC 1.20+ según ficha de Modrinth | Eliminado de `mods/` |
| `Hellish Trials` | No existe para Forge 1.20.1 (solo MC 1.21+ Fabric/NeoForge) | Descartado |
| `Even Better Nether` (`1.3.1`) | Hecho en MCreator, no usa TerraBlender (riesgo con `Regions Unexplored`) y avisa reescritura 2.0 incompatible con mundos | Descartado — elegido `Jaden's Nether Expansion` como candidato del Nether |
| `Nether Descent` (`1.0.14`) | Sobrescribe `nether_complexes.json` igual que `Jaden's Nether Expansion` (chocan si van juntos) y diluye biomas del Nether | Descartado si entra `JNE` *(o elegir solo uno de los dos; pide `Oh The Trees You'll Grow`)* |
| `Wicked Paintings` | Solo existe para Fabric en 1.20.1 | Reemplazado por `Immersive Paintings 0.6.13+1.20.1` (candidato Forge nativo) |
| `DoesPotatoTick` (`5.6.3`) + `Duplicationless` (`1.2.1`) | Congelaba animales, enemigos e ítems fuera de 4h/2v chunks, spameaba aviso de claim mods y dejaba fuera varios mods de mobs en su whitelist | Eliminados de `mods/` — reemplazados por `ServerCore 1.5.2+1.20.1` (0 deps) |
| `ZFastNoise` | Duplica y choca con `Noisiumed` | Descartado — se mantiene `Noisiumed 3.0.6` |
| `Terratonic` (datapack) | Datapack viejo de 2023 que igualmente pide `Terralith` | Reemplazado por `Tectonic 3.0.17` + `Terralith 2.5.4` (mods Forge nativos) |
| `Better Village` + `Library Ferret` | Duplicaría el overhaul de aldeas con `CTOV` y obliga dep cliente | Descartado — elegido `CTOV` |
| `Repurposed Structures` | Solapa arquetipos vanilla de `YUNG's` y suma demasiada densidad | Descartado — elegido `MVS` |
| `Presence Footsteps` *(link original)* | Solo Fabric en 1.20.1 | Reemplazado por `Presence Footsteps [FORGE] 1.0.0` |
| `Starlight` | Crashea al renderizar contraptions de `Create 6.0.8` (`BlockStarLightEngine.initNibble`); redundante en MC 1.20+ | Eliminado de `mods/` |
| `Accessories Compatibility Layer` | No existe para 1.20.1 (solo 1.21 / 1.21.1) | Descartado — reemplazado por `Curios API` |
| `Accessories` | Beta en 1.20.1 y ningún mod del pack lo usa | Descartado — reemplazado por `Curios API` |
| `Silent's Power Scale` | No existe para Forge 1.20.1 (solo NeoForge 1.21+) | Reemplazado por `Majrusz's Progressive Difficulty` |
| `Scaling Health` + `Silent Lib` | Descartado por elección del usuario | Reemplazado por `Majrusz's Progressive Difficulty` + `Majrusz Library` |
| `Simply Swords 1.56.0` | Descartada esa rama | Elegida la rama `1.70.2` (+ `Fzzy Config`, `Kotlin for Forge`, `Simply Tooltips`, `Better Combat`) |
| `Mobile Networks` + `Simple Voice Chat` | Descartados por elección del usuario | No instalados |
| `Iris & Oculus Flywheel Compat` | Descartado como puente de `Create 6` + `Oculus` | Elegido `Colorwheel` (`1.3.3+mc1.20.1`) *(retirado 2026-12-07 junto a `Oculus`)* |
| `Forge Config API Port` | No existe para Forge 1.20.1 (Forge ya trae su sistema nativo) | Descartado |
| `TexTrue's Embeddium Options` | Obsoleto e incompatible desde Embeddium 0.3.16+ (ya integrado) | Eliminado de `mods/` |
| `Loot Beams: Refork` (`3.4.7`) + `Nirvana Library` (`2.2.0`) + `Common Network` (`1.0.6`) | Crash en juego (2026-12-06): `NoSuchMethodError`: el módulo `SimpleSwordCompatModule` de Loot Beams llama a `HelperMethods.getStyle(String)`, que no existe en Simply Swords 1.70.2, al renderizar en el suelo un ítem de Simply Swords. El módulo se activa solo y no tiene opción de config; `3.4.7` es la última versión para Forge 1.20.1. Las 2 librerías solo las usaba Loot Beams | Eliminados (`.pw.toml` + `config/lootbeams/`) — reemplazado por `Loot Beams: Relooted! 1.2.6` (sin compat con Simply Swords, ver §3) |
| `Psycho Villagers` (`0.8.4`) + `config/psycho_villagers-common.toml` | Su compatibilidad con MCA está rota en MCA 7.7.3: el log da `MCA was found but its API could not be read. Compatibility disabled.` | Eliminado de `mods/` (2026-12-07) — después también se retiró `MCA Reborn 7.7.3` |
| `Minecraft Comes Alive (MCA)` (`7.7.3+1.20.1`) + `config/mca.json` | Retirado del pack: aldeanos con relaciones/familias/misiones de gran alcance que no se terminó de balancear, y su `integrated_api` `AsyncLocator` lanzaba `RejectedExecutionException` al apagar el servidor dedicado sin guardar aldeanos | Eliminado de `mods/` (2026-12-07, Modrinth, `both`). Cierra también la incompatibilidad con `Psycho Villagers` (ya retirado). Recuento 235 → 234 |
| `Luxium` (`2.8.6-pre-alpha`) + `config/luxium-client.toml` | Bugs visuales en fase pre-alpha (iluminación dinámica sin shaders inestable) | Eliminado de `mods/` (2026-12-07, CurseForge, `client`). Buscar alternativa ligera para PC potata (`Sodium Dynamic Lights` sigue instalado). Recuento 234 → 233 |
| `Ad Astra` (`1.15.21`) + `config/ad_astra*.jsonc` | Retirado: dimensiones espaciales (Luna, Marte…) que no se iban a usar; `immersive_aircraft` solo lo tenía como dependencia **opcional** (`mods.toml`: `mandatory = false`) | Eliminado de `mods/` (2026-12-07, Modrinth, `both`). Recuento 233 → 232 |
| `Botarium` (`2.3.4`) | Librería huérfana: solo la usaba `Ad Astra` | Eliminado de `mods/` (2026-12-07, Modrinth, `both`). `resourcefullib` y `resourcefulconfig` se quedan (los requieren `endermanoverhaul`, `friendsandfoes` y `structure_layout_optimizer`). Recuento 232 → **231** |

---

## 14. Lote 6 — Completado (0 pendientes)

Todos los mods del Lote 6 (10 mods + 3 librerías) están instalados y auditados en las secciones 3–12; `Kung Fu Kitty 1.0.0` se descargó manualmente desde CurseForge.

---

## 15. Lote 7 — Kannodi (2026-12-06)

Añadidos con el CLI de `packwiz` (`.pw.toml` en `mods/`): **7 mods + 3 librerías** (+2 probados y quitados: `Loot Beams: Relooted!`, `Alpha Below`). Recuento: 192 → 198 con los 6 primeros → 195 al quitar `Loot Beams: Refork` + `Nirvana Library` + `Common Network` (ver §13) → 196 con `Loot Beams: Relooted!` → 197 con `Ender Trigon` → 198 con `Resource Pack Overrides` → 200 al cambiarlo por `FancyMenu` + `Konkrete` + `Melody` → 201 con `Crawl on Demand` → 200 al quitar `Loot Beams: Relooted!` (no gustó el haz, 2026-12-06) → 199 al quitar `Alpha Below`. Dependencias verificadas leyendo el `META-INF/mods.toml` de cada jar.

| Mod | Fuente | Lado | Sección |
| :--- | :--- | :--- | :--- |
| Integrated Villages `1.4.0` | Modrinth | Solo Server *(en `scripts/server-only-mods.txt`)* | 11 |
| Raids: Enhanced `1.0.2` + FDLib `1.0.9` | Modrinth | Ambos | 9 · 12 |
| Born in Chaos `1.7.5` | Modrinth | Ambos | 9 |
| Born In Configuration `4.0` | CurseForge *(se descarga solo, sin bloqueo de terceros)* | Ambos | 9 |
| Ender Trigon `1.20.1-1.1` *(CrackersLib embebida)* | Modrinth | Ambos | 10 |
| FancyMenu `3.11.1` + Konkrete `1.8.0` + Melody `1.0.3` *(sustituyen a Resource Pack Overrides)* | Modrinth | Solo Cliente | 4 · 12 |
| Crawl on Demand `1.3.0` | Modrinth | Ambos | 4 |

> Nota: la ficha de Modrinth de `Raids: Enhanced 1.0.2` enlaza por error una versión NeoForge 1.21.1 de `FDLib`; el jar pide `fdlib [1.0.8, 2.0.0)` y se instaló `FDLib 1.0.9` para Forge 1.20.1. Las pruebas pendientes están en [TODO.md](./TODO.md).

---

## 16. Lote 8 — Kannodi (2026-12-06)

Añadidos con el CLI de `packwiz`: **5 mods + 1 librería** (+1 mod y 1 librería probados y quitados: `Immersive Lanterns` + `TxniLib`). Recuento: 199 → 205 → 207 con `Immersive Melodies` y `P.E.K.K.A. Craft` → 205 al quitar `Immersive Lanterns` + `TxniLib` → **207** con `Equipable Lanterns` + `Radiant Gear`. Dependencias leídas del `META-INF/mods.toml` de cada jar.

| Mod | Fuente | Lado | Sección |
| :--- | :--- | :--- | :--- |
| Sodium Dynamic Lights `1.0.10` + Sodium Options API `1.0.10` | Modrinth | Solo Cliente | 3 · 12 |
| Vanilla+ Tools `1.20-1.0.4` | CurseForge *(se descarga solo)* | Ambos | 7 |
| Skin Restorer `2.11.1+1.20-forge` | Modrinth | Solo Server *(en `scripts/server-only-mods.txt`)* | 4 |
| Immersive Melodies `0.8.6+1.20.1` | Modrinth | Ambos | 3 |
| P.E.K.K.A. Craft `1.1-1.20.1` | CurseForge | Ambos | 9 |
| Equipable Lanterns `1.0.0` + Radiant Gear `2.2.0` *(+ resource pack `kannodi-luces`)* | Modrinth | Ambos · Solo Cliente | *(quitados luego)* |

---

## 17. Lote 9 — Kannodi (2026-12-06)

Instalados por Kannodi desde Prism y empaquetados con `packwiz` (mismas versiones): **7 mods + 2 librerías**; quitados `YUNG's Better Strongholds` y `YUNG's Better End Island`. Recuento: 207 → 213 → **214** con `Ragdollified`. Dependencias leídas del `mods.toml` de cada jar.

| Mod | Fuente | Lado | Sección |
| :--- | :--- | :--- | :--- |
| Croptopia `4.0.1` + EpheroLib `1.2.0` | CurseForge | Ambos | 6 · 12 |
| Croptopia Delight `2.0.0` | CurseForge | Ambos | 6 |
| Small Ships `2.0.2` | Modrinth | Ambos | 4 |
| Towns and Towers `1.12` + Cristel Lib `1.1.6` | Modrinth | Solo Server | 11 · 12 |
| Dungeons and Taverns `3.0.3.f` | Modrinth | Solo Server | 11 |
| Integrated Stronghold `1.1.1` | Modrinth | Solo Server | 11 |
| Ragdollified `1.1.1-hotfix` | Modrinth | Ambos | 3 |

---

## 18. Lote 10 — Kannodi (2026-12-07)

Añadidos para pruebas de combate y QoL (**3 mods**; quitados `Equipable Lanterns`, `Radiant Gear` y `kannodi-luces`): recuento 214 → **215** (hoy **231** tras quitar `Nyf's Quivers` en §19, añadir `Stardew Fishing` en §20, la cadena de jefes en §21, el lote de mobs en §22 y el Lote 14 en §25, menos `Psycho Villagers` y los 4 mods retirados en §26).

| Mod | Fuente | Lado | Sección |
| :--- | :--- | :--- | :--- |
| Responsive Shields `2.3` | Modrinth | Solo Server | 7 |
| Cut Through `8.0.2` | Modrinth | Solo Cliente | 7 |
| Dynamic Lantern `2.0.0-mc1.20.1` | CurseForge | Ambos | 7 |

---

## 19. Quitados — Kannodi (2026-12-07)

| Mod | Versión | Fuente | Motivo |
| :--- | :--- | :--- | :--- |
| Nyf's Quivers | `1.0.1` | Modrinth | Redundante: *Archers* ya trae su propio carcaj (`data/archers/tags/items/quivers.json`, `QuiverCurioItem`). Recuento 215 → **214**. |

Se eliminaron también `config/nyfsquiver-client.toml` y `config/nyfsquiver-common.toml`, y las 3 teclas `keys.nyfsquiver.*` de [`assets/keybinds-kannodi.txt`](../assets/keybinds-kannodi.txt) (`H` queda libre).

---

## 20. Lote 11 — Kannodi (2026-12-07)

| Mod | Versión | Fuente | Lado | Sección | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Stardew Fishing | `3.9` | CurseForge | Ambos | 6 | Minijuego de pesca inspirado en *Stardew Valley*; sin dependencias obligatorias. Recuento 214 → **215** (135 Ambos · 38 Solo Cliente · 42 Solo Server). |

- Archivo: `mods/stardew_fishing-3.9-1.20.1.jar` (`file-id` `9695555`, `project-id` `1066037`); descarga automática desde CurseForge verificada.
- Genera al primer arranque `config/stardew_fishing-server.toml` y `config/stardew_fishing-client.toml` (aún no versionados; se añaden cuando se pruebe en juego).
- Nueva tecla `key.stardew_fishing.minigame_button` (entrada del minijuego, por defecto clic izquierdo; ver [keybinds.md](./keybinds.md)).

---

## 21. Lote 12 — Jefes de Kannodi (2026-12-07)

Cuatro mods pedidos por Kannodi; dos de ellos arrastran dependencias obligatorias, así que se instala la cadena completa (**6 mods**). Recuento 215 → **221** (**141 Ambos** · 38 Solo Cliente · 42 Solo Server; 193 Modrinth + 28 CurseForge).

| Mod | Versión | Fuente | Lado | Sección | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Cult of Azazel | `1.1.4.12` | CurseForge | Ambos | 7 | `modId` **netherman**; estructura tipo mansión en el Nether. Dependencia obligatoria de *Wrath of Paimon*. Sin deps propias. |
| Entropy Lib / Cosmic Entropy | `0.0.2` | CurseForge | Ambos | 7 | `modId` **cosmicentropy**; framework de shaders/luces/partículas. Dependencia obligatoria de *Wrath of Paimon* (`[0.0.1,)`). Exige Forge `[47.4.10,48)` → **47.4.28** OK. |
| VzlingLib | `0.98.8` | Modrinth | Ambos | 7 | `modId` **vzling**; librería de Vzling. Dependencia obligatoria de *Hadean Breathe* (`[0.98.8,)`). Sin deps propias. |
| Hadean Breathe | `0.25.7` | CurseForge | Ambos | 7 | Jefes del Nether. Requiere `vzling` ≥ 0.98.8 (VzlingLib). |
| Cult of Azazel: Wrath of Paimon | `0.0.3` | CurseForge | Ambos | 7 | Addon de *Cult of Azazel* (Paimon, misiones, recompensas, castillo). Requiere `geckolib` `[4.4.9,5.0.0)` (pack tiene 4.8.6 ✓), `netherman` y `cosmicentropy`. |
| Devourer of Gods (DoG) | `1.2.0` (hotfix1) | CurseForge | Ambos | 7 | Jefe *DoG* de Terraria Calamity (`modId` **dog**). Requiere `geckolib` `[4.8,5.0)` (4.8.6 ✓) y `cloth_config` opcional `[11.0,12.0)` (11.1.136 ✓). **Incompat con Entity Culling**: se añadieron sus 5 entidades a `config/entityculling.json` (render y tick). |

- Archivos: `cultofazazelforge-1.1.4.12.jar` (`file-id` 8655335), `cosmicentropy-forge-1.20.1-0.0.2.jar` (`file-id` 9653174), `vzling-0.98.8-1.20.1-forge.jar` (Modrinth `mIKxdWeC`), `hadean_breathe-0.25.7-1.20.1-forge.jar` (`file-id` 9154096), `wrathofpaimon-0.0.3.jar` (`file-id` 9670595), `dog-1.2.0-hotfix1.jar` (`file-id` 9517811, `project-id` 1630975).
- **Nota sobre `dog`:** el proyecto `dog` (`1630975`) *es* Devourer of Gods. cfwidget lo confunde con un mod antiguo de 1.15.2 (`project 393409`), así que se añadió por **id de proyecto**, no por slug.
- Dependencias verificadas leyendo `META-INF/mods.toml` de cada jar; hashes SHA-1/SHA-512 comprobados tras copiar a `mods/`.

---

## 22. Lote 13 — Mobs de Kannodi (2026-12-07)

Dos mods de mobs pedidos por Kannodi; uno arrastra una librería obligatoria, así que se instala la cadena completa (**3 mods**). Recuento 221 → **224** (**144 Ambos** · 38 Solo Cliente · 42 Solo Server; 193 Modrinth + 31 CurseForge).

| Mod | Versión | Fuente | Lado | Sección | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hedge's Bestiary | `1.1.6` | CurseForge | Ambos | 9 | `modId` **hedges_bestiary**. Bestiario de criaturas con monturas y combate. Sin deps propias (solo `forge` y `minecraft [1.20.1]`). Tecla `key.hedges_bestiary.mountSpecialKey`. |
| Spectacular Mobs of Peligoro (Legacy) | `1.0.2` | CurseForge | Ambos | 9 | `modId` **smop**. Mobs espectaculares de Peligoro. Requiere `deluxelib` `[1.0.3,1.1)` (el pack trae 1.0.3). Teclas `key.smop.descend`, `key.smop.open_inventory`, `key.smop.toggle_hitboxes`. |
| Deluxe_Lib | `1.0.3` | CurseForge | Ambos | 12 | `modId` **deluxelib**. Librería de animación, IA, combate y render de Darkblade. Dependencia obligatoria de *SMOP*. Sin deps propias. |

- Archivos: `hedges_bestiary-1.1.6-forge.jar` (`file-id` 9521248, `project-id` 1689358; SHA-1 `7b996574c169f740343f56120db608524330d734`), `smop-1.0.2-1.20.1.jar` (`file-id` 9926190, `project-id` 1671283; SHA-1 `48a9ad16fda554e775e10b11d95db061d667660c`), `deluxelib-1.0.3-1.20.1.jar` (`file-id` 9926061, `project-id` 1594910; SHA-1 `4be3115c2c4d57f3c00f84d9f49d02c388bc3b56`).
- Dependencias verificadas en `META-INF/mods.toml`; hashes SHA-1 comprobados tras copiar a `mods/`.

## 23. Cosmetic Armor Reworked (2026-12-07)

Pedido por Kannodi: permite llevar un conjunto de armadura visible y otro funcional, y ocultar la armadura para la skin. Recuento 224 → **225** (**145 Ambos** · 38 Solo Cliente · 42 Solo Server; 193 Modrinth + 32 CurseForge).

| Mod | Versión | Fuente | Lado | Sección | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Cosmetic Armor Reworked | `1.20.1-v1a` | CurseForge | Ambos | 7 | `modId` **cosmeticarmorreworked**. Dos sets (visual + funcional) y armadura oculta en la skin. Sin deps propias (solo `forge [47,)`). Tecla `cos.key.opencosarmorinventory`. |

- Archivo: `cosmeticarmorreworked-1.20.1-v1a.jar` (`file-id` 4600191, `project-id` 237307; SHA-1 `afd9fa3fe95e8c086e8d439df403ed1e5ea5cbea`).
- Dependencias verificadas en `META-INF/mods.toml` (solo `forge`); hash SHA-1 comprobado tras copiar a `mods/`.

## 24. Ghost Villager (2026-12-07)

Pedido por Kannodi: añade un aldeano fantasma. Recuento 225 → **226** (**146 Ambos** · 38 Solo Cliente · 42 Solo Server; 193 Modrinth + 33 CurseForge).

| Mod | Versión | Fuente | Lado | Sección | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ghost Villager | `1.0.0` | CurseForge | Ambos | 9 | `modId` **ghost_villager**. Aldeano fantasma. Requiere `architectury [9.2.14,)` (el pack trae 9.2.14). Sin más deps. |

- Archivo: `ghost_villager-forge-1.0.0+1.20.1.jar` (`file-id` 8193063, `project-id` 1564000; SHA-1 `aaff83e61761d5e521be1b452347b83df0941a9f`).
- Dependencias verificadas en `META-INF/mods.toml` (`forge [47,)`, `minecraft [1.20.1,)`, `architectury [9.2.14,)`); hash SHA-1 comprobado tras copiar a `mods/`.

## 25. Lote 14 - Aldeanos, aeronaves y optimizacion (2026-12-07)

Pedido por Kannodi. Recuento 226 → **235** final (**154 Ambos** · **39 Solo Cliente** · **42 Solo Server**; 195 Modrinth + 40 CurseForge), tras retirar `Psycho Villagers` por incompatibilidad con MCA 7.7.3 (ver §13). *Resourceful Lib 2.1.29* y *Resourceful Config 2.1.3* ya estaban instalados (deps de otros mods), asi que no cuentan como nuevos.

| Mod | Version | Fuente | Lado | Seccion | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Streams Reflowing | `2.17.5` | CurseForge | Ambos | 11 | `modId` **streamsreflowing**. Rios/arroyos con corriente en cualquier terreno (worldgen). Sin deps. |
| Immersive Pillagers | `0.1.6` | CurseForge | Ambos | 9 | `modId` **immersive_pillagers**. Saqueadores con asedios/estructuras. Deps: `immersive_aircraft [1.4.1,)`, `immersive_melodies [0,)` (0.8.6 instalado). |
| Better Blood Overlay | `3.0.1` | CurseForge | Solo Cliente | 3 | `modId` **betterbloodoverlay_1_20_1**. Overlay de sangre. Sin deps. |
| Psycho Villagers | `0.8.4` | CurseForge | Ambos | 9 | `modId` **psycho_villagers**. Aldeanos hostiles. Dep: `mca [7.0,)`. *(retirado 2026-12-07: MCA 7.7.3 no expone su API, ver §13)* |
| Villager Names | `9.0` | CurseForge | Ambos | 4 | `modId` **villagernames**. Nombres de aldeanos; lista en `config/serilum/villagernames/customnames.txt` (separados por comas). Dep: `collective [8.84,)`. |
| Luxium | `2.8.6-pre-alpha` | CurseForge | Solo Cliente | 1 | `modId` **luxium**. Iluminacion dinamica sin shaders. Deps: `embeddium [0.3.31,0.4)` (0.3.31 instalado), `forge [47.1.3,)`. |
| Immersive Aircraft | `1.5.0` | CurseForge | Ambos | 4 | `modId` **immersive_aircraft**. Aeronaves. Dep: `ad_astra [1.15.6,)`. |
| MCA Reborn | `7.7.3+1.20.1` | Modrinth | Ambos | 9 | `modId` **mca**. Rehace aldeanos (relaciones, familias, misiones). Sin deps obligatorias (solo `minecraft`, `forge`). Cambio de contenido grande. |
| Ad Astra | `1.15.21` | Modrinth | Ambos | 10 | `modId` **ad_astra**. Dimensiones espaciales. Deps: `resourcefullib [2.1.23,)`, `resourcefulconfig [2.1.0,)`, `botarium [2.3.0,)`. |
| Botarium | `2.3.4` | Modrinth | Ambos | 12 | `modId` **botarium**. Libreria de Ad Astra. Deps: `resourcefullib`, `resourcefulconfig`. |
| Collective | `8.88` | CurseForge | Ambos | 12 | `modId` **collective**. Libreria de Serilum. Dep: `forge`. |
| Ixeris | `4.6.11+1.20.1-forge` | Modrinth | Solo Cliente | 1 | `modId` **ixeris**. Optimizacion de renderizado multihilo (cliente obligatorio, server no soportado). Sin deps. |

- Archivos: `immersive_pillagers-forge-0.1.6-1.20.1.jar` (CF 9866639/1645962; SHA-1 `6e7345840ac909e74280ef18e52464d12e265eb3`), `betterbloodoverlay-forge-1.20.1-3.0.1.jar` (CF 9579220/1332112; SHA-1 `a8c80dd83b6d1b7d25adccd078c249f900764cd4`), `psycho_villagers-0.8.4.jar` (CF 9915553/1359884; SHA-1 `da80c3936783c3f62c1af249d06d8a7ab7015856`), `villagernames-1.20.1-9.0.jar` (CF 9510913/345854; SHA-1 `be31be9378b90fe95ec3476dd91e52d581ce3f14`), `Luxium-Let-there-be-light-2.8.6-pre-alpha-forge-fabric-1.20.1.jar` (CF 9978550/1463807; SHA-1 `f31669e929f109e70265edd342b281d8a1df1485`), `immersive_aircraft-1.5.0+1.20.1-forge.jar` (CF 8865821/666014; SHA-1 `dceb59fc5dbfa30625bfa56256480708e0c58419`), `minecraft-comes-alive-7.7.3+1.20.1-universal.jar` (Modrinth `1W98a849`/`jcaQPEz7`), `ad_astra-forge-1.20.1-1.15.21.jar` (Modrinth `3ufwT9JF`/`8EwzHQkx`), `botarium-forge-1.20.1-2.3.4.jar` (Modrinth `2u6LRnMa`/`O7D6FTfW`), `collective-1.20.1-8.88.jar` (CF 9754850/342584; SHA-1 `8f67948eaed0744bbc3731fab8d024c0445dc2d1`), `Ixeris-4.6.11+1.20.1-forge.jar` (Modrinth `p8RJPJIC`/`3Rq06zkB`), `StreamsReflowing-1.20.1-forge-2.17.5.jar` (CF 1581408/9639262; SHA-1 `ef17f2e65210a99a929bf80d3faeafbc3edf5fab`).
- Auditoria de cierre sobre las 235 jars: **0 dependencias obligatorias faltantes**. El unico aviso restante (*Amendments 2.2.6 → moonlight `1.20-2.16.0`*) es un falso positivo del comparador: esa pareja ya estaba instalada y funciona en juego.
- Nota: *MCA Reborn*, *Ad Astra* y *Streams Reflowing* cambian mundo/aldeanos de forma notable; conviene probar rendimiento y RAM (Streams genera rios en chunks nuevos).

---

## 26. Limpieza de mods retirados (2026-12-07)

Recuento 235 → **231** (**151 Ambos** · **38 Solo Cliente** · **42 Solo Server**; **192 Modrinth + 39 CurseForge**). Detalle de cada retirada en §13.

| Mod retirado | Fuente | Lado | Motivo |
| :--- | :--- | :--- | :--- |
| Minecraft Comes Alive (MCA) `7.7.3+1.20.1` | Modrinth | Ambos | Aldeanos de gran alcance sin balancear; `AsyncLocator` (`integrated_api`) no guardaba aldeanos al apagar el server dedicado |
| Luxium `2.8.6-pre-alpha` | CurseForge | Solo Cliente | Bugs visuales en pre-alpha; buscar alternativa ligera para PC potata (`Sodium Dynamic Lights` sigue) |
| Ad Astra `1.15.21` | Modrinth | Ambos | Sin uso; `immersive_aircraft` solo lo pedía como dep opcional (`mandatory = false`) |
| Botarium `2.3.4` | Modrinth | Ambos | Librería huérfana que solo usaba `Ad Astra` |

- También se quitaron sus configs (`config/mca.json`, `config/luxium-client.toml`, `config/ad_astra*.jsonc`) y sus entradas en `PRESERVE` de [`scripts/refresh-index.py`](../scripts/refresh-index.py) (13 → 11 archivos).
- Limpieza de entradas muertas de mods ya retirados en `config/jei/client/ingredient-list-mod-sort-order.ini`.
- Nuevo [resourcepacks/wrathofpaimon-fix/](../resourcepacks/wrathofpaimon-fix) (`pack_format: 15`): `assets/wrathofpaimon/models/block/empty.json` apunta a `minecraft:block/chiseled_polished_blackstone` para corregir la textura morada/negra faltante de los bloques `impaled_player_1/2/3` de *Wrath of Paimon 0.0.3*.
- Auditoría final: **0 dependencias obligatorias faltantes** sobre las 231 jars.

- **Hedge's Bestiary** (`1.1.6`) + **Spectacular Mobs of Peligoro (Legacy)** (`1.0.2`) retirados (2026-12-08). Se quitó también **Deluxe_Lib** (`1.0.3`), su única dependencia en el pack (SMOP la requería; Hedge's no tenía deps). Sus configs `config/hedges_bestiary.toml` y `config/smop-client.toml` y la entrada de `ingredient-list-mod-sort-order.ini` también se eliminaron.
