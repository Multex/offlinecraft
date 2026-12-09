// Parapentes de netherite y diamante: no se queman en el fuego/lava y no pierden durabilidad
// (setMaxDamage(0) los vuelve indestructibles). Hierro, oro y madera no cambian.
// Va en startup_scripts: requiere reiniciar el juego/servidor para aplicarse.
ItemEvents.modification(event => {
    ["vc_gliders:paraglider_netherite", "vc_gliders:paraglider_diamond"].forEach(id => {
        event.modify(id, item => {
            item.setFireResistant(true);
            item.setMaxDamage(0);
        });
    });
});
