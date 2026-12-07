# Vida de los mobs y escalado por dificultad

Referencia de balance (2026-12-06). Vida en puntos (2 = 1 corazón); el jugador tiene **20** (+18 como máximo con el árbol de Combat).

**Fuente:** la vida base se leyó del bytecode de cada jar (`MAX_HEALTH` en el registro de atributos); los cambios de Kannodi están marcados. No se pudieron leer los mobs de `Jaden's Nether Expansion` y `From The Fog` (registran sus stats de otra forma).

## Cómo escala Majrusz's Progressive Difficulty

- **Fase por jugador** (`is_per_player_difficulty_enabled = true`): **Normal** al empezar → **Expert** al entrar en otra dimensión → **Master** al matar al Ender Dragon.
- Cada mob, **jefes incluidos**, recibe el bonus **al aparecer**, según la fase del **jugador más cercano** en esa dimensión. Los mobs que se cargan del disco no cambian: un mob que apareció en Normal sigue en Normal.
- **Vida:** +0 % / +15 % / +30 %. **Daño:** +0 % / +10 % / +20 %. **Aparición de mobs:** ×1 / ×1,1 / ×1,2 (`features.mobs_spawn_stronger` y `spawn_rate_increaser` en `config/majruszsdifficulty.json`; `excluded_mobs` vacío).
- La dificultad del mundo (Fácil/Normal/Difícil) no cambia la vida, solo el daño.

## Jefes (450 o más)

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Dead King | Iron's Spellbooks | **1000** | 1000 | 1150 | 1300 |  |
| Fire Boss | Iron's Spellbooks | **1000** | 1000 | 1150 | 1300 |  |
| Lord Pumpkinhead (montado) | Born in Chaos | **666** | 666 | 766 | 866 | Evento de Halloween. Fases: sin caballo 400 · descabezado 300 · cabeza 200 |
| Wither | Wither: Reincarnated | **600** | 600 | 690 | 780 | Configurable en `config/witherreincarnated/common.toml` |
| Warden | vanilla | **500** | 500 | 575 | 650 |  |
| Fairkeeper Boros | Dungeon Now Loading | **500** | 500 | 575 | 650 |  |
| Fairkeeper Ouros | Dungeon Now Loading | **500** | 500 | 575 | 650 |  |
| Ender Dragon | vanilla + Ender Trigon | **450** | 450 | 518 | 585 | **Kannodi:** 200 → 450 (datapack `kannodi-mobs`) |

## Jefes por debajo de 450

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Chaos Spawner | Dungeon Now Loading | **300** | 300 | 345 | 390 |  |
| Krampus | Born in Chaos | **250** | 250 | 288 | 325 | Raro (maldad / Navidad) — candidato a 450 |
| Invoker | Illager Invasion | **250** | 250 | 288 | 325 | Entra en raids (Kannodi) |
| Cerberus | Majrusz | **240** | 240 | 276 | 312 | Solo en Master |
| Giant | Majrusz | **200** | 200 | 230 | 260 |  |
| Stalker | Deeper and Darker | **200** | 200 | 230 | 260 |  |
| Big Orc Boss | Orcz | **200** | 200 | 230 | 260 | **Kannodi:** 65 → 200 (datapack `kannodi-mobs`) |
| Minijefe mayor de raid | Raids: Enhanced | **200** | 200 | 230 | 260 | Oleada 3+ (probablemente el Golem) |
| Sir Pumpkinhead | Born in Chaos | **160** | 160 | 184 | 208 | Sin caballo 120 · descabezado 70 |
| Missioner | Born in Chaos | **150** | 150 | 172 | 195 | Entra en raids |
| Tank | Majrusz | **140** | 140 | 161 | 182 | Desde Expert |
| Wildfire | Friends & Foes | **120** | 120 | 138 | 156 |  |
| Supreme Bonescaller | Born in Chaos | **120** | 120 | 138 | 156 | **Kannodi:** 65 → 120 · fase 2: 60 → 100 |
| Elder Guardian | vanilla | **80** | 80 | 92 | 104 |  |

