// Amuleto "ARPHEX": receta y slot de collar de Curios.
// El filtro de spawns de ArPhEx está en startup_scripts/amuleto_artropodos.js
//
//   . H .      H = hilo
//   F O F      F = ojo de araña fermentado, O = ojo de araña
//   . G .      G = lingote de oro

ServerEvents.recipes(event => {
    event.shaped('kubejs:amuleto_artropodos', [
        ' H ',
        'FOF',
        ' G '
    ], {
        H: 'minecraft:string',
        F: 'minecraft:fermented_spider_eye',
        O: 'minecraft:spider_eye',
        G: 'minecraft:gold_ingot'
    }).id('kubejs:amuleto_artropodos')
})

ServerEvents.tags('item', event => {
    event.add('curios:necklace', 'kubejs:amuleto_artropodos')
})
