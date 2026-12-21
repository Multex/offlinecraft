# Teclas (keybinds) de Offlinecraft

**Teclas finales de Offlinecraft**: la lista completa y definitiva del pack, leída del `options.txt` de la instancia DEV el **2026-12-21 a las 18:43**, cuando Kannodi terminó de ajustarlas una por una. Los nombres de las acciones vienen de los archivos de idioma de cada mod (en español cuando el mod lo trae).

> **Estas son las teclas definitivas.** No son las preferencias personales de nadie: son las del juego, y las que recibe cualquiera que instale el pack. Para cambiar o añadir una, sigue el procedimiento de aquí abajo; si no, el cambio se queda en una instancia y no llega a nadie.

- **Aplicarlas:** desde el 2026-12-20 **las reparte el pack solo**. *Default Options* lee las mismas 252 líneas `key_*` desde [`config/defaultoptions/keybindings.txt`](../config/defaultoptions/keybindings.txt) y las asigna en el primer arranque de una instancia nueva; **una tecla que el jugador ya tenga puesta no se toca** (el mod registra `Key ... is already configured in options.txt` y la deja). Para forzarlas en una instancia ya jugada, con el juego cerrado, copiar esas líneas al `options.txt` (también están en [`assets/keybinds-offlinecraft.txt`](../assets/keybinds-offlinecraft.txt)), o cambiarlas en *Opciones → Controles*.
- **Teclas de JEI:** solo funcionan dentro de inventarios y de la ventana de recetas, así que no chocan con las del juego.
- **No se cambiarán:** estas son las teclas **finales** del juego. No se reasignan ni se remapean para evitar choques; los choques de §2 se dejan como están. Si un mod nuevo añade sus propios defaults, se documentan tal cual y se respetan estas teclas.

Teclas recuperadas de la config antigua de Kannodi (snapshot `b369b87`, 18): `Enter` chat · `F8` árbol de habilidades · `G` círculo de hechizos · `I` transmisor de Sculk · `Bloq Mayús` impulso de Soul Elytra y de la aeronave · `Shift izq.` desmontar aeronave · `Z` desplegar vela (Small Ships) · `H` ascensor MTR · `P` lista de habilidades (Relics) · `T` usar habilidad (Hadean) · `Retroceso` saltar cinemática (FDLib) · `,` menú de herramienta (Create) · `X` colgante Nullnite · soulslike: `J` recoger invocaciones, `Y` transformar arma, `K` parry y `M` luz de luna.

Cambios de Kannodi del 2026-12-13 (el porqué de cada uno está en [bitacora-configs.md](bitacora-configs.md)): `Ratón 4` liberado (antes "Atrás" de Quark); impulso de Soul Elytra e impulso de la aeronave en `Alt izq.` (probado en juego, no chocan con gatear); habilidades de arma separadas por mod: Cataclysm `Shift + F` → `T` y Soulslike `T` → `Y`; luz de luna del Lunar Herald `Shift + T` → `H`; Freyr Sword quieta `Ctrl + Tab`, devolverla y recoger invocaciones del Soul Reaper en `Shift + Tab`; invisibilidad del Aether `Shift + G` → `Z`. Quedan **sin asignar**: comando `/` (el chat se abre con `Enter` y se escribe `/`), parry de Soulslike,  colgante de Nullnite y grebas de dash de Enlightend (objeto retirado). "Mostrar usos" de Jade `F4` → **`Bloq Mayús`** (su `F4` pasa a Do a Barrel Roll; `Bloq Mayús` quedó libre al quitar el parry). Touhou (2026-12-14): besos de Affection `V` → **`K`** (chocaban con lanzar hechizo), bajarse de la escoba `C` → **`L`** (chocaba con el zoom), chat por voz `X` → **sin asignar** (chocaba con Hadean Breathe). Nuevas al instalar mods: ClickThrough Plus (`F9`) y Do a Barrel Roll (`F4` activar, `W` acelerar, `A`/`D` girar el rumbo, solo en vuelo con élitros).

Resumen: **112 asignadas** y **140 sin asignar** (252 en total, igual que las `key_*` de `options.txt`); el archivo de referencia guarda todas esas líneas.

### Cómo se llegó a estas 252 (2026-12-21)

El archivo del pack se había quedado en el snapshot del 13/12 y le faltaban las **2 teclas de ArPhEx**, instalado después. Sin ellas `key.arphex.power_bind` salía en su valor de fábrica, la **`C`**, y a quien instalaba el pack le aparecían **5 acciones en esa tecla**. Al arrancar con **SmartCraft** el juego registró además sus 2 teclas de fábrica, una de ellas en la `J`, encima de un beso de Touhou.

