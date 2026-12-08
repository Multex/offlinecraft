// Mensajes de muerte aleatorios para jugadores (KubeJS 2001.6.5 / Minecraft 1.20.1 Forge).
// Death Finder se queda solo con mascotas (player_deaths = false en config/deathfinder-server.toml).
// Placeholders: {jugador} = nombre del jugador, {coordenadas} = X Y Z.
// Público: la frase sin coordenadas. Privado: las coordenadas solo las ve el jugador que murió.
// KubeJS en esta build no expone PlayerEvents.died; se usa EntityEvents.death y la API Java de Minecraft.

const FRASES_MUERTE = [
    "{jugador} murio",
    "falleció {jugador}",
    "Papearon a {jugador}",
    "descansa en paz {jugador}",
    "F {jugador}",
    ":'v {jugador}",
    "siempre seras un insano {jugador}"
];

const ServerPlayer = Java.loadClass("net.minecraft.server.level.ServerPlayer");
const Component = Java.loadClass("net.minecraft.network.chat.Component");

EntityEvents.death(event => {
    const jugador = event.entity;
    if (!(jugador instanceof ServerPlayer)) {
        return;
    }
    const frase = FRASES_MUERTE[Math.floor(Math.random() * FRASES_MUERTE.length)];
    const nombre = jugador.getName().getString();
    const coordenadas = Math.round(jugador.getX()) + " " + Math.round(jugador.getY()) + " " + Math.round(jugador.getZ());

    // Mensaje público para todos: la cita junto al nombre, sin coordenadas.
    const publico = frase.replace("{jugador}", nombre);
    jugador.getServer().getPlayerList().broadcastSystemMessage(Component.literal(publico), false);

    // Mensaje privado: solo al jugador que murió.
    jugador.sendSystemMessage(Component.literal("Coordenadas de tu muerte: " + coordenadas));
});
