// Lado cliente: cancela el equipado vanilla del parapente en la pechera,
// para que el cliente no "prediga" el cambio de pechera. El servidor
// (server_scripts/gliders_curios.js) es quien lo mueve al slot de Curios.
ItemEvents.rightClicked(event => {
    if (event.item.id.startsWith('vc_gliders:paraglider')) {
        event.cancel()
    }
})
