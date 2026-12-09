# Teclas (keybinds) de Offlinecraft

Lista de todas las teclas del pack, sacada del `options.txt` de la instancia DEV de Kannodi (2026-12-09, 242 mods). Los nombres de las acciones vienen de los archivos de idioma de cada mod (en español cuando el mod lo trae).

- **Aplicarlas:** con el juego cerrado, copiar las líneas `key_*` de [`assets/keybinds-kannodi.txt`](../assets/keybinds-kannodi.txt) (hoy **220 líneas `key_*`**, 223 contando comentarios) al `options.txt` de la instancia, o cambiarlas en *Opciones → Controles*.
- **Teclas de JEI:** solo funcionan dentro de inventarios y de la ventana de recetas, así que no chocan con las del juego.

Resumen de la lista completa: **90 asignadas** y **130 sin asignar** (220 en total, igual que las `key_*` de `options.txt`); el archivo de Kannodi guarda todas esas líneas.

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
| `Bloq Mayús` | Impulso del Soul Elytra | `key.deeperdarker.boost` |
| `I` | Usar el transmisor de Sculk | `key.deeperdarker.transmit` |

### EP: Nullnite's Echo

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `X` | Habilidad del colgante Nullnite | `key.nullnite_echo.pendant_ability` |

### FDLib

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `J` | Saltar la cinemática actual (si está permitido) | `fdlib.key.end_cutscene` |

### Iron's Spells 'n Spellbooks

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `G` | Abrir Círculo de Hechizos | `key.irons_spellbooks.spell_wheel` |
| `V` | Lanzar hechizo seleccionado | `key.irons_spellbooks.spellbook_cast` |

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
| `Z` | Abrir Ascensor / Selección de Piso de Elevador | `key.mtr.lift_menu` |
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

### Relics

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `P` | Mostrar el HUD de habilidades activas | `key.relics.ability_list` |
| `Shift izq.` | Investigar la reliquia bajo el cursor | `key.relics.research_relic` |

### Immersive Aircraft

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Bloq Mayús` | Impulso de la aeronave | `key.immersive_aircraft.boost` |
| `Shift izq.` | Desmontar aeronave | `key.immersive_aircraft.dismount` |

### Hadean Breathe

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `T` | Usar habilidad | `key.hadean_breathe.use_skill` |

### Small Ships

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F` | Entrar al cañón | `key.smallships.cannon_barrel_enter` |
| `Z` | Desplegar vela | `key.smallships.ship_sail` |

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

### Just Enough Items *(dentro de inventarios y recetas)*

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Alt + ↑` | Búsqueda anterior | `key.jei.previousSearch` |
| `Alt + ↓` | Búsqueda siguiente | `key.jei.nextSearch` |
| `Av Pág` | Página de recetas siguiente | `key.jei.nextRecipePage` |
| `Clic der.` | Limpiar filtro de búsqueda | `key.jei.clearSearchBar` |
| `Clic der.` | Mostrar usos | `key.jei.showUses2` |
| `Clic izq.` | Mostrar receta | `key.jei.showRecipe2` |
| `Ctrl + Clic izq.` | Craftear receta marcada (varias) | `key.jei.maxTransferRecipeBookmark` |
| `Ctrl + F` | Selecionar barra de búsqueda | `key.jei.focusSearch` |
| `Esc` | Cerrar la ventana de recetas | `key.jei.closeRecipeGui` |
| `R` | Mostrar receta | `key.jei.showRecipe` |
| `Re Pág` | Página de recetas anterior | `key.jei.previousRecipePage` |
| `Shift + Av Pág` | Categoría de recetas siguiente | `key.jei.nextCategory` |
| `Shift + Clic izq.` | Craftear receta marcada (una) | `key.jei.transferRecipeBookmark` |
| `Shift + Clic izq.` | Mover ítem fantasma | `key.jei.quickMove` |
| `Shift + Re Pág` | Categoría de recetas anterior | `key.jei.previousCategory` |
| `U` | Mostrar usos | `key.jei.showUses` |

### Stardew Fishing

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Clic izq.` | Entrada del minijuego de pesca (solo dentro del minijuego) | `key.stardew_fishing.minigame_button` |

---

## 2. Teclas compartidas (fuera de JEI)

La misma tecla hace varias cosas. Casi siempre es intencionado porque se usan en contextos distintos, pero conviene revisarlas.

