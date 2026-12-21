// Portales de Gateways que aparecen solos en el mundo (Overworld).
// Cada amanecer hay UNA tirada para todo el servidor. La probabilidad empieza en
// PROB_INICIAL y sube SUBIDA_DIARIA cada día sin portal; al salir uno, vuelve al inicio.
// El portal sale marcado con partículas y un aviso en el chat, y las oleadas no
// empiezan hasta que un jugador se acerca. Detalle: docs/portales-gateways.md
// Los portales con "amuleto: true" (ArPhEx) solo entran en el sorteo si hay alguien
// con el amuleto ARPHEX puesto, salen cerca de esa persona y solo ella puede abrirlos.

const PORTALES_CONFIG = {
    PROB_INICIAL: 4,         // % el primer día
    SUBIDA_DIARIA: 4,        // % que se suma cada día sin portal
    DISTANCIA_MIN: 90,       // mínimo de bloques a CUALQUIER jugador
    DISTANCIA_MAX: 120,      // máximo desde el jugador elegido al azar
    LEJOS_DE_CAMAS: 90,      // ninguna cama a menos de estos bloques (bases y aldeas)
    DESNIVEL_MAX: 3,         // terreno más o menos plano
    RADIO_ACTIVAR: 12,       // se abre cuando un jugador llega a esta distancia
    DURACION: 24000,         // ticks que espera antes de irse (24000 = 1 día)
    INTENTOS: 10,            // sitios que prueba en cada búsqueda
    SEGUNDOS_REINTENTO: 30   // si no encuentra sitio, vuelve a buscar
}

