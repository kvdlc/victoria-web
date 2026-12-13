/**
 * Datos oficiales de Villa Victoria.
 *
 * Fuente única de verdad de la ficha histórica: 18 lotes, todos desde 500 m²,
 * todos vendidos a un precio histórico de $16.000. No hay superficies ni
 * precios individuales distintos: el manual de marca no los publica.
 *
 * Para sumar una foto a la galería, copia el archivo a `public/img/victoria/`
 * y agrega una entrada a `GALERIA`; el visor y los textos alternativos se
 * actualizan solos.
 */

export interface LoteVictoria {
  numero: number
  /** Superficie mínima publicada: todos los lotes parten de 500 m². */
  area: number
  /** Precio histórico de lanzamiento, en USD. */
  precio: number
  estado: 'Vendido'
}

export const LOTES: LoteVictoria[] = Array.from({ length: 18 }, (_, indice) => ({
  numero: indice + 1,
  area: 500,
  precio: 16000,
  estado: 'Vendido' as const,
}))

export const TOTAL_LOTES = LOTES.length
export const LOTES_VENDIDOS = LOTES.filter((lote) => lote.estado === 'Vendido').length
export const AREA_MINIMA = Math.min(...LOTES.map((lote) => lote.area))
export const PRECIO_UNICO = LOTES[0]!.precio
export const AREA_TOTAL = LOTES.reduce((total, lote) => total + lote.area, 0)
export const VALOR_TOTAL = LOTES.reduce((total, lote) => total + lote.precio, 0)

/** Datos de la etapa de escrituración, tal como los comunica el proyecto. */
export const ESCRITURAS = {
  titulo: 'Escrituras en proceso',
  rango: '12 a 16 meses',
  texto:
    'Cada propietario firmó su contrato de compraventa y acompaña el trámite hasta la escritura definitiva. El proceso de escrituración está estimado entre 12 y 16 meses.',
} as const

export interface ServicioVictoria {
  icono: 'luz' | 'agua' | 'alcantarillado' | 'vias' | 'privacidad' | 'entorno'
  titulo: string
  texto: string
}

export const SERVICIOS: ServicioVictoria[] = [
  {
    icono: 'luz',
    titulo: 'Luz eléctrica',
    texto:
      'Red eléctrica y alumbrado dentro de la urbanización, listos para acompañar la construcción de cada vivienda.',
  },
  {
    icono: 'agua',
    titulo: 'Agua potable',
    texto:
      'Servicio de agua potable conectado a la red, uno de los básicos que el proyecto dejó resueltos.',
  },
  {
    icono: 'alcantarillado',
    titulo: 'Alcantarillado',
    texto:
      'Red de alcantarillado sanitario dentro del perímetro, con las conexiones previstas para los 18 lotes.',
  },
  {
    icono: 'vias',
    titulo: 'Vías delimitadas',
    texto:
      'Calles y accesos internos delimitados, que ordenan el recorrido y separan las áreas comunes de los lotes.',
  },
  {
    icono: 'privacidad',
    titulo: 'Urbanización privada',
    texto:
      'Un perímetro privado con espacio, orden y seguridad: la tranquilidad de vivir en una comunidad pequeña.',
  },
  {
    icono: 'entorno',
    titulo: 'Entorno natural',
    texto:
      'Pujilí y su paisaje andino: aire puro, vegetación y la calma de la naturaleza a minutos del centro.',
  },
]

export interface MiembroEquipo {
  nombre: string
  cargo: string
  iniciales: string
  descripcion: string
  /** Foto opcional; si falta, la tarjeta muestra las iniciales. */
  foto?: string
}

export const EQUIPO: MiembroEquipo[] = [
  {
    nombre: 'Kevin Valdez',
    cargo: 'Operaciones y Asesoría',
    iniciales: 'KV',
    descripcion:
      'Acompañó a los propietarios durante la comercialización y hoy coordina la relación con el equipo.',
  },
  {
    nombre: 'Paco Licta',
    cargo: 'Gerente General',
    iniciales: 'PL',
    descripcion:
      'Lidera el desarrollo del proyecto y la visión de la marca Villa Victoria en cada etapa.',
  },
  {
    nombre: 'Jorge Ramos',
    cargo: 'Obras',
    iniciales: 'JR',
    descripcion:
      'Responsable de la infraestructura y de que los servicios del proyecto queden en condiciones.',
  },
]

export const PLANO = {
  src: '/img/victoria/plano-lotes.jpg',
  ancho: 1400,
  alto: 1119,
  alt: 'Plano de los 18 lotes de Villa Victoria en Pujilí, con numeración y superficies sobre la vista aérea',
} as const

/**
 * Posición de la insignia "vendido" de cada lote sobre el plano, en porcentaje
 * del ancho y alto de la imagen. Se ubicó junto al número de cada lote para no
 * tapar la numeración ni la superficie impresas en el plano oficial.
 */
export const PUNTOS_PLANO: Record<number, { x: number; y: number }> = {
  1: { x: 7.4, y: 30.2 },
  2: { x: 10.6, y: 42.2 },
  3: { x: 27.7, y: 38.2 },
  4: { x: 38.4, y: 39.8 },
  5: { x: 48.1, y: 42.0 },
  6: { x: 58.8, y: 44.2 },
  7: { x: 69.9, y: 46.9 },
  8: { x: 79.9, y: 50.0 },
  9: { x: 90.2, y: 51.8 },
  10: { x: 86.3, y: 80.3 },
  11: { x: 76.3, y: 78.1 },
  12: { x: 67.7, y: 75.8 },
  13: { x: 58.1, y: 73.6 },
  14: { x: 48.1, y: 70.9 },
  15: { x: 37.4, y: 68.2 },
  16: { x: 27.7, y: 66.9 },
  17: { x: 10.9, y: 58.0 },
  18: { x: 10.9, y: 69.6 },
}

