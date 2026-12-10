// Nerf de picado y excavado para Vanilla+ Tools: velocidad -40 % (x0.6).
// Se aplica al evento de Forge PlayerEvent.BreakSpeed solo cuando la
// herramienta en la mano pertenece a vanillaplustools.
// Lado servidor: el servidor valida la velocidad real de picado.
// El mismo cálculo va en client_scripts para que la animación coincida.

const VPT_SPEED_MULTIPLIER = 0.6

ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerEvent$BreakSpeed', event => {
    const held = event.entity.mainHandItem
    if (!held.isEmpty() && held.id.startsWith('vanillaplustools:')) {
        event.setNewSpeed(event.getNewSpeed() * VPT_SPEED_MULTIPLIER)
    }
})