// Qué portales pueden salir (todos con la misma probabilidad) y lo que dice el aviso.
const PORTALES_LISTA = [
    { id: 'orcos', nivel: '6/10', premios: '2-4 tótems, 10-13 manzanas doradas, Orc Teeth, quizá Orc Steel y casi siempre 1-4 diamantes' },
    { id: 'selva', nivel: '6/10', premios: '2-4 tótems, 10-13 manzanas doradas, oro, máscaras Umvuthana y casi siempre 1-4 diamantes' },
    { id: 'aranas', nivel: '6/10', premios: '2-4 tótems, 10-13 manzanas doradas, Dragger Silk, quizá esmeraldas y casi siempre 1-4 diamantes' },
    { id: 'cripta', nivel: '6/10', premios: '2-4 tótems, 10-13 manzanas doradas, Soul Bead, experiencia y casi siempre 1-4 diamantes' },
    { id: 'aether', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, Ambrosium, quizá Zanite y 4-6 diamantes' },
    { id: 'piedra', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, Wrought Scale, quizá un Stone Golem y 4-6 diamantes' },
    { id: 'illagers', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, esmeraldas, Platinum Chunk y 4-6 diamantes' },
    { id: 'draugr', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, acero negro de Cataclysm, oro y 4-6 diamantes' },
    { id: 'invierno', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, Frost Crystal, Freezing Essence y 4-6 diamantes' },
    { id: 'calabazas', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, dulces, brasas infernales y 4-6 diamantes' },
    { id: 'nether_profundo', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, Soul Blaze Rod, oro y 4-6 diamantes' },
    { id: 'nether', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, oro, varas de blaze y 4-6 diamantes' },
    { id: 'caos', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, Dark Metal, Seed of Chaos y 4-6 diamantes' },
    { id: 'almas', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, Banshee Rod, oro y 4-6 diamantes' },
    { id: 'malditos', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, mucho hierro y 4-6 diamantes' },
    { id: 'marea', nivel: '8/10', premios: '6-9 tótems, 10-23 manzanas doradas, Lacrima, prismarina y 4-6 diamantes' },
    { id: 'endermans', nivel: '9/10', premios: '10-14 tótems, 20-28 manzanas doradas, 54-65 perlas variadas, 6-9 diamantes y quizá netherite' },
    { id: 'magos', nivel: '9/10', premios: '10-14 tótems, 20-28 manzanas doradas, Arcane Essence, tintas, 6-9 diamantes y quizá netherite' },
    { id: 'sculk', nivel: '9/10', premios: '10-14 tótems, 20-28 manzanas doradas, Resonarium, 6-9 diamantes y quizá Echo Shard o netherite' },
    { id: 'end', nivel: '9/10', premios: '10-14 tótems, 20-28 manzanas doradas, perlas, 6-9 diamantes y quizá concha de shulker o netherite' },
    { id: 'bestias', nivel: '9/10', premios: '10-14 tótems, 20-28 manzanas doradas, Venom Sack, 6-9 diamantes y quizá Magmadermis o netherite' },
    { id: 'raid', nivel: '10/10', premios: '26-33 tótems, 10-13 manzanas de Notch, 59-68 doradas y esmeraldas. Son 119 enemigos: ve en grupo' },
    { id: 'plaga', nivel: '8/10', amuleto: true, premios: '6-9 tótems, 10-13 manzanas de Notch, 10-23 doradas, fragmentos de ArPhEx y 4-6 diamantes' },
    { id: 'enjambre', nivel: '10/10', amuleto: true, premios: '18-24 tótems, 10-13 manzanas de Notch, 40-48 doradas y el loot avanzado de ArPhEx. Son 68 bichos: ve en grupo' }
]

const PortalesBlockPos = Java.loadClass('net.minecraft.core.BlockPos')
const PortalesAltura = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
const PortalesOcupacion = Java.loadClass('net.minecraft.world.entity.ai.village.poi.PoiManager$Occupancy')
const PortalesCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const PortalesRegistros = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
const PortalesId = Java.loadClass('net.minecraft.resources.ResourceLocation')

function portalesLlevaAmuleto(jugador) {
    try { // dentro de try: let, no const (Rhino falla con "redeclaration of var")
        let curios = PortalesCurios.getCuriosInventory(jugador).resolve()
        let amuleto = PortalesRegistros.ITEMS.getValue(new PortalesId('kubejs:amuleto_artropodos'))
        return curios.isPresent() && curios.get().isEquipped(amuleto)
    } catch (e) {
        console.warn('[portales_naturales] no se pudo leer Curios: ' + e)
        return false
    }
}

// Jugadores para los que cuenta un portal: todos, o solo los del amuleto en los de ArPhEx.
function portalesAptos(portal, jugadores) {
    return portal.amuleto ? jugadores.filter(portalesLlevaAmuleto) : jugadores
}

function portalesElegir(jugadores) {
    let lista = PORTALES_LISTA.filter(p => portalesAptos(p, jugadores).length > 0)
    return lista[Math.floor(Math.random() * lista.length)].id
}

function portalesJugadores(server, mundo) {
    let lista = []
    server.getPlayerList().getPlayers().forEach(p => {
        if (p.getLevel() == mundo && p.isAlive() && !p.isCreative() && !p.isSpectator()) lista.push(p)
    })
    return lista
}

function portalesSuelo(mundo, x, z) {
    return mundo.getHeight(PortalesAltura.MOTION_BLOCKING_NO_LEAVES, x, z)
}

function portalesBuscarSitio(mundo, jugador, jugadores) {
    const c = PORTALES_CONFIG
    for (let i = 0; i < c.INTENTOS; i++) {
        let angulo = Math.random() * 6.2831853 // vuelta completa (Math.PI no existe en KubeJS)
        let dist = c.DISTANCIA_MIN + Math.random() * (c.DISTANCIA_MAX - c.DISTANCIA_MIN)
        let x = Math.floor(jugador.getX() + Math.cos(angulo) * dist)
        let z = Math.floor(jugador.getZ() + Math.sin(angulo) * dist)
        if (!mundo.hasChunk(x >> 4, z >> 4)) continue
        if (jugadores.some(p => Math.pow(p.getX() - x, 2) + Math.pow(p.getZ() - z, 2) < c.DISTANCIA_MIN * c.DISTANCIA_MIN)) continue
        let y = portalesSuelo(mundo, x, z)
        let suelo = new PortalesBlockPos(x, y - 1, z)
        if (!mundo.getFluidState(suelo).isEmpty()) continue
        let llano = [[4, 0], [-4, 0], [0, 4], [0, -4]].every(d =>
            mundo.hasChunk((x + d[0]) >> 4, (z + d[1]) >> 4) &&
            Math.abs(portalesSuelo(mundo, x + d[0], z + d[1]) - y) <= c.DESNIVEL_MAX)
        if (!llano) continue
        let camas = mundo.getPoiManager().getCountInRange(
            tipo => tipo.unwrapKey().isPresent() && String(tipo.unwrapKey().get().location()) == 'minecraft:home',
            suelo, c.LEJOS_DE_CAMAS, PortalesOcupacion.ANY)
        if (camas > 0) continue
        return { x: x, y: y, z: z }
    }
    return null
}

function portalesTirada(datos, hoy, jugadores) {
    if (!datos.contains('dia')) { // mundo nuevo, o primera vez con este script
        datos.putInt('dia', hoy)
        datos.putInt('prob', PORTALES_CONFIG.PROB_INICIAL)
        return
    }
    if (hoy == datos.getInt('dia')) return
    let avanza = hoy > datos.getInt('dia')
    datos.putInt('dia', hoy)
    // Sin jugadores, o con un portal pendiente, el día no cuenta.
    if (!avanza || jugadores.length == 0 || datos.getString('gate') != '') return
    if (Math.random() * 100 >= datos.getInt('prob')) {
        datos.putInt('prob', Math.min(100, datos.getInt('prob') + PORTALES_CONFIG.SUBIDA_DIARIA))
        return
    }
    datos.putString('gate', portalesElegir(jugadores))
    datos.putBoolean('colocado', false)
    datos.putInt('prob', PORTALES_CONFIG.PROB_INICIAL)
}

function portalesColocar(server, mundo, datos, jugadores) {
    let portal = PORTALES_LISTA.find(p => p.id == datos.getString('gate'))
    if (portal == null) { // el portal guardado ya no existe en la lista (borrado o renombrado)
        console.warn('[portales_naturales] portal desconocido: ' + datos.getString('gate'))
        datos.putString('gate', '')
        datos.putBoolean('colocado', false)
        return
    }
    let aptos = portalesAptos(portal, jugadores)
    if (aptos.length == 0) { // quien llevaba el amuleto se fue: se sortea otro portal
        datos.putString('gate', portalesElegir(jugadores))
        return
    }
    let jugador = aptos[Math.floor(Math.random() * aptos.length)]
    let sitio = portalesBuscarSitio(mundo, jugador, jugadores)
    if (sitio == null) return
    datos.putInt('x', sitio.x)
    datos.putInt('y', sitio.y)
    datos.putInt('z', sitio.z)
    datos.putInt('queda', PORTALES_CONFIG.DURACION) // ticks que le quedan
    datos.putBoolean('colocado', true)
    server.tell(Text.lightPurple('Ha aparecido un portal: ').append(Text.translate('kannodi.' + portal.id).gold())
        .append(Text.lightPurple(' (dificultad ' + portal.nivel + ')')))
    server.tell(Text.yellow('Premios: ' + portal.premios + '. Además, 5 pergaminos de magia'))
    server.tell(Text.aqua('Coordenadas: X ' + sitio.x + ', Y ' + sitio.y + ', Z ' + sitio.z))
    if (portal.amuleto) server.tell(Text.red('Es de ArPhEx (arañas e insectos): solo lo abre quien lleve el amuleto ARPHEX.'))
}

// Distancia al cuadrado (distanceToSqr no se puede llamar desde KubeJS).
function portalesDistancia2(p, x, y, z) {
    return Math.pow(p.getX() - x, 2) + Math.pow(p.getY() - y, 2) + Math.pow(p.getZ() - z, 2)
}

function portalesVigilar(server, mundo, datos, jugadores) {
    if (jugadores.length == 0) return // sin jugadores el portal no caduca ni se anuncia a nadie
    datos.putInt('queda', datos.getInt('queda') - 20) // se llama una vez por segundo
    if (datos.getInt('queda') <= 0) {
        datos.putString('gate', '')
        server.tell(Text.gray('El portal se ha desvanecido.'))
        return
    }
    let x = datos.getInt('x') + 0.5
    let y = datos.getInt('y')
    let z = datos.getInt('z') + 0.5
    let radio = PORTALES_CONFIG.RADIO_ACTIVAR
    let portal = PORTALES_LISTA.find(p => p.id == datos.getString('gate'))
    if (portal == null) { // el portal guardado ya no existe en la lista (borrado o renombrado)
        console.warn('[portales_naturales] portal desconocido: ' + datos.getString('gate'))
        datos.putString('gate', '')
        datos.putBoolean('colocado', false)
        return
    }
    let cerca = jugadores.filter(p => portalesDistancia2(p, x, y, z) <= radio * radio)
    if (cerca.length > 0 && portalesAptos(portal, cerca).length > 0) {
        let resultado = server.runCommandSilent(`execute in minecraft:overworld run open_gateway ${x} ${y} ${z} kannodi:${datos.getString('gate')}`)
        if (resultado > 0) datos.putString('gate', '')
        else console.warn('[portales_naturales] open_gateway falló (' + resultado + ') para ' + datos.getString('gate') + ' en ' + x + ' ' + y + ' ' + z + '; se reintenta en 1 s')
    } else if (jugadores.some(p => portalesDistancia2(p, x, y, z) <= 160 * 160)) {
        server.runCommandSilent(`execute in minecraft:overworld run particle minecraft:end_rod ${x} ${y + 6} ${z} 0.2 4 0.2 0.01 30 force`)
    }
}

ServerEvents.tick(event => {
    const server = event.server
    const ticks = server.getTickCount()
    if (ticks % 20 != 0) return
    const mundo = server.getOverworld()
    const raiz = server.persistentData
    const datos = raiz.getCompound('portales_naturales')
    raiz.put('portales_naturales', datos) // si no existía, queda guardado
    const jugadores = portalesJugadores(server, mundo)

    portalesTirada(datos, Math.floor(mundo.getDayTime() / 24000), jugadores)
    if (datos.getString('gate') == '') return
    if (datos.getBoolean('colocado')) portalesVigilar(server, mundo, datos, jugadores)
    else if (jugadores.length > 0 && ticks % (PORTALES_CONFIG.SEGUNDOS_REINTENTO * 20) == 0) portalesColocar(server, mundo, datos, jugadores)
})
