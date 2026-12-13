// Quita los Dashing Leggings de Enlightend (el mod se queda).
// Solo se obtenían por receta (no salen en cofres ni en loot tables);
// el dash ya lo cubre Combat Roll. La tecla queda sin asignar.
ServerEvents.recipes(event => {
    event.remove({ output: 'enlightened_end:dashing_leggings_leggings' })
})
