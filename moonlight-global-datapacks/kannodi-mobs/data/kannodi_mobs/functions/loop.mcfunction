# Aplica la vida de Kannodi a los jefes nuevos (solo una vez por entidad, marcados con la tag kannodi_hp).
execute as @e[type=orcz:bigorcboss,tag=!kannodi_hp] run function kannodi_mobs:big_orc_boss
execute as @e[type=minecraft:ender_dragon,tag=!kannodi_hp] run function kannodi_mobs:ender_dragon
schedule function kannodi_mobs:loop 10t replace
