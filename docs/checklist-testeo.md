# Checklist de pruebas en juego — Offlinecraft 2026

Pruebas prácticas para Kannodi y amigos en **Prism Launcher** · Minecraft `1.20.1` · Forge `47.4.28` · **192 mods**.

> **Cómo usar:** copia esta lista a un mundo creativo nuevo y a una copia del mundo de supervivencia. Marca `- [x]` lo que ya probaste y anota cualquier decisión en [cambios-kannodi.md](./cambios-kannodi.md) o [bitacora-configs.md](./bitacora-configs.md).

**Ya cerrado — no hace falta volver a probarlo:** `Ribbits` + `GeckoLib` (sin warnings), `Radium` + `ModernFix` (0 conflictos `@Overwrite`), `Default Skill Trees` (carga bien en `logs/latest.log`), `End's Phantasm` (`obsidian_tower.beautify = false` ya aplicado), arranque en mundo nuevo (0 crashes, `kannodi-gliders` y `kannodi-skills` cargan solos).

---

## 1. Arranque, UI, Keybinds y Datapacks

- [ ] **Arranque:** el logo de Offlinecraft se ve en Prism y el mundo nuevo carga sin crashes (revisar `logs/latest.log`).
- [ ] **Keybinds de Kannodi:** `G` rueda de hechizos de *Iron's Spells*, `F8` árbol de skills (*Pufferfish's Skills*), `H` carcaj de *Nyf's Quiver*, `Caps Lock` boost/transmit de *Deeper and Darker*.
- [ ] **Keybinds del Lote 6:** `C` de *Ok Zoomer* y `Left Alt` de *Nullnite's Echo*; confirmar que no chocan con *Relics* ni con los atajos de *Create* (si estorban, reasignar en Opciones → Controles).
- [ ] **Datapacks:** en creativo ejecutar `/datapack list` y confirmar que aparecen activos `file/kannodi-gliders` y `file/kannodi-skills`.
- [ ] **JEI — paragliders:** buscar `paraglider` y comprobar que las recetas nuevas piden **2 del material + 1 cuero** (más 2 hilos, 4 palos y 1 pluma) y que **no** aparece ningún `reinforced_paper*`.
- [ ] **GUI de atributos (Apothic):** abrir la pestaña de atributos y confirmar que quedó limpia (38 visibles). Si ves un stat que debería estar oculto, pulsa **F3+H** para ver su ID (revisar sobre todo `puffish_attributes:jump` o algún stat nuevo) y anotarlo para `config/attributeslib.cfg`.

---

## 2. Combate, Magia, Skills y Balance

- [ ] **Combo de combate:** *Better Combat 1.9.0* + *Simply Swords 1.70.2* + *Combat Roll* (0.6 s de invulnerabilidad al rodar) + *Spell Engine*. Probar swings, animaciones y que el roll cubra el ataque.
- [ ] **Pufferfish's Skills (`F8`):** probar el ritmo de subida en `Combat`, `Mining`, `Magic I`, `Class Skills` y `Weapon Skills`.
  - [ ] Decidir tope de nivel / `spent_points_limit` en **Combat**.
  - [ ] Verificar si la **Fortuna `+0.5` por nodo** de Mining rompe la economía de menas (probar una sesión de minería real).
- [ ] **DPS real con Target Dummy** (*MmmMmmMmmMmm*): combinar *Iron's Spells* + *Spell Engine* + *Relics* + *Relics RPG* + *Artifacts* + *Jewelry* + *Apothic Attributes* (incluido *Gateways to Eternity*) y anotar el daño por golpe/hechizo.
- [ ] **Bug de velocidad — Artifacts + Reliquified Artifacts:** probar `Running Shoes`, `Cowboy Hat` y `Aqua Dashers` y comprobar si la velocidad extrema rompe la carga de chunks:
  - [ ] `/gamerule artifacts.running_shoes.speedBonus 10`
  - [ ] `/gamerule artifacts.cowboy_hat.speedLevel 0`
  - [ ] Opcional: `/gamerule artifacts.aqua_dashers.enabled false`
  - [ ] Revisar la config de *Relics / Reliquified* para las botas convertidas (los gamerules pueden no aplicarles).
- [ ] **Contenido de combate:**
  - [ ] *Soul Fire'd*: daño del fuego de almas en el Nether y en PvP.
  - [ ] *Kung Fu Kitty* (`punchingcats`): puños y comportamiento con `wolfLikeCats = false`.
  - [ ] *Wither: Reincarnated*: pelea completa y escalado con *Majrusz's Progressive Difficulty*.
  - [ ] Jefes de *Dungeon Now Loading* (vigilar escalado con Majrusz).
  - [ ] Raids y *Undead Army*: *It Takes A Pillage*, *Illager Invasion*, *Friends & Foes*, *Raided*, *Orcz* + *Majrusz's Progressive Difficulty* (que no se acumulen en exceso).

---

## 3. Worldgen, Estructuras y Dimensiones (`/locate`)