| Tecla | Acciones |
| :--- | :--- |
| `Alt izq.` | Gatear (mantener) (Crawl on Demand)<br>Usar la habilidad especial del ítem (Marium's Soulslike Weaponry) |
| `Bloq Mayús` | Impulso del Soul Elytra (Deeper and Darker)<br>Impulso de la aeronave (Immersive Aircraft) |
| `F` | Cambiar objeto de mano (Minecraft)<br>Entrar al cañón (Small Ships) |
| `Num 8` | Alas de supporter (Placebo) (Placebo)<br>Depurar Campo 2 (Añadir) (Minecraft Transit Railway) |
| `Num 9` | Estelas de supporter (Placebo) (Placebo)<br>Depurar Campo 3 (Añadir) (Minecraft Transit Railway) |
| `Shift izq.` | Agacharse (Minecraft)<br>Investigar la reliquia bajo el cursor (Relics)<br>Agarrar (Carry On)<br>Desmontar aeronave (Immersive Aircraft) |
| `W` | Caminar hacia delante (Minecraft)<br>Ponder: mantener sobre un ítem para ver su tutorial animado (Create) |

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

### Artifacts (3)

- Activar el Flamenco de Helio — `artifacts.key.helium_flamingo.activate`
- Activar el Imán Universal — `artifacts.key.universal_attractor.toggle`
- Activar las Gafas de Visión Nocturna — `artifacts.key.night_vision_goggles.toggle`

### Backpacked (1)

- Open Management — `key.backpacked.open_management`

### Better Combat (2)

- Alternar minando con armas — `keybinds.bettercombat.toggle_mine_with_weapons`
- amagar — `keybinds.bettercombat.feint`

### Crawl on Demand (1)

- Toggle Crawl — `key.crawlondemand.toggle_crawl`

### Create (2)

- Abrir menú de rotación de bloque — `create.keyinfo.rotate_menu`
- Acceder a las cajas de herramientas cercanas — `create.keyinfo.toolbelt`

### Curios API (1)

- Abrir/cerrar inventario de Curios — `key.curios.open.desc`

### Dynamic FPS (2)

- Desactivar FPS Dinámicos (Alternar) — `key.dynamic_fps.toggle_disabled`
- Forzar Modo Sin Foco (Alternar) — `key.dynamic_fps.toggle_forced`

### EntityCulling (1)

- Cambiar a Modo Depuración — `key.entityculling.toggle`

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

### Jade (7)

- Narrate — `key.jade.narrate`
- Open Config — `key.jade.config`
- Show Details — `key.jade.show_details`
- Show Overlay — `key.jade.show_overlay`
- Show Recipes — `key.jade.show_recipes`
- Show Uses — `key.jade.show_uses`
- Toggle Fluid — `key.jade.toggle_liquid`

### Just Enough Items (24)

- Alternar el modo de ocultar ingredientes — `key.jei.toggleEditMode`
- Alternar ingredientes marcados — `key.jei.toggleBookmarkOverlay`
- Alternar marcador — `key.jei.bookmark`
- Alternar modo trampa — `key.jei.toggleCheatMode`
- Alternar modo trampa — `key.jei.toggleCheatModeConfigButton`
- Alternar superposiciones de JEI — `key.jei.toggleOverlay`
- Copiar ID de la receta en portapapeles — `key.jei.copy.recipe.id`
- Craft Hovered Recipe (Many) — `key.jei.maxTransferRecipeGui`
- Craft Hovered Recipe (One) — `key.jei.transferRecipeGui`
- Dar un stack (alternativo, creativo) — `key.jei.cheatItemStack2`
- Dar un stack (creativo) — `key.jei.cheatItemStack`
- Dar un stack al inventario — `key.jei.cheatItemStackToInventory`
- Dar un ítem (alternativo, creativo) — `key.jei.cheatOneItem2`
- Dar un ítem (creativo) — `key.jei.cheatOneItem`
- Dar un ítem al inventario — `key.jei.cheatOneItemToInventory`
- Next Recipe — `key.jei.recipeForward`
- Ocultar ingrediente (comodín) — `key.jei.toggleWildcardHideIngredient`
- Ocultar ingrediente — `key.jei.toggleHideIngredient`
- Ocultar ingredientes si no se busca — `key.jei.toggleHideIngredientsWhenNotSearching`
- Pausar el ciclo de ingredientes — `key.jei.pauseRecipeCycling`
- Página anterior — `key.jei.previousPage`
- Página siguiente — `key.jei.nextPage`
- Receta anterior — `key.jei.recipeBack`
- Share Item to Chat — `key.jei.shareToChat`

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

### Quark (30)

- Animar — `quark.emote.cheer`
- Aplauso — `quark.emote.clap`
- Apuntar — `quark.emote.point`
- Atrás — `quark.keybind.back`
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
- Sí — `quark.emote.yes`
- T-Pose (Patreon) — `quark.keybind.patreon_emote.tpose`
- Variant Selector — `quark.keybind.variant_selector`
- Zombi (Patreon) — `quark.keybind.patreon_emote.zombie`

### Simply Swords (2)

- Use Mainhand Weapon Ability — `key.simplyswords.mainhand_ability`
- Use Offhand Weapon Ability — `key.simplyswords.offhand_ability`

### Simply Tooltips (2)

- Capture Tooltip GIF — `key.simplytooltips.capture_gif`
- Cycle Tooltip Tab — `key.simplytooltips.cycle_tab`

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


### Cosmetic Armor Reworked (1)

- Abrir inventario de armadura cosmética — `cos.key.opencosarmorinventory`

### Immersive Aircraft (10)

- Control de respaldo: izquierda — `key.immersive_aircraft.fallback_control_left`
- Control de respaldo: derecha — `key.immersive_aircraft.fallback_control_right`
- Control de respaldo: adelante — `key.immersive_aircraft.fallback_control_forward`
- Control de respaldo: atrás — `key.immersive_aircraft.fallback_control_backward`
- Control de respaldo: subir — `key.immersive_aircraft.fallback_control_up`
- Control de respaldo: bajar — `key.immersive_aircraft.fallback_control_down`
- Control de respaldo: tirar — `key.immersive_aircraft.fallback_control_pull`
- Control de respaldo: empujar — `key.immersive_aircraft.fallback_control_push`
- Usar (respaldo) — `key.immersive_aircraft.fallback_use`
