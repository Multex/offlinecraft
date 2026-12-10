# Balanceo del pack

Decisiones de balance del pack: qué valor tiene cada ajuste, por qué, y cómo verificarlo en el juego. Los cambios de archivo se registran también en la [bitácora](bitacora-configs.md).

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