export interface FotoVictoria {
  src: string
  titulo: string
  descripcion: string
  alt: string
  /** Clases de la tarjeta en la grilla de la galería. */
  clase?: string
}

/**
 * Galería del proyecto. El array está preparado para crecer: el álbum oficial
 * tiene 101 fotos y aquí se publican las 14 más representativas. Para sumar
 * una, optimízala a 1600 px de ancho (< 400 KB), cópiala a
 * `public/img/victoria/` y agrega su entrada; la grilla y el visor se
 * actualizan solos. Las fotos de otros proyectos y los flyers comerciales con
 * precios antiguos no se incluyen.
 */
export const GALERIA: FotoVictoria[] = [
  {
    src: '/img/victoria/real-aerea-030.jpg',
    titulo: 'El terreno y la montaña',
    descripcion:
      'Vista aérea del terreno del proyecto, con el paisaje agrícola de Pujilí y la montaña al fondo.',
    alt: 'Vista aérea del terreno de Villa Victoria con la montaña al fondo',
  },
  {
    src: '/img/victoria/real-aerea-035.jpg',
    titulo: 'Trazado y vías internas',
    descripcion: 'La vía interna y la franja de lotes del proyecto, vistas desde el aire.',
    alt: 'Vista aérea del trazado de los lotes y la vía interna de Villa Victoria',
  },
  {
    src: '/img/victoria/real-aerea-031.jpg',
    titulo: 'Los lotes y la montaña',
    descripcion:
      'El terreno del proyecto desde el aire, con la montaña y los campos de Pujilí al fondo.',
    alt: 'Vista aérea de los lotes de Villa Victoria con la montaña al fondo',
  },
  {
    src: '/img/victoria/real-aerea-032.jpg',
    titulo: 'El proyecto en su entorno',
    descripcion: 'Otra toma aérea del terreno y del paisaje rural que rodea a la urbanización.',
    alt: 'Vista aérea del terreno de Villa Victoria y el paisaje rural de Pujilí',
  },
  {
    src: '/img/victoria/real-terreno-003.jpg',
    titulo: 'El terreno antes de construir',
    descripcion: 'Los lotes vistos desde el suelo, con la vegetación y la montaña al fondo.',
    alt: 'Terreno de Villa Victoria con cultivos y la montaña al fondo',
  },
  {
    src: '/img/victoria/real-terreno-001.jpg',
    titulo: 'El paisaje de La Victoria',
    descripcion:
      'Campos y vegetación alrededor de la urbanización, en el sector La Victoria de Pujilí.',
    alt: 'Paisaje agrícola del sector La Victoria en Pujilí',
  },
  {
    src: '/img/victoria/real-acceso-010.jpg',
    titulo: 'Acceso y caminos',
    descripcion: 'El camino de acceso y las vías del sector que conectan el proyecto con Pujilí.',
    alt: 'Camino de acceso al terreno de Villa Victoria',
  },
  {
    src: '/img/victoria/construccion.jpg',
    titulo: 'Obra y movimiento de tierras',
    descripcion:
      'El equipo y la maquinaria que prepararon los accesos y las plataformas del proyecto.',
    alt: 'Trabajador con casco junto a una retroexcavadora y material de construcción',
  },
  {
    src: '/img/victoria/equipo-obra.jpg',
    titulo: 'El equipo en campo',
    descripcion: 'El equipo técnico durante una visita de obra, junto a los paneles solares.',
    alt: 'Equipo de obra de Villa Victoria reunido junto a paneles solares',
  },
  {
    src: '/img/victoria/render.jpg',
    titulo: 'Render de la urbanización',
    descripcion: 'Visualización del proyecto: vías, áreas verdes y viviendas integradas al bosque.',
    alt: 'Render aéreo de la urbanización Villa Victoria con casas y áreas verdes',
  },
  {
    src: '/img/victoria/plano-lotes.jpg',
    titulo: 'Plano de los 18 lotes',
    descripcion:
      'El plano oficial con la numeración y la superficie de cada lote sobre la vista aérea.',
    alt: 'Plano de los 18 lotes de Villa Victoria con numeración y superficies',
  },
  {
    src: '/img/victoria/plano-aereo.jpg',
    titulo: 'Trazado sobre el terreno',
    descripcion:
      'La franja de lotes vista desde el aire, con la vía interna que ordena el proyecto.',
    alt: 'Vista aérea del trazado de los lotes de Villa Victoria junto a la vía interna',
  },
  {
    src: '/img/victoria/familia-bosque.jpg',
    titulo: 'Vivir en la naturaleza',
    descripcion:
      'La idea que dio nombre al proyecto: una familia, un bosque y espacio para crecer.',
    alt: 'Familia feliz jugando en un bosque',
  },
  {
    src: '/img/victoria/familia-bebe.jpg',
    titulo: 'Tu hogar en la naturaleza',
    descripcion:
      'El eslogan de Villa Victoria en una imagen: el lugar donde empieza una nueva etapa.',
    alt: 'Familia con un bebé en un entorno natural',
  },
]
