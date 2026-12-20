# Portales de Gateways to Eternity

Portales de oleadas del mod *Gateways to Eternity* `4.2.6`. Los del pack están en [`moonlight-global-datapacks/kannodi-gateways/`](../moonlight-global-datapacks/kannodi-gateways/). Son 24: 21 normales, la raid y 2 de ArPhEx (estos solo para quien lleve el [amuleto ARPHEX](#portales-de-arphex)). Los 7 de fábrica están quitados.

**Uso:** aparecen solos en el mundo; **no se craftean** (ver [Aparición natural](#aparición-natural)). Al acercarse a 12 bloques empiezan las oleadas. Cada una tiene un límite de tiempo, **5 minutos** (10 en las últimas de la raid y del Gran Enjambre): si se acaba, el portal se cierra y se pierde. Los premios salen al superar cada oleada y son para todo el grupo, no por jugador.

## Resumen

| Portal | Dificultad | Oleadas | Enemigos | Vida total |
|---|---|---|---|---|
| [Horda Orca](#horda-orca-orcos) | 6/10 | 4 | 21 | 514 |
| [Tribu de la Selva](#tribu-de-la-selva-selva) | 6/10 | 4 | 25 | 480 |
| [Nido de Arañas](#nido-de-arañas-aranas) | 6/10 | 4 | 25 | 800 |
| [Cripta Olvidada](#cripta-olvidada-cripta) | 6/10 | 4 | 20 | 786 |
| [Cielo Hostil](#cielo-hostil-aether) | 8/10 | 4 | 27 | 648 |
| [Portal de Piedra](#portal-de-piedra-piedra) | 8/10 | 4 | 17 | 2169 |
| [Asalto Illager](#asalto-illager-illagers) | 8/10 | 4 | 24 | 1149 |
| [Tumba de los Draugr](#tumba-de-los-draugr-draugr) | 8/10 | 4 | 26 | 1313 |
| [Invierno Eterno](#invierno-eterno-invierno) | 8/10 | 4 | 26 | 1356 |
| [Calabazas Malditas](#calabazas-malditas-calabazas) | 8/10 | 4 | 28 | 1371 |
| [Nether Profundo](#nether-profundo-nether_profundo) | 8/10 | 4 | 24 | 962 |
| [Legión del Nether](#legión-del-nether-nether) | 8/10 | 4 | 22 | 1384 |
| [Noche del Caos](#noche-del-caos-caos) | 8/10 | 4 | 25 | 1182 |
| [Almas del Nether](#almas-del-nether-almas) | 8/10 | 4 | 25 | 1278 |
| [Armaduras Malditas](#armaduras-malditas-malditos) | 8/10 | 4 | 25 | 1250 |
| [Marea Abisal](#marea-abisal-marea) | 8/10 | 4 | 26 | 1211 |
| [Portal de los Endermans](#portal-de-los-endermans-endermans) | 9/10 | 5 | 34 | 2526 |
| [Cónclave de Magos](#cónclave-de-magos-magos) | 9/10 | 4 | 15 | 1478 |
| [Eco del Sculk](#eco-del-sculk-sculk) | 9/10 | 4 | 25 | 1681 |
| [Abismo del End](#abismo-del-end-end) | 9/10 | 4 | 23 | 1603 |
| [Bestias de Skarrier](#bestias-de-skarrier-bestias) | 9/10 | 4 | 20 | 1851 |
| [Plaga de Artrópodos](#plaga-de-artrópodos-plaga) | 8/10 | 4 | 24 | 2292 |
| [Gran Raid Illager](#gran-raid-illager-raid) | 10/10 | 10 | 119 | 15305 |
| [Gran Enjambre](#gran-enjambre-enjambre) | 10/10 | 8 | 68 | 11952 |

**Premio extra común**, además de lo propio de cada portal:

| Dificultad | Diamantes | Experiencia | Manzanas doradas | Restos de netherite | Tótem |
|---|---|---|---|---|---|
| 6/10 | 90 %: 1–4 | 6–12 frascos | 10–13 | – | 2–4 |
| 8/10 | 4–6 | 9–19 frascos | 10–23 | 30 %: 1 | 6–9 |
| 9/10 | 6–9 | 14–28 frascos | 90 %: 3–4 | 59 %: 1–2 | 23 %: 1 |

La raid y los de ArPhEx tienen premios propios (la Plaga sí lleva todo lo de 8/10, y además manzanas de Notch).

**Al cambiar cantidades:** si el objeto no se apila (tótems, armas, comida en cuenco), pon la cantidad en `rolls`; con `set_count` saldría solo 1.

Las dificultades son estimadas; falta probarlas en el juego.

## Reglas comunes

- **Sin jefes finales** (la raid y el Gran Enjambre llevan minijefes), y lo valioso solo sale con probabilidad.
- **Todos atacan siempre.** [`gateways_agresivos.js`](../kubejs/startup_scripts/gateways_agresivos.js) hace que los mobs con la etiqueta `gate_agresivo` vuelvan a atacar cada segundo al jugador más cercano en 80 bloques. Los mobs del mundo no cambian.
- **Los Endermans de portal no se congelan al mirarlos** ni se teletransportan lejos por ello, como hacen los normales: atacan desde que salen, también de día. El Cave Enderman, además, no huye del sol ni se daña con él.
- **Si un enemigo se aleja más de 80 bloques**, el portal lo trae de vuelta (`leash_range`).
- **Todos desaparecen:**
  - Si nadie llega en 1 día de Minecraft (20 min), se desvanece y el chat avisa.
  - Si se abre y se acaba el tiempo de una oleada, se cierra y sus mobs se borran.
  - Si todos se van tan lejos que la zona deja de cargarse (o se apaga el servidor), el portal abierto queda en pausa y sigue contando cuando alguien vuelve.
- **Si se falla**, no explota ni rompe bloques; solo se pierde el portal.
- Ningún enemigo suelta la armadura ni el arma que lleva puestas (`default_drop_chance: 0`; en el de Endermans no está puesto, porque no llevan).

## Cómo leer las fichas

- **Vida extra y daño extra:** lo que el portal suma en esa oleada. `+25 %` en un mob de 40 de vida son 50. «No todos» = algún mob de la oleada no lleva esa subida.
- **Vida de la oleada:** la de todos sus enemigos juntos, con la subida incluida.
- **Vida y golpe base:** los del mod, sin la subida. 2 puntos = 1 corazón. El golpe es sin arma y sin la dificultad del mundo: los que llevan arma pegan más. «–» = usa magia, proyectiles o el golpe normal de Minecraft (2).
- **Majrusz sube todo aparte:** +15 % de vida y +10 % de daño en fase Expert, +30 % y +20 % en Master (ver [vida-mobs.md](vida-mobs.md)).
- **Suelta cada uno:** media por mob, sin Saqueo. `0,5` = uno de cada dos. Algún mod puede añadir drops por código que aquí no se ven.

## Qué archivo cambiar

Todo está en [`moonlight-global-datapacks/kannodi-gateways/data/kannodi/`](../moonlight-global-datapacks/kannodi-gateways/data/kannodi/). El nombre del portal es el que va entre paréntesis en su ficha.

| Para cambiar | Archivo | Campo |
|---|---|---|
| Qué mobs vienen y cuántos | `gateways/<portal>.json` | `entity`, `count` |
| Vida y daño extra | `gateways/<portal>.json` | `modifiers` → `value` (`0.25` = +25 %) |
| Tiempo de la oleada | `gateways/<portal>.json` | `max_wave_time` (1200 = 1 minuto) |
| Premios | `loot_tables/gateways/<archivo>.json`, el que sale en la ficha | `min`, `max`, `chance` |
| Quitar lo que suelta un mob | `gateways/<portal>.json` | `"DeathLootTable": "minecraft:empty"` en su `nbt` |
| Qué portales salen y qué anuncia el chat | [`portales_naturales.js`](../kubejs/server_scripts/portales_naturales.js) | `PORTALES_LISTA` |

Al cambiar algo hay que actualizar también su ficha.

## Pergaminos de magia

Al completar **cualquiera de los 24 portales** salen siempre **5 pergaminos aleatorios** de Iron's Spells, para todo el grupo. Cada uno tira su rareza por separado:

| Rareza | Probabilidad de cada pergamino | Al menos uno entre los 5 | Hechizos posibles |
|---|---|---|---|
| Común | 40 % | 92 % | 37 |
| Poco común | 28 % | 81 % | 64 |
| Raro | 18 % | 63 % | 89 |
| Épico | 10 % | 41 % | 95 |
| Legendario | 4 % | 18 % | 105 |

- Entran los **110 hechizos** activos del mod, de sus 9 escuelas. También los 7 de **Eldritch**, que el mod no pone en cofres: para usarlos hay que aprenderlos antes.
- La rareza depende del nivel: el mismo hechizo puede salir común a nivel bajo y legendario a nivel máximo.
- Los pergaminos de los cofres del mundo no cambian.

**Cambiarlo:** los porcentajes son los `weight` de `loot_tables/gateways/pergaminos.json`, y la cantidad es su `rolls`. Qué hechizos y niveles entran en cada rareza está en `pergamino_<rareza>.json`.

## Arma legendaria

Al completar **cualquiera de los 24 portales** hay un **1 %** de que salga además un arma legendaria (**10 %** en la Gran Raid, el Gran Enjambre y la Plaga de Artrópodos). Se tira una sola vez por portal y, si toca, sale **una sola** arma para todo el grupo, elegida al azar entre 92 con la misma probabilidad.

- **Simply Swords (40, sus armas únicas):** Arcanethyst, Bloodwake, Bramblethorn, Brimstone Claymore, Caelestis, Chomp'olotl, Dawnquiver, Dormant Relic, Emberblade, Emberlash, Flamewind, Frostfall, Hearthflame, Hiveheart, Icewhisper, Livyatan, Longsword of the Plague, Mjolnir, Molten Edge, Ribboncleaver, Riftmane, Shadowsting, Slumbering Lichblade, Soul Pyre, Soulkeeper, Soulrender, Soulstealer, Star's Edge, Storm's Edge, Stormbringer, Stormscale, Tempest, The Watcher, Thunderbrand, Twisted Blade, Watching Warglaive, Waxweaver, Whisperwind, Wickpiercer, Wraithfang.
- **Marium's Soulslike Weaponry (20):** Comet Spear, Dawnbreaker, Dragonslayer Swordspear, Draupnir Spear, Excalibur, Frostmourne, Galeforce, Genesis Fracture, Glaive of Hodir, Leviathan Axe, Lich Bane, Master Sword, Mjölnir, Moonlight Greatsword, Moonveil, Night's Edge, Nightfall, Pure Moonlight Greatsword, Soul Reaper, The Darkin Scythe.
- **L_Ender's Cataclysm (19):** Astrape, Brontes, Ceraunus, Cursed Bow, Gauntlet of Bulwark, Gauntlet of Guard, Gauntlet of Maelstrom, Infernal Forge, Laser Gatling, Meat Shredder, Soul Render, The Annihilator, The Immolator, The Incinerator, Tidal Claws, Void Assault Shoulder Weapon, Void Forge, Wither Assault Shoulder Weapon, Wrath of the Desert.
- **Too Many Bows (9 arcos sin receta):** Aether's Call, Arcane Bow, Astral Bound, Aurora's Grace, Dark Bow, Dragons Breath, Solar Flare, Spectral Whisper, Vitality Weaver.
- **The Aether (4):** Flaming Sword, Holy Sword, Valkyrie Lance, Vampire Blade.

Muchas son de jefes o de final de partida (Cataclysm, Frostmourne, Genesis Fracture, Soul Reaper, Dark Bow); entran porque la probabilidad es para todas juntas.

**Fuera:** Final Fractal y Zweiender de Cataclysm: están en los textos del mod, pero Zweiender no existe como objeto y Final Fractal no se consigue de ninguna forma. **Ojo:** un solo objeto que no exista deja vacía la lista entera.

**Cambiarlo:** la lista está en `loot_tables/gateways/legendaria.json` y vale para todos los portales. La probabilidad está en cada `gateways/<portal>.json`, en el premio `gateways:chanced` de `legendaria` (`0.01` = 1 %).

## Fichas

### Horda Orca (`orcos`)

**Dificultad 6/10** · 21 enemigos · 514 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Savage goblin, 2 Goblin Savage with Sword | +20 % | +10 % | 60 | 5 min |
| 2 | 3 Goblin Savage, 2 Goblin Savage with Shield | +35 % | +20 % | 68 | 5 min |
| 3 | 2 Orc Savage with Sword, 2 Orc Savage with Mace, 2 Goblin Savage with Sword | +50 % | +30 % | 150 | 5 min |
| 4 | 2 Orc with Shield, 2 Orc Savage with Mace, 1 Orc Iron GroupLeader | +75 % | +40 % | 236 | 5 min |

**Premios del portal**

- **En cada oleada** (`orcos_oleada.json`): 4–8 Orc Teeth; 7–12 Pepita de hierro
- **Al terminar** (`orcos_final.json`): 2–4 Tótem de inmortalidad; 10–13 Manzana dorada; 8–16 Orc Teeth; 4–8 Lingote de hierro; 3–4 Orcz Stew; 59 %: 1–2 Orc Steel; 90 %: 1–4 Diamante; 6–12 Frasco con experiencia
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Savage goblin | 10 | 3 | 3× en la 1 | nada |
| Goblin Savage with Sword | 10 | 3 | 2× en la 1, 2× en la 3 | 0,5 Orc Teeth, 0,1 Iron Scrap |
| Goblin Savage | 10 | 3 | 3× en la 2 | 0,5 Orc Teeth, 0,1 Iron Scrap |
| Goblin Savage with Shield | 10 | 2 | 2× en la 2 | 0,5 Orc Teeth, 0,1 Iron Scrap |
| Orc Savage with Sword | 20 | 8 | 2× en la 3 | 1,8 Orc Teeth, 0,1 Iron Scrap, Orc Skull 4,8 %, Orc Eye 4,3 % |
| Orc Savage with Mace | 20 | 6 | 2× en la 3, 2× en la 4 | 1,8 Orc Teeth, 0,1 Iron Scrap, Orc Skull 4,8 %, Orc Eye 4,3 % |
| Orc with Shield | 20 | 4 | 2× en la 4 | 2,3 Orc Teeth, Orc Skull 4,8 %, Iron Scrap 4,5 %, Orc Eye 4,5 % |
| Orc Iron GroupLeader | 55 | 7 | 1× en la 4 | 5 Iron Scrap, 2,7 Orc Teeth, 0,1 Orc Eye |

**Total esperado del portal entero** (premios + mobs, media): 11,5 Manzana dorada, 3 Tótem de inmortalidad, 58,4 Orc Teeth, 38 Pepita de hierro, 9 Frasco con experiencia, 6,2 Iron Scrap, 6 Lingote de hierro, 3,5 Orcz Stew, 2,2 Diamante, 0,9 Orc Steel, 0,4 Orc Eye, 0,4 Orc Skull.

- El portal no da Iron Scrap: las pocas que salen las sueltan los orcos. Antes daba para unas 16 Orc Steel, casi diamante.

### Tribu de la Selva (`selva`)

**Dificultad 6/10** · 25 enemigos · 480 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 4 Umvuthana | +25 % | +10 % | 40 | 5 min |
| 2 | 4 Umvuthana, 2 Foliaath | +50 % | +20 % | 78 | 5 min |
| 3 | 5 Umvuthana, 1 Naga | +75 % | +30 % | 122 | 5 min |
| 4 | 5 Umvuthana, 2 Foliaath, 2 Naga | +100 % | +40 % | 240 | 5 min |

**Premios del portal**

- **En cada oleada** (`selva_oleada.json`): 8–16 Pepita de oro; 7–12 Semillas de cacao
- **Al terminar** (`selva_final.json`): 2–4 Tótem de inmortalidad; 10–13 Manzana dorada; 8–16 Lingote de oro; 8–16 Pluma; 95 %: 2–5 Esmeralda; 90 %: 1–4 Diamante; 6–12 Frasco con experiencia
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Umvuthana | 8 | 3 | 4× en la 1, 4× en la 2, 5× en la 3, 5× en la 4 | nada |
| Foliaath | 10 | 8 | 2× en la 2, 2× en la 4 | 1 Foliaath Seed |
| Naga | 30 | 4 | 1× en la 3, 2× en la 4 | 0,5 Naga Fang |

**Total esperado del portal entero** (premios + mobs, media): 11,5 Manzana dorada, 3 Tótem de inmortalidad, 48 Pepita de oro, 38 Semillas de cacao, 12 Lingote de oro, 12 Pluma, 9 Frasco con experiencia, 4 Foliaath Seed, 3,3 Esmeralda, 2,2 Diamante, 1,5 Naga Fang.

### Nido de Arañas (`aranas`)

**Dificultad 6/10** · 25 enemigos · 800 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 4 Baby Spider, 2 Araña | +20 % | +10 % | 86 | 5 min |
| 2 | 3 Dragger, 3 Araña de cueva | +35 % | +20 % | 130 | 5 min |
| 3 | 2 Dangle, 4 Baby Spider, 2 Araña de cueva | +50 % | +30 % | 216 | 5 min |
| 4 | 1 Spiders Mother, 2 Dangle, 2 Dragger | +75 % | +40 % | 368 | 5 min |

**Premios del portal**

- **En cada oleada** (`aranas_oleada.json`): 7–12 Hilo; 3–4 Ojo de araña
- **Al terminar** (`aranas_final.json`): 2–4 Tótem de inmortalidad; 10–13 Manzana dorada; 3–7 Dragger Silk; 3–4 Dangle Fang; 4–8 Telaraña; 65 %: 2–5 Esmeralda; 90 %: 1–4 Diamante; 6–12 Frasco con experiencia
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Baby Spider | 10 | 2 | 4× en la 1, 4× en la 3 | 0,5 Hilo |
| Araña | 16 | 2 | 2× en la 1 | 1 Hilo, 0,3 Ojo de araña |
| Dragger | 20 | 3 | 3× en la 2, 2× en la 4 | 2 Dragger Silk, 0,4 Ojo de araña |
| Araña de cueva | 12 | 2 | 3× en la 2, 2× en la 3 | 1 Hilo, 0,3 Ojo de araña |
| Dangle | 40 | 5 | 2× en la 3, 2× en la 4 | 2,5 Dangle Fang, 1 Ojo de araña |
| Spiders Mother | 90 | 6 | 1× en la 4 | 9,5 Hilo, 3 Ojo de araña, 1,5 Spider Mandible |

**Total esperado del portal entero** (premios + mobs, media): 11,5 Manzana dorada, 3 Tótem de inmortalidad, 58,5 Hilo, 25,2 Ojo de araña, 15 Dragger Silk, 13,5 Dangle Fang, 9 Frasco con experiencia, 6 Telaraña, 2,3 Esmeralda, 2,2 Diamante, 1,5 Spider Mandible.

### Cripta Olvidada (`cripta`)

**Dificultad 6/10** · 20 enemigos · 786 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Esqueleto, 1 Wraith | +20 % | +10 % | 96 | 5 min |
| 2 | 4 Wraith, 1 Esqueleto | +35 % | +20 % | 135 | 5 min |
| 3 | 1 Forgotten, 3 Wraith, 2 Esqueleto | +50 % | +30 % | 240 | 5 min |
| 4 | 2 Forgotten, 3 Wraith | +75 % | +40 % | 315 | 5 min |

**Premios del portal**

- **En cada oleada** (`cripta_oleada.json`): 4–10 Hueso; 8–16 Flecha
- **Al terminar** (`cripta_final.json`): 2–4 Tótem de inmortalidad; 10–13 Manzana dorada; 7–12 Lingote de hierro; 3–4 Soul Bead; 90 %: 1–4 Diamante; 6–12 Frasco con experiencia
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Esqueleto | 20 | 3 | 3× en la 1, 1× en la 2, 2× en la 3 | 1 Flecha, 1 Hueso |
| Wraith | 20 | 3 | 1× en la 1, 4× en la 2, 3× en la 3, 3× en la 4 | 1 Soul Bead |
| Forgotten | 60 | – | 1× en la 3, 2× en la 4 | nada (quitado) |

**Total esperado del portal entero** (premios + mobs, media): 11,5 Manzana dorada, 3 Tótem de inmortalidad, 54 Flecha, 34 Hueso, 14,5 Soul Bead, 9,5 Lingote de hierro, 9 Frasco con experiencia, 2,2 Diamante.

- El Forgotten no suelta su botín propio: daría siempre su sombrero.
- Todos los mobs llevan resistencia al fuego para que no ardan de día.

### Cielo Hostil (`aether`)

**Dificultad 8/10** · 27 enemigos · 648 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Cockatrice | +30 % | +20 % | 78 | 5 min |
| 2 | 4 Blue Swet, 2 Cockatrice | +50 % | +30 % | 132 | 5 min |
| 3 | 4 Sentry, 2 Zephyr, 2 Cockatrice | +75 % | +40 % | 158 | 5 min |
| 4 | 5 Cockatrice, 3 Sentry, 2 Zephyr | +100 % | +50 % | 280 | 5 min |

**Premios del portal**

- **En cada oleada** (`aether_oleada.json`): 4–10 Ambrosium Shard
- **Al terminar** (`aether_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 8–16 Ambrosium Shard; 4–10 Blue Aercloud; 95 %: 2–5 Zanite Gemstone; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Cockatrice | 20 | – | 3× en la 1, 2× en la 2, 2× en la 3, 5× en la 4 | 2,5 Pluma |
| Blue Swet | 12 | – | 4× en la 2 | 1 Swet Ball, 1 Blue Aercloud |
| Sentry | 10 | 8 | 4× en la 3, 3× en la 4 | 0,8 Carved Stone, 0,2 Sentry Stone |
| Zephyr | 5 | – | 2× en la 3, 2× en la 4 | 1 Cold Aercloud |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 40 Ambrosium Shard, 30 Pluma, 14 Frasco con experiencia, 11 Blue Aercloud, 5,6 Carved Stone, 5 Diamante, 4 Swet Ball, 4 Cold Aercloud, 3,3 Zanite Gemstone, 1,4 Sentry Stone, 0,3 Fragmentos de netherita.

### Portal de Piedra (`piedra`)

**Dificultad 8/10** · 17 enemigos · 2169 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Bowlder | +30 % | +20 % | 234 | 5 min |
| 2 | 5 Bowlder | +50 % | +30 % | 450 | 5 min |
| 3 | 1 Wrought, 3 Bowlder | +75 % | +40 % | 525 | 5 min |
| 4 | 3 Wrought, 2 Bowlder | +100 % | +50 % | 960 | 5 min |

**Premios del portal**

- **En cada oleada** (`piedra_oleada.json`): 1–3 Bowlder Dust; 4–8 Hierro en bruto
- **Al terminar** (`piedra_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 4–10 Wrought Scale; 8–16 Hierro en bruto; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 95 %: un Stone Golem para domesticar
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Bowlder | 60 | 5 | 3× en la 1, 5× en la 2, 3× en la 3, 2× en la 4 | 1,5 Bowlder Dust |
| Wrought | 120 | 3 | 1× en la 3, 3× en la 4 | nada (quitado) |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 36 Hierro en bruto, 27,5 Bowlder Dust, 14 Frasco con experiencia, 7 Wrought Scale, 5 Diamante, 0,3 Fragmentos de netherita.

- Los Wrought no sueltan su botín propio: daban unas 18 escamas por portal (18 lingotes de Resisteel).
- El Stone Golem es pacífico, por eso es premio y no enemigo.

### Asalto Illager (`illagers`)

**Dificultad 8/10** · 24 enemigos · 1149 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 2 Archer, 2 Skirmisher | +30 % | +20 % | 125 | 5 min |
| 2 | 3 Basher, 2 Provoker, 1 Savager | +50 % | +30 % | 240 | 5 min |
| 3 | 4 Marauder, 2 Skirmisher, 1 Incinerator | +75 % | +40 % | 304 | 5 min |
| 4 | 4 Legioner, 1 Sorcerer (Illager Invasion), 2 Archer | +100 % | +50 % | 480 | 5 min |

**Premios del portal**

- **En cada oleada** (`illagers_oleada.json`): 4–8 Esmeralda; 3–7 Lingote de hierro
- **Al terminar** (`illagers_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 12–20 Esmeralda; 3–4 Platinum Chunk; 95 %: 1–2 Unusual Dust; 33 %: 1–2 Illusionary Dust; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Archer | 24 | 5 | 2× en la 1, 2× en la 4 | 1 Flecha, 0,5 Esmeralda |
| Skirmisher | 24 | 5 | 2× en la 1, 2× en la 3 | 0,5 Esmeralda |
| Basher | 32 | 3 | 3× en la 2 | 5 Pepita de hierro, 0,5 Esmeralda |
| Provoker | 24 | 2 | 2× en la 2 | 1 Flecha, 0,5 Esmeralda |
| Savager | 16 | 3 | 1× en la 2 | nada |
| Marauder | 24 | 2 | 4× en la 3 | 0,5 Esmeralda |
| Incinerator | 30 | 3 | 1× en la 3 | nada |
| Legioner | 40 | 6,5 | 4× en la 4 | 0,5 Esmeralda |
| Sorcerer (Illager Invasion) | 32 | 2 | 1× en la 4 | 1 Libro, 0,5 Esmeralda, 0,4 Unusual Dust |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 51 Esmeralda, 20 Lingote de hierro, 15 Pepita de hierro, 14 Frasco con experiencia, 6 Flecha, 5 Diamante, 3,5 Platinum Chunk, 1,8 Unusual Dust, 1 Libro, 0,5 Illusionary Dust, 0,3 Fragmentos de netherita.

### Tumba de los Draugr (`draugr`)

**Dificultad 8/10** · 26 enemigos · 1313 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 4 Draugr | +30 % | +20 % | 146 | 5 min |
| 2 | 4 Draugr, 2 Royal Draugr | +50 % | +30 % | 258 | 5 min |
| 3 | 4 Royal Draugr, 2 Elite Draugr, 2 Koboleton | +75 % | +40 % | 410 | 5 min |
| 4 | 5 Elite Draugr, 3 Royal Draugr | +100 % | +50 % | 500 | 5 min |

**Premios del portal**

- **En cada oleada** (`draugr_oleada.json`): 3–7 Black Steel Nugget; 3–7 Lingote de hierro
- **Al terminar** (`draugr_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 7–12 Black Steel Nugget; 7–12 Lingote de oro; 91 %: 2–5 Ancient Metal Nugget; 59 %: 1 Black Steel Ingot; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Draugr | 28 | 4 | 4× en la 1, 4× en la 2 | 1 Hueso, 1 Carne podrida, 0,5 Black Steel Nugget, Black Steel Ingot 2,5 % |
| Royal Draugr | 30 | 5 | 2× en la 2, 4× en la 3, 3× en la 4 | 1 Hueso, 1 Carne podrida, 0,5 Black Steel Nugget, Black Steel Ingot 2,5 % |
| Elite Draugr | 32 | 5 | 2× en la 3, 5× en la 4 | 1 Hueso, 1 Carne podrida, 0,5 Black Steel Nugget, Black Steel Ingot 2,5 % |
| Koboleton | 25 | 3 | 2× en la 3 | 1 Koboleton Bone, 0,5 Ancient Metal Nugget, Ancient Metal Ingot 2,5 % |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 41,5 Black Steel Nugget, 24 Hueso, 24 Carne podrida, 20 Lingote de hierro, 14 Frasco con experiencia, 9,5 Lingote de oro, 5 Diamante, 4,2 Ancient Metal Nugget, 2 Koboleton Bone, 1,2 Black Steel Ingot, 0,3 Fragmentos de netherita, 0,1 Ancient Metal Ingot.

### Invierno Eterno (`invierno`)

**Dificultad 8/10** · 26 enemigos · 1356 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 4 Frost, 1 Freeze | +30 % | +20 % | 104 | 5 min |
| 2 | 3 Freeze, 2 Krampus Henchman | +50 % | +30 % | 270 | 5 min |
| 3 | 4 Krampus Henchman, 2 Freeze, 3 Frost | +75 % | +40 % | 402 | 5 min |
| 4 | 3 Ice Spider, 2 Freeze, 2 Krampus Henchman | +100 % | +50 % | 580 | 5 min |

**Premios del portal**

- **En cada oleada** (`invierno_oleada.json`): 3–4 Frost Crystal; 4–8 Hielo compacto
- **Al terminar** (`invierno_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 4–8 Frost Crystal; 3–4 Freezing Essence; 4–10 Hielo azul; 59 %: 1 Permafrost Shard; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Frost | 10 | 3 | 4× en la 1, 3× en la 3 | 0,5 Frost Crystal |
| Freeze | 40 | 4 | 1× en la 1, 3× en la 2, 2× en la 3, 2× en la 4 | 1 Freezing Essence |
| Krampus Henchman | 30 | 4 | 2× en la 2, 4× en la 3, 2× en la 4 | 2,5 Carbón, 1,3 Monster Flesh, 0,1 Permafrost Shard |
| Ice Spider | 50 | 8 | 3× en la 4 | nada (quitado) |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 24 Hielo compacto, 23,5 Frost Crystal, 20 Carbón, 14 Frasco con experiencia, 11,5 Freezing Essence, 10,5 Monster Flesh, 7 Hielo azul, 5 Diamante, 1,6 Permafrost Shard, 0,3 Fragmentos de netherita.

- Las Ice Spider no sueltan su botín propio.

### Calabazas Malditas (`calabazas`)

**Dificultad 8/10** · 28 enemigos · 1371 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 4 Mr. Pumpkin, 1 Pumpkin Dunce | +30 % | +20 % | 88 | 5 min |
| 2 | 4 Pumpkin Dunce, 2 Mrs Pumpkin | +50 % | +30 % | 210 | 5 min |
| 3 | 4 Senor Pumpkin, 2 Mrs Pumpkin, 3 Mr. Pumpkin | +75 % | +40 % | 413 | 5 min |
| 4 | 2 Pumpkin Bruiser, 2 Senor Pumpkin, 4 Pumpkin Dunce | +100 % | +50 % | 660 | 5 min |

**Premios del portal**

- **En cada oleada** (`calabazas_oleada.json`): 3–7 Calabaza; 3–4 Mint Candy
- **Al terminar** (`calabazas_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 4–8 Holiday Candy; 3–7 Caramel Pepper; 4–8 Tarta de calabaza; 78 %: 2–5 Esmeralda; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Mr. Pumpkin | 12 | 3 | 4× en la 1, 3× en la 3 | 0,5 Smoldering Infernal Ember |
| Pumpkin Dunce | 20 | 3 | 1× en la 1, 4× en la 2, 4× en la 4 | 1 Smoldering Infernal Ember, 0,1 Holiday Candy, 0,1 Mint Candy, 0,1 Mint Ice Cream, 0,1 Caramel Pepper, 0,1 Gummy Vampire Teeth, 0,1 Chocolate Heart, 0,1 Coffee Candy |
| Mrs Pumpkin | 30 | 3 | 2× en la 2, 2× en la 3 | nada |
| Senor Pumpkin | 35 | 5 | 4× en la 3, 2× en la 4 | 0,1 Smoldering Infernal Ember, Holiday Candy 3,4 %, Caramel Pepper 3,4 %, Gummy Vampire Teeth 3,4 %, Chocolate Heart 3,4 %, Coffee Candy 3,4 %, Mint Candy 3,4 % |
| Pumpkin Bruiser | 90 | 9 | 2× en la 4 | 4 Carne podrida, 3,9 Smoldering Infernal Ember, 0,4 Holiday Candy, 0,4 Mint Candy, 0,4 Mint Ice Cream, 0,4 Caramel Pepper, 0,4 Gummy Vampire Teeth, 0,4 Chocolate Heart, 0,4 Coffee Candy, 0,1 Rotten Infernal Pumpkin |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 20,9 Smoldering Infernal Ember, 20 Calabaza, 15,7 Mint Candy, 14 Frasco con experiencia, 8 Carne podrida, 7,7 Holiday Candy, 6,7 Caramel Pepper, 6 Tarta de calabaza, 5 Diamante, 2,7 Esmeralda, 1,7 Gummy Vampire Teeth, 1,7 Chocolate Heart, 1,7 Coffee Candy, 1,5 Mint Ice Cream, 0,3 Fragmentos de netherita, 0,3 Rotten Infernal Pumpkin.

### Nether Profundo (`nether_profundo`)

**Dificultad 8/10** · 24 enemigos · 962 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 4 Hornet | +30 % | +20 % | 62 | 5 min |
| 2 | 2 Soul Blaze, 4 Hornet | +50 % | +30 % | 132 | 5 min |
| 3 | 3 Pendorite Blaze, 2 Soul Blaze | +75 % | +40 % | 280 | 5 min |
| 4 | 4 Pendorite Blaze, 3 Soul Blaze, 2 Hornet | +100 % | +50 % | 488 | 5 min |

**Premios del portal**

- **En cada oleada** (`nether_profundo_oleada.json`): 7–12 Cuarzo del Nether; 3–4 Soul Blaze Powder
- **Al terminar** (`nether_profundo_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 3–7 Soul Blaze Rod; 7–12 Lingote de oro; 4–8 Crema de magma; 65 %: 1 Lágrima de ghast; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Hornet | 12 | 6 | 4× en la 1, 4× en la 2, 2× en la 4 | nada |
| Soul Blaze | 20 | 7 | 2× en la 2, 2× en la 3, 3× en la 4 | 0,5 Soul Blaze Rod |
| Pendorite Blaze | 40 | 4 | 3× en la 3, 4× en la 4 | nada |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 38 Cuarzo del Nether, 14 Soul Blaze Powder, 14 Frasco con experiencia, 9,5 Lingote de oro, 8,5 Soul Blaze Rod, 6 Crema de magma, 5 Diamante, 0,7 Lágrima de ghast, 0,3 Fragmentos de netherita.

### Legión del Nether (`nether`)

**Dificultad 8/10** · 22 enemigos · 1384 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Esqueleto del Wither, 1 Blaze | +30 % | +20 % | 104 | 5 min |
| 2 | 4 Wraither, 2 Blaze | +50 % | +30 % | 210 | 5 min |
| 3 | 4 Corpor, 2 Esqueleto del Wither | +75 % | +40 % | 490 | 5 min |
| 4 | 4 Wither Skeleton Knight, 2 Wraither | +100 % | +50 % | 580 | 5 min |

**Premios del portal**

- **En cada oleada** (`nether_oleada.json`): 8–16 Cuarzo del Nether; 3–7 Lingote de oro
- **Al terminar** (`nether_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 8–16 Lingote de oro; 4–8 Vara de blaze; 8–16 Polvo de piedra luminosa; 59 %: 2–5 Netherite Scrap Nugget; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Esqueleto del Wither | 20 | 2 | 3× en la 1, 2× en la 3 | 1 Hueso, 0,3 Carbón, Calavera de esqueleto del Wither 2,5 % |
| Blaze | 20 | 6 | 1× en la 1, 2× en la 2 | 0,5 Vara de blaze |
| Wraither | 25 | – | 4× en la 2, 2× en la 4 | 1 Hueso, 0,3 Carbón, Calavera de esqueleto del Wither 2,5 % |
| Corpor | 60 | 4 | 4× en la 3 | 1 Hueso, 0,3 Carbón, Calavera de esqueleto del Wither 2,5 % |
| Wither Skeleton Knight | 60 | – | 4× en la 4 | 1 Hueso, 0,3 Carbón, Calavera de esqueleto del Wither 2,5 % |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 48 Cuarzo del Nether, 32 Lingote de oro, 19 Hueso, 14 Frasco con experiencia, 12 Polvo de piedra luminosa, 7,5 Vara de blaze, 6,3 Carbón, 5 Diamante, 2,1 Netherite Scrap Nugget, 0,5 Calavera de esqueleto del Wither, 0,3 Fragmentos de netherita.

### Noche del Caos (`caos`)

**Dificultad 8/10** · 25 enemigos · 1182 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Decaying Zombie, 2 Decrepit Skeleton | +30 % | +20 % | 136 | 5 min |
| 2 | 5 Dread Hound, 2 Decrepit Skeleton | +50 % | +30 % | 172 | 5 min |
| 3 | 2 Door Knight, 4 Bone Imp, 2 Decaying Zombie | +75 % | +40 % | 332 | 5 min |
| 4 | 1 Fallen Chaos Knight, 3 Zombie Bruiser, 1 Skeleton Thrasher | +100 % | +50 % | 540 | 5 min |

**Premios del portal**

- **En cada oleada** (`caos_oleada.json`): 3–4 Piece of Dark Metal; 3–4 Monster Skin
- **Al terminar** (`caos_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 4–8 Piece of Dark Metal; 3–4 Seed of Chaos; 65 %: 1–2 Ethereal Spirit; 45 %: 1–2 Pile of Dark Metal; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Decaying Zombie | 25 | 4 | 3× en la 1, 2× en la 3 | nada |
| Decrepit Skeleton | 15 | 3 | 2× en la 1, 2× en la 2 | 1,4 Hueso, 0,1 Shattered Skull |
| Dread Hound | 17 | 5 | 5× en la 2 | 0,8 Monster Flesh, 0,5 Monster Skin, 0,2 Gnawed Bones |
| Door Knight | 30 | 6 | 2× en la 3 | 1,5 Carne podrida, 0,4 Lingote de hierro, 0,2 Zanahoria, 0,2 Piece of Dark Metal, 0,2 Cubo, 0,1 Pitchfork, Mesh Door 4,5 % |
| Bone Imp | 20 | 3 | 4× en la 3 | 1,1 Carbón, 1 Hueso, 0,5 Fire Light Dust |
| Fallen Chaos Knight | 40 | 5 | 1× en la 4 | 5 Piece of Dark Metal, 3 Carne podrida, 0,5 Seed of Chaos, 0,1 Pile of Dark Metal, Smithing Template 4,8 % |
| Zombie Bruiser | 60 | 6 | 3× en la 4 | 4 Carne podrida, 0,7 Tronco de roble, 0,6 Piece of Dark Metal, 0,4 Lingote de hierro, Zanahoria dorada 4,4 % |
| Skeleton Thrasher | 50 | 8 | 1× en la 4 | 4 Hueso, 3,9 Piece of Dark Metal, 0,5 Shattered Skull, 0,2 Escudo, 0,1 Pile of Dark Metal, Skullbreaker Hammer 0,7 % |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 31 Piece of Dark Metal, 18 Carne podrida, 16,5 Monster Skin, 14 Frasco con experiencia, 13,5 Hueso, 5 Diamante, 4,4 Carbón, 4 Monster Flesh, 4 Seed of Chaos, 2,1 Fire Light Dust, 2 Tronco de roble, 1,9 Lingote de hierro, 1 Gnawed Bones, 1 Ethereal Spirit, 0,9 Shattered Skull, 0,8 Pile of Dark Metal, 0,5 Zanahoria, 0,3 Cubo, 0,3 Fragmentos de netherita, 0,2 Escudo, 0,1 Zanahoria dorada, 0,1 Pitchfork, 0,1 Mesh Door.

### Almas del Nether (`almas`)

**Dificultad 8/10** · 25 enemigos · 1278 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Apparition, 2 Vessel | +30 % | +20 % | 156 | 5 min |
| 2 | 4 Carcass, 2 Banshee | +50 % | +30 % | 240 | 5 min |
| 3 | 4 Vessel, 2 Banshee, 2 Apparition | +75 % | +40 % | 322 | 5 min |
| 4 | 2 Stampede, 4 Carcass | +100 % | +50 % | 560 | 5 min |

**Premios del portal**

- **En cada oleada** (`almas_oleada.json`): 7–12 Cuarzo del Nether; 4–10 Arena de almas
- **Al terminar** (`almas_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 4–8 Wraithing Flesh; 7–12 Lingote de oro; 78 %: 2–3 Lágrima de ghast; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Apparition | 24 | 4 | 3× en la 1, 2× en la 3 | 1 Cadena |
| Vessel | 24 | – | 2× en la 1, 4× en la 3 | 3 Wraithing Flesh, 1 Hueso |
| Carcass | 30 | 5 | 4× en la 2, 4× en la 4 | nada |
| Banshee | 20 | 6 | 2× en la 2, 2× en la 3 | 0,5 Banshee Rod |
| Stampede | 80 | 8 | 2× en la 4 | nada |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 38 Cuarzo del Nether, 28 Arena de almas, 24 Wraithing Flesh, 14 Frasco con experiencia, 9,5 Lingote de oro, 6 Hueso, 5 Cadena, 5 Diamante, 2 Banshee Rod, 2 Lágrima de ghast, 0,3 Fragmentos de netherita.

### Armaduras Malditas (`malditos`)

**Dificultad 8/10** · 25 enemigos · 1250 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Cursed Armor | +30 % | +20 % | 117 | 5 min |
| 2 | 4 Cursed Armor, 3 Creeperling | +50 % | +30 % | 207 | 5 min |
| 3 | 6 Cursed Armor, 3 Creeperling | +75 % | +40 % | 346 | 5 min |
| 4 | 1 Tank, 5 Cursed Armor | +100 % | +50 % | 580 | 5 min |

**Premios del portal**

- **En cada oleada** (`malditos_oleada.json`): 4–8 Lingote de hierro; 3–7 Pólvora
- **Al terminar** (`malditos_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 12–20 Lingote de hierro; 4–8 Cloth; 8–16 Hueso; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Cursed Armor | 30 | 3 | 3× en la 1, 4× en la 2, 6× en la 3, 5× en la 4 | nada |
| Creeperling | 6 | – | 3× en la 2, 3× en la 3 | 0,2 Pólvora |
| Tank | 140 | 6 | 1× en la 4 | 4,5 Hueso |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 40 Lingote de hierro, 21,5 Pólvora, 16,5 Hueso, 14 Frasco con experiencia, 6 Cloth, 5 Diamante, 0,3 Fragmentos de netherita.

- Los Creeperling explotan.

### Marea Abisal (`marea`)

**Dificultad 8/10** · 26 enemigos · 1211 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Urchinkin, 2 Drowned Host | +30 % | +20 % | 99 | 5 min |
| 2 | 4 Deepling, 2 Urchinkin | +50 % | +30 % | 192 | 5 min |
| 3 | 2 Deepling Angler, 2 Deepling, 4 Drowned Host | +75 % | +40 % | 336 | 5 min |
| 4 | 3 Deepling Brute, 2 Deepling Angler, 2 Deepling | +100 % | +50 % | 584 | 5 min |

**Premios del portal**

- **En cada oleada** (`marea_oleada.json`): 4–8 Fragmento de prismarina; 3–7 Cristales de prismarina
- **Al terminar** (`marea_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 3–7 Lacrima; 8–16 Fragmento de prismarina; 7–12 Lingote de oro; 33 %: 1 Caparazón de nautilo; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Urchinkin | 12 | 3 | 3× en la 1, 2× en la 2 | 0,1 Lacrima |
| Drowned Host | 20 | 3 | 2× en la 1, 4× en la 3 | 1 Carne podrida, 0,1 Lacrima |
| Deepling | 26 | 4 | 4× en la 2, 2× en la 3, 2× en la 4 | Caparazón de nautilo 2,5 % |
| Deepling Angler | 30 | 4 | 2× en la 3, 2× en la 4 | Caparazón de nautilo 2,5 % |
| Deepling Brute | 60 | 5 | 3× en la 4 | 0,1 Caparazón de nautilo |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 36 Fragmento de prismarina, 20 Cristales de prismarina, 14 Frasco con experiencia, 9,5 Lingote de oro, 6,4 Lacrima, 6 Carne podrida, 5 Diamante, 0,8 Caparazón de nautilo, 0,3 Fragmentos de netherita.

- Los Drowned Host llevan resistencia al fuego para que no ardan de día.
- Falta ver en el juego que los Deepling y Urchinkin peleen bien en tierra.

### Portal de los Endermans (`endermans`)

**Dificultad 9/10** · 34 enemigos · 2526 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 2 Savanna Enderman, 1 Badlands Enderman, 1 Desert Enderman | +20 % | +10 % | 192 | 5 min |
| 2 | 3 Snowy Enderman, 2 Swamp Enderman, 2 Windswept Hills Enderman | +40 % | +20 % | 427 | 5 min |
| 3 | 3 Crimson Forest Enderman, 2 Warped Forest Enderman, 2 Nether Wastes Enderman | +60 % | +35 % | 432 | 5 min |
| 4 | 4 Cave Enderman, 3 Soulsand Valley Enderman, 2 Dark Oak Enderman | +90 % | +50 % | 665 | 5 min |
| 5 | 4 End Enderman, 1 Ice Spikes Enderman, 1 End Islands Enderman, 1 Behemoth | +125 % | +70 % (no todos) | 810 | 5 min |

**Premios del portal**

- **Oleada 1** (`perlas_1.json`): 5–7 al azar: Perla de ender 22 %, Bubble Pearl 22 %, Icy Pearl 22 %, Crimson Pearl 9 %, Warped Pearl 9 %, Summoner Pearl 9 %, Corrupted Pearl 2 %, Soul Pearl 2 %, Ancient Pearl 2 %
- **Oleada 2** (`perlas_2.json`): 8–9 al azar: Perla de ender 19 %, Bubble Pearl 19 %, Icy Pearl 19 %, Crimson Pearl 11 %, Warped Pearl 11 %, Summoner Pearl 11 %, Corrupted Pearl 3 %, Soul Pearl 3 %, Ancient Pearl 3 %
- **Oleada 3** (`perlas_3.json`): 10–12 al azar: Perla de ender 16 %, Bubble Pearl 16 %, Icy Pearl 16 %, Crimson Pearl 12 %, Warped Pearl 12 %, Summoner Pearl 12 %, Corrupted Pearl 5 %, Soul Pearl 5 %, Ancient Pearl 5 %
- **Oleada 4** (`perlas_4.json`): 13–16 al azar: Perla de ender 12 %, Bubble Pearl 12 %, Icy Pearl 12 %, Crimson Pearl 14 %, Warped Pearl 14 %, Summoner Pearl 14 %, Corrupted Pearl 7 %, Soul Pearl 7 %, Ancient Pearl 7 %
- **Oleada 5** (`perlas_5.json`): 18–21 al azar: Perla de ender 10 %, Bubble Pearl 10 %, Icy Pearl 10 %, Crimson Pearl 13 %, Warped Pearl 13 %, Summoner Pearl 13 %, Corrupted Pearl 10 %, Soul Pearl 10 %, Ancient Pearl 10 %
- **Al terminar** (`endermans_final.json`): 65 %: 1–3 Enderman Tooth; 6–9 Diamante; 14–28 Frasco con experiencia; 90 %: 3–4 Manzana dorada; 59 %: 1–2 Fragmentos de netherita; 23 %: 1 Tótem de inmortalidad
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Savanna Enderman | 40 | 7 | 2× en la 1 | 2 Tronco de acacia, 0,5 Perla de ender, 0,1 Savanna Hood |
| Badlands Enderman | 40 | 8 | 1× en la 1 | 0,5 Perla de ender, 0,1 Tiny Skull, 0,1 Badlands Hood |
| Desert Enderman | 40 | 6 | 1× en la 1 | 0,5 Perla de ender, 0,1 Esmeralda |
| Snowy Enderman | 35 | 6 | 3× en la 2 | 1,5 Bola de nieve, 0,2 Perla de ender, 0,2 Icy Pearl, 0,1 Snowy Hood |
| Swamp Enderman | 50 | 7 | 2× en la 2 | 0,2 Perla de ender, 0,2 Summoner Pearl |
| Windswept Hills Enderman | 50 | 8 | 2× en la 2 | 0,2 Perla de ender, 0,2 Summoner Pearl |
| Crimson Forest Enderman | 30 | 8 | 3× en la 3 | 1,5 Hongo carmesí, 0,5 Crimson Pearl |
| Warped Forest Enderman | 50 | 6 | 2× en la 3 | 1,5 Hongo distorsionado, 0,5 Warped Pearl |
| Nether Wastes Enderman | 40 | 7 | 2× en la 3 | 1,5 Hueso, 0,5 Perla de ender |
| Cave Enderman | 40 | 6 | 4× en la 4 | 1,5 Carbón, 1,5 Hierro en bruto, 0,5 Perla de ender, 0,1 Esmeralda |
| Soulsand Valley Enderman | 30 | 10 | 3× en la 4 | 1,5 Hueso, 0,5 Soul Pearl |
| Dark Oak Enderman | 50 | 8 | 2× en la 4 | 0,5 Perla de ender |
| End Enderman | 40 | 10 | 4× en la 5 | 1 Fruta chorus, 0,5 Corrupted Pearl, Enderman Tooth 4,0 % |
| Ice Spikes Enderman | 60 | 8 | 1× en la 5 | 1,5 Hielo compacto, 0,2 Perla de ender, 0,2 Icy Pearl |
| End Islands Enderman | 80 | 10 | 1× en la 5 | 0,2 Perla de ender, 0,2 Ancient Pearl |
| Behemoth | 60 | 15 | 1× en la 5 | 1 Behemoth Meat |

**Total esperado del portal entero** (premios + mobs, media): 21 Frasco con experiencia, 16,7 Perla de ender, 9,5 Icy Pearl, 8,8 Crimson Pearl, 8,5 Bubble Pearl, 8,3 Warped Pearl, 8,3 Summoner Pearl, 7,5 Hueso, 7,5 Diamante, 6 Corrupted Pearl, 6 Carbón, 6 Hierro en bruto, 5,5 Soul Pearl, 4,5 Bola de nieve, 4,5 Hongo carmesí, 4,3 Ancient Pearl, 4 Tronco de acacia, 4 Fruta chorus, 3,1 Manzana dorada, 3 Hongo distorsionado, 1,5 Hielo compacto, 1,5 Enderman Tooth, 1 Behemoth Meat, 0,9 Fragmentos de netherita, 0,5 Esmeralda, 0,3 Snowy Hood, 0,2 Tótem de inmortalidad, 0,2 Savanna Hood, 0,1 Tiny Skull, 0,1 Badlands Hood.

- Golpes más fuertes, con la subida incluida y sin contar armadura: Behemoth 18, End y End Islands 17.
- Snowy y Windswept Hills ralentizan, Swamp envenena y Dark Oak da oscuridad.
- Fuera: Flower Fields y Mushroom Fields (pacíficos) y Coral (acuático).

### Cónclave de Magos (`magos`)

**Dificultad 9/10** · 15 enemigos · 1478 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 1 Cultist, 2 Necromancer (Iron's Spells) | +40 % | +20 % | 154 | 5 min |
| 2 | 2 Pyromancer, 1 Cryomancer, 1 Necromancer (Iron's Spells) | +60 % | +35 % | 328 | 5 min |
| 3 | 2 Apothecarist, 1 Cultist, 1 Pyromancer | +90 % | +50 % | 456 | 5 min |
| 4 | 2 Ancient Knight, 1 Archevoker, 1 Cryomancer | +125 % | +70 % | 540 | 5 min |

**Premios del portal**

- **En cada oleada** (`magos_oleada.json`): 3–7 Arcane Essence; 7–12 Lapislázuli
- **Al terminar** (`magos_final.json`): 8–16 Arcane Essence; 3–7 Common Ink; 78 %: 1 Uncommon Ink; 45 %: 1 Blank Runestone; 6–9 Diamante; 14–28 Frasco con experiencia; 90 %: 3–4 Manzana dorada; 59 %: 1–2 Fragmentos de netherita; 23 %: 1 Tótem de inmortalidad
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Cultist | 60 | 3 | 1× en la 1, 1× en la 3 | nada (quitado) |
| Necromancer (Iron's Spells) | 25 | 3 | 2× en la 1, 1× en la 2 | nada (quitado) |
| Pyromancer | 60 | 3 | 2× en la 2, 1× en la 3 | nada (quitado) |
| Cryomancer | 60 | 3 | 1× en la 2, 1× en la 4 | nada (quitado) |
| Apothecarist | 60 | 3 | 2× en la 3 | nada (quitado) |
| Ancient Knight | 60 | 10 | 2× en la 4 | nada (quitado) |
| Archevoker | 60 | 3 | 1× en la 4 | nada (quitado) |

**Total esperado del portal entero** (premios + mobs, media): 38 Lapislázuli, 32 Arcane Essence, 21 Frasco con experiencia, 7,5 Diamante, 5 Common Ink, 3,1 Manzana dorada, 0,9 Fragmentos de netherita, 0,8 Uncommon Ink, 0,5 Blank Runestone, 0,2 Tótem de inmortalidad.

- Los magos no sueltan su botín propio: en el mundo dan un pergamino cada uno y sería una granja de pergaminos.

### Eco del Sculk (`sculk`)

**Dificultad 9/10** · 25 enemigos · 1681 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Sculk Centipede, 3 Sculk Snapper | +40 % | +20 % | 134 | 5 min |
| 2 | 2 Shattered, 4 Sculk Centipede | +60 % | +35 % | 288 | 5 min |
| 3 | 4 Shattered, 3 Sludge | +90 % | +50 % | 471 | 5 min |
| 4 | 5 Shattered, 1 Shriek Worm | +125 % | +70 % | 788 | 5 min |

**Premios del portal**

- **En cada oleada** (`sculk_oleada.json`): 3–7 Soul Dust; 3–4 Sculk Bone
- **Al terminar** (`sculk_final.json`): 7–10 Soul Dust; 3–7 Resonarium; 12–23 Fragmento de amatista; 65 %: 1–2 Fragmento resonante; 6–9 Diamante; 14–28 Frasco con experiencia; 90 %: 3–4 Manzana dorada; 59 %: 1–2 Fragmentos de netherita; 23 %: 1 Tótem de inmortalidad
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Sculk Centipede | 20 | 3 | 3× en la 1, 4× en la 2 | 0,5 Hilo |
| Sculk Snapper | 12 | 3 | 3× en la 1 | 1 Soul Dust |
| Shattered | 50 | 6 | 2× en la 2, 4× en la 3, 5× en la 4 | 2 Sculk Bone |
| Sludge | 16 | 4 | 3× en la 3 | 0,5 Resonarium |
| Shriek Worm | 100 | 7 | 1× en la 4 | nada |

**Total esperado del portal entero** (premios + mobs, media): 36 Sculk Bone, 31,5 Soul Dust, 21 Frasco con experiencia, 17,5 Fragmento de amatista, 7,5 Diamante, 6,5 Resonarium, 3,5 Hilo, 3,1 Manzana dorada, 1 Fragmento resonante, 0,9 Fragmentos de netherita, 0,2 Tótem de inmortalidad.

- El Shriek Worm no se mueve, golpea de cerca.

### Abismo del End (`end`)

**Dificultad 9/10** · 23 enemigos · 1603 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Undead Enderling, 2 Small Enderbulb | +40 % | +20 % | 160 | 5 min |
| 2 | 2 Enderbulb, 4 Undead Enderling | +60 % | +35 % | 346 | 5 min |
| 3 | 3 Stalker, 2 Enderbulb | +90 % | +50 % | 467 | 5 min |
| 4 | 1 Behemoth, 2 Stalker, 4 Undead Enderling | +125 % | +70 % (no todos) | 630 | 5 min |

**Premios del portal**

- **En cada oleada** (`end_oleada.json`): 3–7 Perla de ender; 3–4 Spectral Scrap
- **Al terminar** (`end_final.json`): 7–12 Perla de ender; 12–23 Fruta chorus; 4–8 Shiny Crystal; 45 %: 1 Caparazón de shulker; 6–9 Diamante; 14–28 Frasco con experiencia; 90 %: 3–4 Manzana dorada; 59 %: 1–2 Fragmentos de netherita; 23 %: 1 Tótem de inmortalidad
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Undead Enderling | 30 | 4 | 3× en la 1, 4× en la 2, 4× en la 4 | 0,8 Spectral Scrap, 0,4 Perla de ender, 0,2 Hueso |
| Small Enderbulb | 12 | 3 | 2× en la 1 | 1 Ranaluz nacarada, 0,2 End Blob, 0,2 Enderbulb Lens |
| Enderbulb | 48 | 4 | 2× en la 2, 2× en la 3 | 0,5 End Blob, 0,2 Enderbulb Lens, 0,2 Shiny Crystal |
| Stalker | 50 | 10 | 3× en la 3, 2× en la 4 | 1,5 Raw Stalker, 0,5 Stalker Tooth |
| Behemoth | 60 | 15 | 1× en la 4 | 1 Behemoth Meat |

**Total esperado del portal entero** (premios + mobs, media): 33,6 Perla de ender, 22,2 Spectral Scrap, 21 Frasco con experiencia, 17,5 Fruta chorus, 7,5 Raw Stalker, 7,5 Diamante, 7 Shiny Crystal, 3,1 Manzana dorada, 2,5 End Blob, 2,5 Stalker Tooth, 2,1 Hueso, 2 Ranaluz nacarada, 1,5 Enderbulb Lens, 1 Behemoth Meat, 0,9 Fragmentos de netherita, 0,5 Caparazón de shulker, 0,2 Tótem de inmortalidad.

### Bestias de Skarrier (`bestias`)

**Dificultad 9/10** · 20 enemigos · 1851 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 3 Breacher | +40 % | +20 % | 168 | 5 min |
| 2 | 4 Gadlisk, 2 Breacher | +60 % | +35 % | 320 | 5 min |
| 3 | 1 Viruleon, 4 Gadlisk | +90 % | +50 % | 418 | 5 min |
| 4 | 3 Hellamander, 1 Viruleon, 2 Breacher | +125 % | +70 % (no todos) | 945 | 5 min |

**Premios del portal**

- **En cada oleada** (`bestias_oleada.json`): 4–8 Cuero; 4–10 Hueso
- **Al terminar** (`bestias_final.json`): 3–4 Venom Sack; 8–16 Lingote de hierro; 7–12 Lingote de oro; 45 %: 1 Magmadermis; 6–9 Diamante; 14–28 Frasco con experiencia; 90 %: 3–4 Manzana dorada; 59 %: 1–2 Fragmentos de netherita; 23 %: 1 Tótem de inmortalidad
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 1 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Breacher | 40 | 5 | 3× en la 1, 2× en la 2, 2× en la 4 | 2 Carne podrida, 0,1 Breacher Skull |
| Gadlisk | 30 | 6 | 4× en la 2, 4× en la 3 | nada |
| Viruleon | 100 | 5 | 1× en la 3, 1× en la 4 | 1,5 Venom Sack |
| Hellamander | 80 | 12 | 3× en la 4 | nada (quitado) |

**Total esperado del portal entero** (premios + mobs, media): 28 Hueso, 24 Cuero, 21 Frasco con experiencia, 14 Carne podrida, 12 Lingote de hierro, 9,5 Lingote de oro, 7,5 Diamante, 6,5 Venom Sack, 3,1 Manzana dorada, 1 Breacher Skull, 0,9 Fragmentos de netherita, 0,5 Magmadermis, 0,2 Tótem de inmortalidad.

- Los Hellamander no sueltan su botín propio: darían Magmadermis seguro.

### Plaga de Artrópodos (`plaga`)

**Dificultad 8/10** · 24 enemigos · 2292 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 5 Centipede Stalker, 3 Spider Funnel | – | – | 370 | 5 min |
| 2 | 3 Ant Arsonist Soldier, 3 Centipede Stalker | +10 % | +10 % | 495 | 5 min |
| 3 | 2 Spider Goliath, 2 Spider Lunger | +20 % | +15 % | 660 | 5 min |
| 4 | 2 Mantis Mutilator, 2 Spider Goliath, 2 Spider Recluse | +30 % | +20 % | 767 | 5 min |

**Premios del portal**

- **En cada oleada** (`plaga_oleada.json`): 2–4 Chitin; 1–3 Necrotic Fang
- **Al terminar** (`plaga_final.json`): 6–9 Tótem de inmortalidad; 10–23 Manzana dorada; 2–3 al azar: Abyssal Crystal Shard 33 %, Fire Opal Shard 33 %, Void Geode Shard 33 %; 2–4 Scorch Charge; 50 %: 1 Mantle Of Vitality; 4–6 Diamante; 9–19 Frasco con experiencia; 30 %: 1 Fragmentos de netherita; 10–13 Manzana dorada encantada
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 10 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Centipede Stalker | 50 | 4 | 5× en la 1, 3× en la 2 | 1 Necrotic Fang |
| Spider Funnel | 40 | 5 | 3× en la 1 | 1 Necrotic Fang |
| Ant Arsonist Soldier | 100 | 10 | 3× en la 2 | nada |
| Spider Goliath | 125 | 9 | 2× en la 3, 2× en la 4 | 1 Mangled Spider Flesh |
| Spider Lunger | 150 | 8 | 2× en la 3 | 1 Spider Supplement |
| Mantis Mutilator | 120 | 15 | 2× en la 4 | nada (quitado) |
| Spider Recluse | 50 | 6 | 2× en la 4 | 1 Hilo |

**Total esperado del portal entero** (premios + mobs, media): 16,5 Manzana dorada, 7,5 Tótem de inmortalidad, 19 Necrotic Fang, 14 Frasco con experiencia, 12 Chitin, 11,5 Manzana dorada encantada, 5 Diamante, 4 Mangled Spider Flesh, 3 Scorch Charge, 2 Spider Supplement, 2 Hilo, 0,8 Abyssal Crystal Shard, 0,8 Fire Opal Shard, 0,8 Void Geode Shard, 0,5 Mantle Of Vitality, 0,3 Fragmentos de netherita.

### Gran Raid Illager (`raid`)

**Dificultad 10/10** · 119 enemigos · 15305 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 5 Saqueador, 3 Archer | – | – | 192 | 5 min |
| 2 | 3 Vindicador, 3 Skirmisher, 2 Savager, 2 Basher | +15 % | +10 % | 276 | 5 min |
| 3 | 4 Undead Pillager, 3 Undead Vindicator, 2 Provoker, 2 Marauder | +30 % | +20 % | 398 | 5 min |
| 4 | 2 Bruja, 2 Alchemist, 2 Firecaller, 2 Incinerator, 3 Rager | +50 % | +35 % | 404 | 5 min |
| 5 | 2 Inquisitor (Raided), 2 Inquisitor (Illager Invasion), 4 Legioner, 2 Devastador, 1 Golem de Guerra | +70 % | +50 % | 1156 | 5 min |
| 6 | 2 Sorcerer (Illager Invasion), 2 Archivist, 1 Necromancer (Illager Invasion), 2 Necromancer (Raided), 2 Electromancer, 2 Undead Evoker, 1 Iceologer | +90 % | +60 % | 593 | 5 min |
| 7 | 1 Illusioner, 1 Ilusionista, 2 Evocador, 3 Magehunter Vindicator, 2 Zapper, 2 Sorcerer (Skarrier), 2 Golem de Guerra | +110 % | +75 % | 1378 | 5 min |
| 8 | 3 Devastador, 3 Basher, 3 Legioner, 2 Archevoker, 1 Missionary, 2 Undead Vindicator | +140 % | +90 % | 2030 | 10 min |
| 9 | 1 Golem of Last Resort, 3 Golem de Guerra, 2 Inquisitor (Illager Invasion), 2 Evocador, 2 Zapper, 4 Magehunter Vindicator | +170 % | +110 % | 2873 | 10 min |
| 10 | 2 Carnager, 2 Invoker, 1 Missionary, 3 Golem de Guerra, 2 Devastador, 2 Archevoker, 2 Evocador, 1 Illusioner | +200 % | +130 % | 6006 | 10 min |

**Premios del portal**

- **En cada oleada** (`raid_oleada.json`): 5–10 Esmeralda; 3 Manzana dorada
- **Al terminar** (`raid_final.json`): 26–33 Tótem de inmortalidad; 29–38 Manzana dorada; 5–10 Bloque de esmeralda; 4–8 Platinum Chunk; 10–13 Manzana dorada encantada
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 10 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Saqueador | 24 | 5 | 5× en la 1 | 1 Flecha, 0,5 Esmeralda |
| Archer | 24 | 5 | 3× en la 1 | 1 Flecha, 0,5 Esmeralda |
| Vindicador | 24 | 5 | 3× en la 2 | 0,5 Esmeralda |
| Skirmisher | 24 | 5 | 3× en la 2 | 0,5 Esmeralda |
| Savager | 16 | 3 | 2× en la 2 | nada |
| Basher | 32 | 3 | 2× en la 2, 3× en la 8 | 5 Pepita de hierro, 0,5 Esmeralda |
| Undead Pillager | 30 | 5 | 4× en la 3 | 1 Hueso, 0,1 Esmeralda, Rusty Key 2,0 % |
| Undead Vindicator | 30 | 5 | 3× en la 3, 2× en la 8 | 1 Hueso, 0,1 Esmeralda, Rusty Key 2,0 % |
| Provoker | 24 | 2 | 2× en la 3 | 1 Flecha, 0,5 Esmeralda |
| Marauder | 24 | 2 | 2× en la 3 | 0,5 Esmeralda |
| Bruja | 26 | 2 | 2× en la 4 | 0,5 Palo, 0,5 Esmeralda, 0,2 Polvo de piedra luminosa, 0,2 Azúcar, 0,2 Polvo de redstone, 0,2 Ojo de araña, 0,2 Frasco de cristal, 0,2 Pólvora |
| Alchemist | 24 | 2 | 2× en la 4 | 1 Pólvora, 1 Frasco de cristal, 0,5 Esmeralda |
| Firecaller | 32 | 2 | 2× en la 4 | 2 Carga ígnea, 0,5 Esmeralda |
| Incinerator | 30 | 3 | 2× en la 4 | nada |
| Rager | 15 | 2 | 3× en la 4 | nada |
| Inquisitor (Raided) | 20 | 2 | 2× en la 5 | nada |
| Inquisitor (Illager Invasion) | 80 | 10 | 2× en la 5, 2× en la 9 | 1,5 Lingote de hierro, 1 Cuero, 0,5 Esmeralda, 0,5 Platinum Chunk |
| Legioner | 40 | 6,5 | 4× en la 5, 3× en la 8 | 0,5 Esmeralda |
| Devastador | 100 | 12 | 2× en la 5, 3× en la 8, 2× en la 10 | 1 Ravager Horn |
| Golem de Guerra | 120 | 12 | 1× en la 5, 2× en la 7, 3× en la 9, 3× en la 10 | nada |
| Sorcerer (Illager Invasion) | 32 | 2 | 2× en la 6 | 1 Libro, 0,5 Esmeralda, 0,4 Unusual Dust |
| Archivist | 24 | 2 | 2× en la 6 | 1 Papel, 0,5 Esmeralda, 0,5 Libro |
| Necromancer (Illager Invasion) | 32 | 2 | 1× en la 6 | 0,5 Esmeralda, Calavera de esqueleto 2,5 %, Cabeza de zombi 2,5 % |
| Necromancer (Raided) | 20 | 2 | 2× en la 6 | nada |
| Electromancer | 22 | 2 | 2× en la 6 | nada |
| Undead Evoker | 30 | – | 2× en la 6 | 1 Hueso, 0,1 Esmeralda, Rusty Key 2,0 % |
| Iceologer | 24 | – | 1× en la 6 | 1 Totem of Freezing, 1 Hielo azul, 0,5 Esmeralda |
| Illusioner | 24 | – | 1× en la 7, 1× en la 10 | 1 Totem of Illusion, 1 Flecha, 0,5 Esmeralda |
| Ilusionista | 32 | 5 | 1× en la 7 | nada |
| Evocador | 24 | 2 | 2× en la 7, 2× en la 9, 2× en la 10 | nada (quitado) |
| Magehunter Vindicator | 24 | 5 | 3× en la 7, 4× en la 9 | nada |
| Zapper | 100 | 7 | 2× en la 7, 2× en la 9 | 1 Zapper Staff |
| Sorcerer (Skarrier) | 20 | 2 | 2× en la 7 | nada |
| Archevoker | 60 | 3 | 2× en la 8, 2× en la 10 | nada (quitado) |
| Missionary | 150 | 9 | 1× en la 8, 1× en la 10 | 7,7 Piece of Dark Metal, 2,5 Ethereal Spirit, 0,3 Charm of Strength, 0,3 Charm of Resistance, 0,3 Charm of Stealth, 0,3 Charm of Endurance, 0,2 Charm of Fury, 0,1 Orb of the Summoner, 0,1 Pile of Dark Metal, Missionary Hat 3,4 % |
| Golem of Last Resort | 200 | 15 | 1× en la 9 | 1 Handcannon |
| Carnager | 300 | 15 | 2× en la 10 | nada |
| Invoker | 250 | 8 | 2× en la 10 | 4 Esmeralda, 1 Primal Essence |

**Total esperado del portal entero** (premios + mobs, media): 108,1 Esmeralda, 63,5 Manzana dorada, 29,5 Tótem de inmortalidad, 25 Pepita de hierro, 15,5 Piece of Dark Metal, 12 Flecha, 11,5 Manzana dorada encantada, 11 Hueso, 8 Platinum Chunk, 7,5 Bloque de esmeralda, 7 Ravager Horn, 6 Lingote de hierro, 5 Ethereal Spirit, 4 Carga ígnea, 4 Cuero, 4 Zapper Staff, 3 Libro, 2,5 Frasco de cristal, 2,5 Pólvora, 2 Papel, 2 Totem of Illusion, 2 Primal Essence, 1 Palo, 1 Totem of Freezing, 1 Hielo azul, 1 Handcannon, 0,8 Unusual Dust, 0,6 Charm of Strength, 0,6 Charm of Resistance, 0,6 Charm of Stealth, 0,6 Charm of Endurance, 0,5 Polvo de piedra luminosa, 0,5 Azúcar, 0,5 Polvo de redstone, 0,5 Ojo de araña, 0,4 Charm of Fury, 0,3 Orb of the Summoner, 0,2 Rusty Key, 0,2 Pile of Dark Metal, 0,1 Missionary Hat.

- Es la excepción a las reglas: lleva minijefes y da premios muy fuertes. Pensada para un grupo con el mejor equipo.
- Evoker y Archevoker no sueltan su botín propio: así los tótems quedan siempre en 26–33.
- **Golem de Guerra:** es el Stone Golem de Skarrier con 120 de vida y 12 de daño antes de las subidas. Es pacífico de por sí; `gateways_agresivos.js` le da el ataque y evita que se domestique.
- **No acercarse a menos de 12 bloques si no se va preparado:** se abre al llegar. El Carnager y el Golem of Last Resort pueden romper bloques, y si no hay sitio para que salgan los enemigos, el portal falla.
- Fuera: Raid Blimp y Raid Drill de Raids Enhanced, porque son vehículos.

### Gran Enjambre (`enjambre`)

**Dificultad 10/10** · 68 enemigos · 11952 de vida en total

**Oleadas**

| # | Vienen | Vida extra | Daño extra | Vida de la oleada | Tiempo |
|---|---|---|---|---|---|
| 1 | 6 Centipede Stalker, 4 Spider Funnel | – | – | 460 | 5 min |
| 2 | 5 Ant Arsonist Soldier, 3 Spider Recluse | +15 % | +10 % | 747 | 5 min |
| 3 | 4 Spider Goliath, 4 Spider Funnel | +30 % | +15 % | 858 | 5 min |
| 4 | 4 Spider Lunger, 3 Spider Ambusher | +40 % | +25 % | 1344 | 5 min |
| 5 | 4 Mantis Mutilator, 2 Spider Entangler | +50 % | +30 % | 1095 | 5 min |
| 6 | 4 Spider Goliath, 2 Spider Snatcher, 4 Centipede Stalker | +60 % | +40 % | 1760 | 5 min |
| 7 | 4 Spider Ambusher, 3 Mantis Mutilator, 3 Spider Lunger | +75 % | +50 % | 2258 | 10 min |
| 8 | 2 Centipede Evictor, 2 Spider Snatcher, 2 Mantis Mutilator, 3 Spider Goliath | +100 % | +60 % | 3430 | 10 min |

**Premios del portal**

- **En cada oleada** (`enjambre_oleada.json`): 3 Manzana dorada; 3–6 Chitin
- **Al terminar** (`enjambre_final.json`): 18–24 Tótem de inmortalidad; 16–24 Manzana dorada; 4–6 Abyssal Crystal Shard; 4–6 Fire Opal Shard; 4–6 Void Geode Shard; 1–2 Mantle Of Vitality; 1–2 Giant Spinneret; 6–10 Scorch Charge; 25 %: 1 Heavy Chitin; 20 %: 1 Tectonic Tunneler; 10–14 Diamante; 20–35 Frasco con experiencia; 2–3 Fragmentos de netherita; 10–13 Manzana dorada encantada
- **Al terminar:** 5 [pergaminos de magia](#pergaminos-de-magia) al azar
- **Al terminar:** 10 %: un [arma legendaria](#arma-legendaria)

**Mobs y lo que suelta cada uno**

| Mob | Vida base | Golpe base | Oleadas | Suelta cada uno (media) |
|---|---|---|---|---|
| Centipede Stalker | 50 | 4 | 6× en la 1, 4× en la 6 | 1 Necrotic Fang |
| Spider Funnel | 40 | 5 | 4× en la 1, 4× en la 3 | 1 Necrotic Fang |
| Ant Arsonist Soldier | 100 | 10 | 5× en la 2 | nada |
| Spider Recluse | 50 | 6 | 3× en la 2 | 1 Hilo |
| Spider Goliath | 125 | 9 | 4× en la 3, 4× en la 6, 3× en la 8 | 1 Mangled Spider Flesh |
| Spider Lunger | 150 | 8 | 4× en la 4, 3× en la 7 | 1 Spider Supplement |
| Spider Ambusher | 120 | 10 | 3× en la 4, 4× en la 7 | 1,5 Telaraña |
| Mantis Mutilator | 120 | 15 | 4× en la 5, 3× en la 7, 2× en la 8 | nada (quitado) |
| Spider Entangler | 125 | 7 | 2× en la 5 | nada (quitado) |
| Spider Snatcher | 200 | 14 | 2× en la 6, 2× en la 8 | nada (quitado) |
| Centipede Evictor | 350 | 15 | 2× en la 8 | nada (quitado) |

**Total esperado del portal entero** (premios + mobs, media): 44 Manzana dorada, 36 Chitin, 27,5 Frasco con experiencia, 21 Tótem de inmortalidad, 18 Necrotic Fang, 12 Diamante, 11,5 Manzana dorada encantada, 11 Mangled Spider Flesh, 10,5 Telaraña, 8 Scorch Charge, 7 Spider Supplement, 5 Abyssal Crystal Shard, 5 Fire Opal Shard, 5 Void Geode Shard, 3 Hilo, 2,5 Fragmentos de netherita, 1,5 Mantle Of Vitality, 1,5 Giant Spinneret, 0,2 Heavy Chitin, 0,2 Tectonic Tunneler.

## Mobs descartados

- **Jefes y minijefes:** Big Orc, Stalker de Deeper and Darker, Grave Construct, Cerberus, Giant, Lifestealer, Krampus, Maze Mother y Wildfire.
- **Demasiado fuertes:** Colossadon (800 de vida y golpes de 50–100), Clawdian (225 de vida y rompe bloques) y Scuttle (20 de armadura).
- **No funcionan bien en un portal:** Nightmare Stalker (huye y desaparece, y siempre suelta Nightmare Claw), Piglin Hunter (puede ignorar al jugador que lleva oro) y los peces de Aquamirae (necesitan agua).
- **Botín roto:** Cult of Azazel (su Guardian suelta restos de netherite).

## Portales de fábrica

Los 7 del mod (Slime, Blaze, Enderman, Arboleda Esmeralda, Noches del Overworld, Fortaleza Infernal y Blaze infinito) están **quitados**: ni receta ni portal. Se hace con `forge:false` en `data/gateways/`. Una perla de fábrica guardada de antes ya no funciona.

## Aparición natural

[`kubejs/server_scripts/portales_naturales.js`](../kubejs/server_scripts/portales_naturales.js). Solo en el Overworld y con los 24 portales del pack, incluida la raid. Es la única forma de encontrarlos: ninguno tiene receta.

- **Una tirada cada amanecer para todo el servidor:** 4 % el primer día y +4 % cada día sin portal (4, 8, 12, 16…). Al salir uno vuelve a 4 %. Espera media: unos 6 días de Minecraft.
- El día no cuenta si no hay nadie en supervivencia en el Overworld o si ya hay un portal esperando. Dormir sí cuenta como pasar de día.
- El chat avisa de qué portal es, su dificultad, los premios más importantes y las coordenadas, y una columna de partículas lo marca. Las oleadas empiezan cuando alguien se acerca.

| Ajuste (al principio del script) | Valor | Qué hace |
|---|---|---|
| `PROB_INICIAL` / `SUBIDA_DIARIA` | 4 / 4 | probabilidad inicial y subida diaria, en % |
| `DISTANCIA_MIN` / `DISTANCIA_MAX` | 90 / 120 | mínimo a **cualquier** jugador / máximo desde uno elegido al azar |
| `LEJOS_DE_CAMAS` | 90 | no sale con una cama a menos de estos bloques (bases y aldeas) |
| `DESNIVEL_MAX` | 3 | evita laderas; tampoco sale sobre agua o lava |
| `RADIO_ACTIVAR` | 12 | distancia a la que se abre |
| `DURACION` | 24000 | ticks que espera antes de irse (1 día, 20 min) |
| `SEGUNDOS_REINTENTO` | 30 | si no encuentra un buen sitio, vuelve a buscar |

Cuando sale un portal se elige uno de los 22 al azar (24 si hay alguien con el amuleto ARPHEX puesto), **todos con la misma probabilidad** y desde el primer día. La Gran Raid también puede salir al principio: el aviso dice que es 10/10 y, si nadie se acerca, se va al día siguiente.

### Portales de ArPhEx

La Plaga de Artrópodos (8/10) y el Gran Enjambre (10/10) respetan a quien no quiere ver esos bichos:

- **Cómo funciona el amuleto:**
  1. Se empieza **sin** el amuleto ARPHEX: sin él no aparecen bichos de ArPhEx.
  2. Se craftea: hilo arriba; ojo de araña fermentado, ojo de araña y ojo de araña fermentado en medio; lingote de oro abajo.
  3. Al ponérselo en el collar **ya no se puede quitar** ni se pierde al morir (solo se saca en creativo).
- Solo entran en el sorteo si hay alguien con el amuleto ARPHEX puesto, salen cerca de esa persona y solo quien lo lleva puede abrirlos. El chat avisa de que son de ArPhEx.
- Si quien lo lleva se va antes de que aparezca, se sortea otro portal.
- Un amigo sin amuleto que se acerque a un portal abierto **sí** verá los bichos: los del portal no pasan por el filtro (etiqueta `gate_arphex`).
- **Huir lo cierra:** estos bichos se borran si no hay ningún jugador a unos 60–100 bloques. Aquí eso cuenta como fallo (`allow_discarding: false`), para que nadie gane alejándose.
- No se pueden domesticar. Sin jefes (Tormentor, Matriarch, Voidlasher…) ni los que explotan o rompen bloques. El Centipede Evictor solo rompe hojas, cristal, telarañas y puertas a 3 bloques.
- Los fragmentos de jefe (Time Prism y Entropy Matrix) no salen. 4 fragmentos iguales hacen 1 cristal.

## Revisión de equilibrio (2026-12-20)

Para cada material de los 22 portales se miró cuánto sale por portal (premios + botín de los mobs) y qué se fabrica con él. Después se subió la dificultad y el loot de todos menos la raid, y se quitaron las recetas: sale uno cada 6 días de Minecraft de media, así que ya no se pueden repetir sin parar.

| Lo más fuerte que se puede fabricar | Portal | Qué lo frena |
|---|---|---|
| Herramientas de Orc Steel (casi diamante) | Horda Orca | **Corregido:** el portal no da Iron Scrap; solo las 6 que sueltan los orcos, y 59 % de 1–2 Orc Steel |
| Armadura de Resisteel | Portal de Piedra | 4–10 escamas por portal, para unos 7 lingotes; antes eran unas 18 |
| Armadura Nightmare | Noche del Caos | el peto pide 6 pieles y 2 lingotes: una o dos piezas por portal |
| Armadura de Dark Metal | Noche del Caos | pide además la pieza de netherite y su plantilla |
| Azure Sea Shield | Marea Abisal | 4 Lacrima: más o menos un escudo por portal |
| Astrape y Ceraunus | Marea Abisal | piden una esencia que el portal no da |
| Soul Elytra y Sonorous Staff | Eco del Sculk | piden un élitro o el Heart of the Deep, y un Soul Crystal |
| Totem of Freezing | Invierno Eterno | pide un Blank Totem, hecho con Semi-Living Flesh, que ningún portal da |
| Behemoth Blade, Infernal Crown | Bestias de Skarrier | 2–3 Magmadermis, al 45 % por portal |
| Death Totem | Noche del Caos | Ethereal Spirit al 65 % |
