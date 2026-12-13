# Teclas (keybinds) de Offlinecraft

Lista completa de las teclas del pack, generada desde el `options.txt` de la instancia DEV de Kannodi (snapshot 2026-12-13; Saint's Dragons retirado). Los nombres de las acciones vienen de los archivos de idioma de cada mod (en español cuando el mod lo trae).

- **Aplicarlas:** con el juego cerrado, copiar las líneas `key_*` de [`assets/keybinds-kannodi.txt`](../assets/keybinds-kannodi.txt) (hoy **229 líneas `key_*`**) al `options.txt` de la instancia, o cambiarlas en *Opciones → Controles*.
- **Teclas de JEI:** solo funcionan dentro de inventarios y de la ventana de recetas, así que no chocan con las del juego.
- **No se cambiarán:** estas keybinds son las definitivas de Kannodi. No se reasignan ni se remapean para evitar choques; los choques de §2 se dejan como están. Si un mod nuevo añade sus propios defaults, se documentan tal cual y se respetan estas teclas.

Teclas recuperadas de la config antigua de Kannodi (snapshot `b369b87`, 18): `Enter` chat · `F8` árbol de habilidades · `G` círculo de hechizos · `I` transmisor de Sculk · `Bloq Mayús` impulso de Soul Elytra y de la aeronave · `Shift izq.` desmontar aeronave · `Z` desplegar vela (Small Ships) · `H` ascensor MTR · `P` lista de habilidades (Relics) · `T` usar habilidad (Hadean) · `Retroceso` saltar cinemática (FDLib) · `,` menú de herramienta (Create) · `X` colgante Nullnite · soulslike: `J` recoger invocaciones, `Y` transformar arma, `K` parry y `M` luz de luna.

Cambios de Kannodi del 2026-12-13: impulso de Soul Elytra `Bloq Mayús` → `Alt izq.` (solo se usa volando, así que no debería chocar con gatear; por probar); Freyr Sword quieta `Ctrl + Z` → `Tab` y devolverla `Shift + Z` → `Ctrl + Tab`; recoger invocaciones `Shift + Q` → `Z`. Nuevas al instalar mods: The Aether (`Espacio` salto de gravedad, `Shift + G` invisibilidad) y Enlightend (habilidad de las grebas de dash: venía en `G` y se movió a `H` para no chocar con el Círculo de Hechizos).

Resumen: **103 asignadas** y **126 sin asignar** (229 en total, igual que las `key_*` de `options.txt`); el archivo de Kannodi guarda todas esas líneas.

---

## 1. Teclas asignadas

### Minecraft

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `/` | Abrir comando en el chat | `key.command` |
| `1` | Ranura 1 | `key.hotbar.1` |
| `2` | Ranura 2 | `key.hotbar.2` |
| `3` | Ranura 3 | `key.hotbar.3` |
| `4` | Ranura 4 | `key.hotbar.4` |
| `5` | Ranura 5 | `key.hotbar.5` |
| `6` | Ranura 6 | `key.hotbar.6` |
| `7` | Ranura 7 | `key.hotbar.7` |
| `8` | Ranura 8 | `key.hotbar.8` |
| `9` | Ranura 9 | `key.hotbar.9` |
| `A` | Caminar hacia la izquierda | `key.left` |
| `Clic central` | Copiar bloque | `key.pickItem` |
| `Clic der.` | Interactuar/Colocar bloque | `key.use` |
| `Clic izq.` | Atacar/Destruir | `key.attack` |
| `Ctrl izq.` | Correr | `key.sprint` |
| `D` | Caminar hacia la derecha | `key.right` |
| `E` | Abrir/Cerrar inventario | `key.inventory` |
| `Enter` | Abrir chat | `key.chat` |
| `Espacio` | Saltar | `key.jump` |
| `F` | Cambiar objeto de mano | `key.swapOffhand` |
| `F11` | Pantalla completa | `key.fullscreen` |
| `F2` | Hacer captura de pantalla | `key.screenshot` |
| `F5` | Cambiar cámara | `key.togglePerspective` |
| `Q` | Soltar objeto seleccionado | `key.drop` |
| `S` | Caminar hacia atrás | `key.back` |
| `Shift izq.` | Agacharse | `key.sneak` |
| `Tab` | Lista de jugadores | `key.playerlist` |
| `W` | Caminar hacia delante | `key.forward` |

### The Aether

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Espacio` | Activar salto de gravedad (armadura de Gravitita) | `key.aether.gravitite_jump_ability.desc` |
| `Shift + G` | Alternar invisibilidad (Capa de invisibilidad) | `key.aether.invisibility_toggle.desc` |

### Backpacked

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `B` | Abrir la mochila equipada | `key.backpack` |

### Carry On

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Shift izq.` | Agarrar | `key.carry.desc` |

### Combat Roll

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `R` | Dar la vuelta | `keybinds.combatroll.roll` |

### Crawl on Demand

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Alt izq.` | Gatear (mantener) | `key.crawlondemand.crawl` |

### Create

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `,` | Menú de la Herramienta de Enfoque | `create.keyinfo.toolmenu` |
| `W` | Ponder: mantener sobre un ítem para ver su tutorial animado | `key.ponder.ponder` |

### Deeper and Darker

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Alt izq.` | Impulso del Soul Elytra | `key.deeperdarker.boost` |

### Enlightend

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `H` | Habilidad de las grebas de dash (Dashing Leggings) | `key.enlightened_end.dashing_leggings_ability` |

### EP: Nullnite's Echo

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Y` | Habilidad del colgante Nullnite | `key.nullnite_echo.pendant_ability` |

### FDLib

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Retroceso` | Saltar la cinemática actual (si está permitido) | `fdlib.key.end_cutscene` |

### Hadean Breathe

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `X` | Usar habilidad | `key.hadean_breathe.use_skill` |

### Immersive Aircraft

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Espacio` | Impulso de la aeronave | `key.immersive_aircraft.boost` |
| `Shift izq.` | Desmontar aeronave | `key.immersive_aircraft.dismount` |

### Iron's Spells 'n Spellbooks

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `G` | Abrir Círculo de Hechizos | `key.irons_spellbooks.spell_wheel` |
| `V` | Lanzar hechizo seleccionado | `key.irons_spellbooks.spellbook_cast` |

### Jade

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F4` | Mostrar usos | `key.jade.show_uses` |
| `Num 0` | Open Config | `key.jade.config` |
| `Num 1` | Show Overlay | `key.jade.show_overlay` |
| `Num 2` | Toggle Fluid | `key.jade.toggle_liquid` |
| `Num 3` | Show Recipes | `key.jade.show_recipes` |

### L_Ender's Cataclysm

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Shift + C` | Habilidad de la pechera | `key.cataclysm.chestplate_ability` |
| `Shift + F` | Habilidad del equipo de Cataclysm | `key.cataclysm.ability` |
| `Shift + V` | Habilidad de las botas | `key.cataclysm.boots_ability` |
| `Shift + X` | Habilidad del casco | `key.cataclysm.helmet_ability` |

### Marium's Soulslike Weaponry

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Bloq Mayús` | Parar el golpe con el escudo (parry) | `key.soulsweapons.parry` |
| `Ctrl + Tab` | Devolver la Freyr Sword a su dueño | `key.soulsweapons.return_freyr_sword` |
| `Shift + E` | Llamar de vuelta el arma arrojada "Soulbound" | `key.soulsweapons.return_thrown_weapon` |
| `Shift + R` | Transformar el arma Truco | `key.soulsweapons.switch_weapon` |
| `Shift + T` | Lunar Herald: disparar luz de luna | `key.soulsweapons.effect_shoot_moonlight` |
| `T` | Usar la habilidad especial del ítem | `key.soulsweapons.keybind_ability` |
| `Tab` | Freyr Sword quieta o en guardia | `key.soulsweapons.freyr_sword_stationary` |
| `Z` | Recoger las invocaciones en el ítem | `key.soulsweapons.collect_summons_soul_reaper` |

### Minecraft Transit Railway

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Num +` | Categoría de ciclo de depuración (Adelante) | `key.mtr.debug_cycle_positive` |
| `Num -` | Categoría de ciclo de depuración (Atrás) | `key.mtr.debug_cycle_negative` |
| `Num 4` | Depurar Campo 1 (Restar) | `key.mtr.debug_1_negative` |
| `Num 5` | Depurar Campo 2 (Restar) | `key.mtr.debug_2_negative` |
| `Num 6` | Depurar Campo 3 (Restar) | `key.mtr.debug_3_negative` |
| `Num 7` | Depurar Campo 1 (Añadir) | `key.mtr.debug_1_positive` |
| `Num 8` | Depurar Campo 2 (Añadir) | `key.mtr.debug_2_positive` |
| `Num 9` | Depurar Campo 3 (Añadir) | `key.mtr.debug_3_positive` |
| `←` | Alternar puertas | `key.mtr.train_toggle_doors` |
| `↑` | Acelerar vehículo | `key.mtr.train_accelerate` |
| `→` | Abrir Ascensor / Selección de Piso de Elevador | `key.mtr.lift_menu` |
| `↓` | Frenar vehículo | `key.mtr.train_brake` |

### Ok Zoomer

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `C` | Zoom | `key.ok_zoomer.zoom` |

### Pufferfish's Skills

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F8` | Abrir Árbol de Habilidades | `key.puffish_skills.open` |

### Quark

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F12` | Modo cámara | `quark.keybind.camera_mode` |

### Relics

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `W` | Investigar la reliquia bajo el cursor | `key.relics.research_relic` |


### Skarrier Mobs

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `W` | Dash de las botas Semi-Living | `key.skarrier_mobs.semi_living_boots_dash_keybind` |

### Small Ships

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Espacio` | Desplegar vela | `key.smallships.ship_sail` |

### Stardew Fishing

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Clic izq.` | Entrada del minijuego de pesca (solo dentro del minijuego) | `key.stardew_fishing.minigame_button` |

### Just Enough Items

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Alt + Clic der.` | Dar un ítem al inventario | `key.jei.cheatOneItemToInventory` |
| `Alt + Clic izq.` | Dar un stack al inventario | `key.jei.cheatItemStackToInventory` |
| `Alt + ↑` | Búsqueda anterior | `key.jei.previousSearch` |
| `Alt + ↓` | Búsqueda siguiente | `key.jei.nextSearch` |
| `Clic central` | Dar un stack (alternativo, creativo) | `key.jei.cheatItemStack2` |
| `Clic der.` | Dar un ítem (alternativo, creativo) | `key.jei.cheatOneItem2` |
| `Clic der.` | Limpiar filtro de búsqueda | `key.jei.clearSearchBar` |
| `Clic der.` | Mostrar usos | `key.jei.showUses2` |
| `Clic izq.` | Dar un ítem (creativo) | `key.jei.cheatOneItem` |
| `Clic izq.` | Mostrar receta | `key.jei.showRecipe2` |
| `Ctrl + Clic der.` | Ocultar ingrediente (comodín) | `key.jei.toggleWildcardHideIngredient` |
| `Ctrl + Clic der.` | Ocultar ingredientes si no se busca | `key.jei.toggleHideIngredientsWhenNotSearching` |
| `Ctrl + Clic izq.` | Alternar modo trampa | `key.jei.toggleCheatModeConfigButton` |
| `Ctrl + Clic izq.` | Craftear receta marcada (varias) | `key.jei.maxTransferRecipeBookmark` |
| `Ctrl + Clic izq.` | Ocultar ingrediente | `key.jei.toggleHideIngredient` |
| `Esc` | Cerrar la ventana de recetas | `key.jei.closeRecipeGui` |
| `R` | Mostrar receta | `key.jei.showRecipe` |
| `Retroceso` | Receta anterior | `key.jei.recipeBack` |
| `Shift + Clic izq.` | Craftear receta marcada (una) | `key.jei.transferRecipeBookmark` |
| `Shift + Clic izq.` | Dar un stack (creativo) | `key.jei.cheatItemStack` |
| `Shift + Clic izq.` | Mover ítem fantasma | `key.jei.quickMove` |
| `U` | Mostrar usos | `key.jei.showUses` |

---

## 2. Teclas compartidas y choques

Una tecla puede tener varias acciones porque cada una depende de **dónde estás o qué llevas**. Esta sección dice cuándo responde cada una para que el uso del pack no se pise.

**Cómo leer las tablas**

- **Contexto:** la condición que hace que la acción responda (a pie, montado, con una pieza de armadura, con un arma, dentro de una pantalla).
- **Riesgo:** ✅ no hay choque conocido por diseño. ⚠️ hay choque posible (o es probable) que hay que probar en juego. No se ha probado en juego todavía.
- Las combinaciones con `Shift`, `Ctrl` o `Alt` son teclas distintas en las opciones, pero Minecraft puede disparar también la tecla base al pulsar el modificador. Eso no está verificado y por eso se marca ⚠️ en la tabla B.

### A. Teclas base compartidas

| Tecla | Acción | Contexto | Riesgo |
| :--- | :--- | :--- | :--- |
| `4` | Ranura 4 (Minecraft) | Siempre, fuera de pantallas | ✅ |
| `Alt izq.` | Gatear, mantener (Crawl on Demand) | A pie | ⚠️ por probar: volando con Soul Elytra no debería gatear ni cortar el planeo |
| `Alt izq.` | Impulso del Soul Elytra (Deeper and Darker) | Solo volando con Soul Elytra | ⚠️ ver arriba |
| `Bloq Mayús` | Parar el golpe con el escudo, parry (Marium's Soulslike Weaponry) | Con escudo equipado | ✅ |
| `Clic izq.` | Atacar o destruir (Minecraft) | Siempre | ✅ |
| `Clic izq.` | Entrada del minijuego de pesca (Stardew Fishing) | Solo dentro del minijuego de pesca | ✅ |
| `Espacio` | Saltar (Minecraft) | A pie | ⚠️ en vehículo, saltar puede activar la acción del vehículo también |
| `Espacio` | Impulso de la aeronave (Immersive Aircraft) | Montado en aeronave | ⚠️ ver arriba |
| `Espacio` | Desplegar vela (Small Ships) | En barco de Small Ships | ✅ (solo en barco) |
| `Espacio` | Salto de gravedad (The Aether) | Con armadura de Gravitita | ✅ es un salto, va con el de Minecraft |
| `G` | Abrir Círculo de Hechizos (Iron's Spells 'n Spellbooks) | Siempre | ✅ |
| `R` | Dar la vuelta (Combat Roll) | A pie | ✅ |
| `Tab` | Lista de jugadores (Minecraft) | Mantener | ⚠️ con la Freyr Sword invocada, `Tab` también la deja quieta |
| `Tab` | Freyr Sword quieta o en guardia (Soulslike) | Freyr invocada | ⚠️ ver arriba |
| `Shift izq.` | Agacharse (Minecraft) | Siempre | ⚠️ ver Agarrar y Desmontar |
| `Shift izq.` | Agarrar (Carry On) | Mirando un bloque o entidad que se puede agarrar | ⚠️ puede agacharte a la vez |
| `Shift izq.` | Desmontar aeronave (Immersive Aircraft) | Montado en aeronave | ⚠️ puede agacharte a la vez |
| `W` | Caminar hacia delante (Minecraft) | Siempre | ⚠️ ver las acciones de abajo |
| `W` | Investigar la reliquia bajo el cursor (Relics) | Mirando una reliquia en el mundo | ⚠️ al caminar hacia delante puede investigar la reliquia a la vez |
| `W` | Ponder: mantener sobre un ítem para ver su tutorial (Create) | Mirando un ítem o bloque de Create | ⚠️ al caminar puede abrir el tutorial a la vez |
| `W` | Dash de las botas Semi-Living (Skarrier Mobs) | Con botas Semi-Living equipadas | ⚠️ caminar puede disparar el dash |
| `Z` | Recoger las invocaciones en el ítem (Soulslike) | Con Soul Reaper en mano | ✅ `Z` no tiene otra acción |

### B. Combinaciones con modificador que comparten tecla base

Estas combinaciones usan una tecla que ya existe sola. Son las que más se pisan con armadura y armas, porque el jugador las pulsa con el mismo equipo.

| Combinación | Acción | Tecla base que puede chocar | Contexto | Riesgo |
| :--- | :--- | :--- | :--- | :--- |
| `Shift + R` | Transformar el arma Truco (Soulslike) | `R` Dar la vuelta (Combat Roll) | Con el arma Truco en mano | ⚠️ puede dar la vuelta a la vez |
| `Ctrl + Tab` | Devolver la Freyr Sword a su dueño (Soulslike) | `Tab` Freyr quieta (Soulslike) y lista de jugadores | Freyr invocada | ⚠️ puede dejarla quieta antes de devolverla; `Ctrl` también corre |
| `Shift + G` | Alternar invisibilidad (The Aether) | `G` Círculo de Hechizos | Con Capa de invisibilidad | ⚠️ puede abrir el círculo a la vez |
| `Shift + F` | Habilidad del equipo de Cataclysm | `F` Cambiar objeto de mano (Minecraft) | Con equipo de Cataclysm | ⚠️ puede cambiar de mano a la vez |
| `Shift + X` | Habilidad del casco de Cataclysm | `X` Usar habilidad (Hadean Breathe) | Con casco de Cataclysm | ⚠️ puede usar la habilidad de Hadean a la vez |
| `Shift + C` | Habilidad de la pechera de Cataclysm | `C` Zoom (Ok Zoomer) | Con pechera de Cataclysm | ⚠️ puede hacer zoom a la vez |
| `Shift + V` | Habilidad de las botas de Cataclysm | `V` Lanzar hechizo seleccionado (Iron's Spells) | Con botas de Cataclysm | ⚠️ puede lanzar el hechizo a la vez |
| `Shift + E` | Llamar de vuelta el arma arrojada (Soulslike) | `E` Abrir inventario (Minecraft) | Con arma arrojada | ⚠️ puede abrir el inventario |
| `Shift + T` | Disparar luz de luna, Lunar Herald (Soulslike) | `T` Usar habilidad especial del ítem (Soulslike) | Con Lunar Herald | ⚠️ puede activar las dos habilidades |

### C. Teclas que solo funcionan dentro de pantallas

- **JEI** (`Clic izq.`, `Clic der.`, `Clic central`, `Shift + Clic izq.`, `Ctrl + Clic izq.`, `Ctrl + Clic der.`, `Alt + Clic`, `R`, `U`, `Retroceso`, `Esc`): solo funcionan dentro de la ventana de JEI o de inventarios. No chocan con las acciones del juego en el mundo.
- **Stardew Fishing** (`Clic izq.`): solo dentro del minijuego de pesca.

**Regla para mantener la lógica:** una tecla base nueva solo se asigna si no tiene acción en el mundo o si la acción depende de un equipo o montura distinto. Las combinaciones `Shift`, `Ctrl` y `Alt` de armadura y armas se documentan en la tabla B. Si una prueba confirma que un choque es real, se mueve la acción a una tecla libre y se actualiza esta sección.

---

## 3. Sin asignar

Acciones que existen pero no tienen tecla. Se pueden asignar en *Opciones → Controles* si se necesitan.

### Minecraft (6)

- Cambiar a cámara cinemática — `key.smoothCamera`
- Cargar barra de objetos — `key.loadToolbarActivator`
- Destacar jugadores — `key.spectatorOutlines`
- Guardar barra de objetos — `key.saveToolbarActivator`
- Pantalla de interacciones sociales — `key.socialInteractions`
- Progresos — `key.advancements`

### The Aether (1)

- Abrir/Cerrar Inventario de Accesorios — `key.aether.open_accessories.desc`

### Artifacts (3)

- Activar el Flamenco de Helio — `artifacts.key.helium_flamingo.activate`
- Activar el Imán Universal — `artifacts.key.universal_attractor.toggle`
- Activar las Gafas de Visión Nocturna — `artifacts.key.night_vision_goggles.toggle`

### Backpacked (1)

- Gestionar contenido de la mochila — `key.backpacked.open_management`

### Better Combat (2)

- Alternar minando con armas — `keybinds.bettercombat.toggle_mine_with_weapons`
- amagar — `keybinds.bettercombat.feint`

### Cosmetic Armor Reworked (1)

- Abrir inventario de armadura cosmética — `cos.key.opencosarmorinventory`

### Crawl on Demand (1)

- Alternar gateo (mantener) — `key.crawlondemand.toggle_crawl`

### Create (2)

- Abrir menú de rotación de bloque — `create.keyinfo.rotate_menu`
- Acceder a las cajas de herramientas cercanas — `create.keyinfo.toolbelt`

### Curios API (1)

- Abrir/cerrar inventario de Curios — `key.curios.open.desc`

### Deeper and Darker (1)

- Usar el transmisor de Sculk — `key.deeperdarker.transmit`

### Dynamic FPS (2)

- Desactivar FPS Dinámicos (Alternar) — `key.dynamic_fps.toggle_disabled`
- Forzar Modo Sin Foco (Alternar) — `key.dynamic_fps.toggle_forced`

### EntityCulling (1)

- Cambiar a Modo Depuración — `key.entityculling.toggle`

### Immersive Aircraft (9)

- Control de respaldo: adelante — `key.immersive_aircraft.fallback_control_forward`
- Control de respaldo: atrás — `key.immersive_aircraft.fallback_control_backward`
- Control de respaldo: bajar — `key.immersive_aircraft.fallback_control_down`
- Control de respaldo: derecha — `key.immersive_aircraft.fallback_control_right`
- Control de respaldo: empujar — `key.immersive_aircraft.fallback_control_push`
- Control de respaldo: izquierda — `key.immersive_aircraft.fallback_control_left`
- Control de respaldo: subir — `key.immersive_aircraft.fallback_control_up`
- Control de respaldo: tirar — `key.immersive_aircraft.fallback_control_pull`
- Usar (respaldo) — `key.immersive_aircraft.fallback_use`

### Iron's Spells 'n Spellbooks (17)

- Conjuración Rápida Ranura 01 — `key.irons_spellbooks.spell_quick_cast_1`
- Conjuración Rápida Ranura 02 — `key.irons_spellbooks.spell_quick_cast_2`
- Conjuración Rápida Ranura 03 — `key.irons_spellbooks.spell_quick_cast_3`
- Conjuración Rápida Ranura 04 — `key.irons_spellbooks.spell_quick_cast_4`
- Conjuración Rápida Ranura 05 — `key.irons_spellbooks.spell_quick_cast_5`
- Conjuración Rápida Ranura 06 — `key.irons_spellbooks.spell_quick_cast_6`
- Conjuración Rápida Ranura 07 — `key.irons_spellbooks.spell_quick_cast_7`
- Conjuración Rápida Ranura 08 — `key.irons_spellbooks.spell_quick_cast_8`
- Conjuración Rápida Ranura 09 — `key.irons_spellbooks.spell_quick_cast_9`
- Conjuración Rápida Ranura 10 — `key.irons_spellbooks.spell_quick_cast_10`
- Conjuración Rápida Ranura 11 — `key.irons_spellbooks.spell_quick_cast_11`
- Conjuración Rápida Ranura 12 — `key.irons_spellbooks.spell_quick_cast_12`
- Conjuración Rápida Ranura 13 — `key.irons_spellbooks.spell_quick_cast_13`
- Conjuración Rápida Ranura 14 — `key.irons_spellbooks.spell_quick_cast_14`
- Conjuración Rápida Ranura 15 — `key.irons_spellbooks.spell_quick_cast_15`
- Modificador de desplazamiento de la barra de Hechizos — `key.irons_spellbooks.spell_bar_modifier`
- Spell Wheel Toggle — `key.irons_spellbooks.spell_wheel_toggle`

### Jade (2)

- Mostrar detalles — `key.jade.show_details`
- Narrar — `key.jade.narrate`

### Marium's Soulslike Weaponry (2)

- Mostrar descripción del ítem — `key.soulsweapons.show_tooltip`
- Mostrar historia del ítem — `key.soulsweapons.show_lore`

### ModernFix (1)

- Abrir pantalla de configuración — `key.modernfix.config`

### Ok Zoomer (3)

- Decrease Zoom — `key.ok_zoomer.decrease_zoom`
- Increase Zoom — `key.ok_zoomer.increase_zoom`
- Reset Zoom — `key.ok_zoomer.reset_zoom`

### Placebo (2)

- Alas de supporter (Placebo) — `placebo.toggleWings`
- Estelas de supporter (Placebo) — `placebo.toggleTrails`

### Presence Footsteps [FORGE] (2)

- Abrir Configuración — `key.presencefootsteps.settings`
- Alternar Modo — `key.presencefootsteps.toggle`

### Quark (30)

- Animar — `quark.emote.cheer`
- Aplauso — `quark.emote.clap`
- Apuntar — `quark.emote.point`
- Atrás — `quark.keybind.back` (era `Ratón 4`; Kannodi la quitó el 2026-12-13)
- Baile (Patreon) — `quark.keybind.patreon_emote.dance`
- Bloqueo de mayús — `quark.keybind.shift_lock`
- Bloqueo de rotación — `quark.keybind.lock_rotation`
- Caminar automáticamente — `quark.keybind.autorun`
- Dab (Patreon) — `quark.keybind.patreon_emote.dab`
- Encogerse — `quark.emote.shrug`
- Exorcista (Patreon) — `quark.keybind.patreon_emote.exorcist`
- Extraer ítems — `quark.keybind.transfer_extract`
- Facepalm — `quark.emote.facepalm`
- Headbang — `quark.emote.headbang`
- Insertar ítems — `quark.keybind.transfer_insert`
- Intercambiar barra de ítems — `quark.keybind.change_hotbar`
- Jet (Patreon) — `quark.keybind.patreon_emote.jet`
- Lectura completa del narrador — `quark.keybind.narrator_full_readout`
- Lectura del narrador — `quark.keybind.narrator_readout`
- Llorar — `quark.emote.weep`
- No — `quark.emote.no`
- Ordenar inventario del jugador — `quark.keybind.sort_player`
- Ordenar inventario del objetivo — `quark.keybind.sort_container`
- Pensar — `quark.emote.think`
- Saludo — `quark.emote.wave`
- Saludo militar — `quark.emote.salute`
- Selector de variante — `quark.keybind.variant_selector`
- Sí — `quark.emote.yes`
- T-Pose (Patreon) — `quark.keybind.patreon_emote.tpose`
- Zombi (Patreon) — `quark.keybind.patreon_emote.zombie`

### Relics (1)

- Mostrar el HUD de habilidades activas — `key.relics.ability_list`


### Simply Swords (2)

- Use Mainhand Weapon Ability — `key.simplyswords.mainhand_ability`
- Use Offhand Weapon Ability — `key.simplyswords.offhand_ability`

### Simply Tooltips (2)

- Cambiar pestaña de tooltip — `key.simplytooltips.cycle_tab`
- Capturar tooltip como GIF — `key.simplytooltips.capture_gif`

### Small Ships (1)

- Entrar al cañón — `key.smallships.cannon_barrel_enter`

### Spell Engine (11)

- Detalles del hechizo de la descripción — `keybindings.spell_engine.tooltip_details`
- Ignorar Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.bypass_spell_hotbar`
- Ranura 1 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_1`
- Ranura 2 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_2`
- Ranura 3 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_3`
- Ranura 4 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_4`
- Ranura 5 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_5`
- Ranura 6 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_6`
- Ranura 7 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_7`
- Ranura 8 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_8`
- Ranura 9 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_9`

### Supplementaries (1)

- Carcaj - Menú de selección de flechas — `supplementaries.keybind.quiver`

### Just Enough Items (18)

- Alternar el modo de ocultar ingredientes — `key.jei.toggleEditMode`
- Alternar ingredientes marcados — `key.jei.toggleBookmarkOverlay`
- Alternar marcador — `key.jei.bookmark`
- Alternar modo trampa — `key.jei.toggleCheatMode`
- Alternar superposiciones de JEI — `key.jei.toggleOverlay`
- Categoría de recetas anterior — `key.jei.previousCategory`
- Categoría de recetas siguiente — `key.jei.nextCategory`
- Copiar ID de la receta en portapapeles — `key.jei.copy.recipe.id`
- Craft Hovered Recipe (Many) — `key.jei.maxTransferRecipeGui`
- Craft Hovered Recipe (One) — `key.jei.transferRecipeGui`
- Next Recipe — `key.jei.recipeForward`
- Pausar el ciclo de ingredientes — `key.jei.pauseRecipeCycling`
- Página anterior — `key.jei.previousPage`
- Página de recetas anterior — `key.jei.previousRecipePage`
- Página de recetas siguiente — `key.jei.nextRecipePage`
- Página siguiente — `key.jei.nextPage`
- Selecionar barra de búsqueda — `key.jei.focusSearch`
- Share Item to Chat — `key.jei.shareToChat`
