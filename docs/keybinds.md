# Teclas (keybinds) de Offlinecraft

Lista completa de las teclas del pack, generada desde el `options.txt` de la instancia DEV de Kannodi (2026-12-09, **247 mods**). Los nombres de las acciones vienen de los archivos de idioma de cada mod (en español cuando el mod lo trae).

- **Aplicarlas:** con el juego cerrado, copiar las líneas `key_*` de [`assets/keybinds-kannodi.txt`](../assets/keybinds-kannodi.txt) (hoy **235 líneas `key_*`**) al `options.txt` de la instancia, o cambiarlas en *Opciones → Controles*.
- **Teclas de JEI:** solo funcionan dentro de inventarios y de la ventana de recetas, así que no chocan con las del juego.
- **No se cambiarán:** estas keybinds son las definitivas de Kannodi. No se reasignan ni se remapean para evitar choques; los choques de §2 se dejan como están. Si un mod nuevo añade sus propios defaults, se documentan tal cual y se respetan estas teclas.

Teclas recuperadas de la config antigua de Kannodi (snapshot `b369b87`, 18): `Enter` chat · `F8` árbol de habilidades · `G` círculo de hechizos · `I` transmisor de Sculk · `Bloq Mayús` impulso de Soul Elytra y de la aeronave · `Shift izq.` desmontar aeronave · `Z` desplegar vela (Small Ships) · `H` ascensor MTR · `P` lista de habilidades (Relics) · `T` usar habilidad (Hadean) · `Retroceso` saltar cinemática (FDLib) · `,` menú de herramienta (Create) · `X` colgante Nullnite · soulslike: `J` recoger invocaciones, `Y` transformar arma, `K` parry y `M` luz de luna.

Resumen: **140 asignadas** y **95 sin asignar** (235 en total, igual que las `key_*` de `options.txt`); el archivo de Kannodi guarda todas esas líneas.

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
| `C` | Guardar barra de objetos | `key.saveToolbarActivator` |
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
| `L` | Progresos | `key.advancements` |
| `P` | Pantalla de interacciones sociales | `key.socialInteractions` |
| `Q` | Soltar objeto seleccionado | `key.drop` |
| `S` | Caminar hacia atrás | `key.back` |
| `Shift izq.` | Agacharse | `key.sneak` |
| `Tab` | Lista de jugadores | `key.playerlist` |
| `W` | Caminar hacia delante | `key.forward` |
| `X` | Cargar barra de objetos | `key.loadToolbarActivator` |

### Backpacked

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `B` | Abrir la mochila equipada | `key.backpack` |
| `V` | Gestionar contenido de la mochila | `key.backpacked.open_management` |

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
| `Alt izq.` | Acceder a las cajas de herramientas cercanas | `create.keyinfo.toolbelt` |
| `W` | Ponder: mantener sobre un ítem para ver su tutorial animado | `key.ponder.ponder` |

### Curios API

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `G` | Abrir/cerrar inventario de Curios | `key.curios.open.desc` |

### Deeper and Darker

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Bloq Mayús` | Impulso del Soul Elytra | `key.deeperdarker.boost` |
| `I` | Usar el transmisor de Sculk | `key.deeperdarker.transmit` |

### EP: Nullnite's Echo

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `X` | Habilidad del colgante Nullnite | `key.nullnite_echo.pendant_ability` |

### FDLib

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Retroceso` | Saltar la cinemática actual (si está permitido) | `fdlib.key.end_cutscene` |

### Hadean Breathe

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `T` | Usar habilidad | `key.hadean_breathe.use_skill` |

### Immersive Aircraft

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Bloq Mayús` | Impulso de la aeronave | `key.immersive_aircraft.boost` |
| `Shift izq.` | Desmontar aeronave | `key.immersive_aircraft.dismount` |

### Iron's Spells 'n Spellbooks

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Alt izq.` | Modificador de desplazamiento de la barra de Hechizos | `key.irons_spellbooks.spell_bar_modifier` |
| `G` | Abrir Círculo de Hechizos | `key.irons_spellbooks.spell_wheel` |
| `V` | Lanzar hechizo seleccionado | `key.irons_spellbooks.spellbook_cast` |

