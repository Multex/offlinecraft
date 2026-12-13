// Oculta en JEI los Dashing Leggings de Enlightend, retirados del pack
// (receta quitada en server_scripts/quitar_dashing_leggings.js).
JEIEvents.hideItems(event => {
    event.hide('enlightened_end:dashing_leggings_leggings')
})