El archivo se regeneró entero desde el `options.txt`, y Kannodi repasó las teclas una por una y movió las que chocaban a letras libres:

| Acción | Antes | Ahora | Por qué |
| :--- | :--- | :--- | :--- |
| Poder especial de ArPhEx | `C` *(fábrica)* | **`Bloq Mayús`** | la `C` es el zoom |
| Mostrar usos (Jade) | `Bloq Mayús` | **`F6`** | dejarle sitio a ArPhEx |
| Desmontar aeronave | `Shift izq.` | **`Shift + Bloq Mayús`** | `Shift izq.` ya era agacharse y agarrar |
| Devolver arma arrojada | `Shift + E` | **`Shift + Z`** | `E` es el inventario |
| Bajarse de la escoba | `L` | **`P`** | repaso final de Kannodi |
| Besar a la maid que cargas | `K` | **`O`** | repaso final de Kannodi |
| Besar a la maid que miras | `K` → `J` | **`I`** | la `J` se la quedó SmartCraft |

Con eso la `C` queda solo con el zoom, la `J` solo con SmartCraft, y `K`, `L` y `M` quedan libres. Los 15 choques que siguen en §2 son todos contextuales y están ahí explicados.

---

## 0. Cómo añadir o cambiar una tecla

Minecraft solo escribe las teclas en el `options.txt` de cada instancia, que está en `.gitignore`. Un cambio hecho en *Opciones → Controles* **no sale de esa instancia** por sí solo: hay que pasarlo a los archivos del pack, o no le llega a nadie.

1. **Cambia la tecla en el juego**, en *Opciones → Controles*. Es el único sitio donde tocarla.
2. **Cierra Minecraft.** Escribe el `options.txt` al salir; si lo tocas con el juego abierto, lo pisa.
3. **Mira qué cambió**, sin escribir nada todavía:

   ```
   python scripts/sync-keybinds.py
   ```

4. **Guárdalo** en los dos archivos del pack:

   ```
   python scripts/sync-keybinds.py --apply
   ```

5. **Mete el cambio al pack**, que recalcula el hash de `keybindings.txt` en `index.toml`:

   ```
   python scripts/refresh-index.py
   ```

6. **Documenta la tecla aquí**: su fila en la tabla del mod en §1 (o quítala de §3 si estaba sin asignar), y si pasa a compartir tecla con otra acción, su fila en §2 con el contexto y el riesgo. Una fila en [bitacora-configs.md](bitacora-configs.md) con el porqué.

**Nunca edites a mano** `config/defaultoptions/keybindings.txt` ni [`assets/keybinds-offlinecraft.txt`](../assets/keybinds-offlinecraft.txt): los genera el script desde el `options.txt` y tu edición se pierde en la siguiente sincronización. Si una tecla hay que ponerla sin tocar el juego, desasignarla o cambiarla en *Controles* y volver a sincronizar.

**Si un mod nuevo trae teclas propias**, arranca el juego una vez: el mod las registra en su valor de fábrica dentro del `options.txt` y a partir de ahí el script las ve. Comprueba entonces que no haya caído encima de una que ya estaba usada — es justo lo que pasó con ArPhEx en la `C` y con SmartCraft en la `J`.

---

## 1. Teclas asignadas

### Minecraft

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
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
| `Z` | Alternar invisibilidad (Capa de invisibilidad) | `key.aether.invisibility_toggle.desc` |

### ArPhEx

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Bloq Mayús` | Abrir el menú de poderes (POWERS) del set Immortal, cada 10 minutos. Su default es la `C`, que es el zoom | `key.arphex.power_bind` |
| `Espacio` | Saltos y escalada del equipo de ArPhEx (debe coincidir con la tecla de saltar) | `key.arphex.space_press` |

### Backpacked

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `B` | Abrir la mochila equipada | `key.backpack` |

### Carry On

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Shift izq.` | Agarrar | `key.carry.desc` |

