# Big Orc Boss (Orcz): 65 -> 200 de vida base.
# Se cambia la base, asi el bonus de Majrusz (+15 % Expert / +30 % Master) se sigue aplicando encima.
attribute @s minecraft:generic.max_health base set 200
# Rellenar la vida: el juego la recorta al maximo real.
data modify entity @s Health set value 1024.0f
tag @s add kannodi_hp