### Jade

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Num 0` | Open Config | `key.jade.config` |
| `Num 1` | Show Overlay | `key.jade.show_overlay` |
| `Num 2` | Toggle Fluid | `key.jade.toggle_liquid` |
| `Num 3` | Show Recipes | `key.jade.show_recipes` |
| `Num 4` | Mostrar usos | `key.jade.show_uses` |
| `Num 5` | Narrar | `key.jade.narrate` |
| `Shift izq.` | Mostrar detalles | `key.jade.show_details` |

### L_Ender's Cataclysm

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `C` | Habilidad del casco | `key.cataclysm.helmet_ability` |
| `V` | Habilidad de las botas | `key.cataclysm.boots_ability` |
| `X` | Habilidad del equipo de Cataclysm | `key.cataclysm.ability` |
| `Y` | Habilidad de la pechera | `key.cataclysm.chestplate_ability` |

### Marium's Soulslike Weaponry

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Alt der.` | Freyr Sword quieta o en guardia | `key.soulsweapons.freyr_sword_stationary` |
| `Alt izq.` | Usar la habilidad especial del ítem | `key.soulsweapons.keybind_ability` |
| `J` | Recoger las invocaciones en el ítem | `key.soulsweapons.collect_summons_soul_reaper` |
| `K` | Parar el golpe con el escudo (parry) | `key.soulsweapons.parry` |
| `M` | Lunar Herald: disparar luz de luna | `key.soulsweapons.effect_shoot_moonlight` |
| `N` | Llamar de vuelta el arma arrojada "Soulbound" | `key.soulsweapons.return_thrown_weapon` |
| `Y` | Transformar el arma Truco | `key.soulsweapons.switch_weapon` |
| `Z` | Devolver la Freyr Sword a su dueño | `key.soulsweapons.return_freyr_sword` |

### Minecraft Transit Railway

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `H` | Abrir Ascensor / Selección de Piso de Elevador | `key.mtr.lift_menu` |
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
| `↓` | Frenar vehículo | `key.mtr.train_brake` |

### Ok Zoomer

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `C` | Zoom | `key.ok_zoomer.zoom` |

### Placebo

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Num 8` | Alas de supporter (Placebo) | `placebo.toggleWings` |
| `Num 9` | Estelas de supporter (Placebo) | `placebo.toggleTrails` |

### Presence Footsteps [FORGE]

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F10` | Abrir Configuración | `key.presencefootsteps.settings` |

### Pufferfish's Skills

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F8` | Abrir Árbol de Habilidades | `key.puffish_skills.open` |

### Quark

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F12` | Modo cámara | `quark.keybind.camera_mode` |
| `K` | Bloqueo de rotación | `quark.keybind.lock_rotation` |
| `R` | Selector de variante | `quark.keybind.variant_selector` |
| `Ratón 4` | Atrás | `quark.keybind.back` |
| `Z` | Intercambiar barra de ítems | `quark.keybind.change_hotbar` |

### Relics

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `P` | Mostrar el HUD de habilidades activas | `key.relics.ability_list` |
| `Shift izq.` | Investigar la reliquia bajo el cursor | `key.relics.research_relic` |

### Saint's Dragons

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `4` | Hacer una pose (flex) | `key.saintsdragons.flex` |
| `Alt izq.` | Descender montado | `key.saintsdragons.descend` |
| `F4` | Mostrar/ocultar la interfaz del dragón | `key.saintsdragons.toggle_dragon_ui` |
| `F7` | Depuración de habilidades (debug) | `key.saintsdragons.toggle_ability_debug` |
| `G` | Habilidad terciaria del dragón | `key.saintsdragons.ability_tertiary` |
| `H` | Habilidad secundaria del dragón | `key.saintsdragons.ability_secondary` |
| `R` | Habilidad primaria del dragón | `key.saintsdragons.ability_primary` |
| `X` | Alternar ataque cuerpo a cuerpo | `key.saintsdragons.toggle_melee` |

### Simply Tooltips

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `G` | Cambiar pestaña de tooltip | `key.simplytooltips.cycle_tab` |
| `H` | Capturar tooltip como GIF | `key.simplytooltips.capture_gif` |