### ClickThrough Plus

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F9` | Activar o desactivar ClickThrough (abrir cofres a través de carteles y marcos) | `key.clickthrough.toggle` |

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

### Do a Barrel Roll

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `A` | Girar el rumbo a la izquierda | `key.do_a_barrel_roll.yaw_left` |
| `D` | Girar el rumbo a la derecha | `key.do_a_barrel_roll.yaw_right` |
| `F4` | Activar o desactivar el vuelo de Do a Barrel Roll | `key.do_a_barrel_roll.toggle_enabled` |
| `W` | Acelerar (empuje hacia delante) | `key.do_a_barrel_roll.thrust_forward` |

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
| `Alt izq.` | Impulso de la aeronave | `key.immersive_aircraft.boost` |
| `Shift + Bloq Mayús` | Desmontar aeronave | `key.immersive_aircraft.dismount` |

### Iron's Spells 'n Spellbooks

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `G` | Abrir Círculo de Hechizos | `key.irons_spellbooks.spell_wheel` |
| `V` | Lanzar hechizo seleccionado | `key.irons_spellbooks.spellbook_cast` |

### Jade

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `F6` | Mostrar usos (del bloque que miras, en JEI) | `key.jade.show_uses` |
| `Num 0` | Open Config | `key.jade.config` |
| `Num 1` | Show Overlay | `key.jade.show_overlay` |
| `Num 2` | Toggle Fluid | `key.jade.toggle_liquid` |
| `Num 3` | Show Recipes | `key.jade.show_recipes` |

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

### L_Ender's Cataclysm

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Shift + C` | Habilidad de la pechera | `key.cataclysm.chestplate_ability` |
| `Shift + V` | Habilidad de las botas | `key.cataclysm.boots_ability` |
| `Shift + X` | Habilidad del casco | `key.cataclysm.helmet_ability` |
| `T` | Habilidad del equipo de Cataclysm | `key.cataclysm.ability` |

### Marium's Soulslike Weaponry

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Ctrl + Tab` | Freyr Sword quieta o en guardia | `key.soulsweapons.freyr_sword_stationary` |
| `H` | Lunar Herald: disparar luz de luna | `key.soulsweapons.effect_shoot_moonlight` |
| `Shift + R` | Transformar el arma Truco | `key.soulsweapons.switch_weapon` |
| `Shift + Tab` | Devolver la Freyr Sword a su dueño | `key.soulsweapons.return_freyr_sword` |
| `Shift + Tab` | Recoger las invocaciones en el ítem | `key.soulsweapons.collect_summons_soul_reaper` |
| `Shift + Z` | Llamar de vuelta el arma arrojada "Soulbound" | `key.soulsweapons.return_thrown_weapon` |
| `Y` | Usar la habilidad especial del ítem | `key.soulsweapons.keybind_ability` |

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

### SmartCraft

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `J` | Habilidad especial del personaje | `key.smartcraft.special` |
| `N` | Pasiva de pieza (Kannodi: Clavos; Exio: Parry) | `key.smartcraft.kannodi_nails` |

### Stardew Fishing

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Clic izq.` | Entrada del minijuego de pesca (solo dentro del minijuego) | `key.stardew_fishing.minigame_button` |

### Touhou Little Maid

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `P` | Bajarse de la escoba | `key.touhou_little_maid.dismount.desc` |

### Touhou Maid: Affection

| Tecla | Qué hace | ID |
| :--- | :--- | :--- |
| `Clic der.` | Escuchar la voz (solo en su pantalla de voces) | `key.touhou_maid_affection.voice_preview` |
| `I` | Besar a la maid que miras | `key.touhou_maid_affection.kiss_targeted_maid` |
| `O` | Besar a la maid que cargas | `key.touhou_maid_affection.kiss_carried_maid` |

---

## 2. Teclas compartidas y choques

Una tecla puede tener varias acciones porque cada una depende de **dónde estás o qué llevas**. Esta sección dice cuándo responde cada una para que el uso del pack no se pise.

**Cómo leer las tablas**

- **Contexto:** la condición que hace que la acción responda (a pie, montado, con una pieza de armadura, con un arma, dentro de una pantalla).
- **Riesgo:** ✅ no hay choque (probado en juego o imposible por diseño). ⚠️ choque posible que hay que probar.
- Las combinaciones con `Shift`, `Ctrl` o `Alt` son teclas distintas en las opciones, pero Minecraft puede disparar también la tecla base al pulsar el modificador. Eso no está verificado y por eso se marca ⚠️ en la tabla B.

### A. Teclas base compartidas

