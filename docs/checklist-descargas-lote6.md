# Checklist de Descargas — Offlinecraft 2026 (Lote 6)

Lista separada de [mods.md](./mods.md) para el **Lote 6** en **Prism Launcher** (instancia `Offlinecraft 2026` · Minecraft `1.20.1` · Forge `47.4.28`).

> **⚠️ Actualización 2026-12-06:** `Loot Beams: Refork`, `Nirvana Library` y `Common Network` se **eliminaron** del pack por un crash con `Simply Swords 1.70.2` (ver [mods.md](./mods.md) §13). Esta lista se conserva como historial del Lote 6.
>
> **Nota de elecciones cerradas:** el **Lote 6 está completo**. Se instalaron los **12 jars de Modrinth** (con sus `.pw.toml`) más `Elysium API`, `Nirvana Library` y `Common Network`, y `Kung Fu Kitty` se descargó manualmente desde CurseForge. Total: **192 `.jar`** en `mods/`.

---

## 1. Exclusivo de CurseForge — Descargar manualmente desde Prism Launcher (1)

- [x] **Kung Fu Kitty** (`1.0.0` · Ambos) — **CurseForge** — `kung-fu-kitty-1.20.1-forge-1.0.0.jar` · `modId: punchingcats` · 0 deps extra; `wolfLikeCats: false` ya viene por defecto en `config/punchingcats-server.json`

---

## 2. Ya descargados automáticamente en Prism Launcher — Lote 6 (12 — Modrinth)

*(Metadatos en `mods/*.pw.toml` del repo; packwiz descarga los `.jar` al instalar.)*

### Contenido, Visual, QoL y Worldgen (9)
- [x] **Diagonal Fences** (`v8.1.5-1.20.1-Forge` · Ambos) — **Modrinth** *(Dep: `Puzzles Lib` ✅; embebe `Diagonal Blocks`; añade bloques nuevos)* — `DiagonalFences-v8.1.5-1.20.1-Forge.jar`
- [x] **Brewin' and Chewin'** (`1.20.1-3.2.1` · Ambos) — **Modrinth** *(Dep: `Farmer's Delight` ✅ — barriles, bebidas y quesos)* — `BrewinAndChewin-1.20.1-3.2.1.jar`
- [x] **Ok Zoomer** (`5.4.0-beta.9+forge` · Solo Cliente) — **Modrinth** *(Sin deps externas; embebe `wrench_wrapper`; zoom configurable)* — `ok_zoomer-forge-5.4.0-beta.9.jar`
- [x] **Immersive Paintings** (`0.6.13+1.20.1` · Ambos) — **Modrinth** *(Sin deps — limitar `maxUserImages`/`maxUserImageWidth`/`maxPaintingResolution` en `config/immersive_paintings.json` y probar bajo `Oculus`)* — `immersive_paintings-0.6.13+1.20.1-forge.jar`
- [x] **Dungeon Now Loading** (`2.2` · Ambos) — **Modrinth** *(Sin deps — espaciado 64–80 chunks, compat `Lootr`; vigilar jefes con `Majrusz` y `toggle_destructive_blocks`)* — `Dungeon Now Loading-forge-1.20.1-2.2.jar`
- [x] **Jaden's Nether Expansion** (`2.3.5` · Ambos) — **Modrinth** *(Dep: `Elysium API` ✅ — revisar peso del Nether junto a `Regions Unexplored`)* — `Jadens-Nether-Expansion-2.3.5.jar`
- [x] **End's Phantasm** (`1.4-forge` · Ambos) — **Modrinth** *(Sin deps — desactivar `general.dragon_fight.obsidian_tower.beautify` en `config/phantasm.json` por `YUNG's Better End Island`)* — `phantasm-1.4.jar` — *2026-12-07: `beautify` vuelve a `true`, `YUNG's Better End Island` se quitó*
- [x] **Nullnite's Echo** (`1.1-forge` · Ambos) — **Modrinth** *(Deps: `End's Phantasm` ✅, `playerAnimator` ✅ — addon pequeño de `End's Phantasm`)* — `nullnite_echo-1.1.jar`
- [x] **Loot Beams: Refork** (`forge-1.20.1-3.4.7` · Solo Cliente) — **Modrinth** *(Dep: `Nirvana Library` ✅ — `DisplayTest` seguro `IGNORESERVERONLY`; probar con `Oculus` + `ImmediatelyFast`)* — `Loot Beams Refork-forge-1.20.1-3.4.7.jar`

### Librerías del Lote 6 (3)
- [x] **Elysium API** (`1.20.1-1.1.3` · Ambos) — **Modrinth** *(requerido por `Jaden's Nether Expansion`)* — `ElysiumAPI-1.20.1-1.1.3.jar`
- [x] **Nirvana Library** (`forge-1.20.1-2.2.0` · Solo Cliente) — **Modrinth** *(requerido por `Loot Beams: Refork`; deps `Fzzy Config` ✅ + `Common Network` ✅)* — `Nirvana Lib-forge-1.20.1-2.2.0.jar`
- [x] **Common Network** (`1.0.6-1.20.1` · Solo Cliente) — **Modrinth** *(requerido por `Nirvana Library`)* — `common-networking-forge-1.0.6-1.20.1.jar`

> **✅ Servidor dedicado:** `Nirvana Library` y `Common Network` se verificaron **seguros como `Solo Cliente` en bytecode** (canal acepta `ABSENT` y `isRemotePresent`). Su `.pw.toml` del repo ya tiene `side = "client"`, así que packwiz no los instala con `-s server`; no hay que excluirlos a mano. *(El aviso anterior de `both` venía de la ficha de Prism/Modrinth, antes de pasar el pack a packwiz.)*
