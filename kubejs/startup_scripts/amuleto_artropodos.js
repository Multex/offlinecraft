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
// Solo filtra mobs (no proyectiles ni efectos de armas de ArPhEx).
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
})

const ArphexCuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const ArphexEntitySelector = Java.loadClass('net.minecraft.world.entity.EntitySelector')
const ArphexForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
const ArphexMob = Java.loadClass('net.minecraft.world.entity.Mob')
const ArphexResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

let arphexAmuletoItem = null

function arphexLlevaAmuleto(player) {
    try {
        if (arphexAmuletoItem == null) {
            arphexAmuletoItem = ArphexForgeRegistries.ITEMS.getValue(new ArphexResourceLocation(ARPHEX_AMULETO_ID))
        }
        const handler = ArphexCuriosApi.getCuriosInventory(player).resolve()
        return handler.isPresent() && handler.get().isEquipped(arphexAmuletoItem)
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
    if (!id.startsWith('arphex:')) return
    if (String(level.dimension().location()).startsWith('arphex:')) return
    const player = level.getNearestPlayer(entity.getX(), entity.getY(), entity.getZ(), ARPHEX_RADIO, ArphexEntitySelector.NO_SPECTATORS)
    if (player == null || !arphexLlevaAmuleto(player)) {
        event.setCanceled(true)
    }
})