| Tecla | Acción | Contexto | Riesgo |
| :--- | :--- | :--- | :--- |
| `A` / `D` | Caminar a la izquierda / derecha (Minecraft) | Siempre | ✅ |
| `A` / `D` | Girar el rumbo (Do a Barrel Roll) | Solo volando con élitros y Do a Barrel Roll activado (`F4`) | ✅ en vuelo no caminas |
| `Alt izq.` | Gatear, mantener (Crawl on Demand) | A pie | ✅ probado en juego el 2026-12-13 |
| `Alt izq.` | Impulso del Soul Elytra (Deeper and Darker) | Solo volando con Soul Elytra | ✅ probado: da el impulso sin gatear |
| `Alt izq.` | Impulso de la aeronave (Immersive Aircraft) | Montado en una aeronave con cohetes | ✅ probado en juego el 2026-12-13 |
| `Espacio` | Saltar (Minecraft) | A pie | ✅ |
| `Espacio` | Salto de gravedad (The Aether) | Con armadura de Gravitita | ✅ es un salto, va con el de Minecraft |
| `Espacio` | Desplegar vela (Small Ships) | En barco de Small Ships | ✅ solo en barco |
| `Espacio` | Arrancar el motor (Immersive Aircraft) | Montado en aeronave (usa el salto) | ✅ probado en juego |
| `Espacio` | Saltos y escalada de ArPhEx | Con botas, armadura o ganchos de ArPhEx | ✅ usa el salto a propósito, va con el de Minecraft |
| `C` | Zoom (Ok Zoomer) | Siempre | ✅ sola desde el 2026-12-21; ver `Shift + C` en la tabla B |
| `Shift izq.` | Agacharse (Minecraft) | Siempre | ⚠️ ver Agarrar |
| `Shift izq.` | Agarrar (Carry On) | Mirando un bloque o entidad que se puede agarrar | ⚠️ puede agacharte a la vez |
| `W` | Caminar hacia delante (Minecraft) | Siempre | ⚠️ ver las acciones de abajo |
| `W` | Acelerar (Do a Barrel Roll) | Volando con élitros y el empuje activado | ✅ en vuelo no caminas |
| `W` | Investigar la reliquia bajo el cursor (Relics) | Mirando una reliquia en el mundo | ⚠️ al caminar hacia delante puede investigar la reliquia a la vez |
| `W` | Ponder: mantener sobre un ítem para ver su tutorial (Create) | Mirando un ítem o bloque de Create | ⚠️ al caminar puede abrir el tutorial a la vez |
| `W` | Dash de las botas Semi-Living (Skarrier Mobs) | Con botas Semi-Living equipadas | ⚠️ caminar puede disparar el dash |
| `R` | Dar la vuelta (Combat Roll) | A pie | ✅ |
| `R` | Mostrar receta (JEI) | Solo dentro de pantallas | ✅ |
| `Retroceso` | Saltar cinemática (FDLib) | Durante una cinemática | ✅ |
| `Retroceso` | Volver a la receta anterior (JEI) | Solo dentro de pantallas | ✅ |

### B. Combinaciones con modificador que comparten tecla base

