// Mobs de los portales de Gateways que deben atacar siempre.
// Los Endermans olvidan a su objetivo (de día, o si no los miras). Cada segundo,
// los mobs vivos con la etiqueta "gate_agresivo" vuelven a atacar al jugador más
// cercano en 80 bloques (no a los que están en creativo o espectador).
// A los Endermans se les quitan además dos reglas: quedarse quietos mientras los miras
// y teletransportarse lejos al mirarlos de cerca (parecían pasivos hasta pegarles).
// El Cave Enderman, además, huye del sol y se daña con él: en los portales ya no.
// La etiqueta se pone en el portal: "nbt": {"Tags": ["gate_agresivo"]}, en
// moonlight-global-datapacks/kannodi-gateways. Los mobs normales no cambian.
// "gate_golem" es para el Stone Golem de Skarrier en la raid: es pacífico de por sí,
// así que aquí se le da un ataque cuerpo a cuerpo y se impide domesticarlo.
// "gate_arphex" (mobs de ArPhEx): tampoco se pueden domesticar.

const GATE_AGRESIVO_TAG = 'gate_agresivo'
const GATE_GOLEM_TAG = 'gate_golem'
const GATE_AGRESIVO_RADIO = 80
const GateAgresivoMob = Java.loadClass('net.minecraft.world.entity.Mob')
const GateAgresivoEnderMan = Java.loadClass('net.minecraft.world.entity.monster.EnderMan')
const GateAgresivoMelee = Java.loadClass('net.minecraft.world.entity.ai.goal.MeleeAttackGoal')
const GateAgresivoSelector = Java.loadClass('net.minecraft.world.entity.EntitySelector')

let gateAgresivoMobs = []
let gateAgresivoCaves = []
let gateAgresivoTicks = 0

// El texto de cada regla (goal) es el nombre de su clase.
function gateAgresivoQuitarReglas(enderman) {
    enderman.goalSelector.removeAllGoals(goal => /FreezeWhenLookedAt|RestrictSunGoal|FleeSunGoal/.test(String(goal)))
    enderman.targetSelector.removeAllGoals(goal => String(goal).indexOf('LookForPlayer') >= 0)
}

// El Cave Enderman mira cada 20 ticks si le da la luz, y entonces se daña y se
// teletransporta. Saltándole ese tick, en los portales no lo hace nunca.
function gateAgresivoSinSol(cave) {
    if (cave.isRemoved() || !cave.isAlive()) return
    // age es el nombre de tickCount en KubeJS
    if ((cave.age + 1) % 20 == 0) cave.age = cave.age + 1
}

function gateAgresivoAtacar(mob) {
    let player = mob.getLevel().getNearestPlayer(mob.getX(), mob.getY(), mob.getZ(), GATE_AGRESIVO_RADIO, GateAgresivoSelector.NO_CREATIVE_OR_SPECTATOR)
    if (player == null) return
    // A los Endermans y al Behemoth se les repite siempre: así no se calman con el tiempo
    // (los Endermans de día; el Behemoth se vuelve a dormir).
    if (mob instanceof GateAgresivoEnderMan || String(mob.getEncodeId()) == 'phantasm:behemoth' || mob.getTarget() != player) mob.setTarget(player)
}

ForgeEvents.onEvent('net.minecraftforge.event.entity.EntityJoinLevelEvent', event => {
    if (event.getLevel().isClientSide()) return
    const entity = event.getEntity()
    if (!(entity instanceof GateAgresivoMob) || !entity.getTags().contains(GATE_AGRESIVO_TAG)) return
    if (gateAgresivoMobs.indexOf(entity) !== -1) return // misma instancia reentrando: no duplicar reglas
    if (entity.getTags().contains(GATE_GOLEM_TAG)) entity.goalSelector.addGoal(0, new GateAgresivoMelee(entity, 1.3, true))
    if (entity instanceof GateAgresivoEnderMan) gateAgresivoQuitarReglas(entity)
    if (String(entity.getEncodeId()) == 'endermanoverhaul:cave_enderman') gateAgresivoCaves.push(entity)
    gateAgresivoMobs.push(entity)
})

ForgeEvents.onEvent('net.minecraftforge.event.TickEvent$ServerTickEvent', event => {
    if (gateAgresivoCaves.length > 0 && String(event.phase) == 'START') gateAgresivoCaves.forEach(gateAgresivoSinSol)
    if (gateAgresivoMobs.length == 0 || String(event.phase) != 'END' || ++gateAgresivoTicks % 20 != 0) return
    gateAgresivoMobs = gateAgresivoMobs.filter(mob => !mob.isRemoved() && mob.isAlive())
    gateAgresivoCaves = gateAgresivoCaves.filter(mob => !mob.isRemoved() && mob.isAlive())
    gateAgresivoMobs.forEach(gateAgresivoAtacar)
})

ForgeEvents.onEvent('net.minecraftforge.event.server.ServerStoppedEvent', event => {
    gateAgresivoMobs = []
    gateAgresivoCaves = []
    gateAgresivoTicks = 0
})

ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerInteractEvent$EntityInteract', event => {
    if (event.getLevel().isClientSide()) return
    const tags = event.getTarget().getTags()
    if (tags.contains(GATE_GOLEM_TAG) || tags.contains('gate_arphex')) event.setCanceled(true)
})