- [ ] **Overworld** (*Tectonic 3.0.17* + *Regions Unexplored* + *Terralith* + *Climate Rivers* + *YUNG's Better Caves*): comprobar si *Climate Rivers* pisa ríos/terreno o si conviene quitarlo.
- [ ] **Aldeas CTOV 3.3.3:** usar `/locate structure minecraft:village_plains` (y otras variantes) y revisar integración con *Chef's Delight*, *Friends & Foes* y *Waystones*. Decidir si se mantiene `3.3.3` + compat packs o se vuelve a `3.4.14`.
- [ ] **Densidad de estructuras:** con `/locate` (o el autocompletado de `/place structure` para sacar IDs) revisar *MVS*, *YUNG's*, *IDA* y *Dungeon Now Loading*. Si satura el Overworld, valorar el **Config Pack de MVS** como datapack del mundo.
- [ ] **Nether:** revisar la proporción de biomas de *Jaden's Nether Expansion* junto a *Regions Unexplored*; si hace falta, ajustar `vanilla_nether_region_weight` en `config/terrablender.toml`. No mezclar con *Nether Descent*.
- [ ] **End:** probar *End Remastered* (12 ojos) + *Lootr* + *YUNG's Better Strongholds* + *YUNG's Better End Island* + *End's Phantasm* (confirmar torres limpias con `obsidian_tower.beautify = false`) + *Nullnite's Echo*.
- [ ] **Deeper and Darker:** entrar a *The Otherside* y confirmar si conviene que cualquier dimensión (`{regex}.*` en `majruszsdifficulty.json`) active el modo **Expert** (hoy sí lo hace; decidir si se limita).

---

## 4. Gráficos, Shaders (`Oculus` ON/OFF), Cámara y Audio

- [ ] **Create 6.0.8 + Colorwheel + MTR 4.0.5 + ImmediatelyFast:** probar con shaders **ON y OFF** (vigilar parpadeo del HUD de Create y el render de trenes).
- [ ] **Loot Beams: Refork** e **Immersive Paintings** con shaders ON/OFF. Anotar los límites a poner en `config/immersive_paintings.json`: `maxUserImages`, `maxUserImageWidth` / `maxUserImageHeight` y `maxPaintingResolution`.
- [ ] **Enhanced Block Entities:** cofres, camas y carteles de `deeperdarker` en *Amendments* (si hay bugs visuales, bajar `experimental_chests`, `experimental_beds` o `experimental_signs` en `config/enhanced_bes.properties`).
- [ ] **YUNG's Cave Biomes:** medir FPS con partículas de tormentas de arena (si cae, bajar `Render Extra Particles During Sandstorms`).
- [ ] **Farsight:** decidir si bajar `maxRenderDistance` de `64` a `16`–`24` para PCs modestas (`config/farsight.json`).
- [ ] **Cámara:** *Better Third Person* + *Combat Roll* + *Not Enough Animations* + *Ok Zoomer*: comprobar que el roll y el combate en 3ª persona se sienten cómodos.
- [ ] **Audio:** *Presence Footsteps [FORGE]* + *Audio Improvements* + *Sound Physics Remastered*: pasos, reverb y mono en discos/note blocks equilibrados (`config/audioImprovementsConfig.json`).

---

## 5. Reglas Multiplayer y QoL (antes de abrir el dedicado)

- [ ] **From The Fog:** verificar y desactivar eventos/estructuras destructivas cerca de bases.
- [ ] **Waystones:** definir coste de XP, cooldown y `spawnInVillages` en `config/waystones-*.toml`.
- [ ] **Carry On:** decidir si bloquear `minecraft:villager` u otros mobs en `forbiddenEntities` (`config/carryon-common.toml`).
- [ ] **Mods QoL:** probar *Brewin' and Chewin'* y *Diagonal Fences*.
- [ ] **Prueba final cliente ↔ servidor dedicado:** conectar con los **34 mods Solo Cliente excluidos** y validar *Better Third Person* (¿`MATCH_VERSION`?) y *Presence Footsteps* en el server.

---

## 6. Cómo anotar lo que encuentres

Cuando termines una ronda de pruebas (o un cambio de config, datapack o mod), haz **las dos cosas**, no una:

1. **Actualiza los documentos principales del proyecto:**
   - [`bitacora-configs.md`](./bitacora-configs.md) — cada cambio de `config/` o de un datapack.
   - [`TODO.md`](./TODO.md) — cierra lo resuelto y abre los pendientes nuevos.
   - [`mods.md`](./mods.md) — si añadiste, quitaste o actualizaste un mod, con el `side` coherente con su `.pw.toml`.
   - este archivo — marca `- [x]` en lo que ya verificaste en juego.
2. **Y además anota tu resumen en [`cambios-kannodi.md`](./cambios-kannodi.md):** es la bitácora propia de Kannodi, para ver de un vistazo qué cambió él y por qué (balance, diseño) en cada ronda.

3. Si tocaste `config/`, `mods/` o `moonlight-global-datapacks/`, corre `python3 scripts/refresh-index.py` antes de commitear.
4. `git add` + `git commit` + `git push`.
