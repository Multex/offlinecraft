# Magia y clases RPG

Análisis del 2026-12-10 de los dos sistemas de magia del pack y de las clases RPG, con los ajustes aplicados. El detalle de cada cambio está en [bitacora-configs.md](bitacora-configs.md) y el resumen en [balanceo.md](balanceo.md).

## Dos sistemas de magia distintos

| | Iron's Spells 'n Spellbooks | Spell Engine (Wizards, Paladins & Priests) |
|---|---|---|
| Atributos | `irons_spellbooks:*` (Spell Power, Max Mana, 9 escuelas) | `spell_power:*` (Arcane, Fire, Frost, Healing, etc.) |
| Escuelas | Fire, Ice, Lightning, Holy, Ender, Blood, Evocation, Nature, Eldritch | Arcane, Fire, Frost, Healing (las que usan las clases del pack) |
| Fórmula de daño | Depende del **nivel del hechizo** × Spell Power × poder de la escuela | Valor del atributo (lo da sobre todo el bastón) × coeficiente del hechizo |
| Armadura del objetivo | **La reduce** (fórmula vanilla) | **La ignora** (tag `bypasses_armor`) |
| Base de todos los jugadores | Spell Power 1.0 | 5 % de probabilidad de crítico mágico y +50 % de daño crítico (`config/spell_power/attributes.json`) |

Un atributo de un sistema **no sirve** para el otro: el Fire de Iron's no sube los hechizos de Wizards, y viceversa. Las joyas de Jewelry solo sirven para Spell Engine.

### Fórmulas leídas del código

- **Iron's, Firebolt:** (12 + 1 por nivel) × multiplicador × 0.5. Nivel máximo 10.
- **Iron's, Fireball:** 5 + 5 × (nivel × multiplicador). Nivel máximo 5, 25 s de espera.
- **Wizards:** Fireball coeficiente 0.8 (1.5 s de carga, sin espera), Scorch 0.6, Meteor 1.0 (10 s de espera).

## Equipo

### Iron's Spells

Sets de armadura por escuela (Pyromancer, Cryomancer, Electromancer, Archevoker, Cultist, Priest, Shadowwalker, Plagued): cada pieza da +125 de maná, +10 % a su escuela y +5 % de Spell Power. Los sets Wizard y Netherite Battlemage dan +125 de maná y +5 % de Spell Power por pieza. No hay bonus de set: cada pieza suma por separado.

**Libro inicial:** al entrar por primera vez, cada jugador recibe el Libro de Hechizos de Hierro (6 espacios, vacío) ya equipado. Cualquier libro de Iron's Spells puesto en Curios se conserva al morir con sus hechizos; en el inventario normal cae.

Además: libros de hechizos (Curios), bastones (Pyrium, Graybeard, Ice, Rod o' Lightning, Blood), anillos y collares (solo botín), Upgrade Orbs en el Arcane Anvil y gemas de Apotheosis.

- La **armadura de mago** necesita 24 telas mágicas, unas 192 de Arcane Essence. Pasar a una escuela pide una runa por pieza.
- Los **Upgrade Orbs** necesitan mithril, que es raro.
- El **pyrium** solo sale del cofre `citadel_vault` de la Citadel (Nether). No se craftea ni lo sueltan mobs.
- **Iron's Jewelry no está disponible:** solo existe para 1.21.1 con NeoForge. Los datos de joyería que trae Iron's 1.20.1 no hacen nada.

### Wizards y las otras clases RPG

- Túnicas con lana y un material vanilla (lapis, perla de ender, polvo de blaze, fragmento de prismarina). Bastones con oro y materiales vanilla. La versión de netherite pide un lingote y una plantilla por pieza.
- **Ajustes del 2026-12-10:** bastones de netherite 7 → 9; túnicas de netherite +30 % → +40 % por pieza.
- Armas de clase de netherite: entre 11.3 y 11.8 de daño por segundo, frente a 12.8 de la espada vanilla. Lo compensan Better Combat, los hechizos y las armaduras.
- **Armaduras de clase (2026-12-10, sin el Arquero):** Crusader y Berserker con dureza 1 por pieza (2 en netherite); túnicas y Assassin con +1 de armadura en pechera y pantalón; sets básicos con +1 en la pechera.
- Arquero: el longbow de netherite hace 12 (el arco vanilla, unos 9), y el set Ranger suma +36 %.

### Jewelry

- Gemas (rubí, topacio, citrino, jade, zafiro, tanzanita) desde el bloque **Gem Vein**. Anillo: 1 gema y 3 lingotes de oro. Netherite en la mesa de herrería.
- Las joyas **únicas** solo salen de botín o de aldeanos joyeros.
- Todos los valores tienen un +5 % desde el 2026-12-08 (`config/jewelry/items_v8.json`).
- Pesca: 0.47 % de las capturas en aguas abiertas desde el 2026-12-10 (antes 0.94 %).
- El anillo de oro no da nada y el de cobre da +0.5 de armadura. Quedan como posibles buffs.

## Daño comparado (en corazones)

Objetivo sin armadura, salvo que se indique. Valores teóricos, antes del buff de Wizards del 2026-12-10.

| Ataque | Sin armadura | Netherite |
|---|---|---|
| Iron's Firebolt nv. 10, set Pyromancer | 8.8 ♥ | 3 ♥ |
| Iron's Firebolt, set + árboles completos | 16.4 ♥ | 7.5 ♥ |
| Iron's Fireball nv. 5, set + árboles | 41.5 ♥ | 34.9 ♥ |
| Wizards Fireball, todo (antes del buff) | 7.1 ♥ | 7.1 ♥ |
| Wizards Fireball, todo (después del buff) | ~10.5 ♥ | ~10.5 ♥ |

**Conclusión:** a mitad de partida los dos sistemas rinden parecido. En el juego tardío Iron's escala mucho más (nivel de hechizo, orbes, árboles), pero cuesta muchas más horas. Wizards es rápido de equipar, ignora la armadura y su Fireball no tiene espera. El buff de netherite de Wizards acerca su techo sin igualar el de Iron's.

## Árboles de habilidades de clase (Skill Tree RPGs)

| Clase | Atributo | Por nodo | Rama completa (4 nodos) |
|---|---|---|---|
| Arcano, Fuego, Escarcha | Su poder de Spell Power | +2 % | +8 % |
| Guerrero | Daño de ataque | +2 % | +8 % |
| Pícaro | Velocidad de ataque | +2 % | +8 % |
| Arquero | Daño del arco (`ranged_weapon:damage`) | +2 % | +8 % |
| Paladín | Healing Power | +0.4 | +1.6 |
| Sacerdote | Healing Power | +2.5 % | +10 % |

## Problemas conocidos

- **Critical Strike no está instalado.** Los nodos raíz de hacha, hacha doble, guja, martillo, maza y hoz solo dan `critical_strike:*`, así que **no dan nada**. El log lo confirma con `Failed to resolve EntityAttribute with id: critical_strike:chance`. Opciones: instalar [Critical Strike](https://modrinth.com/project/critical-strike) o cambiar esos nodos por +5 % de daño o de velocidad de ataque.
- **Combat Roll Recharge** (`combat_roll:recharge`) tampoco existe en esta versión.
- Pendiente de verificar en el juego: golpes reales de cada sistema contra un dummy (`dummmmmmy`).
