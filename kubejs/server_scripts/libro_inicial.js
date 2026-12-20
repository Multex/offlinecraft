// Libro inicial: la primera vez que un jugador entra al mundo recibe el Libro
// de Hechizos de Hierro de Iron's Spells (6 espacios, vacío) ya puesto en su slot
// de Curios.
// Si el slot está ocupado, va al inventario. Solo se entrega una vez: la marca
// se guarda en el jugador y KubeJS la conserva al morir.
// Que no se pierda al morir está en startup_scripts/libros_magia.js

const LIBRO_INICIAL_ID = 'irons_spellbooks:iron_spell_book'
const LIBRO_INICIAL_SLOT = 'spellbook'
const LIBRO_INICIAL_MARCA = 'libro_inicial_entregado'
const LibroInicialCuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')

PlayerEvents.loggedIn(event => {
    const player = event.player
    const datos = player.persistentData
    if (datos.getBoolean(LIBRO_INICIAL_MARCA)) return

    let equipado = false
    try { // dentro de try: let, no const (Rhino falla con "redeclaration of var")
        let curios = LibroInicialCuriosApi.getCuriosInventory(player).resolve()
        if (curios.isPresent()) {
            let slot = curios.get().getStacksHandler(LIBRO_INICIAL_SLOT)
            if (slot.isPresent() && slot.get().getSlots() > 0 && slot.get().getStacks().getStackInSlot(0).isEmpty()) {
                curios.get().setEquippedCurio(LIBRO_INICIAL_SLOT, 0, Item.of(LIBRO_INICIAL_ID))
                equipado = true
            }
        }
    } catch (e) {
        console.warn('[libro_inicial] no se pudo equipar en Curios, va al inventario: ' + e)
    }
    if (!equipado) player.give(Item.of(LIBRO_INICIAL_ID))
    datos.putBoolean(LIBRO_INICIAL_MARCA, true)
})
