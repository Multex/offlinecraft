// Nerf de picado y excavado para Vanilla+ Tools: velocidad -40 % (x0.6).
// Registrado una sola vez en startup_scripts con ForgeEvents para evitar
// duplicacion en SP/LAN, acumulacion en /reload y errores de RuntimeDistCleaner.

const VPT_SPEED_MULTIPLIER = 0.6
const ForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')

ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerEvent$BreakSpeed', event => {
    const held = event.getEntity().getMainHandItem()
    if (!held.isEmpty() && String(ForgeRegistries.ITEMS.getKey(held.getItem())).startsWith('vanillaplustools:')) {
        event.setNewSpeed(event.getNewSpeed() * VPT_SPEED_MULTIPLIER)
    }
})
