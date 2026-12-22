# Balanceo del pack

Vista general de las decisiones de balance del pack, por tema. Cada tema resume el estado actual y enlaza el detalle.

- **Registro de cambios:** cada cambio de archivo, con valor anterior, nuevo y motivo, está en [bitacora-configs.md](bitacora-configs.md).
- **Vida de mobs y escalado:** la tabla de vida por dificultad está en [vida-mobs.md](vida-mobs.md).
- **Pendientes:** lo que falta por balancear está en la sección 4 de [TODO.md](TODO.md).

Temas:

1. [Viajes y teletransporte (Waystones)](#waystones)
2. [Dificultad, mobs y raids](#dificultad-mobs-y-raids)
3. [Progresión (skills, árboles y sangrado)](#progresion)
4. [Nerfs de herramientas y armas](#nerfs-de-herramientas-y-armas)

## Waystones

Archivo: [`config/waystones-common.toml`](../config/waystones-common.toml). Todas las opciones del mod están en ese archivo.

### Piedra de warp y tiempos

| Clave | Valor | Qué hace |
| :--- | :--- | :--- |
| `warpStoneCooldown` | `60` | Segundos entre usos de la piedra de warp. Es por jugador, no por objeto. |
| `warpStoneUseTime` | `40` ticks (2 s) | Tiempo de carga al mantener clic derecho con la piedra. |
| `warpPlateUseTime` | `20` ticks (1 s) | Tiempo que hay que estar de pie sobre la placa de warp. |
| `scrollUseTime` | `32` ticks (1.6 s) | Tiempo de carga del pergamino. |
| `inventoryButtonCooldown` | `300` s (5 min) | Segundos entre usos del botón de inventario. |
| `globalWaystoneCooldownMultiplier` | `1.0` | Multiplica el cooldown al ir a una waystone global. |

### Botón de inventario

| Clave | Valor | Qué hace |
| :--- | :--- | :--- |
| `inventoryButton` | `""` | Sin botón. Opciones: `NONE`, `NEAREST`, `ANY` o el nombre de una waystone. |
| `warpButtonX` / `warpButtonY` | `58` / `60` | Posición del botón en el inventario normal. |
| `creativeWarpButtonX` / `creativeWarpButtonY` | `88` / `33` | Posición del botón en el inventario creativo. |

### Generación en el mundo

| Clave | Valor | Qué hace |
| :--- | :--- | :--- |
| `worldGenStyle` | `"BIOME"` | El estilo de la waystone depende del bioma. |
| `frequency` | `35` | Distancia aproximada entre waystones generadas, en chunks. `0` las desactiva. |
| `dimensionAllowList` | `["minecraft:overworld"]` | Solo se generan en el overworld. |
| `dimensionDenyList` | `[]` | No se usa mientras la lista de permitidas no esté vacía. |
| `nameGenerationMode` | `"PRESET_FIRST"` | Usa primero los nombres propios y luego los aleatorios. |
| `customWaystoneNames` | Peru City, Venezuela, Coquimbo, Chiapas, Lima, Tailandia, MIVER, Larry Kapija, Pap, Hoyo, Los Pollos | Nombres propios de las waystones generadas. |
| `spawnInVillages` | `true` | Permite waystones en aldeas. |
| `forceSpawnInVillages` | `false` | Si es `true`, casi todas las aldeas tienen una, al centro. |

Nota: los nombres que se excluyeron del listado (un insulto racial y un término ofensivo hacia personas trans) no se incluyen en el pack.

### Restricciones

| Clave | Valor | Qué hace |
| :--- | :--- | :--- |
| `restrictToCreative` | `false` | Si es `true`, solo el modo creativo puede colocar, editar o romper waystones. |
| `restrictRenameToOwner` | `false` | Si es `true`, solo quien la colocó puede renombrarla. |
| `generatedWaystonesUnbreakable` | `false` | Si es `true`, las generadas en el mundo no se pueden romper. |
| `transportLeashed` | `true` | Te llevas los mobs atados al teletransportarte. |
| `transportLeashedDimensional` | `true` | Lo mismo, al cambiar de dimensión. |
| `leashedDenyList` | `["minecraft:wither"]` | Mobs atados que no puedes llevar. |
| `dimensionalWarp` | `"DENY"` | No hay teletransporte entre dimensiones, con ningún método. |
| `dimensionalWarpAllowList` / `dimensionalWarpDenyList` | `[]` / `[]` | No se usan mientras `dimensionalWarp` esté en `DENY`. |
| `allowWaystoneToWaystoneTeleport` | `true` | Clic derecho sobre una waystone activada te lleva a otra. No afecta a la piedra de warp. |
| `globalWaystoneSetupRequiresCreativeMode` | `true` | Solo el modo creativo activa waystones globales. |

### Costo en XP

El costo base de un viaje sale de la distancia: `distancia ÷ blocksPerXpLevel`, limitado entre `minimumBaseXpCost` y `maximumBaseXpCost`. Luego se multiplica por el multiplicador del método.

| Clave | Valor | Qué hace |
| :--- | :--- | :--- |
| `inverseXpCost` | `false` | Si es `true`, los viajes cortos cuestan más que los largos. Desactivado: los largos cuestan más. |
| `blocksPerXpLevel` | `1500` | Bloques por cada nivel del costo base. |
| `minimumBaseXpCost` | `0.0` | Piso del costo base. |
| `maximumBaseXpCost` | `5.0` | Tope del costo base, antes de multiplicar. |
| `xpCostPerLeashed` | `0` | XP por cada mob atado que te acompañe. |
| `dimensionalWarpXpCost` | `3` | Niveles fijos al cambiar de dimensión. No depende de la distancia, pero con `dimensionalWarp` en `DENY` no se puede usar. |
| `waystoneXpCostMultiplier` | `0.0` | Multiplicador del viaje entre waystones. Con 0 es gratis. |
| `warpStoneXpCostMultiplier` | `0.0` | Multiplicador del viaje con la piedra de warp. Con 0 es gratis. |
| `globalWaystoneXpCostMultiplier`, `sharestoneXpCostMultiplier`, `portstoneXpCostMultiplier`, `warpPlateXpCostMultiplier`, `inventoryButtonXpCostMultiplier` | `0.0` | Multiplicadores de cada otro método. Con 0 son gratis. |

**Estado actual:** los multiplicadores están en 0, así que hoy ningún viaje cuesta XP, aunque el costo base ya está definido. Para activar el costo, hay que subir el multiplicador del método correspondiente. Con `waystoneXpCostMultiplier` = 1.0, 1500 bloques cuestan 1 nivel y el tope es de 5 niveles.

### Cliente y compatibilidad

| Clave | Valor | Qué hace |
| :--- | :--- | :--- |
| `disableTextGlow` | `false` | Si es `true`, el texto de las waystones deja de verse a brillo máximo. |
| `displayWaystonesOnJourneyMap` | `true` | Crea marcadores en JourneyMap para cada waystone activada. |
| `preferJourneyMapIntegration` | `true` | Los marcadores solo se crean si no está JourneyMap Integration. |

### Pendientes de verificar en el juego

- Que el viaje entre dimensiones quede bloqueado también con la piedra de warp.
- Que `allowWaystoneToWaystoneTeleport` = true funcione con clic derecho, sin usar objetos.
- Cómo redondea el mod el costo en niveles cuando no es un número entero.
- La fórmula exacta de `inverseXpCost`, si alguna vez se vuelve a usar.

## Dificultad, mobs y raids

Detalle: [vida-mobs.md](vida-mobs.md) y [bitacora-configs.md](bitacora-configs.md) (fechas 2026-12-06 y 2026-12-08).

- **Escalado por tiempo y por jugador:** `Majrusz's Progressive Difficulty`, con dificultad por jugador activada. Solo en el servidor.
- **Luna de Sangre:** activada al 1 %.
- **Sangrado:** desactivado desde el 2026-12-10 (`bleeding.is_enabled = false` en Majrusz). Antes duraba 4 s, con chances reducidas.
- **Explosiones:** Majrusz (`deadlier_explosions`) agranda las explosiones de creepers ×1.26 ; desde el 2026-12-10 `fire_chance` = 0, así que ya no dejan fuego (antes 75 %).
- **Skarrier Mobs:** solo queda el Tunnel Gore y sus túneles; el resto de mobs y el círculo de golems están anulados con el datapack `kannodi-mobs`.
- **Raids:** las oleadas de `Raided` se redistribuyeron. El Invoker de Illager Invasion entra en las raids, y el Ilusionista de Friends & Foes también.
- **Undead Army:** seis oleadas con Decaying Zombies, Bonescallers, Fallen Chaos Knight y Supreme Bonescaller.
- **Minijefes:** Fallen Chaos Knight con 90 de vida, Supreme Bonescaller con 120 y su fase 2 con 100.
- **Jefes:** Big Orc Boss con 200 de vida. Ender Dragon con 450. El criterio de Kannodi es que los jefes tengan 450 o más.
- **Kung Fu Kitty:** los gatos domesticados atacan como lobos a quien ataque a su dueño.

Pendiente, según [TODO.md](TODO.md) sección 4: revisar `raidDrill` en Raids: Enhanced, probar una raid en Difícil con Undead Army completa, y revisar los spawns de Born in Chaos, Orcz y Raided.

## Progresión

Detalle: [bitacora-configs.md](bitacora-configs.md), fecha 2026-12-06.

- **Skill trees:** el datapack `kannodi-skills` sube 10 % el XP por nivel de todos los árboles. Los árboles nuevos son Magic II y School I.
- **Árboles:** `treeHeight` pasa de 2 a 3 bloques más altos (bajado de 4 a 3 en `f700f51`), en chunks nuevos. Aplica a todos los árboles que usan ese tronco, vanilla y de mods.
- **Árbol Mining (2026-12-10):** cada nodo de Mining Speed da +5 % (antes +1 %); son 69 nodos, +345 % con el árbol completo. XP por nivel: 400 en el nivel 1 y +50 por nivel, hasta 1400 en el 21 (18 900 XP en total). Solo da XP picar piedra (1), deepslate (2) y menas vanilla (10, o 12 si son de deepslate), sin Silk Touch.
- **Árbol Combat (2026-12-10):** Luck +0.5 por nodo (antes +0.25) y Healing +2 % por nodo (antes +2.5 %).
- **Class Skills (Skill Tree RPGs, 2026-12-10):** los nodos de poder de clase dan +2 % (antes +1 %): Arcano, Fuego y Escarcha (Spell Power), Guerrero (daño de ataque), Pícaro (velocidad de ataque) y Arquero (daño del arco). Paladín +0.4 de Healing Power (antes +0.2). Sacerdote +2.5 % de Healing Power (antes +1 %). Archivos en `kannodi-skills/data/skill_tree_rpgs/.../class_skills` y `weapon_skills`.
- **Parapentes (2026-12-10):** clic derecho los equipa en el slot `glider` de Curios, en vez de reemplazar la pechera. Lo hacen `kubejs/server_scripts/gliders_curios.js` y `kubejs/client_scripts/gliders_curios.js`; ambos están en git (`.gitignore` excluye `client_scripts/` pero exceptúa `gliders_curios.js`).
- **Ventana de atributos de Apothic (2026-12-10):** `config/attributeslib.cfg` oculta 133 atributos. Solo quedan visibles los que se suben con nodos o equipo general: básicos de vanilla, los de los árboles de Puffish, la magia de Iron's (sin Max Mana, que ya se ve en el HUD) y los poderes de clase de Spell Power y Ranged Weapon.
- **Wizards, netherite (2026-12-10):** bastones de netherite +9 de poder (antes 7) y túnicas de netherite +40 % por pieza (antes +30 %). Busca equilibrar el juego tardío con Iron's Spells, que escala mucho más.
- **Armaduras de clase RPG (2026-12-10):** Crusader y Berserker ganan dureza (1 por pieza, 2 en netherite); las túnicas y el Assassin ganan +1 de armadura en pechera y pantalón; los sets básicos, +1 en pechera. El Arquero no cambia.
- **Combate:** Combat Roll da 12 ticks de invulnerabilidad (0.6 s).
- **Carne podrida:** ya no da el efecto *Rotten Stink* de Born in Chaos.

## Magia y clases

Análisis completo de Iron's Spells frente a Spell Engine (fórmulas, equipo, daño, grindeo) y de las clases RPG: [magia-y-clases.md](magia-y-clases.md).

## Botín en cofres

Regla del pack (Kannodi, 2026-12-13): el equipo fuerte (**Artifacts**, **Relics**, RPG Series) es un hallazgo raro; los objetos ocasionales de otros mods salen con una frecuencia parecida entre sí; los materiales de una dimensión o zona (Deeper and Darker, Unusual End, Aether, Nether) solo salen en su zona, como ya hace cada mod. Cambios en el datapack [`kannodi-loot`](../moonlight-global-datapacks/kannodi-loot/) y en las configs; detalle y porqué en la [bitácora](bitacora-configs.md).

| Mod | Antes | Ahora |
| :--- | :--- | :--- |
| Touhou Little Maid | *power points* en el 33 % de **todos** los cofres; objetos de estructura | *power points* ~17 %; objetos de estructura ×0,5; los muy raros y los regalos de maid ×0,33 |
| Artifacts | rareza 1.0, 4 campamentos por chunk, arqueología 6,25 % | rareza 2.0 (≈ mitad), 1 campamento por chunk, arqueología 3 % |
| Relics | valores del mod | **2,5 % sin tocar** (28 archivos en `config/relics/relics/`): son objetos propios del mod, no artefactos |
| Reliquified Artifacts (`rarcompat`) | 2,5 % por entrada, y la carpeta fuera del pack | **0,75 %** en las 128 entradas de los 41 archivos de `config/artifacts/relics/`, ya dentro del pack (2026-12-21). Mansión del bosque: 36,6 % → **20,1 %** |
| Sin tocar | — | Iron's Spells (pergaminos ya raros), Pirate Token, Immersive Enchanting (los libros antiguos son la progresión del encantado), comida (Farmer's Delight, Croptopia, My Nether's Delight), materiales de zona |

> **Las dos vías de un artefacto.** `rarcompat` convierte 41 de los 50 objetos de Artifacts en reliquias subibles de nivel, y al hacerlo les da **su propio reparto de botín**, que no pasa por `artifactRarity`. Es decir: bajar `artifactRarity` a 2.0 nerfea la vía del mod Artifacts, pero no la de Relics. Por eso el 2026-12-21 se bajaron también esas 128 entradas a la mitad, para que las dos vías vayan al mismo ritmo. Queda por confirmar en juego si ambas disparan a la vez para un mismo objeto o si `rarcompat` sustituye a la original.

## Nerfs de herramientas y armas

Estado de cada nerf según [mods.md](mods.md).

- **Vanilla+ Tools:** velocidad de picado y excavado −40 % (×0.6). Aplicado con un único script, `kubejs/startup_scripts/vanillaplustools-nerf.js`, que se registra con `ForgeEvents.onEvent` sobre `PlayerEvent.BreakSpeed` (startup: una sola vez en SP/LAN, sin acumularse con `/reload`). Sustituye a los dos scripts duplicados que había en `server_scripts/` y `client_scripts/`. **Pendiente de confirmar en el juego.**
- **Soul Reaper (Marium's Soulslike Weaponry, 2026-12-13):** se conseguía en mid game (2 Soul Ingots, que son hierro + Lost Souls, y una Lord Soul de **cualquier** jefe del mod) pero escalaba como arma de end game: hasta 50 aliados invocados, cada uno con hasta +50 de vida y +15 de daño según las almas guardadas. Con 20 o 30 aliados los jefes y las oleadas caían solos. Kannodi lo deja como arma de invocador de mid game con un grupo pequeño:
  - `soulsweapons.json`: `soul_reaper_damage` 11 → **9** (nivel diamante, acorde a su coste); `soul_reaper_summoned_allies_cap` 50 → **5**; vida y daño extra por alma guardada y por nivel de encantamiento → **0**, con sus topes (`summon_max_bonus_health` y `summon_max_bonus_attack_damage`) también en **0**. Los aliados quedan con sus valores base y no escalan.
  - `soulsweapons_boss_config.json`: `soulmass_health` 75 → **35** (el Soulmass es el aliado grande; con 75 de base aguantaba más que un Ravager). Remnant (20) y Familiar Ghost (10) se quedan igual.
  - No se puede cambiar por config la receta (solo activarla o quitarla) ni la probabilidad de levantar aliados al matar no-muertos.
- **Choques de Immersive Aircraft (2026-12-13):** por defecto un choque casi no hacía daño (`crashDamage` 2) y nunca podía matar (`preventKillThroughCrash`), así que estrellar el avión no tenía consecuencias. Kannodi quiere que pilotar tenga riesgo:
  - `config/immersive_aircraft.json`: `crashDamage` 2 → **6** (3 corazones de base, a los que se suma el daño de la explosión); `preventKillThroughCrash` true → **false** (un choque puede matar); `crashExplosionRadius` 2 → **4** (cráter como el de una TNT); `enableCrashBlockDestruction` false → **true** (la explosión rompe bloques).
  - `enableCrashFire` sigue en **false**, igual que se quitó el fuego de las explosiones de Majrusz.
  - La nube de partículas casi no cambia con el radio (Minecraft usa el mismo efecto desde radio 2); lo que crece es el cráter, los bloques que salen volando y el alcance del daño.
  - Riesgo aceptado: un avión estrellado junto a una base la rompe. Si molesta en multijugador, volver `enableCrashBlockDestruction` a false.
- **Dashing Leggings (Enlightend, 2026-12-13):** retirados con KubeJS (sin receta y ocultos en JEI); el mod se queda. Kannodi los probó y no le gustaron, y el dash ya lo da Combat Roll, que se ve mejor. Solo se obtenían por receta, así que no queda ninguna fuente. Su tecla queda sin asignar.
- **Artifacts:** nerf de las botas de velocidad. **Pendiente.** Ver la nota del mod en [mods.md](mods.md).
