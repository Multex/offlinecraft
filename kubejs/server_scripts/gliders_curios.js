// Parapentes (vc_gliders) al slot "glider" de Curios en vez de la pechera.
// Al hacer clic derecho con un parapente, se mete en el primer slot libre
// de Curios y la pechera no se toca. Si no hay slot libre, no se equipa
// y se avisa al jugador. La parte de cliente está en client_scripts.

const CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')

function gliderStacks(player) {
    // API nueva de Curios 5 (getCuriosInventory) y, si falla, la antigua.
    let lazy = null
    try {
        lazy = CuriosApi.getCuriosInventory(player)
    } catch (e) {
        console.warn('[gliders_curios] getCuriosInventory falló: ' + e)
        lazy = CuriosApi.getCuriosHelper().getCuriosHandler(player)
    }
    const handlerOpt = lazy.resolve()
    if (!handlerOpt.isPresent()) {
        console.warn('[gliders_curios] el jugador no tiene inventario de Curios')
        return null
    }
    const stacksOpt = handlerOpt.get().getStacksHandler('glider')
    if (!stacksOpt.isPresent()) {
        console.warn('[gliders_curios] no existe el slot glider en Curios')
        return null
    }
    return stacksOpt.get().getStacks()
}

ItemEvents.rightClicked(event => {
    const id = event.item.id
    if (!id.startsWith('vc_gliders:paraglider')) {
        return
    }
    console.info('[gliders_curios] v4 clic derecho con ' + id)
    // OJO: en KubeJS, event.cancel() termina el handler al instante,
    // así que se llama al final de cada camino, nunca antes.

    const player = event.player
    let stacks = null
    try {
        stacks = gliderStacks(player)
    } catch (e) {
        console.error('[gliders_curios] error leyendo Curios: ' + e)
        event.cancel()
    }
    if (stacks == null) {
        event.cancel()
    }

    // Rhino (el motor de KubeJS) falla con "redeclaration of var" si se
    // declaran constantes dentro de un bucle: se busca el slot primero.
    var freeSlot = -1
    for (var i = 0; i < stacks.getSlots(); i++) {
        if (freeSlot < 0 && stacks.getStackInSlot(i).isEmpty()) {
            freeSlot = i
        }
    }

    if (freeSlot >= 0) {
        var held = player.getItemInHand(event.hand)
        var one = held.copy()
        one.setCount(1)
        stacks.setStackInSlot(freeSlot, one)
        held.shrink(1)
        console.info('[gliders_curios] equipado en slot glider ' + freeSlot)
        event.cancel()
    }

    console.info('[gliders_curios] slots glider: ' + stacks.getSlots() + ', todos ocupados')
    player.tell('Tu slot de parapente de Curios está ocupado.')
    event.cancel()
})