### Skarrier Mobs

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `W` | Dash de las botas Semi-Living | `key.skarrier_mobs.semi_living_boots_dash_keybind` |

### Small Ships

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F` | Entrar al cañón | `key.smallships.cannon_barrel_enter` |
| `Z` | Desplegar vela | `key.smallships.ship_sail` |

### Spell Engine

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Alt izq.` | Ignorar Barra de Acceso Rápido de Hechizos | `keybindings.spell_engine.bypass_spell_hotbar` |

### Stardew Fishing

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Clic izq.` | Entrada del minijuego de pesca (solo dentro del minijuego) | `key.stardew_fishing.minigame_button` |

### Supplementaries

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `V` | Carcaj - Menú de selección de flechas | `supplementaries.keybind.quiver` |

### Just Enough Items

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `A` | Alternar marcador | `key.jei.bookmark` |
| `Alt + Clic der.` | Dar un ítem al inventario | `key.jei.cheatOneItemToInventory` |
| `Alt + Clic izq.` | Dar un stack al inventario | `key.jei.cheatItemStackToInventory` |
| `Alt + ↑` | Búsqueda anterior | `key.jei.previousSearch` |
| `Alt + ↓` | Búsqueda siguiente | `key.jei.nextSearch` |
| `Av Pág` | Página de recetas anterior | `key.jei.previousRecipePage` |
| `Clic central` | Dar un stack (alternativo, creativo) | `key.jei.cheatItemStack2` |
| `Clic der.` | Dar un ítem (alternativo, creativo) | `key.jei.cheatOneItem2` |
| `Clic der.` | Limpiar filtro de búsqueda | `key.jei.clearSearchBar` |
| `Clic der.` | Mostrar usos | `key.jei.showUses2` |
| `Clic izq.` | Dar un ítem (creativo) | `key.jei.cheatOneItem` |
| `Clic izq.` | Mostrar receta | `key.jei.showRecipe2` |
| `Ctrl + Clic der.` | Ocultar ingredientes si no se busca | `key.jei.toggleHideIngredientsWhenNotSearching` |
| `Ctrl + Clic der.` | Ocultar ingrediente (comodín) | `key.jei.toggleWildcardHideIngredient` |
| `Ctrl + Clic izq.` | Craftear receta marcada (varias) | `key.jei.maxTransferRecipeBookmark` |
| `Ctrl + Clic izq.` | Alternar modo trampa | `key.jei.toggleCheatModeConfigButton` |
| `Ctrl + Clic izq.` | Ocultar ingrediente | `key.jei.toggleHideIngredient` |
| `Ctrl + F` | Selecionar barra de búsqueda | `key.jei.focusSearch` |
| `Ctrl + O` | Alternar superposiciones de JEI | `key.jei.toggleOverlay` |
| `Esc` | Cerrar la ventana de recetas | `key.jei.closeRecipeGui` |
| `R` | Mostrar receta | `key.jei.showRecipe` |
| `Re Pág` | Página de recetas siguiente | `key.jei.nextRecipePage` |
| `Retroceso` | Receta anterior | `key.jei.recipeBack` |
| `Shift + Av Pág` | Categoría de recetas anterior | `key.jei.previousCategory` |
| `Shift + Clic izq.` | Dar un stack (creativo) | `key.jei.cheatItemStack` |
| `Shift + Clic izq.` | Mover ítem fantasma | `key.jei.quickMove` |
| `Shift + Clic izq.` | Craftear receta marcada (una) | `key.jei.transferRecipeBookmark` |
| `Shift + Re Pág` | Categoría de recetas siguiente | `key.jei.nextCategory` |
| `Shift izq.` | Pausar el ciclo de ingredientes | `key.jei.pauseRecipeCycling` |
| `U` | Mostrar usos | `key.jei.showUses` |

---

## 2. Teclas compartidas (fuera de JEI)

La misma tecla hace varias cosas. Casi siempre es intencionado porque se usan en contextos distintos, pero conviene revisarlas.

| Tecla | Acciones |
| :--- | :--- |
| `4` | Hacer una pose (flex) (Saint's Dragons)<br>Ranura 4 (Minecraft) |
| `Alt izq.` | Acceder a las cajas de herramientas cercanas (Create)<br>Descender montado (Saint's Dragons)<br>Gatear (mantener) (Crawl on Demand)<br>Ignorar Barra de Acceso Rápido de Hechizos (Spell Engine)<br>Modificador de desplazamiento de la barra de Hechizos (Iron's Spells 'n Spellbooks)<br>Usar la habilidad especial del ítem (Marium's Soulslike Weaponry) |
| `Bloq Mayús` | Impulso de la aeronave (Immersive Aircraft)<br>Impulso del Soul Elytra (Deeper and Darker) |
| `C` | Guardar barra de objetos (Minecraft)<br>Habilidad del casco (L_Ender's Cataclysm)<br>Zoom (Ok Zoomer) |
| `Clic izq.` | Atacar/Destruir (Minecraft)<br>Entrada del minijuego de pesca (solo dentro del minijuego) (Stardew Fishing) |
| `F` | Cambiar objeto de mano (Minecraft)<br>Entrar al cañón (Small Ships) |
| `G` | Abrir Círculo de Hechizos (Iron's Spells 'n Spellbooks)<br>Abrir/cerrar inventario de Curios (Curios API)<br>Cambiar pestaña de tooltip (Simply Tooltips)<br>Habilidad terciaria del dragón (Saint's Dragons) |
| `H` | Abrir Ascensor / Selección de Piso de Elevador (Minecraft Transit Railway)<br>Capturar tooltip como GIF (Simply Tooltips)<br>Habilidad secundaria del dragón (Saint's Dragons) |
| `K` | Bloqueo de rotación (Quark)<br>Parar el golpe con el escudo (parry) (Marium's Soulslike Weaponry) |
| `Num 4` | Depurar Campo 1 (Restar) (Minecraft Transit Railway)<br>Mostrar usos (Jade) |
| `Num 5` | Depurar Campo 2 (Restar) (Minecraft Transit Railway)<br>Narrar (Jade) |
| `Num 8` | Alas de supporter (Placebo) (Placebo)<br>Depurar Campo 2 (Añadir) (Minecraft Transit Railway) |
| `Num 9` | Depurar Campo 3 (Añadir) (Minecraft Transit Railway)<br>Estelas de supporter (Placebo) (Placebo) |
| `P` | Mostrar el HUD de habilidades activas (Relics)<br>Pantalla de interacciones sociales (Minecraft) |
| `R` | Dar la vuelta (Combat Roll)<br>Habilidad primaria del dragón (Saint's Dragons)<br>Selector de variante (Quark) |
| `Shift izq.` | Agacharse (Minecraft)<br>Agarrar (Carry On)<br>Desmontar aeronave (Immersive Aircraft)<br>Investigar la reliquia bajo el cursor (Relics)<br>Mostrar detalles (Jade) |
| `V` | Carcaj - Menú de selección de flechas (Supplementaries)<br>Gestionar contenido de la mochila (Backpacked)<br>Habilidad de las botas (L_Ender's Cataclysm)<br>Lanzar hechizo seleccionado (Iron's Spells 'n Spellbooks) |
| `W` | Caminar hacia delante (Minecraft)<br>Dash de las botas Semi-Living (Skarrier Mobs)<br>Ponder: mantener sobre un ítem para ver su tutorial animado (Create) |
| `X` | Alternar ataque cuerpo a cuerpo (Saint's Dragons)<br>Cargar barra de objetos (Minecraft)<br>Habilidad del colgante Nullnite (EP: Nullnite's Echo)<br>Habilidad del equipo de Cataclysm (L_Ender's Cataclysm) |
| `Y` | Habilidad de la pechera (L_Ender's Cataclysm)<br>Transformar el arma Truco (Marium's Soulslike Weaponry) |
| `Z` | Desplegar vela (Small Ships)<br>Devolver la Freyr Sword a su dueño (Marium's Soulslike Weaponry)<br>Intercambiar barra de ítems (Quark) |

---

## 3. Sin asignar

Acciones que existen pero no tienen tecla. Se pueden asignar en *Opciones → Controles* si se necesitan.

### Minecraft (2)

- Cambiar a cámara cinemática — `key.smoothCamera`
- Destacar jugadores — `key.spectatorOutlines`

### Artifacts (3)

- Activar el Flamenco de Helio — `artifacts.key.helium_flamingo.activate`
- Activar el Imán Universal — `artifacts.key.universal_attractor.toggle`
- Activar las Gafas de Visión Nocturna — `artifacts.key.night_vision_goggles.toggle`

### Better Combat (2)

- Alternar minando con armas — `keybinds.bettercombat.toggle_mine_with_weapons`
- amagar — `keybinds.bettercombat.feint`

### Cosmetic Armor Reworked (1)

- Abrir inventario de armadura cosmética — `cos.key.opencosarmorinventory`

### Crawl on Demand (1)

- Alternar gateo (mantener) — `key.crawlondemand.toggle_crawl`

### Create (1)

- Abrir menú de rotación de bloque — `create.keyinfo.rotate_menu`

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

### Iron's Spells 'n Spellbooks (16)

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
- Spell Wheel Toggle — `key.irons_spellbooks.spell_wheel_toggle`

### Marium's Soulslike Weaponry (2)

- Mostrar descripción del ítem — `key.soulsweapons.show_tooltip`
- Mostrar historia del ítem — `key.soulsweapons.show_lore`

### ModernFix (1)

- Abrir pantalla de configuración — `key.modernfix.config`

### Ok Zoomer (3)

- Decrease Zoom — `key.ok_zoomer.decrease_zoom`
- Increase Zoom — `key.ok_zoomer.increase_zoom`
- Reset Zoom — `key.ok_zoomer.reset_zoom`

### Presence Footsteps [FORGE] (1)

- Alternar Modo — `key.presencefootsteps.toggle`

### Quark (26)

- Animar — `quark.emote.cheer`
- Aplauso — `quark.emote.clap`
- Apuntar — `quark.emote.point`
- Baile (Patreon) — `quark.keybind.patreon_emote.dance`
- Bloqueo de mayús — `quark.keybind.shift_lock`
- Caminar automáticamente — `quark.keybind.autorun`
- Dab (Patreon) — `quark.keybind.patreon_emote.dab`
- Encogerse — `quark.emote.shrug`
- Exorcista (Patreon) — `quark.keybind.patreon_emote.exorcist`
- Extraer ítems — `quark.keybind.transfer_extract`
- Facepalm — `quark.emote.facepalm`
- Headbang — `quark.emote.headbang`
- Insertar ítems — `quark.keybind.transfer_insert`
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
- Sí — `quark.emote.yes`
- T-Pose (Patreon) — `quark.keybind.patreon_emote.tpose`
- Zombi (Patreon) — `quark.keybind.patreon_emote.zombie`

### Saint's Dragons (2)

- Acelerar montado — `key.saintsdragons.accelerate`
- Ascender montado — `key.saintsdragons.ascend`

### Simply Swords (2)

- Use Mainhand Weapon Ability — `key.simplyswords.mainhand_ability`
- Use Offhand Weapon Ability — `key.simplyswords.offhand_ability`

### Spell Engine (10)

- Detalles del hechizo de la descripción — `keybindings.spell_engine.tooltip_details`
- Ranura 1 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_1`
- Ranura 2 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_2`
- Ranura 3 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_3`
- Ranura 4 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_4`
- Ranura 5 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_5`
- Ranura 6 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_6`
- Ranura 7 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_7`
- Ranura 8 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_8`
- Ranura 9 de la Barra de Acceso Rápido de Hechizos — `keybindings.spell_engine.spell_hotbar_9`

### Just Enough Items (10)

- Alternar el modo de ocultar ingredientes — `key.jei.toggleEditMode`
- Alternar ingredientes marcados — `key.jei.toggleBookmarkOverlay`
- Alternar modo trampa — `key.jei.toggleCheatMode`
- Copiar ID de la receta en portapapeles — `key.jei.copy.recipe.id`
- Craft Hovered Recipe (Many) — `key.jei.maxTransferRecipeGui`
- Craft Hovered Recipe (One) — `key.jei.transferRecipeGui`
- Next Recipe — `key.jei.recipeForward`
- Página anterior — `key.jei.previousPage`
- Página siguiente — `key.jei.nextPage`
- Share Item to Chat — `key.jei.shareToChat`
