// From The Fog: config del modpack (Minecraft 1.20.1 Forge / KubeJS 2001.6.5).
// FTF guarda su config por mundo en el scoreboard `ftf.configOptions`.
// Este script la fija en todos los mundos para que el comportamiento sea del pack,
// no de un mundo suelto. Se reaplica al cargar el servidor y al entrar un jugador.

const FTF_CONFIG = {
    // Apariciones y sustos
    creepingConfig: 1,
    stalkingConfig: 1,
    sightingChanceConfig: 2,
    sightingSenseConfig: 1,
    jumpscareConfig: 1,
    spotNoiseConfig: 1,
    glowingEyesConfig: 1,
    fearfulFootstepsConfig: 1,
    windowWatcherConfig: 1,
    nightmareMechanicConfig: 1,
    lurkingConfig: 1,
    herobrineSkinConfig: 1,
    dayDelayConfig: 3,
    creepingVanishingDelayConfig: 0,
    stalkingVanishingDelayConfig: 0,
    nameTagConfig: 0,
    randomizeSkinsConfig: 0,
    randomizeCustomSkinsConfig: 0,
    lurkingLanguageConfig: 0,

    // Antorchas: se conserva el evento que las rompe
    poofingTorchesConfig: 1,

    // Sin eventos que alteren la base o el entorno
    ghostDoorConfig: 0,
    ghostMineConfig: 0,
    burningBaseConfig: 0,
    dreadfulDonationConfig: 0,
    crimsonCurseConfig: 0,
    noSleepConfig: 0,
    chilledCandlesConfig: 0,
    sinisterSignsConfig: 0,
    OGshrineMechanicConfig: 0,
    rekindlingShrineConfig: 0,
    shrineSupriseConfig: 0,

    // Sin cambios extra
    crashConfig: 0,
    advancementsConfig: 0,
    hittingThatGriddyConfig: 0,
    autoConfig: 0
};

function aplicarConfigFTF(server) {
    server.runCommandSilent("scoreboard objectives add ftf.configOptions dummy");
    Object.keys(FTF_CONFIG).forEach(function (clave) {
        server.runCommandSilent(
            "scoreboard players set " + clave + " ftf.configOptions " + FTF_CONFIG[clave]
        );
    });
}

ServerEvents.loaded(event => {
    aplicarConfigFTF(event.server);
});

PlayerEvents.loggedIn(event => {
    aplicarConfigFTF(event.server);
});
