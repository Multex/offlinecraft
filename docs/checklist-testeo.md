# Checklist de pruebas en juego — Offlinecraft 2026

Pruebas prácticas para Kannodi y amigos en **Prism Launcher** · Minecraft `1.20.1` · Forge `47.4.28` · **235 mods**.

> **Cómo usar:** copia esta lista a un mundo creativo nuevo y a una copia del mundo de supervivencia. Marca `- [x]` lo que ya probaste y anota cualquier decisión en [cambios-kannodi.md](./cambios-kannodi.md) o [bitacora-configs.md](./bitacora-configs.md).

**Ya cerrado — no hace falta volver a probarlo:** `Ribbits` + `GeckoLib` (sin warnings), `Radium` + `ModernFix` (0 conflictos `@Overwrite`), `Default Skill Trees` (carga bien en `logs/latest.log`), arranque en mundo nuevo (0 crashes, `kannodi-gliders` y `kannodi-skills` cargan solos).

---

## 1. Arranque, UI, Keybinds y Datapacks

- [x] **Arranque:** el logo de Offlinecraft se ve en Prism y el mundo nuevo carga sin crashes (revisar `logs/latest.log`).
- [x] **Keybinds de Kannodi:** `G` rueda de hechizos de *Iron's Spells*, `F8` árbol de skills (*Pufferfish's Skills*), `H` **libre** (quedó sin uso al quitar *Nyf's Quiver*), `Caps Lock` boost/transmit de *Deeper and Darker*.
- [x] **Keybinds del Lote 6:** `C` de *Ok Zoomer* y `Left Alt` de *Nullnite's Echo*; confirmar que no chocan con *Relics* ni con los atajos de *Create* (si estorban, reasignar en Opciones → Controles).
- [x] **Datapacks:** en creativo ejecutar `/datapack list` y confirmar que aparecen activos `file/kannodi-gliders`, `file/kannodi-skills`, `file/kannodi-mobs`, `file/kannodi-effects` y `file/kannodi-fishing`.
- [x] **Árboles +10 %:** abrir cada árbol (F8) y comprobar que la XP para el siguiente nivel es un 10 % mayor (p. ej. Mining nivel 1 = 330, Magic I = 330) y que Magic II / School I/II cargan sin errores en el log.
- [x] **Campanas:** colocar una campana, tocarla (clic derecho y con cadena de Amendments) y comprobar que se ve y se balancea; en una raid, que marca a los illagers.
- [x] **Sodium Dynamic Lights:** antorcha en mano ilumina; su página aparece en *Opciones → Vídeo* (Embeddium) y no baja mucho los FPS.
- [x] **Vanilla+ Tools:** craftear un martillo y una excavadora; pican 3×3 y no rompen bloques protegidos ni de estructuras raras.
- [x] **Skin Restorer (server dedicado):** `/skin set <nombre>` cambia la skin y otros jugadores la ven.
- [x] **Immersive Melodies:** craftear un instrumento, tocar una melodía y comprobar que otro jugador la oye (y que suena con Sound Physics).
- [x] **P.E.K.K.A. Craft:** invocar el Mini P.E.K.K.A., que siga y defienda; probar que no ataca a mascotas ni aldeanos y que la descarga desde CurseForge funciona en Prism.
- [x] ~~**Farol de cinturón**~~ *(quitado 2026-12-07: eliminados `Equipable Lanterns`, `Radiant Gear` y `kannodi-luces`)*.
- [x] **Dynamic Lantern (`2.0.0-mc1.20.1`):** *(probado 2026-12-07: funciona a la perfección)* farol vanilla en el slot `belt` de Curios con físicas en cintura y luz dinámica.
- [x] **Responsive Shields (`2.3`) + Cut Through (`8.0.2`):** *(probados 2026-12-07)* escudo instantáneo y golpes a través de pasto/bloques sin colisión.
- [x] **JEI — paragliders:** buscar `paraglider` y comprobar que las recetas nuevas piden **2 del material + 1 cuero** (más 2 hilos, 4 palos y 1 pluma) y que **no** aparece ningún `reinforced_paper*`.
- [x] **GUI de atributos (Apothic):** abrir la pestaña de atributos y confirmar que quedó limpia (38 visibles). Si ves un stat que debería estar oculto, pulsa **F3+H** para ver su ID (revisar sobre todo `puffish_attributes:jump` o algún stat nuevo) y anotarlo para `config/attributeslib.cfg`.
- [x] **Lote 9 — estructuras:** *(probado 2026-12-07)* `/locate structure` de *Towns and Towers*, *Dungeons and Taverns* e *Integrated Stronghold* funcionan; los ojos custom de *End Remastered* localizan `integrated_stronghold:stronghold` y activan el portal con los 12 ojos.
- [x] **Lote 9 — Croptopia + Croptopia Delight:** *(probado 2026-12-07)* semillas/cultivos y cosecha rápida con clic derecho funcionan (Quark `Simple Harvest` + `Do Harvesting Search = true`).
- [x] **Lote 9 — Small Ships:** construir un barco, poner velas, navegar y disparar un cañón; que se guarda al salir del mundo.
- [x] **Ragdollified:** matar mobs (zombi, araña, jefe) y ver que caen con física sin bajar mucho los FPS; probar con shaders y con Better Combat.
- [ ] **Stardew Fishing (`3.9`):** pescar con caña y comprobar que aparece el minijuego estilo *Stardew Valley* (barra verde + pez); que la entrada responde al clic izquierdo (`key.stardew_fishing.minigame_button`), que se puede cerrar y que el pez capturado entra al inventario. Revisar en `logs/latest.log` que no haya errores de *mixins* (afecta a `FishingHook`/bobbers).
- [ ] **Pool de pesca propia (`kannodi-fishing`):** pescar en **agua abierta** (5x4x5 de agua, sin bloques encima) muchas veces y comprobar que además del tesoro vanilla salen los ítems de `custom_treasure` (`nautilus_shell`, `heart_of_the_sea`, `emerald` 2-6, `diamond`, `experience_bottle` 1-3); verificar con `/datapack list` que `file/kannodi-fishing` está activo. Para probar rápido, subir temporalmente el `weight` a 100 en `fishing.json` y recargar con `/reload`.
- [ ] **Lote 12 — jefes (`Cult of Azazel`, `Wrath of Paimon`, `Hadean Breathe`, `Devourer of Gods`):** arrancar y confirmar en `logs/latest.log` que cargan `netherman`, `cosmicentropy`, `vzling`, `hadean_breathe`, `wrathofpaimon` y `dog` sin crash (ojo a errores de *Cosmic Entropy* en shaders/OpenGL y a *GeckoLib*). En creativo, buscar la mansión de *Cult of Azazel* y el castillo de Paimon (estructuras del Nether), comprobar que los jefes de *Hadean Breathe* aparecen y pelean, y probar la invocación de DoG (gusano cósmico) viendo que sus segmentos/láseres no desaparecen (Entity Culling ya excluye `dog:*`); revisar que las misiones/recompensas de Paimon funcionan.
- [ ] **Lote 13 — mobs (`Hedge's Bestiary`, `Spectacular Mobs of Peligoro`, `Deluxe_Lib`):** arrancar y confirmar en `logs/latest.log` que cargan `hedges_bestiary`, `smop` y `deluxelib` sin crash. En creativo, invocar/probar los mobs de *Hedge's Bestiary* (incluida la montura con `key.hedges_bestiary.mountSpecialKey`) y los de *SMOP* (teclas `descend`/`open_inventory`/`toggle_hitboxes`), y comprobar que las animaciones, hitboxes y IA de *Deluxe_Lib* se ven bien.
- [ ] **Cosmetic Armor Reworked:** abrir el inventario de armadura cosmética (tecla `cos.key.opencosarmorinventory`), poner un set visual sobre otro funcional y comprobar que la protección/stats vienen del funcional y la skin muestra el visual; probar ocultar la armadura y que se mantiene al salir y entrar.
- [ ] **Ghost Villager:** confirmar en `logs/latest.log` que carga `ghost_villager` sin crash; en creativo/localizar un aldeano fantasma y comprobar aparición, sonidos e IA, y que las aldeas normales siguen bien.

---

## 2. Combate, Magia, Skills y Balance

- [x] **Combo de combate:** *Better Combat 1.9.0* + *Simply Swords 1.70.2* + *Combat Roll* (0.6 s de invulnerabilidad al rodar) + *Spell Engine*. Probar swings, animaciones y que el roll cubra el ataque.
- [ ] **Rotten Stink (Born in Chaos):** dejar que un *Decaying Zombie*, *Swarmer* o *Zombie Fisherman* golpee y comprobar que el efecto `born_in_chaos_v1:rotten_smell` **no aparece** (ni moscas/peces cadáver). Con `/effect give @s born_in_chaos_v1:rotten_smell` se ve que el datapack lo quita casi al instante.
- [ ] **Carcaj de Archers:** comprobar que el carcaj de *Archers* (`small/medium/large_quiver`) se equipa en Curios y funciona, ahora que *Nyf's Quivers* ya no está.
- [x] **Pufferfish's Skills (`F8`):** probar el ritmo de subida en `Combat`, `Mining`, `Magic I`, `Class Skills` y `Weapon Skills`.
  - [x] Decidir tope de nivel / `spent_points_limit` en **Combat**.
  - [x] Verificar si la **Fortuna `+0.5` por nodo** de Mining rompe la economía de menas (probar una sesión de minería real).
- [ ] **DPS real con Target Dummy** (*MmmMmmMmmMmm*): combinar *Iron's Spells* + *Spell Engine* + *Relics* + *Relics RPG* + *Artifacts* + *Jewelry* + *Apothic Attributes* (incluido *Gateways to Eternity*) y anotar el daño por golpe/hechizo.
- [ ] **Bug de velocidad — Artifacts + Reliquified Artifacts:** probar `Running Shoes`, `Cowboy Hat` y `Aqua Dashers` y comprobar si la velocidad extrema rompe la carga de chunks:
  - [ ] `/gamerule artifacts.running_shoes.speedBonus 10`
  - [ ] `/gamerule artifacts.cowboy_hat.speedLevel 0`
  - [ ] Opcional: `/gamerule artifacts.aqua_dashers.enabled false`
  - [ ] Revisar la config de *Relics / Reliquified* para las botas convertidas (los gamerules pueden no aplicarles).
- [ ] **Contenido de combate:**
  - [ ] *Soul Fire'd*: daño del fuego de almas en el Nether y en PvP.
  - [ ] *Kung Fu Kitty* (`punchingcats`): con `wolfLikeCats = true`, un gato domesticado debe atacar al mob (o jugador, con PvP) que te pega y al que tú golpeas; no debe atacar creepers ni otras mascotas tuyas.
  - [ ] *Wither: Reincarnated*: pelea completa y escalado con *Majrusz's Progressive Difficulty*.
  - [ ] Jefes de *Dungeon Now Loading* (vigilar escalado con Majrusz).
  - [ ] Raids y *Undead Army*: *It Takes A Pillage*, *Illager Invasion*, *Friends & Foes*, *Raided*, *Raids: Enhanced* (minijefes), *Orcz* + *Majrusz's Progressive Difficulty* (que no se acumulen en exceso).
  - [ ] *Born in Chaos*: mobs y eventos nuevos; si saturan, ajustar con *Born In Configuration*.
  - [ ] **Raid completa en Difícil** con los cambios de 2026-12-06: en cada oleada deben aparecer illagers de *Raided* (Electromancer desde la 1), el *Invoker* como jefe y los minijefes de *Raids: Enhanced*. Anotar si alguna oleada es imposible.
  - [ ] **Balance de jefes (2026-12-06):** invocar `orcz:bigorcboss` y ver con `/data get entity @e[type=orcz:bigorcboss,limit=1] Health` que tiene 200 (o más con Majrusz); Fallen Chaos Knight con 90 y Supreme Bonescaller con 120.
  - [ ] **Ender Dragon con Ender Trigon:** 3 cabezas, ataques nuevos (atrapar, embestida, huevos de dragones bebé) y vida 450 (~518 en Expert) con `/data get entity @e[type=minecraft:ender_dragon,limit=1] Health`. Probar también con el dragón reinvocado y que las torres de obsidiana aguanten.
  - [ ] **Taller Trees (`treeHeight = 4`):** en chunks nuevos, los árboles salen 4 bloques más altos que vanilla sin cortarse ni chocar con estructuras; plantar un brote y ver que crece igual.
  - [ ] **Undead Army completa** (25 kills de no muertos la primera vez): confirmar que salen los mobs de *Born in Chaos* en las 6 oleadas y el *Supreme Bonescaller* en la última.

---

## 3. Worldgen, Estructuras y Dimensiones (`/locate`)

- [ ] **Overworld** (*Tectonic 3.0.17* + *Regions Unexplored* + *Terralith* + *Climate Rivers* + *YUNG's Better Caves*): comprobar si *Climate Rivers* pisa ríos/terreno o si conviene quitarlo.
- [ ] **Aldeas CTOV 3.3.3:** usar `/locate structure minecraft:village_plains` (y otras variantes) y revisar integración con *Chef's Delight*, *Friends & Foes* y *Waystones*. Decidir si se mantiene `3.3.3` + compat packs o se vuelve a `3.4.14`.
- [ ] **Densidad de estructuras:** con `/locate` (o el autocompletado de `/place structure` para sacar IDs) revisar *MVS*, *YUNG's*, *IDA*, *Dungeon Now Loading* e *Integrated Villages* (sus aldeas se suman a las de *CTOV*). Si satura el Overworld, valorar el **Config Pack de MVS** como datapack del mundo.
- [ ] **Nether:** revisar la proporción de biomas de *Jaden's Nether Expansion* junto a *Regions Unexplored*; si hace falta, ajustar `vanilla_nether_region_weight` en `config/terrablender.toml`. No mezclar con *Nether Descent*.
- [ ] **End:** en un mundo nuevo, buscar la fortaleza de *Integrated Stronghold* (`/locate structure integrated_stronghold:stronghold`) y confirmar que la sala del portal tiene los 12 marcos antiguos de *End Remastered*, vacíos, y que el portal abre con los 12 ojos. Probar junto a *Lootr*, *End's Phantasm* (torres decoradas, `obsidian_tower.beautify = true`) y *Nullnite's Echo*.
- [ ] **Deeper and Darker:** entrar a *The Otherside* y confirmar si conviene que cualquier dimensión (`{regex}.*` en `majruszsdifficulty.json`) active el modo **Expert** (hoy sí lo hace; decidir si se limita).

---

## 4. Gráficos, Shaders, Cámara y Audio

- [ ] **Create 6.0.8 + MTR 4.0.5 + ImmediatelyFast:** probar con shaders **ON y OFF** (vigilar parpadeo del HUD de Create y el render de trenes).
  - [ ] Con el filtro nuevo: bloques y objetos normales (tablones, herramientas de hierro) en el suelo **no** muestran haz ni recuadro al mirarlos; un arma de *Simply Swords* y un objeto encantado sí tienen haz (sin etiqueta encima). Al mirar una armadura o espada en el suelo, Jade solo muestra el nombre, sin stats ni descripción. Haces de colores distintos (hierro gris, oro, diamante cian, netherite rojizo, rúnica azul, únicas moradas) y visibles a más de 7 bloques, también con el objeto tapado por una colina.
- [ ] **Immersive Paintings** con shaders ON/OFF. Anotar los límites a poner en `config/immersive_paintings.json`: `maxUserImages`, `maxUserImageWidth` / `maxUserImageHeight` y `maxPaintingResolution`.
- [ ] **Enhanced Block Entities:** cofres, camas y carteles de `deeperdarker` en *Amendments* (si hay bugs visuales, bajar `experimental_chests`, `experimental_beds` o `experimental_signs` en `config/enhanced_bes.properties`).
- [ ] **YUNG's Cave Biomes:** medir FPS con partículas de tormentas de arena (si cae, bajar `Render Extra Particles During Sandstorms`).
- [ ] **Farsight:** decidir si bajar `maxRenderDistance` de `64` a `16`–`24` para PCs modestas (`config/farsight.json`).
- [ ] **Cámara:** *Better Third Person* + *Combat Roll* + *Not Enough Animations* + *Ok Zoomer*: comprobar que el roll y el combate en 3ª persona se sienten cómodos.
- [ ] **Audio:** *Presence Footsteps [FORGE]* + *Audio Improvements* + *Sound Physics Remastered*: pasos, reverb y mono en discos/note blocks equilibrados (`config/audioImprovementsConfig.json`).

---

## 5. Reglas Multiplayer y QoL (antes de abrir el dedicado)

- [ ] **From The Fog:** verificar y desactivar eventos/estructuras destructivas cerca de bases.
- [ ] **Crawl on Demand:** mantener `Alt izq.` gatea y al soltar se levanta (si hay techo bajo, sigue gateando); en multijugador los demás ven la postura. Create usa ahora `Y` (revisar junto al modificador de barra de *Iron's Spells*) y el colgante de Nullnite's Echo `X`; el HUD de habilidades de Relics se abre con `P`.
- [ ] **Logo de Offlinecraft (FancyMenu):** el menú principal muestra OFFLINE con CRAFT justo debajo, sin el logo vanilla, con el splash amarillo a la derecha de CRAFT sin tapar OFFLINE; sin barra de FancyMenu arriba ni pantalla de bienvenida. Probar también con ventana pequeña (854×480) y escala de interfaz 3/4: el logo se encoge y no pisa *Un jugador*.
- [ ] **Waystones:** definir coste de XP, cooldown y `spawnInVillages` en `config/waystones-*.toml`.
- [ ] **Carry On:** decidir si bloquear `minecraft:villager` u otros mobs en `forbiddenEntities` (`config/carryon-common.toml`).
- [ ] **Mods QoL:** probar *Brewin' and Chewin'* y *Diagonal Fences*.
- [ ] **Prueba final cliente ↔ servidor dedicado:** conectar con los **39 mods Solo Cliente excluidos** (incluye *Simply Tooltips*: el tooltip de un arma de *Simply Swords* se ve bien conectado al server) y validar *Better Third Person* (¿`MATCH_VERSION`?) y *Presence Footsteps* en el server.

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

## 7. Lote 14 - Aldeanos, aeronaves y optimizacion

- [ ] Immersive Pillagers: encontrar un asedio/estructura y comprobar spawns y botin.
- [ ] **MCA + Villager Names:** en una aldea, comprobar que los aldeanos de MCA aparecen con nombre de *Villager Names*, que las interacciones/familias de MCA siguen funcionando y que no hay crash por mixins de aldeanos.
- [ ] **Immersive Pillagers:** encontrar un asedio/estructura y comprobar spawns y botin; balancear junto a *Raided* e *Illager Invasion*.
- [ ] Immersive Aircraft: volar biplano y zeppelin; aterrizar y revisar colisiones.
- [ ] Ad Astra: crear cohete, viajar a la Luna y volver; comprobar oxigeno/trajes y rendimiento.
- [ ] Streams Reflowing + Climate Rivers: generar chunks nuevos y verificar visualmente rios con corriente sin pisarse con los de Climate Rivers, sin cortes ni lag.
- [ ] Luxium: iluminacion dinamica con Embeddium (sin shaders) sin crash.
- [ ] Ixeris: vuelo largo/carga de chunks sin stutter ni crash.
- [ ] Villager Names: nombres visibles y `/villagernames rename`; editar `customnames.txt` y recargar.