## Minijefes y élites (50–110)

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Ravager | vanilla | **100** | 100 | 115 | 130 |  |
| Drill / Blimp | Raids: Enhanced | **100** | 100 | 115 | 130 | Oleadas 2 y 5+ |
| Dire Hound Leader | Born in Chaos | **100** | 100 | 115 | 130 |  |
| Lifestealer (y forma real) | Born in Chaos | **100** | 100 | 115 | 130 |  |
| Shriek Worm | Deeper and Darker | **100** | 100 | 115 | 130 |  |
| Ballista Golem | Dungeon Now Loading | **100** | 100 | 115 | 130 |  |
| Spawner Carrier | Dungeon Now Loading | **100** | 100 | 115 | 130 |  |
| Fallen Chaos Knight | Born in Chaos | **90** | 90 | 103 | 117 | **Kannodi:** 40 → 90, daño 5 → 8 |
| Mother Spider | Born in Chaos | **90** | 90 | 103 | 117 |  |
| Pumpkin Bruiser | Born in Chaos | **90** | 90 | 103 | 117 |  |
| Infernal Spirit | Born in Chaos | **90** | 90 | 103 | 117 |  |
| Glutton Fish | Born in Chaos | **90** | 90 | 103 | 117 |  |
| Inquisitor | Illager Invasion | **80** | 80 | 92 | 104 |  |
| Enderman de las islas del End | Enderman Overhaul | **80** | 80 | 92 | 104 |  |
| Nightmare Stalker | Born in Chaos | **70** | 70 | 80 | 91 | Se fortalece con la edad del mundo |
| Pumpkin Spirit | Born in Chaos | **66** | 66 | 76 | 86 |  |
| Pumpkinhead | Born in Chaos | **65** | 65 | 75 | 84 |  |
| Magos (Pyromancer, Cryomancer, Archevoker, Priest, Apothecarist, Cultist, Keeper) | Iron's Spellbooks | **60** | 60 | 69 | 78 |  |
| Zombie Bruiser | Born in Chaos | **60** | 60 | 69 | 78 |  |
| Zombie Clown | Born in Chaos | **35** | 35 | 40 | 46 | 60 en su variante que no desaparece |
| Behemoth | End's Phantasm | **60** | 60 | 69 | 78 |  |
| Forgotten | Quark | **60** | 60 | 69 | 78 |  |
| Mimic | Artifacts | **60** | 60 | 69 | 78 |  |
| Ice Spikes Enderman | Enderman Overhaul | **60** | 60 | 69 | 78 |  |
| Líderes orcos (Iron / Savage GroupLeader) | Orcz | **55** | 55 | 63 | 72 |  |
| Piglin Brute | vanilla | **50** | 50 | 57 | 65 |  |
| Skeleton Thrasher | Born in Chaos | **50** | 50 | 57 | 65 |  |
| Seared Spirit | Born in Chaos | **50** | 50 | 57 | 65 |  |
| Shattered | Deeper and Darker | **50** | 50 | 57 | 65 |  |
| Scuttle | Dungeon Now Loading | **50** | 50 | 57 | 65 |  |
| Ice Spider | Iron's Spellbooks | **50** | 50 | 57 | 65 |  |

## Comunes — Born in Chaos

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Swarmer | Born in Chaos | **40** | 40 | 46 | 52 |  |
| Dark Vortex | Born in Chaos | **35** | 35 | 40 | 46 |  |
| Scarlet Persecutor | Born in Chaos | **35** | 35 | 40 | 46 |  |
| Señor Pumpkin | Born in Chaos | **35** | 35 | 40 | 46 |  |
| Spirit Guide | Born in Chaos | **32** | 32 | 37 | 42 |  |
| Barrel Zombie | Born in Chaos | **30** | 30 | 34 | 39 |  |
| Door Knight | Born in Chaos | **30** | 30 | 34 | 39 |  |
| Krampus Henchman | Born in Chaos | **30** | 30 | 34 | 39 | Te hace soltar ítems |
| Mrs Pumpkin | Born in Chaos | **30** | 30 | 34 | 39 |  |
| Decaying Zombie | Born in Chaos | **25** | 25 | 29 | 32 | 30 en su variante que no desaparece |
| Bonescaller | Born in Chaos | **25** | 25 | 29 | 32 |  |
| Skeleton Demoman | Born in Chaos | **25** | 25 | 29 | 32 |  |
| Zombie Fisherman / Lumberjack | Born in Chaos | **25** | 25 | 29 | 32 |  |
| Thornshell Crab | Born in Chaos | **25** | 25 | 29 | 32 |  |
| Restless Spirit | Born in Chaos | **24** | 24 | 28 | 31 |  |
| Bloody Gadfly | Born in Chaos | **20** | 20 | 23 | 26 |  |
| Bone Imp | Born in Chaos | **20** | 20 | 23 | 26 |  |
| Phantom Creeper | Born in Chaos | **20** | 20 | 23 | 26 |  |
| Pumpkin Dunce | Born in Chaos | **20** | 20 | 23 | 26 |  |
| Siamese Skeletons | Born in Chaos | **20** | 20 | 23 | 26 | Se parte en 2 mitades de 10 |
| Dread Hound | Born in Chaos | **17** | 17 | 20 | 22 |  |
| Decrepit Skeleton | Born in Chaos | **15** | 15 | 17 | 20 |  |
| Firelight | Born in Chaos | **15** | 15 | 17 | 20 |  |
| Spirit of Chaos | Born in Chaos | **15** | 15 | 17 | 20 |  |
| Diamond Thermite | Born in Chaos | **14** | 14 | 16 | 18 | Sale de los diamantes infestados |
| Corpse Fish | Born in Chaos | **12** | 12 | 14 | 16 |  |
| Mr Pumpkin | Born in Chaos | **12** | 12 | 14 | 16 |  |
| Baby Skeleton / Baby Spider | Born in Chaos | **10** | 10 | 12 | 13 |  |
| Corpse Fly | Born in Chaos | **10** | 10 | 12 | 13 |  |
| Maggot | Born in Chaos | **6** | 6 | 7 | 8 |  |

