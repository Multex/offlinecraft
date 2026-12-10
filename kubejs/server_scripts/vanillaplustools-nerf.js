// Nerf de picado y excavado para Vanilla+ Tools: velocidad -40 % (x0.6).
// Usa el bus de eventos de Forge directamente, porque el global ForgeEvents
// no existe en KubeJS 2001.6.5 (error en el log).
// Evento: PlayerEvent.BreakSpeed, solo con herramientas de vanillaplustools.

const VPT_SPEED_MULTIPLIER = 0.6
const MinecraftForge = Java.loadClass('net.minecraftforge.common.MinecraftForge')
const BreakSpeed = Java.loadClass('net.minecraftforge.event.entity.player.PlayerEvent$BreakSpeed')
const EventPriority = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
const ForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')

MinecraftForge.EVENT_BUS.addListener(EventPriority.NORMAL, false, BreakSpeed, event => {
    const held = event.getEntity().getMainHandItem()
    if (!held.isEmpty() && String(ForgeRegistries.ITEMS.getKey(held.getItem())).startsWith('vanillaplustools:')) {
        event.setNewSpeed(event.getNewSpeed() * VPT_SPEED_MULTIPLIER)
    }
})
