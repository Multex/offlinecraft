// Libros de hechizos de Iron's Spells: puestos en Curios, no se pierden al morir.
// Vale para todos los libros del mod (todos heredan de la clase SpellBook), con
// los hechizos que lleven dentro. Se pueden quitar y cambiar con normalidad.
// Uno guardado en el inventario normal cae al morir como cualquier objeto.
// El libro inicial se entrega en server_scripts/libro_inicial.js

const LibrosSpellBook = Java.loadClass('io.redspace.ironsspellbooks.item.SpellBook')
const LibrosDropRule = Java.loadClass('top.theillusivec4.curios.api.type.capability.ICurio$DropRule')

ForgeEvents.onEvent('top.theillusivec4.curios.api.event.DropRulesEvent', event => {
    event.addOverride(stack => stack.getItem() instanceof LibrosSpellBook, LibrosDropRule.ALWAYS_KEEP)
})