| Combinación | Acción | Tecla base que puede chocar | Contexto | Riesgo |
| :--- | :--- | :--- | :--- | :--- |
| `Shift + Tab` | Devolver la Freyr Sword a su dueño (Soulslike) | `Tab` lista de jugadores | Freyr invocada | ⚠️ puede mostrar la lista |
| `Shift + Tab` | Recoger las invocaciones en el ítem (Soulslike) | (la misma combinación) | Con Soul Reaper en la mano | ⚠️ si además tienes la Freyr invocada, hace las dos cosas. Kannodi lo deja así a propósito (2026-12-13) |
| `Ctrl + Tab` | Freyr Sword quieta o en guardia (Soulslike) | `Tab` lista de jugadores; `Ctrl izq.` correr | Freyr invocada | ⚠️ puede mostrar la lista o correr |
| `Shift + R` | Transformar el arma Truco (Soulslike) | `R` dar la vuelta (Combat Roll) | Con el arma Truco en mano | ⚠️ puede dar la vuelta a la vez |
| `Shift + Z` | Llamar de vuelta el arma arrojada "Soulbound" (Soulslike) | `Z` alternar invisibilidad (The Aether) | Leviathan Axe o Mjolnir lanzados | ⚠️ puede volverte invisible a la vez |
| `Shift + Bloq Mayús` | Desmontar aeronave (Immersive Aircraft) | `Bloq Mayús` poder especial de ArPhEx | Montado en aeronave | ⚠️ puede disparar el poder de ArPhEx si llevas el set Immortal |
| `Shift + X` | Habilidad del casco de Cataclysm | `X` usar habilidad (Hadean Breathe) | Con casco de Cataclysm | ⚠️ puede usar la habilidad de Hadean a la vez |
| `Shift + C` | Habilidad de la pechera de Cataclysm | `C` zoom (Ok Zoomer) | Con pechera de Cataclysm | ⚠️ puede hacer zoom a la vez |
| `Shift + V` | Habilidad de las botas de Cataclysm | `V` lanzar hechizo (Iron's Spells) | Con botas de Cataclysm | ⚠️ puede lanzar el hechizo a la vez |

### C. Habilidades de armas: `T` Cataclysm, `Y` Soulslike

Kannodi separó las habilidades de arma por mod el 2026-12-13: **`T`** = habilidad de Cataclysm (`key.cataclysm.ability`), **`Y`** = habilidad especial del ítem de Soulslike (`key.soulsweapons.keybind_ability`). Así un arma de cada mod en las manos ya no dispara las dos a la vez. Revisado en el código de los mods:

- **Cataclysm (`T`):** solo mira el objeto de la mano. Las habilidades de armadura de Cataclysm van aparte (`Shift + X/C/V`).
- **Soulslike (`Y`):** mira **las dos manos y la armadura puesta**. Puede activar dos cosas a la vez en estos casos: ⚠️ con la pechera **Hallowheart** o **Enhanced Hallowheart** puesta (tiene habilidad de tecla) y un arma de Soulslike con habilidad en la mano; ⚠️ con un arma de Soulslike con habilidad en cada mano.
- **`H`:** disparar luz de luna con el efecto Lunar Herald (Moonstone Ring). Sin choques.

### D. Teclas que solo funcionan dentro de pantallas

- **JEI** (`Clic izq.`, `Clic der.`, `Clic central`, `Shift + Clic izq.`, `Ctrl + Clic izq.`, `Ctrl + Clic der.`, `Alt + Clic`, `R`, `U`, `Retroceso`, `Esc`): solo dentro de la ventana de JEI o de inventarios. No chocan con las acciones del juego en el mundo.
- **Stardew Fishing** (`Clic izq.`): solo dentro del minijuego de pesca.
- **Touhou Maid: Affection** (`Clic der.` escuchar voz): solo dentro de su pantalla de voces.

**Regla para mantener la lógica:** una tecla base nueva solo se asigna si no tiene acción en el mundo o si la acción depende de un equipo o montura distinto. Las combinaciones `Shift`, `Ctrl` y `Alt` de armadura y armas se documentan en la tabla B. Si una prueba confirma que un choque es real, se mueve la acción a una tecla libre y se actualiza esta sección.

---

## 3. Sin asignar

### Minecraft (7)

- Abrir comando en el chat — `key.command`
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

### Do a Barrel Roll (7)

- Abrir la configuración — `key.do_a_barrel_roll.open_config`
- Activar o desactivar el empuje — `key.do_a_barrel_roll.toggle_thrust`
- Frenar (empuje hacia atrás) — `key.do_a_barrel_roll.thrust_backward`
- Girar (alabeo) a la derecha — `key.do_a_barrel_roll.roll_right`
- Girar (alabeo) a la izquierda — `key.do_a_barrel_roll.roll_left`
- Inclinar el morro hacia abajo — `key.do_a_barrel_roll.pitch_down`
- Inclinar el morro hacia arriba — `key.do_a_barrel_roll.pitch_up`

### Dynamic FPS (2)

- Desactivar FPS Dinámicos (Alternar) — `key.dynamic_fps.toggle_disabled`
- Forzar Modo Sin Foco (Alternar) — `key.dynamic_fps.toggle_forced`

### Enlightend (1)

- Habilidad de las grebas de dash (objeto retirado del pack el 2026-12-13) — `key.enlightened_end.dashing_leggings_ability`

### EntityCulling (1)

- Cambiar a Modo Depuración — `key.entityculling.toggle`

### EP: Nullnite's Echo (1)

- Habilidad del colgante Nullnite — `key.nullnite_echo.pendant_ability`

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

### Marium's Soulslike Weaponry (3)

- Mostrar descripción del ítem — `key.soulsweapons.show_tooltip`
- Mostrar historia del ítem — `key.soulsweapons.show_lore`
- Parar el golpe con el escudo (parry) — `key.soulsweapons.parry`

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
- Atrás (era `Ratón 4`; Kannodi la quitó el 2026-12-13) — `quark.keybind.back`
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

### Touhou Little Maid (1)

- Chat por voz con la maid (reconocimiento de voz) — `key.touhou_little_maid.stt_chat.desc`

### Touhou Maid: Affection (2)

- Lap Pillow — `key.touhou_maid_affection.lap_pillow`
- Lap Pillow: bloquear ángulo — `key.touhou_maid_affection.lap_pillow_angle_lock`
