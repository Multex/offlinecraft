// Amuleto "ARPHEX" (nombre en el juego; ArPhEx opcional por jugador).
// ArPhEx es un mod de terror con arañas e insectos que no le gusta a todos.
// Con este amuleto puesto en el slot "necklace" de Curios, el jugador juega
// ArPhEx con normalidad: sus mobs, minijefes y jefes aparecen alrededor de él
// según los biomas y reglas del propio mod. Sin el amuleto, a su alrededor no
// aparece ningún mob de ArPhEx.
//
// Cómo decide: cada entidad nueva de ArPhEx (que no venga cargada del disco)
// pertenece al jugador más cercano en 128 bloques, el mismo radio en el que
// Minecraft genera y borra mobs. Si ese jugador no lleva el amuleto, se cancela.
// Dentro de las dimensiones del propio mod (The Crawling, The Webrooms) todo
// aparece siempre: entrar ya es decisión de cada jugador.
// Los mobs de los portales de ArPhEx (etiqueta "gate_arphex") no se filtran: esos
// portales ya piden el amuleto para salir y abrirse (server_scripts/portales_naturales.js).
// Solo filtra mobs (no proyectiles ni efectos de armas de ArPhEx).
//
// Para siempre: sale del crafteo con Maldición de ligamiento (Curios no deja
// sacarlo del slot) y, una vez puesto en el collar, nunca se pierde al morir
// (DropRule ALWAYS_KEEP de Curios). Si se equipa uno sin la maldición (crafteado
// antes de este cambio), se la pone al equiparlo.
// Receta y slot de Curios: server_scripts/amuleto_artropodos.js

const ARPHEX_AMULETO_ID = 'kubejs:amuleto_artropodos'
const ARPHEX_RADIO = 128

StartupEvents.registry('item', event => {
    event.create('amuleto_artropodos')
        .maxStackSize(1)
        .rarity('rare')
        .tooltip(Text.gray('Póntelo en el slot de collar para que aparezcan'))
        .tooltip(Text.gray('los artrópodos de ArPhEx a tu alrededor.'))
        .tooltip(Text.darkGray('Sin él, no aparecen cerca de ti.'))
        .tooltip(Text.red('Una vez puesto, es para siempre: no se quita ni se pierde al morir.'))
})

const ArphexCuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const ArphexEntitySelector = Java.loadClass('net.minecraft.world.entity.EntitySelector')
const ArphexForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
const ArphexMob = Java.loadClass('net.minecraft.world.entity.Mob')
const ArphexResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const ArphexDropRule = Java.loadClass('top.theillusivec4.curios.api.type.capability.ICurio$DropRule')
const ArphexEnchantments = Java.loadClass('net.minecraft.world.item.enchantment.Enchantments')
const ArphexEnchantmentHelper = Java.loadClass('net.minecraft.world.item.enchantment.EnchantmentHelper')

let arphexAmuletoItem = null

function arphexItem() {
    if (arphexAmuletoItem == null) {
        arphexAmuletoItem = ArphexForgeRegistries.ITEMS.getValue(new ArphexResourceLocation(ARPHEX_AMULETO_ID))
    }
    return arphexAmuletoItem
}

function arphexLlevaAmuleto(player) {
    try { // dentro de try: let, no const (Rhino falla con "redeclaration of var")
        let handler = ArphexCuriosApi.getCuriosInventory(player).resolve()
        return handler.isPresent() && handler.get().isEquipped(arphexItem())
    } catch (e) {
        console.warn('[amuleto_artropodos] no se pudo leer Curios: ' + e)
        return false
    }
}

ForgeEvents.onEvent('net.minecraftforge.event.entity.EntityJoinLevelEvent', event => {
    const level = event.getLevel()
    if (level.isClientSide() || event.loadedFromDisk()) return
    const entity = event.getEntity()
    if (!(entity instanceof ArphexMob)) return
    const id = String(ArphexForgeRegistries.ENTITY_TYPES.getKey(entity.getType()))
    if (!id.startsWith('arphex:') || entity.getTags().contains('gate_arphex')) return
    if (String(level.dimension().location()).startsWith('arphex:')) return
    const player = level.getNearestPlayer(entity.getX(), entity.getY(), entity.getZ(), ARPHEX_RADIO, ArphexEntitySelector.NO_SPECTATORS)
    if (player == null || !arphexLlevaAmuleto(player)) {
        event.setCanceled(true)
    }
})

// Al morir: el amuleto puesto en Curios se queda siempre con el jugador.
ForgeEvents.onEvent('top.theillusivec4.curios.api.event.DropRulesEvent', event => {
    event.addOverride(stack => stack.getItem() == arphexItem(), ArphexDropRule.ALWAYS_KEEP)
})

// Al equiparlo: si no tiene Maldición de ligamiento, se la pone (ya no se puede sacar).
ForgeEvents.onEvent('top.theillusivec4.curios.api.event.CurioChangeEvent', event => {
    const entity = event.getEntity()
    if (entity.level().isClientSide() || event.getTo().getItem() != arphexItem()) return
    try { // dentro de try: let, no const (Rhino falla con "redeclaration of var")
        let handler = ArphexCuriosApi.getCuriosInventory(entity).resolve()
        if (!handler.isPresent()) return
        handler.get().findCurios(arphexItem()).forEach(result => {
            let stack = result.stack()
            if (!ArphexEnchantmentHelper.hasBindingCurse(stack)) {
                stack.enchant(ArphexEnchantments.BINDING_CURSE, 1)
            }
        })
    } catch (e) {
        console.warn('[amuleto_artropodos] no se pudo maldecir el amuleto: ' + e)
    }
})