## Comunes — illagers y raids

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Illusioner | Friends & Foes | **24** | 24 | 28 | 31 |  |
| Iceologer | Friends & Foes | **24** | 24 | 28 | 31 |  |
| Otros illagers (Basher, Provoker, Sorcerer, Marauder, Firecaller…) | Illager Invasion | **24** | 24 | 28 | 31 | Entre 14 y 32 según el illager |
| Incinerator | Raided | **30** | 30 | 34 | 39 |  |
| Electromancer | Raided | **22** | 22 | 25 | 29 |  |
| Inquisitor | Raided | **20** | 20 | 23 | 26 | Distinto del de Illager Invasion |
| Necromancer | Raided | **20** | 20 | 23 | 26 |  |
| Savager | Raided | **16** | 16 | 18 | 21 |  |
| Vindicator / Evoker / Pillager | vanilla | **24** | 24 | 28 | 31 |  |
| Witch | vanilla | **26** | 26 | 30 | 34 |  |
| Vex | vanilla | **14** | 14 | 16 | 18 |  |

## Comunes — Orcz

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Weird Orc Savage | Orcz | **30** | 30 | 34 | 39 |  |
| Necro Weirdboi Orc | Orcz | **25** | 25 | 29 | 32 |  |
| Orcos con escudo / maza / espada | Orcz | **20** | 20 | 23 | 26 |  |
| Goblin Weirdboi | Orcz | **18** | 18 | 21 | 23 |  |
| Goblin bomber | Orcz | **20** | 20 | 23 | 26 |  |
| Goblins, orcos salvajes básicos, Banner Man | Orcz | **10** | 10 | 12 | 13 |  |
| Squig | Orcz | **5** | 5 | 6 | 6 | Spectre Squig 10 |

## Comunes — otros mods

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Endermans por bioma | Enderman Overhaul | **40** | 40 | 46 | 52 | Entre 20 (Flower Fields) y 60; el del End 40 |
| Barnacle | Friends & Foes | **40** | 40 | 46 | 52 |  |
| Sculk Centipede | Deeper and Darker | **20** | 20 | 23 | 26 |  |
| Sludge | Deeper and Darker | **16** | 16 | 18 | 21 |  |
| Sculk Snapper | Deeper and Darker | **12** | 12 | 14 | 16 | 16 domesticado |
| Garhold / Broken Garhold | Dungeon Now Loading | **35** | 35 | 40 | 46 |  |
| Hollow | Dungeon Now Loading | **10** | 10 | 12 | 13 |  |
| Ice Cube | YUNG's Cave Biomes | **32** | 32 | 37 | 42 |  |
| Cursed Armor | Majrusz | **30** | 30 | 34 | 39 |  |
| Creeperling | Majrusz | **6** | 6 | 7 | 8 | Sale al explotar un creeper |
| Wraith | Quark | **20** | 20 | 23 | 26 |  |
| Necromancer | Iron's Spellbooks | **25** | 25 | 29 | 32 |  |
| Polyppie / Crystie | End's Phantasm | **16** | 16 | 18 | 21 | Crystie 12 |
| Glare | Friends & Foes | **10** | 10 | 12 | 13 | Pasivo |

## Comunes — vanilla

| Mob | Mod | Base | Normal | Expert (+15 %) | Master (+30 %) | Nota |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Enderman | vanilla | **40** | 40 | 46 | 52 |  |
| Hoglin / Zoglin | vanilla | **40** | 40 | 46 | 52 |  |
| Guardian / Shulker | vanilla | **30** | 30 | 34 | 39 |  |
| Zombi, Husk, Drowned, Zombified Piglin | vanilla | **20** | 20 | 23 | 26 |  |
| Esqueleto, Stray, Wither Skeleton | vanilla | **20** | 20 | 23 | 26 |  |
| Creeper, Blaze, Phantom | vanilla | **20** | 20 | 23 | 26 |  |
| Piglin | vanilla | **16** | 16 | 18 | 21 |  |
| Araña | vanilla | **16** | 16 | 18 | 21 | Cave Spider 12 |
| Slime / Magma Cube grande | vanilla | **16** | 16 | 18 | 21 |  |
| Ghast | vanilla | **10** | 10 | 12 | 13 |  |
| Silverfish / Endermite | vanilla | **8** | 8 | 9 | 10 |  |
