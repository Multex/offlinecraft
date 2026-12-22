# Mensajes de muerte aleatorios (KubeJS)

Al morir sale siempre el mensaje normal de Minecraft; **KubeJS** ([`kubejs/server_scripts/death_messages.js`](../kubejs/server_scripts/death_messages.js)) añade en el 5 % de las muertes una frase aleatoria y envía siempre las coordenadas en privado al jugador que murió. El mensaje normal lo envía Death Finder, que anula el de Minecraft: necesita `player_deaths = true` en [`config/deathfinder-server.toml`](../config/deathfinder-server.toml). También avisa de las mascotas.

## Qué se añadió
- `mods/kubejs.pw.toml` (KubeJS `2001.6.5-build.26`, forge, both)
- `mods/rhino.pw.toml` (Rhino `2001.2.3-build.10`, dependencia obligatoria de KubeJS)
- `kubejs/server_scripts/death_messages.js` (el script)

Dependencias comprobadas en el `mods.toml` del jar: `forge [47.1.0,)`, `rhino [2001.2.2-build.1,)`, `architectury [9.1.12,)` (pack: 9.2.14 ✅). JEI y REI son opcionales.

## Cómo cambiar las frases
1. Edita `FRASES_MUERTE` en `kubejs/server_scripts/death_messages.js`.
2. Usa `{jugador}` (nombre) en la frase. No pongas `{coordenadas}`: las coordenadas se envían aparte, solo al jugador que murió.
3. Reinicia el servidor/mundo (los scripts de servidor se cargan al arrancar). Con `/reload` de KubeJS también suele valer, pero no lo hemos probado.

Al morir sale siempre el mensaje normal de Minecraft. Solo en el **5 %** de las muertes (`PROBABILIDAD_FRASE = 0.05`) sale además una frase al azar con el nombre. El jugador que murió recibe siempre sus coordenadas en privado.

## Cómo probarlo
1. Arranca el mundo y comprueba en `logs/latest.log` que aparece `KubeJS` sin errores de script (`[kubejs]`).
2. Muere con un personaje de prueba (`/kill @s`): todos ven el mensaje normal de Minecraft, y el que murió recibe "Coordenadas de tu muerte: X Y Z". Para ver una frase, sube `PROBABILIDAD_FRASE` a `1` un momento.
3. Si no sale la causa de la muerte, revisa que `player_deaths` siga en `true`.
4. Las mascotas siguen usando el mensaje de Death Finder; prueba matando un lobo/gato tuyo.

## Limitaciones
- Carga verificada en Forge 47.4.28 (0 errores); el script usa `broadcastSystemMessage` y `getName().getString()`. Probado en un jugador el 2026-12-21 (caída y zombi): sale la causa en el chat y en la pantalla de muerte. Falta probarlo en multijugador.
- El script pone `showDeathMessages` en `true` cada vez que carga el mundo, así que cambiarlo a mano no dura.
- Los mensajes se envían a todo el servidor en el chat del sistema; no van en el chat de muerte de vanilla.
