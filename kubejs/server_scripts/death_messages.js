// Mensajes de muerte personalizados para jugadores (KubeJS 2001.6.5 / Minecraft 1.20.1 Forge).
// Son raros: solo salen en PROBABILIDAD_FRASE de las muertes, además del mensaje normal
// (el script activa showDeathMessages al cargar el mundo).
// El mensaje normal lo envía Death Finder, que anula el de Minecraft: necesita player_deaths = true
// en config/deathfinder-server.toml. También avisa de las mascotas.
// Placeholders: {jugador} = nombre del jugador.
// Público: la frase (a veces), sin coordenadas. Privado: las coordenadas solo las ve el jugador que murió.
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

const PROBABILIDAD_FRASE = 0.05; // 0.05 = 5 %, 1 de cada 20 muertes

const ServerPlayer = Java.loadClass("net.minecraft.server.level.ServerPlayer");
const FakePlayer = Java.loadClass("net.minecraftforge.common.util.FakePlayer");
const Component = Java.loadClass("net.minecraft.network.chat.Component");

ServerEvents.loaded(event => {
    event.server.runCommandSilent("gamerule showDeathMessages true");
});

EntityEvents.death(event => {
    const jugador = event.entity;
    if (!(jugador instanceof ServerPlayer) || jugador instanceof FakePlayer) {
        return;
    }
    const coordenadas = Math.round(jugador.getX()) + " " + Math.round(jugador.getY()) + " " + Math.round(jugador.getZ());

    // Mensaje público para todos, pocas veces: la frase con el nombre, sin coordenadas.
    if (Math.random() < PROBABILIDAD_FRASE) {
        let frase = FRASES_MUERTE[Math.floor(Math.random() * FRASES_MUERTE.length)];
        let publico = frase.replace("{jugador}", jugador.getName().getString());
        jugador.getServer().getPlayerList().broadcastSystemMessage(Component.literal(publico), false);
    }

    // Mensaje privado: solo al jugador que murió.
    jugador.sendSystemMessage(Component.literal("Coordenadas de tu muerte: " + coordenadas));
});
