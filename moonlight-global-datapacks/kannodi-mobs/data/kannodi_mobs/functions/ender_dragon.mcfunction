# Ender Dragon: 200 -> 450 de vida base (criterio Kannodi: jefes >= 450). Ender Trigon cambia sus ataques, no su vida.
# Cada dragon nuevo (tambien los reinvocados) recibe la base una sola vez; el bonus de Majrusz se suma encima.
attribute @s minecraft:generic.max_health base set 450
data modify entity @s Health set value 1024.0f
tag @s add kannodi_hp
